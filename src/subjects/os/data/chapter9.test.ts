import { describe, expect, it } from 'vitest'
import { chapter9Coverage } from './coverage'
import { chapter9FinalAssessmentQuestionIds, chapter9Sections } from './chapter9'
import { chapter9Questions } from './chapter9/questions'
import { getQuestion } from './questions'
import { questionsForSection } from './quizzes'
import { gradeQuestion } from '../lib/grading'
import { frameCellId, frameFaultId, frameTableSolution } from '../lib/frameTable'

describe('Chapter 9 coverage & bank integrity', () => {
  it('reconciles all 11 past final exams (506 source items) with zero missing items', () => {
    expect(chapter9Coverage.validate()).toEqual([])
    expect(chapter9Coverage.examCoverage).toHaveLength(11)
    expect(chapter9Coverage.summary).toMatchObject({
      total: 506,
      relevant: 85,
      implemented: 85,
      excluded: 421,
      unique: 61,
      owned: 60,
      crossRef: 1,
      duplicateOccurrences: 24,
      review: 0,
    })
  })

  it('distributes all 61 unique Chapter 9 questions across the 5 progressive sections', () => {
    expect(chapter9Questions).toHaveLength(60)
    expect(chapter9Sections.map((s) => [s.id, questionsForSection(s.id).length])).toEqual([
      ['c9-demand-paging', 19], // 18 owned + 1 cross-ref (c8-paging-protect-share-vm-essay)
      ['c9-replacement-core', 19],
      ['c9-lru-approx', 5],
      ['c9-frame-allocation', 7],
      ['c9-thrashing', 11],
    ])
  })

  it('builds a valid 24-question cross-section Chapter 9 final assessment', () => {
    expect(chapter9FinalAssessmentQuestionIds).toHaveLength(24)
    expect(new Set(chapter9FinalAssessmentQuestionIds).size).toBe(24)
    const items = chapter9FinalAssessmentQuestionIds.map((id) => getQuestion(id))
    expect(items.every((q) => q.chapterId === 'chapter-9' && q.origin === 'historical' && !q.unscored)).toBe(true)
    expect(new Set(items.map((q) => q.sectionId)).size).toBe(5)
  })

  it('grades all 4 past-final page-replacement matrices accurately', () => {
    expect(gradeQuestion(getQuestion('c9-repl-22ref-3f-matrix'), { lru: '12', fifo: '15', opt: '9' }).correct).toBe(true)
    expect(gradeQuestion(getQuestion('c9-repl-20ref-3f-matrix'), { lru: '12', fifo: '15', opt: '9' }).correct).toBe(true)
    expect(
      gradeQuestion(getQuestion('c9-repl-20ref-4f-matrix'), {
        fifo_f: '14',
        fifo_r: '10',
        lru_f: '10',
        lru_r: '6',
        opt_f: '8',
        opt_r: '4',
      }).correct,
    ).toBe(true)
    expect(
      gradeQuestion(getQuestion('c9-repl-20ref-4f-matrix'), {
        fifo_f: '14',
        fifo_r: '14', // Wrong: confused replacements with faults!
        lru_f: '10',
        lru_r: '6',
        opt_f: '8',
        opt_r: '4',
      }).correct,
    ).toBe(false)
    expect(gradeQuestion(getQuestion('c9-repl-20ref-5f-matrix'), { fifo: '10', opt: '7', lru: '8' }).correct).toBe(true)
  })

  describe('Final 2025 Q3b frame table', () => {
    const question = getQuestion('c9-repl-lru-fifo-table-matrix')
    if (question.type !== 'frame-table') throw new Error('Q3b must be a frame table.')
    const solution = frameTableSolution(question)
    const frames = (table: string) =>
      question.reference.map((_, step) => [0, 1, 2].map((row) => solution[frameCellId(table, row, step)] ?? '-').join(''))
    const faults = (table: string) => question.reference.map((_, step) => (solution[frameFaultId(table, step)] ? 'F' : '.')).join('')

    it('matches the hand-worked table', () => {
      expect(frames('lru').join(' ')).toBe(
        '7-- 70- 701 201 201 203 203 403 402 432 032 032 032 132 132 102 102 107 107 107',
      )
      expect(faults('lru')).toBe('FFFF.F.FFFF..F.F.F..')
      expect(frames('fifo').join(' ')).toBe(
        '7-- 70- 701 201 201 231 230 430 420 423 023 023 023 013 012 012 012 712 702 701',
      )
      expect(faults('fifo')).toBe('FFFF.FFFFFF..FF..FFF')
      expect([solution.lru, solution.fifo]).toEqual(['12', '15'])
      expect(gradeQuestion(question, solution)).toMatchObject({ correct: true, earnedRatio: 1 })
    })

    it('accepts pages in any frame row and empty columns on hits', () => {
      const moved = { ...solution }
      for (const table of ['lru', 'fifo']) {
        question.reference.forEach((_, step) => {
          const [a, b, c] = [0, 1, 2].map((row) => frameCellId(table, row, step))
          const hit = !solution[frameFaultId(table, step)]
          ;[moved[a!], moved[b!], moved[c!]] = hit ? ['', '', ''] : [solution[c!] ?? '', solution[a!]!, solution[b!] ?? '']
        })
      }
      expect(gradeQuestion(question, moved).correct).toBe(true)
    })

    it.each([
      ['a wrong page', { 'lru-f0-5': '9' }, 'lru-f0-5'],
      ['a repeated page', { 'lru-f1-5': '2' }, 'lru-f1-5'],
      ['a missing page on a fault', { 'fifo-f2-5': '' }, 'fifo-f2-5'],
      ['a page too early', { 'lru-f1-0': '0' }, 'lru-f1-0'],
      ['a half-filled hit column', { 'lru-f0-4': '' }, 'lru-f0-4'],
      ['a missed fault', { 'lru-x-3': '' }, 'lru-x-3'],
      ['a fault marked on a hit', { 'fifo-x-4': 'F' }, 'fifo-x-4'],
      ['a wrong total', { fifo: '12' }, 'fifo'],
    ])('rejects %s and marks only that cell', (_name, change, cell) => {
      const detail = gradeQuestion(question, { ...solution, ...change } as Record<string, string>)
      expect(detail.correct).toBe(false)
      expect(Object.entries(detail.cellResults!).filter(([, ok]) => !ok).map(([id]) => id)).toEqual([cell])
    })

    it('does not accept the totals alone', () => {
      const detail = gradeQuestion(question, { lru: '12', fifo: '15' })
      expect(detail.correct).toBe(false)
      expect(detail.earnedRatio).toBeLessThan(0.1)
    })
  })

  it('grades the Final 2018 Q9 algorithm ranking & Belady matrix strictly (requiring BOTH FIFO and Second-chance)', () => {
    const q = getQuestion('c9-rank-belady-matrix')
    expect(
      gradeQuestion(q, {
        opt_rank: '1',
        opt_bel: 'No',
        lru_rank: '2',
        lru_bel: 'No',
        sc_rank: '3',
        sc_bel: 'Yes',
        fifo_rank: '4',
        fifo_bel: 'Yes',
      }).correct,
    ).toBe(true)

    // Marking Second-chance as No must fail!
    expect(
      gradeQuestion(q, {
        opt_rank: '1',
        opt_bel: 'No',
        lru_rank: '2',
        lru_bel: 'No',
        sc_rank: '3',
        sc_bel: 'No',
        fifo_rank: '4',
        fifo_bel: 'Yes',
      }).correct,
    ).toBe(false)
  })

  it('grades the Final 2017 Q7 Thrashing essay strictly on Cause, Detection, and Elimination', () => {
    const essay = getQuestion('c9-thrashing-cause-detect-cure-essay')
    const full = gradeQuestion(
      essay,
      'Cause: processes do not have enough frames for their active localities. Detection: low CPU utilization with high page-fault rate or D = sum WSS > m. Elimination: suspend or swap out a process to reduce degree of multiprogramming and use local replacement.',
    )
    expect(full.correct).toBe(true)

    const missingCure = gradeQuestion(
      essay,
      'Cause: insufficient frames for localities. Detection: low CPU utilization and high page-fault rate.',
    )
    expect(missingCure.correct).toBe(false)

    expect(gradeQuestion(getQuestion('c9-local-own-frames-fill'), { b1: 'Local' }).correct).toBe(true)
  })
})
