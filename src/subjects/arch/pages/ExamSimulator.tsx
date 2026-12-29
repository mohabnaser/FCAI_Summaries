import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type MouseEvent,
} from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { archPath } from '../paths'
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Cpu,
  FileText,
  Flag,
  History,
  Layers,
  Link2,
  NotebookPen,
  Play,
  RotateCcw,
  Send,
  Settings2,
  ShieldCheck,
  Sparkles,
  Timer,
  Trophy,
  XCircle,
  Zap,
} from 'lucide-react'
import {
  TOPICS,
  TOPIC_LABEL,
  TOPIC_MAP,
  type PastExam,
  type Question,
  type QuestionType,
  type TopicId,
} from '../types'
import { ALL_EXAM_QUESTIONS, PAST_EXAMS, getExamById } from '../data/exams'
import {
  getAllPracticeQuestions,
  pastExamQuestionToQuestion,
} from '../data/examPool'
import { gradeQuestion, type UnifiedGradeResult } from '../lib/grade'
import {
  formatWhen,
  useProgress,
  type ExamAttempt,
  type ExamQuestionDetail,
  type MistakeRecord,
} from '../lib/progress'
import { formatClock, lessonForTopic } from '../lib/stats'
import { BiDiText } from '../components/BiDiText'
import { CodeBlock } from '../components/CodeBlock'
import { QuestionGrader } from '../components/Quiz'
import { Badge, ProgressBar, SectionHeading, StatCard, type BadgeTone } from '../components/UI'
import { WorkedSolution } from '../components/WorkedSolution'

type SessionMode = ExamAttempt['mode']

interface SimulatorLocationState {
  mode?: SessionMode
  questions?: Question[]
  title?: string
  examId?: string
  durationSec?: number
}

interface ActiveSession {
  runId: string
  mode: SessionMode
  examId?: string
  title: string
  questions: Question[]
  durationSec: number // 0 = untimed
  startedAt: number
}

const QTYPE_META: Record<QuestionType, { label: string; tone: BadgeTone }> = {
  mcq: { label: 'MCQ', tone: 'blue' },
  truefalse: { label: 'True / False', tone: 'blue' },
  numeric: { label: 'Numeric', tone: 'amber' },
  machinecode: { label: 'Machine Code', tone: 'violet' },
  mips: { label: 'MIPS Assembly', tone: 'emerald' },
  rubric: { label: 'Rubric', tone: 'rose' },
}

const MODE_LABEL: Record<SessionMode, string> = {
  past: 'Past Paper',
  exam: 'Timed Exam',
  practice: 'Practice Drill',
  custom: 'Custom Exam',
}

function getExamDisplayTitle(exam: PastExam): string {
  if (exam.id === 'midterm-2026') {
    return `${exam.courseCode} Midterm Exam — Nov 14, 2026`
  }
  return `Final ${exam.year} — ${exam.courseCode} Computer Architecture`
}

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items]
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

function buildQuickMidtermQuestions(pool: Question[], count = 10): Question[] {
  const ch1 = shuffleArray(pool.filter((q) => TOPIC_MAP[q.topic]?.chapter === 1))
  const ch2 = shuffleArray(pool.filter((q) => TOPIC_MAP[q.topic]?.chapter === 2))
  const half = Math.ceil(count / 2)
  const picked: Question[] = []
  const used = new Set<string>()

  for (const q of ch1.slice(0, half)) {
    picked.push(q)
    used.add(q.id)
  }
  for (const q of ch2.slice(0, count - picked.length)) {
    if (!used.has(q.id)) {
      picked.push(q)
      used.add(q.id)
    }
  }
  if (picked.length < count) {
    for (const q of shuffleArray(pool)) {
      if (!used.has(q.id)) {
        picked.push(q)
        used.add(q.id)
        if (picked.length >= count) break
      }
    }
  }
  return picked
}

function buildMidterm2CrunchQuestions(pool: Question[], count = 12): Question[] {
  const ch4 = shuffleArray(pool.filter((q) => TOPIC_MAP[q.topic]?.chapter === 4))
  const ch2 = shuffleArray(pool.filter((q) => TOPIC_MAP[q.topic]?.chapter === 2))
  const ch1 = shuffleArray(pool.filter((q) => TOPIC_MAP[q.topic]?.chapter === 1))

  const perChapter = Math.floor(count / 3)
  const picked: Question[] = []
  const used = new Set<string>()

  const takeFrom = (items: Question[], limit: number) => {
    let taken = 0
    for (const q of items) {
      if (used.has(q.id)) continue
      picked.push(q)
      used.add(q.id)
      taken += 1
      if (taken >= limit || picked.length >= count) break
    }
  }

  takeFrom(ch4, perChapter)
  takeFrom(ch2, perChapter)
  takeFrom(ch1, count - picked.length)

  if (picked.length < count) {
    takeFrom(
      shuffleArray(pool.filter((q) => Boolean(TOPIC_MAP[q.topic]))),
      count - picked.length,
    )
  }
  return shuffleArray(picked)
}

function buildFinalExamCrunchQuestions(pool: Question[], count = 16): Question[] {
  const ch5 = shuffleArray(pool.filter((q) => TOPIC_MAP[q.topic]?.chapter === 5))
  const ch4 = shuffleArray(pool.filter((q) => TOPIC_MAP[q.topic]?.chapter === 4))
  const ch2 = shuffleArray(pool.filter((q) => TOPIC_MAP[q.topic]?.chapter === 2))
  const ch1 = shuffleArray(pool.filter((q) => TOPIC_MAP[q.topic]?.chapter === 1))

  const perChapter = Math.floor(count / 4)
  const picked: Question[] = []
  const used = new Set<string>()

  const takeFrom = (items: Question[], limit: number) => {
    let taken = 0
    for (const q of items) {
      if (used.has(q.id)) continue
      picked.push(q)
      used.add(q.id)
      taken += 1
      if (taken >= limit || picked.length >= count) break
    }
  }

  takeFrom(ch5, perChapter)
  takeFrom(ch4, perChapter + 1)
  takeFrom(ch2, perChapter)
  takeFrom(ch1, count - picked.length)

  if (picked.length < count) {
    takeFrom(
      shuffleArray(pool.filter((q) => Boolean(TOPIC_MAP[q.topic]))),
      count - picked.length,
    )
  }
  return shuffleArray(picked)
}

function buildCh5FocusQuestions(pool: Question[], count = 10): Question[] {
  const ch5TopicIds = TOPICS.filter((t) => t.chapter === 5).map((t) => t.id)
  const validCh5Set = new Set<TopicId>(ch5TopicIds)
  const ch5Pool = pool.filter((q) => validCh5Set.has(q.topic))
  if (ch5Pool.length === 0) return []

  const picked: Question[] = []
  const used = new Set<string>()

  const perTopic = Math.max(1, Math.floor(count / Math.max(1, ch5TopicIds.length)))
  for (const tid of shuffleArray(ch5TopicIds)) {
    const bucket = shuffleArray(ch5Pool.filter((q) => q.topic === tid))
    let taken = 0
    for (const q of bucket) {
      if (used.has(q.id)) continue
      picked.push(q)
      used.add(q.id)
      taken += 1
      if (taken >= perTopic || picked.length >= count) break
    }
    if (picked.length >= count) break
  }

  if (picked.length < count) {
    for (const q of shuffleArray(ch5Pool)) {
      if (!used.has(q.id)) {
        picked.push(q)
        used.add(q.id)
        if (picked.length >= count) break
      }
    }
  }

  return shuffleArray(picked)
}

function buildCh4FocusQuestions(pool: Question[], count = 10): Question[] {
  const ch4TopicIds = TOPICS.filter((t) => t.chapter === 4).map((t) => t.id)
  const validCh4Set = new Set<TopicId>(ch4TopicIds)
  const ch4Pool = pool.filter((q) => validCh4Set.has(q.topic))
  if (ch4Pool.length === 0) return []

  const picked: Question[] = []
  const used = new Set<string>()

  // Sample evenly across all in-scope Ch 4 topics first
  const perTopic = Math.max(1, Math.floor(count / Math.max(1, ch4TopicIds.length)))
  for (const tid of shuffleArray(ch4TopicIds)) {
    const bucket = shuffleArray(ch4Pool.filter((q) => q.topic === tid))
    let taken = 0
    for (const q of bucket) {
      if (used.has(q.id)) continue
      picked.push(q)
      used.add(q.id)
      taken += 1
      if (taken >= perTopic || picked.length >= count) break
    }
    if (picked.length >= count) break
  }

  if (picked.length < count) {
    for (const q of shuffleArray(ch4Pool)) {
      if (!used.has(q.id)) {
        picked.push(q)
        used.add(q.id)
        if (picked.length >= count) break
      }
    }
  }

  return shuffleArray(picked)
}

function resolveMistakeQuestions(
  mistakes: MistakeRecord[],
  lookupMap: Map<string, Question>,
): Question[] {
  const active = mistakes.filter((m) => !m.resolved)
  return active.map((m) => {
    const found = lookupMap.get(m.questionId)
    if (found) return found
    return {
      id: m.questionId,
      topic: m.topic,
      difficulty: 'exam',
      type: 'rubric',
      prompt: m.prompt,
      marks: 1,
      answer: m.correct,
      modelAnswer: m.correct,
      explanation:
        m.explanation || 'Compare your answer with the model solution to reinforce the concept and resolve this mistake.',
      source: m.source ?? 'Mistake Notebook',
      rubric: [
        {
          id: `${m.questionId}-self-r1`,
          label: 'Reached the correct answer and understood the previous mistake completely',
          marks: 1,
        },
      ],
    }
  })
}

function fallbackCorrectDisplay(q: Question): string {
  if (q.type === 'mcq' && q.options && typeof q.answer === 'number') {
    return q.options[q.answer] ?? String(q.answer)
  }
  if (q.type === 'truefalse') {
    const s = String(q.answer).trim().toLowerCase()
    return s === 'true' || q.answer === true ? 'True' : 'False'
  }
  if (q.type === 'machinecode' && q.machineCode) {
    return q.machineCode.expectedHex
  }
  if (q.type === 'numeric') {
    return `${q.answer}${q.unit ? ` ${q.unit}` : ''}`
  }
  return q.modelAnswer ?? String(q.answer)
}

function makeUnansweredResult(q: Question): UnifiedGradeResult {
  const totalMarks = q.marks ?? 1
  return {
    ok: false,
    scoreRatio: 0,
    earnedMarks: 0,
    totalMarks,
    feedbackAr: 'You did not submit an answer for this question before finishing the exam.',
    givenDisplay: '(Unanswered)',
    correctDisplay: fallbackCorrectDisplay(q),
  }
}

/**
 * If a student typed/selected an answer inside <QuestionGrader> without clicking
 * its per-question "Check" button before submitting (or before the timer expired),
 * extract their draft input cleanly from the wrapper DOM and grade it with gradeQuestion().
 */
function gradeDraftFromDom(
  q: Question,
  wrapper: HTMLDivElement | null,
): UnifiedGradeResult | null {
  if (!wrapper) return null

  if (q.type === 'mcq') {
    const buttons = Array.from(wrapper.querySelectorAll<HTMLButtonElement>('.option-btn'))
    const idx = buttons.findIndex((b) => b.classList.contains('selected'))
    if (idx >= 0) return gradeQuestion(q, { selectedIndex: idx })
    return null
  }

  if (q.type === 'truefalse') {
    const buttons = Array.from(wrapper.querySelectorAll<HTMLButtonElement>('.option-btn'))
    const idx = buttons.findIndex((b) => b.classList.contains('selected'))
    if (idx === 0) return gradeQuestion(q, 'True')
    if (idx === 1) return gradeQuestion(q, 'False')
    return null
  }

  if (q.type === 'numeric') {
    const input = wrapper.querySelector<HTMLInputElement>('input.input-field')
    const text = input?.value.trim() ?? ''
    if (text.length > 0) return gradeQuestion(q, { text })
    return null
  }

  if (q.type === 'machinecode' && q.machineCode) {
    const fieldInputs = Array.from(
      wrapper.querySelectorAll<HTMLInputElement>('input.mc-field-input'),
    )
    const fields: Record<string, string> = {}
    let hasAny = false
    q.machineCode.fields.forEach((spec, i) => {
      const val = fieldInputs[i]?.value.trim() ?? ''
      if (val) hasAny = true
      fields[spec.name] = val
    })
    const hexInput = wrapper.querySelector<HTMLInputElement>(`#mc-hex-${CSS.escape(q.id)}`)
    const hex = hexInput?.value.trim() ?? ''
    if (hex) hasAny = true
    if (hasAny) return gradeQuestion(q, { fields, hex })
    return null
  }

  if (q.type === 'mips') {
    const area = wrapper.querySelector<HTMLTextAreaElement>('textarea.code-textarea')
    const code = area?.value ?? ''
    const starter = (q.mipsSpec?.starterCode ?? '').trim()
    if (code.trim().length > 0 && code.trim() !== starter) {
      return gradeQuestion(q, { code })
    }
    return null
  }

  if (q.type === 'rubric') {
    const area = wrapper.querySelector<HTMLTextAreaElement>('textarea.textarea-field')
    const text = area?.value.trim() ?? ''
    const checkboxes = Array.from(
      wrapper.querySelectorAll<HTMLInputElement>('.rubric-item input[type="checkbox"]'),
    )
    const checkedIds: string[] = []
    if (q.rubric) {
      q.rubric.forEach((pt, i) => {
        if (checkboxes[i]?.checked) checkedIds.push(pt.id)
      })
    }
    if (checkedIds.length > 0 || text.length > 0) {
      return gradeQuestion(q, { text, checkedIds })
    }
    return null
  }

  return null
}

/* ==========================================================================
   Main Smart Exam Simulator Component
   ========================================================================== */

export default function ExamSimulator() {
  const { state, activeMistakesCount, recordExam } = useProgress()
  const location = useLocation()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  useEffect(() => {
    document.title = 'Exam Simulator · CS331 Computer Architecture'
  }, [])

  const allPracticePool = useMemo(() => getAllPracticeQuestions(), [])
  const questionLookup = useMemo(() => {
    const map = new Map<string, Question>()
    for (const q of allPracticePool) map.set(q.id, q)
    for (const eq of ALL_EXAM_QUESTIONS) {
      if (!map.has(eq.id)) map.set(eq.id, pastExamQuestionToQuestion(eq))
    }
    return map
  }, [allPracticePool])

  const midterm2026 = useMemo(
    () => PAST_EXAMS.find((e) => e.id === 'midterm-2026') ?? PAST_EXAMS[0],
    [],
  )
  const pastFinals = useMemo(
    () => PAST_EXAMS.filter((e) => e.id !== midterm2026.id),
    [midterm2026.id],
  )

  /* ---- Launcher Configuration State ---- */
  const [selectedFinalId, setSelectedFinalId] = useState<string>(
    pastFinals[0]?.id ?? 'final-2017',
  )
  const [finalMinutes, setFinalMinutes] = useState<number>(90)

  const [customChapters, setCustomChapters] = useState<{
    1: boolean
    2: boolean
    4: boolean
    5: boolean
  }>({
    1: true,
    2: true,
    4: true,
    5: true,
  })
  const [customTopics, setCustomTopics] = useState<TopicId[]>([])
  const [customCount, setCustomCount] = useState<number>(10)
  const [customTimed, setCustomTimed] = useState<boolean>(true)
  const [customMinutes, setCustomMinutes] = useState<number>(20)
  const [launcherNotice, setLauncherNotice] = useState<string>('')

  /* ---- Active Exam Session State ---- */
  const [session, setSession] = useState<ActiveSession | null>(null)
  const [currentIndex, setCurrentIndex] = useState<number>(0)
  const [results, setResults] = useState<Record<string, UnifiedGradeResult>>({})
  const [finalResults, setFinalResults] = useState<Record<string, UnifiedGradeResult>>({})
  const [flaggedIds, setFlaggedIds] = useState<Set<string>>(() => new Set())
  const [draftedIds, setDraftedIds] = useState<Set<string>>(() => new Set())
  const [savedMipsCode, setSavedMipsCode] = useState<Record<string, string>>({})
  const [savedWritten, setSavedWritten] = useState<Record<string, string>>({})
  const [contextExpanded, setContextExpanded] = useState<boolean>(true)
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState<boolean>(false)
  const [confirmExitOpen, setConfirmExitOpen] = useState<boolean>(false)
  const [submitted, setSubmitted] = useState<boolean>(false)
  const [finishedAt, setFinishedAt] = useState<number | null>(null)
  const [nowMs, setNowMs] = useState<number>(() => Date.now())
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong' | 'correct' | 'flagged'>('all')

  const wrapperRefs = useRef<Record<string, HTMLDivElement | null>>({})
  const submittedRef = useRef<boolean>(false)
  const consumedLaunchSigRef = useRef<string>('')

  const startSession = useCallback(
    (config: {
      mode: SessionMode
      title: string
      questions: Question[]
      durationSec: number
      examId?: string
    }) => {
      if (config.questions.length === 0) {
        setLauncherNotice('No questions available for this selection — try adjusting your filters.')
        return
      }
      setLauncherNotice('')
      submittedRef.current = false
      wrapperRefs.current = {}
      const startTs = Date.now()
      setSession({
        runId: `run-${startTs}-${Math.random().toString(36).slice(2, 6)}`,
        mode: config.mode,
        examId: config.examId,
        title: config.title,
        questions: config.questions,
        durationSec: config.durationSec,
        startedAt: startTs,
      })
      setCurrentIndex(0)
      setResults({})
      setFinalResults({})
      setFlaggedIds(new Set())
      setDraftedIds(new Set())
      setSavedMipsCode({})
      setSavedWritten({})
      setContextExpanded(true)
      setConfirmSubmitOpen(false)
      setConfirmExitOpen(false)
      setSubmitted(false)
      setFinishedAt(null)
      setNowMs(startTs)
      setReviewFilter('all')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    [],
  )

  /* ---- Auto-Launch from location.state OR URL Query Params ---- */
  const paperParam = searchParams.get('paper')
  const modeParam = searchParams.get('mode')

  useEffect(() => {
    const locState = location.state as SimulatorLocationState | null
    const hasStateLaunch = Boolean(locState?.questions && locState.questions.length > 0)
    if (!hasStateLaunch && !paperParam && !modeParam) return

    const launchSig = `${location.key}|${paperParam ?? ''}|${modeParam ?? ''}|${hasStateLaunch ? locState?.title ?? 'state' : ''}`
    if (consumedLaunchSigRef.current === launchSig) return
    consumedLaunchSigRef.current = launchSig

    if (hasStateLaunch && locState?.questions) {
      startSession({
        mode: locState.mode ?? 'custom',
        examId: locState.examId,
        title: locState.title ?? `Custom Exam (${locState.questions.length} Qs)`,
        questions: locState.questions,
        durationSec: locState.durationSec ?? 0,
      })
      return
    }

    if (paperParam) {
      const exam =
        getExamById(paperParam) ??
        PAST_EXAMS.find((e) => String(e.year) === paperParam)
      if (exam) {
        const qs = exam.questions
          .filter((q) => q.scope !== 'out')
          .map(pastExamQuestionToQuestion)
        if (qs.length > 0) {
          startSession({
            mode: 'past',
            examId: exam.id,
            title:
              exam.id === 'midterm-2026'
                ? 'Full Nov 14, 2026 Midterm (60 min · 22 marks)'
                : `${getExamDisplayTitle(exam)} (In-Scope Qs)`,
            questions: qs,
            durationSec: exam.kind === 'midterm' ? 60 * 60 : 90 * 60,
          })
          return
        }
      }
      setLauncherNotice('Requested exam paper was not found — choose an exam below.')
      return
    }

    if (modeParam === 'mistakes') {
      const mistakeQs = resolveMistakeQuestions(state.mistakes, questionLookup)
      if (mistakeQs.length === 0) {
        setLauncherNotice('Great job! You have no active mistakes right now — choose any other practice mode below.')
        return
      }
      startSession({
        mode: 'practice',
        title: `Active Mistakes Challenge (${mistakeQs.length} active)`,
        questions: mistakeQs,
        durationSec: 0,
      })
      return
    }

    if (modeParam === 'final') {
      const finalQs = buildFinalExamCrunchQuestions(allPracticePool, 16)
      startSession({
        mode: 'exam',
        title: 'Full Final Exam Mock — 35 min · 16 Mixed Questions (Ch 1, Ch 2, Ch 4 & Ch 5)',
        questions: finalQs,
        durationSec: 35 * 60,
      })
      return
    }

    if (modeParam === 'midterm2') {
      const m2Qs = buildMidterm2CrunchQuestions(allPracticePool, 12)
      startSession({
        mode: 'exam',
        title: 'Midterm 2 Crunch Mock — 25 min · 12 Mixed Questions (Ch 1, Ch 2 & Ch 4)',
        questions: m2Qs,
        durationSec: 25 * 60,
      })
      return
    }

    if (modeParam === 'ch4') {
      const ch4Qs = buildCh4FocusQuestions(allPracticePool, 10)
      startSession({
        mode: 'exam',
        title: 'Chapter 4 Full Focus Drill (§4.1–§4.9) — 15 min · 10 Questions',
        questions: ch4Qs,
        durationSec: 15 * 60,
      })
      return
    }

    if (modeParam === 'ch5') {
      const ch5Qs = buildCh5FocusQuestions(allPracticePool, 10)
      startSession({
        mode: 'exam',
        title: 'Chapter 5 Memory & Locality Drill (§5.1, §5.2 & §5.14) — 15 min · 10 Questions',
        questions: ch5Qs,
        durationSec: 15 * 60,
      })
      return
    }

    if (modeParam === 'quick') {
      const quickQs = buildQuickMidtermQuestions(allPracticePool, 10)
      startSession({
        mode: 'exam',
        title: 'Quick Midterm Drill (20 min · 10 Qs)',
        questions: quickQs,
        durationSec: 20 * 60,
      })
    }
  }, [
    location.key,
    location.state,
    paperParam,
    modeParam,
    startSession,
    state.mistakes,
    questionLookup,
    allPracticePool,
  ])

  /* ---- Live Session Timer ---- */
  useEffect(() => {
    if (!session || submitted) return
    const interval = window.setInterval(() => {
      setNowMs(Date.now())
    }, 500)
    return () => window.clearInterval(interval)
  }, [session, submitted])

  const elapsedSec = useMemo(() => {
    if (!session) return 0
    return Math.max(0, Math.floor(((finishedAt ?? nowMs) - session.startedAt) / 1000))
  }, [session, finishedAt, nowMs])

  const remainingSec = useMemo(() => {
    if (!session || session.durationSec <= 0) return null
    return Math.max(0, session.durationSec - elapsedSec)
  }, [session, elapsedSec])

  /* ---- Finalize & Record Exam Attempt ---- */
  const finalizeSession = useCallback(
    (autoSubmitted = false) => {
      if (!session || submittedRef.current) return
      submittedRef.current = true

      const endTs = Date.now()
      const durationSpent = Math.max(1, Math.round((endTs - session.startedAt) / 1000))

      const computedResults: Record<string, UnifiedGradeResult> = {}
      const capturedMips: Record<string, string> = { ...savedMipsCode }
      const capturedWritten: Record<string, string> = { ...savedWritten }

      for (const q of session.questions) {
        const wrapper = wrapperRefs.current[q.id] ?? null
        if (q.type === 'mips' && wrapper) {
          const area = wrapper.querySelector<HTMLTextAreaElement>('textarea.code-textarea')
          if (area && area.value.trim()) {
            capturedMips[q.id] = area.value
          }
        }
        if (q.type === 'rubric' && wrapper) {
          const area = wrapper.querySelector<HTMLTextAreaElement>('textarea.textarea-field')
          if (area && area.value.trim()) {
            capturedWritten[q.id] = area.value
          }
        }

        if (results[q.id]) {
          computedResults[q.id] = results[q.id]
        } else {
          const draftGraded = gradeDraftFromDom(q, wrapper)
          computedResults[q.id] = draftGraded ?? makeUnansweredResult(q)
        }
      }

      const details: ExamQuestionDetail[] = session.questions.map((q) => {
        const r = computedResults[q.id]
        return {
          questionId: q.id,
          topic: q.topic,
          prompt: q.prompt,
          given: r.givenDisplay,
          correct: r.correctDisplay,
          explanation: q.explanation,
          source: q.source,
          marks: r.totalMarks,
          earned: r.earnedMarks,
          ok: r.ok,
        }
      })

      const totalEarned = Number(
        details.reduce((sum, d) => sum + d.earned, 0).toFixed(2),
      )
      const totalPossible = Number(
        details.reduce((sum, d) => sum + d.marks, 0).toFixed(2),
      )

      recordExam({
        examId: session.examId,
        title: session.title,
        mode: session.mode,
        score: totalEarned,
        total: totalPossible,
        durationSec: durationSpent,
        details,
      })

      setSavedMipsCode(capturedMips)
      setSavedWritten(capturedWritten)
      setFinalResults(computedResults)
      setFinishedAt(endTs)
      setSubmitted(true)
      setConfirmSubmitOpen(false)
      setConfirmExitOpen(false)

      if (!autoSubmitted) {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    },
    [session, results, savedMipsCode, savedWritten, recordExam],
  )

  // Auto-submit when countdown hits 0
  useEffect(() => {
    if (remainingSec !== null && remainingSec <= 0 && session && !submittedRef.current) {
      finalizeSession(true)
    }
  }, [remainingSec, session, finalizeSession])

  /* ---- Question Grader Objects (strip parentContext so we render our rich collapsible one once) ---- */
  const graderQuestions = useMemo<Question[]>(() => {
    if (!session) return []
    return session.questions.map((q) =>
      q.parentContext ? { ...q, parentContext: undefined } : q,
    )
  }, [session])

  function handleQuestionGraded(q: Question, res: UnifiedGradeResult) {
    setResults((prev) => ({ ...prev, [q.id]: res }))
    setDraftedIds((prev) => {
      const next = new Set(prev)
      next.add(q.id)
      return next
    })
    // Capture exact MIPS code or written text from wrapper ref right when graded
    const wrapper = wrapperRefs.current[q.id]
    if (wrapper && q.type === 'mips') {
      const area = wrapper.querySelector<HTMLTextAreaElement>('textarea.code-textarea')
      if (area) {
        setSavedMipsCode((prev) => ({ ...prev, [q.id]: area.value }))
      }
    }
    if (wrapper && q.type === 'rubric') {
      const area = wrapper.querySelector<HTMLTextAreaElement>('textarea.textarea-field')
      if (area) {
        setSavedWritten((prev) => ({ ...prev, [q.id]: area.value }))
      }
    }
  }

  function handleWrapperChangeCapture(q: Question, e: ChangeEvent<HTMLDivElement>) {
    const target = e.target as HTMLElement
    if (target instanceof HTMLTextAreaElement) {
      if (q.type === 'mips') {
        setSavedMipsCode((prev) => ({ ...prev, [q.id]: target.value }))
      } else if (q.type === 'rubric') {
        setSavedWritten((prev) => ({ ...prev, [q.id]: target.value }))
      }
    }
    setDraftedIds((prev) => {
      if (prev.has(q.id)) return prev
      const next = new Set(prev)
      next.add(q.id)
      return next
    })
  }

  function handleWrapperClickCapture(q: Question, e: MouseEvent<HTMLDivElement>) {
    const target = e.target as HTMLElement
    if (target.closest('.option-btn') || target.closest('.rubric-item')) {
      setDraftedIds((prev) => {
        if (prev.has(q.id)) return prev
        const next = new Set(prev)
        next.add(q.id)
        return next
      })
    }
  }

  function toggleFlag(questionId: string) {
    setFlaggedIds((prev) => {
      const next = new Set(prev)
      if (next.has(questionId)) next.delete(questionId)
      else next.add(questionId)
      return next
    })
  }

  function exitToLauncher() {
    submittedRef.current = false
    setSession(null)
    setSubmitted(false)
    setConfirmExitOpen(false)
    setConfirmSubmitOpen(false)
    navigate(archPath('/simulator'), { replace: true, state: null })
  }

  /* ---- Launcher Helpers ---- */
  const selectedFinal = useMemo(
    () => pastFinals.find((e) => e.id === selectedFinalId) ?? pastFinals[0],
    [pastFinals, selectedFinalId],
  )
  const selectedFinalInScope = useMemo(
    () => (selectedFinal ? selectedFinal.questions.filter((q) => q.scope !== 'out') : []),
    [selectedFinal],
  )
  const selectedFinalMarks = useMemo(
    () => selectedFinalInScope.reduce((sum, q) => sum + q.marks, 0),
    [selectedFinalInScope],
  )

  const customAvailableTopics = useMemo(
    () =>
      TOPICS.filter(
        (t) =>
          (t.chapter === 1 && customChapters[1]) ||
          (t.chapter === 2 && customChapters[2]) ||
          (t.chapter === 4 && customChapters[4]) ||
          (t.chapter === 5 && customChapters[5]),
      ),
    [customChapters],
  )

  const customMatchedPool = useMemo(() => {
    const activeChapters = new Set<number>()
    if (customChapters[1]) activeChapters.add(1)
    if (customChapters[2]) activeChapters.add(2)
    if (customChapters[4]) activeChapters.add(4)
    if (customChapters[5]) activeChapters.add(5)
    if (activeChapters.size === 0) return []

    const selectedTopicSet = new Set(customTopics)
    return allPracticePool.filter((q) => {
      const ch = TOPIC_MAP[q.topic]?.chapter
      if (!ch || !activeChapters.has(ch)) return false
      if (selectedTopicSet.size > 0 && !selectedTopicSet.has(q.topic)) return false
      return true
    })
  }, [allPracticePool, customChapters, customTopics])

  function toggleCustomTopic(tid: TopicId) {
    setCustomTopics((prev) =>
      prev.includes(tid) ? prev.filter((id) => id !== tid) : [...prev, tid],
    )
  }

  function launchMidterm2026() {
    const qs = midterm2026.questions
      .filter((q) => q.scope !== 'out')
      .map(pastExamQuestionToQuestion)
    startSession({
      mode: 'past',
      examId: midterm2026.id,
      title: 'Full Nov 14, 2026 Midterm (60 min · 22 marks)',
      questions: qs,
      durationSec: 60 * 60,
    })
  }

  function launchSelectedFinal() {
    if (!selectedFinal) return
    const qs = selectedFinalInScope.map(pastExamQuestionToQuestion)
    startSession({
      mode: 'past',
      examId: selectedFinal.id,
      title: `${getExamDisplayTitle(selectedFinal)} (In-Scope Only)`,
      questions: qs,
      durationSec: finalMinutes > 0 ? finalMinutes * 60 : 0,
    })
  }

  function launchFinalExamCrunch() {
    const qs = buildFinalExamCrunchQuestions(allPracticePool, 16)
    startSession({
      mode: 'exam',
      title: 'Full Final Exam Mock — 35 min · 16 Mixed Questions (Ch 1, Ch 2, Ch 4 & Ch 5)',
      questions: qs,
      durationSec: 35 * 60,
    })
  }

  function launchCh4Focus() {
    const qs = buildCh4FocusQuestions(allPracticePool, 10)
    startSession({
      mode: 'exam',
      title: 'Chapter 4 Full Focus Drill (§4.1–§4.9) — 15 min · 10 Questions',
      questions: qs,
      durationSec: 15 * 60,
    })
  }

  function launchCh5Focus() {
    const qs = buildCh5FocusQuestions(allPracticePool, 10)
    startSession({
      mode: 'exam',
      title: 'Chapter 5 Memory & Locality Drill (§5.1, §5.2 & §5.14) — 15 min · 10 Questions',
      questions: qs,
      durationSec: 15 * 60,
    })
  }

  function launchQuickMidterm() {
    const qs = buildQuickMidtermQuestions(allPracticePool, 10)
    startSession({
      mode: 'exam',
      title: 'Quick Midterm Drill (20 min · 10 Qs)',
      questions: qs,
      durationSec: 20 * 60,
    })
  }

  function launchMistakesChallenge() {
    const qs = resolveMistakeQuestions(state.mistakes, questionLookup)
    if (qs.length === 0) return
    startSession({
      mode: 'practice',
      title: `Active Mistakes Challenge (${qs.length} active)`,
      questions: qs,
      durationSec: 0,
    })
  }

  function launchCustomExam() {
    if (customMatchedPool.length === 0) {
      setLauncherNotice('No questions match your selection — enable at least one chapter or broaden topics.')
      return
    }
    const picked = shuffleArray(customMatchedPool).slice(
      0,
      Math.min(customCount, customMatchedPool.length),
    )
    startSession({
      mode: 'custom',
      title: `Custom Topic Exam (${picked.length} Qs)`,
      questions: picked,
      durationSec: customTimed ? Math.max(1, customMinutes) * 60 : 0,
    })
  }

  /* ========================================================================
     VIEW 1: LAUNCHER SCREEN (No active session)
     ======================================================================== */
  if (!session) {
    const midtermMarksSum = midterm2026.questions.reduce((s, q) => s + q.marks, 0)

    return (
      <div className="stack-lg">
        {/* Hero Banner */}
        <section className="hero-banner stack">
          <div className="row between wrap" style={{ gap: 16, alignItems: 'flex-start' }}>
            <div className="stack-sm" style={{ flex: 1, minWidth: 260 }}>
              <span className="badge emerald" style={{ width: 'fit-content' }}>
                <Timer size={15} aria-hidden /> CS331 · Exam Simulator
              </span>
              <h1>Exam Simulator</h1>
              <p>
                Supports all 6 question types with instant grading: live MIPS execution testing
                (including <strong>ll/sc Contention</strong> retries),
                Machine Code bit-field builder, numeric mistake diagnosis, and structured Rubrics —
                with chained parent question context &amp; code pinned automatically!
              </p>
            </div>

          <div
            className="grid-2"
            style={{
              minWidth: 'min(240px, 100%)',
              width: '100%',
              maxWidth: 320,
              gap: 10,
            }}
          >
              <div className="hero-stat-pill">
                <span className="val">{state.examAttempts.length}</span>
                <span className="lbl">Recorded Attempts</span>
              </div>
              <div className="hero-stat-pill">
                <span className="val">{activeMistakesCount}</span>
                <span className="lbl">Active Mistakes</span>
              </div>
            </div>
          </div>
        </section>

        {launcherNotice && (
          <div className="callout tip">
            <div className="callout-title">
              <AlertTriangle size={17} aria-hidden /> Notice
            </div>
            <BiDiText text={launcherNotice} block />
          </div>
        )}

        {/* Primary Featured Crunch & Official Midterm Launchers */}
        <section className="grid-3">
          {/* 1. Full Nov 14, 2026 Midterm */}
          <article
            className="card card-pad stack-sm"
            style={{
              border: '2px solid var(--violet-border)',
              background:
                'linear-gradient(160deg, var(--violet-soft) 0%, var(--surface) 60%)',
              justifyContent: 'space-between',
            }}
          >
            <div className="stack-sm">
              <div className="row between wrap" style={{ gap: 6 }}>
                <Badge tone="violet">
                  <Sparkles size={13} aria-hidden /> Official Midterm
                </Badge>
                <Badge tone="blue">60 min</Badge>
              </div>
              <h3 style={{ fontSize: 'var(--text-lg)' }}>
                Full Nov 14, 2026 Midterm (60 min · {midtermMarksSum} marks)
              </h3>
              <p className="muted" style={{ fontSize: 14.5 }}>
                Complete official paper ({midterm2026.questions.length} questions · {midtermMarksSum}{' '}
                marks): the <code className="code-inline">ll/sc</code> chain (Q1a→Q1b→Q2→Q3) with
                your Q1a code pinned automatically + Q4 performance paradox!
              </p>
            </div>
            <button
              type="button"
              className="btn btn-primary"
              style={{ width: '100%', marginTop: 8 }}
              onClick={launchMidterm2026}
            >
              <Play size={16} aria-hidden /> Start Nov 2026 Midterm (60 min)
            </button>
          </article>

          {/* 2. Full Final Exam Mock (35 min · 16 Mixed Qs from Ch 1, 2, 4 & 5) */}
          <article
            className="card card-pad stack-sm"
            style={{
              border: '2px solid var(--emerald-border)',
              background:
                'linear-gradient(160deg, var(--emerald-soft) 0%, var(--surface) 60%)',
              justifyContent: 'space-between',
            }}
          >
            <div className="stack-sm">
              <div className="row between wrap" style={{ gap: 6 }}>
                <Badge tone="emerald">
                  <Layers size={13} aria-hidden /> Final Exam Mock
                </Badge>
                <Badge tone="amber">35 min · 16 Qs</Badge>
              </div>
              <h3 style={{ fontSize: 'var(--text-lg)' }}>
                Full Final Exam Mock — 35 min · 16 Mixed Questions
              </h3>
              <p className="muted" style={{ fontSize: 14.5 }}>
                Balanced Final Exam mock pulling questions across Ch 1, Ch 2, Ch 4 (§4.1–§4.9
                Control, Pipelining, Branch Prediction &amp; Exceptions), and Ch 5 (§5.1, §5.2 &amp;
                §5.14 Locality &amp; Blocking).
              </p>
            </div>
            <button
              type="button"
              className="btn btn-emerald"
              style={{ width: '100%', marginTop: 8 }}
              onClick={launchFinalExamCrunch}
            >
              <Zap size={16} aria-hidden /> Start Final Exam Mock (35 min)
            </button>
          </article>

          {/* 3. Chapter 4 & Chapter 5 Focus Drills */}
          <article
            className="card card-pad stack-sm"
            style={{
              border: '2px solid var(--accent-border)',
              background:
                'linear-gradient(160deg, var(--accent-soft) 0%, var(--surface) 60%)',
              justifyContent: 'space-between',
            }}
          >
            <div className="stack-sm">
              <div className="row between wrap" style={{ gap: 6 }}>
                <Badge tone="blue">
                  <Cpu size={13} aria-hidden /> Ch 4 &amp; Ch 5 Sprints
                </Badge>
                <Badge tone="amber">15 min · 10 Qs</Badge>
              </div>
              <h3 style={{ fontSize: 'var(--text-lg)' }}>
                Chapter 4 (§4.1–§4.9) &amp; Chapter 5 Focus Drills
              </h3>
              <p className="muted" style={{ fontSize: 14.5 }}>
                Targeted 10-question sprints: drill full Chapter 4 (Control Word, Hazards, 2-Bit
                Predictors, Exceptions) or Chapter 5 (Memory Hierarchy, SRAM/DRAM/Disk, Loop
                Interchange &amp; Blocking).
              </p>
            </div>
            <div className="row wrap" style={{ gap: 8, marginTop: 8 }}>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                style={{ flex: 1 }}
                onClick={launchCh4Focus}
              >
                <Cpu size={15} aria-hidden /> Ch 4 Drill
              </button>
              <button
                type="button"
                className="btn btn-sm"
                style={{
                  flex: 1,
                  background: 'var(--amber)',
                  borderColor: 'var(--amber)',
                  color: '#0b1120',
                }}
                onClick={launchCh5Focus}
              >
                <Layers size={15} aria-hidden /> Ch 5 Drill
              </button>
            </div>
          </article>
        </section>

        {/* Secondary Quick Sprints Row */}
        <section className="grid-2">
          {/* 4. Quick 20-min Midterm Drill */}
          <article
            className="card card-pad stack-sm"
            style={{
              borderTop: '4px solid var(--accent)',
              justifyContent: 'space-between',
            }}
          >
            <div className="stack-sm">
              <div className="row between wrap" style={{ gap: 6 }}>
                <Badge tone="blue">
                  <Zap size={13} aria-hidden /> Timed Sprint
                </Badge>
                <Badge tone="amber">20 min</Badge>
              </div>
              <h3 style={{ fontSize: 'var(--text-lg)' }}>
                Quick Ch 1 &amp; Ch 2 Drill (20 min · 10 Qs)
              </h3>
              <p className="muted" style={{ fontSize: 14.5 }}>
                A balanced mix of 10 questions spanning Ch 1 &amp; Ch 2 (CPU Performance, Amdahl,
                Machine Code, MIPS, and Synchronization) under a 20-minute countdown.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-emerald"
              style={{ width: '100%', marginTop: 8 }}
              onClick={launchQuickMidterm}
            >
              <Zap size={16} aria-hidden /> Start Quick Ch 1–2 Drill
            </button>
          </article>

          {/* 5. Active Mistakes Challenge */}
          <article
            className="card card-pad stack-sm"
            style={{
              borderTop: `4px solid ${activeMistakesCount > 0 ? 'var(--rose)' : 'var(--emerald)'}`,
              justifyContent: 'space-between',
            }}
          >
            <div className="stack-sm">
              <div className="row between wrap" style={{ gap: 6 }}>
                <Badge tone={activeMistakesCount > 0 ? 'rose' : 'emerald'}>
                  <NotebookPen size={13} aria-hidden />
                  {activeMistakesCount > 0 ? `${activeMistakesCount} active` : '0 active'}
                </Badge>
                <Badge>Untimed</Badge>
              </div>
              <h3 style={{ fontSize: 'var(--text-lg)' }}>
                Active Mistakes Challenge ({activeMistakesCount} active)
              </h3>
              <p className="muted" style={{ fontSize: 14.5 }}>
                {activeMistakesCount > 0
                  ? 'Pulls every active mistake from your notebook so you can re-solve them; each correct answer resolves it automatically!'
                  : 'All clear! You have zero active mistakes right now — every attempted question has been mastered.'}
              </p>
            </div>
            <button
              type="button"
              className={`btn ${activeMistakesCount > 0 ? 'btn-rose' : ''}`}
              style={{ width: '100%', marginTop: 8 }}
              disabled={activeMistakesCount === 0}
              onClick={launchMistakesChallenge}
            >
              <RotateCcw size={16} aria-hidden />
              {activeMistakesCount > 0
                ? `Start Mistakes Challenge (${activeMistakesCount})`
                : 'No Active Mistakes ✓'}
            </button>
          </article>
        </section>

        {/* Past Finals Picker + Custom Exam Builder */}
        <div className="grid-2" style={{ alignItems: 'start' }}>
          {/* Past Finals Selector */}
          <section className="card card-pad stack">
            <SectionHeading
              eyebrow="Past Finals Archive (2009 — 2017)"
              title="Select Any Past Final"
              subtitle="Automatically keeps Final Exam in-scope questions across Ch 1, Ch 2, Ch 4 (§4.1–§4.9) & Ch 5 (§5.1–§5.2, §5.14) and isolates excluded §§2.8–2.9 and pending §5.3 cache sizing."
              as="h3"
            />

            <div className="stack-sm">
              <label
                htmlFor="sim-final-select"
                className="muted"
                style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}
              >
                Exam Paper
              </label>
              <select
                id="sim-final-select"
                className="select-field"
                value={selectedFinalId}
                onChange={(e) => setSelectedFinalId(e.target.value)}
              >
                {pastFinals.map((exam) => {
                  const inCount = exam.questions.filter((q) => q.scope !== 'out').length
                  const inM = exam.questions
                    .filter((q) => q.scope !== 'out')
                    .reduce((s, q) => s + q.marks, 0)
                  return (
                    <option key={exam.id} value={exam.id}>
                      Final {exam.year} — {inCount} in-scope Qs ({inM} marks)
                    </option>
                  )
                })}
              </select>
            </div>

            {selectedFinal && (
              <div
                className="card-pad-sm stack-sm"
                style={{
                  background: 'var(--surface-2)',
                  border: '1px solid var(--border)',
                  borderRadius: 12,
                }}
              >
                <div className="row between wrap" style={{ gap: 8 }}>
                  <strong>{getExamDisplayTitle(selectedFinal)}</strong>
                  <Badge tone="emerald">
                    {selectedFinalInScope.length} Qs · {selectedFinalMarks} marks
                  </Badge>
                </div>
                {selectedFinal.highlight && (
                  <div className="muted" style={{ fontSize: 'var(--text-sm)' }}>
                    <BiDiText text={selectedFinal.highlight} block />
                  </div>
                )}
              </div>
            )}

            <div className="stack-sm">
              <label
                htmlFor="sim-final-time"
                className="muted"
                style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}
              >
                Time Limit
              </label>
              <select
                id="sim-final-time"
                className="select-field"
                value={finalMinutes}
                onChange={(e) => setFinalMinutes(Number(e.target.value))}
              >
                <option value={90}>90 min (Recommended for in-scope Qs)</option>
                <option value={60}>60 min (Compressed drill)</option>
                <option value={120}>120 min (Full final duration)</option>
                <option value={0}>Untimed (Free practice)</option>
              </select>
            </div>

            <div className="row wrap" style={{ gap: 10 }}>
              <button
                type="button"
                className="btn btn-primary"
                disabled={selectedFinalInScope.length === 0}
                onClick={launchSelectedFinal}
              >
                <Play size={16} aria-hidden /> Start Exam
              </button>
              {selectedFinal && (
                <Link className="btn btn-ghost btn-sm" to={archPath(`/exam/${selectedFinal.id}`)}>
                  <FileText size={15} aria-hidden /> Browse Paper First
                </Link>
              )}
            </div>
          </section>

          {/* Custom Topic Exam Builder */}
          <section className="card card-pad stack">
            <SectionHeading
              eyebrow="Custom Builder"
              title="Custom Topic Exam"
              subtitle="Choose chapters, topics, question count, and timed vs untimed mode."
              as="h3"
            />

            <div className="stack-sm">
              <span className="muted" style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>
                1. Chapters
              </span>
              <div className="row wrap" style={{ gap: 10 }}>
                {([1, 2, 4, 5] as const).map((ch) => {
                  const checked = customChapters[ch]
                  return (
                    <label
                      key={ch}
                      className="rubric-item"
                      style={{
                        flex: 1,
                        minWidth: 100,
                        borderColor: checked ? 'var(--accent)' : undefined,
                        background: checked ? 'var(--accent-soft)' : undefined,
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={(e) => {
                          const next = { ...customChapters, [ch]: e.target.checked }
                          setCustomChapters(next)
                          setCustomTopics((prev) =>
                            prev.filter((tid) => {
                              const tc = TOPIC_MAP[tid]?.chapter
                              return (
                                (tc === 1 && next[1]) ||
                                (tc === 2 && next[2]) ||
                                (tc === 4 && next[4]) ||
                                (tc === 5 && next[5])
                              )
                            }),
                          )
                        }}
                      />
                      <strong>Chapter {ch}</strong>
                    </label>
                  )
                })}
              </div>
            </div>

            <div className="stack-sm">
              <div className="row between wrap" style={{ gap: 8 }}>
                <span className="muted" style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>
                  2. Topics (optional — leave empty for all topics)
                </span>
                {customTopics.length > 0 && (
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setCustomTopics([])}
                  >
                    All Topics
                  </button>
                )}
              </div>
              <div className="row wrap" style={{ gap: 7 }}>
                {customAvailableTopics.map((t) => {
                  const active = customTopics.includes(t.id)
                  return (
                    <button
                      key={t.id}
                      type="button"
                      className={`badge ${active ? 'blue' : ''}`}
                      style={{
                        cursor: 'pointer',
                        padding: '5px 11px',
                        borderWidth: active ? 1.5 : 1,
                      }}
                      onClick={() => toggleCustomTopic(t.id)}
                    >
                      Ch {t.chapter} · {t.labelEn}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="grid-2" style={{ gap: 12 }}>
              <div className="stack-sm" style={{ gap: 6 }}>
                <label
                  htmlFor="custom-q-count"
                  className="muted"
                  style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}
                >
                  3. Question Count
                </label>
                <select
                  id="custom-q-count"
                  className="select-field"
                  value={customCount}
                  onChange={(e) => setCustomCount(Number(e.target.value))}
                >
                  {[5, 10, 15, 20, 25].map((n) => (
                    <option key={n} value={n}>
                      {n} questions
                    </option>
                  ))}
                </select>
              </div>

              <div className="stack-sm" style={{ gap: 6 }}>
                <span className="muted" style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>
                  4. Timing Mode
                </span>
                <div className="tab-bar" style={{ width: '100%' }}>
                  <button
                    type="button"
                    className={`tab-btn ${customTimed ? 'active' : ''}`}
                    style={{ flex: 1, justifyContent: 'center', padding: '7px 8px', fontSize: 14 }}
                    onClick={() => setCustomTimed(true)}
                  >
                    Timed
                  </button>
                  <button
                    type="button"
                    className={`tab-btn ${!customTimed ? 'active' : ''}`}
                    style={{ flex: 1, justifyContent: 'center', padding: '7px 8px', fontSize: 14 }}
                    onClick={() => setCustomTimed(false)}
                  >
                    Untimed
                  </button>
                </div>
              </div>
            </div>

            {customTimed && (
              <div className="row between wrap" style={{ gap: 10 }}>
                <label
                  htmlFor="custom-minutes-input"
                  className="muted"
                  style={{ fontSize: 'var(--text-sm)' }}
                >
                  Exam Duration (minutes):
                </label>
                <input
                  id="custom-minutes-input"
                  type="number"
                  min={2}
                  max={180}
                  className="input-field"
                  dir="ltr"
                  style={{ width: 110, textAlign: 'center', fontFamily: 'var(--font-mono)' }}
                  value={customMinutes}
                  onChange={(e) =>
                    setCustomMinutes(Math.max(1, Number.parseInt(e.target.value, 10) || 15))
                  }
                />
              </div>
            )}

            <div className="row between wrap" style={{ gap: 10, marginTop: 4 }}>
              <Badge tone={customMatchedPool.length > 0 ? 'blue' : 'rose'}>
                {customMatchedPool.length} matching Qs available
              </Badge>

              <button
                type="button"
                className="btn btn-primary"
                disabled={customMatchedPool.length === 0}
                onClick={launchCustomExam}
              >
                <Settings2 size={16} aria-hidden /> Start Exam
              </button>
            </div>
          </section>
        </div>

        {/* Recent Attempts History */}
        <section className="card card-pad stack-sm">
          <div className="row between wrap" style={{ gap: 10 }}>
            <div className="row" style={{ gap: 8 }}>
              <History size={18} color="var(--accent)" aria-hidden />
              <h3 style={{ fontSize: 'var(--text-lg)' }}>Recent Exam Attempts</h3>
            </div>
            <Badge>{state.examAttempts.length} attempts</Badge>
          </div>

          {state.examAttempts.length === 0 ? (
            <p className="muted" style={{ fontSize: 15 }}>
              No attempts recorded yet — start with the Nov 14, 2026 Midterm or a Quick Midterm
              Drill and your scores and topic breakdown will be logged here automatically.
            </p>
          ) : (
            <div className="stack-sm">
              {state.examAttempts.slice(0, 6).map((attempt) => {
                const pct =
                  attempt.total > 0 ? Math.round((attempt.score / attempt.total) * 100) : 0
                const tone: BadgeTone = pct >= 80 ? 'emerald' : pct >= 60 ? 'amber' : 'rose'
                return (
                  <div
                    key={attempt.id}
                    className="row between wrap card-pad-sm"
                    style={{
                      background: 'var(--surface-2)',
                      border: '1px solid var(--border)',
                      borderRadius: 12,
                      gap: 10,
                    }}
                  >
                    <div className="stack-sm" style={{ gap: 3 }}>
                      <strong>
                        <BiDiText text={attempt.title} />
                      </strong>
                      <div className="row wrap muted" style={{ gap: 10, fontSize: 'var(--text-xs)' }}>
                        <span>{formatWhen(attempt.createdAt)}</span>
                        <span>· {MODE_LABEL[attempt.mode]}</span>
                        <span style={{ fontFamily: 'var(--font-mono)' }}>
                          · {formatClock(attempt.durationSec)}
                        </span>
                      </div>
                    </div>

                    <div className="row" style={{ gap: 8 }}>
                      <Badge tone={tone}>
                        <span style={{ fontFamily: 'var(--font-mono)' }}>
                          {attempt.score} / {attempt.total} ({pct}%)
                        </span>
                      </Badge>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </section>
      </div>
    )
  }

  /* ========================================================================
     VIEW 3: POST-SUBMIT REVIEW SCREEN
     ======================================================================== */
  if (submitted) {
    const totalEarned = Number(
      session.questions
        .reduce((s, q) => s + (finalResults[q.id]?.earnedMarks ?? 0), 0)
        .toFixed(2),
    )
    const totalMarks = Number(
      session.questions
        .reduce((s, q) => s + (finalResults[q.id]?.totalMarks ?? q.marks ?? 1), 0)
        .toFixed(2),
    )
    const pct = totalMarks > 0 ? Math.round((totalEarned / totalMarks) * 100) : 0

    const correctCount = session.questions.filter((q) => finalResults[q.id]?.ok).length
    const wrongQuestions = session.questions.filter((q) => !finalResults[q.id]?.ok)
    const flaggedCount = session.questions.filter((q) => flaggedIds.has(q.id)).length

    // Topic-by-topic breakdown
    const topicMap = new Map<
      TopicId,
      { earned: number; total: number; count: number; correct: number }
    >()
    for (const q of session.questions) {
      const r = finalResults[q.id]
      const prev = topicMap.get(q.topic) ?? { earned: 0, total: 0, count: 0, correct: 0 }
      prev.earned += r?.earnedMarks ?? 0
      prev.total += r?.totalMarks ?? q.marks ?? 1
      prev.count += 1
      if (r?.ok) prev.correct += 1
      topicMap.set(q.topic, prev)
    }
    const topicBreakdown = [...topicMap.entries()].map(([topicId, agg]) => ({
      topicId,
      label: TOPIC_LABEL[topicId],
      earned: Number(agg.earned.toFixed(2)),
      total: Number(agg.total.toFixed(2)),
      count: agg.count,
      correct: agg.correct,
      pct: agg.total > 0 ? Math.round((agg.earned / agg.total) * 100) : 0,
      lessonId: lessonForTopic(topicId),
    }))

    const visibleReviewQuestions = session.questions
      .map((q, idx) => ({ q, idx }))
      .filter(({ q }) => {
        const res = finalResults[q.id]
        if (reviewFilter === 'wrong') return !res?.ok
        if (reviewFilter === 'correct') return Boolean(res?.ok)
        if (reviewFilter === 'flagged') return flaggedIds.has(q.id)
        return true
      })

    const verdictTone: BadgeTone = pct >= 85 ? 'emerald' : pct >= 65 ? 'amber' : 'rose'
    const verdictText =
      pct >= 85
        ? 'Excellent performance — you are ready for the exam hall!'
        : pct >= 65
          ? 'Solid result — review the missed questions to secure full marks.'
          : 'Focused review recommended — walk through the step-by-step solutions and retry.'

    return (
      <div className="stack-lg">
        {/* Result Summary Hero */}
        <section className="hero-banner stack">
          <div className="row between wrap" style={{ gap: 16, alignItems: 'flex-start' }}>
            <div className="stack-sm" style={{ flex: 1, minWidth: 260 }}>
              <div className="row wrap" style={{ gap: 8 }}>
                <span
                  className="badge"
                  style={{
                    background:
                      verdictTone === 'emerald'
                        ? 'rgba(16, 185, 129, 0.24)'
                        : verdictTone === 'amber'
                          ? 'rgba(245, 158, 11, 0.24)'
                          : 'rgba(244, 63, 94, 0.24)',
                    borderColor: 'rgba(255, 255, 255, 0.28)',
                    color: '#fff',
                  }}
                >
                  <Trophy size={15} aria-hidden /> Exam Results &amp; Breakdown ·{' '}
                  {MODE_LABEL[session.mode]}
                </span>
              </div>

              <h1>
                <BiDiText text={session.title} />
              </h1>
              <p>{verdictText}</p>

              <div
                className="row"
                style={{
                  gap: 8,
                  color: '#d1fae5',
                  fontSize: 'var(--text-sm)',
                  marginTop: 4,
                }}
              >
                <ShieldCheck size={17} aria-hidden />
                <span>
                  Attempt saved and Mistake Notebook synced automatically (correctly solved
                  questions are auto-resolved).
                </span>
              </div>
            </div>

            <div className="grid-2" style={{ minWidth: 260, gap: 10 }}>
              <div className="hero-stat-pill">
                <span className="val">{pct}%</span>
                <span className="lbl">Score</span>
              </div>
              <div className="hero-stat-pill">
                <span className="val">
                  {totalEarned}/{totalMarks}
                </span>
                <span className="lbl">Marks Earned</span>
              </div>
            </div>
          </div>

          <div className="row wrap" style={{ gap: 10, marginTop: 6 }}>
            {wrongQuestions.length > 0 && (
              <button
                type="button"
                className="btn btn-emerald"
                onClick={() =>
                  startSession({
                    mode: 'practice',
                    title: `Retry Missed Questions (${wrongQuestions.length} Qs)`,
                    questions: wrongQuestions,
                    durationSec: 0,
                  })
                }
              >
                <RotateCcw size={16} aria-hidden /> Retry Missed Questions Only (
                {wrongQuestions.length})
              </button>
            )}

            <button type="button" className="btn" onClick={exitToLauncher}>
              <ArrowLeft size={16} aria-hidden /> Back to Simulator
            </button>

            <Link className="btn" to={archPath('/reference?tab=mistakes')}>
              <NotebookPen size={16} aria-hidden /> Open Mistake Notebook
            </Link>
          </div>
        </section>

        {/* Quick Stats Strip */}
        <div className="grid-4">
          <StatCard
            label="Correct Answers"
            value={`${correctCount}/${session.questions.length}`}
            tone="emerald"
            icon={<CheckCircle2 size={18} />}
          />
          <StatCard
            label="Needs Review (Missed/Partial)"
            value={wrongQuestions.length}
            tone={wrongQuestions.length > 0 ? 'rose' : 'emerald'}
            icon={<XCircle size={18} />}
          />
          <StatCard
            label="Time Taken"
            value={formatClock(elapsedSec)}
            sub={session.durationSec > 0 ? `of ${formatClock(session.durationSec)}` : 'Untimed'}
            tone="blue"
            icon={<Clock size={18} />}
          />
          <StatCard
            label="Flagged for Review"
            value={flaggedCount}
            tone="amber"
            icon={<Flag size={18} />}
          />
        </div>

        {/* Topic-by-Topic Breakdown */}
        <section className="card card-pad stack">
          <SectionHeading
            eyebrow="Performance Analytics"
            title="Topic Breakdown"
            as="h2"
          />

          <div className="grid-2">
            {topicBreakdown.map((item) => {
              const tone: Exclude<BadgeTone, 'default'> =
                item.pct >= 80 ? 'emerald' : item.pct >= 50 ? 'amber' : 'rose'
              return (
                <div
                  key={item.topicId}
                  className="card-pad-sm stack-sm"
                  style={{
                    background: 'var(--surface-2)',
                    border: '1px solid var(--border)',
                    borderRadius: 12,
                  }}
                >
                  <div className="row between wrap" style={{ gap: 8 }}>
                    <strong style={{ fontSize: 15.5 }}>{item.label}</strong>
                    <Badge tone={tone}>
                      <span style={{ fontFamily: 'var(--font-mono)' }}>
                        {item.earned}/{item.total} ({item.pct}%)
                      </span>
                    </Badge>
                  </div>
                  <ProgressBar value={item.pct} max={100} tone={tone} />
                  <div className="row between wrap" style={{ fontSize: 'var(--text-xs)' }}>
                    <span className="muted">
                      {item.correct} of {item.count} correct
                    </span>
                    {item.lessonId && (
                      <Link
                        to={archPath(`/lesson/${item.lessonId}`)}
                        style={{ color: 'var(--accent)', fontWeight: 600 }}
                      >
                        <BookOpen size={13} style={{ verticalAlign: 'middle' }} aria-hidden /> Review
                        Lesson
                      </Link>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Detailed Question-by-Question Review (Strictly Keyed by q.id!) */}
        <section className="stack">
          <div className="row between wrap" style={{ gap: 12 }}>
            <SectionHeading
              eyebrow="Full Solution Walkthrough"
              title="Question-by-Question Review"
              as="h2"
            />

            <div className="tab-bar" role="tablist" aria-label="Filter reviewed questions">
              <button
                type="button"
                role="tab"
                aria-selected={reviewFilter === 'all'}
                className={`tab-btn ${reviewFilter === 'all' ? 'active' : ''}`}
                onClick={() => setReviewFilter('all')}
              >
                All ({session.questions.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={reviewFilter === 'wrong'}
                className={`tab-btn ${reviewFilter === 'wrong' ? 'active' : ''}`}
                onClick={() => setReviewFilter('wrong')}
              >
                Missed &amp; Partial ({wrongQuestions.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={reviewFilter === 'correct'}
                className={`tab-btn ${reviewFilter === 'correct' ? 'active' : ''}`}
                onClick={() => setReviewFilter('correct')}
              >
                Correct ({correctCount})
              </button>
              {flaggedCount > 0 && (
                <button
                  type="button"
                  role="tab"
                  aria-selected={reviewFilter === 'flagged'}
                  className={`tab-btn ${reviewFilter === 'flagged' ? 'active' : ''}`}
                  onClick={() => setReviewFilter('flagged')}
                >
                  Flagged ({flaggedCount})
                </button>
              )}
            </div>
          </div>

          {visibleReviewQuestions.map(({ q, idx }) => {
            const res = finalResults[q.id] ?? makeUnansweredResult(q)
            const isFlagged = flaggedIds.has(q.id)
            const studentCode = savedMipsCode[q.id]
            const studentText = savedWritten[q.id]
            const statusTone: BadgeTone = res.ok
              ? 'emerald'
              : res.scoreRatio > 0
                ? 'amber'
                : 'rose'

            return (
              <article
                key={q.id}
                className="worked-card"
                style={{
                  borderColor: res.ok
                    ? 'var(--emerald-border)'
                    : res.scoreRatio > 0
                      ? 'var(--amber-border)'
                      : 'var(--rose-border)',
                }}
              >
                <div className="worked-head">
                  <div className="row between wrap" style={{ gap: 10 }}>
                    <div className="row wrap" style={{ gap: 8 }}>
                      <Badge tone="blue">Q{idx + 1}</Badge>
                      <Badge tone={statusTone}>
                        {res.ok ? (
                          <>
                            <CheckCircle2 size={14} aria-hidden /> Correct
                          </>
                        ) : res.scoreRatio > 0 ? (
                          <>
                            <AlertTriangle size={14} aria-hidden /> Partial (
                            {Math.round(res.scoreRatio * 100)}%)
                          </>
                        ) : (
                          <>
                            <XCircle size={14} aria-hidden /> Incorrect
                          </>
                        )}
                      </Badge>
                      <Badge tone="amber">
                        <span style={{ fontFamily: 'var(--font-mono)' }}>
                          {res.earnedMarks} / {res.totalMarks}
                        </span>{' '}
                        marks
                      </Badge>
                      <Badge>{TOPIC_LABEL[q.topic]}</Badge>
                      <Badge tone={QTYPE_META[q.type].tone}>{QTYPE_META[q.type].label}</Badge>
                      {isFlagged && (
                        <Badge tone="amber">
                          <Flag size={13} aria-hidden /> Flagged
                        </Badge>
                      )}
                    </div>
                    {q.source && <Badge>{q.source}</Badge>}
                  </div>
                </div>

                <div className="worked-body">
                  <div style={{ fontSize: '1.04rem', fontWeight: 600, color: 'var(--ink)' }}>
                    <BiDiText text={q.prompt} block />
                  </div>

                  {q.code && (
                    <CodeBlock
                      code={q.code}
                      language={q.language ?? 'mips'}
                      compact
                    />
                  )}

                  {/* Student's Answer vs Model Answer */}
                  <div className="grid-2" style={{ gap: 12 }}>
                    <div
                      className="card-pad-sm stack-sm"
                      style={{
                        background: res.ok ? 'var(--emerald-soft)' : 'var(--rose-soft)',
                        border: `1px solid ${res.ok ? 'var(--emerald-border)' : 'var(--rose-border)'}`,
                        borderRadius: 12,
                      }}
                    >
                      <strong
                        style={{
                          fontSize: 'var(--text-sm)',
                          color: res.ok ? 'var(--emerald)' : 'var(--rose)',
                        }}
                      >
                        Your Answer
                      </strong>
                      {q.type === 'mips' && studentCode && studentCode.trim() ? (
                        <CodeBlock
                          code={studentCode}
                          language="mips"
                          title="Your Submitted MIPS Code"
                          compact
                        />
                      ) : (
                        <div style={{ fontSize: 15, color: 'var(--ink)' }}>
                          <BiDiText
                            text={studentText ? `${res.givenDisplay}\n${studentText}` : res.givenDisplay}
                            block
                          />
                        </div>
                      )}
                    </div>

                    <div
                      className="card-pad-sm stack-sm"
                      style={{
                        background: 'var(--emerald-soft)',
                        border: '1px solid var(--emerald-border)',
                        borderRadius: 12,
                      }}
                    >
                      <strong style={{ fontSize: 'var(--text-sm)', color: 'var(--emerald)' }}>
                        Model Answer
                      </strong>
                      <div style={{ fontSize: 15, color: 'var(--ink)' }}>
                        <BiDiText text={q.modelAnswer ?? res.correctDisplay} block />
                      </div>
                    </div>
                  </div>

                  {/* Grader Feedback */}
                  <div
                    className={`feedback-box ${res.ok ? 'ok' : res.scoreRatio > 0 ? 'partial' : 'bad'}`}
                    style={{ marginTop: 0 }}
                  >
                    <BiDiText text={res.feedbackAr} block />
                  </div>

                  {/* Detailed Explanation */}
                  {q.explanation && (
                    <div className="callout principle">
                      <div className="callout-title">
                        <Sparkles size={16} aria-hidden /> Explanation
                      </div>
                      <BiDiText text={q.explanation} block />
                    </div>
                  )}

                  {/* Full Step-by-Step Worked Solution */}
                  {((q.steps && q.steps.length > 0) || q.pitfall) && (
                    <WorkedSolution
                      steps={q.steps ?? []}
                      final={q.modelAnswer ?? res.correctDisplay}
                      trap={q.pitfall}
                      defaultExpanded={!res.ok}
                      title="Step-by-Step Worked Solution"
                    />
                  )}
                </div>
              </article>
            )
          })}
        </section>

        {/* Bottom Actions */}
        <div className="card card-pad row between wrap" style={{ gap: 12 }}>
          <div className="row wrap" style={{ gap: 10 }}>
            {wrongQuestions.length > 0 && (
              <button
                type="button"
                className="btn btn-emerald"
                onClick={() =>
                  startSession({
                    mode: 'practice',
                    title: `Retry Missed Questions (${wrongQuestions.length} Qs)`,
                    questions: wrongQuestions,
                    durationSec: 0,
                  })
                }
              >
                <RotateCcw size={16} aria-hidden /> Retry Missed Questions Only
              </button>
            )}
            <button type="button" className="btn btn-primary" onClick={exitToLauncher}>
              <ArrowLeft size={16} aria-hidden /> Back to Simulator
            </button>
          </div>
          <Link className="btn" to={archPath('/reference?tab=mistakes')}>
            <NotebookPen size={16} aria-hidden /> Open Mistake Notebook
          </Link>
        </div>
      </div>
    )
  }

  /* ========================================================================
     VIEW 2: ACTIVE EXAM SESSION
     ======================================================================== */
  const currentQuestion = session.questions[currentIndex]
  const totalQ = session.questions.length
  const gradedCount = Object.keys(results).length
  const answeredOrDraftedCount = new Set([...Object.keys(results), ...draftedIds]).size
  const currentIsFlagged = flaggedIds.has(currentQuestion.id)

  // Chained Parent Context lookup (CRITICAL feature for Nov 2026 Q1b/Q2/Q3 & 2011 Q2/Q3)
  const parentIndex = currentQuestion.dependsOnId
    ? session.questions.findIndex((q) => q.id === currentQuestion.dependsOnId)
    : -1
  const parentQuestion = parentIndex >= 0 ? session.questions[parentIndex] : undefined
  const showPinnedContext = Boolean(currentQuestion.dependsOnId || currentQuestion.parentContext)

  const parentSavedCodeRaw = currentQuestion.dependsOnId
    ? savedMipsCode[currentQuestion.dependsOnId]
    : undefined
  const parentStarterTrimmed = (parentQuestion?.mipsSpec?.starterCode ?? '').trim()
  const hasParentStudentCode = Boolean(
    parentQuestion?.type === 'mips' &&
      parentSavedCodeRaw &&
      parentSavedCodeRaw.trim().length > 0 &&
      (parentSavedCodeRaw.trim() !== parentStarterTrimmed ||
        Boolean(results[parentQuestion.id])),
  )
  const parentSavedResult = currentQuestion.dependsOnId
    ? results[currentQuestion.dependsOnId]
    : undefined

  const parentShortLabel =
    parentQuestion?.id === 'mid2026-q1a'
      ? 'Q1a'
      : `Q${parentIndex + 1}`

  const timerTone: BadgeTone =
    remainingSec === null
      ? 'blue'
      : remainingSec <= 60
        ? 'rose'
        : remainingSec <= 300
          ? 'amber'
          : 'blue'

  return (
    <div className="stack">
      {/* Compact 1-Row Mobile Sticky Strip (visible <= 720px only — never covers question!) */}
      <div className="sim-mobile-bar" role="region" aria-label="Compact exam controls">
        <Badge tone={timerTone}>
          <Clock size={13} aria-hidden />
          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
            {remainingSec !== null ? formatClock(remainingSec) : formatClock(elapsedSec)}
          </span>
        </Badge>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 700, color: 'var(--ink-2)' }}>
          Q {currentIndex + 1}/{totalQ}
        </span>
        <button
          type="button"
          className="btn btn-primary btn-sm"
          style={{ padding: '6px 11px', fontSize: 12.5 }}
          onClick={() => {
            if (gradedCount < totalQ) {
              setConfirmSubmitOpen(true)
              setConfirmExitOpen(false)
              window.scrollTo({ top: 0, behavior: 'smooth' })
            } else {
              finalizeSession(false)
            }
          }}
        >
          <Send size={13} aria-hidden /> Submit
        </button>
      </div>

      {/* Exam Control Bar (Sticky & Opaque on Desktop; Static on Mobile so Question Never Gets Covered!) */}
      <div
        className="card card-pad-sm stack-sm sim-sticky-bar"
        style={{
          borderColor: remainingSec !== null && remainingSec <= 60 ? 'var(--rose)' : 'var(--border-strong)',
        }}
      >
        <div className="row between wrap" style={{ gap: 10 }}>
          <div className="row wrap" style={{ gap: 8, minWidth: 0 }}>
            <Badge tone="violet">{MODE_LABEL[session.mode]}</Badge>
            <strong style={{ fontSize: 15.5, color: 'var(--ink)' }}>
              <BiDiText text={session.title} />
            </strong>
          </div>

          <div className="row wrap" style={{ gap: 8 }}>
            <Badge tone={timerTone}>
              <Clock size={14} aria-hidden />
              <span>{remainingSec !== null ? 'Time Remaining' : 'Elapsed'}</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                {remainingSec !== null ? formatClock(remainingSec) : formatClock(elapsedSec)}
              </span>
            </Badge>

            <Badge>
              Question {currentIndex + 1} of {totalQ}
            </Badge>

            <Badge tone="emerald">
              Answered {answeredOrDraftedCount}/{totalQ}
            </Badge>

            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => {
                if (gradedCount < totalQ) {
                  setConfirmSubmitOpen(true)
                  setConfirmExitOpen(false)
                } else {
                  finalizeSession(false)
                }
              }}
            >
              <Send size={14} aria-hidden /> Finish &amp; Submit
            </button>

            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => {
                setConfirmExitOpen((v) => !v)
                setConfirmSubmitOpen(false)
              }}
            >
              Exit
            </button>
          </div>
        </div>

        {/* Inline Submit Confirmation */}
        {confirmSubmitOpen && (
          <div
            className="callout tip row between wrap"
            style={{ padding: '10px 14px', gap: 10 }}
          >
            <div className="row" style={{ gap: 8 }}>
              <AlertCircle size={17} color="var(--amber)" aria-hidden />
              <span style={{ fontSize: 'var(--text-sm)' }}>
                You have checked <strong>{gradedCount}</strong> of <strong>{totalQ}</strong>{' '}
                questions (any drafted answer will be auto-graded on submit). Submit exam now?
              </span>
            </div>
            <div className="row" style={{ gap: 8 }}>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => finalizeSession(false)}
              >
                Yes, Submit Exam
              </button>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => setConfirmSubmitOpen(false)}
              >
                Keep Working
              </button>
            </div>
          </div>
        )}

        {/* Inline Exit Confirmation */}
        {confirmExitOpen && (
          <div
            className="callout trap row between wrap"
            style={{ padding: '10px 14px', gap: 10 }}
          >
            <span style={{ fontSize: 'var(--text-sm)' }}>
              Exit this active session without saving your score?
            </span>
            <div className="row" style={{ gap: 8 }}>
              <button
                type="button"
                className="btn btn-rose btn-sm"
                onClick={exitToLauncher}
              >
                Confirm Exit
              </button>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => setConfirmExitOpen(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Question Navigator Pills */}
        <div className="row wrap" style={{ gap: 6, paddingTop: 6, borderTop: '1px solid var(--border)' }}>
          {session.questions.map((q, idx) => {
            const isCurr = idx === currentIndex
            const graded = results[q.id]
            const isDrafted = draftedIds.has(q.id)
            const isFlagged = flaggedIds.has(q.id)

            let bg = 'var(--surface-2)'
            let borderColor = 'var(--border)'
            let color = 'var(--ink-2)'

            if (isCurr) {
              bg = 'var(--accent)'
              borderColor = 'var(--accent)'
              color = 'var(--btn-primary-ink)'
            } else if (graded) {
              bg = graded.ok
                ? 'var(--emerald-soft)'
                : graded.scoreRatio > 0
                  ? 'var(--amber-soft)'
                  : 'var(--rose-soft)'
              borderColor = graded.ok
                ? 'var(--emerald)'
                : graded.scoreRatio > 0
                  ? 'var(--amber)'
                  : 'var(--rose)'
              color = graded.ok
                ? 'var(--emerald)'
                : graded.scoreRatio > 0
                  ? 'var(--amber)'
                  : 'var(--rose)'
            } else if (isDrafted) {
              bg = 'var(--accent-soft)'
              borderColor = 'var(--accent-border)'
              color = 'var(--accent)'
            }

            return (
              <button
                key={q.id}
                type="button"
                aria-current={isCurr ? 'step' : undefined}
                aria-label={`Question ${idx + 1}${isFlagged ? ' (Flagged for Review)' : ''}`}
                onClick={() => setCurrentIndex(idx)}
                style={{
                  position: 'relative',
                  minWidth: 38,
                  height: 36,
                  paddingInline: 9,
                  borderRadius: 9,
                  border: `1.5px solid ${borderColor}`,
                  background: bg,
                  color,
                  fontFamily: 'var(--font-mono)',
                  fontSize: 13.5,
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 3,
                  transition: 'all 0.14s ease',
                }}
              >
                <span>{idx + 1}</span>
                {isFlagged && (
                  <Flag
                    size={11}
                    aria-hidden
                    color={isCurr ? '#fde68a' : 'var(--amber)'}
                    fill={isCurr ? '#fde68a' : 'var(--amber)'}
                  />
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Active Question Sub-header with Flag Toggle (Topic hidden while solving so exam tricks aren't spoiled!) */}
      <div className="row between wrap" style={{ gap: 10 }}>
        <div className="row wrap" style={{ gap: 8 }}>
          <Badge tone="blue">
            Question {currentIndex + 1} of {totalQ}
          </Badge>
          {currentQuestion.marks !== undefined && (
            <Badge tone="amber">
              {currentQuestion.marks} {currentQuestion.marks === 1 ? 'mark' : 'marks'}
            </Badge>
          )}
          {currentQuestion.source && <Badge>{currentQuestion.source}</Badge>}
        </div>

        <button
          type="button"
          className={`btn btn-sm ${currentIsFlagged ? '' : 'btn-ghost'}`}
          style={
            currentIsFlagged
              ? {
                  background: 'var(--amber-soft)',
                  borderColor: 'var(--amber-border)',
                  color: 'var(--amber)',
                }
              : undefined
          }
          onClick={() => toggleFlag(currentQuestion.id)}
          aria-pressed={currentIsFlagged}
        >
          <Flag
            size={15}
            aria-hidden
            fill={currentIsFlagged ? 'currentColor' : 'none'}
          />
          {currentIsFlagged ? 'Flagged' : 'Flag for Review'}
        </button>
      </div>

      {/* CRITICAL FEATURE: Collapsible Pinned Chained Context Panel */}
      {showPinnedContext && (
        <section className="pinned-context stack-sm" style={{ marginBottom: 0 }}>
          <div className="row between wrap" style={{ gap: 10 }}>
            <div className="row wrap" style={{ gap: 8 }}>
              <span className="eyebrow" style={{ color: 'var(--violet)' }}>
                <Link2 size={16} aria-hidden /> Chained Context — Reference from Parent Question
              </span>
              {parentQuestion && (
                <Badge tone="violet">
                  Linked to {parentShortLabel}
                  {parentQuestion.source ? ` (${parentQuestion.source})` : ''}
                </Badge>
              )}
            </div>

            <div className="row" style={{ gap: 8 }}>
              {parentIndex >= 0 && (
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => setCurrentIndex(parentIndex)}
                >
                  Jump to {parentShortLabel}
                </button>
              )}
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setContextExpanded((v) => !v)}
                aria-expanded={contextExpanded}
              >
                {contextExpanded ? (
                  <>
                    <ChevronUp size={15} aria-hidden /> Collapse
                  </>
                ) : (
                  <>
                    <ChevronDown size={15} aria-hidden /> Expand
                  </>
                )}
              </button>
            </div>
          </div>

          {contextExpanded && (
            <div className="stack-sm" style={{ marginTop: 4 }}>
              {currentQuestion.parentContext && (
                <div
                  className="card-pad-sm"
                  style={{
                    background: 'var(--surface)',
                    border: '1px solid var(--violet-border)',
                    borderRadius: 11,
                    fontSize: 15,
                    color: 'var(--ink)',
                  }}
                >
                  <BiDiText text={currentQuestion.parentContext} block />
                </div>
              )}

              {currentQuestion.dependsOnId && parentQuestion && (
                <div className="stack-sm" style={{ gap: 6 }}>
                  <strong style={{ fontSize: 'var(--text-sm)', color: 'var(--violet)' }}>
                    Your Saved {parentShortLabel} Answer:
                  </strong>

                  {hasParentStudentCode && parentSavedCodeRaw ? (
                    <CodeBlock
                      code={parentSavedCodeRaw}
                      language="mips"
                      title={`Your Saved ${parentShortLabel} Code${parentQuestion.source ? ` · ${parentQuestion.source}` : ''}`}
                      compact
                    />
                  ) : parentSavedResult ? (
                    <div
                      className="card-pad-sm"
                      style={{
                        background: 'var(--surface)',
                        border: '1px solid var(--border)',
                        borderRadius: 10,
                        fontSize: 14.5,
                      }}
                    >
                      <BiDiText text={parentSavedResult.givenDisplay} block />
                    </div>
                  ) : (
                    <div
                      className="muted"
                      style={{
                        fontSize: 'var(--text-sm)',
                        background: 'var(--surface)',
                        border: '1px dashed var(--violet-border)',
                        borderRadius: 10,
                        padding: '10px 14px',
                      }}
                    >
                      You haven&apos;t answered {parentShortLabel} yet — once you write your MIPS
                      code there, it will appear here automatically as a live reference while you
                      solve this part!
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* Mounted QuestionGrader Panels (hidden inactive panels preserve all inputs cleanly!) */}
      <div>
        {session.questions.map((q, idx) => (
          <div
            key={`${session.runId}-${q.id}`}
            ref={(el) => {
              wrapperRefs.current[q.id] = el
            }}
            style={{ display: idx === currentIndex ? 'block' : 'none' }}
            onChangeCapture={(e) => handleWrapperChangeCapture(q, e)}
            onClickCapture={(e) => handleWrapperClickCapture(q, e)}
          >
            <QuestionGrader
              question={graderQuestions[idx]}
              index={idx}
              showMeta={true}
              submitLabel={
                q.type === 'rubric' ? 'Save Self-Assessment' : 'Check & Save Answer'
              }
              onGraded={(res) => handleQuestionGraded(q, res)}
            />
          </div>
        ))}
      </div>

      {/* Prev / Next Navigation Footer (LTR Arrows!) */}
      <div className="card card-pad-sm row between wrap" style={{ gap: 12 }}>
        <button
          type="button"
          className="btn"
          disabled={currentIndex <= 0}
          onClick={() => {
            setCurrentIndex((i) => Math.max(0, i - 1))
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        >
          <ArrowLeft size={16} aria-hidden /> Previous
        </button>

        <span className="muted" style={{ fontSize: 'var(--text-sm)' }}>
          Checked {gradedCount} of {totalQ} questions
        </span>

        {currentIndex < totalQ - 1 ? (
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              setCurrentIndex((i) => Math.min(totalQ - 1, i + 1))
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
          >
            <span>Next</span>
            <ArrowRight size={16} aria-hidden />
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-emerald"
            onClick={() => {
              if (gradedCount < totalQ) {
                setConfirmSubmitOpen(true)
              } else {
                finalizeSession(false)
              }
            }}
          >
            <Send size={16} aria-hidden /> Finish &amp; Submit
          </button>
        )}
      </div>
    </div>
  )
}
