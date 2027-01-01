import type { Lesson, QuizQuestion, Week } from '../types'
import { sePath } from '../paths'
import { week1 } from './week1'
import { week2 } from './week2'
import { week3 } from './week3'
import { week4 } from './week4'
import { week5 } from './week5'
import { week6 } from './week6'
import { week7 } from './week7'
import { week8 } from './week8'
import { week1Quiz } from './week1/quiz'
import { week2Quiz } from './week2/quiz'
import { week3Quiz } from './week3/quiz'
import { week4Quiz } from './week4/quiz'
import { week5Quiz } from './week5/quiz'
import { week6Quiz } from './week6/quiz'
import { week7Quiz } from './week7/quiz'
import { week8Quiz } from './week8/quiz'

/** Course-wide registry. Add a new week here and every page picks it up. */
export const course = {
  code: 'CS352',
  title: 'Advanced Software Engineering',
  instructor: 'Dr. Desoky Abdelqawy',
  paradigm: 'Architecture is the decisions that are hard to change later.',
}

export const weeks: Week[] = [week1, week2, week3, week4, week5, week6, week7, week8]

export const allLessons: Lesson[] = weeks.flatMap((week) => week.lessons)

export const findWeek = (id: string) => weeks.find((week) => week.id === id)
export const findLesson = (id: string) => allLessons.find((lesson) => lesson.id === id)
export const weekOf = (lesson: Lesson) => weeks.find((week) => week.id === lesson.weekId)!

export const lessonPath = (lesson: Lesson) => sePath(`/lesson/${lesson.id}`)
export const weekPath = (week: Week) => sePath(`/week/${week.id}`)

/** "Check your understanding" questions, keyed by lesson id. Each week keeps its own in `weekN/quiz.ts`. */
export const quizzes: Record<string, QuizQuestion[]> = { ...week1Quiz, ...week2Quiz, ...week3Quiz, ...week4Quiz, ...week5Quiz, ...week6Quiz, ...week7Quiz, ...week8Quiz }
export const quizFor = (lessonId: string): QuizQuestion[] => quizzes[lessonId] ?? []

/** The lecture lessons of a week, without its training case studies. */
export const lectureLessons = (week: Week) => week.lessons.filter((lesson) => lesson.track !== 'training')
/** The worked case studies of a week, for practice. */
export const trainingLessons = (week: Week) => week.lessons.filter((lesson) => lesson.track === 'training')
/** "Lesson 3" for a lecture lesson, "Training case 2" for a case study. */
export const lessonLabel = (lesson: Lesson) => {
  if (lesson.track !== 'training') return `Lesson ${lesson.order}`
  return `Training case ${trainingLessons(weekOf(lesson)).indexOf(lesson) + 1}`
}

export const weekMinutes = (week: Week) => week.lessons.reduce((sum, lesson) => sum + lesson.minutes, 0)
