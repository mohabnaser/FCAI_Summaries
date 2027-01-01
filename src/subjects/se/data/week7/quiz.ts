import type { QuizQuestion } from '../../types'
import { quizA } from './quiz-a'
import { quizB } from './quiz-b'

/** "Check your understanding" questions for Week 7, keyed by lesson id. Each half of the week keeps its own file. */
export const week7Quiz: Record<string, QuizQuestion[]> = { ...quizA, ...quizB }
