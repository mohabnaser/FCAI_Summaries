import type { PastExam, PastExamQuestion } from '../../types'
import { midterm2026 } from './midterm2026'
import { exam2009, exam2011 } from './papers1'
import { exam2013, exam2014 } from './papers2'
import { exam2016, exam2017 } from './papers3'

export { midterm2026, exam2009, exam2011, exam2013, exam2014, exam2016, exam2017 }

export const PAST_EXAMS: PastExam[] = [
  midterm2026,
  exam2017,
  exam2016,
  exam2014,
  exam2013,
  exam2011,
  exam2009,
]

export const ALL_EXAM_QUESTIONS: PastExamQuestion[] = PAST_EXAMS.flatMap((exam) => exam.questions)

export function getExamById(id: string): PastExam | undefined {
  return PAST_EXAMS.find((exam) => exam.id === id)
}

export function getExamQuestionById(id: string): PastExamQuestion | undefined {
  return ALL_EXAM_QUESTIONS.find((q) => q.id === id)
}
