import { describe, expect, it } from 'vitest'
import { chapter5Questions, getQuestion } from './questions'
import { chapter1Coverage, chapter5Coverage, duplicateSourceKeyList } from './coverage'
import { chapter5FinalAssessmentQuiz, chapter5SectionQuizzes, questionsForSection } from './quizzes'
import { chapter5Sections } from './chapter5'
import { chapters, getChapter, sectionInChapter } from './chapters'
import type { Block, LText } from '../types'

const arabicPattern = /[؀-ۿݐ-ݿ]/

describe('Chapter 5 question bank', () => {
  it('has 17 final-exam implementations, all owned by Chapter 5', () => {
    expect(chapter5Questions).toHaveLength(17)
    for (const question of chapter5Questions) {
      expect(question.origin).toBe('historical')
      expect(question.chapterId).toBe('chapter-5')
      expect(question.id.startsWith('c5-'), question.id).toBe(true)
      expect(question.explanation.ar, question.id).toBeTruthy()
      expect(question.prompt, question.id).not.toMatch(arabicPattern)
    }
  })

  it('has no review items', () => {
    expect(chapter5Questions.filter((question) => question.answerStatus === 'needs-review')).toEqual([])
  })
})

describe('Chapter 5 coverage ledger', () => {
  it('reconciles every final paper and the totals', () => {
    expect(chapter5Coverage.validate()).toEqual([])
    expect(duplicateSourceKeyList).toEqual([])
    expect(chapter5Coverage.summary).toMatchObject({
      total: 318,
      relevant: 25,
      implemented: 25,
      excluded: 293,
      unique: 17,
      owned: 17,
      crossRef: 0,
      duplicatePairs: 8,
      duplicateOccurrences: 8,
      review: 0,
    })
    expect(chapter1Coverage.summary.total).toBe(chapter5Coverage.summary.total)
  })

  it('records the expected relevant items per final paper', () => {
    const relevant = Object.fromEntries(chapter5Coverage.examCoverage.map((entry) => [entry.audit.examId, entry.relevant]))
    expect(relevant).toEqual({
      final_2024: 6,
      final_2023: 6,
      final_nodate: 6,
      final_nodate2: 1,
      final_2020: 6,
    })
  })
})

describe('Chapter 5 quizzes', () => {
  it('has four lessons, each with its own past-final questions', () => {
    expect(chapter5Sections.map((section) => [section.id, questionsForSection(section.id).length])).toEqual([
      ['c5-critical-section', 6],
      ['c5-hardware', 4],
      ['c5-semaphores', 5],
      ['c5-classic', 2],
    ])
  })

  it('places every Chapter 5 question in exactly one section quiz', () => {
    const quizIds = chapter5SectionQuizzes.flatMap((quiz) => quiz.questionIds)
    for (const question of chapter5Questions) expect(quizIds.filter((id) => id === question.id), question.id).toHaveLength(1)
  })

  it('has a final assessment sampling every lesson', () => {
    const chapter = getChapter('chapter-5')
    const questions = chapter5FinalAssessmentQuiz.questionIds.map((id) => getQuestion(id))
    expect(questions).toHaveLength(15)
    expect(new Set(chapter5FinalAssessmentQuiz.questionIds).size).toBe(15)
    expect(new Set(questions.map((question) => sectionInChapter(chapter, question)?.id)).size).toBe(chapter5Sections.length)
    expect(chapter.meta.theme).toBe('jade')
  })
})

function texts(value: unknown): string[] {
  if (typeof value === 'string') return [value]
  if (Array.isArray(value)) return value.flatMap(texts)
  if (value && typeof value === 'object') return Object.values(value as Record<string, unknown>).flatMap(texts)
  return []
}

describe('study text never cites slide numbers or Arabic slide references', () => {
  it.each(chapters.map((chapter) => [chapter.meta.id, chapter] as const))('%s', (_id, chapter) => {
    const pattern = /(?:\bslides?\s*\d|السلايدز)/i
    for (const text of [...texts(chapter.meta.lede), ...texts(chapter.meta.checklist)]) {
      expect(text, `${chapter.meta.id}: ${text}`).not.toMatch(pattern)
    }
    for (const section of chapter.sections) {
      const all = [
        section.kicker,
        ...texts(section.summary),
        ...texts(section.tldr),
        ...texts(section.objectives),
        ...texts(section.examFocus),
        ...texts(section.keyTerms),
        ...section.blocks.flatMap((block: Block) => texts(block)),
      ]
      for (const text of all) expect(text, `${section.id}: ${text}`).not.toMatch(pattern)
    }
    for (const question of chapter.ownedQuestions) {
      const all = [
        question.prompt,
        ...texts(question.explanation as LText),
        ...texts(question.takeaway),
        ...texts('optionNotes' in question ? question.optionNotes : {}),
      ]
      for (const text of all) expect(text, `${question.id}: ${text}`).not.toMatch(pattern)
    }
  })
})
