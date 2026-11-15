import type { QuizQuestion } from '../../types'
import { quizA } from './quiz-a'
import { quizB } from './quiz-b'
import { quizC } from './quiz-c'
import { quizD } from './quiz-d'
import { quizE } from './quiz-e'
import { quizF } from './quiz-f'
import { quizG } from './quiz-g'

/** "Check your understanding" questions for Week 6, keyed by lesson id. Each group of lessons keeps its own file. */
export const week6Quiz: Record<string, QuizQuestion[]> = { ...quizA, ...quizB, ...quizC, ...quizD, ...quizE, ...quizF, ...quizG }
