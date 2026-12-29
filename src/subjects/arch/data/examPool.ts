import { TOPIC_MAP, type PastExamQuestion, type Question, type TextbookExercise } from '../types'
import { ALL_LESSONS } from './chapters'
import { ALL_EXAM_QUESTIONS } from './exams'
import { TEXTBOOK_EXERCISES } from './exams/textbookExercises'

export function pastExamQuestionToQuestion(q: PastExamQuestion): Question {
  return {
    id: q.id,
    topic: q.topic,
    difficulty: 'exam',
    type: q.questionType,
    prompt: q.prompt,
    code: q.code,
    language: q.language,
    marks: q.marks,
    options: q.options,
    answer: q.answer ?? q.machineCode?.expectedHex ?? q.modelAnswer,
    accept: q.accept,
    tolerance: q.tolerance,
    unit: q.unit,
    expectFormat: q.expectFormat,
    diagnoseWrong: q.diagnoseWrong,
    machineCode: q.machineCode,
    mipsSpec: q.mipsSpec,
    rubric: q.rubric,
    modelAnswer: q.modelCode ? `${q.modelAnswer}\n\n${q.modelCode}` : q.modelAnswer,
    explanation: q.answerAr,
    steps: q.steps,
    pitfall: q.pitfalls,
    source: `${q.examTag} · ${q.label}`,
    groupId: q.groupId,
    parentContext: q.parentContext,
    dependsOnId: q.dependsOnId,
  }
}

export function textbookExerciseToQuestion(ex: TextbookExercise): Question {
  return {
    id: ex.id,
    topic: ex.topic,
    difficulty: ex.difficulty,
    type: ex.questionType,
    prompt: ex.prompt,
    code: ex.code,
    language: ex.language,
    options: ex.options,
    answer: ex.answer ?? ex.machineCode?.expectedHex ?? ex.modelAnswer,
    accept: ex.accept,
    tolerance: ex.tolerance,
    unit: ex.unit,
    expectFormat: ex.expectFormat,
    diagnoseWrong: ex.diagnoseWrong,
    machineCode: ex.machineCode,
    mipsSpec: ex.mipsSpec,
    rubric: ex.rubric,
    modelAnswer: ex.modelCode ? `${ex.modelAnswer}\n\n${ex.modelCode}` : ex.modelAnswer,
    explanation: `${ex.whyImportant}\n\n${ex.modelAnswer}`,
    steps: ex.steps,
    pitfall: ex.trap,
    source: `P&H 5th Ed · ${ex.ref} (${ex.section})`,
  }
}

export function getAllPracticeQuestions(): Question[] {
  const seen = new Set<string>()
  const result: Question[] = []

  const pushUnique = (q: Question) => {
    if (!TOPIC_MAP[q.topic] || seen.has(q.id)) return
    seen.add(q.id)
    result.push(q)
  }

  for (const lesson of ALL_LESSONS) {
    for (const q of lesson.quiz) {
      pushUnique({
        ...q,
        source: q.source ?? `درس ${lesson.title}`,
      })
    }
  }

  for (const eq of ALL_EXAM_QUESTIONS) {
    if (eq.scope !== 'out') {
      pushUnique(pastExamQuestionToQuestion(eq))
    }
  }

  for (const ex of TEXTBOOK_EXERCISES) {
    pushUnique(textbookExerciseToQuestion(ex))
  }

  return result
}
