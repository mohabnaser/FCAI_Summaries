import { describe, expect, it } from 'vitest'
import { examAudits } from './exams'
import { allQuestions } from './questions'
import { compareLabels, examPapers, printedQuestion } from './papers'

const total = new Map(examAudits.map((audit) => [audit.examId, audit.totalItems]))

describe('exam papers', () => {
  it('contains every printed item of each paper exactly once', () => {
    for (const { examId, items, quiz } of examPapers) {
      expect(items.length, examId).toBe(total.get(examId))
      expect(new Set(items.map((item) => item.label)).size, examId).toBe(items.length)
      expect(new Set(quiz.questionIds).size, examId).toBe(items.length)
      expect(quiz.questionLabels, examId).toHaveLength(quiz.questionIds.length)
    }
  })

  it('covers every audited exam except the duplicate copy of Final 2023', () => {
    expect([...total.keys()].filter((id) => !examPapers.some((paper) => paper.examId === id))).toEqual(['final_nodate'])
    const copy = allQuestions.filter((question) => question.sourceRefs.some((ref) => ref.examId === 'final_nodate'))
    const original = examPapers.find((paper) => paper.examId === 'final_2023')!
    expect(new Set(copy.map((question) => question.id))).toEqual(new Set(original.quiz.questionIds))
  })

  it('lists Final 2025 first, complete, and explains its repeated question number', () => {
    const paper = examPapers[0]
    expect(paper.examId).toBe('final_2025')
    expect(paper.items.map((item) => item.label)).toEqual([
      ...Array.from({ length: 20 }, (_, index) => `Q1.${index + 1}`),
      ...Array.from({ length: 20 }, (_, index) => `Q2.${index + 21}`),
      'Q3a', 'Q3b', 'Q5.1', 'Q5.2', 'Q5.3', 'Q5.4', 'Q6', 'Q7',
    ])
    expect(paper.note).toMatch(/Q3 twice/)
    expect(paper.quiz.description).toMatch(/^All 48 questions/)
  })

  it('keeps the printed order', () => {
    expect(['Q2', 'Q1.10', 'Q3b', 'Q1.9', 'Q3a', 'Q2.3b', 'Q2.3a'].sort(compareLabels)).toEqual([
      'Q1.9', 'Q1.10', 'Q2', 'Q2.3a', 'Q2.3b', 'Q3a', 'Q3b',
    ])
    expect(printedQuestion('Q2.3a')).toBe('Q2')
  })
})
