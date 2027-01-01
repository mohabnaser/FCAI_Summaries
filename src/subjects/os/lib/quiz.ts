import type { Question } from '../types'
import {
  gradeQuestion,
  type AnswerValue,
  type GanttUserSlice,
  type GradeDetail,
} from './grading'
import { frameCellId, frameFaultId, frameTableSolution } from './frameTable'
import { schedule } from './scheduling'

export interface GradedQuestion {
  question: Question
  answer: AnswerValue | undefined
  detail: GradeDetail
  correctAnswer: string
}

export interface QuizResult {
  graded: GradedQuestion[]
  results: Record<string, boolean>
  answers: Record<string, AnswerValue>
  score: number
  total: number
  unanswered: number
  flagged: number
  attemptedAt: number
}

/** Essays are compared with the model answer by the student; keyword matching cannot judge meaning. */
export function isSelfChecked(question: Question): boolean {
  return question.type === 'short'
}

/** Whether a question counts towards the quiz score, misses and accuracy. */
export function countsForScore(question: Question): boolean {
  return !question.unscored && !isSelfChecked(question)
}

/** A blank's display name: its own label, unless it is the generic "Blank N". */
export function blankLabel(blank: { label: string }, index: number, count: number): string {
  if (blank.label && !/^Blank \d+$/i.test(blank.label)) return blank.label
  return count > 1 ? `Blank ${index + 1}` : 'Your answer'
}

export function correctAnswerText(question: Question): string {
  switch (question.type) {
    case 'mcq':
      return (
        question.options.find((option) => option.id === question.correct)?.text ??
        'None of the printed options matches the computed answer — see the explanation.'
      )
    case 'tf':
      return question.correct ? 'True' : 'False'
    case 'fill': {
      const count = question.blanks.length
      const labelled = question.blanks.some(
        (blank, index) => blankLabel(blank, index, count) !== `Blank ${index + 1}`,
      )
      return question.blanks
        .map((blank, index) =>
          count > 1 ? `${blankLabel(blank, index, count)}: ${blank.accepted[0]}` : blank.accepted[0],
        )
        .join(labelled && count > 2 ? '\n' : ' · ')
    }
    case 'short':
      return question.modelAnswer
    case 'order': {
      const byId = new Map(question.items.map((item) => [item.id, item.label]))
      return question.correctOrder
        .map((id, index) => `${index + 1}. ${byId.get(id) ?? id}`)
        .join(' → ')
    }
    case 'matrix': {
      const colHeaders = question.columns
        .slice(1)
        .map((c) => (typeof c === 'string' ? c : c.en))
        .join(' | ')
      const body = question.rows
        .map(
          (row) =>
            `${row.label}: ${row.cells.map((cell) => cell.display).join(' | ')}`,
        )
        .join('\n')
      return colHeaders ? `Columns: ${colHeaders}\n${body}` : body
    }
    case 'frame-table': {
      const solution = frameTableSolution(question)
      return question.tables
        .map((table) => {
          const columns = question.reference.map((page, step) => {
            const frames = Array.from({ length: question.frameCount }, (_, row) => solution[frameCellId(table.id, row, step)])
            return `${page}: ${frames.filter(Boolean).join(' ')}${solution[frameFaultId(table.id, step)] ? ' (fault)' : ''}`
          })
          return `${table.label}: ${solution[table.id]} page faults\n${columns.join(' · ')}`
        })
        .join('\n')
    }
    case 'gantt-build': {
      return question.charts
        .map((chart) => {
          const result = schedule(chart.processes, chart.algorithm, {
            quantum: chart.quantum,
            contextSwitch: chart.contextSwitchOverhead,
          })
          const seq = result.slices
            .map((slice) => `${slice.kind === 'cs' ? 'CS' : (slice.pid ?? 'IDLE')}[${slice.start}–${slice.end}]`)
            .join(' · ')
          return `${chart.label}: ${seq}`
        })
        .join('\n')
    }
  }
}

export function buildQuizResult(
  questions: Question[],
  answers: Record<string, AnswerValue>,
  attemptedAt = Date.now(),
): QuizResult {
  const graded = questions.map((question) => {
    const answer = answers[question.id]
    const detail = gradeQuestion(question, answer)
    return {
      question,
      answer,
      detail,
      correctAnswer: correctAnswerText(question),
    }
  })
  const scored = graded.filter((entry) => countsForScore(entry.question))
  return {
    graded,
    results: Object.fromEntries(graded.filter((entry) => !isSelfChecked(entry.question)).map((entry) => [entry.question.id, entry.detail.correct])),
    answers,
    score: scored.filter((entry) => entry.detail.correct).length,
    total: scored.length,
    unanswered: scored.filter((entry) => answerIsEmpty(entry.answer)).length,
    flagged: graded.filter((entry) => entry.question.unscored).length,
    attemptedAt,
  }
}

export function answerIsEmpty(answer: AnswerValue | undefined): boolean {
  if (answer === undefined) return true
  if (typeof answer === 'string') return answer.trim().length === 0
  if (typeof answer === 'boolean') return false
  if (Array.isArray(answer)) return answer.length === 0
  if (typeof answer === 'object' && answer !== null) {
    const values = Object.values(answer)
    if (values.length === 0) return true
    return values.every((value) => {
      if (typeof value === 'string') return value.trim().length === 0
      if (Array.isArray(value)) return (value as GanttUserSlice[]).length === 0
      return true
    })
  }
  return false
}
