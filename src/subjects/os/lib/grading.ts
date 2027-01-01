import type { CellAcceptance, LText, Question, RubricCriterion } from '../types'
import { gradeFrameTable } from './frameTable'
import { schedule, type Slice } from './scheduling'

export interface GanttUserSlice {
  id: string
  start: number
  end: number
}

export type AnswerValue =
  | string
  | boolean
  | string[]
  | Record<string, string>
  | Record<string, GanttUserSlice[]>

export interface CriterionResult {
  id: string
  label: LText
  matched: boolean
  required?: boolean
  partId?: string
}

export interface GradeDetail {
  correct: boolean
  /** Fraction of points earned (0..1) for rubric, order, matrix, and gantt questions. */
  earnedRatio?: number
  matchedGroups?: string[]
  missedGroups?: string[]
  criteria?: CriterionResult[]
  requiredMissed?: string[]
  /** Per-slot correctness for `order` questions. */
  positionResults?: boolean[]
  /** Per-cell correctness for `matrix` and `frame-table` questions. */
  cellResults?: Record<string, boolean>
  /** Per-chart correctness for `gantt-build` questions. */
  chartResults?: Record<string, boolean>
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export function normaliseAnswer(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\+\+/g, 'xplusplusx')
    .replace(/--/g, 'xminusminusx')
    .replace(/[^a-z0-9+#.\s]/g, ' ')
    .replace(/(?<!\d)\.|(?<=\d)\.(?!\d)/g, ' ')
    .replace(/xplusplusx/g, '++')
    .replace(/xminusminusx/g, '--')
    .replace(/\s+/g, ' ')
    .trim()
}

/**
 * Word-boundary token matcher against a normalised string.
 * A trailing `*` on the pattern matches prefix stems (e.g. `protect*` matches `protection`).
 */
export function patternMatches(normalisedText: string, rawPattern: string): boolean {
  if (!normalisedText) return false
  const trimmed = rawPattern.trim()
  const isPrefix = trimmed.endsWith('*')
  const core = normaliseAnswer(isPrefix ? trimmed.slice(0, -1) : trimmed)
  if (!core) return false
  const escaped = escapeRegex(core)
  const regex = isPrefix
    ? new RegExp(`(?:^|\\s)${escaped}[a-z0-9+#.]*(?=$|\\s)`)
    : new RegExp(`(?:^|\\s)${escaped}(?=$|\\s)`)
  return regex.test(normalisedText)
}

function answerMatches(input: string, accepted: string[]): boolean {
  const normalised = normaliseAnswer(input)
  if (!normalised) return false
  return accepted.some((candidate) => {
    const target = normaliseAnswer(candidate)
    if (!target) return false
    if (normalised === target) return true
    // Accept whole-word match for short acronyms (e.g. "DMA controller" matches "DMA") and terms.
    if (target.length >= 2 && patternMatches(normalised, candidate)) return true
    return false
  })
}

export function parseNumeric(raw: string): number | null {
  const cleaned = raw
    .trim()
    .toLowerCase()
    .replace(/,/g, '')
    .replace(/\b(ns|nanoseconds?|ms|msec|millisecond|milliseconds|sec|secs|second|seconds|s|units?|%)\b/g, '')
    .trim()
  if (!cleaned) return null
  const fraction = cleaned.match(/^(-?\d+(?:\.\d+)?)\s*\/\s*(-?\d+(?:\.\d+)?)$/)
  if (fraction) {
    const num = Number(fraction[1])
    const den = Number(fraction[2])
    if (Number.isFinite(num) && Number.isFinite(den) && den !== 0) return num / den
    return null
  }
  if (!/^-?\d+(?:\.\d+)?$/.test(cleaned)) return null
  const parsed = Number(cleaned)
  return Number.isFinite(parsed) ? parsed : null
}

function cellMatches(input: string, accepted: CellAcceptance[]): boolean {
  const trimmed = input.trim()
  if (!trimmed) return false
  const numericInput = parseNumeric(trimmed)
  return accepted.some((candidate) => {
    if (typeof candidate === 'string') {
      const target = normaliseAnswer(candidate)
      const norm = normaliseAnswer(trimmed)
      if (!target) return false
      return norm === target
    }
    if (numericInput === null) return false
    const tol = candidate.tol ?? 0.02
    return Math.abs(numericInput - candidate.num) <= tol
  })
}

export function matchKeywordGroups(
  answer: string,
  groups: Array<{ label: string; patterns: string[] }>,
): { matched: string[]; missed: string[] } {
  const normalised = normaliseAnswer(answer)
  const matched: string[] = []
  const missed: string[] = []
  for (const group of groups) {
    const hit = group.patterns.some((pattern) => {
      const target = normaliseAnswer(pattern)
      return target.length > 0 && normalised.includes(target)
    })
    if (hit) matched.push(group.label)
    else missed.push(group.label)
  }
  return { matched, missed }
}

function evaluateCriterion(text: string, criterion: RubricCriterion): boolean {
  const normalised = normaliseAnswer(text)
  if (!normalised) return false
  if (criterion.forbid?.some((bad) => patternMatches(normalised, bad))) {
    return false
  }
  if (criterion.allOf && criterion.allOf.length > 0) {
    const allOk = criterion.allOf.every((group) =>
      group.some((pattern) => patternMatches(normalised, pattern)),
    )
    if (!allOk) return false
  }
  if (criterion.anyOf && criterion.anyOf.length > 0) {
    const anyOk = criterion.anyOf.some((pattern) => patternMatches(normalised, pattern))
    if (!anyOk) return false
  }
  return true
}

function gradeRubric(
  answer: string | Record<string, string>,
  rubric: RubricCriterion[],
  passRatio: number,
): GradeDetail {
  const isPartMap = typeof answer === 'object' && answer !== null && !Array.isArray(answer)
  const combined: string = isPartMap
    ? Object.values(answer as Record<string, string>).join('\n')
    : (answer as string)

  const criteria: CriterionResult[] = rubric.map((criterion) => {
    const targetText: string =
      criterion.partId && isPartMap
        ? ((answer as Record<string, string>)[criterion.partId] ?? '')
        : combined
    const matched = evaluateCriterion(targetText, criterion)
    return {
      id: criterion.id,
      label: criterion.label,
      matched,
      required: criterion.required,
      partId: criterion.partId,
    }
  })

  const matchedGroups = criteria.filter((c) => c.matched).map((c) => c.label.en)
  const missedGroups = criteria.filter((c) => !c.matched).map((c) => c.label.en)
  const requiredMissed = criteria.filter((c) => c.required && !c.matched).map((c) => c.label.en)
  const earnedRatio = criteria.length === 0 ? 0 : matchedGroups.length / criteria.length
  const correct = requiredMissed.length === 0 && earnedRatio >= passRatio

  return {
    correct,
    earnedRatio,
    matchedGroups,
    missedGroups,
    criteria,
    requiredMissed,
  }
}

function normaliseSlices(slices: Array<{ id: string | null; start: number; end: number }>): Array<{ id: string; start: number; end: number }> {
  const cleaned = slices
    .filter((s) => s.end > s.start)
    .map((s) => ({ id: (s.id ?? 'IDLE').trim().toUpperCase(), start: s.start, end: s.end }))
  const merged: Array<{ id: string; start: number; end: number }> = []
  for (const slice of cleaned) {
    const prev = merged[merged.length - 1]
    if (prev && prev.id === slice.id && prev.end === slice.start) {
      prev.end = slice.end
    } else {
      merged.push({ ...slice })
    }
  }
  return merged
}

function slicesMatch(expected: Slice[], actual: GanttUserSlice[]): boolean {
  const normExpected = normaliseSlices(
    expected.map((s) => ({
      id: s.kind === 'cs' ? 'CS' : (s.pid ?? 'IDLE'),
      start: s.start,
      end: s.end,
    })),
  )
  const normActual = normaliseSlices(actual)
  if (normExpected.length !== normActual.length) return false
  return normExpected.every(
    (exp, index) =>
      exp.id === normActual[index]!.id &&
      exp.start === normActual[index]!.start &&
      exp.end === normActual[index]!.end,
  )
}

export function gradeQuestion(question: Question, answer: AnswerValue | undefined): GradeDetail {
  if (answer === undefined) return { correct: false }

  switch (question.type) {
    case 'mcq':
      return { correct: typeof answer === 'string' && answer === question.correct }

    case 'tf':
      return { correct: typeof answer === 'boolean' && answer === question.correct }

    case 'fill': {
      if (typeof answer !== 'object' || answer === null || Array.isArray(answer)) {
        return { correct: false }
      }
      const map = answer as Record<string, string>
      const allCorrect = question.blanks.every((blank) =>
        answerMatches(map[blank.id] ?? '', blank.accepted),
      )
      return { correct: allCorrect }
    }

    case 'short': {
      const isString = typeof answer === 'string'
      const isRecord =
        typeof answer === 'object' &&
        answer !== null &&
        !Array.isArray(answer) &&
        Object.values(answer).every((entry) => typeof entry === 'string')
      if (!isString && !isRecord) return { correct: false }

      if (question.rubric && question.rubric.length > 0) {
        return gradeRubric(
          answer as string | Record<string, string>,
          question.rubric,
          question.passRatio,
        )
      }

      const fullText = isString ? answer : Object.values(answer as Record<string, string>).join('\n')
      const { matched, missed } = matchKeywordGroups(fullText, question.keywordGroups)
      const ratio =
        question.keywordGroups.length === 0 ? 0 : matched.length / question.keywordGroups.length
      return {
        correct: ratio >= question.passRatio,
        earnedRatio: ratio,
        matchedGroups: matched,
        missedGroups: missed,
      }
    }

    case 'order': {
      if (!Array.isArray(answer) || answer.length !== question.correctOrder.length) {
        return { correct: false }
      }
      const positionResults = question.correctOrder.map((id, index) => answer[index] === id)
      const hits = positionResults.filter(Boolean).length
      const earnedRatio = question.correctOrder.length === 0 ? 0 : hits / question.correctOrder.length
      return {
        correct: positionResults.every(Boolean),
        earnedRatio,
        positionResults,
      }
    }

    case 'matrix': {
      if (typeof answer !== 'object' || answer === null || Array.isArray(answer)) {
        return { correct: false }
      }
      const map = answer as Record<string, string>
      const allCells = question.rows.flatMap((row) => row.cells)
      const primarySpec: Record<string, CellAcceptance[]> = Object.fromEntries(
        allCells.map((cell) => [cell.id, cell.accepted]),
      )
      const candidates = [primarySpec, ...(question.alternateSolutions ?? [])]

      let bestResults: Record<string, boolean> = {}
      let bestHits = -1
      for (const spec of candidates) {
        const results: Record<string, boolean> = {}
        let hits = 0
        for (const cell of allCells) {
          const ok = cellMatches(map[cell.id] ?? '', spec[cell.id] ?? cell.accepted)
          results[cell.id] = ok
          if (ok) hits++
        }
        if (hits > bestHits) {
          bestHits = hits
          bestResults = results
        }
      }

      const earnedRatio = allCells.length === 0 ? 0 : Math.max(0, bestHits) / allCells.length
      const passRatio = question.passRatio ?? 1
      return {
        correct: earnedRatio >= passRatio,
        earnedRatio,
        cellResults: bestResults,
      }
    }

    case 'frame-table':
      if (typeof answer !== 'object' || answer === null || Array.isArray(answer)) {
        return { correct: false }
      }
      return gradeFrameTable(question, answer as Record<string, string>)

    case 'gantt-build': {
      if (typeof answer !== 'object' || answer === null || Array.isArray(answer)) {
        return { correct: false }
      }
      const map = answer as Record<string, GanttUserSlice[]>
      const chartResults: Record<string, boolean> = {}
      let hits = 0
      for (const chart of question.charts) {
        const userSlices = Array.isArray(map[chart.id]) ? map[chart.id]! : []
        const expectedPrimary = schedule(chart.processes, chart.algorithm, {
          quantum: chart.quantum,
          rrTie: 'arrival-first',
          contextSwitch: chart.contextSwitchOverhead,
        }).slices
        let ok = slicesMatch(expectedPrimary, userSlices)
        if (!ok && chart.algorithm === 'rr' && chart.acceptBothRrTies) {
          const expectedAlt = schedule(chart.processes, chart.algorithm, {
            quantum: chart.quantum,
            rrTie: 'preempted-first',
            contextSwitch: chart.contextSwitchOverhead,
          }).slices
          ok = slicesMatch(expectedAlt, userSlices)
        }
        chartResults[chart.id] = ok
        if (ok) hits++
      }
      const earnedRatio = question.charts.length === 0 ? 0 : hits / question.charts.length
      return {
        correct: hits === question.charts.length && question.charts.length > 0,
        earnedRatio,
        chartResults,
      }
    }
  }
}

export function isAnswered(question: Question, answer: AnswerValue | undefined): boolean {
  if (answer === undefined) return false
  switch (question.type) {
    case 'mcq':
      return typeof answer === 'string' && answer.length > 0
    case 'tf':
      return typeof answer === 'boolean'
    case 'fill':
    case 'matrix':
    case 'frame-table':
      return (
        typeof answer === 'object' &&
        answer !== null &&
        !Array.isArray(answer) &&
        Object.values(answer as Record<string, string>).some((v) => v.trim().length > 0)
      )
    case 'short':
      if (typeof answer === 'string') return answer.trim().length > 0
      if (typeof answer === 'object' && answer !== null && !Array.isArray(answer)) {
        return Object.values(answer as Record<string, string>).some((v) => v.trim().length > 0)
      }
      return false
    case 'order':
      return Array.isArray(answer) && answer.length === question.items.length
    case 'gantt-build':
      return (
        typeof answer === 'object' &&
        answer !== null &&
        !Array.isArray(answer) &&
        Object.values(answer as Record<string, GanttUserSlice[]>).some(
          (slices) => Array.isArray(slices) && slices.length > 0,
        )
      )
  }
}

export function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds))
  const hours = Math.floor(safe / 3600)
  const minutes = Math.floor((safe % 3600) / 60)
  const seconds = safe % 60
  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
  }
  return `${minutes}:${String(seconds).padStart(2, '0')}`
}
