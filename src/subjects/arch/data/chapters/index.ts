import type { Chapter, Lesson } from '../../types'
import { chapter1 } from './ch1'
import { chapter2 } from './ch2'
import { chapter4 } from './ch4'
import { chapter5 } from './ch5'

export const CHAPTERS: Chapter[] = [chapter1, chapter2, chapter4, chapter5]

export const ALL_LESSONS: Lesson[] = CHAPTERS.flatMap((c) => c.lessons)

export function getChapter(num: number): Chapter | undefined {
  return CHAPTERS.find((c) => c.number === num)
}

export function getLessonById(id: string): Lesson | undefined {
  return ALL_LESSONS.find((l) => l.id === id)
}
