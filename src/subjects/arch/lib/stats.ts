import { TOPICS, TOPIC_MAP, type TopicId } from '../types'
import { ALL_LESSONS, CHAPTERS } from '../data/chapters'
import { DRILLS } from '../data/drills'
import { ALL_EXAM_QUESTIONS, PAST_EXAMS } from '../data/exams'
import { TEXTBOOK_EXERCISES } from '../data/exams/textbookExercises'
import type { ProgressState } from './progress'

export interface TopicMastery {
  topic: TopicId
  labelAr: string
  labelEn: string
  chapter: number
  answered: number
  correct: number
  accuracy: number | null
  unresolvedMistakes: number
}

export interface ExamFrequencyStat {
  topic: TopicId
  labelAr: string
  labelEn: string
  chapter: number
  questionCount: number
  totalMarks: number
  years: number[]
  exams: string[]
  hasMidterm2026: boolean
}

export interface ReadinessBreakdown {
  score: number
  lessonPct: number
  quizPct: number
  examPct: number
  mistakePenalty: number
  activeMistakes: number
  labelAr: string
}

export interface ChapterProgress {
  completed: number
  total: number
  pct: number
}

export function computeTopicMastery(state: ProgressState): TopicMastery[] {
  const counts = new Map<
    TopicId,
    { answered: number; correct: number; unresolvedMistakes: number }
  >()
  for (const t of TOPICS) {
    counts.set(t.id, { answered: 0, correct: 0, unresolvedMistakes: 0 })
  }

  // Map every known questionId -> TopicId
  const questionTopic = new Map<string, TopicId>()
  const lessonTopic = new Map<string, TopicId>()
  for (const lesson of ALL_LESSONS) {
    lessonTopic.set(lesson.id, lesson.topic)
    for (const q of lesson.quiz) {
      questionTopic.set(q.id, q.topic)
    }
  }
  for (const eq of ALL_EXAM_QUESTIONS) {
    questionTopic.set(eq.id, eq.topic)
  }
  for (const ex of TEXTBOOK_EXERCISES) {
    questionTopic.set(ex.id, ex.topic)
  }
  for (const dr of DRILLS) {
    questionTopic.set(dr.id, dr.topic)
  }

  // 1. Lesson quizzes
  for (const [lessonId, entry] of Object.entries(state.quizResults)) {
    const fallbackTopic = lessonTopic.get(lessonId)
    for (const [qId, ok] of Object.entries(entry.answered)) {
      const topicId = questionTopic.get(qId) ?? fallbackTopic
      if (!topicId) continue
      const bucket = counts.get(topicId)
      if (!bucket) continue
      bucket.answered += 1
      if (ok) bucket.correct += 1
    }
  }

  // 2. Past exams & simulator attempts
  for (const attempt of state.examAttempts) {
    for (const detail of attempt.details) {
      const topicId = detail.topic ?? questionTopic.get(detail.questionId)
      if (!topicId) continue
      const bucket = counts.get(topicId)
      if (!bucket) continue
      bucket.answered += 1
      const ok =
        typeof detail.ok === 'boolean'
          ? detail.ok
          : detail.marks > 0
            ? detail.earned >= detail.marks
            : false
      if (ok) bucket.correct += 1
    }
  }

  // 3. Active unresolved mistakes
  for (const m of state.mistakes) {
    if (m.resolved) continue
    const bucket = counts.get(m.topic)
    if (bucket) bucket.unresolvedMistakes += 1
  }

  return TOPICS.map((t) => {
    const bucket = counts.get(t.id) ?? { answered: 0, correct: 0, unresolvedMistakes: 0 }
    return {
      topic: t.id,
      labelAr: t.labelAr,
      labelEn: t.labelEn,
      chapter: t.chapter,
      answered: bucket.answered,
      correct: bucket.correct,
      accuracy:
        bucket.answered > 0 ? Math.round((bucket.correct / bucket.answered) * 100) : null,
      unresolvedMistakes: bucket.unresolvedMistakes,
    }
  })
}

export function getExamFrequencyStats(): ExamFrequencyStat[] {
  const map = new Map<
    TopicId,
    {
      questionCount: number
      totalMarks: number
      years: Set<number>
      exams: Set<string>
      hasMidterm2026: boolean
    }
  >()

  for (const exam of PAST_EXAMS) {
    for (const q of exam.questions) {
      if (q.scope === 'out') continue
      let entry = map.get(q.topic)
      if (!entry) {
        entry = {
          questionCount: 0,
          totalMarks: 0,
          years: new Set<number>(),
          exams: new Set<string>(),
          hasMidterm2026: false,
        }
        map.set(q.topic, entry)
      }
      entry.questionCount += 1
      entry.totalMarks += q.marks
      entry.years.add(q.year)
      entry.exams.add(exam.title)
      if (exam.year === 2026 || exam.kind === 'midterm') {
        entry.hasMidterm2026 = true
      }
    }
  }

  return [...map.entries()]
    .map(([topicId, data]) => {
      const meta = TOPIC_MAP[topicId]
      return {
        topic: topicId,
        labelAr: meta?.labelAr ?? topicId,
        labelEn: meta?.labelEn ?? topicId,
        chapter: meta?.chapter ?? 1,
        questionCount: data.questionCount,
        totalMarks: Number(data.totalMarks.toFixed(1)),
        years: [...data.years].sort((a, b) => b - a),
        exams: [...data.exams],
        hasMidterm2026: data.hasMidterm2026,
      }
    })
    .sort((a, b) => b.totalMarks - a.totalMarks || b.questionCount - a.questionCount)
}

export function computeReadinessBreakdown(state: ProgressState): ReadinessBreakdown {
  // 1. Lesson completion (35% weight)
  const validLessonIds = new Set(ALL_LESSONS.map((l) => l.id))
  const completedLessonsCount = state.completedLessons.filter((id) =>
    validLessonIds.has(id),
  ).length
  const lessonRatio = ALL_LESSONS.length > 0 ? completedLessonsCount / ALL_LESSONS.length : 0

  // 2. Lesson quiz mastery (35% weight)
  const totalLessonQuizQuestions = ALL_LESSONS.reduce((sum, l) => sum + l.quiz.length, 0)
  let correctLessonQuizQuestions = 0
  for (const entry of Object.values(state.quizResults)) {
    for (const ok of Object.values(entry.answered)) {
      if (ok) correctLessonQuizQuestions += 1
    }
  }
  const quizRatio =
    totalLessonQuizQuestions > 0
      ? Math.min(1, correctLessonQuizQuestions / totalLessonQuizQuestions)
      : 0

  // 3. Past exam & drill practice (30% weight: 20% exam questions + 10% drills)
  const inScopeQuestions = ALL_EXAM_QUESTIONS.filter((q) => q.scope !== 'out')
  const inScopeIds = new Set(inScopeQuestions.map((q) => q.id))
  const examTarget = Math.min(20, Math.max(1, inScopeQuestions.length))
  const solvedExamQuestionIds = new Set<string>()
  for (const attempt of state.examAttempts) {
    for (const d of attempt.details) {
      if (!inScopeIds.has(d.questionId)) continue
      const ok = typeof d.ok === 'boolean' ? d.ok : d.marks > 0 ? d.earned >= d.marks : false
      if (ok) solvedExamQuestionIds.add(d.questionId)
    }
  }
  const examPracticeRatio = Math.min(1, solvedExamQuestionIds.size / examTarget)
  const drillRatio = Math.min(1, state.drillDone.length / Math.max(1, DRILLS.length))
  const combinedPracticeRatio = examPracticeRatio * (2 / 3) + drillRatio * (1 / 3)

  // 4. Penalty for active unresolved mistakes (-2 points each, max -15)
  const activeMistakes = state.mistakes.filter((m) => !m.resolved).length
  const mistakePenalty = Math.min(15, activeMistakes * 2)

  const rawScore = lessonRatio * 35 + quizRatio * 35 + combinedPracticeRatio * 30 - mistakePenalty
  const score = Math.max(0, Math.min(100, Math.round(rawScore)))

  let labelAr: string
  if (score >= 85) labelAr = 'Exam-ready mastery'
  else if (score >= 65) labelAr = 'Strong progress — keep drilling past exams'
  else if (score >= 40) labelAr = 'Good start — finish remaining lessons'
  else if (score > 0) labelAr = 'Building momentum — keep following your study plan'
  else labelAr = 'Start with Lesson 1 to build your readiness score'

  return {
    score,
    lessonPct: Math.round(lessonRatio * 100),
    quizPct: Math.round(quizRatio * 100),
    examPct: Math.round(combinedPracticeRatio * 100),
    mistakePenalty,
    activeMistakes,
    labelAr,
  }
}

export function computeReadiness(state: ProgressState): number {
  return computeReadinessBreakdown(state).score
}

export function getWeakestTopics(state: ProgressState, limit = 4): TopicMastery[] {
  const mastery = computeTopicMastery(state)
  const freqMap = new Map(getExamFrequencyStats().map((f) => [f.topic, f]))

  const practicedWeak = mastery
    .filter((t) => (t.answered > 0 && (t.accuracy ?? 100) < 100) || t.unresolvedMistakes > 0)
    .sort((a, b) => {
      const accA = a.accuracy ?? 0
      const accB = b.accuracy ?? 0
      if (accA !== accB) return accA - accB
      if (b.unresolvedMistakes !== a.unresolvedMistakes) {
        return b.unresolvedMistakes - a.unresolvedMistakes
      }
      return (freqMap.get(b.topic)?.totalMarks ?? 0) - (freqMap.get(a.topic)?.totalMarks ?? 0)
    })

  if (practicedWeak.length >= limit) {
    return practicedWeak.slice(0, limit)
  }

  const chosenIds = new Set(practicedWeak.map((t) => t.topic))
  const unpracticedHighYield = mastery
    .filter((t) => !chosenIds.has(t.topic) && t.answered === 0)
    .sort((a, b) => {
      const marksDiff =
        (freqMap.get(b.topic)?.totalMarks ?? 0) - (freqMap.get(a.topic)?.totalMarks ?? 0)
      if (marksDiff !== 0) return marksDiff
      return (freqMap.get(b.topic)?.questionCount ?? 0) - (freqMap.get(a.topic)?.questionCount ?? 0)
    })

  return [...practicedWeak, ...unpracticedHighYield].slice(0, limit)
}

export function getChapterProgress(
  chapterNumber: number,
  state: ProgressState,
): ChapterProgress {
  const chapter = CHAPTERS.find((c) => c.number === chapterNumber)
  const chapterLessons = chapter
    ? chapter.lessons
    : ALL_LESSONS.filter((l) => l.chapter === chapterNumber)
  const completedSet = new Set(state.completedLessons)
  const total = chapterLessons.length
  const completed = chapterLessons.filter((l) => completedSet.has(l.id)).length
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0
  return { completed, total, pct }
}

const TOPIC_LESSON_MAP: Record<TopicId, string> = {
  'ch1-foundations': 'c1-01-foundations',
  'ch1-ideas-chips': 'c1-02-great-ideas',
  'ch1-performance': 'c1-03-performance',
  'ch1-power-multicore': 'c1-04-power-multicore',
  'ch1-amdahl': 'c1-05-amdahl',
  'ch1-benchmarks-pitfalls': 'c1-06-benchmarks-pitfalls',
  'ch2-basics-memory': 'c2-01-mips-basics',
  'ch2-numbers': 'c2-02-numbers-binary',
  'ch2-encoding': 'c2-03-formats-encoding',
  'ch2-logic': 'c2-04-logic-shifts',
  'ch2-decisions-loops': 'c2-05-decisions-loops',
  'ch2-addressing': 'c2-06-addressing-branch-math',
  'ch2-sync': 'c2-07-sync-ll-sc',
  'ch2-pointers-systems': 'c2-08-arrays-pointers-systems',
  'ch4-intro': 'c4-01-intro-clocking',
  'ch4-datapath': 'c4-02-single-cycle-datapath',
  'ch4-control': 'c4-02b-single-cycle-control',
  'ch4-pipelining': 'c4-03-pipelining-basics',
  'ch4-pipelined-control': 'c4-04b-pipelined-datapath-control',
  'ch4-data-hazards': 'c4-05-forwarding',
  'ch4-control-hazards': 'c4-08-control-hazards',
  'ch4-exceptions': 'c4-09-exceptions',
  'ch5-hierarchy-locality': 'c5-01-memory-hierarchy-locality',
  'ch5-memory-tech': 'c5-02-memory-technologies',
  'ch5-matrix-locality': 'c5-03-locality-matrix-multiply',
}

export function lessonForTopic(topic: TopicId): string | undefined {
  return (
    ALL_LESSONS.find((l) => l.topic === topic)?.id ??
    TOPIC_LESSON_MAP[topic] ??
    ALL_LESSONS.find((l) => l.quiz.some((q) => q.topic === topic))?.id
  )
}

export function formatClock(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds))
  const m = Math.floor(safe / 60)
  const s = safe % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}
