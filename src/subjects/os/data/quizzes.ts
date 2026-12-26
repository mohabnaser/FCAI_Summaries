import type { ChapterId, Question, Quiz, Section } from '../types'
import { allQuestions, questionsById } from './questions'
import { sections as chapter1Sections } from './sections'
import { chapter2FinalAssessmentQuestionIds, chapter2Sections } from './chapter2'
import { chapter3FinalAssessmentQuestionIds, chapter3Sections } from './chapter3'
import { chapter5FinalAssessmentQuestionIds, chapter5Sections } from './chapter5'
import { chapter6FinalAssessmentQuestionIds, chapter6Sections } from './chapter6'
import { chapter8FinalAssessmentQuestionIds, chapter8Sections } from './chapter8'
import { chapter9FinalAssessmentQuestionIds, chapter9Sections } from './chapter9'

const allSectionList: Section[] = [
  ...chapter1Sections,
  ...chapter2Sections,
  ...chapter3Sections,
  ...chapter5Sections,
  ...chapter6Sections,
  ...chapter8Sections,
  ...chapter9Sections,
]
const sectionById = new Map(allSectionList.map((section) => [section.id, section]))

/** Questions a section owns, in bank order. */
export function ownedQuestionsForSection(sectionId: string): Question[] {
  return allQuestions.filter((question) => question.sectionId === sectionId)
}

/** Questions owned by another chapter but also examined in this section. */
export function crossRefQuestionsForSection(sectionId: string): Question[] {
  const ids = sectionById.get(sectionId)?.crossRefQuestionIds ?? []
  return ids.map((id) => {
    const question = questionsById.get(id)
    if (!question) throw new Error(`Unknown cross-referenced question ${id} in ${sectionId}`)
    return question
  })
}

/** Everything a section’s quiz contains: its own questions, then cross-references. */
export function questionsForSection(sectionId: string): Question[] {
  return [...ownedQuestionsForSection(sectionId), ...crossRefQuestionsForSection(sectionId)]
}

export function historicalForSection(sectionId: string): Question[] {
  return questionsForSection(sectionId).filter((question) => question.origin === 'historical')
}

function buildSectionQuizzes(chapterId: ChapterId, chapterNumber: string, sections: Section[]): Quiz[] {
  return sections.map((section) => {
    const questions = questionsForSection(section.id)
    const shared = crossRefQuestionsForSection(section.id).length
    return {
      id: section.quizId,
      chapterId,
      sectionId: section.id,
      kind: 'section',
      title: `${section.shortTitle} — Exam Practice`,
      description: `${questions.length} historical Chapter ${Number(chapterNumber)} final-exam ${
        questions.length === 1 ? 'question' : 'questions'
      }${shared ? ` (${shared} shared with another chapter)` : ''}, preserved with their original wording and provenance. Answers and explanations unlock after submission.`,
      questionIds: questions.map((question) => question.id),
    }
  })
}

export const chapter1SectionQuizzes = buildSectionQuizzes('chapter-1', '01', chapter1Sections)
export const chapter2SectionQuizzes = buildSectionQuizzes('chapter-2', '02', chapter2Sections)
export const chapter3SectionQuizzes = buildSectionQuizzes('chapter-3', '03', chapter3Sections)
export const chapter5SectionQuizzes = buildSectionQuizzes('chapter-5', '05', chapter5Sections)
export const chapter6SectionQuizzes = buildSectionQuizzes('chapter-6', '06', chapter6Sections)
export const chapter8SectionQuizzes = buildSectionQuizzes('chapter-8', '08', chapter8Sections)
export const chapter9SectionQuizzes = buildSectionQuizzes('chapter-9', '09', chapter9Sections)
export const sectionQuizzes: Quiz[] = [
  ...chapter1SectionQuizzes,
  ...chapter2SectionQuizzes,
  ...chapter3SectionQuizzes,
  ...chapter5SectionQuizzes,
  ...chapter6SectionQuizzes,
  ...chapter8SectionQuizzes,
  ...chapter9SectionQuizzes,
]

/**
 * Chapter 1 final assessment — a deliberately curated paper built only from past
 * final-exam items. Section quizzes remain the complete source coverage; this paper
 * samples every section (weighted by how often each is examined) without inventing
 * questions.
 */
export const finalAssessmentQuestionIds = [
  // 1 · What an OS is
  's1-kernel-fill',
  'c1-os-interface-tf',
  'c1-os-middleware-tf',
  'c1-handheld-tf',
  // 2 · Startup & interrupts
  's2-bootstrap-mcq',
  's2-trap-mcq',
  's2-system-boot',
  'c1-bootstrap-ram-tf',
  'c1-disable-interrupts-tf',
  'c1-interrupts-vs-traps-essay',
  // 3 · Storage & caching
  's9-main-memory-tf',
  's9-caching-fill',
  'c1-secondary-volatile-tf',
  'c1-caching-inexpensive-tf',
  'c1-storage-ranking-order',
  // 4 · I/O & DMA
  's9-dma-mcq',
  's9-sync-io-tf',
  's9-device-driver-tf',
  // 5 · System architecture
  's3-multiprocessor-tf',
  'c1-amp-most-common-tf',
  'c1-multiprocessor-multicore-essay',
  // 6 · Multiprogramming
  's4-objective-f20',
  's4-multiprogramming-env',
  's4-timesharing-f23',
  's4-response-fill',
  // 7 · Dual mode & timer
  's5-three-modes-tf',
  'c1-mode-bit-interrupted-tf',
  'c1-privileged-both-modes-tf',
  's5-dual-mode-short',
  // 8 · Process, memory & storage
  's6-process-fill',
  'c1-multithread-pc-tf',
  's8-file-abstraction-tf',
  // 9 · Protection & environments
  's11-virtual-machine-tf',
  'c1-security-vs-protection-tf',
  'c1-vm-difficult-tf',
]

/** The Chapter 1 paper keeps its original ID so saved attempts still load. */
export const finalAssessmentQuiz: Quiz = {
  id: 'final-assessment',
  chapterId: 'chapter-1',
  sectionId: 'chapter-1',
  kind: 'final',
  title: 'Chapter 1 Final Assessment',
  description: `A ${finalAssessmentQuestionIds.length}-question mixed-format paper drawn from past final examinations, sampling every Chapter 1 section.`,
  questionIds: finalAssessmentQuestionIds,
}

export { chapter2FinalAssessmentQuestionIds }

export const chapter2FinalAssessmentQuiz: Quiz = {
  id: 'c2-final-assessment',
  chapterId: 'chapter-2',
  sectionId: 'chapter-2',
  kind: 'final',
  title: 'Chapter 2 Final Assessment',
  description: `A ${chapter2FinalAssessmentQuestionIds.length}-question mixed-format paper drawn from past final examinations, sampling every Chapter 2 section.`,
  questionIds: chapter2FinalAssessmentQuestionIds,
}

export { chapter3FinalAssessmentQuestionIds }

export const chapter3FinalAssessmentQuiz: Quiz = {
  id: 'c3-final-assessment',
  chapterId: 'chapter-3',
  sectionId: 'chapter-3',
  kind: 'final',
  title: 'Chapter 3 Final Assessment',
  description: `A ${chapter3FinalAssessmentQuestionIds.length}-question mixed-format paper drawn from past final examinations, sampling every Chapter 3 section. Flagged review items are excluded.`,
  questionIds: chapter3FinalAssessmentQuestionIds,
}

export { chapter5FinalAssessmentQuestionIds }

export const chapter5FinalAssessmentQuiz: Quiz = {
  id: 'c5-final-assessment',
  chapterId: 'chapter-5',
  sectionId: 'chapter-5',
  kind: 'final',
  title: 'Chapter 5 Final Assessment',
  description: `A ${chapter5FinalAssessmentQuestionIds.length}-question mixed-format paper drawn from past final examinations, sampling every Chapter 5 lesson.`,
  questionIds: chapter5FinalAssessmentQuestionIds,
}

export { chapter6FinalAssessmentQuestionIds }

export const chapter6FinalAssessmentQuiz: Quiz = {
  id: 'c6-final-assessment',
  chapterId: 'chapter-6',
  sectionId: 'chapter-6',
  kind: 'final',
  title: 'Chapter 6 Final Assessment',
  description: `A ${chapter6FinalAssessmentQuestionIds.length}-question mixed-format paper drawn from past final examinations, sampling every Chapter 6 lesson. Flagged review items are excluded.`,
  questionIds: chapter6FinalAssessmentQuestionIds,
}

export { chapter8FinalAssessmentQuestionIds }

export const chapter8FinalAssessmentQuiz: Quiz = {
  id: 'c8-final-assessment',
  chapterId: 'chapter-8',
  sectionId: 'chapter-8',
  kind: 'final',
  title: 'Chapter 8 Final Assessment',
  description: `A ${chapter8FinalAssessmentQuestionIds.length}-question mixed-format paper drawn from past final examinations, sampling every Chapter 8 lesson.`,
  questionIds: chapter8FinalAssessmentQuestionIds,
}

export { chapter9FinalAssessmentQuestionIds }

export const chapter9FinalAssessmentQuiz: Quiz = {
  id: 'c9-final-assessment',
  chapterId: 'chapter-9',
  sectionId: 'chapter-9',
  kind: 'final',
  title: 'Chapter 9 Final Assessment',
  description: `A ${chapter9FinalAssessmentQuestionIds.length}-question mixed-format paper drawn from past final examinations, sampling every Chapter 9 lesson.`,
  questionIds: chapter9FinalAssessmentQuestionIds,
}

export const finalAssessmentQuizzes: Quiz[] = [
  finalAssessmentQuiz,
  chapter2FinalAssessmentQuiz,
  chapter3FinalAssessmentQuiz,
  chapter5FinalAssessmentQuiz,
  chapter6FinalAssessmentQuiz,
  chapter8FinalAssessmentQuiz,
  chapter9FinalAssessmentQuiz,
]

export const quizzes: Quiz[] = [...sectionQuizzes, ...finalAssessmentQuizzes]

export const quizzesById = new Map(quizzes.map((quiz) => [quiz.id, quiz]))

export function getQuiz(id: string): Quiz {
  const quiz = quizzesById.get(id)
  if (!quiz) throw new Error(`Unknown quiz: ${id}`)
  return quiz
}

export function getSectionQuiz(sectionId: string): Quiz {
  const quiz = sectionQuizzes.find((candidate) => candidate.sectionId === sectionId)
  if (!quiz) throw new Error(`No quiz for section: ${sectionId}`)
  return quiz
}

/** Chapter 1 implementation count (kept for existing callers). */
export const historicalQuestionCount = allQuestions.filter(
  (question) => question.origin === 'historical' && question.chapterId === 'chapter-1',
).length
