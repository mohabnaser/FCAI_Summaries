import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { archPath } from '../paths'
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Eye,
  FileText,
  GraduationCap,
  Info,
  Link2,
  Play,
  ShieldAlert,
  Sparkles,
  Timer,
} from 'lucide-react'
import {
  TOPIC_LABEL,
  type PastExam,
  type PastExamQuestion,
  type Question,
  type QuestionType,
} from '../types'
import { PAST_EXAMS, getExamById } from '../data/exams'
import { pastExamQuestionToQuestion } from '../data/examPool'
import { type UnifiedGradeResult } from '../lib/grade'
import { useProgress } from '../lib/progress'
import { BiDiText } from '../components/BiDiText'
import { CodeBlock } from '../components/CodeBlock'
import { QuestionGrader } from '../components/Quiz'
import { Badge, EmptyState, type BadgeTone } from '../components/UI'
import { WorkedSolution } from '../components/WorkedSolution'

const QTYPE_BADGE: Record<QuestionType, { label: string; tone: BadgeTone }> = {
  mcq: { label: 'MCQ', tone: 'blue' },
  truefalse: { label: 'True / False', tone: 'blue' },
  numeric: { label: 'Numeric', tone: 'amber' },
  machinecode: { label: 'Machine Code', tone: 'violet' },
  mips: { label: 'MIPS Assembly', tone: 'emerald' },
  rubric: { label: 'Rubric', tone: 'rose' },
}

function getExamDisplayTitle(exam: PastExam): string {
  if (exam.id === 'midterm-2026') {
    return `${exam.courseCode} Midterm Exam — November 14, 2026`
  }
  return `Final ${exam.year} — ${exam.courseCode} Computer Architecture`
}

function ScopePill({ scope }: { scope: PastExamQuestion['scope'] }) {
  if (scope === 'in') {
    return (
      <Badge tone="emerald">
        <CheckCircle2 size={13} aria-hidden /> In Scope
      </Badge>
    )
  }
  if (scope === 'partial') {
    return (
      <Badge tone="amber">
        <AlertTriangle size={13} aria-hidden /> Partial Scope
      </Badge>
    )
  }
  return (
    <Badge tone="rose">
      <ShieldAlert size={13} aria-hidden /> Out of Scope
    </Badge>
  )
}

function PaperQuestionCard({
  question,
  index,
  onGraded,
}: {
  question: PastExamQuestion
  index: number
  onGraded: (q: Question, res: UnifiedGradeResult) => void
}) {
  const [mode, setMode] = useState<'solve' | 'model'>('solve')
  const [showOutSummary, setShowOutSummary] = useState(false)

  const isOut = question.scope === 'out'
  const isPartial = question.scope === 'partial'
  const typeMeta = QTYPE_BADGE[question.questionType]

  const graderQuestion = useMemo<Question>(() => {
    const converted = pastExamQuestionToQuestion(question)
    // parentContext is rendered cleanly in our dedicated .pinned-context panel above
    return { ...converted, parentContext: undefined }
  }, [question])

  return (
    <article
      className="worked-card"
      id={question.id}
      style={{
        scrollMarginTop: 92,
        opacity: isOut ? 0.92 : 1,
        borderColor: isOut
          ? 'var(--rose-border)'
          : isPartial
            ? 'var(--amber-border)'
            : undefined,
      }}
    >
      {/* Question Header */}
      <div className="worked-head">
        <div className="row between wrap" style={{ gap: 10 }}>
          <div className="row wrap" style={{ gap: 8 }}>
            <Badge tone="blue">
              <strong style={{ fontFamily: 'var(--font-mono)' }}>
                {question.label}
              </strong>
            </Badge>
            <Badge tone="amber">
              {question.marks} {question.marks === 1 ? 'mark' : 'marks'}
            </Badge>
            <ScopePill scope={question.scope} />
            <Badge>{TOPIC_LABEL[question.topic]}</Badge>
            {!isOut && <Badge tone={typeMeta.tone}>{typeMeta.label}</Badge>}
            {question.groupId && (
              <Badge tone="violet">
                <Link2 size={13} aria-hidden /> Chained Question
              </Badge>
            )}
          </div>

          <span className="muted" style={{ fontSize: 'var(--text-xs)' }}>
            {question.examTag}
          </span>
        </div>

        {/* Scope Reason Banner for out-of-scope or partial questions */}
        {(isOut || isPartial) && question.scopeReason && (
          <div
            className={`callout ${isOut ? 'trap' : 'tip'}`}
            style={{ marginTop: 12, padding: '11px 15px' }}
          >
            <div className="callout-title" style={{ fontSize: 'var(--text-sm)', marginBottom: 4 }}>
              {isOut ? (
                <>
                  <ShieldAlert size={16} aria-hidden /> Out of Syllabus Scope
                </>
              ) : (
                <>
                  <AlertTriangle size={16} aria-hidden /> Partial Scope Notice
                </>
              )}
            </div>
            <div style={{ fontSize: 15 }}>
              <BiDiText text={question.scopeReason} block />
            </div>
          </div>
        )}
      </div>

      {/* Question Body */}
      <div className="worked-body">
        {/* Pinned Context for Chained Questions (e.g., 2026 Q1b/Q2/Q3, 2011 Q2/Q3) */}
        {question.parentContext && (
          <div className="pinned-context" style={{ marginBottom: 0 }}>
            <div className="row between wrap" style={{ gap: 8, marginBottom: 6 }}>
              <span className="eyebrow" style={{ color: 'var(--violet)' }}>
                <Link2 size={15} aria-hidden /> Pinned Context from Previous Part
              </span>
              {question.dependsOnId && (
                <a
                  href={`#${question.dependsOnId}`}
                  className="badge violet"
                  style={{ fontSize: 'var(--text-xs)' }}
                >
                  Jump to Parent Question
                </a>
              )}
            </div>
            <div style={{ fontSize: 15.5, color: 'var(--ink)' }}>
              <BiDiText text={question.parentContext} block />
            </div>
          </div>
        )}

        {/* OUT-OF-SCOPE QUESTION VIEW */}
        {isOut ? (
          <div className="stack-sm">
            <div style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--ink)' }}>
              <BiDiText text={question.prompt} block />
            </div>

            {question.code && (
              <CodeBlock
                code={question.code}
                language={question.language ?? 'mips'}
                compact
              />
            )}

            <div>
              <button
                type="button"
                className="btn btn-sm btn-ghost"
                onClick={() => setShowOutSummary((v) => !v)}
              >
                {showOutSummary ? (
                  <>
                    <ChevronUp size={15} aria-hidden /> Hide Reference Summary
                  </>
                ) : (
                  <>
                    <ChevronDown size={15} aria-hidden /> View Reference Summary (Optional)
                  </>
                )}
              </button>
            </div>

            {showOutSummary && (
              <div className="stack-sm">
                <div className="callout rule">
                  <div className="callout-title">
                    <Info size={16} aria-hidden /> Reference Summary (Out of Scope)
                  </div>
                  <BiDiText text={question.answerAr} block />
                </div>

                {question.pitfalls && (
                  <div className="callout trap">
                    <div className="callout-title">
                      <AlertTriangle size={16} aria-hidden /> Common Exam Pitfalls
                    </div>
                    <BiDiText text={question.pitfalls} block />
                  </div>
                )}

                <WorkedSolution
                  steps={question.steps}
                  final={question.modelAnswer}
                  defaultExpanded
                  title="Scope Classification & Brief Solution"
                />
              </div>
            )}
          </div>
        ) : (
          /* IN-SCOPE / PARTIAL QUESTION VIEW (Interactive Grader + Detailed Model Answer) */
          <div className="stack-sm" style={{ gap: 16 }}>
            <div className="row between wrap" style={{ gap: 10 }}>
              <div className="tab-bar" role="tablist" aria-label={`Display mode for ${question.label}`}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'solve'}
                  className={`tab-btn ${mode === 'solve' ? 'active' : ''}`}
                  onClick={() => setMode('solve')}
                >
                  <Play size={15} aria-hidden /> Solve Yourself (Smart Grader)
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'model'}
                  className={`tab-btn ${mode === 'model' ? 'active' : ''}`}
                  onClick={() => setMode('model')}
                >
                  <Eye size={15} aria-hidden /> View Worked Solution
                </button>
              </div>

              {question.sourceNote && (
                <span className="muted" style={{ fontSize: 'var(--text-xs)' }}>
                  {question.sourceNote}
                </span>
              )}
            </div>

            {mode === 'solve' ? (
              <QuestionGrader
                question={graderQuestion}
                index={index}
                showMeta={false}
                onGraded={(res) => onGraded(graderQuestion, res)}
              />
            ) : (
              <div className="stack-sm" style={{ gap: 16 }}>
                <div
                  className="card-pad-sm"
                  style={{
                    background: 'var(--surface-2)',
                    border: '1px solid var(--border)',
                    borderRadius: 12,
                    fontSize: '1.03rem',
                    fontWeight: 600,
                    color: 'var(--ink)',
                  }}
                >
                  <BiDiText text={question.prompt} block />
                </div>

                {question.code && (
                  <CodeBlock
                    code={question.code}
                    language={question.language ?? 'mips'}
                    title={`Question Code (${question.label})`}
                    compact
                  />
                )}

                <div className="callout principle">
                  <div className="callout-title">
                    <Sparkles size={17} aria-hidden /> Detailed Explanation (Arabic)
                  </div>
                  <div style={{ fontSize: 16, color: 'var(--ink)' }}>
                    <BiDiText text={question.answerAr} block />
                  </div>
                </div>

                {question.modelCode && (
                  <CodeBlock
                    code={question.modelCode}
                    language={question.modelLanguage ?? 'mips'}
                    title={`Model Solution Code — ${question.label}`}
                    tryInLab={question.modelLanguage === 'mips'}
                  />
                )}

                <WorkedSolution
                  steps={question.steps}
                  final={question.modelAnswer}
                  defaultExpanded
                  title={`Step-by-Step Worked Solution (${question.label})`}
                />

                {question.pitfalls && (
                  <div className="callout trap">
                    <div className="callout-title">
                      <AlertTriangle size={17} aria-hidden /> Common Exam Pitfalls
                    </div>
                    <div style={{ fontSize: 15.5, color: 'var(--ink)' }}>
                      <BiDiText text={question.pitfalls} block />
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

export default function PaperPage() {
  const { id } = useParams()
  const { addMistake, resolveMistake } = useProgress()
  const [scopeFilter, setScopeFilter] = useState<'in-scope' | 'all'>('all')

  const exam = useMemo(() => {
    if (!id) return undefined
    return (
      getExamById(id) ??
      PAST_EXAMS.find((e) => String(e.year) === id)
    )
  }, [id])

  if (!exam) {
    return (
      <div className="stack">
        <EmptyState
          icon={<FileText size={26} />}
          title="Exam Paper Not Found"
          description="Available papers are the Nov 14, 2026 Midterm and past finals from 2009 through 2017."
          action={
            <Link className="btn btn-primary" to={archPath('/exams')}>
              <ArrowLeft size={16} aria-hidden /> Back to Exams
            </Link>
          }
        />
      </div>
    )
  }

  const inScopeQuestions = exam.questions.filter((q) => q.scope !== 'out')
  const outQuestions = exam.questions.filter((q) => q.scope === 'out')
  const partialCount = exam.questions.filter((q) => q.scope === 'partial').length
  const fullInCount = exam.questions.filter((q) => q.scope === 'in').length
  const visibleMarks = exam.questions.reduce((sum, q) => sum + q.marks, 0)
  const inScopeMarks = inScopeQuestions.reduce((sum, q) => sum + q.marks, 0)

  const displayedQuestions =
    scopeFilter === 'in-scope' ? inScopeQuestions : exam.questions

  const currentIdx = PAST_EXAMS.findIndex((e) => e.id === exam.id)
  const nextExam = PAST_EXAMS[(currentIdx + 1) % PAST_EXAMS.length]

  function handleGraded(q: Question, res: UnifiedGradeResult) {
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

  return (
    <div className="stack-lg">
      {/* Top Breadcrumb Link (LTR ArrowLeft) */}
      <div className="row between wrap" style={{ gap: 10 }}>
        <Link className="btn btn-ghost btn-sm" to={archPath('/exams')}>
          <ArrowLeft size={16} aria-hidden /> Back to Exams
        </Link>
        <span className="muted" style={{ fontSize: 'var(--text-xs)' }}>
          Source: {exam.file}
        </span>
      </div>

      {/* Rich Exam Header Banner */}
      <section className="hero-banner stack">
        <div className="row between wrap" style={{ gap: 16, alignItems: 'flex-start' }}>
          <div className="stack-sm" style={{ flex: 1, minWidth: 260 }}>
            <div className="row wrap" style={{ gap: 8 }}>
              <span
                className="badge"
                style={{
                  background:
                    exam.kind === 'midterm'
                      ? 'rgba(167, 139, 250, 0.24)'
                      : 'rgba(56, 189, 248, 0.2)',
                  borderColor:
                    exam.kind === 'midterm'
                      ? 'rgba(196, 181, 253, 0.45)'
                      : 'rgba(56, 189, 248, 0.4)',
                  color: '#f8fafc',
                }}
              >
                {exam.kind === 'midterm' ? 'Official Midterm' : 'Official Final'} · {exam.courseCode}
              </span>
              <span className="badge emerald">Open Book</span>
            </div>

            <h1>{getExamDisplayTitle(exam)}</h1>

            {exam.highlight && (
              <div style={{ color: 'rgba(226, 232, 240, 0.92)' }}>
                <BiDiText text={exam.highlight} block />
              </div>
            )}

            <div className="row wrap" style={{ gap: 14, color: 'rgba(203, 213, 225, 0.92)', fontSize: 14.5 }}>
              <span className="row" style={{ gap: 6 }}>
                <Calendar size={15} aria-hidden />
                <span>Date: {exam.date}</span>
              </span>
              <span className="row" style={{ gap: 6 }}>
                <Clock size={15} aria-hidden />
                <span>Duration: {exam.duration}</span>
              </span>
              <span className="row" style={{ gap: 6 }}>
                <GraduationCap size={15} aria-hidden />
                <span>Instructor: {exam.instructor}</span>
              </span>
            </div>
          </div>

          <div className="stack-sm" style={{ alignItems: 'stretch', minWidth: 280 }}>
            <Link
              className="btn btn-emerald"
              to={archPath(`/simulator?paper=${exam.id}`)}
              style={{ padding: '12px 20px', fontSize: 16 }}
            >
              <Timer size={18} aria-hidden /> Launch in Exam Simulator
            </Link>

            <div className="grid-2" style={{ gap: 8 }}>
              <div className="hero-stat-pill" style={{ padding: '10px 14px' }}>
                <span className="val" style={{ fontSize: 22 }}>
                  {exam.totalMarks}
                </span>
                <span className="lbl">
                  Total Marks {visibleMarks !== exam.totalMarks ? `(${visibleMarks} sum)` : ''}
                </span>
              </div>
              <div className="hero-stat-pill" style={{ padding: '10px 14px' }}>
                <span className="val" style={{ fontSize: 22 }}>
                  {inScopeMarks}
                </span>
                <span className="lbl">In-Scope Marks (Midterm 2: Ch 1, 2 &amp; Ch 4 up to §4.7)</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Exam Notes Callout */}
      {exam.notes.length > 0 && (
        <div className="callout exam">
          <div className="callout-title">
            <BookOpen size={17} aria-hidden /> Exam Paper, Grading &amp; Scope Notes
          </div>
          <ul>
            {exam.notes.map((note, idx) => (
              <li key={idx}>
                <BiDiText text={note} block />
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Scope Filter Bar + Quick Question Jump Pills */}
      <div className="card card-pad-sm stack-sm">
        <div className="row between wrap" style={{ gap: 12 }}>
          <div className="tab-bar" role="tablist" aria-label="Filter paper questions by syllabus scope">
            <button
              type="button"
              role="tab"
              aria-selected={scopeFilter === 'in-scope'}
              className={`tab-btn ${scopeFilter === 'in-scope' ? 'active' : ''}`}
              onClick={() => setScopeFilter('in-scope')}
            >
              <span>In-Scope Only (Ch 1, 2 &amp; Ch 4 up to §4.7)</span>
              <Badge tone={scopeFilter === 'in-scope' ? 'emerald' : 'default'}>
                {inScopeQuestions.length}
              </Badge>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={scopeFilter === 'all'}
              className={`tab-btn ${scopeFilter === 'all' ? 'active' : ''}`}
              onClick={() => setScopeFilter('all')}
            >
              <span>All Questions</span>
              <Badge tone={scopeFilter === 'all' ? 'blue' : 'default'}>
                {exam.questions.length}
              </Badge>
            </button>
          </div>

          <div className="row wrap" style={{ gap: 7 }}>
            <Badge tone="emerald">{fullInCount} In Scope</Badge>
            {partialCount > 0 && <Badge tone="amber">{partialCount} Partial Scope</Badge>}
            {outQuestions.length > 0 && (
              <Badge tone="rose">{outQuestions.length} Out of Scope</Badge>
            )}
          </div>
        </div>

        {/* Jump Pills */}
        {displayedQuestions.length > 1 && (
          <div className="row wrap" style={{ gap: 7, paddingTop: 6, borderTop: '1px solid var(--border)' }}>
            <span className="muted" style={{ fontSize: 'var(--text-xs)', fontWeight: 600 }}>
              Quick Jump:
            </span>
            {displayedQuestions.map((q) => (
              <a
                key={q.id}
                href={`#${q.id}`}
                className={`badge ${q.scope === 'out' ? 'rose' : q.scope === 'partial' ? 'amber' : 'blue'}`}
                style={{ cursor: 'pointer' }}
              >
                <span style={{ fontFamily: 'var(--font-mono)' }}>{q.label}</span>
                <span className="muted">({q.marks}m)</span>
              </a>
            ))}
          </div>
        )}
      </div>

      {/* Question Cards List */}
      <div className="stack">
        {displayedQuestions.map((q, idx) => (
          <PaperQuestionCard
            key={q.id}
            question={q}
            index={idx}
            onGraded={handleGraded}
          />
        ))}
      </div>

      {/* Bottom Navigation Card (LTR ArrowRight for Next) */}
      <section className="card card-pad">
        <div className="row between wrap" style={{ gap: 14 }}>
          <div className="stack-sm" style={{ gap: 4 }}>
            <span className="eyebrow">Continue Studying</span>
            <h3 style={{ fontSize: 'var(--text-lg)' }}>
              Next Paper: {getExamDisplayTitle(nextExam)}
            </h3>
            <p className="muted" style={{ fontSize: 'var(--text-sm)' }}>
              Or test yourself on this paper under timed conditions in the Exam Simulator.
            </p>
          </div>

          <div className="row wrap" style={{ gap: 10 }}>
            <Link className="btn" to={archPath(`/simulator?paper=${exam.id}`)}>
              <Timer size={16} aria-hidden /> Simulate This Paper
            </Link>
            <Link className="btn btn-primary" to={archPath(`/exam/${nextExam.id}`)}>
              <span>Next Paper ({nextExam.year})</span>
              <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
