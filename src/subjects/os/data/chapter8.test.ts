import { describe, expect, it } from 'vitest'
import { chapter8Coverage } from './coverage'
import { chapter8FinalAssessmentQuestionIds, chapter8Sections } from './chapter8'
import { chapter8Questions } from './chapter8/questions'
import { getQuestion } from './questions'
import { questionsForSection } from './quizzes'
import { gradeQuestion } from '../lib/grading'

describe('Chapter 8 coverage & bank integrity', () => {
  it('reconciles all 11 past final exams (501 source items) with zero missing items', () => {
    expect(chapter8Coverage.validate()).toEqual([])
    expect(chapter8Coverage.examCoverage).toHaveLength(11)
    expect(chapter8Coverage.summary).toMatchObject({
      total: 501,
      relevant: 103,
      implemented: 103,
      excluded: 398,
      unique: 75,
      owned: 74,
      crossRef: 1,
      duplicateOccurrences: 28,
      review: 1,
    })
  })

  it('distributes all 75 unique Chapter 8 questions across the 5 progressive sections', () => {
    expect(chapter8Questions).toHaveLength(74)
    expect(chapter8Sections.map((s) => [s.id, questionsForSection(s.id).length])).toEqual([
      ['c8-foundations', 17],
      ['c8-contiguous', 20],
      ['c8-segmentation', 9],
      ['c8-paging', 23], // 22 owned + 1 cross-ref (c3-context-switch-tlb)
      ['c8-page-tables', 6],
    ])
  })

  it('builds a valid 25-question cross-section Chapter 8 final assessment', () => {
    expect(chapter8FinalAssessmentQuestionIds).toHaveLength(25)
    expect(new Set(chapter8FinalAssessmentQuestionIds).size).toBe(25)
    const items = chapter8FinalAssessmentQuestionIds.map((id) => getQuestion(id))
    expect(items.every((q) => q.chapterId === 'chapter-8' && q.origin === 'historical' && !q.unscored)).toBe(true)
    expect(new Set(items.map((q) => q.sectionId)).size).toBe(5)
  })

  it('grades the interactive 5-hole fit matrix (Final 2017 Q6 / 2019 Spring Q7) accurately', () => {
    const q = getQuestion('c8-fit-5holes-calc')
    const pass = gradeQuestion(q, {
      ff1: '500K', ff2: '600K', ff3: '288K', ff4: 'Wait', ffwin: 'No',
      bf1: '300K', bf2: '500K', bf3: '200K', bf4: '600K', bfwin: 'Yes',
      wf1: '600K', wf2: '500K', wf3: '388K', wf4: 'Must wait', wfwin: 'No',
    })
    expect(pass.correct).toBe(true)

    const alt = gradeQuestion(q, {
      ff1: '500', ff2: '600', ff3: '500', ff4: 'none', ffwin: 'No',
      bf1: '300', bf2: '500', bf3: '200', bf4: '600', bfwin: 'Yes',
      wf1: '600', wf2: '500', wf3: '600', wf4: 'wait', wfwin: 'No',
    })
    expect(alt.correct).toBe(true)
  })

  it('grades the interactive 3-scheme comparison matrix (Final 2016 Q8) and paging bit matrix (Final 2015 Q7)', () => {
    const compare = getQuestion('c8-compare-3schemes-matrix')
    expect(
      gradeQuestion(compare, {
        c_ext: 'Yes', c_int: 'No', c_shr: 'Difficult',
        s_ext: 'Yes', s_int: 'No', s_shr: 'Easy',
        p_ext: 'No', p_int: 'Yes', p_shr: 'Moderate',
      }).correct,
    ).toBe(true)

    const bits = getQuestion('c8-paging-8p-1024w-calc')
    expect(gradeQuestion(bits, { logical: '13', physical: '15' }).correct).toBe(true)
    expect(gradeQuestion(bits, { logical: '14', physical: '15' }).correct).toBe(false)
  })
})
