import { describe, expect, it } from 'vitest'
import { chapter3Questions, getQuestion } from './questions'
import { chapter1Coverage, chapter3Coverage, duplicateSourceKeyList } from './coverage'
import { chapter3FinalAssessmentQuiz, chapter3SectionQuizzes, questionsForSection } from './quizzes'
import { chapter3Sections } from './chapter3'
import { getChapter, sectionInChapter } from './chapters'

const arabicPattern = /[؀-ۿݐ-ݿ]/

describe('Chapter 3 question bank', () => {
  it('has 49 final-exam implementations (2015–2025), all owned by Chapter 3', () => {
    expect(chapter3Questions).toHaveLength(49)
    for (const question of chapter3Questions) {
      expect(question.origin).toBe('historical')
      expect(question.chapterId).toBe('chapter-3')
      expect(question.id.startsWith('c3-') || question.id === 's4-degree-mcq', question.id).toBe(true)
      expect(question.sourceRefs.length, question.id).toBeGreaterThan(0)
    }
  })

  it('keeps stems, options and model answers in English with Arabic explanations', () => {
    for (const question of chapter3Questions) {
      expect(question.prompt, question.id).not.toMatch(arabicPattern)
      if (question.type === 'mcq') for (const option of question.options) expect(option.text).not.toMatch(arabicPattern)
      if (question.type === 'short') expect(question.modelAnswer).not.toMatch(arabicPattern)
      expect(question.explanation.ar, question.id).toBeTruthy()
      expect(question.takeaway.ar, question.id).toBeTruthy()
    }
  })

  it('flags only the 2020 CPU-bound reversal for review and excludes it from scoring', () => {
    const review = chapter3Questions.filter((question) => question.answerStatus === 'needs-review')
    expect(review.map((question) => question.id)).toEqual(['c3-cpu-bound-ready-queue'])
    expect(review[0].unscored).toBe(true)
  })

  it('merges 2015–2019 verbatim duplicates and marks official professor keys', () => {
    const passive = getQuestion('c3-process-passive-tf')
    expect(passive.answerStatus).toBe('official-key')
    expect(passive.sourceRefs.map((ref) => `${ref.examId}:${ref.question}`)).toEqual([
      'final_2015:Q1.9',
      'final_2016:Q1.18',
      'final_2019_spring:Q1.9',
    ])

    const directMailbox = getQuestion('c3-direct-mailbox-tf')
    expect(directMailbox.sourceRefs.map((ref) => `${ref.examId}:${ref.question}`)).toEqual([
      'final_2023:Q1.28',
      'final_nodate:Q1.28',
      'final_2016:Q1.16',
    ])

    const csActions = getQuestion('c3-context-switch-actions-essay')
    expect(csActions.answerStatus).toBe('official-key')
    expect(csActions.sourceRefs.map((ref) => `${ref.examId}:${ref.question}`)).toEqual([
      'final_2015:Q5',
      'final_2019_spring:Q4',
    ])
  })
})

describe('Chapter 3 coverage ledger', () => {
  it('reconciles all 11 final papers (506 items) matching Chapter 1 totals', () => {
    expect(chapter3Coverage.validate()).toEqual([])
    expect(duplicateSourceKeyList).toEqual([])
    expect(chapter3Coverage.summary.total).toBe(chapter1Coverage.summary.total)
    expect(chapter3Coverage.summary).toMatchObject({
      total: 506,
      relevant: 77,
      implemented: 77,
      excluded: 429,
      unique: 57,
      owned: 49,
      crossRef: 10,
      duplicatePairs: 16,
      duplicateOccurrences: 20,
      review: 1,
    })
  })

  it('records the expected relevant items across all 11 final papers', () => {
    const relevant = Object.fromEntries(chapter3Coverage.examCoverage.map((entry) => [entry.audit.examId, entry.relevant]))
    expect(relevant).toEqual({
      final_2025: 5,
      final_2024: 12,
      final_2023: 8,
      final_nodate: 8,
      final_2020: 17,
      final_2019_spring: 4,
      final_2019_fall: 3,
      final_nodate2: 6,
      final_2017: 4,
      final_2016: 6,
      final_2015: 4,
    })
  })

  it('maps items already built in Chapters 1 and 2 to those implementations', () => {
    const crossRefs = chapter3Coverage.examCoverage
      .flatMap((entry) => entry.mappings)
      .filter((mapping) => mapping.crossRef)
      .map((mapping) => `${mapping.examId}:${mapping.sourceQuestion}→${mapping.implementationId}`)
    expect(crossRefs.sort()).toEqual(
      [
        'final_2024:Q1.39→c2-fork-create',
        'final_2024:Q1.49→c2-ipc-operations-2024',
        'final_2023:Q2.37→c2-fork-exit',
        'final_2023:Q2.38→c2-ipc-models-mcq',
        'final_nodate:Q2.37→c2-fork-exit',
        'final_nodate:Q2.38→c2-ipc-models-mcq',
        'final_nodate2:Q1.5→s6-process-fill',
        'final_nodate2:Q1.8→c2-ipc-models-fill',
        'final_2020:Q2.23→c2-fork-create-2020',
        'final_2020:Q2.33→c2-ipc-operations-2020',
      ].sort(),
    )
  })

  it('owns the unified degree-of-multiprogramming MCQ across Final 2024 and Final 2020', () => {
    const question = getQuestion('s4-degree-mcq')
    expect(question.chapterId).toBe('chapter-3')
    expect(question.sourceRefs.map((ref) => `${ref.examId}:${ref.question}`)).toEqual([
      'final_2024:Q1.47',
      'final_2020:Q2.27',
    ])
  })
})

describe('Chapter 3 quizzes', () => {
  it('has five sections, each with its own past-final questions', () => {
    expect(chapter3Sections).toHaveLength(5)
    expect(chapter3Sections.map((section) => [section.id, questionsForSection(section.id).length])).toEqual([
      ['c3-process-concept', 11],
      ['c3-scheduling', 20],
      ['c3-operations', 6],
      ['c3-ipc', 13],
      ['c3-client-server', 7],
    ])
  })

  it('places every Chapter 3 question in exactly one section quiz', () => {
    const quizIds = chapter3SectionQuizzes.flatMap((quiz) => quiz.questionIds)
    for (const question of chapter3Questions) {
      expect(quizIds.filter((id) => id === question.id), question.id).toHaveLength(1)
    }
  })

  it('has a 26-question final assessment that samples every section with scored final-exam items', () => {
    const chapter = getChapter('chapter-3')
    const questions = chapter3FinalAssessmentQuiz.questionIds.map((id) => getQuestion(id))
    expect(questions).toHaveLength(26)
    expect(new Set(chapter3FinalAssessmentQuiz.questionIds).size).toBe(26)
    expect(questions.every((question) => !question.unscored)).toBe(true)
    const sampled = new Set(questions.map((question) => sectionInChapter(chapter, question)?.id))
    expect(sampled.size).toBe(chapter3Sections.length)
  })

  it('uses the Sunset theme by default', () => {
    expect(getChapter('chapter-3').meta.theme).toBe('sunset')
  })
})
