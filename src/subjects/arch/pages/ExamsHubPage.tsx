import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { archPath } from '../paths'
import {
  AlertCircle,
  BookMarked,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  FileText,
  Filter,
  GraduationCap,
  Layers,
  ListChecks,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Target,
  Timer,
} from 'lucide-react'
import {
  TOPICS,
  TOPIC_LABEL,
  TOPIC_MAP,
  type Difficulty,
  type PastExam,
  type Question,
  type QuestionType,
  type TextbookExercise,
  type TopicId,
} from '../types'
import { ALL_LESSONS } from '../data/chapters'
import { PAST_EXAMS } from '../data/exams'
import { TEXTBOOK_EXERCISES } from '../data/exams/textbookExercises'
import {
  getAllPracticeQuestions,
  textbookExerciseToQuestion,
} from '../data/examPool'
import { type UnifiedGradeResult } from '../lib/grade'
import { useProgress } from '../lib/progress'
import { BiDiText } from '../components/BiDiText'
import { CodeBlock } from '../components/CodeBlock'
import { QuestionGrader } from '../components/Quiz'
import { Badge, EmptyState, SectionHeading, type BadgeTone } from '../components/UI'
import { WorkedSolution } from '../components/WorkedSolution'

type HubTab = 'papers' | 'textbook' | 'bank'
type ChapterFilter = 'all' | 1 | 2 | 4 | 5

const TYPE_META: Record<QuestionType, { label: string; tone: BadgeTone }> = {
  mcq: { label: 'MCQ', tone: 'blue' },
  truefalse: { label: 'True / False', tone: 'blue' },
  numeric: { label: 'Numeric', tone: 'amber' },
  machinecode: { label: 'Machine Code', tone: 'violet' },
  mips: { label: 'MIPS Assembly', tone: 'emerald' },
  rubric: { label: 'Rubric', tone: 'rose' },
}

const DIFF_META: Record<Difficulty, { label: string; tone: BadgeTone }> = {
  easy: { label: 'Basic', tone: 'emerald' },
  medium: { label: 'Medium', tone: 'blue' },
  hard: { label: 'Advanced', tone: 'amber' },
  exam: { label: 'Exam Level', tone: 'violet' },
}

const BANK_PAGE_SIZE = 8

function parseTab(raw: string | null): HubTab {
  if (raw === 'textbook' || raw === 'bank') return raw
  return 'papers'
}

function getExamDisplayTitle(exam: PastExam): string {
  if (exam.id === 'midterm-2026') {
    return `${exam.courseCode} Midterm Exam — November 14, 2026`
  }
  return `Final ${exam.year} — ${exam.courseCode} Computer Architecture`
}

function getExamStats(exam: PastExam) {
  let inScope = 0
  let partial = 0
  let outScope = 0
  let inScopeMarks = 0
  const topicSet = new Set<TopicId>()

  for (const q of exam.questions) {
    if (q.scope === 'in') {
      inScope += 1
      inScopeMarks += q.marks
      topicSet.add(q.topic)
    } else if (q.scope === 'partial') {
      partial += 1
      inScopeMarks += q.marks
      topicSet.add(q.topic)
    } else {
      outScope += 1
    }
  }

  return {
    inScope,
    partial,
    outScope,
    inScopeMarks,
    topics: [...topicSet],
  }
}

/* ==========================================================================
   Expandable Textbook Exercise Card (Interactive Grader + Step-by-Step)
   ========================================================================== */

function TextbookExerciseCard({
  exercise,
  expanded,
  onToggle,
  onGraded,
}: {
  exercise: TextbookExercise
  expanded: boolean
  onToggle: () => void
  onGraded: (q: Question, res: UnifiedGradeResult) => void
}) {
  const [innerMode, setInnerMode] = useState<'solve' | 'solution'>('solve')
  const asQuestion = useMemo(() => textbookExerciseToQuestion(exercise), [exercise])
  const typeInfo = TYPE_META[exercise.questionType]
  const diffInfo = DIFF_META[exercise.difficulty]

  return (
    <article className="worked-card">
      <div className="worked-head">
        <div className="row between wrap" style={{ gap: 12 }}>
          <div className="stack-sm" style={{ gap: 8, flex: 1, minWidth: 240 }}>
            <div className="row wrap" style={{ gap: 8 }}>
              <Badge tone="blue">
                <span dir="ltr">{exercise.ref}</span>
              </Badge>
              <Badge>
                <span dir="ltr">{exercise.section}</span>
              </Badge>
              <Badge
                tone={
                  exercise.chapter === 1
                    ? 'blue'
                    : exercise.chapter === 2
                      ? 'emerald'
                      : exercise.chapter === 4
                        ? 'violet'
                        : 'amber'
                }
              >
                Chapter {exercise.chapter}
              </Badge>
              <Badge tone={diffInfo.tone}>{diffInfo.label}</Badge>
              <Badge tone={typeInfo.tone}>{typeInfo.label}</Badge>
            </div>

            <h3 style={{ fontSize: 'var(--text-lg)' }}>
              <BiDiText text={exercise.title} block />
            </h3>

            <div className="muted" style={{ fontSize: 'var(--text-sm)' }}>
              Topic: <strong style={{ color: 'var(--ink-2)' }}>{TOPIC_LABEL[exercise.topic]}</strong>
            </div>
          </div>

          <button
            type="button"
            className={`btn btn-sm ${expanded ? '' : 'btn-primary'}`}
            onClick={onToggle}
            aria-expanded={expanded}
          >
            {expanded ? (
              <>
                <ChevronUp size={16} aria-hidden /> Close Exercise
              </>
            ) : (
              <>
                <ChevronDown size={16} aria-hidden /> Open to Solve &amp; Study
              </>
            )}
          </button>
        </div>

        <div
          className="callout tip"
          style={{ marginTop: 14, padding: '11px 15px' }}
        >
          <div className="callout-title" style={{ fontSize: 'var(--text-sm)', marginBottom: 4 }}>
            <Sparkles size={15} aria-hidden /> Why This Exercise Matters
          </div>
          <div style={{ fontSize: 15, color: 'var(--ink)' }}>
            <BiDiText text={exercise.whyImportant} block />
          </div>
        </div>
      </div>

      {expanded && (
        <div className="worked-body">
          <div className="row between wrap" style={{ gap: 10 }}>
            <div className="tab-bar" role="tablist" aria-label={`Display mode for ${exercise.ref}`}>
              <button
                type="button"
                role="tab"
                aria-selected={innerMode === 'solve'}
                className={`tab-btn ${innerMode === 'solve' ? 'active' : ''}`}
                onClick={() => setInnerMode('solve')}
              >
                <Play size={15} aria-hidden /> Interactive Grader
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={innerMode === 'solution'}
                className={`tab-btn ${innerMode === 'solution' ? 'active' : ''}`}
                onClick={() => setInnerMode('solution')}
              >
                <BookOpen size={15} aria-hidden /> Step-by-Step Solution
              </button>
            </div>
          </div>

          {innerMode === 'solve' ? (
            <QuestionGrader
              question={asQuestion}
              showMeta={false}
              onGraded={(res) => onGraded(asQuestion, res)}
            />
          ) : (
            <div className="stack-sm" style={{ gap: 16 }}>
              <div
                className="card-pad-sm"
                style={{
                  background: 'var(--surface-2)',
                  border: '1px solid var(--border)',
                  borderRadius: 12,
                  fontSize: 16,
                  color: 'var(--ink)',
                }}
              >
                <BiDiText text={exercise.prompt} block />
              </div>

              {exercise.code && (
                <CodeBlock
                  code={exercise.code}
                  language={exercise.language ?? 'mips'}
                  title={`Exercise Code (${exercise.ref})`}
                  compact
                />
              )}

              {exercise.modelCode && (
                <CodeBlock
                  code={exercise.modelCode}
                  language={exercise.modelLanguage ?? 'mips'}
                  title="Model Solution Code"
                  tryInLab={exercise.modelLanguage === 'mips'}
                />
              )}

              <WorkedSolution
                steps={exercise.steps}
                final={exercise.modelAnswer}
                trap={exercise.trap}
                defaultExpanded
                title={`Step-by-Step Solution — ${exercise.ref}`}
              />
            </div>
          )}
        </div>
      )}
    </article>
  )
}

/* ==========================================================================
   Main Exams Hub Page
   ========================================================================== */

export default function ExamsHubPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()
  const { state, addMistake, resolveMistake } = useProgress()

  const activeTab = parseTab(searchParams.get('tab'))

  useEffect(() => {
    const titleMap: Record<HubTab, string> = {
      papers: 'Past Exams · CS331 Computer Architecture',
      textbook: 'Textbook Exercises (P&H 5e) · CS331',
      bank: 'Practice Question Bank · CS331',
    }
    document.title = titleMap[activeTab]
  }, [activeTab])

  const allBankQuestions = useMemo(() => getAllPracticeQuestions(), [])
  const midterm2026 = useMemo(
    () => PAST_EXAMS.find((e) => e.id === 'midterm-2026') ?? PAST_EXAMS[0],
    [],
  )
  const pastFinals = useMemo(
    () => PAST_EXAMS.filter((e) => e.id !== midterm2026.id),
    [midterm2026.id],
  )

  const activeMistakeIds = useMemo(
    () => new Set(state.mistakes.filter((m) => !m.resolved).map((m) => m.questionId)),
    [state.mistakes],
  )

  // Textbook tab filter state
  const [tbChapter, setTbChapter] = useState<ChapterFilter>('all')
  const [tbTopic, setTbTopic] = useState<'all' | TopicId>('all')
  const [tbQuery, setTbQuery] = useState('')
  const [expandedExIds, setExpandedExIds] = useState<Set<string>>(
    () => new Set([TEXTBOOK_EXERCISES[0]?.id ?? '']),
  )

  // Question Bank tab filter state
  const [bankChapter, setBankChapter] = useState<ChapterFilter>('all')
  const [bankTopic, setBankTopic] = useState<'all' | TopicId>('all')
  const [bankType, setBankType] = useState<'all' | QuestionType>('all')
  const [bankDiff, setBankDiff] = useState<'all' | Difficulty>('all')
  const [bankQuery, setBankQuery] = useState('')
  const [bankPage, setBankPage] = useState(1)
  const [expandedBankIds, setExpandedBankIds] = useState<Set<string>>(() => new Set())

  function switchTab(tab: HubTab) {
    setSearchParams({ tab })
  }

  function handlePracticeGraded(q: Question, res: UnifiedGradeResult) {
    if (res.ok) {
      resolveMistake(q.id)
    } else {
      addMistake({
        questionId: q.id,
        topic: q.topic,
        prompt: q.prompt,
        given: res.givenDisplay,
        correct: res.correctDisplay,
        explanation: q.explanation,
        source: q.source,
      })
    }
  }

  /* ---- Textbook Filtering ---- */
  const tbTopicsAvailable = useMemo(
    () => TOPICS.filter((t) => tbChapter === 'all' || t.chapter === tbChapter),
    [tbChapter],
  )

  const filteredExercises = useMemo(() => {
    const qNorm = tbQuery.trim().toLowerCase()
    return TEXTBOOK_EXERCISES.filter((ex) => {
      if (tbChapter !== 'all' && ex.chapter !== tbChapter) return false
      if (tbTopic !== 'all' && ex.topic !== tbTopic) return false
      if (qNorm) {
        const hay = [
          ex.ref,
          ex.section,
          ex.title,
          ex.whyImportant,
          ex.prompt,
          TOPIC_LABEL[ex.topic],
          TOPIC_MAP[ex.topic]?.labelAr ?? '',
        ]
          .join(' ')
          .toLowerCase()
        if (!hay.includes(qNorm)) return false
      }
      return true
    })
  }, [tbChapter, tbTopic, tbQuery])

  function toggleExerciseExpanded(id: string) {
    setExpandedExIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  function launchTextbookSimulator() {
    if (filteredExercises.length === 0) return
    const chapterSuffix =
      tbChapter === 'all' ? 'Ch 1, 2, 4 & 5' : `Chapter ${tbChapter}`
    navigate(archPath('/simulator'), {
      state: {
        mode: 'custom',
        questions: filteredExercises.map(textbookExerciseToQuestion),
        title: `Textbook Practice Set (${chapterSuffix} · ${filteredExercises.length} exercises)`,
      },
    })
  }

  /* ---- Bank Filtering & Pagination ---- */
  const bankTopicsAvailable = useMemo(
    () => TOPICS.filter((t) => bankChapter === 'all' || t.chapter === bankChapter),
    [bankChapter],
  )

  const filteredBank = useMemo(() => {
    const qNorm = bankQuery.trim().toLowerCase()
    return allBankQuestions.filter((q) => {
      const ch = TOPIC_MAP[q.topic]?.chapter
      if (bankChapter !== 'all' && ch !== bankChapter) return false
      if (bankTopic !== 'all' && q.topic !== bankTopic) return false
      if (bankType !== 'all' && q.type !== bankType) return false
      if (bankDiff !== 'all' && q.difficulty !== bankDiff) return false
      if (qNorm) {
        const hay = [
          q.id,
          q.prompt,
          q.source ?? '',
          q.explanation,
          TOPIC_LABEL[q.topic] ?? '',
          TOPIC_MAP[q.topic]?.labelAr ?? '',
        ]
          .join(' ')
          .toLowerCase()
        if (!hay.includes(qNorm)) return false
      }
      return true
    })
  }, [allBankQuestions, bankChapter, bankTopic, bankType, bankDiff, bankQuery])

  const totalBankPages = Math.max(1, Math.ceil(filteredBank.length / BANK_PAGE_SIZE))
  const safeBankPage = Math.min(bankPage, totalBankPages)
  const paginatedBank = useMemo(() => {
    const start = (safeBankPage - 1) * BANK_PAGE_SIZE
    return filteredBank.slice(start, start + BANK_PAGE_SIZE)
  }, [filteredBank, safeBankPage])

  function resetBankFilters() {
    setBankChapter('all')
    setBankTopic('all')
    setBankType('all')
    setBankDiff('all')
    setBankQuery('')
    setBankPage(1)
  }

  function launchBankSimulator() {
    if (filteredBank.length === 0) return
    const parts: string[] = []
    if (bankChapter !== 'all') parts.push(`Chapter ${bankChapter}`)
    if (bankTopic !== 'all') parts.push(TOPIC_LABEL[bankTopic])
    if (bankType !== 'all') parts.push(TYPE_META[bankType].label)
    const suffix = parts.length > 0 ? ` — ${parts.join(' · ')}` : ''
    navigate(archPath('/simulator'), {
      state: {
        mode: 'custom',
        questions: filteredBank,
        title: `Question Bank Session (${filteredBank.length} Qs)${suffix}`,
      },
    })
  }

  function toggleBankExpanded(id: string) {
    setExpandedBankIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const midtermStats = useMemo(() => getExamStats(midterm2026), [midterm2026])
  const inScopePapersTotal = useMemo(
    () =>
      PAST_EXAMS.reduce(
        (sum, e) => sum + e.questions.filter((q) => q.scope !== 'out').length,
        0,
      ),
    [],
  )

  return (
    <div className="stack-lg">
      {/* Page Hero */}
      <section className="hero-banner stack">
        <div className="row between wrap" style={{ gap: 16, alignItems: 'flex-start' }}>
          <div className="stack-sm" style={{ flex: 1, minWidth: 260 }}>
            <span className="badge blue" style={{ width: 'fit-content' }}>
              <GraduationCap size={15} aria-hidden /> CS331 · Exam Center &amp; Practice Bank
            </span>
            <h1>Dr. Ahmed Shawky Moussa Past Exams &amp; Textbook Bank</h1>
            <p>
              Dr. Ahmed Shawky&apos;s <strong>Open Book</strong> exams
              focus on deep architectural reasoning and chained problems (Architecture → MIPS
              Assembly → Machine Code → Amdahl &amp; CPI analysis). Browse every official paper
              fully solved with smart interactive grading across all 6 question types.
            </p>
            <div
              className="row wrap"
              style={{
                gap: 8,
                marginTop: 4,
                padding: '10px 14px',
                borderRadius: 12,
                background: 'var(--amber-soft)',
                border: '1px solid var(--amber-border)',
                color: 'var(--amber)',
                fontSize: 'var(--text-sm)',
                width: 'fit-content',
              }}
            >
              <Target size={16} aria-hidden />
              <strong>Confirmed Final Exam Scope:</strong>
              <span>
                Ch 1 (complete) · Ch 2 (excl. §2.8 Procedures &amp; §2.9 Characters) · Ch 4
                complete (§4.1–§4.9 incl. Control, Branch Prediction &amp; Exceptions) · Ch 5
                (§5.1, §5.2 &amp; §5.14; §5.3 Direct-Mapped Cache pending).
              </span>
            </div>
          </div>

          <div className="grid-3" style={{ minWidth: 'min(280px, 100%)', gap: 10 }}>
            <div className="hero-stat-pill">
              <span className="val">{PAST_EXAMS.length}</span>
              <span className="lbl">Official Papers</span>
            </div>
            <div className="hero-stat-pill">
              <span className="val">{TEXTBOOK_EXERCISES.length}</span>
              <span className="lbl">P&amp;H 5th Ed Exercises</span>
            </div>
            <div className="hero-stat-pill">
              <span className="val">{allBankQuestions.length}</span>
              <span className="lbl">Practice Questions</span>
            </div>
          </div>
        </div>
      </section>

      {/* Top Navigation Tab Bar */}
      <div className="row between wrap" style={{ gap: 12 }}>
        <div className="tab-bar" role="tablist" aria-label="Exam Center sections">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'papers'}
            className={`tab-btn ${activeTab === 'papers' ? 'active' : ''}`}
            onClick={() => switchTab('papers')}
          >
            <FileText size={16} aria-hidden />
            <span>Past Papers</span>
            <Badge tone={activeTab === 'papers' ? 'blue' : 'default'}>{PAST_EXAMS.length}</Badge>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'textbook'}
            className={`tab-btn ${activeTab === 'textbook' ? 'active' : ''}`}
            onClick={() => switchTab('textbook')}
          >
            <BookMarked size={16} aria-hidden />
            <span>Textbook Exercises</span>
            <Badge tone={activeTab === 'textbook' ? 'blue' : 'default'}>
              {TEXTBOOK_EXERCISES.length}
            </Badge>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'bank'}
            className={`tab-btn ${activeTab === 'bank' ? 'active' : ''}`}
            onClick={() => switchTab('bank')}
          >
            <ListChecks size={16} aria-hidden />
            <span>Question Bank</span>
            <Badge tone={activeTab === 'bank' ? 'blue' : 'default'}>
              {allBankQuestions.length}
            </Badge>
          </button>
        </div>

        <Link className="btn btn-primary btn-sm" to={archPath('/simulator')}>
          <Timer size={16} aria-hidden /> Open Exam Simulator
        </Link>
      </div>

      {/* ====================================================================
          TAB 1: PAST PAPERS (Midterm 2026 Featured + 6 Past Finals)
         ==================================================================== */}
      {activeTab === 'papers' && (
        <section className="stack-lg">
          {/* Featured Midterm Nov 2026 Banner Card */}
          <article
            className="card card-pad stack"
            style={{
              border: '2px solid var(--violet-border)',
              background:
                'linear-gradient(135deg, var(--violet-soft) 0%, var(--surface) 48%, var(--accent-soft) 100%)',
              boxShadow: 'var(--shadow)',
            }}
          >
            <div className="row between wrap" style={{ gap: 14, alignItems: 'flex-start' }}>
              <div className="stack-sm" style={{ flex: 1, minWidth: 260 }}>
                <div className="row wrap" style={{ gap: 8 }}>
                  <Badge tone="violet">
                    <Sparkles size={14} aria-hidden /> Latest Midterm · Nov 14, 2026
                  </Badge>
                  <Badge tone="emerald">Open Book</Badge>
                  <Badge tone="blue">
                    <Clock size={13} aria-hidden /> 60 min
                  </Badge>
                  <Badge tone="amber">20 Marks (22 sum)</Badge>
                </div>

                <h2 style={{ fontSize: 'var(--text-xl)' }}>
                  {getExamDisplayTitle(midterm2026)}
                </h2>

                <div className="row wrap muted" style={{ gap: 14, fontSize: 'var(--text-sm)' }}>
                  <span className="row" style={{ gap: 6 }}>
                    <Calendar size={15} aria-hidden />
                    <span>{midterm2026.date}</span>
                  </span>
                  <span className="row" style={{ gap: 6 }}>
                    <GraduationCap size={15} aria-hidden />
                    <span>{midterm2026.instructor}</span>
                  </span>
                  <span className="row" style={{ gap: 6 }}>
                    <CheckCircle2 size={15} color="var(--emerald)" aria-hidden />
                    <span>All {midtermStats.inScope} questions are 100% in scope</span>
                  </span>
                </div>
              </div>

              <div className="row wrap" style={{ gap: 10 }}>
                <Link className="btn btn-primary" to={archPath('/exam/midterm-2026')}>
                  <BookOpen size={17} aria-hidden /> Browse &amp; Full Solution
                </Link>
                <Link className="btn btn-emerald" to={archPath('/simulator?paper=midterm-2026')}>
                  <Timer size={17} aria-hidden /> Take Timed Exam (60 min)
                </Link>
              </div>
            </div>

            <div className="grid-2" style={{ gap: 12 }}>
              <div
                className="card-pad-sm"
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--violet-border)',
                  borderRadius: 12,
                }}
              >
                <div className="row between" style={{ marginBottom: 6 }}>
                  <strong style={{ color: 'var(--violet)' }}>
                    Atomic Synchronization Chain ll/sc (Q1a → Q1b → Q2 → Q3)
                  </strong>
                  <Badge tone="violet">18 Marks</Badge>
                </div>
                <p className="muted" style={{ fontSize: 'var(--text-sm)' }}>
                  Atomic update of <code className="code-inline">A[2]</code> on a multicore system
                  using <code className="code-inline">ll/sc</code>, single-core multi-process
                  analysis, atomic C implementation, and Machine Code encoding with{' '}
                  <code className="code-inline">beq</code> offset = −4 (
                  <code className="code-inline">0xFFFC</code>).
                </p>
              </div>

              <div
                className="card-pad-sm"
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--amber-border)',
                  borderRadius: 12,
                }}
              >
                <div className="row between" style={{ marginBottom: 6 }}>
                  <strong style={{ color: 'var(--amber)' }}>
                    Classic Performance Paradox IC↓ / CPI↑ (Q4)
                  </strong>
                  <Badge tone="amber">4 Marks</Badge>
                </div>
                <p className="muted" style={{ fontSize: 'var(--text-sm)' }}>
                  Instruction count IC drops by 40%, yet execution time decreases only from 20 s to
                  16.8 s on the same machine — proving CPI increased by 40% and explaining the
                  architectural cause.
                </p>
              </div>
            </div>

            <div className="row wrap" style={{ gap: 8 }}>
              {midterm2026.questions.map((q) => (
                <Link
                  key={q.id}
                  to={archPath(`/exam/midterm-2026#${q.id}`)}
                  className="badge"
                  style={{ cursor: 'pointer' }}
                >
                  <strong style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>
                    {q.label}
                  </strong>
                  <span>{TYPE_META[q.questionType].label}</span>
                  <span className="muted">({q.marks}m)</span>
                </Link>
              ))}
            </div>
          </article>

          {/* Past Finals Grid */}
          <div className="stack">
            <SectionHeading
              eyebrow="Official Past Finals Archive"
              title="Past Final Exams (2009 — 2017)"
              subtitle={`${inScopePapersTotal} total in-scope questions across Ch 1, Ch 2, Ch 4 (§4.1–§4.9) & Ch 5 (§5.1–§5.2, §5.14), with only excluded §§2.8–2.9 and pending §5.3 cache sizing isolated.`}
            />

            <div className="grid-2">
              {pastFinals.map((exam) => {
                const stats = getExamStats(exam)
                return (
                  <article
                    key={exam.id}
                    className="card card-pad card-interactive stack-sm"
                    style={{ justifyContent: 'space-between' }}
                  >
                    <div className="stack-sm">
                      <div className="row between wrap" style={{ gap: 8 }}>
                        <div className="row wrap" style={{ gap: 8 }}>
                          <Badge tone="blue">{exam.year}</Badge>
                          <Badge>{exam.courseCode}</Badge>
                          <Badge tone="amber">{exam.totalMarks} printed marks</Badge>
                        </div>
                        <span className="muted" style={{ fontSize: 'var(--text-xs)' }}>
                          {exam.date}
                        </span>
                      </div>

                      <h3 style={{ fontSize: 'var(--text-lg)' }}>
                        {getExamDisplayTitle(exam)}
                      </h3>

                      {exam.highlight && (
                        <div className="muted" style={{ fontSize: 15 }}>
                          <BiDiText text={exam.highlight} block />
                        </div>
                      )}

                      <div className="row wrap" style={{ gap: 7, marginTop: 2 }}>
                        <Badge tone="emerald">
                          {stats.inScope + stats.partial} testable Qs ({stats.inScopeMarks} marks)
                        </Badge>
                        {stats.partial > 0 && (
                          <Badge tone="amber">{stats.partial} partial</Badge>
                        )}
                        {stats.outScope > 0 && (
                          <Badge tone="rose">
                            {stats.outScope} out-of-scope (§5.3 pending or §§2.8–2.9)
                          </Badge>
                        )}
                      </div>

                      {stats.topics.length > 0 && (
                        <div className="row wrap" style={{ gap: 6, marginTop: 4 }}>
                          {stats.topics.map((tid) => (
                            <span
                              key={tid}
                              className="badge"
                              style={{ fontSize: 'var(--text-xs)', padding: '3px 9px' }}
                            >
                              {TOPIC_LABEL[tid]}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div
                      className="row wrap"
                      style={{
                        gap: 8,
                        paddingTop: 14,
                        marginTop: 6,
                        borderTop: '1px solid var(--border)',
                      }}
                    >
                      <Link className="btn btn-primary btn-sm" to={archPath(`/exam/${exam.id}`)}>
                        <FileText size={15} aria-hidden /> View Paper &amp; Solutions
                      </Link>
                      <Link
                        className="btn btn-sm"
                        to={archPath(`/simulator?paper=${exam.id}`)}
                      >
                        <Play size={15} aria-hidden /> Simulate Exam
                      </Link>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* ====================================================================
          TAB 2: SELECTED TEXTBOOK EXERCISES (Patterson & Hennessy 5th Ed)
         ==================================================================== */}
      {activeTab === 'textbook' && (
        <section className="stack">
          <div className="card card-pad stack-sm">
            <div className="row between wrap" style={{ gap: 12 }}>
              <div>
                <h2 style={{ fontSize: 'var(--text-xl)' }}>
                  Patterson &amp; Hennessy Selected Exercises (5th Ed)
                </h2>
                <p className="muted" style={{ fontSize: 15, marginTop: 4 }}>
                  {TEXTBOOK_EXERCISES.length} hand-picked exercises covering the Final Exam syllabus
                  across Ch 1, Ch 2, Ch 4 (§4.1–§4.9) &amp; Ch 5 (§5.1, §5.2 &amp; §5.14): Wafer
                  Yield, Power Wall, SPEC, ll/sc Spin Lock, Control Unit &amp; Faults, Pipelining,
                  Forwarding, 2-Bit Branch Prediction (Ex 4.16), Locality (Ex 5.1) &amp; Memory
                  Technologies (Ex 5.2).
                </p>
              </div>

              <button
                type="button"
                className="btn btn-emerald"
                disabled={filteredExercises.length === 0}
                onClick={launchTextbookSimulator}
              >
                <Timer size={17} aria-hidden /> Start Practice Set from Filter (
                {filteredExercises.length})
              </button>
            </div>

            <div className="stack-sm" style={{ gap: 6, marginTop: 8 }}>
              <span className="muted" style={{ fontSize: 'var(--text-xs)', fontWeight: 600 }}>
                Chapter
              </span>
              <div
                className="tab-bar"
                role="tablist"
                aria-label="Filter textbook exercises by chapter"
                style={{ width: 'fit-content', maxWidth: '100%' }}
              >
                {(['all', 1, 2, 4, 5] as const).map((ch) => (
                  <button
                    key={String(ch)}
                    type="button"
                    role="tab"
                    aria-selected={tbChapter === ch}
                    className={`tab-btn ${tbChapter === ch ? 'active' : ''}`}
                    style={{ justifyContent: 'center', padding: '7px 14px' }}
                    onClick={() => {
                      setTbChapter(ch)
                      setTbTopic('all')
                    }}
                  >
                    {ch === 'all' ? 'All' : `Chapter ${ch}`}
                  </button>
                ))}
              </div>
            </div>

            <div
              className="grid-2"
              style={{ gap: 12, alignItems: 'end' }}
            >
              <div className="stack-sm" style={{ gap: 6 }}>
                <label
                  htmlFor="tb-topic-select"
                  className="muted"
                  style={{ fontSize: 'var(--text-xs)', fontWeight: 600 }}
                >
                  Topic
                </label>
                <select
                  id="tb-topic-select"
                  className="select-field"
                  value={tbTopic}
                  onChange={(e) => setTbTopic(e.target.value as 'all' | TopicId)}
                >
                  <option value="all">All Topics ({tbTopicsAvailable.length})</option>
                  {tbTopicsAvailable.map((t) => (
                    <option key={t.id} value={t.id}>
                      Ch {t.chapter} · {t.labelEn}
                    </option>
                  ))}
                </select>
              </div>

              <div className="stack-sm" style={{ gap: 6 }}>
                <label
                  htmlFor="tb-search"
                  className="muted"
                  style={{ fontSize: 'var(--text-xs)', fontWeight: 600 }}
                >
                  Quick Search
                </label>
                <div style={{ position: 'relative' }}>
                  <Search
                    size={16}
                    aria-hidden
                    style={{
                      position: 'absolute',
                      insetInlineStart: 12,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: 'var(--muted)',
                      pointerEvents: 'none',
                    }}
                  />
                  <input
                    id="tb-search"
                    type="text"
                    className="input-field"
                    style={{ paddingInlineStart: 36 }}
                    value={tbQuery}
                    placeholder="Search by ref (Ex 1.10, Ex 4.8) or keyword (Yield, ll/sc, Pipeline...)"
                    onChange={(e) => setTbQuery(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="row between wrap" style={{ gap: 10, marginTop: 6 }}>
              <div className="row wrap" style={{ gap: 8 }}>
                <Badge tone="blue">
                  Showing {filteredExercises.length} of {TEXTBOOK_EXERCISES.length} exercises
                </Badge>
                {(tbChapter !== 'all' || tbTopic !== 'all' || tbQuery.trim()) && (
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => {
                      setTbChapter('all')
                      setTbTopic('all')
                      setTbQuery('')
                    }}
                  >
                    <RotateCcw size={14} aria-hidden /> Clear Filters
                  </button>
                )}
              </div>

              {filteredExercises.length > 0 && (
                <div className="row" style={{ gap: 8 }}>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() =>
                      setExpandedExIds(new Set(filteredExercises.map((e) => e.id)))
                    }
                  >
                    Expand All
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setExpandedExIds(new Set())}
                  >
                    Collapse All
                  </button>
                </div>
              )}
            </div>
          </div>

          {filteredExercises.length === 0 ? (
            <EmptyState
              icon={<BookMarked size={24} />}
              title="No matching exercises found"
              description={`Try changing the chapter, topic, or clearing your search query to view all ${TEXTBOOK_EXERCISES.length} exercises.`}
              action={
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    setTbChapter('all')
                    setTbTopic('all')
                    setTbQuery('')
                  }}
                >
                  Show All Textbook Exercises
                </button>
              }
            />
          ) : (
            <div className="stack">
              {filteredExercises.map((ex) => (
                <TextbookExerciseCard
                  key={ex.id}
                  exercise={ex}
                  expanded={expandedExIds.has(ex.id)}
                  onToggle={() => toggleExerciseExpanded(ex.id)}
                  onGraded={handlePracticeGraded}
                />
              ))}
            </div>
          )}
        </section>
      )}

      {/* ====================================================================
          TAB 3: FULL QUESTION BANK
         ==================================================================== */}
      {activeTab === 'bank' && (
        <section className="stack">
          <div className="card card-pad stack-sm">
            <div className="row between wrap" style={{ gap: 12 }}>
              <div>
                <h2 style={{ fontSize: 'var(--text-xl)' }}>Full Interactive Question Bank</h2>
                <p className="muted" style={{ fontSize: 15, marginTop: 4 }}>
                  Combines all {ALL_LESSONS.length} lesson quizzes, Final Exam in-scope past exam
                  questions, and {TEXTBOOK_EXERCISES.length} P&amp;H textbook exercises across Ch 1,
                  2, 4 &amp; 5 in one searchable bank with instant smart grading.
                </p>
              </div>

              <button
                type="button"
                className="btn btn-primary"
                disabled={filteredBank.length === 0}
                onClick={launchBankSimulator}
              >
                <Play size={16} aria-hidden /> Start Practice Session ({filteredBank.length} Qs)
              </button>
            </div>

            <div className="stack-sm" style={{ gap: 6, marginTop: 8 }}>
              <span className="muted" style={{ fontSize: 'var(--text-xs)', fontWeight: 600 }}>
                Chapter
              </span>
              <div
                className="tab-bar"
                role="tablist"
                aria-label="Filter question bank by chapter"
                style={{ width: 'fit-content', maxWidth: '100%' }}
              >
                {(['all', 1, 2, 4, 5] as const).map((ch) => (
                  <button
                    key={String(ch)}
                    type="button"
                    role="tab"
                    aria-selected={bankChapter === ch}
                    className={`tab-btn ${bankChapter === ch ? 'active' : ''}`}
                    style={{ justifyContent: 'center', padding: '7px 14px' }}
                    onClick={() => {
                      setBankChapter(ch)
                      setBankTopic('all')
                      setBankPage(1)
                    }}
                  >
                    {ch === 'all' ? 'All' : `Chapter ${ch}`}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid-3" style={{ gap: 12 }}>
              <div className="stack-sm" style={{ gap: 6 }}>
                <label
                  htmlFor="bank-topic"
                  className="muted"
                  style={{ fontSize: 'var(--text-xs)', fontWeight: 600 }}
                >
                  Topic
                </label>
                <select
                  id="bank-topic"
                  className="select-field"
                  value={bankTopic}
                  onChange={(e) => {
                    setBankTopic(e.target.value as 'all' | TopicId)
                    setBankPage(1)
                  }}
                >
                  <option value="all">All Topics ({bankTopicsAvailable.length})</option>
                  {bankTopicsAvailable.map((t) => (
                    <option key={t.id} value={t.id}>
                      Ch {t.chapter} · {t.labelEn}
                    </option>
                  ))}
                </select>
              </div>

              <div className="stack-sm" style={{ gap: 6 }}>
                <label
                  htmlFor="bank-type"
                  className="muted"
                  style={{ fontSize: 'var(--text-xs)', fontWeight: 600 }}
                >
                  Question Type
                </label>
                <select
                  id="bank-type"
                  className="select-field"
                  value={bankType}
                  onChange={(e) => {
                    setBankType(e.target.value as 'all' | QuestionType)
                    setBankPage(1)
                  }}
                >
                  <option value="all">All Types (6)</option>
                  {(Object.keys(TYPE_META) as QuestionType[]).map((qt) => (
                    <option key={qt} value={qt}>
                      {TYPE_META[qt].label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="stack-sm" style={{ gap: 6 }}>
                <label
                  htmlFor="bank-diff"
                  className="muted"
                  style={{ fontSize: 'var(--text-xs)', fontWeight: 600 }}
                >
                  Difficulty
                </label>
                <select
                  id="bank-diff"
                  className="select-field"
                  value={bankDiff}
                  onChange={(e) => {
                    setBankDiff(e.target.value as 'all' | Difficulty)
                    setBankPage(1)
                  }}
                >
                  <option value="all">All Levels</option>
                  {(Object.keys(DIFF_META) as Difficulty[]).map((df) => (
                    <option key={df} value={df}>
                      {DIFF_META[df].label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="row wrap" style={{ gap: 10, marginTop: 4 }}>
              <div style={{ position: 'relative', flex: 1, minWidth: 240 }}>
                <Search
                  size={16}
                  aria-hidden
                  style={{
                    position: 'absolute',
                    insetInlineStart: 12,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--muted)',
                    pointerEvents: 'none',
                  }}
                />
                <input
                  type="text"
                  className="input-field"
                  style={{ paddingInlineStart: 36 }}
                  value={bankQuery}
                  placeholder="Search prompt, source, or topic (e.g., Amdahl, beq, ll/sc, forwarding, load-use...)"
                  aria-label="Search question bank"
                  onChange={(e) => {
                    setBankQuery(e.target.value)
                    setBankPage(1)
                  }}
                />
              </div>

              <Badge tone="blue">
                <Filter size={13} aria-hidden /> {filteredBank.length} matching Qs
              </Badge>

              {(bankChapter !== 'all' ||
                bankTopic !== 'all' ||
                bankType !== 'all' ||
                bankDiff !== 'all' ||
                bankQuery.trim()) && (
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={resetBankFilters}
                >
                  <RotateCcw size={14} aria-hidden /> Reset Filters
                </button>
              )}
            </div>
          </div>

          {filteredBank.length === 0 ? (
            <EmptyState
              icon={<Layers size={24} />}
              title="No questions match your current filters"
              description="Try broadening the question type, difficulty, or clearing your search query."
              action={
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={resetBankFilters}
                >
                  Show All Questions ({allBankQuestions.length})
                </button>
              }
            />
          ) : (
            <>
              <div className="row between wrap" style={{ gap: 10 }}>
                <span className="muted" style={{ fontSize: 'var(--text-sm)' }}>
                  Showing questions {(safeBankPage - 1) * BANK_PAGE_SIZE + 1} –{' '}
                  {Math.min(safeBankPage * BANK_PAGE_SIZE, filteredBank.length)} of{' '}
                  {filteredBank.length}
                </span>
                <div className="row" style={{ gap: 8 }}>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() =>
                      setExpandedBankIds(new Set(paginatedBank.map((q) => q.id)))
                    }
                  >
                    Expand Page
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setExpandedBankIds(new Set())}
                  >
                    Collapse All
                  </button>
                </div>
              </div>

              <div className="stack">
                {paginatedBank.map((q, pageIdx) => {
                  const globalIdx = (safeBankPage - 1) * BANK_PAGE_SIZE + pageIdx
                  const isExpanded = expandedBankIds.has(q.id)
                  const typeInfo = TYPE_META[q.type]
                  const diffInfo = DIFF_META[q.difficulty]
                  const isActiveMistake = activeMistakeIds.has(q.id)

                  return (
                    <article key={q.id} className="worked-card">
                      <div className="worked-head">
                        <div className="row between wrap" style={{ gap: 10 }}>
                          <div className="stack-sm" style={{ gap: 6, flex: 1, minWidth: 240 }}>
                            <div className="row wrap" style={{ gap: 7 }}>
                              <Badge tone="blue">#{globalIdx + 1}</Badge>
                              <Badge tone={typeInfo.tone}>{typeInfo.label}</Badge>
                              <Badge tone={diffInfo.tone}>{diffInfo.label}</Badge>
                              <Badge>{TOPIC_LABEL[q.topic]}</Badge>
                              {q.source && <Badge>{q.source}</Badge>}
                              {isActiveMistake && (
                                <Badge tone="rose">
                                  <AlertCircle size={13} aria-hidden /> In Mistake Notebook
                                </Badge>
                              )}
                            </div>

                            {!isExpanded && (
                              <div
                                style={{
                                  fontSize: 15.5,
                                  color: 'var(--ink)',
                                  display: '-webkit-box',
                                  WebkitLineClamp: 2,
                                  WebkitBoxOrient: 'vertical',
                                  overflow: 'hidden',
                                }}
                              >
                                <BiDiText text={q.prompt} block />
                              </div>
                            )}
                          </div>

                          <button
                            type="button"
                            className={`btn btn-sm ${isExpanded ? '' : 'btn-primary'}`}
                            onClick={() => toggleBankExpanded(q.id)}
                            aria-expanded={isExpanded}
                          >
                            {isExpanded ? (
                              <>
                                <ChevronUp size={15} aria-hidden /> Close
                              </>
                            ) : (
                              <>
                                <Play size={15} aria-hidden /> Solve Now
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      {isExpanded && (
                        <div className="worked-body">
                          <QuestionGrader
                            question={q}
                            index={globalIdx}
                            showMeta={false}
                            onGraded={(res) => handlePracticeGraded(q, res)}
                          />
                        </div>
                      )}
                    </article>
                  )
                })}
              </div>

              {/* Pagination Controls (LTR) */}
              {totalBankPages > 1 && (
                <div className="row between wrap card card-pad-sm" style={{ gap: 12 }}>
                  <button
                    type="button"
                    className="btn btn-sm"
                    disabled={safeBankPage <= 1}
                    onClick={() => {
                      setBankPage((p) => Math.max(1, p - 1))
                      window.scrollTo({ top: 0, behavior: 'smooth' })
                    }}
                  >
                    <ChevronLeft size={16} aria-hidden /> Previous Page
                  </button>

                  <span className="badge blue">
                    Page {safeBankPage} of {totalBankPages}
                  </span>

                  <button
                    type="button"
                    className="btn btn-sm"
                    disabled={safeBankPage >= totalBankPages}
                    onClick={() => {
                      setBankPage((p) => Math.min(totalBankPages, p + 1))
                      window.scrollTo({ top: 0, behavior: 'smooth' })
                    }}
                  >
                    Next Page <ChevronRight size={16} aria-hidden />
                  </button>
                </div>
              )}
            </>
          )}
        </section>
      )}
    </div>
  )
}
