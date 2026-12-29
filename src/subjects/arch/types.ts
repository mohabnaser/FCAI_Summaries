export type Difficulty = 'easy' | 'medium' | 'hard' | 'exam'

export type TopicId =
  | 'ch1-foundations'
  | 'ch1-ideas-chips'
  | 'ch1-performance'
  | 'ch1-power-multicore'
  | 'ch1-amdahl'
  | 'ch1-benchmarks-pitfalls'
  | 'ch2-basics-memory'
  | 'ch2-numbers'
  | 'ch2-encoding'
  | 'ch2-logic'
  | 'ch2-decisions-loops'
  | 'ch2-addressing'
  | 'ch2-sync'
  | 'ch2-pointers-systems'
  | 'ch4-intro'
  | 'ch4-datapath'
  | 'ch4-control'
  | 'ch4-pipelining'
  | 'ch4-pipelined-control'
  | 'ch4-data-hazards'
  | 'ch4-control-hazards'
  | 'ch4-exceptions'
  | 'ch5-hierarchy-locality'
  | 'ch5-memory-tech'
  | 'ch5-matrix-locality'

export interface Topic {
  id: TopicId
  labelAr: string
  labelEn: string
  chapter: number
}

export const TOPICS: Topic[] = [
  { id: 'ch1-foundations', labelAr: 'أساسيات الحاسب والـ ISA والذاكرة', labelEn: 'Foundations, ISA & Memory', chapter: 1 },
  { id: 'ch1-ideas-chips', labelAr: 'الأفكار الـ 8 العظمى وتصنيع الشرائح (Yield)', labelEn: '8 Great Ideas & Wafer Yield', chapter: 1 },
  { id: 'ch1-performance', labelAr: 'معادلة الأداء و CPI ومفارقة IC↓/CPI↑', labelEn: 'CPU Performance Equation & CPI', chapter: 1 },
  { id: 'ch1-power-multicore', labelAr: 'جدار الطاقة والتحول لـ Multicore', labelEn: 'Power Wall & Multicores', chapter: 1 },
  { id: 'ch1-amdahl', labelAr: 'قانون أمدال والسقف الرياضي للسرعة', labelEn: "Amdahl's Law & Speedup Ceiling", chapter: 1 },
  { id: 'ch1-benchmarks-pitfalls', labelAr: 'معايير SPEC ومصيدة MIPS', labelEn: 'SPEC Benchmarks & Pitfalls', chapter: 1 },
  { id: 'ch2-basics-memory', labelAr: 'أساسيات MIPS والـ Registers والـ Memory', labelEn: 'MIPS Arithmetic, Registers & Memory', chapter: 2 },
  { id: 'ch2-numbers', labelAr: 'الأعداد السالبة Two’s Complement والـ Overflow', labelEn: "Signed Numbers & Two's Complement", chapter: 2 },
  { id: 'ch2-encoding', labelAr: 'تشفير R/I/J-Format وتحويل Machine Code', labelEn: 'Instruction Formats & Machine Code', chapter: 2 },
  { id: 'ch2-logic', labelAr: 'العمليات المنطقية والإزاحة والـ Bit Masks', labelEn: 'Logical Operations & Shifts', chapter: 2 },
  { id: 'ch2-decisions-loops', labelAr: 'القرارات والـ Loops والتحويل العكسي MIPS ↔ C', labelEn: 'Branches, Loops & Reverse C', chapter: 2 },
  { id: 'ch2-addressing', labelAr: 'أنماط العنونة الـ 5 وحساب الـ Branch السالب', labelEn: 'Addressing Modes & Branch Math', chapter: 2 },
  { id: 'ch2-sync', labelAr: 'التزامن الذري ll/sc (Multicore & Multi-Process)', labelEn: 'Synchronization (ll/sc)', chapter: 2 },
  { id: 'ch2-pointers-systems', labelAr: 'Arrays vs Pointers، الترجمة، وباقي الـ ISAs', labelEn: 'Arrays vs Pointers, Linker & ISAs', chapter: 2 },
  { id: 'ch4-intro', labelAr: 'مقدمة الـ Datapath والـ Clocking (§4.1)', labelEn: 'Datapath Intro & Clocking (§4.1)', chapter: 4 },
  { id: 'ch4-datapath', labelAr: 'بناء Single-Cycle Datapath (الخطوط السوداء §4.3)', labelEn: 'Single-Cycle Datapath — Black Lines (§4.3)', chapter: 4 },
  { id: 'ch4-control', labelAr: 'وحدة التحكم الزرقاء و Jump و Multicycle (§4.4)', labelEn: 'Single-Cycle Control, Jump & Multicycle (§4.4)', chapter: 4 },
  { id: 'ch4-pipelining', labelAr: 'أساسيات Pipelining والـ 5 Stages والـ Hazards (§4.5)', labelEn: 'Pipelining & Hazards Overview (§4.5)', chapter: 4 },
  { id: 'ch4-pipelined-control', labelAr: 'سجلات وتحكم الـ Pipeline و Loop Unrolling (§4.6)', labelEn: 'Pipelined Datapath, Control & Scheduling (§4.6)', chapter: 4 },
  { id: 'ch4-data-hazards', labelAr: 'Data Hazards: Forwarding و Load-Use Stalls (§4.7)', labelEn: 'Data Hazards: Forwarding & Stalls (§4.7)', chapter: 4 },
  { id: 'ch4-control-hazards', labelAr: 'Control Hazards وتوقع التفرع 1-Bit / 2-Bit (§4.8)', labelEn: 'Control Hazards & Branch Prediction (§4.8)', chapter: 4 },
  { id: 'ch4-exceptions', labelAr: 'الاستثناءات والمقاطعات في الـ Pipeline (§4.9)', labelEn: 'Exceptions & Interrupts in Pipelining (§4.9)', chapter: 4 },
  { id: 'ch5-hierarchy-locality', labelAr: 'الهرمية الذاكرية ومبدأ القرب الزمني والمكاني (§5.1)', labelEn: 'Memory Hierarchy & Principle of Locality (§5.1)', chapter: 5 },
  { id: 'ch5-memory-tech', labelAr: 'تقنيات الذاكرة: SRAM و DRAM و Flash و Disk (§5.2)', labelEn: 'Memory Technologies: SRAM, DRAM, Flash & Disk (§5.2)', chapter: 5 },
  { id: 'ch5-matrix-locality', labelAr: 'الكود الصديق للكاش: Unit Stride و Loop Interchange و Blocking (§5.14)', labelEn: 'Cache-Friendly Code, Loop Interchange & Blocking (§5.14)', chapter: 5 },
]

export const TOPIC_MAP: Record<TopicId, Topic> = Object.fromEntries(
  TOPICS.map((t) => [t.id, t]),
) as Record<TopicId, Topic>

export const TOPIC_LABEL: Record<TopicId, string> = Object.fromEntries(
  TOPICS.map((t) => [t.id, t.labelEn]),
) as Record<TopicId, string>

export interface SourceRef {
  section: string
  pages: string
  note?: string
}

export type PipeCell = 'IF' | 'ID' | 'EX' | 'MEM' | 'WB' | 'stall' | 'flush' | ''

export interface PipelineSpec {
  cycles: number // columns CC1..CCn
  rows: { instr: string; cells: PipeCell[]; note?: string }[] // cells[i] = stage in CC(i+1)
  forwards?: { fromRow: number; fromCycle: number; toRow: number; toCycle: number; label?: string }[] // rows 0-based, cycles 1-based
  highlightCycles?: number[]
}

export interface SolutionStep {
  title: string
  detail: string
  latex?: string
  code?: string
  language?: 'mips' | 'c' | 'binary'
  table?: { headers: string[]; rows: string[][] }
  pipeline?: PipelineSpec
}

export interface MindMapNode {
  id: string
  label: string
  sublabel?: string
  note?: string
  tone?: 'blue' | 'emerald' | 'amber' | 'violet' | 'rose'
  children?: MindMapNode[]
}

export type DiagramVariant =
  | 'cpu'
  | 'memory'
  | 'chip-yield'
  | 'power-wall'
  | 'amdahl-bar'
  | 'endian'
  | 'formats'
  | 'branch'
  | 'addressing-modes'
  | 'll-sc-timeline'
  | 'translation-pipeline'
  | 'datapath-overview'
  | 'datapath-single-cycle'
  | 'datapath-control'
  | 'pipeline-stages'
  | 'pipelined-control'
  | 'forwarding-paths'
  | 'load-use-stall'
  | 'branch-2bit-fsm'
  | 'exception-pipeline'
  | 'memory-hierarchy'
  | 'memory-tech-pyramid'
  | 'matrix-stride-layout'

export type InteractiveVisualVariant =
  | 'interactive-datapath'
  | 'control-word-lab'
  | 'pipeline-timing-lab'
  | 'single-vs-pipelined'
  | 'branch-predictor-sim'
  | 'cache-locality-lab'

export interface BridgeRow {
  c: string
  mips: string[]
  note: string
}

export type Block =
  | {
      kind: 'mindmap'
      id?: string
      title: string
      subtitle?: string
      root: MindMapNode
    }
  | {
      kind: 'concept'
      id?: string
      badge?: string
      title: string
      titleEn?: string
      intuition: string
      points?: string[]
      body?: string[]
      keyTerms?: { term: string; meaning: string; example?: string }[]
    }
  | {
      kind: 'bridge'
      id?: string
      title: string
      subtitle?: string
      leftLabel?: string
      rightLabel?: string
      rows: BridgeRow[]
    }
  | {
      kind: 'code'
      id?: string
      language: 'mips' | 'c' | 'binary'
      title?: string
      code: string
      caption?: string
      tryInLab?: boolean
    }
  | {
      kind: 'formula'
      id?: string
      title: string
      latex: string
      meaning: string
      variables?: { sym: string; desc: string }[]
      trap?: string
    }
  | {
      kind: 'diagram'
      id?: string
      variant: DiagramVariant
      title: string
      caption?: string
    }
  | {
      kind: 'pipeline'
      id?: string
      title: string
      spec: PipelineSpec
      caption?: string
    }
  | {
      kind: 'interactive'
      id?: string
      variant: InteractiveVisualVariant
      title: string
      subtitle?: string
      defaultPreset?: string
    }
  | {
      kind: 'table'
      id?: string
      title?: string
      headers: string[]
      rows: string[][]
      note?: string
      ltrColumns?: number[]
    }
  | {
      kind: 'compare'
      id?: string
      title?: string
      left: { title: string; badge?: string; tone?: 'blue' | 'emerald' | 'amber' | 'rose'; items: string[] }
      right: { title: string; badge?: string; tone?: 'blue' | 'emerald' | 'amber' | 'rose'; items: string[] }
    }
  | {
      kind: 'callout'
      id?: string
      tone: 'rule' | 'exam' | 'trap' | 'principle' | 'tip'
      title: string
      body: string
      items?: string[]
    }
  | {
      kind: 'example'
      id?: string
      title: string
      source?: string
      prompt: string
      code?: string
      language?: 'mips' | 'c'
      steps: SolutionStep[]
      final: string
      verify?: string
      shortcut?: string
      trap?: string
    }
  | {
      kind: 'check'
      id?: string
      question: string
      answer: string
      hint?: string
    }

/* ==================== ASSESSMENT & SMART GRADERS ==================== */

export type QuestionType =
  | 'mcq'
  | 'truefalse'
  | 'numeric'
  | 'machinecode'
  | 'mips'
  | 'rubric'

export interface MachineCodeFieldSpec {
  name: 'op' | 'rs' | 'rt' | 'rd' | 'shamt' | 'funct' | 'imm' | 'address'
  bits: number
  expectedDecimal: number
  signed?: boolean
  hint?: string
}

export interface MachineCodeExpectation {
  format: 'R' | 'I' | 'J'
  instruction: string
  fields: MachineCodeFieldSpec[]
  expectedHex: string
}

export interface MipsTestCase {
  name: string
  initialRegisters: Record<string, number>
  initialMemory: Record<number, number>
  expectedRegisters?: Record<string, number>
  expectedMemory?: Record<number, number>
  simulateContention?: boolean
}

export interface MipsExpectation {
  starterCode?: string
  requiredOpcodes?: string[]
  forbiddenOpcodes?: string[]
  testCases: MipsTestCase[]
}

export interface RubricPoint {
  id: string
  label: string
  marks: number
}

export interface NumericDiagnosis {
  value: number
  tolerance?: number
  message: string
}

export interface Question {
  id: string
  topic: TopicId
  difficulty: Difficulty
  type: QuestionType
  prompt: string
  code?: string
  language?: 'mips' | 'c'
  marks?: number
  /* MCQ */
  options?: string[]
  /* MCQ (index or exact text), TF ('True'|'False'), Numeric (number or hex string) */
  answer: string | number | boolean
  accept?: string[]
  tolerance?: number
  unit?: string
  expectFormat?: 'decimal' | 'percent' | 'hex' | 'binary'
  diagnoseWrong?: NumericDiagnosis[]
  /* Machine code field-by-field */
  machineCode?: MachineCodeExpectation
  /* Semantic MIPS auto-grader */
  mipsSpec?: MipsExpectation
  /* Written / Rubric self-grading */
  rubric?: RubricPoint[]
  modelAnswer?: string
  /* Rich Arabic step-by-step feedback */
  explanation: string
  steps?: SolutionStep[]
  pitfall?: string
  source?: string
  /* Chained exam support */
  groupId?: string
  parentContext?: string
  dependsOnId?: string
}

export interface LessonSectionAnchor {
  id: string
  label: string
}

export interface Lesson {
  id: string
  chapter: number
  order: number
  title: string
  titleEn: string
  summary: string
  minutes: number
  difficulty: Difficulty
  topic: TopicId
  sections: SourceRef[]
  examBadges: string[]
  anchors: LessonSectionAnchor[]
  blocks: Block[]
  keyTakeaways: string[]
  quiz: Question[]
}

export interface Chapter {
  number: number
  title: string
  titleEn: string
  subtitle: string
  description: string
  scopeNote?: string
  mindMap: MindMapNode
  lessons: Lesson[]
}

/* ==================== PAST EXAMS & TEXTBOOK EXERCISES ==================== */

export type Scope = 'in' | 'out' | 'partial'

export interface PastExamQuestion {
  id: string
  year: number
  examTag: string
  label: string
  marks: number
  scope: Scope
  scopeReason?: string
  topic: TopicId
  prompt: string
  code?: string
  language?: 'mips' | 'c'
  questionType: QuestionType
  /* Interactive grading metadata */
  options?: string[]
  answer?: string | number | boolean
  accept?: string[]
  tolerance?: number
  unit?: string
  expectFormat?: 'decimal' | 'percent' | 'hex' | 'binary'
  diagnoseWrong?: NumericDiagnosis[]
  machineCode?: MachineCodeExpectation
  mipsSpec?: MipsExpectation
  rubric?: RubricPoint[]
  /* Chained context */
  groupId?: string
  parentContext?: string
  dependsOnId?: string
  /* Full Model Answer */
  modelAnswer: string
  modelCode?: string
  modelLanguage?: 'mips' | 'c'
  answerAr: string
  steps: SolutionStep[]
  pitfalls?: string
  sourceNote?: string
}

export interface PastExam {
  id: string
  year: number
  kind: 'midterm' | 'final'
  title: string
  courseCode: string
  date: string
  duration: string
  totalMarks: number
  instructor: string
  file: string
  highlight?: string
  notes: string[]
  questions: PastExamQuestion[]
}

export interface TextbookExercise {
  id: string
  ref: string
  chapter: number
  section: string
  topic: TopicId
  difficulty: Difficulty
  title: string
  whyImportant: string
  prompt: string
  code?: string
  language?: 'mips' | 'c'
  questionType: QuestionType
  options?: string[]
  answer?: string | number | boolean
  accept?: string[]
  tolerance?: number
  unit?: string
  expectFormat?: 'decimal' | 'percent' | 'hex' | 'binary'
  diagnoseWrong?: NumericDiagnosis[]
  machineCode?: MachineCodeExpectation
  mipsSpec?: MipsExpectation
  rubric?: RubricPoint[]
  modelAnswer: string
  modelCode?: string
  modelLanguage?: 'mips' | 'c'
  steps: SolutionStep[]
  trap?: string
}

export interface FormulaItem {
  id: string
  category: 'performance' | 'amdahl' | 'power-yield' | 'numbers' | 'addressing' | 'pipelining' | 'memory'
  chapter: number
  title: string
  titleEn: string
  latex: string
  variables: { sym: string; desc: string }[]
  whenToUse: string
  example?: string
  trap?: string
}

export interface Drill {
  id: string
  level: 'basic' | 'medium' | 'exam' | 'challenge'
  title: string
  prompt: string
  given: string[]
  topic: TopicId
  answer: number
  tolerance: number
  unit: string
  expectFormat?: 'decimal' | 'percent'
  diagnoseWrong?: NumericDiagnosis[]
  steps: SolutionStep[]
  final: string
  verify?: string
  shortcut?: string
  trap?: string
  source?: string
}

export interface SimInstruction {
  address: number
  text: string
  op: string
  args: string[]
  target?: string
}

export interface SimProgram {
  id: string
  title: string
  badge: string
  description: string
  code: string
  dataDescription: string
  initialRegisters: Record<string, number>
  memory: Record<number, number>
  baseAddress: number
  supportsContention?: boolean
}
