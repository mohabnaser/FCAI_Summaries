import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { archPath } from '../paths'
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Cpu,
  NotebookPen,
  Play,
  RotateCcw,
  Search,
  Sigma,
  Sparkles,
  Trash2,
} from 'lucide-react'
import { BiDiText } from '../components/BiDiText'
import { TeX } from '../components/Math'
import { QuestionGrader } from '../components/Quiz'
import { Badge, EmptyState, SectionHeading, type BadgeTone } from '../components/UI'
import { getAllPracticeQuestions } from '../data/examPool'
import { FORMULAS } from '../data/formulas'
import { REG_NAMES, REG_ROLES, REG_USAGE } from '../lib/mips'
import { useProgress } from '../lib/progress'
import { lessonForTopic } from '../lib/stats'
import { TOPIC_LABEL, type FormulaItem, type Question } from '../types'

type ReferenceTab = 'formulas' | 'greencard' | 'mistakes'
type FormulaFilter = 'all' | FormulaItem['category']
type InstFormatFilter = 'all' | 'R' | 'I' | 'J' | 'atomic'

interface GreenCardInstruction {
  mnemonic: string
  format: 'R' | 'I' | 'J'
  opDec: number
  opHex: string
  functDec?: number
  functHex?: string
  syntax: string
  meaning: string
  examHot?: string
  atomic?: boolean
}

const CATEGORY_META: Record<FormulaItem['category'], { label: string; tone: BadgeTone }> = {
  performance: { label: 'Performance & CPI', tone: 'blue' },
  amdahl: { label: "Amdahl's Law", tone: 'blue' },
  'power-yield': { label: 'Power & Yield', tone: 'amber' },
  numbers: { label: 'Binary & Signed', tone: 'emerald' },
  addressing: { label: 'Addressing & Branches', tone: 'emerald' },
  pipelining: { label: 'Pipelining & Hazards', tone: 'violet' },
  memory: { label: 'Memory & Cache (Ch 5)', tone: 'amber' },
}

const FORMULA_CATEGORIES: { id: FormulaFilter; label: string; tone?: BadgeTone }[] = [
  { id: 'all', label: 'All' },
  { id: 'performance', ...CATEGORY_META.performance },
  { id: 'amdahl', ...CATEGORY_META.amdahl },
  { id: 'power-yield', ...CATEGORY_META['power-yield'] },
  { id: 'numbers', ...CATEGORY_META.numbers },
  { id: 'addressing', ...CATEGORY_META.addressing },
  { id: 'pipelining', ...CATEGORY_META.pipelining },
  { id: 'memory', ...CATEGORY_META.memory },
]

const GREEN_CARD_INSTRUCTIONS: GreenCardInstruction[] = [
  // Atomic Synchronization (Midterm 2026 Core!)
  {
    mnemonic: 'll',
    format: 'I',
    opDec: 48,
    opHex: '0x30',
    syntax: 'll rt, imm(rs)',
    meaning: 'Load Linked: قراءة كلمة 32-bit من الذاكرة مع تسجيل حجز هاردويري للمراقبة الذرية.',
    examHot: 'Midterm 2026 Q1–Q3',
    atomic: true,
  },
  {
    mnemonic: 'sc',
    format: 'I',
    opDec: 56,
    opHex: '0x38',
    syntax: 'sc rt, imm(rs)',
    meaning:
      'Store Conditional: يكتب الكلمة فقط إن لم يُكسر الحجز، ثم يضع `1` في `rt` عند النجاح أو `0` عند الفشل.',
    examHot: 'Midterm 2026 Q1–Q3',
    atomic: true,
  },
  // R-Format Arithmetic & Logical
  {
    mnemonic: 'add',
    format: 'R',
    opDec: 0,
    opHex: '0x00',
    functDec: 32,
    functHex: '0x20',
    syntax: 'add rd, rs, rt',
    meaning: 'جمع موقّع `R[rd] = R[rs] + R[rt]` مع اكتشاف الـ Overflow (Trap).',
    examHot: 'Midterm 2026 Q3',
  },
  {
    mnemonic: 'addu',
    format: 'R',
    opDec: 0,
    opHex: '0x00',
    functDec: 33,
    functHex: '0x21',
    syntax: 'addu rd, rs, rt',
    meaning: 'جمع بدون Overflow Trap (مُفضّل لحساب العناوين والمؤشرات).',
  },
  {
    mnemonic: 'sub',
    format: 'R',
    opDec: 0,
    opHex: '0x00',
    functDec: 34,
    functHex: '0x22',
    syntax: 'sub rd, rs, rt',
    meaning: 'طرح موقّع `R[rd] = R[rs] - R[rt]` مع اكتشاف الـ Overflow.',
  },
  {
    mnemonic: 'subu',
    format: 'R',
    opDec: 0,
    opHex: '0x00',
    functDec: 35,
    functHex: '0x23',
    syntax: 'subu rd, rs, rt',
    meaning: 'طرح بدون Overflow Trap.',
  },
  {
    mnemonic: 'and',
    format: 'R',
    opDec: 0,
    opHex: '0x00',
    functDec: 36,
    functHex: '0x24',
    syntax: 'and rd, rs, rt',
    meaning: 'عملية Bitwise AND لعزل وتصفير بتّات محددة عبر Mask.',
  },
  {
    mnemonic: 'or',
    format: 'R',
    opDec: 0,
    opHex: '0x00',
    functDec: 37,
    functHex: '0x25',
    syntax: 'or rd, rs, rt',
    meaning: 'عملية Bitwise OR لتفعيل بتّات محددة بـ 1.',
  },
  {
    mnemonic: 'xor',
    format: 'R',
    opDec: 0,
    opHex: '0x00',
    functDec: 38,
    functHex: '0x26',
    syntax: 'xor rd, rs, rt',
    meaning: 'عملية Bitwise XOR لعكس بتّات محددة.',
  },
  {
    mnemonic: 'nor',
    format: 'R',
    opDec: 0,
    opHex: '0x00',
    functDec: 39,
    functHex: '0x27',
    syntax: 'nor rd, rs, rt',
    meaning: 'عملية Bitwise NOR — وتُستخدم لتنفيذ NOT عبر `nor rd, rs, $zero`.',
  },
  {
    mnemonic: 'slt',
    format: 'R',
    opDec: 0,
    opHex: '0x00',
    functDec: 42,
    functHex: '0x2A',
    syntax: 'slt rd, rs, rt',
    meaning: 'Set on Less Than (موقّع): `rd = (rs < rt) ? 1 : 0`.',
    examHot: 'Final 2017 & 2011',
  },
  {
    mnemonic: 'sltu',
    format: 'R',
    opDec: 0,
    opHex: '0x00',
    functDec: 43,
    functHex: '0x2B',
    syntax: 'sltu rd, rs, rt',
    meaning: 'مقارنة غير موقّعة: تُستخدم لفحص حدود المصفوفة `0 <= i < n` في تعليمة واحدة!',
  },
  {
    mnemonic: 'sll',
    format: 'R',
    opDec: 0,
    opHex: '0x00',
    functDec: 0,
    functHex: '0x00',
    syntax: 'sll rd, rt, shamt',
    meaning: 'إزاحة يسار منطقية (ضرب × `2^shamt`، وحقل `rs = 0`). `sll $0, $0, 0` هي `nop`.',
    examHot: 'Final 2017 Q2',
  },
  {
    mnemonic: 'srl',
    format: 'R',
    opDec: 0,
    opHex: '0x00',
    functDec: 2,
    functHex: '0x02',
    syntax: 'srl rd, rt, shamt',
    meaning: 'إزاحة يمين منطقية (تُدخل أصفاراً من اليسار — قسمة Unsigned، وحقل `rs = 0`).',
  },
  {
    mnemonic: 'sra',
    format: 'R',
    opDec: 0,
    opHex: '0x00',
    functDec: 3,
    functHex: '0x03',
    syntax: 'sra rd, rt, shamt',
    meaning: 'إزاحة يمين حسابية (تنسخ بت الإشارة MSB للحفاظ على الأعداد السالبة، وحقل `rs = 0`).',
  },
  {
    mnemonic: 'jr',
    format: 'R',
    opDec: 0,
    opHex: '0x00',
    functDec: 8,
    functHex: '0x08',
    syntax: 'jr rs',
    meaning: 'قفز لعنوان موجود داخل المسجل (`PC = R[rs]`) للقفز خارج نطاق 256 MB أو العودة.',
  },
  // I-Format Immediate, Memory & Branches
  {
    mnemonic: 'addi',
    format: 'I',
    opDec: 8,
    opHex: '0x08',
    syntax: 'addi rt, rs, imm',
    meaning: 'جمع مع ثابت 16-bit (**Sign-Extended**، مع Overflow Trap).',
  },
  {
    mnemonic: 'addiu',
    format: 'I',
    opDec: 9,
    opHex: '0x09',
    syntax: 'addiu rt, rs, imm',
    meaning: 'جمع مع ثابت 16-bit (**Sign-Extended** أيضاً! لكن بدون Overflow Trap — شائع لزيادة المؤشرات).',
    examHot: 'Final 2017 & 2016',
  },
  {
    mnemonic: 'slti',
    format: 'I',
    opDec: 10,
    opHex: '0x0A',
    syntax: 'slti rt, rs, imm',
    meaning: 'مقارنة موقّعة مع ثابت 16-bit (Sign-Extended): `rt = (rs < sext(imm)) ? 1 : 0`.',
  },
  {
    mnemonic: 'sltiu',
    format: 'I',
    opDec: 11,
    opHex: '0x0B',
    syntax: 'sltiu rt, rs, imm',
    meaning: 'مقارنة غير موقّعة مع ثابت 16-bit (الـ imm يُمدّد بالإشارة أولاً ثم يُقارن كـ Unsigned!).',
  },
  {
    mnemonic: 'andi',
    format: 'I',
    opDec: 12,
    opHex: '0x0C',
    syntax: 'andi rt, rs, imm',
    meaning: 'Bitwise AND مع ثابت 16-bit (**Zero-Extended!** وليس Sign-Extended).',
  },
  {
    mnemonic: 'ori',
    format: 'I',
    opDec: 13,
    opHex: '0x0D',
    syntax: 'ori rt, rs, imm',
    meaning: 'Bitwise OR مع ثابت 16-bit (**Zero-Extended!** — يُكمل `lui` لبناء ثابت 32-bit).',
  },
  {
    mnemonic: 'xori',
    format: 'I',
    opDec: 14,
    opHex: '0x0E',
    syntax: 'xori rt, rs, imm',
    meaning: 'Bitwise XOR مع ثابت 16-bit (**Zero-Extended**).',
  },
  {
    mnemonic: 'lui',
    format: 'I',
    opDec: 15,
    opHex: '0x0F',
    syntax: 'lui rt, imm',
    meaning: 'تحميل ثابت 16-bit في النصف العلوي (`rt = imm << 16`، مع `rs = 0`).',
  },
  {
    mnemonic: 'lw',
    format: 'I',
    opDec: 35,
    opHex: '0x23',
    syntax: 'lw rt, imm(rs)',
    meaning: 'تحميل كلمة 32-bit من الذاكرة `R[rt] = Mem[R[rs] + sext(imm)]` (العنوان من مضاعفات 4).',
    examHot: 'Core ISA',
  },
  {
    mnemonic: 'sw',
    format: 'I',
    opDec: 43,
    opHex: '0x2B',
    syntax: 'sw rt, imm(rs)',
    meaning: 'تخزين كلمة 32-bit في الذاكرة `Mem[R[rs] + sext(imm)] = R[rt]`.',
    examHot: 'Core ISA',
  },
  {
    mnemonic: 'beq',
    format: 'I',
    opDec: 4,
    opHex: '0x04',
    syntax: 'beq rs, rt, label',
    meaning: 'قفز شرطي عند التساوي: `Target = (PC + 4) + (sext(imm) << 2)`. في ميدترم 2026 Q3: `imm = -4 (0xFFFC)`.',
    examHot: 'Midterm 2026 Q3',
  },
  {
    mnemonic: 'bne',
    format: 'I',
    opDec: 5,
    opHex: '0x05',
    syntax: 'bne rs, rt, label',
    meaning: 'قفز شرطي عند الاختلاف: `Target = (PC + 4) + (sext(imm) << 2)`.',
    examHot: 'Final 2017 Q1',
  },
  {
    mnemonic: 'lb',
    format: 'I',
    opDec: 32,
    opHex: '0x20',
    syntax: 'lb rt, imm(rs)',
    meaning: 'تحميل Byte واحد مع Sign-Extension — للمرجعية فقط (قسم النصوص §2.9 خارج المنهج الحالي).',
    examHot: 'Ref only (§2.9 excluded)',
  },
  {
    mnemonic: 'lbu',
    format: 'I',
    opDec: 36,
    opHex: '0x24',
    syntax: 'lbu rt, imm(rs)',
    meaning: 'تحميل Byte واحد بدون إشارة (Zero-Extension، لقراءة ASCII) — للمرجعية فقط (§2.9 خارج المنهج الحالي).',
    examHot: 'Ref only (§2.9 excluded)',
  },
  {
    mnemonic: 'sb',
    format: 'I',
    opDec: 40,
    opHex: '0x28',
    syntax: 'sb rt, imm(rs)',
    meaning: 'تخزين أقل Byte من `rt` في الذاكرة — للمرجعية فقط (قسم النصوص §2.9 محذوف من المنهج).',
    examHot: 'Ref only (§2.9 excluded)',
  },
  // J-Format
  {
    mnemonic: 'j',
    format: 'J',
    opDec: 2,
    opHex: '0x02',
    syntax: 'j target',
    meaning: 'قفز غير شرطي (Pseudodirect): `PC = (PC+4)[31:28] || (addr26 << 2)`.',
    examHot: 'Final 2017 Q2b',
  },
  {
    mnemonic: 'jal',
    format: 'J',
    opDec: 3,
    opHex: '0x03',
    syntax: 'jal target',
    meaning: 'قفز وحفظ `$ra = PC + 4` — للمرجعية فقط (قسم الإجراءات §2.8 محذوف من المنهج).',
    examHot: 'Ref only (§2.8 excluded)',
  },
]

const EXAM_REGISTER_NOTES: Record<number, { note: string; tone: BadgeTone }> = {
  0: { note: 'Hardwired 0 — used in beq $t0, $zero, again & nor', tone: 'blue' },
  2: { note: 'Used in past finals: Final 2013 Q4 (lw $v0, 4($v1)) & Final 2013 Q5', tone: 'violet' },
  3: { note: 'Used in past finals: Final 2013 Q4 (lw $v0, 4($v1)) & Final 2009 Q5 (lw $3, 10($4))', tone: 'violet' },
  8: { note: 'Ideal temporary for holding value & sc status in Midterm 2026', tone: 'emerald' },
  9: { note: 'Midterm Nov 2026 Q1–Q3: base address of A[] ($9 = $t1)', tone: 'rose' },
  12: { note: 'Midterm Nov 2026 Q1–Q3: added value ($12 = $t4)', tone: 'rose' },
  29: { note: 'Stack Pointer — §2.8 Procedures/Stack (excluded from midterm scope)', tone: 'amber' },
  30: { note: 'Frame Pointer — §2.8 Procedures/Stack (excluded from midterm scope)', tone: 'amber' },
  31: { note: 'Return Address — §2.8 Procedures/Stack (excluded from midterm scope)', tone: 'amber' },
}

function normalizeText(v: string): string {
  return v
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .trim()
}

function formatWhenEn(isoOrTs: string | number): string {
  const d = new Date(isoOrTs)
  if (Number.isNaN(d.getTime())) return ''
  return (
    d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) +
    ' · ' +
    d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
  )
}

function formatSourceBadge(source: string): string {
  return source
    .replace(/ميدترم نوفمبر/g, 'Midterm Nov')
    .replace(/ميدترم/g, 'Midterm')
    .replace(/فاينال|فاينل/g, 'Final')
    .replace(/شابتر/g, 'Chapter')
}

export default function ReferenceHubPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const rawTab = searchParams.get('tab')
  const activeTab: ReferenceTab =
    rawTab === 'greencard' || rawTab === 'mistakes' ? rawTab : 'formulas'
  const highlightedFormulaId = searchParams.get('highlight') ?? ''

  const { state, activeMistakesCount, resolveMistake, removeMistake } = useProgress()

  // Tab 1 state (Formulas)
  const [formulaCat, setFormulaCat] = useState<FormulaFilter>('all')
  const [formulaQuery, setFormulaQuery] = useState('')

  // Tab 2 state (Green Card)
  const [gcQuery, setGcQuery] = useState('')
  const [gcFormat, setGcFormat] = useState<InstFormatFilter>('all')

  // Tab 3 state (Mistakes)
  const [mistakeView, setMistakeView] = useState<'active' | 'resolved'>('active')
  const [expandedMistakeId, setExpandedMistakeId] = useState<string | null>(null)
  const [celebratedIds, setCelebratedIds] = useState<Record<string, boolean>>({})

  useEffect(() => {
    const titleMap: Record<ReferenceTab, string> = {
      formulas: 'Formula Sheet · CS331',
      greencard: 'MIPS Green Card · CS331',
      mistakes: 'Mistake Notebook · CS331',
    }
    document.title = titleMap[activeTab]
  }, [activeTab])

  // Smooth scroll to highlighted formula when arriving from SearchPalette
  useEffect(() => {
    if (activeTab !== 'formulas' || !highlightedFormulaId) return
    const timer = window.setTimeout(() => {
      document
        .getElementById(`formula-${highlightedFormulaId}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 80)
    return () => window.clearTimeout(timer)
  }, [activeTab, highlightedFormulaId])

  const effectiveFormulaCat: FormulaFilter = highlightedFormulaId ? 'all' : formulaCat
  const effectiveFormulaQuery = highlightedFormulaId ? '' : formulaQuery

  const filteredFormulas = useMemo(() => {
    const q = normalizeText(effectiveFormulaQuery)
    return FORMULAS.filter((f) => {
      if (effectiveFormulaCat !== 'all' && f.category !== effectiveFormulaCat) return false
      if (!q) return true
      const hay = normalizeText(
        [
          f.title,
          f.titleEn,
          f.latex,
          f.whenToUse,
          f.example ?? '',
          f.trap ?? '',
          ...f.variables.map((v) => `${v.sym} ${v.desc}`),
        ].join(' '),
      )
      return hay.includes(q)
    })
  }, [effectiveFormulaCat, effectiveFormulaQuery])

  const filteredInstructions = useMemo(() => {
    const q = normalizeText(gcQuery)
    return GREEN_CARD_INSTRUCTIONS.filter((inst) => {
      if (gcFormat === 'atomic' && !inst.atomic) return false
      if (gcFormat !== 'all' && gcFormat !== 'atomic' && inst.format !== gcFormat) return false
      if (!q) return true
      const hay = normalizeText(
        [
          inst.mnemonic,
          inst.format,
          String(inst.opDec),
          inst.opHex,
          inst.functDec !== undefined ? String(inst.functDec) : '',
          inst.functHex ?? '',
          inst.syntax,
          inst.meaning,
          inst.examHot ?? '',
        ].join(' '),
      )
      return hay.includes(q)
    })
  }, [gcFormat, gcQuery])

  const filteredRegisters = useMemo(() => {
    const q = normalizeText(gcQuery)
    return REG_NAMES.map((name, num) => ({
      num,
      name,
      role: REG_ROLES[name] ?? '',
      usage: REG_USAGE[name] ?? '',
      examNote: EXAM_REGISTER_NOTES[num],
    })).filter((reg) => {
      if (!q) return true
      const hay = normalizeText(
        [
          `$${reg.num}`,
          String(reg.num),
          reg.name,
          reg.role,
          reg.usage,
          reg.examNote?.note ?? '',
        ].join(' '),
      )
      return hay.includes(q)
    })
  }, [gcQuery])

  const questionLookup = useMemo(() => {
    const map = new Map<string, Question>()
    for (const q of getAllPracticeQuestions()) {
      map.set(q.id, q)
    }
    return map
  }, [])

  const activeMistakes = useMemo(
    () => state.mistakes.filter((m) => !m.resolved),
    [state.mistakes],
  )
  const resolvedMistakes = useMemo(
    () => state.mistakes.filter((m) => m.resolved),
    [state.mistakes],
  )

  const displayedMistakes =
    mistakeView === 'active'
      ? state.mistakes.filter((m) => !m.resolved || Boolean(celebratedIds[m.questionId]))
      : resolvedMistakes

  function switchTab(next: ReferenceTab) {
    setSearchParams({ tab: next })
  }

  return (
    <div className="stack-lg">
      {/* Header + 3-Tab Bar */}
      <section className="card card-pad stack">
        <SectionHeading
          as="h1"
          eyebrow="CS331 Quick Reference"
          title="Formulas, MIPS Green Card & Active Mistake Notebook"
          subtitle="Official course equations, complete MIPS R2000 opcodes & registers, and your interactive mistake notebook to resolve weak spots."
        />

        <div className="tab-bar" role="tablist" aria-label="Reference sections">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'formulas'}
            className={`tab-btn${activeTab === 'formulas' ? ' active' : ''}`}
            onClick={() => switchTab('formulas')}
          >
            <Sigma size={17} aria-hidden />
            Formula Sheet
            <Badge tone="blue">{FORMULAS.length}</Badge>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'greencard'}
            className={`tab-btn${activeTab === 'greencard' ? ' active' : ''}`}
            onClick={() => switchTab('greencard')}
          >
            <Cpu size={17} aria-hidden />
            MIPS Green Card
            <Badge tone="emerald">R / I / J</Badge>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'mistakes'}
            className={`tab-btn${activeTab === 'mistakes' ? ' active' : ''}`}
            onClick={() => switchTab('mistakes')}
          >
            <NotebookPen size={17} aria-hidden />
            Mistake Notebook
            {activeMistakesCount > 0 ? (
              <Badge tone="rose">{activeMistakesCount}</Badge>
            ) : (
              <Badge tone="emerald">0</Badge>
            )}
          </button>
        </div>
      </section>

      {/* ==================== TAB 1: FORMULA SHEET ==================== */}
      {activeTab === 'formulas' && (
        <section className="stack" aria-label="Formula Sheet">
          <div className="card card-pad-sm stack-sm">
            <div className="row between wrap" style={{ gap: 12 }}>
              <div className="row wrap" style={{ gap: 8 }}>
                {FORMULA_CATEGORIES.map((cat) => {
                  const count =
                    cat.id === 'all'
                      ? FORMULAS.length
                      : FORMULAS.filter((f) => f.category === cat.id).length
                  const selected = effectiveFormulaCat === cat.id
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      className={selected ? 'btn btn-primary btn-sm' : 'btn btn-sm'}
                      style={
                        selected && cat.tone === 'violet'
                          ? {
                              background: 'var(--violet)',
                              borderColor: 'var(--violet)',
                              color: 'var(--btn-primary-ink)',
                            }
                          : undefined
                      }
                      onClick={() => {
                        if (highlightedFormulaId) {
                          setSearchParams({ tab: 'formulas' }, { replace: true })
                        }
                        setFormulaCat(cat.id)
                      }}
                    >
                      {cat.label} ({count})
                    </button>
                  )
                })}
              </div>

              <div style={{ position: 'relative', minWidth: 240, flex: '0 1 320px' }}>
                <Search
                  size={16}
                  style={{
                    position: 'absolute',
                    insetInlineStart: 12,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--muted)',
                    pointerEvents: 'none',
                  }}
                  aria-hidden
                />
                <input
                  type="text"
                  className="input-field"
                  style={{ paddingInlineStart: 36, paddingBlock: 8, fontSize: 14.5 }}
                  value={effectiveFormulaQuery}
                  onChange={(e) => {
                    if (highlightedFormulaId) {
                      setSearchParams({ tab: 'formulas' }, { replace: true })
                    }
                    setFormulaQuery(e.target.value)
                  }}
                  placeholder="Search formulas (CPI, Amdahl, Forwarding, Load-Use, Branch)..."
                  aria-label="Search formulas"
                />
              </div>
            </div>
          </div>

          {filteredFormulas.length === 0 ? (
            <EmptyState
              icon={<Sigma size={24} />}
              title="No matching formulas"
              description="Clear your search query or choose another category to display all course formulas."
              action={
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => {
                    setFormulaCat('all')
                    setFormulaQuery('')
                  }}
                >
                  Show All Formulas
                </button>
              }
            />
          ) : (
            <div className="stack">
              {filteredFormulas.map((formula) => {
                const isHighlighted = highlightedFormulaId === formula.id
                return (
                  <article
                    key={formula.id}
                    id={`formula-${formula.id}`}
                    className="formula-box"
                    style={
                      isHighlighted
                        ? {
                            borderColor: 'var(--accent)',
                            boxShadow: '0 0 0 3px var(--accent-soft)',
                            scrollMarginTop: 120,
                          }
                        : { scrollMarginTop: 120 }
                    }
                  >
                    <div className="formula-box-head">
                      <strong>{formula.titleEn}</strong>
                      <div className="row wrap" style={{ gap: 6 }}>
                        <Badge tone={CATEGORY_META[formula.category].tone}>
                          {CATEGORY_META[formula.category].label}
                        </Badge>
                        <Badge
                          tone={
                            formula.chapter === 1
                              ? 'blue'
                              : formula.chapter === 2
                                ? 'emerald'
                                : formula.chapter === 4
                                  ? 'violet'
                                  : 'amber'
                          }
                        >
                          Chapter {formula.chapter}
                        </Badge>
                      </div>
                    </div>

                    <div className="formula-math-area">
                      <TeX display>{formula.latex}</TeX>
                    </div>

                    <div className="formula-meta">
                      {formula.variables.length > 0 && (
                        <div className="formula-vars">
                          {formula.variables.map((v, idx) => (
                            <span className="formula-var" key={idx}>
                              <span className="badge" style={{ padding: '2px 9px' }}>
                                <TeX>{v.sym}</TeX>
                              </span>
                              <BiDiText text={v.desc} />
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="stack-sm" style={{ gap: 4, fontSize: 15, color: 'var(--ink)' }}>
                        <strong style={{ color: 'var(--accent)', fontSize: 13.5, textTransform: 'uppercase', letterSpacing: '0.03em' }}>
                          When to use:
                        </strong>
                        <BiDiText text={formula.whenToUse} block />
                      </div>

                      {formula.example && (
                        <div
                          className="stack-sm"
                          style={{
                            gap: 4,
                            padding: '10px 14px',
                            borderRadius: 10,
                            background: 'var(--emerald-soft)',
                            border: '1px solid var(--emerald-border)',
                            fontSize: 14.5,
                            color: 'var(--ink)',
                          }}
                        >
                          <strong style={{ color: 'var(--emerald)', fontSize: 13.5, textTransform: 'uppercase', letterSpacing: '0.03em' }}>
                            Example:
                          </strong>
                          <BiDiText text={formula.example} block />
                        </div>
                      )}

                      {formula.trap && (
                        <div className="formula-trap stack-sm" style={{ gap: 4 }}>
                          <strong
                            className="row"
                            style={{
                              color: 'var(--amber)',
                              fontSize: 13.5,
                              gap: 6,
                              textTransform: 'uppercase',
                              letterSpacing: '0.03em',
                            }}
                          >
                            <AlertTriangle size={15} aria-hidden />
                            <span>Common Trap:</span>
                          </strong>
                          <BiDiText text={formula.trap} block />
                        </div>
                      )}
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </section>
      )}

      {/* ==================== TAB 2: MIPS GREEN CARD ==================== */}
      {activeTab === 'greencard' && (
        <section className="stack" aria-label="MIPS Green Card">
          {/* Bit Layout Cheat Strip */}
          <div className="grid-3">
            <div className="card card-pad-sm stack-sm" style={{ borderTop: '3px solid var(--accent)' }}>
              <div className="row between">
                <strong>R-Format (32 bits)</strong>
                <Badge tone="blue">op = 0</Badge>
              </div>
              <div className="ltr-block" style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>
                op(6) | rs(5) | rt(5) | rd(5) | shamt(5) | funct(6)
              </div>
            </div>

            <div className="card card-pad-sm stack-sm" style={{ borderTop: '3px solid var(--emerald)' }}>
              <div className="row between">
                <strong>I-Format (32 bits)</strong>
                <Badge tone="emerald">ll / sc / lw / beq</Badge>
              </div>
              <div className="ltr-block" style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>
                op(6) | rs(5) | rt(5) | immediate / offset(16)
              </div>
            </div>

            <div className="card card-pad-sm stack-sm" style={{ borderTop: '3px solid var(--violet)' }}>
              <div className="row between">
                <strong>J-Format (32 bits)</strong>
                <Badge tone="violet">j = 2</Badge>
              </div>
              <div className="ltr-block" style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>
                op(6) | word address(26)
              </div>
            </div>
          </div>

          {/* Syllabus Scope Reminder */}
          <aside className="callout tip" style={{ padding: '12px 16px' }}>
            <div className="callout-title" style={{ marginBottom: 4, fontSize: 14.5 }}>
              <AlertTriangle size={16} aria-hidden />
              <span>Syllabus Scope Notice — §§2.8 &amp; 2.9 Excluded</span>
            </div>
            <p style={{ fontSize: 14, color: 'var(--ink-2)' }}>
              Procedure/stack conventions (<code className="code-inline">$sp</code>,{' '}
              <code className="code-inline">$ra</code>, <code className="code-inline">jal</code> —
              §2.8) and character/string byte instructions (<code className="code-inline">lb</code>,{' '}
              <code className="code-inline">lbu</code>, <code className="code-inline">sb</code> —
              §2.9) are excluded from CS331 and listed below for reference completeness only.
            </p>
          </aside>

          {/* Live Search + Format Filter */}
          <div className="card card-pad-sm stack-sm">
            <div className="row between wrap" style={{ gap: 12 }}>
              <div style={{ position: 'relative', flex: '1 1 280px' }}>
                <Search
                  size={16}
                  style={{
                    position: 'absolute',
                    insetInlineStart: 12,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--muted)',
                    pointerEvents: 'none',
                  }}
                  aria-hidden
                />
                <input
                  type="text"
                  className="input-field"
                  style={{ paddingInlineStart: 36, paddingBlock: 9, fontSize: 15 }}
                  value={gcQuery}
                  onChange={(e) => setGcQuery(e.target.value)}
                  placeholder="Filter instructions or registers (ll, sc, lw, $t0, $9)..."
                  aria-label="Filter instructions or registers"
                />
              </div>

              <div className="row wrap" style={{ gap: 6 }}>
                {(
                  [
                    { id: 'all', label: 'All' },
                    { id: 'atomic', label: 'Atomic ll / sc' },
                    { id: 'R', label: 'R-Format' },
                    { id: 'I', label: 'I-Format' },
                    { id: 'J', label: 'J-Format' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={gcFormat === item.id ? 'btn btn-primary btn-sm' : 'btn btn-sm'}
                    onClick={() => setGcFormat(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Section A: Instructions Table */}
          <div className="table-wrap">
            <div className="table-title row between wrap" style={{ gap: 8 }}>
              <span>MIPS R2000 Instruction Set (R / I / J) — Opcodes &amp; Functs</span>
              <Badge tone="blue">{filteredInstructions.length} instructions</Badge>
            </div>
            <div className="table-scroll">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Instruction</th>
                    <th>Format</th>
                    <th>Opcode (Dec / Hex)</th>
                    <th>Funct</th>
                    <th>Syntax</th>
                    <th>Operation / Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredInstructions.length === 0 ? (
                    <tr>
                      <td colSpan={6} style={{ textAlign: 'center', padding: 24 }}>
                        No instructions match &ldquo;{gcQuery}&rdquo;
                      </td>
                    </tr>
                  ) : (
                    filteredInstructions.map((inst) => (
                      <tr
                        key={inst.mnemonic}
                        style={
                          inst.atomic
                            ? { background: 'var(--rose-soft)' }
                            : undefined
                        }
                      >
                        <td style={{ whiteSpace: 'nowrap' }}>
                          <strong
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: 15,
                              color: inst.atomic ? 'var(--rose)' : 'var(--accent)',
                            }}
                          >
                            {inst.mnemonic}
                          </strong>
                        </td>
                        <td>
                          <Badge
                            tone={
                              inst.format === 'R'
                                ? 'blue'
                                : inst.format === 'I'
                                  ? 'emerald'
                                  : 'violet'
                            }
                          >
                            {inst.format}
                          </Badge>
                        </td>
                        <td
                          style={{
                            fontFamily: 'var(--font-mono)',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {inst.opDec} ({inst.opHex})
                        </td>
                        <td
                          style={{
                            fontFamily: 'var(--font-mono)',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {inst.functDec !== undefined
                            ? `${inst.functDec} (${inst.functHex})`
                            : '—'}
                        </td>
                        <td
                          style={{
                            fontFamily: 'var(--font-mono)',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          <code className="code-inline">{inst.syntax}</code>
                        </td>
                        <td>
                          <div className="stack-sm" style={{ gap: 5 }}>
                            <BiDiText text={inst.meaning} block />
                            {inst.examHot && (
                              <div>
                                <Badge tone={inst.atomic ? 'rose' : 'amber'}>
                                  {inst.examHot}
                                </Badge>
                              </div>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            <div className="table-note">
              <BiDiText
                text="قاعدة سريعة: `andi` / `ori` / `xori` تعمل Zero-Extension للـ 16-bit immediate؛ بينما `addi` / `addiu` / `slti` / `sltiu` / `lw` / `sw` / `ll` / `sc` / `beq` / `bne` تعمل Sign-Extension."
                block
              />
            </div>
          </div>

          {/* Section B: 32 MIPS Registers Table */}
          <div className="table-wrap">
            <div className="table-title row between wrap" style={{ gap: 8 }}>
              <span>MIPS 32 General-Purpose Registers ($0 – $31)</span>
              <Badge tone="emerald">{filteredRegisters.length} / 32 registers</Badge>
            </div>
            <div className="table-scroll">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Register</th>
                    <th>Number</th>
                    <th>Role / Exam Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRegisters.length === 0 ? (
                    <tr>
                      <td colSpan={3} style={{ textAlign: 'center', padding: 24 }}>
                        No registers match &ldquo;{gcQuery}&rdquo;
                      </td>
                    </tr>
                  ) : (
                    filteredRegisters.map((reg) => {
                      const isMidtermHot = reg.num === 9 || reg.num === 12
                      return (
                        <tr
                          key={reg.num}
                          style={isMidtermHot ? { background: 'var(--rose-soft)' } : undefined}
                        >
                          <td
                            style={{
                              fontFamily: 'var(--font-mono)',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            <span className="reg-token">{reg.name}</span>
                          </td>
                          <td
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontWeight: 700,
                              whiteSpace: 'nowrap',
                            }}
                          >
                            ${reg.num}
                          </td>
                          <td>
                            <div className="stack-sm" style={{ gap: 5 }}>
                              <div className="row wrap" style={{ gap: 8 }}>
                                <strong style={{ fontSize: 14.5 }}>{reg.role}</strong>
                                {reg.examNote && (
                                  <Badge tone={reg.examNote.tone}>{reg.examNote.note}</Badge>
                                )}
                              </div>
                              <BiDiText text={reg.usage} block />
                            </div>
                          </td>
                        </tr>
                      )
                    })
                  )}
                </tbody>
              </table>
            </div>
            <div className="table-note">
              <BiDiText
                text="تذكّر في امتحانات د. أحمد شوقي: قد يكتب المسجل برقمه (`$9`, `$12`) أو باسمه (`$t1`, `$t4`, `$v0`, `$v1`). والمسجلان `$sp ($29)` و `$ra ($31)` تابعان لقسم `§2.8` المحذوف."
                block
              />
            </div>
          </div>
        </section>
      )}

      {/* ==================== TAB 3: MISTAKE NOTEBOOK ==================== */}
      {activeTab === 'mistakes' && (
        <section className="stack" aria-label="Mistake Notebook">
          {/* Top Action & Filter Bar */}
          <div className="card card-pad-sm row between wrap" style={{ gap: 12 }}>
            <div className="row wrap" style={{ gap: 8 }}>
              <button
                type="button"
                className={mistakeView === 'active' ? 'btn btn-primary btn-sm' : 'btn btn-sm'}
                onClick={() => setMistakeView('active')}
              >
                Active Mistakes ({activeMistakes.length})
              </button>
              <button
                type="button"
                className={mistakeView === 'resolved' ? 'btn btn-emerald btn-sm' : 'btn btn-sm'}
                onClick={() => setMistakeView('resolved')}
              >
                Resolved ({resolvedMistakes.length})
              </button>
            </div>

            {activeMistakesCount > 0 ? (
              <Link to={archPath('/simulator?mode=mistakes')} className="btn btn-primary">
                <Play size={16} aria-hidden /> Practice All Mistakes in Simulator (
                {activeMistakesCount})
              </Link>
            ) : (
              <Link to={archPath('/simulator')} className="btn btn-sm">
                <Play size={15} aria-hidden /> Open Exam Simulator
              </Link>
            )}
          </div>

          {displayedMistakes.length === 0 ? (
            <EmptyState
              icon={
                mistakeView === 'active' ? (
                  <Sparkles size={26} />
                ) : (
                  <CheckCircle2 size={26} />
                )
              }
              title={
                mistakeView === 'active'
                  ? 'No active mistakes — great job!'
                  : 'No resolved mistakes yet'
              }
              description={
                mistakeView === 'active'
                  ? 'Any question you miss inside lesson quizzes or the Exam Simulator is logged here automatically so you can retry and master it.'
                  : 'As soon as you answer an active mistake correctly, it moves here automatically.'
              }
              action={
                <div className="row wrap" style={{ justifyContent: 'center', gap: 10 }}>
                  <Link to={archPath('/exam/midterm-2026')} className="btn btn-primary btn-sm">
                    Try Midterm Nov 2026
                  </Link>
                  <Link to={archPath('/chapter/1')} className="btn btn-sm">
                    Browse Lessons
                  </Link>
                </div>
              }
            />
          ) : (
            <div className="stack">
              {displayedMistakes.map((mistake) => {
                const fullQuestion = questionLookup.get(mistake.questionId)
                const isExpanded = expandedMistakeId === mistake.questionId
                const lessonId = lessonForTopic(mistake.topic)
                const justSolved = Boolean(celebratedIds[mistake.questionId])

                return (
                  <article
                    key={mistake.questionId}
                    className="card card-pad stack-sm"
                    style={{
                      borderTop: mistake.resolved
                        ? '3px solid var(--emerald)'
                        : '3px solid var(--rose)',
                    }}
                  >
                    {/* Header Metadata */}
                    <div className="row between wrap" style={{ gap: 8 }}>
                      <div className="row wrap" style={{ gap: 6 }}>
                        <Badge tone="blue">{TOPIC_LABEL[mistake.topic]}</Badge>
                        {mistake.source && <Badge>{formatSourceBadge(mistake.source)}</Badge>}
                        <Badge tone={mistake.resolved ? 'emerald' : 'rose'}>
                          {mistake.resolved
                            ? 'Resolved ✓'
                            : `${mistake.attempts} ${mistake.attempts === 1 ? 'miss' : 'misses'}`}
                        </Badge>
                      </div>

                      <span className="muted" style={{ fontSize: 'var(--text-xs)' }}>
                        {formatWhenEn(mistake.lastWrongAt)}
                      </span>
                    </div>

                    {/* Celebratory Banner when resolved inline */}
                    {justSolved && (
                      <div className="feedback-box ok" style={{ marginTop: 4 }}>
                        <div className="row" style={{ gap: 8 }}>
                          <CheckCircle2 size={18} color="var(--emerald)" aria-hidden />
                          <strong>
                            Correct! This question has been marked Resolved ✓
                          </strong>
                        </div>
                      </div>
                    )}

                    {/* Prompt */}
                    {!isExpanded && (
                      <>
                        <div style={{ fontWeight: 600, fontSize: 16, color: 'var(--ink)' }}>
                          <BiDiText text={mistake.prompt} block />
                        </div>

                        <div className="grid-2" style={{ gap: 10 }}>
                          <div
                            className="card-pad-sm"
                            style={{
                              borderRadius: 10,
                              background: 'var(--rose-soft)',
                              border: '1px solid var(--rose-border)',
                              fontSize: 14.5,
                            }}
                          >
                            <strong style={{ color: 'var(--rose)', display: 'block', marginBottom: 4 }}>
                              Your Previous Answer:
                            </strong>
                            <BiDiText text={mistake.given || '—'} block />
                          </div>

                          <div
                            className="card-pad-sm"
                            style={{
                              borderRadius: 10,
                              background: 'var(--emerald-soft)',
                              border: '1px solid var(--emerald-border)',
                              fontSize: 14.5,
                            }}
                          >
                            <strong
                              style={{ color: 'var(--emerald)', display: 'block', marginBottom: 4 }}
                            >
                              Correct Answer:
                            </strong>
                            <BiDiText text={mistake.correct || '—'} block />
                          </div>
                        </div>

                        {mistake.explanation && (
                          <div className="muted" style={{ fontSize: 14.5 }}>
                            <BiDiText text={mistake.explanation} block />
                          </div>
                        )}
                      </>
                    )}

                    {/* Action Buttons Row */}
                    <div className="row between wrap" style={{ gap: 8, paddingTop: 4 }}>
                      <div className="row wrap" style={{ gap: 8 }}>
                        {fullQuestion && (
                          <button
                            type="button"
                            className={isExpanded ? 'btn btn-sm' : 'btn btn-primary btn-sm'}
                            onClick={() =>
                              setExpandedMistakeId(isExpanded ? null : mistake.questionId)
                            }
                          >
                            <RotateCcw size={15} aria-hidden />
                            {isExpanded ? 'Hide Practice Panel' : 'Retry & Resolve Now'}
                          </button>
                        )}

                        {lessonId && (
                          <Link to={archPath(`/lesson/${lessonId}`)} className="btn btn-sm">
                            <BookOpen size={15} aria-hidden /> Study Lesson
                            <ArrowRight size={14} aria-hidden />
                          </Link>
                        )}
                      </div>

                      <div className="row wrap" style={{ gap: 6 }}>
                        {!mistake.resolved && (
                          <button
                            type="button"
                            className="btn btn-sm"
                            style={{
                              borderColor: 'var(--emerald-border)',
                              color: 'var(--emerald)',
                            }}
                            onClick={() => resolveMistake(mistake.questionId)}
                          >
                            <CheckCircle2 size={14} aria-hidden /> Resolved ✓
                          </button>
                        )}
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          style={{ color: 'var(--rose)' }}
                          onClick={() => removeMistake(mistake.questionId)}
                          aria-label="Remove mistake from notebook"
                        >
                          <Trash2 size={14} aria-hidden /> Remove
                        </button>
                      </div>
                    </div>

                    {/* Inline Interactive Retry with QuestionGrader */}
                    {isExpanded && fullQuestion && (
                      <div style={{ marginTop: 6 }}>
                        <QuestionGrader
                          key={`retry-${mistake.questionId}`}
                          question={fullQuestion}
                          showMeta={false}
                          submitLabel="Check Answer & Resolve"
                          onGraded={(res) => {
                            if (res.ok) {
                              resolveMistake(mistake.questionId)
                              setCelebratedIds((prev) => ({
                                ...prev,
                                [mistake.questionId]: true,
                              }))
                            }
                          }}
                        />
                      </div>
                    )}
                  </article>
                )
              })}
            </div>
          )}
        </section>
      )}
    </div>
  )
}
