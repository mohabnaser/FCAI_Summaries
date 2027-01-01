import { describe, expect, it } from 'vitest'
import { allQuestions, chapter1Questions, getQuestion } from '../data/questions'
import {
  coverageSummary,
  duplicateSourceKeyList,
  examCoverage,
  getExamCoverage,
  validateCoverage,
} from '../data/coverage'
import { examAudits, exams } from '../data/exams'
import { chapter2ExamAudits } from '../data/chapter2/exams'
import { chapter3ExamAudits } from '../data/chapter3/exams'
import { chapter5ExamAudits } from '../data/chapter5/exams'
import { chapter6ExamAudits } from '../data/chapter6/exams'
import { chapter8ExamAudits } from '../data/chapter8/exams'
import { chapter9ExamAudits } from '../data/chapter9/exams'
import {
  finalAssessmentQuestionIds,
  getSectionQuiz,
  historicalForSection,
  questionsForSection,
  chapter1SectionQuizzes as sectionQuizzes,
} from '../data/quizzes'
import { sections } from '../data/sections'

const arabicPattern = /[\u0600-\u06ff\u0750-\u077f]/

describe('question bank integrity', () => {
  it('contains 57 Chapter 1 and 371 total final-exam questions with no invented items', () => {
    expect(chapter1Questions).toHaveLength(57)
    expect(allQuestions).toHaveLength(371)
    expect(allQuestions.every((question) => question.origin === 'historical')).toBe(true)
  })

  it('contains ZERO midterm exam IDs anywhere in exams, examAudits, or allQuestions', () => {
    const allExamKeys = Object.keys(exams)
    expect(allExamKeys).toEqual([
      'final_2025',
      'final_2024',
      'final_2023',
      'final_nodate',
      'final_2020',
      'final_2019_spring',
      'final_2019_fall',
      'final_nodate2',
      'final_2017',
      'final_2016',
      'final_2015',
    ])
    expect(allExamKeys.some((id) => id.startsWith('midterm'))).toBe(false)

    const allAudits = [
      ...examAudits,
      ...chapter2ExamAudits,
      ...chapter3ExamAudits,
      ...chapter5ExamAudits,
      ...chapter6ExamAudits,
      ...chapter8ExamAudits,
      ...chapter9ExamAudits,
    ]
    for (const audit of allAudits) {
      expect(String(audit.examId).startsWith('midterm'), `${audit.chapterId}:${audit.examId}`).toBe(false)
    }

    for (const question of allQuestions) {
      for (const ref of question.sourceRefs) {
        expect(String(ref.examId).startsWith('midterm'), `${question.id}:${ref.examId}`).toBe(false)
      }
    }
  })

  it('has globally unique question ids', () => {
    const ids = allQuestions.map((question) => question.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('assigns every Chapter 1 question to a real Chapter 1 section', () => {
    const sectionIds = new Set(sections.map((section) => section.id))
    for (const question of chapter1Questions) {
      expect(sectionIds.has(question.sectionId)).toBe(true)
    }
  })

  it('keeps question stems and options in English', () => {
    for (const question of allQuestions) {
      expect(question.prompt, question.id).not.toMatch(arabicPattern)
      if (question.type === 'mcq') {
        for (const option of question.options) {
          expect(option.text, question.id).not.toMatch(arabicPattern)
        }
      }
      if (question.type === 'fill') {
        for (const blank of question.blanks) {
          for (const accepted of blank.accepted) {
            expect(accepted, question.id).not.toMatch(arabicPattern)
          }
        }
      }
      if (question.type === 'short') {
        expect(question.modelAnswer, question.id).not.toMatch(arabicPattern)
      }
      if (question.type === 'order') {
        for (const item of question.items) {
          expect(item.label, question.id).not.toMatch(arabicPattern)
        }
      }
    }
  })

  it('contains structurally valid answer data', () => {
    for (const question of allQuestions) {
      if (question.type === 'mcq') {
        const optionIds = question.options.map((option) => option.id)
        expect(question.options.length, question.id).toBeGreaterThanOrEqual(2)
        expect(new Set(optionIds).size, question.id).toBe(optionIds.length)
        // A flagged item whose computed answer matches no printed option has no correct option.
        if (question.answerStatus !== 'needs-review' || question.correct) expect(optionIds, question.id).toContain(question.correct)
        else expect(question.unscored, question.id).toBe(true)
      }
      if (question.type === 'tf') {
        expect(typeof question.correct, question.id).toBe('boolean')
      }
      if (question.type === 'fill') {
        expect(question.blanks.length, question.id).toBeGreaterThan(0)
        const blankIds = question.blanks.map((blank) => blank.id)
        expect(new Set(blankIds).size, question.id).toBe(blankIds.length)
        for (const blank of question.blanks) {
          expect(blank.accepted.length, question.id).toBeGreaterThan(0)
          expect(blank.accepted.every((entry) => entry.trim().length > 0), question.id).toBe(true)
        }
      }
      if (question.type === 'short') {
        expect(question.keywordGroups.length, question.id).toBeGreaterThan(0)
        expect(question.passRatio, question.id).toBeGreaterThan(0)
        expect(question.passRatio, question.id).toBeLessThanOrEqual(1)
      }
      if (question.type === 'order') {
        const itemIds = question.items.map((item) => item.id)
        expect(itemIds.length, question.id).toBeGreaterThanOrEqual(2)
        expect(new Set(itemIds).size, question.id).toBe(itemIds.length)
        expect([...question.correctOrder].sort(), question.id).toEqual([...itemIds].sort())
      }
    }
  })

  it('keeps provenance on every historical item', () => {
    for (const question of allQuestions) {
      expect(question.origin, question.id).toBe('historical')
      expect(question.sourceRefs.length, question.id).toBeGreaterThan(0)
    }
  })

  it('does not map one printed source item to two implementations', () => {
    const keys = new Set<string>()
    for (const question of allQuestions) {
      for (const ref of question.sourceRefs) {
        const key = `${ref.examId}:${ref.question}`
        expect(keys.has(key), `${key} duplicated across implementations`).toBe(false)
        keys.add(key)
      }
    }
    expect(duplicateSourceKeyList).toEqual([])
  })

  it('has zero Chapter 1 unscored review items after purging midterm-only papers', () => {
    const review = chapter1Questions.filter((question) => question.answerStatus === 'needs-review')
    expect(review).toHaveLength(0)
  })
})

describe('historical coverage', () => {
  it('reconciles the full 11-paper final-exam ledger (501 total audited items)', () => {
    expect(validateCoverage()).toEqual([])
    expect(coverageSummary).toMatchObject({
      total: 501,
      relevant: 70,
      implemented: 70,
      unique: 57,
      review: 0,
      excluded: 431,
      duplicatePairs: 13,
      duplicateOccurrences: 13,
    })
    expect(coverageSummary.relevant + coverageSummary.excluded).toBe(coverageSummary.total)
    expect(coverageSummary.relevant - coverageSummary.unique).toBe(
      coverageSummary.duplicateOccurrences,
    )
  })

  it('maps every relevant source occurrence to an implementation', () => {
    for (const entry of examCoverage) {
      expect(entry.implemented, entry.audit.examId).toBe(entry.relevant)
      expect(entry.missing, entry.audit.examId).toEqual([])
      expect(entry.relevant + entry.excluded, entry.audit.examId).toBe(entry.total)
      for (const mapping of entry.mappings) {
        expect(getQuestion(mapping.implementationId).id).toBe(mapping.implementationId)
      }
    }
  })

  it('keeps every exam audit keyed to a known final exam', () => {
    expect(examCoverage).toHaveLength(11)
    for (const entry of examCoverage) {
      expect(exams[entry.audit.examId]).toBeDefined()
      expect(getExamCoverage(entry.audit.examId).audit).toBe(entry.audit)
    }
  })

  it('places all 57 Chapter 1 final questions in their section quiz, with no omissions', () => {
    const historicalIds = new Set(chapter1Questions.map((question) => question.id))
    const quizIds = new Set<string>()
    for (const section of sections) {
      const quiz = getSectionQuiz(section.id)
      expect(quiz.questionIds).toHaveLength(questionsForSection(section.id).length)
      for (const question of historicalForSection(section.id)) {
        expect(quiz.questionIds, section.id).toContain(question.id)
      }
      for (const id of quiz.questionIds) quizIds.add(id)
    }
    expect(quizIds.size).toBe(chapter1Questions.length + 1)
    expect(historicalIds.size).toBe(57)
    expect(sectionQuizzes).toHaveLength(sections.length)
    expect(sections).toHaveLength(9)
  })

  it('distributes final-exam questions across the nine sections', () => {
    expect(
      sections.map((section) => [section.id, historicalForSection(section.id).length]),
    ).toEqual([
      ['os-intro', 5],
      ['startup-interrupts', 13],
      ['storage-caching', 7],
      ['io-structure', 4],
      ['system-architecture', 3],
      ['multiprogramming', 8],
      ['dual-mode', 9],
      ['resource-management', 5],
      ['protection-environments', 4],
    ])
  })

  it('gives every section at least one past-final question', () => {
    for (const section of sections) {
      expect(historicalForSection(section.id).length, section.id).toBeGreaterThan(0)
    }
  })

  it('unifies Final 2023 Q2.36 and Undated A Q2.36 into one implementation', () => {
    const question = getQuestion('s4-timesharing-f23')
    expect(question.sourceRefs.map((ref) => `${ref.examId}:${ref.question}`)).toEqual([
      'final_2023:Q2.36',
      'final_nodate:Q2.36',
    ])
  })

  it('unifies Final 2015 and Final 2019 Spring duplicate items', () => {
    const question = getQuestion('c1-interrupts-vs-traps-essay')
    expect(question.sourceRefs.map((ref) => `${ref.examId}:${ref.question}`)).toEqual([
      'final_2015:Q3a',
      'final_2019_spring:Q2a',
    ])
  })
})

describe('final assessment', () => {
  it('is a 35-question final-only, scored, cross-section paper', () => {
    expect(finalAssessmentQuestionIds).toHaveLength(35)
    expect(new Set(finalAssessmentQuestionIds).size).toBe(35)
    const questions = finalAssessmentQuestionIds.map((id) => getQuestion(id))
    expect(questions.every((question) => question.origin === 'historical')).toBe(true)
    expect(questions.every((question) => !question.unscored)).toBe(true)
    expect(new Set(questions.map((question) => question.sectionId)).size).toBe(sections.length)
    const counts = new Map<string, number>()
    for (const question of questions) {
      counts.set(question.sectionId, (counts.get(question.sectionId) ?? 0) + 1)
    }
    expect([...counts.entries()]).toEqual([
      ['os-intro', 4],
      ['startup-interrupts', 6],
      ['storage-caching', 5],
      ['io-structure', 3],
      ['system-architecture', 3],
      ['multiprogramming', 4],
      ['dual-mode', 4],
      ['resource-management', 3],
      ['protection-environments', 3],
    ])
  })
})
