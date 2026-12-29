import { useEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { archPath } from '../paths'
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Bookmark,
  BookmarkX,
  BookOpen,
  CheckCircle2,
  Cpu,
  FileText,
  Flame,
  GraduationCap,
  Play,
  Sparkles,
  Target,
  Timer,
} from 'lucide-react'
import { BiDiText } from '../components/BiDiText'
import { Badge, ProgressBar, ProgressRing, SectionHeading } from '../components/UI'
import { ALL_LESSONS, CHAPTERS, getLessonById } from '../data/chapters'
import { useProgress } from '../lib/progress'
import {
  computeReadinessBreakdown,
  getChapterProgress,
  getExamFrequencyStats,
  getWeakestTopics,
  lessonForTopic,
} from '../lib/stats'
import { TOPIC_LABEL, type Lesson } from '../types'

function stripBackticks(value: string): string {
  return value.replace(/`/g, '')
}

function getReadinessCopy(score: number, hasStarted: boolean): { title: string; summary: string } {
  if (score >= 85) {
    return {
      title: 'Exam-Ready',
      summary: 'Strong mastery across lessons and quizzes — keep drilling timed past papers.',
    }
  }
  if (score >= 65) {
    return {
      title: 'Strong Momentum',
      summary: 'Solid command of core concepts — focus on past exams and remaining weak topics.',
    }
  }
  if (score >= 40) {
    return {
      title: 'Steady Progress',
      summary: 'Good progress — complete remaining lessons and clear your active mistakes.',
    }
  }
  if (hasStarted) {
    return {
      title: 'In Progress',
      summary: 'Great start — follow the structured chapters and test each concept with exam drills.',
    }
  }
  return {
    title: 'Ready to Begin',
    summary: 'Structured English syllabus terms paired with clear Arabic explanations, mind maps, Nov 2026 Midterm & past final walkthroughs, and interactive MIPS & Pipeline labs.',
  }
}

export default function Dashboard() {
  const { state, activeMistakesCount, isLessonComplete, toggleBookmark } = useProgress()

  useEffect(() => {
    document.title = 'Dashboard · CS331 Computer Architecture'
  }, [])

  const readiness = useMemo(() => computeReadinessBreakdown(state), [state])
  const weakestTopics = useMemo(() => getWeakestTopics(state, 4), [state])
  const examStats = useMemo(() => getExamFrequencyStats(), [])

  const completedCount = useMemo(
    () => ALL_LESSONS.filter((l) => isLessonComplete(l.id)).length,
    [isLessonComplete],
  )

  const resumeLesson = useMemo<Lesson | undefined>(() => {
    if (state.lastLessonId) {
      const found = getLessonById(state.lastLessonId)
      if (found) return found
    }
    return ALL_LESSONS.find((l) => !isLessonComplete(l.id)) ?? ALL_LESSONS[0]
  }, [state.lastLessonId, isLessonComplete])

  const bookmarkedLessons = useMemo(
    () =>
      state.bookmarks
        .map((id) => getLessonById(id))
        .filter((item): item is Lesson => Boolean(item)),
    [state.bookmarks],
  )

  const maxExamMarks = useMemo(
    () => (examStats.length > 0 ? Math.max(...examStats.map((s) => s.totalMarks), 1) : 1),
    [examStats],
  )

  const ch4PastMarks = useMemo(
    () =>
      Math.round(
        examStats
          .filter((s) => s.chapter === 4)
          .reduce((sum, s) => sum + s.totalMarks, 0),
      ),
    [examStats],
  )

  const hasStarted = completedCount > 0 || state.lastLessonId !== null
  const readinessCopy = getReadinessCopy(readiness.score, hasStarted)

  return (
    <div className="stack-lg">
      {/* 1. FCAI OS Atlas 2-Column Hero Study Command Center */}
      <section className="lesson-hero">
        <div
          className="bg-grid"
          style={{
            position: 'absolute',
            insetInlineEnd: 0,
            top: 0,
            width: 320,
            height: 230,
            opacity: 0.4,
            pointerEvents: 'none',
          }}
          aria-hidden
        />
        <div className="hero-split">
          <div className="stack" style={{ gap: 16 }}>
            <div className="row wrap" style={{ gap: 8 }}>
              <Badge tone="blue">
                <Cpu size={13} aria-hidden /> CS331 · Computer Architecture &amp; Organization · Dr. Ahmed Shawky Moussa
              </Badge>
              <Badge tone="emerald">Patterson &amp; Hennessy 5th Ed · Ch 1, Ch 2 &amp; Ch 4</Badge>
            </div>

            <div className="stack-sm" style={{ gap: 8 }}>
              <h1>
                {hasStarted
                  ? 'Welcome Back — Master CS331 with Exam-First Clarity'
                  : 'Master CS331 with Exam-First Clarity'}
              </h1>
              <p style={{ color: 'var(--ink-2)', fontSize: 16, lineHeight: 1.72 }}>
                {readinessCopy.summary}
              </p>
            </div>

            {/* Primary CTA Buttons */}
            <div className="row wrap" style={{ gap: 10 }}>
              {resumeLesson && (
                <Link to={archPath(`/lesson/${resumeLesson.id}`)} className="btn btn-primary">
                  <Play size={16} aria-hidden />
                  {hasStarted
                    ? `Resume: ${stripBackticks(resumeLesson.titleEn)}`
                    : `Start: ${stripBackticks(resumeLesson.titleEn)}`}
                </Link>
              )}

              <Link to={archPath('/exam/midterm-2026')} className="btn">
                <FileText size={16} aria-hidden /> Midterm Nov 2026
              </Link>

              {activeMistakesCount > 0 ? (
                <Link to={archPath('/simulator?mode=mistakes')} className="btn btn-rose">
                  <Flame size={16} aria-hidden /> Drill Active Mistakes ({activeMistakesCount})
                </Link>
              ) : (
                <Link to={archPath('/simulator?paper=midterm-2026')} className="btn btn-ghost">
                  <Timer size={16} aria-hidden /> Exam Simulator
                </Link>
              )}
            </div>
          </div>

          {/* Right: Circular Readiness Ring Panel */}
          <div className="hero-ring-panel">
            <div className="row between" style={{ gap: 12 }}>
              <div>
                <span className="eyebrow">Readiness Score</span>
                <h3 style={{ marginTop: 4 }}>{readinessCopy.title}</h3>
              </div>
              <ProgressRing value={readiness.score} size={86} stroke={6} sublabel="Ready" />
            </div>

            <div className="stack-sm" style={{ gap: 8 }}>
              <div className="hero-ring-row">
                <span className="muted">Completed Lessons</span>
                <strong style={{ fontFamily: 'var(--font-mono)' }}>
                  {completedCount} / {ALL_LESSONS.length}
                </strong>
              </div>
              <div className="hero-ring-row">
                <span className="muted">Quiz Mastery</span>
                <strong style={{ fontFamily: 'var(--font-mono)' }}>
                  {readiness.quizPct}%
                </strong>
              </div>
              <div className="hero-ring-row">
                <span className="muted">Active Mistakes</span>
                <strong
                  style={{
                    fontFamily: 'var(--font-mono)',
                    color: activeMistakesCount > 0 ? 'var(--rose)' : 'var(--emerald)',
                  }}
                >
                  {activeMistakesCount}
                </strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Midterm 2 Confirmed Blueprint Banner Card */}
      <section
        className="card card-pad stack"
        style={{
          borderTop: '4px solid var(--violet)',
          background: 'linear-gradient(180deg, var(--violet-soft) 0%, var(--surface) 44%)',
        }}
      >
        <div className="row between wrap" style={{ gap: 12 }}>
          <div className="stack-sm" style={{ gap: 6, flex: '1 1 380px' }}>
            <div className="row wrap" style={{ gap: 8 }}>
              <Badge tone="violet">
                <Flame size={13} aria-hidden /> Midterm 2 Confirmed · Saturday 2:30 PM
              </Badge>
              <Badge tone="blue">
                Ch 1 + Ch 2 + Ch 4 up to §4.7 (§4.1, §4.3 Black, §4.5, §4.7)
              </Badge>
            </div>
            <h2>Midterm 2 Confirmed Blueprint — Datapath &amp; Pipelining</h2>
          </div>

          <div className="row wrap" style={{ gap: 8 }}>
            <Link to={archPath('/lesson/c4-07-exam-playbook')} className="btn btn-primary btn-sm">
              <BookOpen size={15} aria-hidden /> Open Exam Playbook
            </Link>
            <Link to={archPath('/simulator?mode=midterm2')} className="btn btn-sm">
              <Timer size={15} aria-hidden /> Midterm 2 Mock
            </Link>
            <Link to={archPath('/simulator?mode=ch4')} className="btn btn-sm">
              <Target size={15} aria-hidden /> Ch 4 Focus Drill
            </Link>
          </div>
        </div>

        <div className="grid-3">
          <Link
            to={archPath('/chapter/4')}
            className="card card-pad-sm card-interactive stack-sm"
            style={{
              borderInlineStart: '4px solid var(--violet)',
              justifyContent: 'space-between',
            }}
          >
            <div className="stack-sm" style={{ gap: 6 }}>
              <div className="row wrap" style={{ gap: 6 }}>
                <Badge tone="violet">6 Core Lessons + Exam Playbook</Badge>
                {ch4PastMarks > 0 && (
                  <Badge tone="amber">{ch4PastMarks} Past-Final Marks</Badge>
                )}
              </div>
              <strong style={{ fontSize: 15.5, color: 'var(--ink)' }}>
                Chapter 4: Datapath &amp; Pipelining
              </strong>
              <p className="muted" style={{ fontSize: 13.5, lineHeight: 1.5 }}>
                §4.1, §4.3 (Black Data Lines), §4.5 Pipelining &amp; Hazards, §4.7 Forwarding &amp;
                Stalls (up to §4.7).
              </p>
            </div>
            <span
              className="row"
              style={{ gap: 6, fontSize: 13.5, fontWeight: 600, color: 'var(--violet)' }}
            >
              <BookOpen size={14} aria-hidden /> Open Chapter 4 <ArrowRight size={14} aria-hidden />
            </span>
          </Link>

          <Link
            to={archPath('/labs?tab=pipeline')}
            className="card card-pad-sm card-interactive stack-sm"
            style={{
              borderInlineStart: '4px solid var(--accent)',
              justifyContent: 'space-between',
            }}
          >
            <div className="stack-sm" style={{ gap: 6 }}>
              <div className="row wrap" style={{ gap: 6 }}>
                <Badge tone="blue">
                  <Cpu size={12} aria-hidden /> 3 Interactive Labs
                </Badge>
              </div>
              <strong style={{ fontSize: 15.5, color: 'var(--ink)' }}>
                Interactive Datapath &amp; Pipeline Lab
              </strong>
              <p className="muted" style={{ fontSize: 13.5, lineHeight: 1.5 }}>
                Black Datapath Tracer, Single-Cycle vs. Pipelined &amp; Forwarding/Stall Lab
              </p>
            </div>
            <span
              className="row"
              style={{ gap: 6, fontSize: 13.5, fontWeight: 600, color: 'var(--accent)' }}
            >
              <Cpu size={14} aria-hidden /> Launch Pipeline Lab <ArrowRight size={14} aria-hidden />
            </span>
          </Link>

          <Link
            to={archPath('/simulator?mode=midterm2')}
            className="card card-pad-sm card-interactive stack-sm"
            style={{
              borderInlineStart: '4px solid var(--emerald)',
              justifyContent: 'space-between',
            }}
          >
            <div className="stack-sm" style={{ gap: 6 }}>
              <div className="row wrap" style={{ gap: 6 }}>
                <Badge tone="emerald">
                  <Timer size={12} aria-hidden /> Timed 25-Min Crunch
                </Badge>
              </div>
              <strong style={{ fontSize: 15.5, color: 'var(--ink)' }}>
                Midterm 2 Mock Exam (Ch 1, 2 &amp; 4)
              </strong>
              <p className="muted" style={{ fontSize: 13.5, lineHeight: 1.5 }}>
                Timed 25-min Crunch Exam + Ch 4 Focus Drill
              </p>
            </div>
            <span
              className="row"
              style={{ gap: 6, fontSize: 13.5, fontWeight: 600, color: 'var(--emerald)' }}
            >
              <Timer size={14} aria-hidden /> Start Mock Exam <ArrowRight size={14} aria-hidden />
            </span>
          </Link>
        </div>

        <div
          className="card-pad-sm"
          style={{
            borderRadius: 12,
            border: '1px solid var(--amber-border)',
            background: 'var(--amber-soft)',
            fontSize: 14.5,
            color: 'var(--ink)',
          }}
        >
          <BiDiText
            text="تنبيه نطاق Midterm 2: الفصل الرابع معانا لحد §4.7 بس — يعني §4.1 و §4.3 بالخطوط السوداء بس و §4.5 و §4.7. الخطوط الزرقاء للـ Control في §4.3، وأقسام §4.2 و §4.4 و §4.6 و §4.8 و §4.9+، وكمان §2.8 و §2.9 **محذوفة بالكامل**."
            block
          />
        </div>
      </section>

      {/* 3. Nov 14, 2026 Midterm Blueprint Card */}
      <section
        className="card card-pad stack"
        style={{
          borderTop: '4px solid var(--rose)',
          background:
            'linear-gradient(180deg, var(--rose-soft) 0%, var(--surface) 44%)',
        }}
      >
        <div className="row between wrap" style={{ gap: 12 }}>
          <div className="stack-sm" style={{ gap: 6, flex: '1 1 380px' }}>
            <div className="row wrap" style={{ gap: 8 }}>
              <Badge tone="rose">
                <Flame size={13} aria-hidden /> Latest Exam Blueprint
              </Badge>
              <Badge tone="amber">Nov 14, 2026 · Open Book · 20 Marks (22 sum)</Badge>
            </div>
            <h2>Nov 14, 2026 Midterm Blueprint — Dr. Ahmed Shawky Moussa</h2>
            <div style={{ fontSize: 15.5, color: 'var(--ink-2)' }}>
              <BiDiText
                text="فهم هيكل الامتحان ده بيوفر عليك ساعات: 82% من الورقة جت كسلسلة واحدة مترابطة على التزامن الذري `ll`/`sc`، والـ 18% الباقية على مفارقة الأداء الكلاسيكية (`IC↓` / `CPI↑`) في Chapter 1."
                block
              />
            </div>
          </div>

          <div className="row wrap" style={{ gap: 8 }}>
            <Link to={archPath('/simulator?paper=midterm-2026')} className="btn btn-primary btn-sm">
              <Timer size={15} aria-hidden /> Take Timed Exam
            </Link>
            <Link to={archPath('/exam/midterm-2026')} className="btn btn-sm">
              <FileText size={15} aria-hidden /> Full Paper &amp; Solution
            </Link>
          </div>
        </div>

        <div className="grid-2">
          <div
            className="card card-pad-sm stack-sm"
            style={{ borderInlineStart: '4px solid var(--violet)', justifyContent: 'space-between' }}
          >
            <div className="stack-sm">
              <div className="row between wrap" style={{ gap: 8 }}>
                <strong>Atomic Synchronization Chain: Q1a → Q1b → Q2 → Q3</strong>
                <Badge tone="violet">18 marks · 82%</Badge>
              </div>
              <div style={{ fontSize: 15, color: 'var(--ink-2)' }}>
                <BiDiText
                  text="تعديل `A[2]` في مصفوفة على Multicore باستخدام `ll`/`sc` (`$9`, `$12`)، ثم إثبات احتياج نفس الكود على Uniprocessor Multi-Process، ثم التحويل العكسي لـ C، وأخيراً تشفير الـ 4 تعليمات مع Branch سالب (`imm = -4 = 0xFFFC`)."
                  block
                />
              </div>
            </div>
            <div>
              <Link to={archPath('/lesson/c2-07-sync-ll-sc')} className="btn btn-sm">
                Study ll / sc Lesson <ArrowRight size={14} aria-hidden />
              </Link>
            </div>
          </div>

          <div
            className="card card-pad-sm stack-sm"
            style={{ borderInlineStart: '4px solid var(--accent)', justifyContent: 'space-between' }}
          >
            <div className="stack-sm">
              <div className="row between wrap" style={{ gap: 8 }}>
                <strong>Performance Paradox: Q4 IC↓ / CPI↑</strong>
                <Badge tone="blue">4 marks · 18%</Badge>
              </div>
              <div style={{ fontSize: 15, color: 'var(--ink-2)' }}>
                <BiDiText
                  text="كومبايلر جديد خفّض `IC` بنسبة 40% (`0.60×`) لكن زمن التنفيذ نزل فقط من `20 s` إلى `16.8 s` (`0.84×`) — المطلوب إثبات ارتفاع الـ `CPI` بنسبة `+40%` وتفسير السبب المعماري."
                  block
                />
              </div>
            </div>
            <div>
              <Link to={archPath('/lesson/c1-03-performance')} className="btn btn-sm">
                Study CPU Equation <ArrowRight size={14} aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Dynamic Chapter Cards Grid */}
      <section className="stack">
        <SectionHeading
          eyebrow="Complete Syllabus Track"
          title="Course Chapters (Chapter 1, Chapter 2 & Chapter 4)"
          subtitle="Structured in the exact sequence of Patterson & Hennessy 5th Ed with interactive mind maps and exam-calibrated quizzes."
        />

        <div className="grid-3">
          {CHAPTERS.map((chapter) => {
            const prog = getChapterProgress(chapter.number, state)
            const tone =
              chapter.number === 1 ? 'blue' : chapter.number === 2 ? 'emerald' : 'violet'
            const borderColor =
              chapter.number === 1
                ? 'var(--accent)'
                : chapter.number === 2
                  ? 'var(--emerald)'
                  : 'var(--violet)'

            return (
              <article
                key={chapter.number}
                className="card card-pad stack"
                style={{
                  justifyContent: 'space-between',
                  borderTop: `4px solid ${borderColor}`,
                }}
              >
                <div className="stack-sm">
                  <div className="row between wrap" style={{ gap: 8 }}>
                    <div className="row wrap" style={{ gap: 6 }}>
                      <Badge tone={tone}>Chapter {String(chapter.number).padStart(2, '0')}</Badge>
                      {chapter.number === 2 ? (
                        <Badge tone="amber">Excludes §§2.8 &amp; 2.9</Badge>
                      ) : chapter.number === 4 ? (
                        <Badge tone="violet">§4.1, §4.3 Black, §4.5, §4.7 (Excl. §4.8+)</Badge>
                      ) : (
                        <Badge tone="blue">Complete (§1.1–§1.11)</Badge>
                      )}
                    </div>
                    <Badge tone={prog.completed === prog.total && prog.total > 0 ? 'emerald' : 'default'}>
                      {prog.completed} / {prog.total} Completed
                    </Badge>
                  </div>

                  <div>
                    <h3 style={{ marginBottom: 4 }}>
                      <Link to={archPath(`/chapter/${chapter.number}`)}>{chapter.titleEn}</Link>
                    </h3>
                  </div>

                  <div style={{ fontSize: 15, color: 'var(--ink-2)' }}>
                    <BiDiText text={chapter.subtitle} block />
                  </div>

                  <ProgressBar
                    value={prog.completed}
                    max={prog.total}
                    label="Chapter progress"
                    showPercent
                    tone={tone}
                  />

                  {/* Quick Lesson Links */}
                  <div className="stack-sm" style={{ gap: 6, marginTop: 4 }}>
                    {chapter.lessons.map((lesson) => {
                      const done = isLessonComplete(lesson.id)
                      const lessonTitleEn = stripBackticks(lesson.titleEn)
                      return (
                        <Link
                          key={lesson.id}
                          to={archPath(`/lesson/${lesson.id}`)}
                          className="row between"
                          style={{
                            padding: '8px 12px',
                            borderRadius: 10,
                            border: '1px solid var(--border)',
                            background: done ? 'var(--emerald-soft)' : 'var(--surface-2)',
                            fontSize: 14,
                            gap: 10,
                          }}
                          title={lessonTitleEn}
                        >
                          <span className="row" style={{ gap: 8, minWidth: 0 }}>
                            {done ? (
                              <CheckCircle2
                                size={16}
                                color="var(--emerald)"
                                style={{ flexShrink: 0 }}
                                aria-hidden
                              />
                            ) : (
                              <span
                                style={{
                                  fontFamily: 'var(--font-mono)',
                                  fontSize: 12.5,
                                  fontWeight: 700,
                                  color: 'var(--accent)',
                                  flexShrink: 0,
                                }}
                              >
                                {String(lesson.order).padStart(2, '0')}
                              </span>
                            )}
                            <span
                              style={{
                                whiteSpace: 'nowrap',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                fontWeight: 500,
                              }}
                            >
                              {lessonTitleEn}
                            </span>
                          </span>

                          {lesson.examBadges.some((b) => b.includes('2026')) && (
                            <Badge tone="rose">2026</Badge>
                          )}
                        </Link>
                      )
                    })}
                  </div>
                </div>

                <div className="row between" style={{ paddingTop: 6 }}>
                  <span className="muted" style={{ fontSize: 'var(--text-xs)' }}>
                    Mind Map + {chapter.lessons.length} Lessons
                  </span>
                  <Link
                    to={archPath(`/chapter/${chapter.number}`)}
                    className={
                      chapter.number === 1
                        ? 'btn btn-primary btn-sm'
                        : chapter.number === 2
                          ? 'btn btn-emerald btn-sm'
                          : 'btn btn-sm'
                    }
                    style={
                      chapter.number === 4
                        ? {
                            background: 'var(--violet)',
                            borderColor: 'var(--violet)',
                            color: 'var(--btn-primary-ink)',
                          }
                        : undefined
                    }
                  >
                    <BookOpen size={15} aria-hidden /> Open Chapter {chapter.number}{' '}
                    <ArrowRight size={14} aria-hidden />
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      {/* 4. Focus Next (Weakest Topics) & Exam Marks Weight Evidence */}
      <section className="grid-2">
        {/* Focus Next */}
        <div className="card card-pad stack">
          <div className="row between wrap" style={{ gap: 8 }}>
            <div className="row" style={{ gap: 8 }}>
              <Target size={20} color="var(--rose)" aria-hidden />
              <div>
                <h3 style={{ fontSize: 'var(--text-lg)' }}>Focus Next</h3>
                <p className="muted" style={{ fontSize: 'var(--text-xs)' }}>
                  Ranked by lowest accuracy, active mistakes, and official exam weight
                </p>
              </div>
            </div>
            <Link to={archPath('/reference?tab=mistakes')} className="btn btn-ghost btn-sm">
              Mistake Notebook
            </Link>
          </div>

          <div className="stack-sm">
            {weakestTopics.map((topic) => {
              const targetLessonId = lessonForTopic(topic.topic)
              const isUntested = topic.answered === 0

              return (
                <div
                  key={topic.topic}
                  className="card-pad-sm"
                  style={{
                    borderRadius: 12,
                    border: '1px solid var(--border)',
                    background: 'var(--surface-2)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                  }}
                >
                  <div className="row between wrap" style={{ gap: 8 }}>
                    <strong style={{ fontSize: 15, flex: 1 }}>
                      {TOPIC_LABEL[topic.topic]}
                    </strong>
                    <Badge
                      tone={
                        topic.chapter === 1 ? 'blue' : topic.chapter === 2 ? 'emerald' : 'violet'
                      }
                    >
                      Chapter {topic.chapter}
                    </Badge>
                  </div>

                  <div className="row between wrap" style={{ gap: 8 }}>
                    <div className="row wrap" style={{ gap: 6 }}>
                      {isUntested ? (
                        <Badge tone="amber">Untested · High-Yield</Badge>
                      ) : (
                        <Badge tone={(topic.accuracy ?? 0) >= 70 ? 'emerald' : 'rose'}>
                          Accuracy {topic.accuracy}% ({topic.correct}/{topic.answered})
                        </Badge>
                      )}
                      {topic.unresolvedMistakes > 0 && (
                        <Badge tone="rose">
                          <AlertTriangle size={12} aria-hidden /> {topic.unresolvedMistakes}{' '}
                          {topic.unresolvedMistakes === 1 ? 'mistake' : 'mistakes'}
                        </Badge>
                      )}
                    </div>

                    {targetLessonId && (
                      <Link to={archPath(`/lesson/${targetLessonId}`)} className="btn btn-sm btn-primary">
                        Study Lesson <ArrowRight size={14} aria-hidden />
                      </Link>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Exam Marks Weight Evidence (2009–2026) */}
        <div className="card card-pad stack">
          <div className="row between wrap" style={{ gap: 8 }}>
            <div className="row" style={{ gap: 8 }}>
              <BarChart3 size={20} color="var(--accent)" aria-hidden />
              <div>
                <h3 style={{ fontSize: 'var(--text-lg)' }}>
                  Exam Marks Weight (2009–2026)
                </h3>
                <p className="muted" style={{ fontSize: 'var(--text-xs)' }}>
                  Highest-frequency topics across Dr. Ahmed Shawky Moussa&apos;s official papers
                </p>
              </div>
            </div>
            <Link to={archPath('/exams')} className="btn btn-ghost btn-sm">
              All Exams
            </Link>
          </div>

          <div className="stack-sm">
            {examStats.slice(0, 8).map((item) => {
              const widthPct = Math.max(8, Math.round((item.totalMarks / maxExamMarks) * 100))
              const targetLessonId = lessonForTopic(item.topic)

              return (
                <div key={item.topic} className="stack-sm" style={{ gap: 5 }}>
                  <div className="row between wrap" style={{ gap: 8, fontSize: 14 }}>
                    <span className="row wrap" style={{ gap: 6, flex: 1, minWidth: 0 }}>
                      {targetLessonId ? (
                        <Link
                          to={archPath(`/lesson/${targetLessonId}`)}
                          style={{ fontWeight: 600, color: 'var(--ink)' }}
                        >
                          {TOPIC_LABEL[item.topic]}
                        </Link>
                      ) : (
                        <strong style={{ fontWeight: 600 }}>
                          {TOPIC_LABEL[item.topic]}
                        </strong>
                      )}
                      {item.hasMidterm2026 && <Badge tone="rose">Nov 2026</Badge>}
                      {item.chapter === 4 && <Badge tone="violet">Ch 4 · Mid 2</Badge>}
                    </span>

                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 13,
                        fontWeight: 700,
                        color: item.chapter === 4 ? 'var(--violet)' : 'var(--accent)',
                        flexShrink: 0,
                      }}
                    >
                      {item.totalMarks} pts · {item.questionCount}Q
                    </span>
                  </div>

                  <div className="progress-track light" style={{ height: 9 }}>
                    <div
                      className="progress-fill"
                      style={{
                        width: `${widthPct}%`,
                        background: item.hasMidterm2026
                          ? 'linear-gradient(90deg, var(--rose), var(--violet))'
                          : item.chapter === 4
                            ? 'linear-gradient(90deg, var(--violet), var(--accent))'
                            : 'linear-gradient(90deg, var(--accent), #38bdf8)',
                      }}
                    />
                  </div>

                  <div className="muted" style={{ fontSize: 12.5 }}>
                    <GraduationCap size={12} style={{ verticalAlign: 'middle', marginInlineEnd: 4 }} aria-hidden />
                    Years:{' '}
                    <span style={{ fontFamily: 'var(--font-mono)' }}>
                      {item.years.join(', ')}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 5. Saved Bookmarks Section */}
      <section className="card card-pad stack">
        <div className="row between wrap" style={{ gap: 10 }}>
          <div className="row" style={{ gap: 8 }}>
            <Bookmark size={20} color="var(--amber)" aria-hidden />
            <div>
              <h3 style={{ fontSize: 'var(--text-lg)' }}>Saved Bookmarks</h3>
              <p className="muted" style={{ fontSize: 'var(--text-xs)' }}>
                Pin any key or challenging lesson for one-click exam-night review
              </p>
            </div>
          </div>
          <Badge tone={bookmarkedLessons.length > 0 ? 'amber' : 'default'}>
            {bookmarkedLessons.length} saved
          </Badge>
        </div>

        {bookmarkedLessons.length > 0 ? (
          <div className="grid-3">
            {bookmarkedLessons.map((lesson) => {
              const titleEn = stripBackticks(lesson.titleEn)
              return (
                <div
                  key={lesson.id}
                  className="card card-pad-sm stack-sm"
                  style={{
                    background: 'var(--surface-2)',
                    justifyContent: 'space-between',
                  }}
                >
                  <div className="stack-sm" style={{ gap: 6 }}>
                    <div className="row between" style={{ gap: 6 }}>
                      <Badge
                        tone={
                          lesson.chapter === 1
                            ? 'blue'
                            : lesson.chapter === 2
                              ? 'emerald'
                              : 'violet'
                        }
                      >
                        Chapter {lesson.chapter} · Lesson {String(lesson.order).padStart(2, '0')}
                      </Badge>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        style={{ padding: '4px 8px', color: 'var(--rose)' }}
                        onClick={() => toggleBookmark(lesson.id)}
                        aria-label={`Remove ${titleEn} from bookmarks`}
                        title="Remove bookmark"
                      >
                        <BookmarkX size={15} aria-hidden />
                      </button>
                    </div>
                    <strong style={{ fontSize: 15 }}>{titleEn}</strong>
                    <span className="muted" style={{ fontSize: 'var(--text-xs)' }}>
                      ~{lesson.minutes} min · {lesson.quiz.length} Quiz Qs
                    </span>
                  </div>

                  <Link to={archPath(`/lesson/${lesson.id}`)} className="btn btn-sm btn-primary">
                    Open Lesson <ArrowRight size={14} aria-hidden />
                  </Link>
                </div>
              )
            })}
          </div>
        ) : (
          <div
            className="row between wrap"
            style={{
              padding: '14px 16px',
              borderRadius: 12,
              background: 'var(--surface-2)',
              border: '1px dashed var(--border-strong)',
              gap: 12,
            }}
          >
            <div className="row" style={{ gap: 10 }}>
              <Sparkles size={18} color="var(--amber)" aria-hidden />
              <span className="muted" style={{ fontSize: 14.5 }}>
                No saved bookmarks yet — click <strong style={{ color: 'var(--ink)' }}>Bookmark</strong>{' '}
                inside any lesson or chapter card to pin it here for quick review.
              </span>
            </div>
            <Link to={archPath('/lesson/c2-07-sync-ll-sc')} className="btn btn-sm">
              Try with ll / sc Lesson
            </Link>
          </div>
        )}
      </section>
    </div>
  )
}
