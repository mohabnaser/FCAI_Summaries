import { describe, expect, it } from 'vitest'
import { chapter5Questions, getQuestion } from './questions'
import { chapter1Coverage, chapter5Coverage, duplicateSourceKeyList } from './coverage'
import { chapter5FinalAssessmentQuiz, chapter5SectionQuizzes, questionsForSection } from './quizzes'
import { chapter5Sections } from './chapter5'
import { gradeQuestion } from '../lib/grading'
import { chapters, getChapter, sectionInChapter } from './chapters'
import type { Block, LText } from '../types'

const arabicPattern = /[؀-ۿݐ-ݿ]/

describe('Chapter 5 question bank', () => {
  it('has 35 final-exam implementations (2015–2025), all owned by Chapter 5', () => {
    expect(chapter5Questions).toHaveLength(35)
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

  it('merges 2015–2019 verbatim duplicates and marks official typed professor keys', () => {
    const petersonBusy = getQuestion('c5-peterson-busy-waiting-tf')
    expect(petersonBusy.answerStatus).toBe('official-key')
    expect(petersonBusy.sourceRefs.map((ref) => `${ref.examId}:${ref.question}`)).toEqual([
      'final_2015:Q1.16',
      'final_2016:Q1.20',
      'final_2019_spring:Q1.16',
    ])

    const semEssay = getQuestion('c5-semaphores-essay')
    expect(semEssay.answerStatus).toBe('official-key')
    expect(semEssay.sourceRefs.map((ref) => `${ref.examId}:${ref.question}`)).toEqual(['final_2019_fall:Q5'])

    const diningSemEssay = getQuestion('c5-dining-philosophers-sem-essay')
    expect(diningSemEssay.answerStatus).toBe('official-key')
    expect(diningSemEssay.sourceRefs.map((ref) => `${ref.examId}:${ref.question}`)).toEqual(['final_2019_spring:Q5'])
  })
})

describe('Final 2025 essays', () => {
  it('passes their own model answers and rejects an answer that misses a point', () => {
    const mutex = getQuestion('c5-bounded-buffer-why-mutex-essay')
    const requirements = getQuestion('c5-cs-three-requirements-essay')
    if (mutex.type !== 'short' || requirements.type !== 'short') throw new Error('Both questions are essays.')
    expect(gradeQuestion(mutex, mutex.modelAnswer).correct).toBe(true)
    expect(gradeQuestion(mutex, 'empty and full count the slots.').correct).toBe(false)
    expect(gradeQuestion(requirements, { problem: requirements.modelAnswer, requirements: requirements.modelAnswer }).correct).toBe(true)
    expect(
      gradeQuestion(requirements, { problem: 'A protocol for shared data.', requirements: 'Mutual exclusion and progress.' }).correct,
    ).toBe(false)
  })
})

describe('Chapter 5 coverage ledger', () => {
  it('reconciles all 11 final papers (506 items) matching Chapter 1 totals', () => {
    expect(chapter5Coverage.validate()).toEqual([])
    expect(duplicateSourceKeyList).toEqual([])
    expect(chapter5Coverage.summary.total).toBe(chapter1Coverage.summary.total)
    expect(chapter5Coverage.summary).toMatchObject({
      total: 506,
      relevant: 48,
      implemented: 48,
      excluded: 458,
      unique: 35,
      owned: 35,
      crossRef: 0,
      duplicatePairs: 12,
      duplicateOccurrences: 13,
      review: 0,
    })
  })

  it('records the expected relevant items across all 11 final papers', () => {
    const relevant = Object.fromEntries(chapter5Coverage.examCoverage.map((entry) => [entry.audit.examId, entry.relevant]))
    expect(relevant).toEqual({
      final_2025: 7,
      final_2024: 6,
      final_2023: 6,
      final_nodate: 6,
      final_2020: 6,
      final_2019_spring: 4,
      final_2019_fall: 2,
      final_nodate2: 1,
      final_2017: 4,
      final_2016: 2,
      final_2015: 4,
    })
  })
})

describe('Chapter 5 quizzes', () => {
  it('has four lessons, each with its own past-final questions', () => {
    expect(chapter5Sections.map((section) => [section.id, questionsForSection(section.id).length])).toEqual([
      ['c5-critical-section', 13],
      ['c5-hardware', 6],
      ['c5-semaphores', 8],
      ['c5-classic', 8],
    ])
  })

  it('places every Chapter 5 question in exactly one section quiz', () => {
    const quizIds = chapter5SectionQuizzes.flatMap((quiz) => quiz.questionIds)
    for (const question of chapter5Questions) expect(quizIds.filter((id) => id === question.id), question.id).toHaveLength(1)
  })

  it('has a 22-question final assessment sampling every lesson', () => {
    const chapter = getChapter('chapter-5')
    const questions = chapter5FinalAssessmentQuiz.questionIds.map((id) => getQuestion(id))
    expect(questions).toHaveLength(22)
    expect(new Set(chapter5FinalAssessmentQuiz.questionIds).size).toBe(22)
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
