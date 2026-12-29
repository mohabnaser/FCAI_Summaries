import { useEffect, useMemo, useState, type CSSProperties } from 'react'
import { Link, useParams } from 'react-router-dom'
import { archPath } from '../paths'
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
  GraduationCap,
  ListChecks,
  Sparkles,
  Target,
} from 'lucide-react'
import { BiDiText } from '../components/BiDiText'
import { Blocks } from '../components/Blocks'
import { Quiz } from '../components/Quiz'
import { Badge, EmptyState, type BadgeTone } from '../components/UI'
import { ALL_LESSONS, getLessonById } from '../data/chapters'
import { useProgress } from '../lib/progress'
import type { Difficulty, Lesson } from '../types'

const DIFF_META: Record<Difficulty, { label: string; tone: BadgeTone }> = {
  easy: { label: 'Foundational', tone: 'emerald' },
  medium: { label: 'Intermediate', tone: 'blue' },
  hard: { label: 'Advanced', tone: 'amber' },
  exam: { label: 'High-Yield Exam', tone: 'violet' },
}

const ANCHOR_LABEL_EN: Record<string, string> = {
  // Chapter 1
  'c101-map': 'Lesson Map',
  'c101-classes': 'Computer Classes',
  'c101-layers': 'From C to Binary',
  'c101-five': 'Five Components & ISA',
  'c101-memory': 'Memory & Frame Buffer',
  'c101-example': 'Worked Ex 1.4',

  'c102-map': 'Lesson Map',
  'c102-ideas': '8 Great Ideas',
  'c102-locality': 'Locality (Exam Focus)',
  'c102-wafer': 'Silicon Chips & Yield',
  'c102-formulas': 'Yield & Cost Equations',
  'c102-ex110': 'Worked Ex 1.10',

  'c103-map': 'Lesson Map',
  'c103-metrics': 'Response Time vs Throughput',
  'c103-iron-law': 'Iron Law + 2013 Q3',
  'c103-weighted-cpi': 'Weighted Average CPI',
  'c103-hero-2026': 'Midterm 2026 Q4',
  'c103-hero-2017': 'Final 2017 Q3',

  'c104-map': 'Lesson Map',
  'c104-wall': 'The Power Wall',
  'c104-formula': 'Dynamic Power Equation',
  'c104-ex18': 'Power & Ex 1.8',
  'c104-multicore': 'Shift to Multicores',
  'c104-ex115': 'Worked Ex 1.15 (Overhead)',

  'c105-map': 'Lesson Map',
  'c105-law': "Amdahl's Law & Ceiling",
  'c105-traps': 'Wording Trap Matrix',
  'c105-ex2009': 'Final 2009 Q1',
  'c105-ex2013': 'Final 2013 Q1 & Q2',
  'c105-backwards': 'Reverse Amdahl (Ex 1.13)',

  'c106-map': 'Lesson Map',
  'c106-spec': 'SPEC CPU2006 & GeoMean',
  'c106-specpower': 'SPECpower & Energy',
  'c106-fallacies': '5 Fallacies & Pitfalls',
  'c106-mips': 'The MIPS Rating Pitfall',
  'c106-examples': 'Worked Ex 1.11 & 1.12',

  // Chapter 2
  'c201-map': 'Lesson Map',
  'c201-principles': '3 MIPS Design Principles',
  'c201-arith': 'Arithmetic Operations',
  'c201-regs': '32 MIPS Registers',
  'c201-memory': 'Memory & Byte Addressing',
  'c201-endian': 'Big vs Little Endian',

  'c202-map': 'Lesson Map',
  'c202-hex': 'Binary ↔ Hex Conversion',
  'c202-twos': "Two's Complement",
  'c202-ext': 'Sign vs Zero Extension',
  'c202-overflow': 'Overflow & add vs addu',

  'c203-map': 'Encoding Map',
  'c203-formats': 'R / I / J Formats',
  'c203-opcodes': 'Opcode & Funct Table',
  'c203-traps': 'Field Order Traps',
  'c203-worked': 'Worked Exam Problems',
  'c203-decode': 'Reverse Decoding & Ex 2.18',

  'c204-map': 'Lesson Map',
  'c204-shifts': 'Shifts (sll / srl / sra)',
  'c204-bitwise': 'Bitwise AND / OR / NOR',
  'c204-mask': 'Bit-Field Masking',
  'c204-worked': 'Textbook Ex 2.19–2.22',

  'branches-jumps': 'Branches & Jumps',
  'slt-bounds': 'slt & Unsigned Bounds',
  'basic-blocks-switch': 'Basic Blocks & Switch',
  'hero-2011': 'Final 2011 Q1–Q3',
  'reverse-playbook': 'Reverse MIPS → C',
  'hero-2009': 'Final 2009 Q5',

  'const-32bit': '32-Bit Constants (lui + ori)',
  'addressing-5': '5 Addressing Modes',
  'branch-math': 'Branch Offset Math',
  'jump-math': 'Pseudodirect Jump Math',
  'hero-2017-q1': 'Final 2017 Q1a/b',

  'data-race': 'Why lw + sw Fails (Data Race)',
  'll-sc-hw': 'Hardware ll / sc Mechanism',
  'spin-lock': 'Atomic Swap & Spin Lock',
  'uniprocessor-proof': 'Nov 2026 Q1b (Uniprocessor)',
  'nov-2026-chain': 'Full Nov 2026 Chain (Q1–Q3)',

  'arrays-vs-pointers': 'Arrays vs Pointers (2017 Q2)',
  'locality-cache': 'Cache Locality',
  'translation-pipeline': 'Translation Pipeline',
  'real-isas': 'MIPS vs ARM vs x86',
  'ch2-fallacies': 'Chapter 2 Fallacies',

  // Chapter 4
  'c401-goals': 'Learning Goals',
  'c401-map': 'Lesson Map',
  'c401-subset': 'Core Subset & First Steps',
  'c401-flow': 'ALU & Class Divergence',
  'c401-muxes': 'Why Multiplexors Are Needed',
  'c401-background': 'Diagram Background (§4.2)',
  'c401-recipe': 'Exam Recipe',
  'c401-ex41': 'Worked Example: Block Classification',

  'c402-goals': 'Learning Goals',
  'c402-map': 'Lesson Map',
  'c402-fetch': 'Step 1: Fetch',
  'c402-rtype': 'Step 2: R-Type',
  'c402-mem': 'Step 3: Load & Store',
  'c402-branch': 'Step 4: Branch (beq)',
  'c402-combined': 'Step 5: Combined Datapath',
  'c402-interactive': 'Interactive Datapath Tracer',
  'c402-recipe': 'Exam Recipe',
  'c402-2017-q1': 'Example 1: Shift Left 2',
  'c402-2009-q3': 'Example 2: Next-PC Muxes',
  'c402-ex47': 'Example 3: Critical Path',

  'c403-map': 'Lesson Map',
  'c403-laundry': 'The Laundry Analogy',
  'c403-stages': '5 MIPS Pipeline Stages',
  'c403-timing': 'Cycle Time & Timing Formula',
  'c403-paradox': 'Throughput vs. Latency',
  'c403-isa': 'MIPS ISA & Pipelining',
  'c403-recipe': 'Exam Recipe',
  'c403-examples': 'Worked Examples',

  'c404-map': 'Lesson Map',
  'c404-overview': 'The 3 Hazard Classes',
  'c404-structural': 'Structural Hazards',
  'c404-forwarding': 'Data Hazards & Forwarding',
  'c404-load-use': 'Load-Use Hazard & Stalls',
  'c404-scheduling': 'Code Scheduling (13 → 11)',
  'c404-control': 'Control Hazards (§4.5)',
  'c404-recipe': 'Exam Recipe',
  'c404-examples': 'Worked Examples',

  'c405-goals': 'Learning Goals',
  'c405-map': 'Lesson Map',
  'c405-trace': 'Classic 5-Instruction Trace',
  'c405-distance': 'Distance Rule & RAW Only',
  'c405-unit': 'Forwarding Unit & Muxes',
  'c405-double': 'Double Data Hazard',
  'c405-alusrc': 'ALUSrc Mux Placement',
  'c405-recipe': 'Exam Recipe',
  'c405-examples': 'Worked Examples',
  'c405-mistakes': 'Common Mistakes',

  'c406-goals': 'Learning Goals',
  'c406-map': 'Lesson Map',
  'c406-load-use': 'Why Load-Use Must Stall',
  'c406-hdu': 'Hazard Detection Unit',
  'c406-three-actions': 'The 3 Stall Actions',
  'c406-lab': 'Interactive Timing Lab',
  'c406-recipe': 'Cycle-Counting Exam Recipe',
  'c406-ex-2009': 'Example 1: Final 2009 Q4',
  'c406-ex-2011': 'Example 2: Final 2011 Q6 & Q7',
  'c406-ex-ph': 'Example 3: 4e Ex 4.12 & 5e Ex 4.9',
  'c406-mistakes': 'Common Mistakes',

  'c402b-map': 'Lesson Map',
  'c402b-alu-ctrl': 'Two-Level ALU Control',
  'c402b-main-ctrl': '9-Signal Main Control (Fig. 4.18)',
  'c402b-decoder-lab': 'Interactive Control Word Decoder',
  'c402b-jump': 'Adding Jump (Fig. 4.24)',
  'c402b-multicycle': 'Why Not Single-Cycle? & Multicycle',
  'c402b-examples': 'Worked Exam Problems',

  'c404b-map': 'Lesson Map',
  'c404b-regs': 'The 4 Pipeline Registers',
  'c404b-wreg-bug': 'The Famous Write-Reg Bug',
  'c404b-ctrl': 'Staged Control (EX / M / WB)',
  'c404b-sw': 'Smart SW: Scheduling & Unrolling',
  'c404b-examples': 'Dr. Moussa Worked Exercises',

  'c408-map': 'Lesson Map',
  'c408-early-id': 'Early Branch in ID (3 → 1)',
  'c408-branch-raw': 'Branch Data Hazards in ID',
  'c408-dynamic': '1-Bit vs 2-Bit Predictors',
  'c408-sim': 'Interactive Branch Predictor Lab',
  'c408-delayed-adv': 'Delayed Branch, BTB & Advanced',
  'c408-examples': 'Worked Examples (Ex 4.16)',

  'c409-map': 'Lesson Map',
  'c409-terminology': 'Exceptions vs. Interrupts',
  'c409-mips-hw': 'EPC, Cause & Vectored Interrupts',
  'c409-pipe-flush': 'Flushing in a Pipeline (Fig. 4.66)',
  'c409-multi-precise': 'Simultaneous & Precise Exceptions',
  'c409-example': 'Worked Overflow Trace (Fig. 4.67)',

  'c407-goals': 'Playbook Goals',
  'c407-map': '7-Pattern Map',
  'c407-p1': '1. Datapath Critique',
  'c407-p2': '2. Critical Path Latency',
  'c407-p3': '3. Pipeline Timing & Speedup',
  'c407-p4': '4. Hazard Audit & Fixes',
  'c407-p5': '5. Diagrams & Cycle Count',
  'c407-p6': '6. Load-Use & Scheduling',
  'c407-p7': '7. Forwarding & Stall Logic',
  'c407-review': 'Last 10-Min Review',
  'c407-traps': 'Common Mistakes',

  // Chapter 5
  'c501-map': 'Lesson Map',
  'c501-illusion': 'The Large & Fast Illusion',
  'c501-locality': 'Temporal vs. Spatial Locality',
  'c501-terms': 'Hierarchy Terms & AMAT',
  'c501-radii-ex': 'Dr. Moussa: 1M-Radii Exercise',
  'c501-exam-code': 'Past Finals: Locality C Programs',

  'c502-map': 'Lesson Map',
  'c502-overview': '4 Technologies: 1997 vs 2012',
  'c502-sram-dram': 'SRAM vs. DRAM & DDR4 Tricks',
  'c502-flash': 'Flash Memory & Wear Leveling',
  'c502-disk': 'Magnetic Disk & Access Time',
  'c502-examples': 'Worked Calculations',

  'c503-map': 'Lesson Map',
  'c503-layout': 'Row-Major vs. Column-Major',
  'c503-eggs': 'Unit Stride & Egg-Carton Cache',
  'c503-interchange': 'Loop Interchange (i-j-k vs i-k-j)',
  'c503-blocking': 'Cache Blocking / Tiling (§5.14)',
  'c503-lab': 'Interactive Cache Locality Lab',
  'c503-examples': 'Worked Examples (P&H Ex 5.1)',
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

function getAnchorLabelEn(lesson: Lesson, anchorId: string, fallback: string): string {
  if (ANCHOR_LABEL_EN[anchorId]) return ANCHOR_LABEL_EN[anchorId]
  const matchingBlock = lesson.blocks.find((b) => b.id === anchorId)
  if (matchingBlock && matchingBlock.kind === 'concept' && matchingBlock.titleEn) {
    return matchingBlock.titleEn
  }
  return fallback
}

export default function LessonPage() {
  const { id } = useParams<{ id: string }>()
  const lesson = id ? getLessonById(id) : undefined
  const {
    isLessonComplete,
    isBookmarked,
    markLessonComplete,
    toggleBookmark,
    setLastLesson,
  } = useProgress()

  const navAnchors = useMemo(() => {
    if (!lesson) return []
    return [
      ...lesson.anchors.map((a) => ({
        id: a.id,
        label: getAnchorLabelEn(lesson, a.id, a.label),
      })),
      { id: 'lesson-takeaways', label: 'Key Takeaways' },
      { id: 'lesson-quiz', label: `Exam Practice (${lesson.quiz.length})` },
    ]
  }, [lesson])

  const [activeAnchorState, setActiveAnchorState] = useState<{
    lessonId: string
    anchorId: string
  } | null>(null)

  const activeAnchor =
    lesson && activeAnchorState?.lessonId === lesson.id
      ? activeAnchorState.anchorId
      : (lesson?.anchors[0]?.id ?? 'lesson-takeaways')

  useEffect(() => {
    if (!lesson) {
      document.title = 'Lesson Not Found · CS331'
      return
    }
    setLastLesson(lesson.id)
    document.title = `${stripBackticks(lesson.titleEn)} · Chapter ${lesson.chapter} · CS331`
  }, [lesson, setLastLesson])

  useEffect(() => {
    if (!lesson || navAnchors.length === 0) return
    if (typeof IntersectionObserver === 'undefined') return

    const elements = navAnchors
      .map((a) => document.getElementById(a.id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (elements.length === 0) return

    const currentLessonId = lesson.id
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]?.target.id) {
          setActiveAnchorState({ lessonId: currentLessonId, anchorId: visible[0].target.id })
        }
      },
      {
        rootMargin: '-110px 0px -60% 0px',
        threshold: 0.05,
      },
    )

    for (const el of elements) {
      observer.observe(el)
    }

    return () => observer.disconnect()
  }, [lesson, navAnchors])

  const { prevLesson, nextLesson } = useMemo(() => {
    if (!lesson) return { prevLesson: undefined, nextLesson: undefined }
    const idx = ALL_LESSONS.findIndex((item) => item.id === lesson.id)
    return {
      prevLesson: idx > 0 ? ALL_LESSONS[idx - 1] : undefined,
      nextLesson: idx >= 0 && idx < ALL_LESSONS.length - 1 ? ALL_LESSONS[idx + 1] : undefined,
    }
  }, [lesson])

  if (!lesson) {
    return (
      <div className="reading-studio" style={{ paddingBlock: 24 }}>
        <EmptyState
          icon={<BookOpen size={26} />}
          title="Lesson Not Found"
          description="Check the URL or pick a lesson from Chapter 1, Chapter 2, Chapter 4, or Chapter 5."
          action={
            <div className="row wrap" style={{ justifyContent: 'center', gap: 10 }}>
              <Link to={archPath('/')} className="btn btn-primary">
                Back to Dashboard
              </Link>
              <Link to={archPath('/chapter/1')} className="btn">
                Chapter 1
              </Link>
              <Link to={archPath('/chapter/2')} className="btn">
                Chapter 2
              </Link>
              <Link to={archPath('/chapter/4')} className="btn">
                Chapter 4
              </Link>
              <Link to={archPath('/chapter/5')} className="btn">
                Chapter 5
              </Link>
            </div>
          }
        />
      </div>
    )
  }

  const completed = isLessonComplete(lesson.id)
  const bookmarked = isBookmarked(lesson.id)
  const diff = DIFF_META[lesson.difficulty]
  const titleEn = stripBackticks(lesson.titleEn)

  function jumpToAnchor(anchorId: string) {
    if (lesson) {
      setActiveAnchorState({ lessonId: lesson.id, anchorId })
    }
    const target = document.getElementById(anchorId)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="reading-studio stack-lg">
      {/* FCAI OS Atlas Signature Gradient Lesson Hero */}
      <header className="lesson-hero stack-sm" style={{ gap: 16 }}>
        <div
          className="bg-grid"
          style={{
            position: 'absolute',
            insetInlineEnd: 0,
            top: 0,
            width: 280,
            height: 210,
            opacity: 0.4,
            pointerEvents: 'none',
          }}
          aria-hidden
        />

        {/* Top Breadcrumb + Meta Row */}
        <div className="row between wrap" style={{ gap: 10 }}>
          <nav className="breadcrumb" aria-label="Lesson breadcrumb">
            <Link to={archPath('/')}>Home</Link>
            <ChevronRight size={14} aria-hidden />
            <Link to={archPath(`/chapter/${lesson.chapter}`)}>Chapter {lesson.chapter}</Link>
            <ChevronRight size={14} aria-hidden />
            <span className="current">
              Lesson {String(lesson.order).padStart(2, '0')}
            </span>
          </nav>

          <div className="row wrap" style={{ gap: 7 }}>
            <Badge tone={diff.tone}>{diff.label}</Badge>
            <Badge>
              <Clock size={13} aria-hidden /> ~{lesson.minutes} min
            </Badge>
            {lesson.sections.slice(0, 2).map((sec) => (
              <Badge key={`${sec.section}-${sec.pages}`}>
                <span>
                  {sec.section} ({sec.pages})
                </span>
              </Badge>
            ))}
            {completed && (
              <Badge tone="emerald">
                <CheckCircle2 size={13} aria-hidden /> Completed
              </Badge>
            )}
          </div>
        </div>

        {/* Primary English Title */}
        <div>
          <h1>{titleEn}</h1>
        </div>

        {/* Hero TL;DR Strip (Arabic Core Intuition) */}
        <div className="hero-tldr">
          <div className="hero-tldr-label">
            <Sparkles size={14} aria-hidden />
            <span>TL;DR — Core Intuition</span>
          </div>
          <div className="hero-tldr-body">
            <BiDiText text={lesson.summary} block />
          </div>
        </div>

        {/* Action Row */}
        <div className="row wrap" style={{ gap: 10 }}>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => jumpToAnchor('lesson-quiz')}
          >
            <ListChecks size={15} aria-hidden />
            Jump to Exam Practice ({lesson.quiz.length} Qs)
          </button>

          <button
            type="button"
            className={completed ? 'btn btn-emerald btn-sm' : 'btn btn-sm'}
            onClick={() => markLessonComplete(lesson.id, !completed)}
          >
            <CheckCircle2 size={15} aria-hidden />
            {completed ? 'Completed ✓' : 'Mark Complete'}
          </button>

          <button
            type="button"
            className="btn btn-sm"
            style={
              bookmarked
                ? {
                    borderColor: 'var(--amber-border)',
                    background: 'var(--amber-soft)',
                    color: 'var(--amber)',
                  }
                : undefined
            }
            onClick={() => toggleBookmark(lesson.id)}
            aria-pressed={bookmarked}
          >
            <Bookmark size={14} fill={bookmarked ? 'currentColor' : 'none'} aria-hidden />
            {bookmarked ? 'Bookmarked' : 'Bookmark'}
          </button>
        </div>

        {/* Exam Radar Strip */}
        {lesson.examBadges.length > 0 && (
          <div className="exam-radar-strip" style={{ marginTop: 2 }}>
            <strong className="row" style={{ gap: 6 }}>
              <GraduationCap size={16} aria-hidden />
              Tested in Past Exams:
            </strong>
            {lesson.examBadges.map((badgeText) => (
              <Badge
                key={badgeText}
                tone={badgeText.includes('2026') ? 'rose' : 'amber'}
              >
                {formatExamBadge(badgeText)}
              </Badge>
            ))}
          </div>
        )}
      </header>

      {/* Clean Full-Width Numbered Section Map */}
      {navAnchors.length > 0 && (
        <nav className="section-map" aria-label="Lesson sections">
          <span className="section-map-label">In this lesson:</span>
          <ol className="section-map-list">
            {navAnchors.map((anchor, idx) => {
              const isActive = activeAnchor === anchor.id
              return (
                <li key={anchor.id}>
                  <button
                    type="button"
                    className={`section-map-link${isActive ? ' active' : ''}`}
                    onClick={() => jumpToAnchor(anchor.id)}
                  >
                    <span className="section-map-num">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{anchor.label}</span>
                  </button>
                </li>
              )
            })}
          </ol>
        </nav>
      )}

      {/* 2-Column Wide Reading Studio: Spacious Content + Sticky Side Outline Rail */}
      <div className="lesson-studio-grid">
        <div className="lesson-main-col">
          {/* Rich Visual Lesson Content Blocks */}
          <Blocks blocks={lesson.blocks} scopeKey={lesson.id} />

          {/* Key Takeaways Card (FCAI OS Atlas Exam Focus Grid) */}
          {lesson.keyTakeaways.length > 0 && (
            <section
              id="lesson-takeaways"
              className="content-card stack"
              style={
                {
                  scrollMarginTop: 96,
                  '--card-accent': 'var(--amber)',
                } as CSSProperties
              }
            >
              <div className="row between wrap" style={{ gap: 10 }}>
                <div className="row" style={{ gap: 9 }}>
                  <GraduationCap size={21} style={{ color: 'var(--amber)' }} aria-hidden />
                  <h2>Key Takeaways — Exam Essentials</h2>
                </div>
                <Badge tone="amber">{lesson.keyTakeaways.length} core points</Badge>
              </div>

              <div className="grid-2" style={{ gap: 12 }}>
                {lesson.keyTakeaways.map((point, idx) => (
                  <div
                    key={idx}
                    className="card-pad-sm"
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 11,
                      borderRadius: 12,
                      border: '1px solid var(--amber-border)',
                      background: 'color-mix(in srgb, var(--amber) 5%, var(--bg))',
                    }}
                  >
                    <Target
                      size={17}
                      style={{ color: 'var(--amber)', flexShrink: 0, marginTop: 6 }}
                      aria-hidden
                    />
                    <div className="takeaway-text">
                      <BiDiText text={point} block />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Interactive Quiz Section */}
          <div id="lesson-quiz" style={{ scrollMarginTop: 96 }}>
            <Quiz
              key={lesson.id}
              questions={lesson.quiz}
              lessonId={lesson.id}
              title={`Exam Practice — ${titleEn}`}
            />
          </div>

          {/* Prev / Next Lesson Footer Navigation (LTR: Left = Previous, Right = Next) */}
          <nav
            aria-label="Lesson navigation"
            className="card card-pad stack-sm"
          >
            <div className="row between wrap" style={{ gap: 12 }}>
              <div style={{ flex: '1 1 200px' }}>
                {prevLesson ? (
                  <Link
                    to={archPath(`/lesson/${prevLesson.id}`)}
                    className="btn"
                    style={{ width: '100%', justifyContent: 'flex-start' }}
                  >
                    <ArrowLeft size={16} aria-hidden />
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      Previous: {stripBackticks(prevLesson.titleEn)}
                    </span>
                  </Link>
                ) : (
                  <Link
                    to={archPath(`/chapter/${lesson.chapter}`)}
                    className="btn"
                    style={{ width: '100%', justifyContent: 'flex-start' }}
                  >
                    <ArrowLeft size={16} aria-hidden />
                    Back to Chapter {lesson.chapter}
                  </Link>
                )}
              </div>

              <button
                type="button"
                className={completed ? 'btn btn-emerald' : 'btn btn-primary'}
                onClick={() => markLessonComplete(lesson.id, !completed)}
              >
                <CheckCircle2 size={17} aria-hidden />
                {completed ? 'Completed ✓' : 'Mark Complete'}
              </button>

              <div style={{ flex: '1 1 200px' }}>
                {nextLesson ? (
                  <Link
                    to={archPath(`/lesson/${nextLesson.id}`)}
                    className="btn btn-primary"
                    style={{ width: '100%', justifyContent: 'flex-end' }}
                  >
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      Next: {stripBackticks(nextLesson.titleEn)}
                    </span>
                    <ArrowRight size={16} aria-hidden />
                  </Link>
                ) : (
                  <Link
                    to={archPath('/exams')}
                    className="btn btn-primary"
                    style={{ width: '100%', justifyContent: 'flex-end' }}
                  >
                    <span>Explore Past Exams</span>
                    <ArrowRight size={16} aria-hidden />
                  </Link>
                )}
              </div>
            </div>
          </nav>
        </div>

        {/* Sticky Right Outline Rail on Wide Screens (>= 1360px) */}
        <aside className="lesson-rail" aria-label="On this page">
          <div className="rail-heading">On this page</div>
          {navAnchors.map((anchor, idx) => {
            const isActive = activeAnchor === anchor.id
            return (
              <button
                key={anchor.id}
                type="button"
                className={`rail-link${isActive ? ' active' : ''}`}
                onClick={() => jumpToAnchor(anchor.id)}
              >
                <span className="section-map-num" style={{ fontSize: 11.5 }}>
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span>{anchor.label}</span>
              </button>
            )
          })}
        </aside>
      </div>
    </div>
  )
}
