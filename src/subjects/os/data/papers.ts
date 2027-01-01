import type { ExamId, Question, Quiz } from '../types'
import { exams } from './exams'
import { allQuestions } from './questions'

export interface ExamPaper {
  examId: ExamId
  /** URL segment: `/exams/2019-spring`. */
  slug: string
  title: string
  /** Printed date and course code. */
  term: string
  /** Extra fact about the scan the student should know. */
  note?: string
  hasOfficialKey?: boolean
  /** Some printed questions are missing from our copy. */
  incomplete?: boolean
  /** Printed order; `label` is the number on the paper, e.g. `Q2.3a`. */
  items: { label: string; question: Question }[]
  quiz: Quiz
}

/** `Q2.3a` → [2, 3, 'a'], so Q1.10 sorts after Q1.9. */
function labelParts(label: string): [number, number, string] {
  const match = label.match(/^Q(\d+)(?:\.(\d+))?([a-z]?)$/)
  if (!match) throw new Error(`Unexpected exam question label: ${label}`)
  return [Number(match[1]), Number(match[2] ?? 0), match[3]]
}

export function compareLabels(a: string, b: string): number {
  const [questionA, itemA, partA] = labelParts(a)
  const [questionB, itemB, partB] = labelParts(b)
  return questionA - questionB || itemA - itemB || partA.localeCompare(partB)
}

/** The printed question an item belongs to: `Q2.3a` → `Q2`. */
export function printedQuestion(label: string): string {
  return `Q${labelParts(label)[0]}`
}

function paper(
  examId: ExamId,
  slug: string,
  term: string,
  extra: Pick<ExamPaper, 'note' | 'hasOfficialKey' | 'incomplete'> = {},
): ExamPaper {
  const items = allQuestions
    .flatMap((question) =>
      question.sourceRefs.filter((ref) => ref.examId === examId).map((ref) => ({ label: ref.question, question })),
    )
    .sort((a, b) => compareLabels(a.label, b.label))
  const title = exams[examId].shortLabel
  return {
    examId,
    slug,
    title,
    term,
    ...extra,
    items,
    quiz: {
      id: `exam-${examId}`,
      sectionId: 'exam',
      kind: 'exam',
      title,
      description: `${extra.incomplete ? `The ${items.length} questions we have from` : `All ${items.length} questions of`} this paper, in the printed order and with the printed numbers. Answers and explanations unlock after submission.`,
      questionIds: items.map((item) => item.question.id),
      questionLabels: items.map((item) => item.label),
    },
  }
}

/**
 * The ten unique final papers, newest first. `final_nodate` has no paper of its own: it is
 * an annotated copy of Final 2023 with the same 74 items.
 */
export const examPapers: ExamPaper[] = [
  paper('final_2025', '2025', 'Fall 2025/2026', {
    note: 'Our photos of this paper do not show Q2.37–Q2.40 and Q4. In Q2.36 only option A is visible, so options B–D are reconstructed.',
    incomplete: true,
  }),
  paper('final_2024', '2024', '9 January 2025 · 2 hours'),
  paper('final_2023', '2023', '8 January 2024 · 2 hours', {
    note: 'The file “11- Final (No Date)” is a copy of this same paper.',
  }),
  paper('final_2020', '2020', '2020'),
  paper('final_2019_spring', '2019-spring', '19 May 2019 · BCS241', { hasOfficialKey: true }),
  paper('final_2019_fall', '2019-fall', '20 January 2019 · CS241', { hasOfficialKey: true }),
  paper('final_nodate2', '2018', '2018 · CS241', {
    note: 'The file “7- Final (No Date)” is a clean scan of this same paper.',
  }),
  paper('final_2017', '2017', '18 January 2017 · CS241 · 2 hours'),
  paper('final_2016', '2016', '20 January 2016 · CS241 · 2 hours'),
  paper('final_2015', '2015', '15 January 2015 · CS241 · 2 hours'),
]

export const examPapersBySlug = new Map(examPapers.map((entry) => [entry.slug, entry]))
export const examPapersByQuizId = new Map(examPapers.map((entry) => [entry.quiz.id, entry]))
