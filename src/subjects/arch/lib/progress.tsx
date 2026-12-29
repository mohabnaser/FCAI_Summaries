import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { TopicId } from '../types'

export type Theme = 'night' | 'jade' | 'bloom' | 'sunset' | 'paper'

export const THEME_ORDER: Theme[] = ['night', 'jade', 'bloom', 'sunset', 'paper']

export const THEME_LABELS: Record<Theme, { labelAr: string; labelEn: string; swatch: string }> = {
  night: { labelAr: 'Night', labelEn: 'Night', swatch: '#35d8ee' },
  jade: { labelAr: 'Jade', labelEn: 'Jade', swatch: '#34d399' },
  bloom: { labelAr: 'Bloom', labelEn: 'Bloom', swatch: '#ff6bc1' },
  sunset: { labelAr: 'Sunset', labelEn: 'Sunset', swatch: '#ff9e5e' },
  paper: { labelAr: 'Paper', labelEn: 'Paper', swatch: '#1d4ed8' },
}

function normalizeTheme(raw: unknown): Theme {
  if (raw === 'night' || raw === 'jade' || raw === 'bloom' || raw === 'sunset' || raw === 'paper') {
    return raw
  }
  if (raw === 'dark') return 'night'
  if (raw === 'light') return 'paper'
  return 'night'
}

export interface QuizResultEntry {
  score: number
  total: number
  answered: Record<string, boolean>
  updatedAt: string
}

export interface QuizAnswerMeta {
  questionId: string
  topic: TopicId
  prompt: string
  given: string
  correct: string
  explanation: string
  source?: string
  ok: boolean
}

export interface ExamQuestionDetail {
  questionId: string
  topic: TopicId
  prompt: string
  given: string
  correct: string
  explanation?: string
  source?: string
  marks: number
  earned: number
  ok?: boolean
}

export interface ExamAttempt {
  id: string
  examId?: string
  title: string
  mode: 'practice' | 'exam' | 'past' | 'custom'
  score: number
  total: number
  durationSec: number
  createdAt: string
  details: ExamQuestionDetail[]
}

export interface MistakeRecord {
  questionId: string
  topic: TopicId
  prompt: string
  given: string
  correct: string
  explanation: string
  source?: string
  attempts: number
  lastWrongAt: string
  resolved: boolean
}

export interface ProgressState {
  version: 2
  completedLessons: string[]
  bookmarks: string[]
  lastLessonId: string | null
  quizResults: Record<string, QuizResultEntry>
  drillDone: string[]
  examAttempts: ExamAttempt[]
  mistakes: MistakeRecord[]
  theme: Theme
}

export type NewMistakeInput = Omit<MistakeRecord, 'attempts' | 'lastWrongAt' | 'resolved'>

const STORAGE_KEY = 'arch-cs331-progress-v2'

const DEFAULT_STATE: ProgressState = {
  version: 2,
  completedLessons: [],
  bookmarks: [],
  lastLessonId: null,
  quizResults: {},
  drillDone: [],
  examAttempts: [],
  mistakes: [],
  theme: 'night',
}

function dedupeStrings(arr: unknown): string[] {
  if (!Array.isArray(arr)) return []
  const seen = new Set<string>()
  const out: string[] = []
  for (const item of arr) {
    if (typeof item === 'string' && !seen.has(item)) {
      seen.add(item)
      out.push(item)
    }
  }
  return out
}

function dedupeMistakes(arr: unknown): MistakeRecord[] {
  if (!Array.isArray(arr)) return []
  const map = new Map<string, MistakeRecord>()
  for (const raw of arr) {
    if (!raw || typeof raw !== 'object') continue
    const rec = raw as Partial<MistakeRecord>
    if (typeof rec.questionId !== 'string' || !rec.questionId) continue
    const existing = map.get(rec.questionId)
    const normalized: MistakeRecord = {
      questionId: rec.questionId,
      topic: (rec.topic ?? 'ch1-foundations') as TopicId,
      prompt: typeof rec.prompt === 'string' ? rec.prompt : '',
      given: typeof rec.given === 'string' ? rec.given : '',
      correct: typeof rec.correct === 'string' ? rec.correct : '',
      explanation: typeof rec.explanation === 'string' ? rec.explanation : '',
      source: typeof rec.source === 'string' ? rec.source : undefined,
      attempts: typeof rec.attempts === 'number' && rec.attempts > 0 ? rec.attempts : 1,
      lastWrongAt:
        typeof rec.lastWrongAt === 'string' ? rec.lastWrongAt : new Date().toISOString(),
      resolved: Boolean(rec.resolved),
    }
    if (!existing) {
      map.set(rec.questionId, normalized)
    } else {
      map.set(rec.questionId, {
        ...existing,
        ...normalized,
        attempts: existing.attempts + normalized.attempts,
        resolved: existing.resolved && normalized.resolved,
      })
    }
  }
  return [...map.values()]
}

function sanitizeState(raw: unknown): ProgressState {
  if (!raw || typeof raw !== 'object') return DEFAULT_STATE
  const p = raw as Partial<ProgressState>
  const theme: Theme = normalizeTheme(p.theme)

  const quizResults: Record<string, QuizResultEntry> = {}
  if (p.quizResults && typeof p.quizResults === 'object' && !Array.isArray(p.quizResults)) {
    for (const [lessonId, entry] of Object.entries(p.quizResults)) {
      if (!entry || typeof entry !== 'object') continue
      const e = entry as Partial<QuizResultEntry>
      const answered: Record<string, boolean> = {}
      if (e.answered && typeof e.answered === 'object') {
        for (const [k, v] of Object.entries(e.answered)) {
          answered[k] = Boolean(v)
        }
      }
      quizResults[lessonId] = {
        score: typeof e.score === 'number' ? e.score : 0,
        total: typeof e.total === 'number' ? e.total : 0,
        answered,
        updatedAt: typeof e.updatedAt === 'string' ? e.updatedAt : new Date().toISOString(),
      }
    }
  }

  return {
    version: 2,
    completedLessons: dedupeStrings(p.completedLessons),
    bookmarks: dedupeStrings(p.bookmarks),
    lastLessonId: typeof p.lastLessonId === 'string' ? p.lastLessonId : null,
    quizResults,
    drillDone: dedupeStrings(p.drillDone),
    examAttempts: Array.isArray(p.examAttempts) ? p.examAttempts : [],
    mistakes: dedupeMistakes(p.mistakes),
    theme,
  }
}

function loadState(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_STATE
    return sanitizeState(JSON.parse(raw))
  } catch {
    return DEFAULT_STATE
  }
}

function upsertMistakeList(
  mistakes: MistakeRecord[],
  item: NewMistakeInput,
  nowIso: string,
): MistakeRecord[] {
  const idx = mistakes.findIndex((m) => m.questionId === item.questionId)
  if (idx >= 0) {
    const updated = [...mistakes]
    const prev = updated[idx]
    updated[idx] = {
      ...prev,
      ...item,
      attempts: prev.attempts + 1,
      lastWrongAt: nowIso,
      resolved: false,
    }
    return updated
  }
  return [
    {
      ...item,
      attempts: 1,
      lastWrongAt: nowIso,
      resolved: false,
    },
    ...mistakes,
  ]
}

function resolveMistakeInList(mistakes: MistakeRecord[], questionId: string): MistakeRecord[] {
  let changed = false
  const next = mistakes.map((m) => {
    if (m.questionId === questionId && !m.resolved) {
      changed = true
      return { ...m, resolved: true }
    }
    return m
  })
  return changed ? next : mistakes
}

export interface RecordQuizPayload {
  score: number
  total: number
  answered: Record<string, boolean>
  items?: QuizAnswerMeta[]
}

export interface ProgressContextValue {
  state: ProgressState
  activeMistakesCount: number
  isLessonComplete: (lessonId: string) => boolean
  isBookmarked: (id: string) => boolean
  markLessonComplete: (lessonId: string, completed?: boolean) => void
  toggleBookmark: (id: string) => void
  setLastLesson: (lessonId: string) => void
  recordQuiz: (lessonId: string, payload: RecordQuizPayload) => void
  recordDrill: (drillId: string) => void
  recordExam: (attempt: Omit<ExamAttempt, 'id' | 'createdAt'>) => void
  resolveMistake: (questionId: string) => void
  removeMistake: (questionId: string) => void
  addMistake: (item: NewMistakeInput) => void
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
  exportJson: () => string
  importJson: (raw: string) => { ok: boolean; error?: string }
  resetAll: () => void
}

const ProgressContext = createContext<ProgressContextValue | null>(null)

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ProgressState>(() => loadState())

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      /* ignore storage errors in restricted/private environments */
    }
  }, [state])

  useEffect(() => {
    document.documentElement.dataset.theme = state.theme
    document.documentElement.style.colorScheme = state.theme === 'paper' ? 'light' : 'dark'
  }, [state.theme])

  const markLessonComplete = useCallback((lessonId: string, completed = true) => {
    setState((s) => {
      const exists = s.completedLessons.includes(lessonId)
      if (completed) {
        return {
          ...s,
          completedLessons: exists ? s.completedLessons : [...s.completedLessons, lessonId],
          lastLessonId: lessonId,
        }
      }
      return {
        ...s,
        completedLessons: s.completedLessons.filter((id) => id !== lessonId),
      }
    })
  }, [])

  const toggleBookmark = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      bookmarks: s.bookmarks.includes(id)
        ? s.bookmarks.filter((b) => b !== id)
        : [...s.bookmarks, id],
    }))
  }, [])

  const setLastLesson = useCallback((lessonId: string) => {
    setState((s) => (s.lastLessonId === lessonId ? s : { ...s, lastLessonId: lessonId }))
  }, [])

  const recordQuiz = useCallback((lessonId: string, payload: RecordQuizPayload) => {
    const nowIso = new Date().toISOString()
    const passed = payload.total > 0 && payload.score / payload.total >= 0.7

    setState((s) => {
      let mistakes = s.mistakes

      // Auto-resolve any question answered correctly in answered map
      for (const [qId, ok] of Object.entries(payload.answered)) {
        if (ok) {
          mistakes = resolveMistakeInList(mistakes, qId)
        }
      }

      // Deduplicate & upsert wrong items (and also auto-resolve correct items)
      for (const item of payload.items ?? []) {
        if (item.ok) {
          mistakes = resolveMistakeInList(mistakes, item.questionId)
        } else {
          mistakes = upsertMistakeList(
            mistakes,
            {
              questionId: item.questionId,
              topic: item.topic,
              prompt: item.prompt,
              given: item.given,
              correct: item.correct,
              explanation: item.explanation,
              source: item.source,
            },
            nowIso,
          )
        }
      }

      const completedLessons =
        passed && !s.completedLessons.includes(lessonId)
          ? [...s.completedLessons, lessonId]
          : s.completedLessons

      return {
        ...s,
        completedLessons,
        lastLessonId: lessonId,
        quizResults: {
          ...s.quizResults,
          [lessonId]: {
            score: payload.score,
            total: payload.total,
            answered: { ...payload.answered },
            updatedAt: nowIso,
          },
        },
        mistakes,
      }
    })
  }, [])

  const recordDrill = useCallback((drillId: string) => {
    setState((s) =>
      s.drillDone.includes(drillId) ? s : { ...s, drillDone: [...s.drillDone, drillId] },
    )
  }, [])

  const recordExam = useCallback((attempt: Omit<ExamAttempt, 'id' | 'createdAt'>) => {
    const nowIso = new Date().toISOString()
    const newAttempt: ExamAttempt = {
      ...attempt,
      id: `exam-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      createdAt: nowIso,
    }

    setState((s) => {
      let mistakes = s.mistakes
      for (const d of attempt.details ?? []) {
        const isCorrect =
          typeof d.ok === 'boolean' ? d.ok : d.marks > 0 ? d.earned >= d.marks : false
        if (isCorrect) {
          mistakes = resolveMistakeInList(mistakes, d.questionId)
        } else {
          mistakes = upsertMistakeList(
            mistakes,
            {
              questionId: d.questionId,
              topic: d.topic,
              prompt: d.prompt,
              given: d.given,
              correct: d.correct,
              explanation: d.explanation ?? '',
              source: d.source,
            },
            nowIso,
          )
        }
      }

      return {
        ...s,
        examAttempts: [newAttempt, ...s.examAttempts],
        mistakes,
      }
    })
  }, [])

  const resolveMistake = useCallback((questionId: string) => {
    setState((s) => ({
      ...s,
      mistakes: resolveMistakeInList(s.mistakes, questionId),
    }))
  }, [])

  const removeMistake = useCallback((questionId: string) => {
    setState((s) => ({
      ...s,
      mistakes: s.mistakes.filter((m) => m.questionId !== questionId),
    }))
  }, [])

  const addMistake = useCallback((item: NewMistakeInput) => {
    const nowIso = new Date().toISOString()
    setState((s) => ({
      ...s,
      mistakes: upsertMistakeList(s.mistakes, item, nowIso),
    }))
  }, [])

  const setTheme = useCallback((theme: Theme) => {
    setState((s) => (s.theme === theme ? s : { ...s, theme }))
  }, [])

  const toggleTheme = useCallback(() => {
    setState((s) => {
      const idx = THEME_ORDER.indexOf(s.theme)
      const next = THEME_ORDER[(idx + 1) % THEME_ORDER.length]
      return { ...s, theme: next }
    })
  }, [])

  const exportJson = useCallback(() => JSON.stringify(state, null, 2), [state])

  const importJson = useCallback((raw: string): { ok: boolean; error?: string } => {
    try {
      const parsed: unknown = JSON.parse(raw)
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return { ok: false, error: 'The file does not contain valid JSON progress data.' }
      }
      const next = sanitizeState(parsed)
      setState(next)
      return { ok: true }
    } catch {
      return { ok: false, error: 'Could not read JSON file — make sure it is a valid backup file.' }
    }
  }, [])

  const resetAll = useCallback(() => {
    setState((s) => ({ ...DEFAULT_STATE, theme: s.theme }))
  }, [])

  const activeMistakesCount = useMemo(
    () => state.mistakes.filter((m) => !m.resolved).length,
    [state.mistakes],
  )

  const value = useMemo<ProgressContextValue>(
    () => ({
      state,
      activeMistakesCount,
      isLessonComplete: (lessonId: string) => state.completedLessons.includes(lessonId),
      isBookmarked: (id: string) => state.bookmarks.includes(id),
      markLessonComplete,
      toggleBookmark,
      setLastLesson,
      recordQuiz,
      recordDrill,
      recordExam,
      resolveMistake,
      removeMistake,
      addMistake,
      setTheme,
      toggleTheme,
      exportJson,
      importJson,
      resetAll,
    }),
    [
      state,
      activeMistakesCount,
      markLessonComplete,
      toggleBookmark,
      setLastLesson,
      recordQuiz,
      recordDrill,
      recordExam,
      resolveMistake,
      removeMistake,
      addMistake,
      setTheme,
      toggleTheme,
      exportJson,
      importJson,
      resetAll,
    ],
  )

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext)
  if (!ctx) {
    throw new Error('useProgress must be used inside <ProgressProvider>')
  }
  return ctx
}

export function formatWhen(isoOrTs: string | number): string {
  const d = new Date(isoOrTs)
  if (Number.isNaN(d.getTime())) return ''
  return (
    d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) +
    ' · ' +
    d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
  )
}
