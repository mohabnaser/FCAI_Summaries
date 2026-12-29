import { useEffect, useMemo, type CSSProperties } from 'react'
import { Link, useParams } from 'react-router-dom'
import { archPath } from '../paths'
import {
  AlertTriangle,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
  Cpu,
  GraduationCap,
  Play,
  Sparkles,
  Target,
  Trophy,
} from 'lucide-react'
import { BiDiText } from '../components/BiDiText'
import { MindMap } from '../components/MindMap'
import { Badge, EmptyState, ProgressBar, ProgressRing, type BadgeTone } from '../components/UI'
import { getChapter } from '../data/chapters'
import { useProgress } from '../lib/progress'
import { getChapterProgress } from '../lib/stats'
import type { Difficulty } from '../types'

const DIFF_META: Record<Difficulty, { label: string; tone: BadgeTone }> = {
  easy: { label: 'Foundational', tone: 'emerald' },
  medium: { label: 'Intermediate', tone: 'blue' },
  hard: { label: 'Advanced', tone: 'amber' },
  exam: { label: 'High-Yield Exam', tone: 'violet' },
}

function stripBackticks(value: string): string {
  return value.replace(/`/g, '')
}

function formatExamBadge(badge: string): string {
  return badge
    .replace(/ميدترم نوفمبر/g, 'Midterm Nov')
    .replace(/ميدترم/g, 'Midterm')
    .replace(/فاينال|فاينل/g, 'Final')
    .replace(/تمهيد\s+/g, 'Prep: ')
}

export default function ChapterPage() {
  const { num } = useParams<{ num: string }>()
  const chapterNumber = Number(num)
  const chapter = Number.isFinite(chapterNumber) ? getChapter(chapterNumber) : undefined
  const { state, isLessonComplete, isBookmarked, toggleBookmark } = useProgress()

  useEffect(() => {
    if (chapter) {
      document.title = `Chapter ${chapter.number}: ${stripBackticks(chapter.titleEn)} · CS331`
    } else {
      document.title = 'Chapter Not Found · CS331'
    }
  }, [chapter])

  const progress = useMemo(
    () => (chapter ? getChapterProgress(chapter.number, state) : { completed: 0, total: 0, pct: 0 }),
    [chapter, state],
  )

  const totalMinutes = useMemo(
    () => (chapter ? chapter.lessons.reduce((sum, l) => sum + l.minutes, 0) : 0),
    [chapter],
  )

  const totalQuizCount = useMemo(
    () => (chapter ? chapter.lessons.reduce((sum, l) => sum + l.quiz.length, 0) : 0),
    [chapter],
  )

  const nextLesson = useMemo(() => {
    if (!chapter) return undefined
    return (
      chapter.lessons.find((l) => !state.completedLessons.includes(l.id)) ?? chapter.lessons[0]
    )
  }, [chapter, state.completedLessons])

  if (!chapter) {
    return (
      <div className="reading-studio" style={{ paddingBlock: 24 }}>
        <EmptyState
          icon={<BookOpen size={26} />}
          title="Chapter Not Found"
          description="Select one of the available CS331 syllabus chapters or return to the Dashboard."
          action={
            <div className="row wrap" style={{ justifyContent: 'center', gap: 10 }}>
              <Link to={archPath('/')} className="btn btn-primary">
                Back to Dashboard
              </Link>
              <Link to={archPath('/chapter/1')} className="btn">
                Chapter 1: Performance &amp; Abstractions
              </Link>
              <Link to={archPath('/chapter/2')} className="btn">
                Chapter 2: MIPS R2000 ISA
              </Link>
              <Link to={archPath('/chapter/4')} className="btn">
                Chapter 4: Datapath &amp; Pipelining
              </Link>
              <Link to={archPath('/chapter/5')} className="btn">
                Chapter 5: Memory Hierarchy &amp; Cache Locality
              </Link>
            </div>
          }
        />
      </div>
    )
  }

  const chapterTone: Exclude<BadgeTone, 'default'> =
    chapter.number === 1
      ? 'blue'
      : chapter.number === 2
        ? 'emerald'
        : chapter.number === 4
          ? 'violet'
          : 'amber'

  return (
    <div className="stack-lg">
      {/* FCAI OS Atlas 2-Column Chapter Hero with Circular Progress Ring */}
      <section className="lesson-hero">
        <div
          className="bg-grid"
          style={{
            position: 'absolute',
            insetInlineEnd: 0,
            top: 0,
            width: 300,
            height: 220,
            opacity: 0.4,
            pointerEvents: 'none',
          }}
          aria-hidden
        />
        <div className="hero-split">
          <div className="stack" style={{ gap: 16 }}>
            <div className="row wrap" style={{ gap: 8 }}>
              <Link
                to={archPath('/')}
                className="muted row"
                style={{ fontSize: 'var(--text-xs)', gap: 4 }}
              >
                Dashboard
                <ChevronRight size={14} aria-hidden />
              </Link>
              <Badge tone={chapterTone}>Chapter {String(chapter.number).padStart(2, '0')}</Badge>
              {chapter.number === 2 ? (
                <Badge tone="amber">
                  Scope: Excludes §2.8 (Procedures/Stack) &amp; §2.9 (Characters/Strings)
                </Badge>
              ) : chapter.number === 4 ? (
                <Badge tone="violet">
                  Final Scope: Complete (§4.1–§4.9 incl. Control, Branch Prediction &amp; Exceptions)
                </Badge>
              ) : chapter.number === 5 ? (
                <Badge tone="amber">
                  Final Scope: §5.1 Memory Hierarchy, §5.2 Technologies &amp; §5.14 Matrix Blocking
                </Badge>
              ) : (
                <Badge tone="emerald">Scope: Complete (§1.1–§1.11 &amp; §1.13)</Badge>
              )}
            </div>

            <div className="stack-sm" style={{ gap: 10 }}>
              <h1>{chapter.titleEn}</h1>
              <div style={{ fontSize: 16, color: 'var(--ink-2)' }}>
                <BiDiText text={chapter.description} block />
              </div>
            </div>

            <div className="row wrap" style={{ gap: 10 }}>
              {nextLesson && (
                <Link to={archPath(`/lesson/${nextLesson.id}`)} className="btn btn-primary">
                  <Play size={16} aria-hidden />
                  {progress.completed === 0
                    ? `Start Chapter ${chapter.number}`
                    : progress.completed === progress.total
                      ? `Review Chapter ${chapter.number}`
                      : `Resume Lesson ${String(nextLesson.order).padStart(2, '0')}`}
                </Link>
              )}
              {chapter.number === 4 ? (
                <>
                  <Link to={archPath('/simulator?mode=ch4')} className="btn">
                    <Target size={16} aria-hidden />
                    Chapter 4 Drill
                  </Link>
                  <Link to={archPath('/labs?tab=pipeline')} className="btn">
                    <Cpu size={16} aria-hidden />
                    Open Datapath &amp; Pipeline Lab
                  </Link>
                </>
              ) : chapter.number === 5 ? (
                <>
                  <Link to={archPath('/simulator?mode=ch5')} className="btn">
                    <Target size={16} aria-hidden />
                    Chapter 5 Drill
                  </Link>
                  <Link to={archPath('/labs?tab=memory')} className="btn">
                    <Cpu size={16} aria-hidden />
                    Open Cache Locality Lab
                  </Link>
                </>
              ) : (
                <Link to={archPath('/simulator?paper=midterm-2026')} className="btn">
                  <Target size={16} aria-hidden />
                  Exam Simulator
                </Link>
              )}
            </div>

            <div
              className="grid-3"
              style={{
                paddingTop: 14,
                borderTop: '1px solid var(--border)',
                gap: 14,
              }}
            >
              <div>
                <span className="muted" style={{ fontSize: 12.5 }}>
                  Lessons
                </span>
                <strong
                  style={{ display: 'block', fontSize: 22, fontFamily: 'var(--font-mono)', color: 'var(--ink)' }}
                >
                  {chapter.lessons.length}
                </strong>
              </div>
              <div>
                <span className="muted" style={{ fontSize: 12.5 }}>
                  Est. Time
                </span>
                <strong
                  style={{ display: 'block', fontSize: 22, fontFamily: 'var(--font-mono)', color: 'var(--ink)' }}
                >
                  ~{totalMinutes}m
                </strong>
              </div>
              <div>
                <span className="muted" style={{ fontSize: 12.5 }}>
                  Quiz Qs
                </span>
                <strong
                  style={{ display: 'block', fontSize: 22, fontFamily: 'var(--font-mono)', color: 'var(--ink)' }}
                >
                  {totalQuizCount}
                </strong>
              </div>
            </div>
          </div>

          <div className="hero-ring-panel">
            <div className="row between" style={{ gap: 12 }}>
              <div>
                <span className="eyebrow">Chapter Progress</span>
                <h3 style={{ marginTop: 4 }}>
                  {progress.completed === progress.total
                    ? 'Chapter Complete ✓'
                    : progress.completed > 0
                      ? 'In Progress'
                      : 'Not Started'}
                </h3>
              </div>
              <ProgressRing value={progress.pct} size={82} stroke={6} sublabel="Done" />
            </div>

            <div className="stack-sm" style={{ gap: 8 }}>
              <div className="hero-ring-row">
                <span className="muted">Lessons</span>
                <strong style={{ fontFamily: 'var(--font-mono)' }}>
                  {progress.completed} / {progress.total}
                </strong>
              </div>
              <div className="hero-ring-row">
                <span className="muted">Est. Time</span>
                <strong style={{ fontFamily: 'var(--font-mono)' }}>
                  ~{totalMinutes} min
                </strong>
              </div>
              <div className="hero-ring-row">
                <span className="muted">Quiz Qs</span>
                <strong style={{ fontFamily: 'var(--font-mono)' }}>
                  {totalQuizCount}
                </strong>
              </div>
            </div>

            <Link to={archPath('/exams')} className="btn btn-sm" style={{ width: '100%' }}>
              <GraduationCap size={15} aria-hidden />
              Past Exams &amp; Finals
            </Link>
          </div>
        </div>
      </section>

      {/* Scope Note Callout (e.g. Ch 2 §§2.8 & 2.9 Exclusion Notice) */}
      {chapter.scopeNote && (
        <aside className="callout tip">
          <div className="callout-title">
            <AlertTriangle size={18} aria-hidden />
            <span>
              {chapter.number === 2
                ? 'Scope: Excludes §2.8 (Procedures/Stack) & §2.9 (Characters/Strings)'
                : chapter.number === 4
                  ? 'Confirmed Final Scope — Complete Chapter 4 (§4.1–§4.9)'
                  : chapter.number === 5
                    ? 'Confirmed Ch 5 Scope — §5.1, §5.2 & §5.14 (Per Dr. Moussa’s Lecture)'
                    : `Chapter ${chapter.number} Syllabus Scope`}
            </span>
          </div>
          <div style={{ color: 'var(--ink)' }}>
            <BiDiText text={chapter.scopeNote} block />
          </div>
        </aside>
      )}

      {/* Interactive Chapter MindMap */}
      <MindMap
        key={chapter.number}
        title={`Chapter ${chapter.number} Concept Mind Map`}
        subtitle={chapter.subtitle}
        root={chapter.mindMap}
      />

      {/* Numbered Lesson Cards Grid */}
      <section className="stack">
        <div className="row between wrap" style={{ gap: 12 }}>
          <div className="stack-sm" style={{ gap: 4 }}>
            <span className="eyebrow">
              <Sparkles size={15} aria-hidden />
              Structured Learning Path
            </span>
            <h2>Chapter {chapter.number} Lessons</h2>
          </div>
          <div style={{ minWidth: 200 }}>
            <ProgressBar
              value={progress.completed}
              max={progress.total}
              label={`${progress.completed} of ${progress.total} completed`}
              showPercent
              tone={chapterTone}
            />
          </div>
        </div>

        <div className="grid-2">
          {chapter.lessons.map((lesson) => {
            const done = isLessonComplete(lesson.id)
            const bookmarked = isBookmarked(lesson.id)
            const quizRes = state.quizResults[lesson.id]
            const quizPct =
              quizRes && quizRes.total > 0
                ? Math.round((quizRes.score / quizRes.total) * 100)
                : null
            const diff = DIFF_META[lesson.difficulty]
            const titleEn = stripBackticks(lesson.titleEn)

            return (
              <article
                key={lesson.id}
                className="vb-card stack-sm"
                style={
                  {
                    justifyContent: 'space-between',
                    '--vb-tone': done
                      ? 'var(--emerald)'
                      : lesson.difficulty === 'exam'
                        ? 'var(--violet)'
                        : 'var(--accent)',
                  } as CSSProperties
                }
              >
                <div className="stack-sm">
                  {/* Top Badges & Bookmark */}
                  <div className="row between" style={{ gap: 8, alignItems: 'flex-start' }}>
                    <div className="row wrap" style={{ gap: 6 }}>
                      <Badge tone={chapterTone}>
                        Lesson {String(lesson.order).padStart(2, '0')}
                      </Badge>
                      <Badge tone={diff.tone}>{diff.label}</Badge>
                      {done && (
                        <Badge tone="emerald">
                          <CheckCircle2 size={13} aria-hidden /> Completed
                        </Badge>
                      )}
                    </div>

                    <button
                      type="button"
                      className="icon-btn"
                      style={{
                        width: 34,
                        height: 34,
                        borderColor: bookmarked ? 'var(--amber-border)' : undefined,
                        background: bookmarked ? 'var(--amber-soft)' : undefined,
                        color: bookmarked ? 'var(--amber)' : undefined,
                      }}
                      onClick={() => toggleBookmark(lesson.id)}
                      aria-label={
                        bookmarked
                          ? `Remove ${titleEn} from bookmarks`
                          : `Bookmark ${titleEn}`
                      }
                      aria-pressed={bookmarked}
                      title={bookmarked ? 'Bookmarked' : 'Bookmark lesson'}
                    >
                      <Bookmark
                        size={16}
                        fill={bookmarked ? 'currentColor' : 'none'}
                        aria-hidden
                      />
                    </button>
                  </div>

                  {/* Primary English Title */}
                  <div>
                    <h3 style={{ fontSize: 'var(--text-lg)', marginBottom: 4 }}>
                      <Link to={archPath(`/lesson/${lesson.id}`)}>{titleEn}</Link>
                    </h3>
                  </div>

                  {/* Arabic Explanation Summary */}
                  <div style={{ fontSize: 15, color: 'var(--ink-2)' }}>
                    <BiDiText text={lesson.summary} block />
                  </div>

                  {/* Reading Time, Sections & Quiz Score */}
                  <div className="row wrap" style={{ gap: 6 }}>
                    <Badge>
                      <Clock size={13} aria-hidden /> ~{lesson.minutes} min
                    </Badge>
                    {lesson.sections.slice(0, 2).map((sec) => (
                      <Badge key={`${lesson.id}-${sec.section}`}>
                        <span>{sec.section}</span>
                      </Badge>
                    ))}
                    {quizPct !== null && (
                      <Badge tone={quizPct >= 70 ? 'emerald' : 'amber'}>
                        <Trophy size={13} aria-hidden /> Quiz: {quizPct}%
                      </Badge>
                    )}
                  </div>

                  {/* Exam Badges */}
                  {lesson.examBadges.length > 0 && (
                    <div className="row wrap" style={{ gap: 6, marginTop: 2 }}>
                      {lesson.examBadges.map((eb) => (
                        <Badge
                          key={eb}
                          tone={eb.includes('2026') ? 'rose' : 'amber'}
                        >
                          <GraduationCap size={12} aria-hidden /> {formatExamBadge(eb)}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>

                {/* Card Footer CTA */}
                <div
                  className="row between"
                  style={{
                    marginTop: 8,
                    paddingTop: 12,
                    borderTop: '1px solid var(--border)',
                  }}
                >
                  <span className="muted" style={{ fontSize: 'var(--text-xs)' }}>
                    {lesson.quiz.length} Quiz Qs
                  </span>
                  <Link
                    to={archPath(`/lesson/${lesson.id}`)}
                    className={done ? 'btn btn-sm' : 'btn btn-primary btn-sm'}
                  >
                    {done ? 'Review Lesson' : 'Start Lesson'}
                    <ArrowRight size={15} aria-hidden />
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </div>
  )
}
