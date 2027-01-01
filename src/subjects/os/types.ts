export type Lang = 'en' | 'ar'

/** Academic prose keeps English as the source of truth, with an optional Egyptian Arabic explanation. */
export interface LText {
  en: string
  ar?: string
}

export type CalloutTone = 'exam' | 'warning' | 'insight' | 'misconception' | 'definition'

export type ChapterId = 'chapter-1' | 'chapter-2' | 'chapter-3' | 'chapter-5' | 'chapter-6' | 'chapter-8' | 'chapter-9'

/**
 * Visual theme. `night` is the original blue-black; `bloom` is the bright pink-led
 * multi-colour theme; `sunset` is the warm apricot-on-deep-sea theme; `jade` is the
 * high-contrast jade-on-graphite theme with solid surfaces; `garnet` is the gold-on-wine
 * theme of Chapter 6 with a faint time-ruler motif; `cobalt` is the sapphire-on-blueprint
 * theme of Chapter 8 (Main Memory); `iris` is the royal-indigo virtual-strata theme of
 * Chapter 9 (Virtual Memory).
 */
export type ThemeId = 'night' | 'bloom' | 'sunset' | 'jade' | 'garnet' | 'cobalt' | 'iris'

export interface ChapterMeta {
  id: ChapterId
  number: string
  title: string
  shortTitle: string
  subtitle: string
  /** One-sentence pitch for the chapter home hero. */
  lede: LText
  /** Final-night review checklist items tailored to this chapter. */
  checklist?: LText[]
  slideCount: number
  sourceFile: string
  sourceLabel: string
  theme: ThemeId
}

export type VisualId =
  // Chapter 1
  | 'system-layers'
  | 'system-organization'
  | 'interrupt-timeline'
  | 'storage-pyramid'
  | 'cache-lookup'
  | 'cache-coherency'
  | 'io-methods'
  | 'device-status'
  | 'dma-compare'
  | 'multiprocessor'
  | 'multiprogramming'
  | 'dual-mode'
  | 'protection'
  | 'network-models'
  | 'virtualization-stack'
  | 'cloud-architecture'
  // Chapter 2
  | 'os-services-map'
  | 'shell-demo'
  | 'file-copy-syscalls'
  | 'system-call-flow'
  | 'parameter-passing'
  | 'syscall-classifier'
  | 'policy-mechanism-lab'
  | 'os-structure-explorer'
  | 'boot-sequence'
  // Chapter 3
  | 'process-memory'
  | 'process-states'
  | 'queueing-context-sim'
  | 'fork-trace'
  | 'bounded-buffer'
  | 'message-buffering'
  | 'client-server-protocols'
  // Chapter 5
  | 'race-condition'
  | 'peterson-hardware-lab'
  | 'semaphore-lab'
  | 'bounded-buffer-sync'
  | 'readers-writers'
  | 'dining-philosophers'
  // Chapter 6
  | 'cpu-io-bursts'
  | 'decision-points'
  | 'dispatch-criteria'
  | 'gantt-fcfs-sjf'
  | 'burst-predictor'
  | 'priority-aging'
  | 'gantt-priority-rr'
  | 'quantum-explorer'
  | 'mlfq-sim'
  | 'multiprocessor-lab'
  | 'evaluation-workbench'
  | 'scheduling-lab'
  // Chapter 8
  | 'address-binding-mmu'
  | 'contiguous-allocator'
  | 'segmentation-translator'
  | 'paging-bit-lab'
  | 'tlb-eat-lab'
  | 'page-table-architect'
  | 'translation-compare-studio'
  // Chapter 9
  | 'demand-paging-fault'
  | 'demand-eat-lab'
  | 'page-replacement-lab'
  | 'clock-second-chance'
  | 'frame-allocation-lab'
  | 'thrashing-working-set'

/** Semantic accent colours shared by every visual block. */
export type Tone = 'cyan' | 'teal' | 'violet' | 'amber' | 'rose' | 'lime'

/** Icon names resolved by `components/content/icons.ts`. */
export type IconName =
  | 'cpu'
  | 'chip'
  | 'memory'
  | 'disk'
  | 'disc'
  | 'tape'
  | 'users'
  | 'user'
  | 'app'
  | 'layers'
  | 'shield'
  | 'lock'
  | 'key'
  | 'zap'
  | 'clock'
  | 'timer'
  | 'power'
  | 'server'
  | 'network'
  | 'cloud'
  | 'phone'
  | 'laptop'
  | 'globe'
  | 'monitor'
  | 'printer'
  | 'keyboard'
  | 'file'
  | 'folder'
  | 'database'
  | 'archive'
  | 'refresh'
  | 'fork'
  | 'repeat'
  | 'bug'
  | 'target'
  | 'workflow'
  | 'boxes'
  | 'package'
  | 'eye'
  | 'wifi'
  | 'settings'
  | 'hourglass'
  | 'trending'
  | 'coins'
  | 'battery'
  | 'puzzle'
  | 'code'
  | 'terminal'
  | 'gauge'
  | 'scale'
  | 'search'
  | 'alert'
  | 'bell'
  | 'inbox'
  | 'send'
  | 'list'
  | 'radio'
  | 'car'
  | 'handshake'
  | 'copyleft'
  | 'cable'
  | 'signal'
  | 'split'
  | 'check'
  | 'x'
  | 'book'
  | 'trash'
  | 'plus'
  | 'pause'
  | 'play'
  | 'link'
  | 'factory'

export interface CardItem {
  icon?: IconName
  /** Card titles are technical labels and stay English in both modes. */
  title: string
  body: LText
  tone?: Tone
  tag?: string
  chips?: string[]
}

export interface FlowStep {
  icon?: IconName
  label: string
  detail?: LText
  tone?: Tone
}

export interface LayerItem {
  label: string
  detail?: LText
  tone?: Tone
  icon?: IconName
  chips?: string[]
}

export interface VersusSide {
  title: string
  tagline?: LText
  tone?: Tone
  icon?: IconName
}

export interface StatItem {
  value: string
  label: LText
  tone?: Tone
  icon?: IconName
}

export interface FormulaItem {
  expr: string
  label: LText
  note?: LText
}

export interface TraceRow {
  cells: LText[]
  highlight?: boolean
}

export type Block =
  /** A short, prominent opening paragraph — use instead of a prose card where possible. */
  | { kind: 'lead'; text: LText }
  | {
      kind: 'cards'
      title?: LText
      intro?: LText
      columns?: 2 | 3 | 4
      items: CardItem[]
      trap?: LText
    }
  | { kind: 'flow'; title?: LText; caption?: LText; steps: FlowStep[]; trap?: LText }
  | {
      kind: 'layers'
      title?: LText
      caption?: LText
      layers: LayerItem[]
      /** Optional axis labels drawn beside the stack (e.g. address 0 → 512M). */
      axis?: { top: string; bottom: string }
      trap?: LText
    }
  | {
      kind: 'versus'
      title?: LText
      left: VersusSide
      right: VersusSide
      rows: Array<{ aspect: string | LText; left: LText; right: LText }>
      verdict?: LText
      trap?: LText
    }
  | { kind: 'stats'; title?: LText; items: StatItem[]; trap?: LText }
  /** A memory hook: an English phrase or acronym that makes a list stick. */
  | {
      kind: 'hook'
      title: LText
      phrase: string
      letters?: Array<{ letter: string; word: string }>
      body?: LText
    }
  | { kind: 'formula'; title?: LText; formulas: FormulaItem[]; caption?: LText; trap?: LText }
  | {
      kind: 'trace'
      title?: LText
      headers: Array<string | LText>
      rows: TraceRow[]
      caption?: LText
      trap?: LText
    }
  | { kind: 'details'; title: LText; badge?: string; blocks: Block[] }
  | { kind: 'recap'; title?: LText; items: LText[] }
  | { kind: 'subsection'; title: LText; intro?: LText }
  | { kind: 'prose'; title?: LText; body: LText[]; trap?: LText }
  | { kind: 'list'; title?: LText; ordered?: boolean; items: LText[]; trap?: LText }
  | { kind: 'definition'; term: string; definition: LText; detail?: LText; trap?: LText }
  | { kind: 'callout'; tone: CalloutTone; title: LText; body: LText; refs?: string[] }
  | { kind: 'table'; caption?: LText; headers: Array<string | LText>; rows: LText[][]; trap?: LText }
  | { kind: 'code'; title?: string; language: string; code: string; caption?: LText; trap?: LText }
  | { kind: 'steps'; title?: LText; steps: Array<{ title: string | LText; body: LText }>; trap?: LText }
  | {
      kind: 'compare'
      left: { title: string; points: LText[] }
      right: { title: string; points: LText[] }
      trap?: LText
    }
  | { kind: 'visual'; id: VisualId; title: LText; caption?: LText; trap?: LText }
  | { kind: 'exam'; title: LText; body: LText; refs?: string[] }
  | { kind: 'checklist'; title: LText; items: LText[] }
  | { kind: 'quote'; text: LText; attribution?: string }
  /**
   * A Gantt chart computed by the scheduling simulator (`lib/scheduling.ts`), with
   * the per-process finish, turnaround and waiting times worked out underneath.
   */
  | {
      kind: 'gantt'
      title?: LText
      caption?: LText
      algorithm: 'fcfs' | 'sjf' | 'srtf' | 'priority' | 'priority-p' | 'rr'
      quantum?: number
      rrTie?: 'arrival-first' | 'preempted-first'
      contextSwitch?: number
      priorityOrder?: 'lower-is-higher' | 'higher-is-higher'
      processes: Array<{ id: string; arrival: number; burst: number; priority?: number }>
      /** Hide the arrival column when every process arrives at time 0. */
      showArrival?: boolean
      showPriority?: boolean
      /** Hide the worked results table (chart only). */
      chartOnly?: boolean
      trap?: LText
    }

export interface KeyTerm {
  term: string
  definition: LText
}

export type ExamWeight = 'high' | 'core' | 'light'

export interface Section {
  id: string
  chapterId?: ChapterId
  order: number
  kicker: string
  title: string
  shortTitle: string
  summary: LText
  tldr?: LText
  examWeight?: ExamWeight
  objectives?: LText[]
  estimatedMinutes: number
  quizId: string
  blocks: Block[]
  examFocus?: LText[]
  keyTerms: KeyTerm[]
  /**
   * Past-exam questions implemented (and owned) by another chapter that also test
   * this section. They appear in this section's quiz under their original ID, so one
   * printed exam item never has two implementations.
   */
  crossRefQuestionIds?: string[]
}

export type ExamId =
  | 'final_2025'
  | 'final_2024'
  | 'final_2023'
  | 'final_nodate'
  | 'final_nodate2'
  | 'final_2020'
  | 'final_2019_fall'
  | 'final_2019_spring'
  | 'final_2017'
  | 'final_2016'
  | 'final_2015'

export interface SourceRef {
  examId: ExamId
  /** Question label exactly as printed, e.g. Q1.44 or Q2.1. */
  question: string
  note?: string
}

export type AnswerStatus = 'independently-verified' | 'official-key' | 'needs-review'

export interface QuestionOption {
  id: string
  text: string
  note?: LText
}

interface QuestionBase {
  id: string
  chapterId?: ChapterId
  sectionId: string
  topic: string
  concept: string
  difficulty: 'core' | 'stretch'
  /** Question stems and options are ALWAYS English, in both language modes. */
  prompt: string
  sourceRefs: SourceRef[]
  answerStatus: AnswerStatus
  explanation: LText
  takeaway: LText
  hint?: LText
  /** Historical questions are protected assessment content; practice is clearly labelled. */
  /** The bank contains historical exam items only; no invented practice questions. */
  origin: 'historical'
  /** Flagged review items are shown and explained but excluded from the score denominator. */
  unscored?: boolean
}

export interface McqQuestion extends QuestionBase {
  type: 'mcq'
  options: QuestionOption[]
  correct: string
  optionNotes?: Record<string, LText>
}

export interface TrueFalseQuestion extends QuestionBase {
  type: 'tf'
  correct: boolean
  optionNotes?: Record<string, LText>
}

export interface FillBlank {
  id: string
  accepted: string[]
  label: string
}

export interface FillQuestion extends QuestionBase {
  type: 'fill'
  blanks: FillBlank[]
}

export interface RubricCriterion {
  id: string
  label: LText
  /** When true, missing this criterion fails the question regardless of overall ratio. */
  required?: boolean
  /** Binds this criterion to a specific sub-input in multi-part essays. */
  partId?: string
  /** Matches when ANY pattern matches (word-boundary aware; trailing `*` matches prefix). */
  anyOf?: string[]
  /** Matches when EVERY inner alternative-list has at least one match (e.g. negation + term). */
  allOf?: string[][]
  /** Fails the criterion if any forbidden phrase matches in the checked text. */
  forbid?: string[]
}

export interface ShortQuestionPart {
  id: string
  label: LText
  placeholder?: string
  code?: boolean
}

export interface ShortQuestion extends QuestionBase {
  type: 'short'
  /** Optional structured inputs per sub-question (prevents buzzword dumping across unrelated parts). */
  parts?: ShortQuestionPart[]
  modelAnswer: string
  /** Structured criteria for accurate, negation-aware grading (takes precedence over legacy keywordGroups). */
  rubric?: RubricCriterion[]
  keywordGroups: Array<{ label: string; patterns: string[] }>
  passRatio: number
}

export interface OrderQuestion extends QuestionBase {
  type: 'order'
  items: Array<{ id: string; label: string }>
  correctOrder: string[]
  directionLabel?: LText
}

export interface NumericAcceptance {
  num: number
  tol?: number
}

export type CellAcceptance = string | NumericAcceptance

export interface MatrixCellSpec {
  id: string
  accepted: CellAcceptance[]
  display: string
  kind?: 'text' | 'number' | 'toggle'
  toggleOptions?: string[]
}

export interface MatrixQuestion extends QuestionBase {
  type: 'matrix'
  columns: Array<string | LText>
  rows: Array<{ label: string; cells: MatrixCellSpec[] }>
  /** Complete alternative solution sets (e.g. RR arrival-first vs preempted-first) checked atomically. */
  alternateSolutions?: Array<Record<string, CellAcceptance[]>>
  passRatio?: number
}

export interface GanttChartSpec {
  id: string
  label: string
  algorithm: 'fcfs' | 'sjf' | 'srtf' | 'priority' | 'priority-p' | 'rr'
  quantum?: number
  contextSwitchOverhead?: number
  processes: Array<{ id: string; arrival: number; burst: number; priority?: number }>
  acceptBothRrTies?: boolean
}

export interface GanttBuildQuestion extends QuestionBase {
  type: 'gantt-build'
  charts: GanttChartSpec[]
}

/** The page-replacement table printed on exam papers; its solution comes from the simulator. */
export interface FrameTableQuestion extends QuestionBase {
  type: 'frame-table'
  reference: number[]
  frameCount: number
  /** `id` is also the answer key of the table's total. */
  tables: Array<{ id: string; label: string; algorithm: 'lru' | 'fifo' | 'opt' }>
}

export type Question =
  | McqQuestion
  | TrueFalseQuestion
  | FillQuestion
  | ShortQuestion
  | OrderQuestion
  | MatrixQuestion
  | GanttBuildQuestion
  | FrameTableQuestion

export type QuizKind = 'section' | 'final' | 'bookmarks' | 'exam'

export interface Quiz {
  id: string
  chapterId?: ChapterId
  sectionId: string
  kind?: QuizKind
  title: string
  description: string
  questionIds: string[]
  /** Printed question numbers of a full exam paper, parallel to `questionIds`. */
  questionLabels?: string[]
}

export interface ExamMeta {
  id: ExamId
  label: string
  shortLabel: string
  file: string
  term: string
}

export interface ExcludedGroup {
  ids: string
  count: number
  reason: string
}

export interface ExamAudit {
  chapterId: ChapterId
  examId: ExamId
  totalItems: number
  /** Every source item that tests this chapter, including duplicate occurrences. */
  relevantIds: string[]
  excludedGroups: ExcludedGroup[]
  notes: string[]
}

export interface SectionProgress {
  visited: boolean
  completed: boolean
  lastVisitedAt: number | null
  elapsedSeconds: number
}

export interface QuizAttempt {
  answers: Record<string, unknown>
  results: Record<string, boolean>
  submitted: boolean
  score: number
  total: number
  attemptedAt: number
}

export interface SourceMapping {
  examId: ExamId
  sourceQuestion: string
  implementationId: string
  question: Question
}

export interface ExamCoverage {
  audit: ExamAudit
  total: number
  relevant: number
  implemented: number
  review: number
  excluded: number
  mappings: SourceMapping[]
  missing: string[]
  duplicateOccurrences: number
}

export interface CoverageSummary {
  total: number
  relevant: number
  implemented: number
  review: number
  excluded: number
  unique: number
  duplicatePairs: number
  duplicateOccurrences: number
}

export interface ProgressState {
  sections: Record<string, SectionProgress>
  quizzes: Record<string, QuizAttempt>
  bookmarks: { sections: string[]; questions: string[] }
  bestScores: Record<string, { score: number; total: number; at: number }>
}
