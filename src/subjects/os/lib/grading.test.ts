import { describe, expect, it } from 'vitest'
import { answerIsEmpty, buildQuizResult } from './quiz'
import {
  gradeQuestion,
  matchKeywordGroups,
  normaliseAnswer,
} from './grading'
import { getQuestion } from '../data/questions'

const mcq = getQuestion('s1-kernel-not-true')
const fill = getQuestion('s1-kernel-fill')
const tf = getQuestion('s5-privileged-tf')
const short = getQuestion('s5-dual-mode-short')
const flagged = getQuestion('c3-cpu-bound-ready-queue')

describe('normaliseAnswer', () => {
  it('lowercases, strips punctuation, and collapses whitespace', () => {
    expect(normaliseAnswer('  The   KERNEL! ')).toBe('the kernel')
    expect(normaliseAnswer('I/O device!')).toBe('i o device')
  })
})

describe('gradeQuestion', () => {
  it('grades a multiple-choice answer by option id', () => {
    expect(gradeQuestion(mcq, 'c').correct).toBe(true)
    expect(gradeQuestion(mcq, 'a').correct).toBe(false)
    expect(gradeQuestion(mcq, undefined).correct).toBe(false)
  })

  it('grades true/false strictly', () => {
    expect(gradeQuestion(tf, false).correct).toBe(true)
    expect(gradeQuestion(tf, true).correct).toBe(false)
  })

  it('accepts any listed fill-in variant with lenient normalisation', () => {
    expect(gradeQuestion(fill, { b1: 'Kernel' }).correct).toBe(true)
    expect(gradeQuestion(fill, { b1: 'the KERNEL.' }).correct).toBe(true)
    expect(gradeQuestion(fill, { b1: 'operating system' }).correct).toBe(false)
    expect(gradeQuestion(fill, { b1: '   ' }).correct).toBe(false)
  })

  it('requires every blank in a multi-blank fill-in to be correct', () => {
    // A synthetic multi-blank question keeps this check independent of bank changes.
    const multi = {
      ...fill,
      id: 'test-multi-fill',
      blanks: [
        { id: 'b1', label: 'Blank 1', accepted: ['kernel'] },
        { id: 'b2', label: 'Blank 2', accepted: ['interrupt'] },
      ],
    }
    expect(gradeQuestion(multi, { b1: 'kernel', b2: 'interrupt' }).correct).toBe(true)
    expect(gradeQuestion(multi, { b1: 'kernel', b2: 'trap' }).correct).toBe(false)
    expect(gradeQuestion(multi, { b1: 'kernel' }).correct).toBe(false)
  })

  it('grades short answers against concept groups and a pass ratio', () => {
    const strong =
      'Dual-mode operation distinguishes user mode from kernel mode using a mode bit to protect the system. A system call or trap enters the kernel to run privileged instructions such as setting the timer or performing I/O.'
    const detail = gradeQuestion(short, strong)
    expect(detail.correct).toBe(true)
    expect(detail.matchedGroups?.length).toBeGreaterThanOrEqual(5)
    expect(detail.missedGroups?.length).toBe(0)

    expect(gradeQuestion(short, 'It has two modes.').correct).toBe(false)
  })
})

describe('matchKeywordGroups', () => {
  it('reports matched and missed labels', () => {
    const result = matchKeywordGroups('The mode bit distinguishes kernel mode from user mode.', [
      { label: 'mode bit', patterns: ['mode bit'] },
      { label: 'timer', patterns: ['timer'] },
    ])
    expect(result.matched).toEqual(['mode bit'])
    expect(result.missed).toEqual(['timer'])
  })
})

describe('buildQuizResult', () => {
  it('excludes flagged items from the score denominator and records them', () => {
    const result = buildQuizResult(
      [mcq, flagged],
      { [mcq.id]: 'c', [flagged.id]: 'b' },
      1234,
    )
    expect(result.score).toBe(1)
    expect(result.total).toBe(1)
    expect(result.flagged).toBe(1)
    expect(result.unanswered).toBe(0)
    expect(result.attemptedAt).toBe(1234)
    expect(result.results[mcq.id]).toBe(true)
    expect(result.graded).toHaveLength(2)
  })

  it('counts empty answers as unanswered and incorrect', () => {
    const result = buildQuizResult([mcq], {}, 99)
    expect(result.score).toBe(0)
    expect(result.total).toBe(1)
    expect(result.unanswered).toBe(1)
  })
})

describe('answerIsEmpty', () => {
  it('detects empty values for every answer shape', () => {
    expect(answerIsEmpty(undefined)).toBe(true)
    expect(answerIsEmpty('   ')).toBe(true)
    expect(answerIsEmpty('kernel')).toBe(false)
    expect(answerIsEmpty(false)).toBe(false)
    expect(answerIsEmpty({ b1: '' })).toBe(true)
    expect(answerIsEmpty({ b1: ' ' })).toBe(true)
    expect(answerIsEmpty({ b1: 'kernel' })).toBe(false)
  })
})
