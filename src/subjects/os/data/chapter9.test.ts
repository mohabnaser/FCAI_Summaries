import { describe, expect, it } from 'vitest'
import { chapter9Coverage } from './coverage'
import { chapter9FinalAssessmentQuestionIds, chapter9Sections } from './chapter9'
import { chapter9Questions } from './chapter9/questions'
import { getQuestion } from './questions'
import { questionsForSection } from './quizzes'
import { gradeQuestion } from '../lib/grading'

describe('Chapter 9 coverage & bank integrity', () => {
  it('reconciles all 11 past final exams (501 source items) with zero missing items', () => {
    expect(chapter9Coverage.validate()).toEqual([])
    expect(chapter9Coverage.examCoverage).toHaveLength(11)
    expect(chapter9Coverage.summary).toMatchObject({
      total: 501,
      relevant: 83,
      implemented: 83,
      excluded: 418,
      unique: 59,
      owned: 58,
      crossRef: 1,
      duplicateOccurrences: 24,
      review: 0,
    })
  })

  it('distributes all 59 unique Chapter 9 questions across the 5 progressive sections', () => {
    expect(chapter9Questions).toHaveLength(58)
    expect(chapter9Sections.map((s) => [s.id, questionsForSection(s.id).length])).toEqual([
      ['c9-demand-paging', 18], // 17 owned + 1 cross-ref (c8-paging-protect-share-vm-essay)
      ['c9-replacement-core', 18],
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

  it('grades all 5 past-final page-replacement matrices accurately', () => {
    expect(gradeQuestion(getQuestion('c9-repl-22ref-3f-matrix'), { lru: '12', fifo: '15', opt: '9' }).correct).toBe(true)
    expect(gradeQuestion(getQuestion('c9-repl-lru-fifo-table-matrix'), { lru: '12', fifo: '15' }).correct).toBe(true)
    expect(gradeQuestion(getQuestion('c9-repl-lru-fifo-table-matrix'), { lru: '15', fifo: '12' }).correct).toBe(false)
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
