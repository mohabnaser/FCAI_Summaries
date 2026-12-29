import { useEffect, useId, useMemo, useRef, useState, type CSSProperties } from 'react'
import {
  Activity,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Eye,
  Layers,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Zap,
} from 'lucide-react'
import type { InteractiveVisualVariant } from '../types'
import { BiDiText } from './BiDiText'
import { CacheLocalityLab } from './Ch5Visuals'

const MONO = 'var(--font-mono)'
const EN = 'var(--font-en)'

/* ==========================================================================
   SHARED VISUALIZER SHELL & STYLING HELPERS
   ========================================================================== */

function VisualShell({
  badge,
  badgeTone = 'blue',
  title,
  subtitle,
  scopeBadge,
  children,
}: {
  badge: string
  badgeTone?: 'blue' | 'emerald' | 'amber' | 'rose' | 'violet'
  title: string
  subtitle?: string
  scopeBadge?: string
  children: React.ReactNode
}) {
  return (
    <section
      className="diagram-figure"
      dir="ltr"
      style={{
        border: '1px solid var(--border-strong)',
        boxShadow: 'var(--shadow)',
        minWidth: 0,
        maxWidth: '100%',
      }}
    >
      <div
        className="diagram-header"
        style={{
          flexWrap: 'wrap',
          gap: 10,
          alignItems: 'center',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span className={`badge ${badgeTone}`} style={{ fontFamily: MONO }}>
              <Sparkles size={13} aria-hidden />
              {badge}
            </span>
            {scopeBadge && (
              <span className="badge amber" style={{ fontFamily: MONO }}>
                {scopeBadge}
              </span>
            )}
          </div>
          <strong style={{ fontSize: 17, color: 'var(--ink)' }}>{title}</strong>
          {subtitle && (
            <span style={{ fontSize: 13.5, color: 'var(--muted)' }}>{subtitle}</span>
          )}
        </div>
      </div>

      <div
        style={{
          padding: '16px 18px 18px',
          background: 'var(--surface)',
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          minWidth: 0,
          maxWidth: '100%',
        }}
      >
        {children}
      </div>
    </section>
  )
}

function PillButton({
  active,
  tone = 'blue',
  onClick,
  children,
}: {
  active: boolean
  tone?: 'blue' | 'emerald' | 'amber' | 'rose' | 'violet'
  onClick: () => void
  children: React.ReactNode
}) {
  const toneMap = {
    blue: { bg: 'var(--accent-soft)', border: 'var(--accent)', fg: 'var(--accent)' },
    emerald: { bg: 'var(--emerald-soft)', border: 'var(--emerald)', fg: 'var(--emerald)' },
    amber: { bg: 'var(--amber-soft)', border: 'var(--amber)', fg: 'var(--amber)' },
    rose: { bg: 'var(--rose-soft)', border: 'var(--rose)', fg: 'var(--rose)' },
    violet: { bg: 'var(--violet-soft)', border: 'var(--violet)', fg: 'var(--violet)' },
  }[tone]

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 7,
        padding: '8px 13px',
        borderRadius: 10,
        border: `1.5px solid ${active ? toneMap.border : 'var(--border)'}`,
        background: active ? toneMap.bg : 'var(--surface-2)',
        color: active ? toneMap.fg : 'var(--ink-2)',
        fontFamily: MONO,
        fontSize: 13,
        fontWeight: active ? 700 : 600,
        cursor: 'pointer',
        transition: 'all 0.16s ease',
        boxShadow: active ? 'var(--shadow-sm)' : 'none',
      }}
    >
      {children}
    </button>
  )
}

/* ==========================================================================
   1. INTERACTIVE DATAPATH (§4.1 & §4.3 — BLACK DATA PATHS ONLY)
   ========================================================================== */

type DatapathInstrId = 'r-type' | 'lw' | 'sw' | 'beq-t' | 'beq-nt'

type UnitState = 'active' | 'computed-unused' | 'idle'

type UnitKey =
  | 'pc'
  | 'add4'
  | 'imem'
  | 'wreg-mux'
  | 'regfile'
  | 'signext'
  | 'shift2'
  | 'branch-adder'
  | 'alusrc-mux'
  | 'alu'
  | 'dmem'
  | 'wb-mux'
  | 'nextpc-mux'

interface DatapathPreset {
  id: DatapathInstrId
  pill: string
  asm: string
  category: string
  zeroFlag: '0' | '1' | 'unused'
  units: Record<UnitKey, UnitState>
  activeWires: Set<string>
  computedUnusedWires: Set<string>
  muxSummary: { label: string; value: string; tone: 'blue' | 'emerald' | 'amber' | 'rose' }[]
  noteAr: string
  unusedNoteAr: string
}

const DATAPATH_PRESETS: Record<DatapathInstrId, DatapathPreset> = {
  'r-type': {
    id: 'r-type',
    pill: 'R-format: add $t0, $s1, $s2',
    asm: 'add $t0, $s1, $s2',
    category: 'R-Format Arithmetic',
    zeroFlag: 'unused',
    units: {
      pc: 'active',
      add4: 'active',
      imem: 'active',
      'wreg-mux': 'active',
      regfile: 'active',
      signext: 'computed-unused',
      shift2: 'computed-unused',
      'branch-adder': 'computed-unused',
      'alusrc-mux': 'active',
      alu: 'active',
      dmem: 'idle',
      'wb-mux': 'active',
      'nextpc-mux': 'active',
    },
    activeWires: new Set([
      'pc-imem',
      'pc-add4',
      'add4-nextpc',
      'nextpc-loop',
      'imem-rs',
      'imem-rt',
      'imem-rd',
      'wreg-rf',
      'rf-rd1-alu',
      'rf-rd2-alumux',
      'alumux-alu',
      'alu-bypass-wb',
      'wb-loop',
    ]),
    computedUnusedWires: new Set([
      'imem-imm',
      'signext-shift',
      'signext-alumux',
      'shift-badd',
      'add4-badd',
      'badd-nextpc',
    ]),
    muxSummary: [
      { label: 'Write-Reg Mux', value: '[15:11] rd ($t0)', tone: 'emerald' },
      { label: 'ALU 2nd Input', value: 'Read Data 2 ($s2)', tone: 'blue' },
      { label: 'Write-Back Mux', value: 'ALU Result (bypass D-Mem)', tone: 'emerald' },
      { label: 'Next-PC Mux', value: 'PC + 4', tone: 'blue' },
    ],
    noteAr:
      'في أمر `add $t0, $s1, $s2` (R-format): الـ `Instruction Memory` بتطلّع `[25:21]` (`rs=$s1`) و `[20:16]` (`rt=$s2`) للـ `Register File`، والـ `Write-Reg Mux` بيختار `[15:11]` (`rd=$t0`). الـ `Main ALU` بيجمع `Read Data 1 + Read Data 2`، والنتيجة بتعدّي من تحت `Data Memory` مباشرة على `Write-Back Mux` وترجع تتكتب في `$t0`، بينما `PC` بيتحدث لـ `PC + 4`.',
    unusedNoteAr:
      'فكرة `Ex 4.1` المهمة جداً: في الـ Single-Cycle Datapath، الوحدات الـ Combinational زي `Sign-Extend` و `Shift Left 2` و `Branch Adder` شغّالة كل Cycle وبتطلع أرقام (بالأصفر) لكن الـ Muxes بترمي ناتجها! أما `Data Memory` فمقفولة تماماً (`Idle / Disabled`) لأنها لا بتقرأ ولا بتكتب.',
  },
  lw: {
    id: 'lw',
    pill: 'Load Word: lw $t0, 8($s3)',
    asm: 'lw $t0, 8($s3)',
    category: 'Memory Load (Longest Path!)',
    zeroFlag: 'unused',
    units: {
      pc: 'active',
      add4: 'active',
      imem: 'active',
      'wreg-mux': 'active',
      regfile: 'active',
      signext: 'active',
      shift2: 'computed-unused',
      'branch-adder': 'computed-unused',
      'alusrc-mux': 'active',
      alu: 'active',
      dmem: 'active',
      'wb-mux': 'active',
      'nextpc-mux': 'active',
    },
    activeWires: new Set([
      'pc-imem',
      'pc-add4',
      'add4-nextpc',
      'nextpc-loop',
      'imem-rs',
      'imem-rt-wreg',
      'wreg-rf',
      'imem-imm',
      'rf-rd1-alu',
      'signext-alumux',
      'alumux-alu',
      'alu-dmem-addr',
      'dmem-wb',
      'wb-loop',
    ]),
    computedUnusedWires: new Set([
      'imem-rt',
      'rf-rd2-alumux',
      'signext-shift',
      'shift-badd',
      'add4-badd',
      'badd-nextpc',
    ]),
    muxSummary: [
      { label: 'Write-Reg Mux', value: '[20:16] rt ($t0)', tone: 'emerald' },
      { label: 'ALU 2nd Input', value: 'Sign-Extend (imm = 8)', tone: 'blue' },
      { label: 'Write-Back Mux', value: 'Data Memory Read Data', tone: 'emerald' },
      { label: 'Next-PC Mux', value: 'PC + 4', tone: 'blue' },
    ],
    noteAr:
      'أمر `lw $t0, 8($s3)` هو **أطول Critical Path** في الـ Single-Cycle CPU لأنه بيعدّي على الـ 5 مراحل كلها: `PC → I-Mem → Reg File ($s3) + Sign-Extend (8) → Main ALU ($s3 + 8) → Data Memory (Read) → WB Mux → Register File ($t0)`. لاحظ إن الـ Destination Register هنا جاي من `[20:16] rt` مش `rd`!',
    unusedNoteAr:
      'حتى في `lw`: الـ `Register File` بيقرأ `Read Data 2` والـ `Shift Left 2` و `Branch Adder` بيحسبوا Target Address في الخلفية (بالأصفر) لكن الـ `ALU Src Mux` والـ `Next-PC Mux` بيتجاهلوا مخرجاتهم. الـ `Data Memory` هنا نشطة للقراءة فقط (Write Data port غير مستخدم).',
  },
  sw: {
    id: 'sw',
    pill: 'Store Word: sw $t0, 8($s3)',
    asm: 'sw $t0, 8($s3)',
    category: 'Memory Store (No Write-Back)',
    zeroFlag: 'unused',
    units: {
      pc: 'active',
      add4: 'active',
      imem: 'active',
      'wreg-mux': 'computed-unused',
      regfile: 'active',
      signext: 'active',
      shift2: 'computed-unused',
      'branch-adder': 'computed-unused',
      'alusrc-mux': 'active',
      alu: 'active',
      dmem: 'active',
      'wb-mux': 'computed-unused',
      'nextpc-mux': 'active',
    },
    activeWires: new Set([
      'pc-imem',
      'pc-add4',
      'add4-nextpc',
      'nextpc-loop',
      'imem-rs',
      'imem-rt',
      'imem-imm',
      'rf-rd1-alu',
      'rf-rd2-dmem',
      'signext-alumux',
      'alumux-alu',
      'alu-dmem-addr',
    ]),
    computedUnusedWires: new Set([
      'imem-rt-wreg',
      'imem-rd',
      'wreg-rf',
      'signext-shift',
      'shift-badd',
      'add4-badd',
      'badd-nextpc',
      'alu-bypass-wb',
      'wb-loop',
    ]),
    muxSummary: [
      { label: 'Write-Reg Mux', value: "Don't Care (No Reg Write)", tone: 'rose' },
      { label: 'ALU 2nd Input', value: 'Sign-Extend (imm = 8)', tone: 'blue' },
      { label: 'Data Mem Write', value: 'Read Data 2 ($t0) → Mem[$s3+8]', tone: 'emerald' },
      { label: 'Next-PC Mux', value: 'PC + 4', tone: 'blue' },
    ],
    noteAr:
      'في أمر `sw $t0, 8($s3)`: الـ `Register File` بيقرأ اتنين Registers مع بعض: `rs=$s3` (الـ Base Address يروح للـ `ALU` يتجمع مع `Sign-Extend(8)`)، و `rt=$t0` (القيمة نفسها تخرج من `Read Data 2` وتروح مباشرة لـ `Write Data` في الـ `Data Memory`). ومفيش أي كتابة راجعة للـ `Register File`!',
    unusedNoteAr:
      'في `sw`: الـ `Write-Reg Mux` والـ `Write-Back Mux` مخرجاتهم مهملة (Don’t Care) لأن بوابة الكتابة في الـ `Register File` مقفولة، وكمان `Shift Left 2` و `Branch Adder` نواتجهم بتترمي عند `Next-PC Mux`.',
  },
  'beq-t': {
    id: 'beq-t',
    pill: 'beq $s1, $s2, Label (Taken)',
    asm: 'beq $s1, $s2, Label   [Zero = 1]',
    category: 'Conditional Branch — Taken',
    zeroFlag: '1',
    units: {
      pc: 'active',
      add4: 'active',
      imem: 'active',
      'wreg-mux': 'computed-unused',
      regfile: 'active',
      signext: 'active',
      shift2: 'active',
      'branch-adder': 'active',
      'alusrc-mux': 'active',
      alu: 'active',
      dmem: 'idle',
      'wb-mux': 'computed-unused',
      'nextpc-mux': 'active',
    },
    activeWires: new Set([
      'pc-imem',
      'pc-add4',
      'add4-badd',
      'imem-rs',
      'imem-rt',
      'imem-imm',
      'rf-rd1-alu',
      'rf-rd2-alumux',
      'alumux-alu',
      'signext-shift',
      'shift-badd',
      'badd-nextpc',
      'nextpc-loop',
    ]),
    computedUnusedWires: new Set([
      'add4-nextpc',
      'imem-rt-wreg',
      'imem-rd',
      'wreg-rf',
      'alu-bypass-wb',
      'wb-loop',
    ]),
    muxSummary: [
      { label: 'ALU Comparison', value: '$s1 − $s2 = 0  →  Zero = 1', tone: 'emerald' },
      { label: 'Branch Target', value: '(PC + 4) + (SignExt(imm) << 2)', tone: 'emerald' },
      { label: 'Data Memory & WB', value: 'Unused (No Mem, No Reg Write)', tone: 'rose' },
      { label: 'Next-PC Mux', value: 'Branch Target (Taken!)', tone: 'emerald' },
    ],
    noteAr:
      'في أمر `beq $s1, $s2, Label` لما يكون **Taken**: في مسارين شغّالين بالتوازي! (1) الـ `Main ALU` بيطرح `$s1 − $s2` فـ يطلع `Zero = 1`. (2) في نفس الوقت فوق: `Sign-Extend(imm)` يدخل على `Shift Left 2` (عشان نحول Word Offset لـ Byte Offset) ويتجمع مع `PC + 4` في الـ `Branch Adder`. وطالما `Zero = 1`، الـ `Next-PC Mux` بيختار **Branch Target** ويرجّعه للـ `PC`!',
    unusedNoteAr:
      'الـ `Data Memory` مقفولة تماماً (`Idle`) في `beq` ومفيش كتابة في الـ `Register File`، فـ `Write-Reg Mux` و `Write-Back Mux` نواتجهم مهملة، وناتج `PC + 4` بيتجاهله الـ `Next-PC Mux` لصالح Branch Target.',
  },
  'beq-nt': {
    id: 'beq-nt',
    pill: 'beq $s1, $s2, Label (Not Taken)',
    asm: 'beq $s1, $s2, Label   [Zero = 0]',
    category: 'Conditional Branch — Not Taken',
    zeroFlag: '0',
    units: {
      pc: 'active',
      add4: 'active',
      imem: 'active',
      'wreg-mux': 'computed-unused',
      regfile: 'active',
      signext: 'computed-unused',
      shift2: 'computed-unused',
      'branch-adder': 'computed-unused',
      'alusrc-mux': 'active',
      alu: 'active',
      dmem: 'idle',
      'wb-mux': 'computed-unused',
      'nextpc-mux': 'active',
    },
    activeWires: new Set([
      'pc-imem',
      'pc-add4',
      'add4-nextpc',
      'nextpc-loop',
      'imem-rs',
      'imem-rt',
      'rf-rd1-alu',
      'rf-rd2-alumux',
      'alumux-alu',
    ]),
    computedUnusedWires: new Set([
      'imem-imm',
      'signext-shift',
      'shift-badd',
      'add4-badd',
      'badd-nextpc',
      'imem-rt-wreg',
      'imem-rd',
      'wreg-rf',
      'alu-bypass-wb',
      'wb-loop',
    ]),
    muxSummary: [
      { label: 'ALU Comparison', value: '$s1 − $s2 ≠ 0  →  Zero = 0', tone: 'amber' },
      { label: 'Branch Adder', value: 'Computed target, discarded by Mux', tone: 'amber' },
      { label: 'Data Memory & WB', value: 'Unused (No Mem, No Reg Write)', tone: 'rose' },
      { label: 'Next-PC Mux', value: 'PC + 4 (Fall Through)', tone: 'blue' },
    ],
    noteAr:
      'في أمر `beq` لما يكون **Not Taken**: الـ `Main ALU` بيطرح `$s1 − $s2` فـ الناتج لا يساوي صفر (`Zero = 0`). الـ `Branch Adder` فوق بيكون حسب العنوان بالفعل بالتوازي، لكن عشان `Zero = 0` الـ `Next-PC Mux` بيرمي Branch Target ويختار **`PC + 4`** (التعليمة اللي بعدها مباشرة)!',
    unusedNoteAr:
      'لاحظ الجمال هنا: لما `beq` يطلع **Not Taken**، كل مسار حساب الـ Target (`Sign-Extend → Shift Left 2 → Branch Adder`) اشتغل وحسب القيمة لكن اترمت عند الـ `Next-PC Mux` (بالأصفر)، والـ `Data Memory` مقفولة (`Idle`).',
  },
}

const DATAPATH_ORDER: DatapathInstrId[] = ['r-type', 'lw', 'sw', 'beq-t', 'beq-nt']

export function InteractiveDatapath({
  title = 'Interactive Single-Cycle MIPS Datapath Explorer (§4.1 & §4.3)',
  subtitle = 'Click any instruction class to trace active black data wires, Mux choices, and idle hardware units.',
}: {
  title?: string
  subtitle?: string
}) {
  const rawId = useId()
  const uid = 'dp' + rawId.replace(/[^a-zA-Z0-9]/g, '')
  const [selected, setSelected] = useState<DatapathInstrId>('lw')
  const [showUnused, setShowUnused] = useState(false)

  const preset = DATAPATH_PRESETS[selected]

  const unitStyle = (key: UnitKey) => {
    const st = preset.units[key]
    if (st === 'active') {
      const isHighlightEmerald =
        (selected === 'lw' && (key === 'dmem' || key === 'wb-mux')) ||
        (selected === 'sw' && key === 'dmem') ||
        (selected === 'beq-t' && (key === 'branch-adder' || key === 'shift2' || key === 'nextpc-mux')) ||
        (selected === 'r-type' && (key === 'alu' || key === 'wb-mux'))
      return {
        fill: isHighlightEmerald ? 'var(--diag-emerald-fill)' : 'var(--diag-blue-fill)',
        stroke: isHighlightEmerald ? 'var(--diag-emerald)' : 'var(--diag-blue)',
        strokeWidth: 2.3,
        opacity: 1,
        badge: null as string | null,
      }
    }
    if (showUnused) {
      if (st === 'computed-unused') {
        return {
          fill: 'var(--diag-amber-fill)',
          stroke: 'var(--diag-amber)',
          strokeWidth: 1.9,
          opacity: 0.96,
          badge: 'Computed (Unused)',
        }
      }
      return {
        fill: 'var(--diag-rose-fill)',
        stroke: 'var(--diag-rose)',
        strokeWidth: 1.9,
        opacity: 0.96,
        badge: 'Idle / Disabled',
      }
    }
    return {
      fill: 'var(--diag-box)',
      stroke: 'var(--diag-stroke)',
      strokeWidth: 1.3,
      opacity: 0.28,
      badge: null as string | null,
    }
  }

  const wireProps = (id: string, emeraldOverride = false) => {
    const isActive = preset.activeWires.has(id)
    const isCompUnused = preset.computedUnusedWires.has(id)
    if (isActive) {
      const col = emeraldOverride ? 'var(--diag-emerald)' : 'var(--diag-blue)'
      const mk = emeraldOverride ? `url(#${uid}-emerald)` : `url(#${uid}-blue)`
      return {
        stroke: col,
        strokeWidth: 2.6,
        opacity: 1,
        strokeDasharray: undefined as string | undefined,
        markerEnd: mk,
      }
    }
    if (showUnused && isCompUnused) {
      return {
        stroke: 'var(--diag-amber)',
        strokeWidth: 1.8,
        opacity: 0.85,
        strokeDasharray: '5 4',
        markerEnd: `url(#${uid}-amber)`,
      }
    }
    return {
      stroke: 'var(--diag-muted)',
      strokeWidth: 1.3,
      opacity: 0.22,
      strokeDasharray: undefined as string | undefined,
      markerEnd: `url(#${uid}-muted)`,
    }
  }

  const pcS = unitStyle('pc')
  const add4S = unitStyle('add4')
  const imemS = unitStyle('imem')
  const wregS = unitStyle('wreg-mux')
  const rfS = unitStyle('regfile')
  const sextS = unitStyle('signext')
  const sh2S = unitStyle('shift2')
  const baddS = unitStyle('branch-adder')
  const alusrcS = unitStyle('alusrc-mux')
  const aluS = unitStyle('alu')
  const dmemS = unitStyle('dmem')
  const wbS = unitStyle('wb-mux')
  const npcS = unitStyle('nextpc-mux')

  return (
    <VisualShell
      badge="INTERACTIVE DATAPATH"
      badgeTone="blue"
      title={title}
      subtitle={subtitle}
      scopeBadge="Black Data Paths Only · Blue Control Lines Excluded (Midterm 2 Scope)"
    >
      {/* Controls Row */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {DATAPATH_ORDER.map((id) => (
            <PillButton
              key={id}
              active={selected === id}
              tone={id === 'beq-t' ? 'emerald' : id === 'beq-nt' ? 'amber' : 'blue'}
              onClick={() => setSelected(id)}
            >
              {DATAPATH_PRESETS[id].pill}
            </PillButton>
          ))}
        </div>

        <button
          type="button"
          className={`btn btn-sm ${showUnused ? 'btn-primary' : ''}`}
          onClick={() => setShowUnused((v) => !v)}
          aria-pressed={showUnused}
          style={{ fontFamily: MONO }}
        >
          <Eye size={14} aria-hidden />
          {showUnused ? 'Unused / Idle Highlight: ON (Ex 4.1)' : 'Highlight Unused / Idle Blocks'}
        </button>
      </div>

      {/* Active Instruction Header Strip */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
          padding: '10px 14px',
          borderRadius: 11,
          background: 'var(--bg-subtle)',
          border: '1px solid var(--border)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <span className="badge blue" style={{ fontFamily: MONO }}>
            <Cpu size={13} aria-hidden />
            {preset.category}
          </span>
          <code className="code-inline" style={{ fontSize: 14 }}>
            {preset.asm}
          </code>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 12.5, fontFamily: MONO, color: 'var(--muted)' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <span style={{ width: 10, height: 10, borderRadius: 3, background: 'var(--diag-blue)' }} />
            Active Path
          </span>
          {showUnused && (
            <>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <span style={{ width: 10, height: 10, borderRadius: 3, background: 'var(--diag-amber)' }} />
                Computes Unused Output
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <span style={{ width: 10, height: 10, borderRadius: 3, background: 'var(--diag-rose)' }} />
                Idle / Disabled
              </span>
            </>
          )}
        </div>
      </div>

      {/* SVG Single-Cycle Datapath Canvas */}
      <div
        className="diagram-canvas"
        style={{
          borderRadius: 14,
          border: '1px solid var(--border)',
          padding: '14px 12px',
        }}
      >
        <svg viewBox="0 0 920 430" role="img" aria-label={`Interactive MIPS Datapath tracing ${preset.asm}`}>
          <defs>
            {[
              { k: 'blue', f: 'var(--diag-blue)' },
              { k: 'emerald', f: 'var(--diag-emerald)' },
              { k: 'amber', f: 'var(--diag-amber)' },
              { k: 'rose', f: 'var(--diag-rose)' },
              { k: 'muted', f: 'var(--diag-muted)' },
            ].map((m) => (
              <marker
                key={m.k}
                id={`${uid}-${m.k}`}
                viewBox="0 0 10 10"
                refX="9"
                refY="5"
                markerWidth="6.5"
                markerHeight="6.5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill={m.f} />
              </marker>
            ))}
          </defs>

          {/* ================= DATA WIRES (ALL BLACK DATA PATHS — ZERO BLUE CONTROL WIRES) ================= */}

          {/* Next-PC Feedback Loop (Top Margin y=18 -> Left x=14 -> PC) */}
          <path
            d="M 818 66 L 896 66 L 896 16 L 14 16 L 14 232 L 29 232"
            fill="none"
            {...wireProps('nextpc-loop', selected === 'beq-t')}
          />

          {/* PC -> Instruction Memory */}
          <line x1={82} y1={232} x2={112} y2={232} {...wireProps('pc-imem')} />

          {/* PC -> +4 Adder */}
          <path d="M 96 232 L 96 68 L 122 68" fill="none" {...wireProps('pc-add4')} />

          {/* +4 Adder shared trunk (always active on every instruction) -> Branch Adder & Next-PC Mux */}
          <line
            x1={212}
            y1={68}
            x2={526}
            y2={68}
            stroke={selected === 'beq-t' ? 'var(--diag-emerald)' : 'var(--diag-blue)'}
            strokeWidth={2.8}
          />
          <path d="M 526 68 L 560 68" fill="none" {...wireProps('add4-badd', selected === 'beq-t')} />

          {/* +4 Adder -> Next-PC Mux (input 0) */}
          <path d="M 526 68 L 526 36 L 732 36 L 732 52 L 764 52" fill="none" {...wireProps('add4-nextpc')} />
          <text x={630} y={31} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>
            PC + 4
          </text>

          {/* Branch Adder -> Next-PC Mux (input 1) */}
          <path d="M 678 72 L 732 72 L 732 82 L 764 82" fill="none" {...wireProps('badd-nextpc', selected === 'beq-t')} />

          {/* Instruction Memory Output Trunk -> Bit Slices */}
          <line x1={226} y1={232} x2={248} y2={232} stroke="var(--diag-blue)" strokeWidth={2.4} />
          <line x1={248} y1={174} x2={248} y2={360} stroke="var(--diag-blue)" strokeWidth={2} />

          {/* [25:21] rs -> RegFile RR1 */}
          <path d="M 248 186 L 332 186" fill="none" {...wireProps('imem-rs')} />
          <text x={288} y={179} textAnchor="middle" fill="var(--diag-ink)" fontSize={12} fontFamily={MONO} fontWeight={600}>
            [25:21] rs
          </text>

          {/* [20:16] rt shared stub -> RegFile RR2 & Write-Reg Mux */}
          <line
            x1={248}
            y1={216}
            x2={262}
            y2={216}
            stroke={selected === 'lw' ? 'var(--diag-emerald)' : 'var(--diag-blue)'}
            strokeWidth={2.6}
          />
          <path d="M 262 216 L 332 216" fill="none" {...wireProps('imem-rt')} />
          <text x={294} y={209} textAnchor="middle" fill="var(--diag-ink)" fontSize={12} fontFamily={MONO} fontWeight={600}>
            [20:16] rt
          </text>

          {/* [20:16] rt branch -> Write-Reg Mux (input 0) */}
          <path d="M 262 216 L 262 250 L 281 250" fill="none" {...wireProps('imem-rt-wreg', selected === 'lw')} />

          {/* [15:11] rd -> Write-Reg Mux (input 1) */}
          <path d="M 248 276 L 281 276" fill="none" {...wireProps('imem-rd', selected === 'r-type')} />
          <text x={238} y={302} textAnchor="end" fill="var(--diag-muted)" fontSize={11.5} fontFamily={MONO}>
            [15:11] rd
          </text>

          {/* Write-Reg Mux -> RegFile Write Reg */}
          <line x1={317} y1={263} x2={332} y2={263} {...wireProps('wreg-rf', true)} />

          {/* [15:0] imm -> Sign-Extend */}
          <path d="M 248 360 L 340 360" fill="none" {...wireProps('imem-imm')} />
          <text x={238} y={365} textAnchor="end" fill="var(--diag-ink)" fontSize={11.5} fontFamily={MONO} fontWeight={600}>
            [15:0] imm
          </text>

          {/* RegFile Read Data 1 -> Main ALU top input */}
          <path d="M 460 194 L 564 194" fill="none" {...wireProps('rf-rd1-alu')} />

          {/* RegFile Read Data 2 shared stub -> ALU Src Mux & Data Memory Write Data */}
          <line
            x1={460}
            y1={242}
            x2={484}
            y2={242}
            stroke={
              selected === 'sw'
                ? 'var(--diag-emerald)'
                : selected === 'lw'
                  ? (showUnused ? 'var(--diag-amber)' : 'var(--diag-stroke)')
                  : 'var(--diag-blue)'
            }
            strokeWidth={selected === 'lw' ? (showUnused ? 1.8 : 1.5) : 2.6}
            strokeDasharray={selected === 'lw' && showUnused ? '5 4' : undefined}
            opacity={selected === 'lw' ? (showUnused ? 0.85 : 0.25) : 1}
          />
          <path d="M 484 242 L 502 242" fill="none" {...wireProps('rf-rd2-alumux')} />

          {/* RegFile Read Data 2 -> Data Memory Write Data (sw path!) */}
          <path
            d="M 484 242 L 484 312 L 692 312 L 692 286 L 700 286"
            fill="none"
            {...wireProps('rf-rd2-dmem', selected === 'sw')}
          />

          {/* Sign-Extend shared trunk -> Shift Left 2 & ALU Src Mux */}
          <path
            d="M 456 360 L 472 360 L 472 268"
            fill="none"
            stroke={
              selected === 'beq-t'
                ? 'var(--diag-emerald)'
                : selected === 'r-type'
                  ? (showUnused ? 'var(--diag-amber)' : 'var(--diag-stroke)')
                  : 'var(--diag-blue)'
            }
            strokeWidth={selected === 'r-type' ? (showUnused ? 1.8 : 1.5) : 2.6}
            strokeDasharray={selected === 'r-type' && showUnused ? '5 4' : undefined}
            opacity={selected === 'r-type' ? (showUnused ? 0.85 : 0.25) : 1}
          />
          <path d="M 472 268 L 472 122 L 484 122" fill="none" {...wireProps('signext-shift', selected === 'beq-t')} />

          {/* Sign-Extend Output -> ALU Src Mux (input 1) */}
          <path d="M 472 268 L 502 268" fill="none" {...wireProps('signext-alumux')} />

          {/* Shift Left 2 -> Branch Adder bottom input */}
          <path d="M 520 104 L 520 84 L 560 84" fill="none" {...wireProps('shift-badd', selected === 'beq-t')} />

          {/* ALU Src Mux -> Main ALU bottom input */}
          <line x1={538} y1={255} x2={564} y2={255} {...wireProps('alumux-alu')} />

          {/* Main ALU Result shared stub -> Data Memory Address & WB Bypass */}
          <line
            x1={666}
            y1={232}
            x2={676}
            y2={232}
            stroke={
              selected === 'r-type' || selected === 'lw' || selected === 'sw'
                ? 'var(--diag-emerald)'
                : (showUnused ? 'var(--diag-amber)' : 'var(--diag-stroke)')
            }
            strokeWidth={selected === 'beq-t' || selected === 'beq-nt' ? (showUnused ? 1.8 : 1.5) : 2.8}
            strokeDasharray={(selected === 'beq-t' || selected === 'beq-nt') && showUnused ? '5 4' : undefined}
            opacity={selected === 'beq-t' || selected === 'beq-nt' ? (showUnused ? 0.85 : 0.25) : 1}
          />
          <line x1={676} y1={232} x2={700} y2={232} {...wireProps('alu-dmem-addr', selected === 'sw' || selected === 'lw')} />

          {/* Main ALU Result -> Bypass under Data Memory -> WB Mux (input 0) */}
          <path
            d="M 676 232 L 676 340 L 824 340 L 824 256 L 838 256"
            fill="none"
            {...wireProps('alu-bypass-wb', selected === 'r-type')}
          />

          {/* Data Memory Read Data -> WB Mux (input 1) */}
          <line x1={812} y1={224} x2={838} y2={224} {...wireProps('dmem-wb', selected === 'lw')} />

          {/* WB Mux Output -> Bottom Feedback Loop -> RegFile Write Data */}
          <path
            d="M 876 240 L 898 240 L 898 408 L 320 408 L 320 294 L 332 294"
            fill="none"
            {...wireProps('wb-loop', true)}
          />
          <text x={610} y={402} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>
            Write-Back Data Bus (32-bit) → Register File Write Data
          </text>

          {/* ================= HARDWARE BLOCKS ================= */}

          {/* PC */}
          <g opacity={pcS.opacity}>
            <rect x={30} y={194} width={52} height={76} rx={9} fill={pcS.fill} stroke={pcS.stroke} strokeWidth={pcS.strokeWidth} />
            <text x={56} y={237} textAnchor="middle" fill="var(--diag-ink)" fontSize={15} fontFamily={MONO} fontWeight={800}>
              PC
            </text>
          </g>

          {/* +4 Adder */}
          <g opacity={add4S.opacity}>
            <rect x={124} y={42} width={88} height={52} rx={9} fill={add4S.fill} stroke={add4S.stroke} strokeWidth={add4S.strokeWidth} />
            <text x={168} y={65} textAnchor="middle" fill="var(--diag-ink)" fontSize={13} fontFamily={EN} fontWeight={700}>
              +4 Adder
            </text>
            <text x={168} y={83} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>
              PC + 4
            </text>
          </g>

          {/* Instruction Memory */}
          <g opacity={imemS.opacity}>
            <rect x={114} y={176} width={112} height={112} rx={11} fill={imemS.fill} stroke={imemS.stroke} strokeWidth={imemS.strokeWidth} />
            <text x={170} y={220} textAnchor="middle" fill="var(--diag-ink)" fontSize={13} fontFamily={EN} fontWeight={700}>
              Instruction
            </text>
            <text x={170} y={238} textAnchor="middle" fill="var(--diag-ink)" fontSize={13} fontFamily={EN} fontWeight={700}>
              Memory
            </text>
            <text x={170} y={262} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>
              Instr[31:0]
            </text>
          </g>

          {/* Write-Reg Mux */}
          <g opacity={wregS.opacity}>
            <rect x={283} y={238} width={34} height={50} rx={12} fill={wregS.fill} stroke={wregS.stroke} strokeWidth={wregS.strokeWidth} />
            <text x={300} y={254} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>
              rt
            </text>
            <text x={300} y={268} textAnchor="middle" fill="var(--diag-ink)" fontSize={12} fontFamily={MONO} fontWeight={800}>
              M
            </text>
            <text x={300} y={282} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>
              rd
            </text>
          </g>

          {/* Register File */}
          <g opacity={rfS.opacity}>
            <rect x={334} y={150} width={126} height={162} rx={11} fill={rfS.fill} stroke={rfS.stroke} strokeWidth={rfS.strokeWidth} />
            <text x={397} y={169} textAnchor="middle" fill="var(--diag-ink)" fontSize={13.5} fontFamily={EN} fontWeight={700}>
              Register File
            </text>
            <text x={342} y={190} fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>RR1</text>
            <text x={342} y={220} fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>RR2</text>
            <text x={342} y={267} fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>WReg</text>
            <text x={342} y={298} fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>WData</text>
            <text x={452} y={198} textAnchor="end" fill="var(--diag-ink)" fontSize={12} fontFamily={MONO} fontWeight={600}>RD1</text>
            <text x={452} y={246} textAnchor="end" fill="var(--diag-ink)" fontSize={12} fontFamily={MONO} fontWeight={600}>RD2</text>
          </g>

          {/* Sign-Extend */}
          <g opacity={sextS.opacity}>
            <rect x={342} y={336} width={114} height={48} rx={22} fill={sextS.fill} stroke={sextS.stroke} strokeWidth={sextS.strokeWidth} />
            <text x={399} y={357} textAnchor="middle" fill="var(--diag-ink)" fontSize={13} fontFamily={EN} fontWeight={700}>
              Sign-Extend
            </text>
            <text x={399} y={374} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>
              16 → 32 bit
            </text>
          </g>

          {/* Shift Left 2 */}
          <g opacity={sh2S.opacity}>
            <rect x={486} y={104} width={68} height={38} rx={17} fill={sh2S.fill} stroke={sh2S.stroke} strokeWidth={sh2S.strokeWidth} />
            <text x={520} y={127} textAnchor="middle" fill="var(--diag-ink)" fontSize={12} fontFamily={MONO} fontWeight={700}>
              &lt;&lt; 2
            </text>
          </g>

          {/* Branch Adder */}
          <g opacity={baddS.opacity}>
            <rect x={562} y={46} width={116} height={54} rx={10} fill={baddS.fill} stroke={baddS.stroke} strokeWidth={baddS.strokeWidth} />
            <text x={620} y={69} textAnchor="middle" fill="var(--diag-ink)" fontSize={13} fontFamily={EN} fontWeight={700}>
              Branch Adder
            </text>
            <text x={620} y={88} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>
              PC+4 + off&lt;&lt;2
            </text>
          </g>

          {/* Next-PC Mux */}
          <g opacity={npcS.opacity}>
            <rect x={766} y={36} width={52} height={60} rx={13} fill={npcS.fill} stroke={npcS.stroke} strokeWidth={npcS.strokeWidth} />
            <text x={792} y={53} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>0:+4</text>
            <text x={792} y={70} textAnchor="middle" fill="var(--diag-ink)" fontSize={12} fontFamily={MONO} fontWeight={800}>MUX</text>
            <text x={792} y={87} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>1:Br</text>
          </g>

          {/* ALU Src Mux */}
          <g opacity={alusrcS.opacity}>
            <rect x={504} y={226} width={34} height={58} rx={12} fill={alusrcS.fill} stroke={alusrcS.stroke} strokeWidth={alusrcS.strokeWidth} />
            <text x={521} y={243} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>R2</text>
            <text x={521} y={259} textAnchor="middle" fill="var(--diag-ink)" fontSize={12} fontFamily={MONO} fontWeight={800}>M</text>
            <text x={521} y={276} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>Im</text>
          </g>

          {/* Main ALU (Iconic Notched Polygon!) */}
          <g opacity={aluS.opacity}>
            <polygon
              points="566,170 666,196 666,262 566,288 566,244 584,229 566,214"
              fill={aluS.fill}
              stroke={aluS.stroke}
              strokeWidth={aluS.strokeWidth}
              strokeLinejoin="round"
            />
            <text x={622} y={226} textAnchor="middle" fill="var(--diag-ink)" fontSize={15} fontFamily={EN} fontWeight={800}>
              ALU
            </text>
            <text x={622} y={245} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>
              {selected === 'r-type' ? 'ADD' : selected.startsWith('beq') ? 'SUB' : 'Base+Off'}
            </text>
          </g>

          {/* Zero Status Pill next to ALU (NO blue control wire!) */}
          <g opacity={selected.startsWith('beq') ? 1 : showUnused ? 0.9 : 0.3}>
            <rect
              x={608}
              y={144}
              width={74}
              height={24}
              rx={12}
              fill={
                preset.zeroFlag === '1'
                  ? 'var(--diag-emerald-fill)'
                  : preset.zeroFlag === '0'
                    ? 'var(--diag-amber-fill)'
                    : 'var(--diag-box)'
              }
              stroke={
                preset.zeroFlag === '1'
                  ? 'var(--diag-emerald)'
                  : preset.zeroFlag === '0'
                    ? 'var(--diag-amber)'
                    : 'var(--diag-stroke)'
              }
              strokeWidth={1.5}
            />
            <text
              x={645}
              y={160}
              textAnchor="middle"
              fill={
                preset.zeroFlag === '1'
                  ? 'var(--diag-emerald)'
                  : preset.zeroFlag === '0'
                    ? 'var(--diag-amber)'
                    : 'var(--diag-muted)'
              }
              fontSize={12}
              fontFamily={MONO}
              fontWeight={700}
            >
              Zero = {preset.zeroFlag === 'unused' ? 'X' : preset.zeroFlag}
            </text>
          </g>

          {/* Data Memory */}
          <g opacity={dmemS.opacity}>
            <rect x={702} y={182} width={110} height={126} rx={11} fill={dmemS.fill} stroke={dmemS.stroke} strokeWidth={dmemS.strokeWidth} />
            <text x={757} y={204} textAnchor="middle" fill="var(--diag-ink)" fontSize={13.5} fontFamily={EN} fontWeight={700}>
              Data Memory
            </text>
            <text x={710} y={236} fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>Addr</text>
            <text x={710} y={291} fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>WData</text>
            <text x={804} y={228} textAnchor="end" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>RData</text>
            {showUnused && dmemS.badge && (
              <text x={757} y={175} textAnchor="middle" fill="var(--diag-rose)" fontSize={12} fontFamily={MONO} fontWeight={700}>
                {dmemS.badge}
              </text>
            )}
          </g>

          {/* Write-Back Mux */}
          <g opacity={wbS.opacity}>
            <rect x={840} y={208} width={36} height={64} rx={12} fill={wbS.fill} stroke={wbS.stroke} strokeWidth={wbS.strokeWidth} />
            <text x={858} y={228} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>M</text>
            <text x={858} y={244} textAnchor="middle" fill="var(--diag-ink)" fontSize={12} fontFamily={MONO} fontWeight={800}>WB</text>
            <text x={858} y={261} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>A</text>
          </g>

          {/* Optional Unused Callout Labels when Toggle is ON */}
          {showUnused && baddS.badge && (
            <text x={620} y={115} textAnchor="middle" fill="var(--diag-amber)" fontSize={12} fontFamily={MONO} fontWeight={700}>
              {baddS.badge}
            </text>
          )}
          {showUnused && sextS.badge && (
            <text x={399} y={398} textAnchor="middle" fill="var(--diag-amber)" fontSize={12} fontFamily={MONO} fontWeight={700}>
              {sextS.badge}
            </text>
          )}
        </svg>
      </div>

      {/* Step-by-Step Signal Flow Strip (Active Mux Selections) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))',
          gap: 10,
        }}
      >
        {preset.muxSummary.map((item) => (
          <div
            key={item.label}
            style={{
              padding: '10px 13px',
              borderRadius: 11,
              background: 'var(--surface-2)',
              border: '1px solid var(--border)',
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            <span style={{ fontSize: 12, fontFamily: MONO, color: 'var(--muted)', fontWeight: 600 }}>
              {item.label}
            </span>
            <span
              style={{
                fontSize: 13.5,
                fontFamily: MONO,
                fontWeight: 700,
                color:
                  item.tone === 'emerald'
                    ? 'var(--emerald)'
                    : item.tone === 'amber'
                      ? 'var(--amber)'
                      : item.tone === 'rose'
                        ? 'var(--rose)'
                        : 'var(--accent)',
              }}
            >
              {item.value}
            </span>
          </div>
        ))}
      </div>

      {/* Arabic Coaching Insight */}
      <div className="arabic-note" style={{ '--card-accent': showUnused ? 'var(--amber)' : 'var(--emerald)' } as CSSProperties}>
        <BiDiText text={showUnused ? preset.unusedNoteAr : preset.noteAr} block />
      </div>
    </VisualShell>
  )
}

/* ==========================================================================
   2. PIPELINE TIMING LAB (§4.5 & §4.7 — FORWARDING, STALLS & SCHEDULING)
   ========================================================================== */

type PipelinePresetId = 'classic-47' | 'load-use' | 'scheduling' | 'exam-2009-q4'
type StageCode = 'IF' | 'ID' | 'EX' | 'MEM' | 'WB' | 'STALL' | 'FLUSH'

interface CellInfo {
  stage: StageCode
  badge?: string
  badgeTone?: 'emerald' | 'amber' | 'violet' | 'rose'
  impossibleTarget?: boolean
  impossibleSource?: boolean
}

interface CycleInspection {
  forwardA: string
  forwardB: string
  hazardUnit: string
  noteAr: string
}

interface PipelineModeSpec {
  id: string
  label: string
  cycles: number
  stalls: number
  speedupBadge?: string
  showBackwardFailArrow?: { cc: number; fromRow: number; toRow: number }
  rows: { instr: string; cells: Record<number, CellInfo> }[]
  cycleNotes: Record<number, CycleInspection>
  defaultCycle: number
}

interface PipelinePresetSpec {
  id: PipelinePresetId
  tabLabel: string
  title: string
  modes: PipelineModeSpec[]
}

function makeCells(start: number, stages: Array<[number, StageCode, string?, CellInfo['badgeTone']?]>): Record<number, CellInfo> {
  const map: Record<number, CellInfo> = {}
  for (const [offset, stage, badge, badgeTone] of stages) {
    map[start + offset] = { stage, badge, badgeTone }
  }
  return map
}

const PIPELINE_PRESETS: Record<PipelinePresetId, PipelinePresetSpec> = {
  'classic-47': {
    id: 'classic-47',
    tabLabel: 'P&H §4.7: sub → and → or → add → sw',
    title: 'Classic Forwarding Sequence (P&H §4.7)',
    modes: [
      {
        id: 'fwd-on',
        label: 'Forwarding ON (9 cycles · 0 Stalls)',
        cycles: 9,
        stalls: 0,
        speedupBadge: '1.22× vs No-Fwd',
        defaultCycle: 4,
        rows: [
          {
            instr: 'sub $2, $1, $3',
            cells: makeCells(1, [
              [0, 'IF'],
              [1, 'ID'],
              [2, 'EX', 'Prod $2', 'emerald'],
              [3, 'MEM'],
              [4, 'WB', '1st ½', 'violet'],
            ]),
          },
          {
            instr: 'and $12, $2, $5',
            cells: makeCells(2, [
              [0, 'IF'],
              [1, 'ID'],
              [2, 'EX', 'EX→EX', 'emerald'],
              [3, 'MEM'],
              [4, 'WB'],
            ]),
          },
          {
            instr: 'or  $13, $6, $2',
            cells: makeCells(3, [
              [0, 'IF'],
              [1, 'ID'],
              [2, 'EX', 'MEM→EX', 'amber'],
              [3, 'MEM'],
              [4, 'WB'],
            ]),
          },
          {
            instr: 'add $14, $2, $2',
            cells: makeCells(4, [
              [0, 'IF'],
              [1, 'ID', 'RF 2nd', 'violet'],
              [2, 'EX'],
              [3, 'MEM'],
              [4, 'WB'],
            ]),
          },
          {
            instr: 'sw  $15, 100($2)',
            cells: makeCells(5, [
              [0, 'IF'],
              [1, 'ID'],
              [2, 'EX'],
              [3, 'MEM'],
              [4, 'WB'],
            ]),
          },
        ],
        cycleNotes: {
          1: {
            forwardA: '00 (RegFile)',
            forwardB: '00 (RegFile)',
            hazardUnit: 'Normal (PCWrite=1, IF/IDWrite=1)',
            noteAr: 'في `CC1`: أول تعليمة `sub $2, $1, $3` بتتجاب من الـ `Instruction Memory` في مرحلة `IF`.',
          },
          2: {
            forwardA: '00 (RegFile)',
            forwardB: '00 (RegFile)',
            hazardUnit: 'Normal',
            noteAr: 'في `CC2`: `sub` بتقرأ `$1` و `$3` في `ID`، وفي نفس الوقت `and` بتدخل `IF`.',
          },
          3: {
            forwardA: '00 (RegFile)',
            forwardB: '00 (RegFile)',
            hazardUnit: 'Normal',
            noteAr: 'في `CC3`: `sub` بتحسب القيمة الجديدة لـ `$2` داخل الـ `ALU` (مرحلة `EX`) — وبتتسجّل في Pipeline Register `EX/MEM` مع نهاية `CC3`!',
          },
          4: {
            forwardA: '10 (EX/MEM → ALU A)',
            forwardB: '00 (RegFile)',
            hazardUnit: 'Normal (0 Stalls)',
            noteAr:
              'لحظة الـ **EX Hazard** الذهبية في `CC4`! أمر `and $12, $2, $5` محتاج `$2` كـ `rs` (المدخل الأول للـ ALU). الـ `Forwarding Unit` يكتشف إن `EX/MEM.Rd == ID/EX.Rs == $2` و `EX/MEM.RegWrite == 1`، فـ يخلي **`ForwardA = 10`** ويسحب `$2` مباشرة من `EX/MEM` بدون أي Stall!',
          },
          5: {
            forwardA: '00 (RegFile)',
            forwardB: '01 (MEM/WB → ALU B)',
            hazardUnit: 'Normal · Split-Cycle RF Active!',
            noteAr:
              'في `CC5` بيحصل حاجتين عبقريتين مع بعض! (1) **MEM Hazard**: أمر `or $13, $6, $2` محتاج `$2` في المدخل التاني `rt`، فـ الـ `Forwarding Unit` يضبط **`ForwardB = 01`** ويسحب `$2` من `MEM/WB`. (2) **Split-Cycle Register File**: `sub` بتكتب `$2` في الـ 1st half بتاعة `CC5`، و `add $14, $2, $2` بتقرأ `$2` الجديد في الـ 2nd half — بدون Forwarding ولا Stall!',
          },
          6: {
            forwardA: '00 (RegFile)',
            forwardB: '00 (RegFile)',
            hazardUnit: 'Normal',
            noteAr: 'في `CC6`: القيمة الجديدة لـ `$2` بقت خلاص مخزنة في الـ `Register File` من `CC5`، فـ `sw $15, 100($2)` بتقرأها بشكل طبيعي جداً بدون أي Hazard.',
          },
        },
      },
      {
        id: 'fwd-off',
        label: 'No Forwarding (11 cycles · 2 Stalls)',
        cycles: 11,
        stalls: 2,
        defaultCycle: 3,
        rows: [
          {
            instr: 'sub $2, $1, $3',
            cells: makeCells(1, [
              [0, 'IF'],
              [1, 'ID'],
              [2, 'EX'],
              [3, 'MEM'],
              [4, 'WB', '1st ½', 'violet'],
            ]),
          },
          {
            instr: 'and $12, $2, $5',
            cells: makeCells(2, [
              [0, 'IF'],
              [1, 'STALL', 'Wait $2', 'rose'],
              [2, 'STALL', 'Wait $2', 'rose'],
              [3, 'ID', '2nd ½', 'violet'],
              [4, 'EX'],
              [5, 'MEM'],
              [6, 'WB'],
            ]),
          },
          {
            instr: 'or  $13, $6, $2',
            cells: makeCells(5, [
              [0, 'IF'],
              [1, 'ID'],
              [2, 'EX'],
              [3, 'MEM'],
              [4, 'WB'],
            ]),
          },
          {
            instr: 'add $14, $2, $2',
            cells: makeCells(6, [
              [0, 'IF'],
              [1, 'ID'],
              [2, 'EX'],
              [3, 'MEM'],
              [4, 'WB'],
            ]),
          },
          {
            instr: 'sw  $15, 100($2)',
            cells: makeCells(7, [
              [0, 'IF'],
              [1, 'ID'],
              [2, 'EX'],
              [3, 'MEM'],
              [4, 'WB'],
            ]),
          },
        ],
        cycleNotes: {
          3: {
            forwardA: 'Disabled',
            forwardB: 'Disabled',
            hazardUnit: 'STALL #1 (Wait for sub WB in CC5)',
            noteAr:
              'بدون `Forwarding` في `CC3`: أمر `and` محتاج `$2` اللي `sub` لسه بتحسبه في `EX` ومش هيتكتب في الـ `Register File` غير في النصف الأول من `CC5`! فـ لازم نعمل Stall #1 هنا.',
          },
          4: {
            forwardA: 'Disabled',
            forwardB: 'Disabled',
            hazardUnit: 'STALL #2 (Wait for sub WB in CC5)',
            noteAr:
              'في `CC4`: `sub` لسه في `MEM` و `$2` لسه متكتبش في الـ `Register File` → Stall #2! وبكده `and` ضيّعت 2 Cycles كاملين عشان مفيش Forwarding.',
          },
          5: {
            forwardA: 'Disabled',
            forwardB: 'Disabled',
            hazardUnit: 'Resumed · Split-Cycle RF (WB 1st / ID 2nd)',
            noteAr:
              'في `CC5`: أخيراً `sub` بتكتب `$2` في النصف الأول من الـ Cycle (`WB`) و `and` بتقرأه في النصف التاني (`ID`)، فـ كل التعليمات اللي بعدها (`or, add, sw`) بتكمل بس متأخرة 2 Cycles → الإجمالي **11 Cycles**!',
          },
        },
      },
    ],
  },

  'load-use': {
    id: 'load-use',
    tabLabel: 'Load-Use: lw → and → or',
    title: 'Load-Use Data Hazard & Hazard Detection Unit (P&H §4.7)',
    modes: [
      {
        id: 'lu-hw',
        label: 'Forwarding + Hazard Unit (1 Bubble · 8 cycles)',
        cycles: 8,
        stalls: 1,
        speedupBadge: 'Minimum Possible!',
        defaultCycle: 4,
        rows: [
          {
            instr: 'lw  $2, 20($1)',
            cells: makeCells(1, [
              [0, 'IF'],
              [1, 'ID'],
              [2, 'EX'],
              [3, 'MEM', 'End CC4', 'emerald'],
              [4, 'WB', '1st ½', 'violet'],
            ]),
          },
          {
            instr: 'and $4, $2, $5',
            cells: makeCells(2, [
              [0, 'IF'],
              [1, 'ID', 'Hazard!', 'rose'],
              [2, 'STALL', 'Bubble', 'rose'],
              [3, 'EX', 'MEM→EX', 'amber'],
              [4, 'MEM'],
              [5, 'WB'],
            ]),
          },
          {
            instr: 'or  $8, $2, $6',
            cells: makeCells(3, [
              [0, 'IF'],
              [1, 'STALL', 'Held', 'rose'],
              [2, 'ID', 'RF 2nd', 'violet'],
              [3, 'EX'],
              [4, 'MEM'],
              [5, 'WB'],
            ]),
          },
        ],
        cycleNotes: {
          3: {
            forwardA: '00',
            forwardB: '00',
            hazardUnit: 'STALL ASSERTED IN CC3! PCWrite=0 · IF/IDWrite=0 · ID/EX←NOP',
            noteAr:
              'في `CC3` (مرحلة `ID` بتاعة `and`): الـ `Hazard Detection Unit` يكتشف إن `ID/EX.MemRead = 1` (`lw` في `EX`) وإن `ID/EX.Rt == IF/ID.Rs ($2)`. في نفس اللحظة يفعّل التلات إجراءات على حافة الساعة `CC3 → CC4`: `PCWrite = 0`، `IF/IDWrite = 0`، وتصفير إشارات `ID/EX` لحقن `Bubble/NOP` في `EX` خلال `CC4`.',
          },
          4: {
            forwardA: '00 (NOP in EX)',
            forwardB: '00 (NOP in EX)',
            hazardUnit: 'Bubble in EX · PCWrite=1 · IF/IDWrite=1 (Resuming)',
            noteAr:
              'في `CC4`: `lw` بتقرأ `$2` من الـ `Data Memory` وتجهّزه مع نهاية `CC4`. الـ **Bubble (NOP)** ماشي في `EX` (فـ `ID/EX.MemRead = 0`)، و `and` بتعيد `ID` بينما `PCWrite` و `IF/IDWrite` يرجعوا `1` عشان على حافة `CC4 → CC5` تدخل `and` مرحلة `EX` وتستقبل `$2` عبر `MEM/WB → EX`.',
          },
          5: {
            forwardA: '01 (MEM/WB → ALU A)',
            forwardB: '00 (RegFile)',
            hazardUnit: 'Normal · Forwarding Takes Over!',
            noteAr:
              'في `CC5`: بعد ما الـ Bubble أخّر `and` دورة واحدة، القيمة `$2` جاهزة دلوقتي في `MEM/WB`! الـ `Forwarding Unit` يفعّل **`ForwardA = 01`** (`MEM/WB → EX`) ويديها للـ `ALU` بتاع `and`، وفي نفس الـ Cycle `or` بتقرأ `$2` من الـ `Register File` في النصف التاني!',
          },
        },
      },
      {
        id: 'lu-nofwd',
        label: 'No Forwarding (2 Stalls · 9 cycles)',
        cycles: 9,
        stalls: 2,
        defaultCycle: 4,
        rows: [
          {
            instr: 'lw  $2, 20($1)',
            cells: makeCells(1, [
              [0, 'IF'],
              [1, 'ID'],
              [2, 'EX'],
              [3, 'MEM'],
              [4, 'WB', '1st ½', 'violet'],
            ]),
          },
          {
            instr: 'and $4, $2, $5',
            cells: makeCells(2, [
              [0, 'IF'],
              [1, 'STALL', 'Stall #1', 'rose'],
              [2, 'STALL', 'Stall #2', 'rose'],
              [3, 'ID', '2nd ½', 'violet'],
              [4, 'EX'],
              [5, 'MEM'],
              [6, 'WB'],
            ]),
          },
          {
            instr: 'or  $8, $2, $6',
            cells: makeCells(5, [
              [0, 'IF'],
              [1, 'ID'],
              [2, 'EX'],
              [3, 'MEM'],
              [4, 'WB'],
            ]),
          },
        ],
        cycleNotes: {
          4: {
            forwardA: 'Disabled',
            forwardB: 'Disabled',
            hazardUnit: 'STALL #2 (Waiting for lw WB in CC5)',
            noteAr:
              'بدون `Forwarding`: أمر `and` لازم يستنى 2 Cycles (`CC3` و `CC4`) لحد ما `lw` يكتب `$2` في الـ `Register File` في النصف الأول من `CC5` → الإجمالي **9 Cycles (2 Stalls)**.',
          },
        },
      },
      {
        id: 'lu-fail',
        label: 'Why Forwarding Alone Fails (Impossible Backward Arrow!)',
        cycles: 7,
        stalls: 0,
        defaultCycle: 4,
        showBackwardFailArrow: { cc: 4, fromRow: 0, toRow: 1 },
        rows: [
          {
            instr: 'lw  $2, 20($1)',
            cells: {
              1: { stage: 'IF' },
              2: { stage: 'ID' },
              3: { stage: 'EX' },
              4: { stage: 'MEM', badge: 'End CC4', badgeTone: 'rose', impossibleSource: true },
              5: { stage: 'WB' },
            },
          },
          {
            instr: 'and $4, $2, $5',
            cells: {
              2: { stage: 'IF' },
              3: { stage: 'ID' },
              4: { stage: 'EX', badge: 'Start CC4', badgeTone: 'rose', impossibleTarget: true },
              5: { stage: 'MEM' },
              6: { stage: 'WB' },
            },
          },
          {
            instr: 'or  $8, $2, $6',
            cells: makeCells(3, [
              [0, 'IF'],
              [1, 'ID'],
              [2, 'EX'],
              [3, 'MEM'],
              [4, 'WB'],
            ]),
          },
        ],
        cycleNotes: {
          4: {
            forwardA: 'IMPOSSIBLE! Time cannot flow backward!',
            forwardB: '00',
            hazardUnit: 'MISSING → Wrong Stale Value Read!',
            noteAr:
              'ده أشهر سؤال في امتحانات Chapter 4: **ليه الـ Forwarding لوحده مبيحلّش Load-Use Hazard؟** بص على `CC4`! تعليمة `lw` مش بتطلع الداتا من الـ `Data Memory` غير في **نهاية `CC4`**، بينما تعليمة `and` محتاجة الداتا على مدخل الـ `ALU` في **بداية `CC4`**! يعني السهم راجع **لورا في الزمن** ← مستحيل فيزيائياً! لازم 1 Cycle Bubble!',
          },
        },
      },
    ],
  },

  scheduling: {
    id: 'scheduling',
    tabLabel: 'Code Scheduling: a=b+e; c=b+f',
    title: 'Compiler Code Scheduling to Eliminate Load-Use Stalls (P&H §4.5/§4.7)',
    modes: [
      {
        id: 'sched-before',
        label: 'Before Scheduling (13 cycles · 2 Stalls)',
        cycles: 13,
        stalls: 2,
        defaultCycle: 5,
        rows: [
          { instr: 'lw  $t1, 0($t0) # b', cells: makeCells(1, [[0, 'IF'], [1, 'ID'], [2, 'EX'], [3, 'MEM'], [4, 'WB']]) },
          { instr: 'lw  $t2, 4($t0) # e', cells: makeCells(2, [[0, 'IF'], [1, 'ID'], [2, 'EX'], [3, 'MEM', 'End CC5', 'amber'], [4, 'WB']]) },
          { instr: 'add $t3,$t1,$t2 # b+e', cells: makeCells(3, [[0, 'IF'], [1, 'ID'], [2, 'STALL', 'LU $t2', 'rose'], [3, 'EX', 'MEM→EX', 'amber'], [4, 'MEM'], [5, 'WB']]) },
          { instr: 'sw  $t3, 12($t0) # a', cells: makeCells(4, [[0, 'IF'], [1, 'STALL', 'Held', 'rose'], [2, 'ID'], [3, 'EX', 'EX→EX', 'emerald'], [4, 'MEM'], [5, 'WB']]) },
          { instr: 'lw  $t4, 8($t0) # f', cells: makeCells(6, [[0, 'IF'], [1, 'ID'], [2, 'EX'], [3, 'MEM', 'End CC9', 'amber'], [4, 'WB']]) },
          { instr: 'add $t5,$t1,$t4 # b+f', cells: makeCells(7, [[0, 'IF'], [1, 'ID'], [2, 'STALL', 'LU $t4', 'rose'], [3, 'EX', 'MEM→EX', 'amber'], [4, 'MEM'], [5, 'WB']]) },
          { instr: 'sw  $t5, 16($t0) # c', cells: makeCells(8, [[0, 'IF'], [1, 'STALL', 'Held', 'rose'], [2, 'ID'], [3, 'EX', 'EX→EX', 'emerald'], [4, 'MEM'], [5, 'WB']]) },
        ],
        cycleNotes: {
          5: {
            forwardA: '00 (Bubble)',
            forwardB: '00 (Bubble)',
            hazardUnit: 'STALL #1: Load-Use on $t2 (lw $t2 → add $t3)',
            noteAr:
              'في `CC5`: أول Load-Use Stall لأن `add $t3, $t1, $t2` جاي مباشرة بعد `lw $t2, 4($t0)`! ونفس المشكلة هتتكرر تاني في `CC9` بين `lw $t4` و `add $t5` → الإجمالي **13 Cycles**.',
          },
          9: {
            forwardA: '00 (Bubble)',
            forwardB: '00 (Bubble)',
            hazardUnit: 'STALL #2: Load-Use on $t4 (lw $t4 → add $t5)',
            noteAr:
              'في `CC9`: تاني Load-Use Stall لأن `add $t5, $t1, $t4` استعجل بعد `lw $t4`! جرّب تضغط على **After Reordering** فوق وشوف الـ Compiler بيحل الاتنين مع بعض بحركة واحدة!',
          },
        },
      },
      {
        id: 'sched-after',
        label: 'After Reordering lw $t4 up (11 cycles · 0 Stalls!)',
        cycles: 11,
        stalls: 0,
        speedupBadge: '1.18× Faster · 0 Stalls!',
        defaultCycle: 6,
        rows: [
          { instr: 'lw  $t1, 0($t0) # b', cells: makeCells(1, [[0, 'IF'], [1, 'ID'], [2, 'EX'], [3, 'MEM'], [4, 'WB']]) },
          { instr: 'lw  $t2, 4($t0) # e', cells: makeCells(2, [[0, 'IF'], [1, 'ID'], [2, 'EX'], [3, 'MEM'], [4, 'WB']]) },
          { instr: 'lw  $t4, 8($t0) # f ↑', cells: makeCells(3, [[0, 'IF'], [1, 'ID'], [2, 'EX'], [3, 'MEM'], [4, 'WB', '1st ½', 'violet']]) },
          { instr: 'add $t3,$t1,$t2 # b+e', cells: makeCells(4, [[0, 'IF'], [1, 'ID'], [2, 'EX', 'MEM→EX', 'amber'], [3, 'MEM'], [4, 'WB']]) },
          { instr: 'sw  $t3, 12($t0) # a', cells: makeCells(5, [[0, 'IF'], [1, 'ID'], [2, 'EX', 'EX→EX', 'emerald'], [3, 'MEM'], [4, 'WB']]) },
          { instr: 'add $t5,$t1,$t4 # b+f', cells: makeCells(6, [[0, 'IF'], [1, 'ID', 'RF 2nd', 'violet'], [2, 'EX'], [3, 'MEM'], [4, 'WB']]) },
          { instr: 'sw  $t5, 16($t0) # c', cells: makeCells(7, [[0, 'IF'], [1, 'ID'], [2, 'EX', 'EX→EX', 'emerald'], [3, 'MEM'], [4, 'WB']]) },
        ],
        cycleNotes: {
          6: {
            forwardA: '00 (RegFile $t1)',
            forwardB: '01 (MEM/WB → $t2)',
            hazardUnit: 'Normal · ZERO Stalls!',
            noteAr:
              'عبقرية الـ **Code Scheduling**: لما الـ Compiler رفع `lw $t4, 8($t0)` المستقل فوق قبل `add $t3`، فصل `lw $t2` عن `add $t3` بدورة كاملة (فـ `MEM/WB→EX` اشتغلت في `CC6` بدون Stall!) وكمان فصل `lw $t4` عن `add $t5` بدورتين → **0 Stalls** والوقت نزل من `13` لـ **`11 Cycles`**!',
          },
        },
      },
    ],
  },

  'exam-2009-q4': {
    id: 'exam-2009-q4',
    tabLabel: 'Final 2009 Q4: lw → beq → sw → addiu → slt',
    title: 'Real Past Exam — Fall 2009 Final Q4 (Not-Taken Path)',
    modes: [
      {
        id: '2009-none',
        label: 'No Solutions (14 cycles · 5 Stalls)',
        cycles: 14,
        stalls: 5,
        defaultCycle: 5,
        rows: [
          { instr: 'lw    $3, 10($4)', cells: makeCells(1, [[0, 'IF'], [1, 'ID'], [2, 'EX'], [3, 'MEM'], [4, 'WB', '1st ½', 'violet']]) },
          { instr: 'beq   $3, $5, loop', cells: makeCells(2, [[0, 'IF'], [1, 'STALL', 'Data #1', 'rose'], [2, 'STALL', 'Data #2', 'rose'], [3, 'ID', '2nd ½', 'violet'], [4, 'EX'], [5, 'MEM', 'Decide', 'amber'], [6, 'WB']]) },
          { instr: 'sw    $9, 0($7)', cells: makeCells(5, [[0, 'STALL', 'Ctrl #1', 'rose'], [1, 'STALL', 'Ctrl #2', 'rose'], [2, 'STALL', 'Ctrl #3', 'rose'], [3, 'IF'], [4, 'ID'], [5, 'EX'], [6, 'MEM'], [7, 'WB']]) },
          { instr: 'addiu $9, $5, 9', cells: makeCells(9, [[0, 'IF'], [1, 'ID'], [2, 'EX'], [3, 'MEM'], [4, 'WB']]) },
          { instr: 'loop: slt $1,$3,$5', cells: makeCells(10, [[0, 'IF'], [1, 'ID'], [2, 'EX'], [3, 'MEM'], [4, 'WB']]) },
        ],
        cycleNotes: {
          3: {
            forwardA: 'None',
            forwardB: 'None',
            hazardUnit: 'DATA STALL #1 (lw $3 → beq $3)',
            noteAr: 'بدون أي حلول في Final 2009 Q4: `beq` محتاج `$3` اللي جاي من `lw`، فـ لازم يستنى 2 Data Stalls (`CC3` و `CC4`) لحد ما `lw` يكتب `$3` في `CC5`!',
          },
          5: {
            forwardA: 'None',
            forwardB: 'None',
            hazardUnit: 'CONTROL STALL #1 (Waiting for beq in MEM)',
            noteAr:
              'بداية الـ **Control Hazard**: بدون Branch Prediction، الـ Pipeline بيوقف جلب `sw` لمدة 3 Cycles (`CC5`, `CC6`, `CC7`) لحد ما `beq` يخلص `MEM` في نهاية `CC7` ويتأكد إنه Not Taken!',
          },
          8: {
            forwardA: 'None',
            forwardB: 'None',
            hazardUnit: 'Resumed · 5 Total Stalls → 14 Cycles',
            noteAr:
              'أخيراً في `CC8` التعليمة `sw $9, 0($7)` تدخل `IF`، وباقي الأوامر تمشي وراها (`sw` بتقرأ `$9` قبل ما `addiu` يكتبه فمفيش RAW Hazard). الإجمالي: `9 + 2 (Data) + 3 (Control) = 14 Cycles`!',
          },
        },
      },
      {
        id: '2009-hw',
        label: 'HW Forwarding + Predict-NT (10 cycles · 1.40× Speedup!)',
        cycles: 10,
        stalls: 1,
        speedupBadge: '14 / 10 = 1.40× Speedup!',
        defaultCycle: 5,
        rows: [
          { instr: 'lw    $3, 10($4)', cells: makeCells(1, [[0, 'IF'], [1, 'ID'], [2, 'EX'], [3, 'MEM', 'End CC4', 'emerald'], [4, 'WB']]) },
          { instr: 'beq   $3, $5, loop', cells: makeCells(2, [[0, 'IF'], [1, 'ID', 'Load-Use', 'rose'], [2, 'STALL', 'Bubble', 'rose'], [3, 'EX', 'MEM→EX', 'amber'], [4, 'MEM', 'NT OK', 'emerald'], [5, 'WB']]) },
          { instr: 'sw    $9, 0($7)', cells: makeCells(3, [[0, 'IF', 'Pred-NT', 'violet'], [1, 'STALL', 'Held', 'rose'], [2, 'ID'], [3, 'EX'], [4, 'MEM'], [5, 'WB']]) },
          { instr: 'addiu $9, $5, 9', cells: makeCells(5, [[0, 'IF'], [1, 'ID'], [2, 'EX'], [3, 'MEM'], [4, 'WB']]) },
          { instr: 'loop: slt $1,$3,$5', cells: makeCells(6, [[0, 'IF'], [1, 'ID'], [2, 'EX'], [3, 'MEM'], [4, 'WB']]) },
        ],
        cycleNotes: {
          4: {
            forwardA: '00 (Bubble)',
            forwardB: '00',
            hazardUnit: '1 Load-Use Bubble (lw $3 → beq $3)',
            noteAr:
              'مع `Hardware Forwarding`: بدل 2 Data Stalls، الـ `Load-Use` بين `lw $3` و `beq $3` بيحتاج **Bubble واحدة فقط** في `CC4`! وفي نفس الوقت `sw` اتجابت بالفعل في `CC3` بالتخمين (`Predict-Not-Taken`).',
          },
          5: {
            forwardA: '01 (MEM/WB → EX $3)',
            forwardB: '00 (RegFile $5)',
            hazardUnit: 'Normal · Forwarding Active!',
            noteAr:
              'في `CC5`: `MEM/WB → EX` بيبعت قيمة `$3` فوراً للـ `beq`! وطالما الـ Branch طلع فعلاً **Not Taken** (تخمين `Predict-NT` صح!) مفيش أي Control Flush، فـ الكود كله بيخلص في **10 Cycles** ← Speedup = `14 / 10 = 1.40×`!',
          },
        },
      },
    ],
  },
}

const STAGE_STYLE: Record<StageCode, { bg: string; border: string; fg: string; dashed?: boolean; strike?: boolean }> = {
  IF: { bg: 'var(--accent-soft)', border: 'var(--accent-border)', fg: 'var(--accent)' },
  ID: { bg: 'var(--violet-soft)', border: 'var(--violet-border)', fg: 'var(--violet)' },
  EX: { bg: 'var(--amber-soft)', border: 'var(--amber-border)', fg: 'var(--amber)' },
  MEM: { bg: 'var(--emerald-soft)', border: 'var(--emerald-border)', fg: 'var(--emerald)' },
  WB: { bg: 'var(--diag-blue-fill)', border: 'var(--diag-blue)', fg: 'var(--ink)' },
  STALL: { bg: 'var(--rose-soft)', border: 'var(--rose)', fg: 'var(--rose)', dashed: true },
  FLUSH: { bg: 'var(--rose-soft)', border: 'var(--rose)', fg: 'var(--rose)', dashed: true, strike: true },
}

const PIPELINE_PRESET_KEYS: PipelinePresetId[] = ['classic-47', 'load-use', 'scheduling', 'exam-2009-q4']

export function PipelineTimingLab({
  title = 'Interactive 5-Stage Pipeline, Forwarding & Stall Lab (§4.5 & §4.7)',
  subtitle = 'Switch presets, toggle hardware forwarding/scheduling, and click any CC column to inspect live Forwarding Muxes & Hazard Unit.',
  defaultPreset,
}: {
  title?: string
  subtitle?: string
  defaultPreset?: string
}) {
  const initialPreset: PipelinePresetId =
    defaultPreset && defaultPreset in PIPELINE_PRESETS
      ? (defaultPreset as PipelinePresetId)
      : 'classic-47'

  const [presetId, setPresetId] = useState<PipelinePresetId>(initialPreset)
  const [modeIndex, setModeIndex] = useState(0)
  const [selectedCC, setSelectedCC] = useState<number>(PIPELINE_PRESETS[initialPreset].modes[0].defaultCycle)
  const [canScrollH, setCanScrollH] = useState(false)
  const scrollWrapRef = useRef<HTMLDivElement | null>(null)

  const preset = PIPELINE_PRESETS[presetId]
  const mode = preset.modes[modeIndex] ?? preset.modes[0]

  useEffect(() => {
    const el = scrollWrapRef.current
    if (!el) return
    const check = () => {
      setCanScrollH(el.scrollWidth > el.clientWidth + 2)
    }
    check()
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(check) : null
    ro?.observe(el)
    window.addEventListener('resize', check)
    return () => {
      ro?.disconnect()
      window.removeEventListener('resize', check)
    }
  }, [presetId, modeIndex, mode.cycles])

  const scrollCycleIntoView = (cc: number) => {
    const el = scrollWrapRef.current
    if (!el) return
    const th = el.querySelector<HTMLElement>(`th[data-cc="${cc}"]`)
    if (!th) return
    const stickyW = window.innerWidth > 560 ? 176 : 0
    const leftEdge = th.offsetLeft - stickyW - 12
    const rightEdge = th.offsetLeft + th.offsetWidth + 12
    if (leftEdge < el.scrollLeft) {
      el.scrollTo({ left: Math.max(0, leftEdge), behavior: 'smooth' })
    } else if (rightEdge > el.scrollLeft + el.clientWidth) {
      el.scrollTo({ left: rightEdge - el.clientWidth, behavior: 'smooth' })
    }
  }

  const selectCC = (cc: number) => {
    setSelectedCC(cc)
    scrollCycleIntoView(cc)
  }

  const switchPreset = (id: PipelinePresetId) => {
    setPresetId(id)
    setModeIndex(0)
    setSelectedCC(PIPELINE_PRESETS[id].modes[0].defaultCycle)
    if (scrollWrapRef.current) scrollWrapRef.current.scrollLeft = 0
  }

  const switchMode = (idx: number) => {
    setModeIndex(idx)
    setSelectedCC(preset.modes[idx].defaultCycle)
    if (scrollWrapRef.current) scrollWrapRef.current.scrollLeft = 0
  }

  const ccList = useMemo(() => Array.from({ length: mode.cycles }, (_, i) => i + 1), [mode.cycles])

  const activeStageRows = useMemo(() => {
    return mode.rows
      .map((r) => ({ instr: r.instr, cell: r.cells[selectedCC] }))
      .filter((x) => Boolean(x.cell))
  }, [mode.rows, selectedCC])

  const inspection: CycleInspection = mode.cycleNotes[selectedCC] ?? {
    forwardA: '00 (RegFile)',
    forwardB: '00 (RegFile)',
    hazardUnit: activeStageRows.some((x) => x.cell?.stage === 'STALL')
      ? 'Bubble in Pipeline (PCWrite/IF/IDWrite were 0 on prior edge)'
      : 'Normal (PCWrite=1, IF/IDWrite=1)',
    noteAr: `في الدورة \`CC${selectedCC}\`: التعليمات النشطة بتتحرك خطوة لقدام عبر الـ Pipeline Registers (\`IF/ID\`, \`ID/EX\`, \`EX/MEM\`, \`MEM/WB\`). اضغط على الـ Cycles اللي عليها شارات Forwarding أو STALL عشان تشوف إشارات الـ Hardware بالتفصيل!`,
  }

  return (
    <VisualShell
      badge="PIPELINE TIMING LAB"
      badgeTone="violet"
      title={title}
      subtitle={subtitle}
      scopeBadge={`${mode.cycles} Cycles · ${mode.stalls} ${mode.stalls === 1 ? 'Stall' : 'Stalls'}`}
    >
      {/* Preset Selector Tabs */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {PIPELINE_PRESET_KEYS.map((id) => (
          <PillButton
            key={id}
            active={presetId === id}
            tone="violet"
            onClick={() => switchPreset(id)}
          >
            {PIPELINE_PRESETS[id].tabLabel}
          </PillButton>
        ))}
      </div>

      {/* Mode Switcher + Cycle Scrubber Controls */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
          padding: '10px 14px',
          borderRadius: 12,
          background: 'var(--bg-subtle)',
          border: '1px solid var(--border)',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
          {preset.modes.map((m, idx) => (
            <PillButton
              key={m.id}
              active={modeIndex === idx}
              tone={m.showBackwardFailArrow ? 'rose' : m.stalls === 0 ? 'emerald' : 'blue'}
              onClick={() => switchMode(idx)}
            >
              {m.label}
            </PillButton>
          ))}
          {mode.speedupBadge && (
            <span className="badge emerald" style={{ fontFamily: MONO }}>
              <Zap size={12} aria-hidden />
              {mode.speedupBadge}
            </span>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => selectCC(Math.max(1, selectedCC - 1))}
            disabled={selectedCC <= 1}
            aria-label="Previous clock cycle"
          >
            <ChevronLeft size={15} aria-hidden />
            Prev CC
          </button>
          <span
            className="badge blue"
            style={{ fontFamily: MONO, minWidth: 74, justifyContent: 'center' }}
          >
            CC{selectedCC} / CC{mode.cycles}
          </span>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => selectCC(Math.min(mode.cycles, selectedCC + 1))}
            disabled={selectedCC >= mode.cycles}
            aria-label="Next clock cycle"
          >
            Next CC
            <ChevronRight size={15} aria-hidden />
          </button>
        </div>
      </div>

      {/* Impossible Backward Arrow Alert Banner when in Load-Use Fail mode */}
      {mode.showBackwardFailArrow && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
            padding: '12px 16px',
            borderRadius: 12,
            background: 'var(--rose-soft)',
            border: '1.5px solid var(--rose)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <ShieldAlert size={20} style={{ color: 'var(--rose)', flexShrink: 0 }} aria-hidden />
            <div>
              <div style={{ fontWeight: 700, color: 'var(--rose)', fontSize: 14, fontFamily: MONO }}>
                IMPOSSIBLE BACKWARD-IN-TIME FORWARDING IN CC4!
              </div>
              <div style={{ fontSize: 13, color: 'var(--ink-2)', fontFamily: MONO }}>
                lw produces $2 at END of MEM (CC4) ⟵✘━━ and needs $2 at START of EX (CC4)!
              </div>
            </div>
          </div>
          <svg width="210" height="44" viewBox="0 0 210 44" role="img" aria-label="Impossible backward arrow">
            <rect x={122} y={6} width={82} height={32} rx={8} fill="var(--diag-emerald-fill)" stroke="var(--diag-emerald)" strokeWidth={1.6} />
            <text x={163} y={26} textAnchor="middle" fill="var(--diag-ink)" fontSize={12} fontFamily={MONO} fontWeight={700}>
              MEM (end)
            </text>
            <rect x={4} y={6} width={80} height={32} rx={8} fill="var(--diag-amber-fill)" stroke="var(--diag-amber)" strokeWidth={1.6} />
            <text x={44} y={26} textAnchor="middle" fill="var(--diag-ink)" fontSize={12} fontFamily={MONO} fontWeight={700}>
              EX (start)
            </text>
            <g>
              <path d="M 122 22 L 90 22" stroke="var(--diag-rose)" strokeWidth={3.5} strokeDasharray="5 3" />
              <polygon points="84,22 94,16 94,28" fill="var(--diag-rose)" />
              <animate attributeName="opacity" values="1;0.3;1" dur="1.1s" repeatCount="indefinite" />
            </g>
          </svg>
        </div>
      )}

      {/* Responsive Scrollable Cycle Grid Table */}
      <div className="pipeline-lab-table-shell">
        <div className="pipeline-lab-table-bar">
          <span>
            Clock Cycles: <strong style={{ color: 'var(--ink)' }}>CC1 – CC{mode.cycles}</strong> (click any cycle to inspect)
          </span>
          {canScrollH && (
            <span className="pipeline-lab-scroll-hint">
              ↔ Scroll horizontally for CC1–CC{mode.cycles}
            </span>
          )}
        </div>
        <div ref={scrollWrapRef} className="pipeline-lab-table-scroll">
          <table
            style={{
              width: '100%',
              borderCollapse: 'separate',
              borderSpacing: 0,
              fontFamily: MONO,
              fontSize: 12,
              minWidth: 172 + mode.cycles * (mode.cycles >= 12 ? 52 : 56),
            }}
          >
            <thead>
              <tr>
                <th
                  className="pipeline-lab-sticky"
                  style={{
                    zIndex: 3,
                    background: 'var(--surface-2)',
                    color: 'var(--ink)',
                    textAlign: 'left',
                    padding: '9px 10px',
                    borderBottom: '1px solid var(--border)',
                    borderRight: '1px solid var(--border)',
                    width: 172,
                    minWidth: 168,
                    fontSize: 12,
                    whiteSpace: 'nowrap',
                  }}
                >
                  Instruction
                </th>
                {ccList.map((cc) => {
                  const isSel = cc === selectedCC
                  return (
                    <th
                      key={cc}
                      data-cc={cc}
                      style={{
                        padding: 0,
                        minWidth: mode.cycles >= 12 ? 52 : 56,
                        borderBottom: '1px solid var(--border)',
                        borderRight: '1px solid color-mix(in srgb, var(--border) 55%, transparent)',
                        background: isSel ? 'var(--accent-soft)' : 'var(--surface-2)',
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => selectCC(cc)}
                        style={{
                          width: '100%',
                          padding: '9px 4px',
                          border: 'none',
                          background: 'transparent',
                          color: isSel ? 'var(--accent)' : 'var(--muted)',
                          fontFamily: MONO,
                          fontSize: 12,
                          fontWeight: isSel ? 800 : 600,
                          cursor: 'pointer',
                          whiteSpace: 'nowrap',
                          borderBottom: isSel ? '2.5px solid var(--accent)' : '2.5px solid transparent',
                        }}
                      >
                        CC{cc}
                      </button>
                    </th>
                  )
                })}
              </tr>
            </thead>
            <tbody>
              {mode.rows.map((row, ri) => (
                <tr key={`${mode.id}-${ri}`}>
                  <td
                    className="pipeline-lab-sticky"
                    style={{
                      zIndex: 2,
                      background: 'var(--surface)',
                      color: 'var(--ink)',
                      fontWeight: 650,
                      padding: '8px 10px',
                      borderBottom: ri < mode.rows.length - 1 ? '1px solid var(--border)' : 'none',
                      borderRight: '1px solid var(--border)',
                      whiteSpace: 'nowrap',
                      fontSize: 12,
                    }}
                  >
                    <span style={{ color: 'var(--muted)', marginRight: 6 }}>I{ri + 1}</span>
                    {row.instr}
                  </td>
                  {ccList.map((cc) => {
                    const cell = row.cells[cc]
                    const isSel = cc === selectedCC
                    const st = cell ? STAGE_STYLE[cell.stage] : null
                    return (
                      <td
                        key={cc}
                        onClick={() => selectCC(cc)}
                        style={{
                          padding: '6px 3px',
                          textAlign: 'center',
                          verticalAlign: 'middle',
                          cursor: 'pointer',
                          background: isSel
                            ? 'color-mix(in srgb, var(--accent) 8%, transparent)'
                            : 'transparent',
                          borderBottom: ri < mode.rows.length - 1 ? '1px solid color-mix(in srgb, var(--border) 50%, transparent)' : 'none',
                          borderRight: '1px solid color-mix(in srgb, var(--border) 40%, transparent)',
                        }}
                      >
                        {cell && st && (
                          <div
                            title={cell.badge ? `${cell.stage} — ${cell.badge}` : cell.stage}
                            style={{
                              display: 'inline-flex',
                              flexDirection: 'column',
                              alignItems: 'center',
                              gap: 2,
                              minWidth: mode.cycles >= 12 ? 44 : 48,
                              padding: '4px 4px',
                              borderRadius: 7,
                              background: st.bg,
                              border: `1.5px ${st.dashed ? 'dashed' : 'solid'} ${
                                cell.impossibleSource || cell.impossibleTarget ? 'var(--rose)' : st.border
                              }`,
                              color: st.fg,
                              fontWeight: 800,
                              fontSize: 12,
                              textDecoration: st.strike ? 'line-through' : undefined,
                              boxShadow:
                                cell.impossibleSource || cell.impossibleTarget
                                  ? '0 0 0 2px var(--rose-soft)'
                                  : isSel
                                    ? 'var(--shadow-sm)'
                                    : 'none',
                            }}
                          >
                            <span>{cell.stage}</span>
                            {cell.badge && (
                              <span
                                style={{
                                  fontSize: 10,
                                  fontWeight: 700,
                                  lineHeight: 1.15,
                                  padding: '1px 3px',
                                  borderRadius: 4,
                                  background:
                                    cell.badgeTone === 'emerald'
                                      ? 'var(--emerald-soft)'
                                      : cell.badgeTone === 'amber'
                                        ? 'var(--amber-soft)'
                                        : cell.badgeTone === 'violet'
                                          ? 'var(--violet-soft)'
                                          : 'var(--rose-soft)',
                                  color:
                                    cell.badgeTone === 'emerald'
                                      ? 'var(--emerald)'
                                      : cell.badgeTone === 'amber'
                                        ? 'var(--amber)'
                                        : cell.badgeTone === 'violet'
                                          ? 'var(--violet)'
                                          : 'var(--rose)',
                                  whiteSpace: 'nowrap',
                                }}
                              >
                                {cell.badge}
                              </span>
                            )}
                          </div>
                        )}
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Live Cycle Inspection Card */}
      <div
        style={{
          borderRadius: 14,
          border: '1px solid var(--accent-border)',
          background: 'var(--surface-2)',
          padding: '14px 16px',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <span className="eyebrow" style={{ fontFamily: MONO }}>
            <Activity size={14} aria-hidden />
            CYCLE INSPECTOR — CC{selectedCC}
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {activeStageRows.map((item, i) => (
              <span
                key={i}
                className="badge"
                style={{
                  fontFamily: MONO,
                  color: STAGE_STYLE[item.cell.stage].fg,
                  borderColor: STAGE_STYLE[item.cell.stage].border,
                  background: STAGE_STYLE[item.cell.stage].bg,
                }}
              >
                {item.cell.stage}: {item.instr.split('#')[0].trim()}
              </span>
            ))}
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: 10,
          }}
        >
          <div style={{ padding: '9px 12px', borderRadius: 10, background: 'var(--surface)', border: '1px solid var(--border)' }}>
            <div style={{ fontSize: 12, fontFamily: MONO, color: 'var(--muted)' }}>ForwardA (ALU Input 1)</div>
            <div style={{ fontSize: 13.5, fontFamily: MONO, fontWeight: 700, color: inspection.forwardA.startsWith('10') ? 'var(--emerald)' : inspection.forwardA.startsWith('01') ? 'var(--amber)' : inspection.forwardA.startsWith('IMP') ? 'var(--rose)' : 'var(--ink)' }}>
              {inspection.forwardA}
            </div>
          </div>
          <div style={{ padding: '9px 12px', borderRadius: 10, background: 'var(--surface)', border: '1px solid var(--border)' }}>
            <div style={{ fontSize: 12, fontFamily: MONO, color: 'var(--muted)' }}>ForwardB (ALU Input 2)</div>
            <div style={{ fontSize: 13.5, fontFamily: MONO, fontWeight: 700, color: inspection.forwardB.startsWith('10') ? 'var(--emerald)' : inspection.forwardB.startsWith('01') ? 'var(--amber)' : 'var(--ink)' }}>
              {inspection.forwardB}
            </div>
          </div>
          <div style={{ padding: '9px 12px', borderRadius: 10, background: 'var(--surface)', border: '1px solid var(--border)' }}>
            <div style={{ fontSize: 12, fontFamily: MONO, color: 'var(--muted)' }}>Hazard Detection Unit</div>
            <div style={{ fontSize: 13.5, fontFamily: MONO, fontWeight: 700, color: /STALL|TRIGGERED|Bubble|MISSING/i.test(inspection.hazardUnit) ? 'var(--rose)' : 'var(--emerald)' }}>
              {inspection.hazardUnit}
            </div>
          </div>
        </div>

        <div className="arabic-note" style={{ '--card-accent': 'var(--violet)' } as CSSProperties}>
          <BiDiText text={inspection.noteAr} block />
        </div>
      </div>
    </VisualShell>
  )
}

/* ==========================================================================
   3. SINGLE-CYCLE VS PIPELINED COMPARE (§4.5 — LATENCY VS THROUGHPUT)
   ========================================================================== */

interface StageLatencies {
  IF: number
  ID: number
  EX: number
  MEM: number
  WB: number
}

const LATENCY_PRESETS: { id: string; label: string; stages: StageLatencies; defaultN: number }[] = [
  {
    id: 'ph-fig',
    label: 'P&H Fig 4.26/4.27 (200/100/200/200/100 ps)',
    stages: { IF: 200, ID: 100, EX: 200, MEM: 200, WB: 100 },
    defaultN: 3,
  },
  {
    id: 'ph-ex48',
    label: 'P&H Ex 4.8 (250/350/150/300/200 ps)',
    stages: { IF: 250, ID: 350, EX: 150, MEM: 300, WB: 200 },
    defaultN: 100,
  },
]

const STAGE_KEYS: Array<keyof StageLatencies> = ['IF', 'ID', 'EX', 'MEM', 'WB']
const STAGE_COLORS: Record<keyof StageLatencies, string> = {
  IF: 'var(--diag-blue)',
  ID: 'var(--diag-violet)',
  EX: 'var(--diag-amber)',
  MEM: 'var(--diag-emerald)',
  WB: 'var(--diag-rose)',
}

export function SingleVsPipelinedCompare({
  title = 'Single-Cycle vs. Pipelined Latency & Throughput Explorer (§4.5)',
  subtitle = 'Tune the 5 stage latencies and instruction count N to see why pipelining increases throughput (not single-instruction speed) and why unbalanced stages cap speedup.',
}: {
  title?: string
  subtitle?: string
}) {
  const [stages, setStages] = useState<StageLatencies>(LATENCY_PRESETS[0].stages)
  const [numInstr, setNumInstr] = useState<number>(3)
  const [splitSlowest, setSplitSlowest] = useState<boolean>(false)

  const metrics = useMemo(() => {
    const entries = STAGE_KEYS.map((k) => ({ key: k, val: stages[k] }))
    const singleClock = entries.reduce((acc, e) => acc + e.val, 0)
    const slowest = entries.reduce((best, cur) => (cur.val > best.val ? cur : best), entries[0])

    let pipeStages: { label: string; val: number; color: string }[]
    if (splitSlowest) {
      pipeStages = []
      let didSplit = false
      for (const e of entries) {
        if (!didSplit && e.key === slowest.key) {
          didSplit = true
          const half = e.val / 2
          pipeStages.push({ label: `${e.key}₁`, val: half, color: STAGE_COLORS[e.key] })
          pipeStages.push({ label: `${e.key}₂`, val: half, color: STAGE_COLORS[e.key] })
        } else {
          pipeStages.push({ label: e.key, val: e.val, color: STAGE_COLORS[e.key] })
        }
      }
    } else {
      pipeStages = entries.map((e) => ({ label: e.key, val: e.val, color: STAGE_COLORS[e.key] }))
    }

    const stageCount = pipeStages.length
    const pipeClock = Math.max(...pipeStages.map((s) => s.val))
    const bottleneckStage = pipeStages.find((s) => s.val === pipeClock)?.label ?? slowest.key
    const singleInstrPipeLatency = stageCount * pipeClock
    const latencyPctChange = ((singleInstrPipeLatency - singleClock) / singleClock) * 100

    const totalSingle = numInstr * singleClock
    const totalPipe = (numInstr + stageCount - 1) * pipeClock
    const actualSpeedup = totalSingle / totalPipe
    const steadySpeedup = singleClock / pipeClock

    return {
      singleClock,
      slowest,
      pipeStages,
      stageCount,
      pipeClock,
      bottleneckStage,
      singleInstrPipeLatency,
      latencyPctChange,
      totalSingle,
      totalPipe,
      actualSpeedup,
      steadySpeedup,
    }
  }, [stages, numInstr, splitSlowest])

  const formatTime = (ps: number) => {
    if (ps >= 1_000_000) return `${(ps / 1_000_000).toFixed(2)} µs`
    if (ps >= 10_000) return `${(ps / 1_000).toFixed(1)} ns`
    return `${ps.toLocaleString()} ps`
  }

  return (
    <VisualShell
      badge="LATENCY VS THROUGHPUT"
      badgeTone="emerald"
      title={title}
      subtitle={subtitle}
      scopeBadge={`${metrics.stageCount} Stages · Clock = ${metrics.pipeClock} ps`}
    >
      {/* Presets & Split Slowest Stage Toggle */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {LATENCY_PRESETS.map((p) => {
            const isMatch = STAGE_KEYS.every((k) => stages[k] === p.stages[k])
            return (
              <PillButton
                key={p.id}
                active={isMatch}
                tone="emerald"
                onClick={() => {
                  setStages(p.stages)
                  setNumInstr(p.defaultN)
                  setSplitSlowest(false)
                }}
              >
                {p.label}
              </PillButton>
            )
          })}
        </div>

        <button
          type="button"
          className={`btn btn-sm ${splitSlowest ? 'btn-emerald' : ''}`}
          onClick={() => setSplitSlowest((v) => !v)}
          aria-pressed={splitSlowest}
          style={{ fontFamily: MONO }}
        >
          <Layers size={14} aria-hidden />
          {splitSlowest
            ? `Split ${metrics.slowest.key} in Half (6 Stages · Ex 4.8.3): ON`
            : 'Split Slowest Stage in Half (Ex 4.8.3)'}
        </button>
      </div>

      {/* Stage Sliders + N Quick Selectors */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: 10,
          padding: '14px 16px',
          borderRadius: 12,
          background: 'var(--bg-subtle)',
          border: '1px solid var(--border)',
        }}
      >
        {STAGE_KEYS.map((k) => (
          <label
            key={k}
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
              fontFamily: MONO,
              fontSize: 12.5,
            }}
          >
            <span style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong style={{ color: STAGE_COLORS[k] }}>{k}</strong>
              <span style={{ color: 'var(--ink)', fontWeight: 700 }}>{stages[k]} ps</span>
            </span>
            <input
              type="range"
              min={50}
              max={450}
              step={25}
              value={stages[k]}
              onChange={(e) => setStages((prev) => ({ ...prev, [k]: Number(e.target.value) }))}
              style={{ accentColor: STAGE_COLORS[k], width: '100%', cursor: 'pointer' }}
            />
          </label>
        ))}
      </div>

      {/* N Instructions Bar */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
          padding: '10px 14px',
          borderRadius: 11,
          background: 'var(--surface-2)',
          border: '1px solid var(--border)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <span style={{ fontFamily: MONO, fontSize: 13, fontWeight: 700, color: 'var(--ink)' }}>
            Instructions N = {numInstr.toLocaleString()}
          </span>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {[1, 3, 10, 100, 1_000_000].map((n) => (
              <PillButton key={n} active={numInstr === n} tone="blue" onClick={() => setNumInstr(n)}>
                N={n === 1_000_000 ? '1M' : n}
              </PillButton>
            ))}
          </div>
        </div>
        <span style={{ fontFamily: MONO, fontSize: 12.5, color: 'var(--muted)' }}>
          Bottleneck Stage: <strong style={{ color: 'var(--amber)' }}>{metrics.bottleneckStage} ({metrics.pipeClock} ps)</strong>
        </span>
      </div>

      {/* Proportional Stage Balance Bar Comparison */}
      <div
        style={{
          padding: '14px 16px',
          borderRadius: 12,
          background: 'var(--diag-bg)',
          border: '1px solid var(--border)',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        {/* Single-Cycle Sum Bar */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontFamily: MONO, fontSize: 12.5 }}>
            <span style={{ color: 'var(--ink)', fontWeight: 700 }}>Single-Cycle Clock = Sum of All Stages</span>
            <span style={{ color: 'var(--accent)', fontWeight: 800 }}>{metrics.singleClock} ps</span>
          </div>
          <div style={{ display: 'flex', height: 34, borderRadius: 9, overflow: 'hidden', border: '1px solid var(--border-strong)' }}>
            {STAGE_KEYS.map((k) => {
              const pct = (stages[k] / metrics.singleClock) * 100
              return (
                <div
                  key={k}
                  style={{
                    width: `${pct}%`,
                    background: `color-mix(in srgb, ${STAGE_COLORS[k]} 26%, var(--diag-box))`,
                    borderRight: '1px solid var(--diag-bg)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: MONO,
                    fontSize: 12,
                    fontWeight: 700,
                    color: 'var(--diag-ink)',
                    overflow: 'hidden',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {k} {stages[k]}
                </div>
              )
            })}
          </div>
        </div>

        {/* Pipelined Stage-by-Stage Clock Padding View */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontFamily: MONO, fontSize: 12.5 }}>
            <span style={{ color: 'var(--ink)', fontWeight: 700 }}>
              Pipelined ({metrics.stageCount} Slots × {metrics.pipeClock} ps = {metrics.singleInstrPipeLatency} ps single-instr latency!)
            </span>
            <span style={{ color: 'var(--emerald)', fontWeight: 800 }}>
              Clock = max = {metrics.pipeClock} ps
            </span>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(105px, 1fr))',
              gap: 6,
            }}
          >
            {metrics.pipeStages.map((s) => {
              const fillPct = Math.round((s.val / metrics.pipeClock) * 100)
              const isBottleneck = s.val === metrics.pipeClock
              return (
                <div
                  key={s.label}
                  style={{
                    borderRadius: 8,
                    border: `1.5px solid ${isBottleneck ? 'var(--amber)' : 'var(--diag-stroke)'}`,
                    background: 'var(--diag-box)',
                    padding: '6px 8px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 5,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 12 }}>
                    <strong style={{ color: s.color }}>{s.label}</strong>
                    <span style={{ color: 'var(--diag-muted)' }}>{s.val}ps</span>
                  </div>
                  <div
                    style={{
                      height: 12,
                      borderRadius: 5,
                      background: 'repeating-linear-gradient(45deg, transparent, transparent 4px, rgba(148,163,184,0.16) 4px, rgba(148,163,184,0.16) 8px)',
                      overflow: 'hidden',
                      border: '1px solid var(--border)',
                    }}
                  >
                    <div
                      style={{
                        width: `${fillPct}%`,
                        height: '100%',
                        background: s.color,
                        borderRadius: 4,
                      }}
                    />
                  </div>
                  <span style={{ fontSize: 11, fontFamily: MONO, color: isBottleneck ? 'var(--amber)' : 'var(--diag-muted)' }}>
                    {isBottleneck ? 'BOTTLENECK' : `Idle +${metrics.pipeClock - s.val}ps`}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* 4 Crisp Stat Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 12,
        }}
      >
        <div className="stat-card" style={{ padding: '14px 16px' }}>
          <span className="stat-lbl">Single-Cycle vs Pipelined Clock</span>
          <span className="stat-val" style={{ fontSize: 22, color: 'var(--accent)' }}>
            {metrics.singleClock} → {metrics.pipeClock} ps
          </span>
          <span className="stat-sub">Clock is {(metrics.singleClock / metrics.pipeClock).toFixed(2)}× faster</span>
        </div>

        <div className="stat-card" style={{ padding: '14px 16px', borderColor: 'var(--rose-border)' }}>
          <span className="stat-lbl">Single lw Latency (Paradox!)</span>
          <span className="stat-val" style={{ fontSize: 22, color: 'var(--rose)' }}>
            {metrics.singleClock} → {metrics.singleInstrPipeLatency} ps
          </span>
          <span className="stat-sub" style={{ color: 'var(--rose)', fontWeight: 600 }}>
            {metrics.latencyPctChange > 0
              ? `+${metrics.latencyPctChange.toFixed(1)}% SLOWER for 1 instr!`
              : 'Equal only if perfectly balanced'}
          </span>
        </div>

        <div className="stat-card" style={{ padding: '14px 16px' }}>
          <span className="stat-lbl">Total Time for N={numInstr.toLocaleString()}</span>
          <span className="stat-val" style={{ fontSize: 21, color: 'var(--ink)' }}>
            {formatTime(metrics.totalSingle)} vs {formatTime(metrics.totalPipe)}
          </span>
          <span className="stat-sub">
            Single: N×{metrics.singleClock} · Pipe: (N+{metrics.stageCount - 1})×{metrics.pipeClock}
          </span>
        </div>

        <div className="stat-card" style={{ padding: '14px 16px', borderColor: 'var(--emerald-border)' }}>
          <span className="stat-lbl">Actual vs Steady-State Speedup</span>
          <span className="stat-val" style={{ fontSize: 22, color: 'var(--emerald)' }}>
            {metrics.actualSpeedup.toFixed(2)}× → {metrics.steadySpeedup.toFixed(2)}×
          </span>
          <span className="stat-sub">
            Ideal {metrics.stageCount}.00× ceiling capped by stage imbalance
          </span>
        </div>
      </div>

      {/* Arabic Exam Insight */}
      <div className="arabic-note" style={{ '--card-accent': 'var(--emerald)' } as CSSProperties}>
        <BiDiText
          text={
            splitSlowest
              ? metrics.bottleneckStage.startsWith(metrics.slowest.key)
                ? `لما قسمنا أبطأ مرحلة (\`${metrics.slowest.key} = ${metrics.slowest.val} ps\`) لنصين، نصها (\`${metrics.pipeClock} ps\`) لسه هو الأبطأ بين باقي المراحل، فالـ Steady-State Speedup ارتفع لـ **\`${metrics.steadySpeedup.toFixed(2)}×\`**.`
                : metrics.pipeClock === metrics.slowest.val
                  ? `لما قسمنا \`${metrics.slowest.key}\` لنصين، فضلت مرحلة تانية متساوية معاها (\`${metrics.bottleneckStage} = ${metrics.pipeClock} ps\`) هي اللي ماسكة الـ Bottleneck، فالساعة متغيرتش وفضل التسريع **\`${metrics.steadySpeedup.toFixed(2)}×\`**.`
                  : `نقطة \`Ex 4.8.3\`: لما قسمنا أبطأ مرحلة (\`${metrics.slowest.key} = ${metrics.slowest.val} ps\`) لنصين، الساعة الجديدة مش نصها — بقت **\`${metrics.pipeClock} ps\`** (لأن مرحلة \`${metrics.bottleneckStage}\` مسكت الـ Bottleneck الجديدة)، والـ Steady-State Speedup وصل لـ **\`${metrics.steadySpeedup.toFixed(2)}×\`**.`
              : `أهم فكرة في \`§4.5\`: الـ **Pipelining مبيسرّعش التعليمة الواحدة.** بالعكس، زمن التعليمة الواحدة هنا زاد من \`${metrics.singleClock} ps\` لـ **\`${metrics.singleInstrPipeLatency} ps\`** (\`+${metrics.latencyPctChange.toFixed(0)}%\` بسبب الـ Padding بتاع المراحل الأسرع). لكن مع \`N\` كبير، الـ **Throughput** بيزيد لحد **\`${metrics.steadySpeedup.toFixed(2)}×\`** (أقل من \`${metrics.stageCount}.00×\` لأن المراحل مش متساوية في الزمن).`
          }
          block
        />
      </div>
    </VisualShell>
  )
}

/* ==========================================================================
   4. BRANCH PREDICTOR SIMULATOR (§4.8 — 1-BIT VS 2-BIT SATURATING COUNTER)
   ========================================================================== */

type State2Bit = 0 | 1 | 2 | 3 // 0=00 Strong NT, 1=01 Weak NT, 2=10 Weak T, 3=11 Strong T
type Outcome = 'T' | 'NT'

const STATE_META: Record<
  State2Bit,
  { bits: string; name: string; pred: Outcome; fill: string; stroke: string; x: number; y: number }
> = {
  3: { bits: '11', name: 'Strongly Taken', pred: 'T', fill: 'var(--diag-emerald-fill)', stroke: 'var(--diag-emerald)', x: 148, y: 84 },
  2: { bits: '10', name: 'Weakly Taken', pred: 'T', fill: 'var(--diag-blue-fill)', stroke: 'var(--diag-blue)', x: 432, y: 84 },
  1: { bits: '01', name: 'Weakly Not Taken', pred: 'NT', fill: 'var(--diag-amber-fill)', stroke: 'var(--diag-amber)', x: 432, y: 236 },
  0: { bits: '00', name: 'Strongly Not Taken', pred: 'NT', fill: 'var(--diag-rose-fill)', stroke: 'var(--diag-rose)', x: 148, y: 236 },
}

function next2BitState(st: State2Bit, outcome: Outcome): State2Bit {
  if (outcome === 'T') return (st < 3 ? st + 1 : 3) as State2Bit
  return (st > 0 ? st - 1 : 0) as State2Bit
}

interface BranchStepRow {
  idx: number
  outcome: Outcome
  pred1: Outcome
  hit1: boolean
  state2Before: State2Bit
  pred2: Outcome
  hit2: boolean
  state2After: State2Bit
}

export function BranchPredictorSim({
  title = 'Interactive 1-Bit vs. 2-Bit Saturating Counter Branch Predictor (§4.8)',
  subtitle = 'Feed Taken (T) / Not Taken (NT) outcomes manually or load P&H Loop & Ex 4.16 presets to watch the 4-state FSM and head-to-head accuracy live.',
}: {
  title?: string
  subtitle?: string
}) {
  const rawId = useId()
  const uid = 'bp' + rawId.replace(/[^a-zA-Z0-9]/g, '')

  const [initState, setInitState] = useState<State2Bit>(3)
  const [outcomes, setOutcomes] = useState<Outcome[]>([
    'T', 'T', 'T', 'T', 'T', 'T', 'T', 'T', 'T', 'NT',
    'T', 'T', 'T', 'T', 'T', 'T', 'T', 'T', 'T', 'NT',
  ])
  const [cycleLen, setCycleLen] = useState<number>(10)
  const [presetTag, setPresetTag] = useState<'loop' | 'ex416' | 'custom'>('loop')

  const sim = useMemo(() => {
    let st2: State2Bit = initState
    let st1: Outcome = initState >= 2 ? 'T' : 'NT'
    const rows: BranchStepRow[] = []

    let hitsAlwaysT = 0
    let hitsAlwaysNT = 0
    let hits1 = 0
    let hits2 = 0

    outcomes.forEach((o, i) => {
      if (o === 'T') hitsAlwaysT++
      else hitsAlwaysNT++

      const pred1 = st1
      const hit1 = pred1 === o
      if (hit1) hits1++
      st1 = o

      const pred2: Outcome = st2 >= 2 ? 'T' : 'NT'
      const hit2 = pred2 === o
      if (hit2) hits2++
      const nextSt2 = next2BitState(st2, o)

      rows.push({
        idx: i + 1,
        outcome: o,
        pred1,
        hit1,
        state2Before: st2,
        pred2,
        hit2,
        state2After: nextSt2,
      })
      st2 = nextSt2
    })

    const n = outcomes.length
    const pct = (h: number, d: number) => (d === 0 ? 0 : (h / d) * 100)

    // Steady-state (last full repeating cycle) accuracy when a preset is active
    const hasSteady = cycleLen > 0 && n >= cycleLen * 2
    const steadyRows = hasSteady ? rows.slice(n - cycleLen) : []
    const steady1 = hasSteady ? pct(steadyRows.filter((r) => r.hit1).length, cycleLen) : null
    const steady2 = hasSteady ? pct(steadyRows.filter((r) => r.hit2).length, cycleLen) : null
    const steadyAT = hasSteady ? pct(steadyRows.filter((r) => r.outcome === 'T').length, cycleLen) : null
    const steadyANT = hasSteady ? pct(steadyRows.filter((r) => r.outcome === 'NT').length, cycleLen) : null

    return {
      rows,
      currentState: st2,
      n,
      accAlwaysT: pct(hitsAlwaysT, n),
      accAlwaysNT: pct(hitsAlwaysNT, n),
      acc1: pct(hits1, n),
      acc2: pct(hits2, n),
      steady1,
      steady2,
      steadyAT,
      steadyANT,
    }
  }, [initState, outcomes, cycleLen])

  const loadLoopPreset = () => {
    setInitState(3)
    setPresetTag('loop')
    setCycleLen(10)
    setOutcomes([
      'T', 'T', 'T', 'T', 'T', 'T', 'T', 'T', 'T', 'NT',
      'T', 'T', 'T', 'T', 'T', 'T', 'T', 'T', 'T', 'NT',
    ])
  }

  const loadEx416Preset = () => {
    setInitState(0)
    setPresetTag('ex416')
    setCycleLen(5)
    setOutcomes([
      'T', 'NT', 'T', 'T', 'NT',
      'T', 'NT', 'T', 'T', 'NT',
      'T', 'NT', 'T', 'T', 'NT',
    ])
  }

  const feedOutcome = (o: Outcome) => {
    setPresetTag('custom')
    setCycleLen(0)
    setOutcomes((prev) => [...prev, o])
  }

  const resetSim = () => {
    setPresetTag('custom')
    setCycleLen(0)
    setOutcomes([])
  }

  const curMeta = STATE_META[sim.currentState]

  return (
    <VisualShell
      badge="BRANCH PREDICTOR FSM"
      badgeTone="amber"
      title={title}
      subtitle={subtitle}
      scopeBadge={`Current 2-Bit State: ${curMeta.bits} (${curMeta.name})`}
    >
      {/* Preset & Manual Control Bar */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <PillButton active={presetTag === 'loop'} tone="emerald" onClick={loadLoopPreset}>
            P&amp;H Loop (9× T, 1× NT × 2 iters)
          </PillButton>
          <PillButton active={presetTag === 'ex416'} tone="amber" onClick={loadEx416Preset}>
            P&amp;H Ex 4.16 (T, NT, T, T, NT × 3 iters)
          </PillButton>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, alignItems: 'center' }}>
          <button type="button" className="btn btn-sm btn-emerald" onClick={() => feedOutcome('T')} style={{ fontFamily: MONO }}>
            + Feed Taken (T)
          </button>
          <button type="button" className="btn btn-sm btn-rose" onClick={() => feedOutcome('NT')} style={{ fontFamily: MONO }}>
            + Feed Not Taken (NT)
          </button>
          <button type="button" className="btn btn-sm" onClick={resetSim} style={{ fontFamily: MONO }}>
            <RotateCcw size={13} aria-hidden />
            Reset
          </button>
        </div>
      </div>

      {/* Initial State Selector */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: 8,
          padding: '9px 13px',
          borderRadius: 11,
          background: 'var(--bg-subtle)',
          border: '1px solid var(--border)',
        }}
      >
        <span style={{ fontFamily: MONO, fontSize: 12.5, fontWeight: 700, color: 'var(--muted)' }}>
          Initial State:
        </span>
        {([0, 1, 2, 3] as State2Bit[]).map((st) => (
          <PillButton
            key={st}
            active={initState === st}
            tone={st >= 2 ? 'emerald' : 'rose'}
            onClick={() => setInitState(st)}
          >
            {STATE_META[st].bits} {STATE_META[st].name}
          </PillButton>
        ))}
      </div>

      {/* Interactive 4-State SVG FSM (Exact P&H Fig. 4.63 Layout!) */}
      <div
        className="diagram-canvas"
        style={{
          borderRadius: 14,
          border: '1px solid var(--border)',
          padding: '12px',
        }}
      >
        <svg viewBox="0 0 580 315" role="img" aria-label="4-State 2-Bit Saturating Counter Branch Predictor FSM" style={{ maxWidth: 680, margin: '0 auto' }}>
          <defs>
            <marker id={`${uid}-em`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--diag-emerald)" />
            </marker>
            <marker id={`${uid}-ro`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--diag-rose)" />
            </marker>
          </defs>

          {/* Horizontal divider: Predict Taken vs Predict Not Taken */}
          <line x1={22} y1={160} x2={558} y2={160} stroke="var(--diag-stroke)" strokeWidth={1.3} strokeDasharray="6 5" />
          <text x={28} y={150} fill="var(--diag-emerald)" fontSize={12} fontFamily={MONO} fontWeight={700}>
            ▲ Predict TAKEN (MSB = 1)
          </text>
          <text x={28} y={178} fill="var(--diag-rose)" fontSize={12} fontFamily={MONO} fontWeight={700}>
            ▼ Predict NOT TAKEN (MSB = 0)
          </text>

          {/* Self-loop on 11 (Taken -> stays 11) */}
          <path d="M 102 52 C 74 14, 152 10, 144 48" fill="none" stroke="var(--diag-emerald)" strokeWidth={2.2} markerEnd={`url(#${uid}-em)`} />
          <text x={118} y={24} textAnchor="middle" fill="var(--diag-emerald)" fontSize={12} fontFamily={MONO} fontWeight={700}>
            Taken (T)
          </text>

          {/* Self-loop on 00 (Not Taken -> stays 00) */}
          <path d="M 102 268 C 74 306, 152 310, 144 272" fill="none" stroke="var(--diag-rose)" strokeWidth={2.2} markerEnd={`url(#${uid}-ro)`} />
          <text x={118} y={306} textAnchor="middle" fill="var(--diag-rose)" fontSize={12} fontFamily={MONO} fontWeight={700}>
            Not Taken (NT)
          </text>

          {/* 11 -> 10 (NT, top curve) */}
          <path d="M 224 68 Q 290 42 354 68" fill="none" stroke="var(--diag-rose)" strokeWidth={2.2} markerEnd={`url(#${uid}-ro)`} />
          <text x={290} y={48} textAnchor="middle" fill="var(--diag-rose)" fontSize={12} fontFamily={MONO} fontWeight={700}>
            NT
          </text>

          {/* 10 -> 11 (T, lower curve) */}
          <path d="M 354 100 Q 290 126 224 100" fill="none" stroke="var(--diag-emerald)" strokeWidth={2.2} markerEnd={`url(#${uid}-em)`} />
          <text x={290} y={124} textAnchor="middle" fill="var(--diag-emerald)" fontSize={12} fontFamily={MONO} fontWeight={700}>
            T
          </text>

          {/* 10 -> 01 (NT, right vertical curve) */}
          <path d="M 456 120 Q 486 160 456 198" fill="none" stroke="var(--diag-rose)" strokeWidth={2.2} markerEnd={`url(#${uid}-ro)`} />
          <text x={496} y={164} textAnchor="start" fill="var(--diag-rose)" fontSize={12} fontFamily={MONO} fontWeight={700}>
            NT
          </text>

          {/* 01 -> 10 (T, left vertical curve) */}
          <path d="M 408 198 Q 378 160 408 120" fill="none" stroke="var(--diag-emerald)" strokeWidth={2.2} markerEnd={`url(#${uid}-em)`} />
          <text x={372} y={164} textAnchor="end" fill="var(--diag-emerald)" fontSize={12} fontFamily={MONO} fontWeight={700}>
            T
          </text>

          {/* 01 -> 00 (NT, bottom curve) */}
          <path d="M 354 252 Q 290 278 224 252" fill="none" stroke="var(--diag-rose)" strokeWidth={2.2} markerEnd={`url(#${uid}-ro)`} />
          <text x={290} y={278} textAnchor="middle" fill="var(--diag-rose)" fontSize={12} fontFamily={MONO} fontWeight={700}>
            NT
          </text>

          {/* 00 -> 01 (T, upper curve) */}
          <path d="M 224 220 Q 290 194 354 220" fill="none" stroke="var(--diag-emerald)" strokeWidth={2.2} markerEnd={`url(#${uid}-em)`} />
          <text x={290} y={204} textAnchor="middle" fill="var(--diag-emerald)" fontSize={12} fontFamily={MONO} fontWeight={700}>
            T
          </text>

          {/* 4 State Nodes */}
          {([3, 2, 1, 0] as State2Bit[]).map((st) => {
            const m = STATE_META[st]
            const active = sim.currentState === st
            return (
              <g key={st}>
                {active && (
                  <rect
                    x={m.x - 82}
                    y={m.y - 40}
                    width={164}
                    height={80}
                    rx={20}
                    fill="none"
                    stroke={m.stroke}
                    strokeWidth={3}
                    opacity={0.45}
                  />
                )}
                <rect
                  x={m.x - 76}
                  y={m.y - 34}
                  width={152}
                  height={68}
                  rx={16}
                  fill={m.fill}
                  stroke={m.stroke}
                  strokeWidth={active ? 3 : 1.7}
                />
                <text x={m.x} y={m.y - 7} textAnchor="middle" fill="var(--diag-ink)" fontSize={15} fontFamily={MONO} fontWeight={800}>
                  {m.bits} {active ? '●' : ''}
                </text>
                <text x={m.x} y={m.y + 13} textAnchor="middle" fill="var(--diag-ink)" fontSize={12.5} fontFamily={EN} fontWeight={700}>
                  {m.name}
                </text>
                <text x={m.x} y={m.y + 28} textAnchor="middle" fill="var(--diag-muted)" fontSize={12} fontFamily={MONO}>
                  Predict {m.pred}
                </text>
              </g>
            )
          })}
        </svg>
      </div>

      {/* Head-to-Head Accuracy Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(185px, 1fr))', gap: 10 }}>
        {[
          {
            label: 'Always Taken',
            val: sim.accAlwaysT,
            steady: sim.steadyAT,
            color: 'var(--accent)',
          },
          {
            label: 'Always Not Taken',
            val: sim.accAlwaysNT,
            steady: sim.steadyANT,
            color: 'var(--muted)',
          },
          {
            label: '1-Bit BHT',
            val: sim.acc1,
            steady: sim.steady1,
            color: 'var(--rose)',
          },
          {
            label: '2-Bit Saturating Counter',
            val: sim.acc2,
            steady: sim.steady2,
            color: 'var(--emerald)',
          },
        ].map((card) => (
          <div key={card.label} className="stat-card" style={{ padding: '13px 15px' }}>
            <span className="stat-lbl">{card.label}</span>
            <span className="stat-val" style={{ fontSize: 24, color: card.color }}>
              {sim.n === 0 ? '—' : `${card.val.toFixed(1)}%`}
            </span>
            <span className="stat-sub" style={{ fontFamily: MONO }}>
              {card.steady !== null
                ? `Steady-state: ${card.steady.toFixed(0)}%`
                : `${sim.n} branch${sim.n === 1 ? '' : 'es'} fed`}
            </span>
          </div>
        ))}
      </div>

      {/* Step-by-Step History Strip */}
      {sim.rows.length > 0 && (
        <div
          style={{
            overflowX: 'auto',
            borderRadius: 12,
            border: '1px solid var(--border)',
            background: 'var(--bg-subtle)',
            padding: '10px 12px',
          }}
        >
          <div style={{ fontSize: 12, fontFamily: MONO, fontWeight: 700, color: 'var(--muted)', marginBottom: 8 }}>
            STEP-BY-STEP PREDICTION HISTORY ({sim.rows.length} Branches)
          </div>
          <div style={{ display: 'flex', gap: 7, minWidth: 'max-content' }}>
            {sim.rows.map((r) => (
              <div
                key={r.idx}
                style={{
                  minWidth: 84,
                  padding: '7px 8px',
                  borderRadius: 9,
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  fontFamily: MONO,
                  fontSize: 11.5,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 3,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: 'var(--muted)' }}>#{r.idx}</span>
                  <strong style={{ color: r.outcome === 'T' ? 'var(--emerald)' : 'var(--rose)' }}>
                    Act:{r.outcome}
                  </strong>
                </div>
                <div style={{ color: r.hit1 ? 'var(--emerald)' : 'var(--rose)' }}>
                  1b:{r.pred1} {r.hit1 ? '✓' : '✗'}
                </div>
                <div style={{ color: r.hit2 ? 'var(--emerald)' : 'var(--rose)', fontWeight: 700 }}>
                  2b:{STATE_META[r.state2Before].bits}→{r.pred2} {r.hit2 ? '✓' : '✗'}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Arabic Exam Coaching */}
      <div className="arabic-note" style={{ '--card-accent': 'var(--amber)' } as CSSProperties}>
        <BiDiText
          text={
            presetTag === 'loop'
              ? 'في **Loop** بتتكرر 10 مرات (`9× T` ثم `1× NT`): الـ **1-Bit BHT** بيغلط **مرتين** في كل دورة (مرة عند الخروج من الـ Loop ومرة تانية لما يدخل الـ Loop من جديد فيتوقع غلط!) ← دقة `80%` بس! أما الـ **2-Bit Saturating Counter** فـ `NT` واحدة بتنزلّه من `11` لـ `10` (لسه بيتوقع `T`!) فـ بيغلط **مرة واحدة بس** ← دقة **`90%`**!'
              : presetTag === 'ex416'
                ? 'في مسألة الكتاب الشهيرة **`P&H Ex 4.16`** (`T, NT, T, T, NT` وبداية من `00`): الـ **1-Bit** بيتخبط مع كل `NT` ويغلط `4/5` فيفضل طول عمره **`20%`**! أما الـ **2-Bit** فـ أول دورتين بيغلط (`20%`) عشان يطلع من `00 → 01 → 10`، وبعدها في الـ Steady State بيثبت بين `10` و `11` ويدّي **`60%`** (زي `Always Taken`)!'
                : 'جرّب تضغط `Feed Taken (T)` و `Feed Not Taken (NT)` وراقب إن الـ **2-Bit Saturating Counter** محتاج **غلطتين متتاليتين** عشان يغيّر توقّعه من `T` لـ `NT` أو العكس (بعكس الـ 1-Bit اللي بيتقلب من غلطة واحدة)!'
          }
          block
        />
      </div>
    </VisualShell>
  )
}

/* ==========================================================================
   5. INTERACTIVE 9-BIT CONTROL WORD DECODER (§4.4 — MIDTERM 2 Q2: 290 → R-TYPE!)
   ========================================================================== */

interface ControlRowDef {
  id: 'r-type' | 'lw' | 'sw' | 'beq'
  label: string
  opcode: string
  bits: string // 9 chars: RegDst ALUSrc MemtoReg RegWrite MemRead MemWrite Branch ALUOp1 ALUOp0
  decimals: number[]
  aluAction: string
  noteAr: string
}

const CONTROL_SIGNAL_NAMES = [
  { name: 'RegDst', weight: 256, zero: 'rt [20:16]', one: 'rd [15:11]' },
  { name: 'ALUSrc', weight: 128, zero: 'Read Data 2', one: 'SignExt(imm)' },
  { name: 'MemtoReg', weight: 64, zero: 'ALU Result', one: 'D-Mem Read' },
  { name: 'RegWrite', weight: 32, zero: 'Disabled', one: 'Write RegFile' },
  { name: 'MemRead', weight: 16, zero: 'Disabled', one: 'Read D-Mem' },
  { name: 'MemWrite', weight: 8, zero: 'Disabled', one: 'Write D-Mem' },
  { name: 'Branch', weight: 4, zero: 'No Branch', one: 'AND w/ Zero' },
  { name: 'ALUOp1', weight: 2, zero: '0', one: '1' },
  { name: 'ALUOp0', weight: 1, zero: '0', one: '1' },
] as const

const CONTROL_ROWS: ControlRowDef[] = [
  {
    id: 'r-type',
    label: 'R-Format (add/sub/and/or/slt)',
    opcode: '000000 (0)',
    bits: '100100010',
    decimals: [290],
    aluAction: 'ALUOp = 10 → ALU Control decodes funct[5:0] (add=0010, sub=0110, AND=0000, OR=0001, slt=0111)',
    noteAr:
      'سؤال **Midterm 2 Q2 (د. أحمد موسى)** بالنص: الرقم العشري **`290`** بالثنائي 9-bit = `100100010` (`256 + 32 + 2`). بمطابقته على جدول **Fig. 4.18 (p. 266)**: `RegDst=1`, `RegWrite=1`, `ALUOp=10` ← إذن التعليمة **R-format**!',
  },
  {
    id: 'lw',
    label: 'Load Word (lw)',
    opcode: '100011 (35)',
    bits: '011110000',
    decimals: [240],
    aluAction: 'ALUOp = 00 → ALU always performs ADD (0010) to compute Base + SignExt(offset)',
    noteAr:
      'تعليمة `lw` قيمتها العشرية **`240`** (`128 + 64 + 32 + 16` = `011110000`): بتفعل 4 إشارات فقط في المنتصف (`ALUSrc`, `MemtoReg`, `RegWrite`, `MemRead`) وتكتب في `rt` (`RegDst=0`).',
  },
  {
    id: 'sw',
    label: 'Store Word (sw)',
    opcode: '101011 (43)',
    bits: 'X1X001000',
    decimals: [136, 200, 392, 456],
    aluAction: 'ALUOp = 00 → ALU always performs ADD (0010) to compute store address',
    noteAr:
      'تعليمة `sw` لا تكتب في Register File (`RegWrite=0`)، لذا **`RegDst` و `MemtoReg` = Don\'t Care (`X`)**! حسب قيم الـ `X` بتطلع `136`, `200`, `392`, أو `456` عشريًا — وتمييزها الفوري إن `MemWrite=1` و `ALUSrc=1`.',
  },
  {
    id: 'beq',
    label: 'Branch Equal (beq)',
    opcode: '000100 (4)',
    bits: 'X0X000101',
    decimals: [5, 69, 261, 325],
    aluAction: 'ALUOp = 01 → ALU always performs SUBTRACT (0110) and checks Zero flag',
    noteAr:
      'تعليمة `beq` لا تكتب في السجلات ولا الذاكرة (`RegWrite=0`, `MemWrite=0`), وتفعل فقط `Branch=1` و `ALUOp=01` (طرح للمقارنة) ← قيمها العشرية الممكنة هي `5`, `69`, `261`, أو `325`.',
  },
]

export function ControlWordLab({
  title = 'Interactive 9-Bit Main Control Word Decoder (§4.4 Fig. 4.18 & Midterm 2 Q2)',
  subtitle = 'Click any MIPS instruction class OR enter any decimal number (try 290, 240, 136, or 5) to decode all 9 blue control signals',
}: {
  title?: string
  subtitle?: string
}) {
  const [decimalInput, setDecimalInput] = useState('290')

  const parsedNum = Number.parseInt(decimalInput.trim(), 10)
  const validNum = Number.isFinite(parsedNum) && parsedNum >= 0 && parsedNum <= 511
  const bitStr = validNum ? parsedNum.toString(2).padStart(9, '0') : '000000000'

  const matchedRow = validNum
    ? CONTROL_ROWS.find((row) =>
        row.bits.split('').every((ch, i) => ch === 'X' || ch === bitStr[i]),
      )
    : undefined

  return (
    <VisualShell
      badge="CONTROL WORD DECODER"
      badgeTone="violet"
      title={title}
      subtitle={subtitle}
      scopeBadge="P&H §4.4 Fig. 4.18 (p. 266) · Real Midterm 2 Q2 Pattern"
    >
      {/* Quick Instruction Presets + Decimal Input */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {CONTROL_ROWS.map((r) => {
            const active = matchedRow?.id === r.id
            return (
              <PillButton
                key={r.id}
                active={active}
                tone={r.id === 'r-type' ? 'emerald' : r.id === 'lw' ? 'blue' : r.id === 'sw' ? 'amber' : 'violet'}
                onClick={() => setDecimalInput(String(r.decimals[0]))}
              >
                {r.label} ({r.decimals[0]})
              </PillButton>
            )
          })}
        </div>

        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontFamily: MONO, fontSize: 13 }}>
          <span style={{ color: 'var(--muted)', fontWeight: 700 }}>Decimal (0–511):</span>
          <input
            type="number"
            min={0}
            max={511}
            value={decimalInput}
            onChange={(e) => setDecimalInput(e.target.value)}
            aria-label="9-bit Control Word in decimal"
            style={{
              width: 92,
              padding: '6px 10px',
              borderRadius: 9,
              border: '1.5px solid var(--border-strong)',
              background: 'var(--surface-2)',
              color: 'var(--ink)',
              fontFamily: MONO,
              fontWeight: 700,
              fontSize: 14,
            }}
          />
        </label>
      </div>

      {/* 9-Bit Interactive Signal Strip */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(92px, 1fr))', gap: 8 }}>
        {CONTROL_SIGNAL_NAMES.map((sig, idx) => {
          const bit = bitStr[idx]
          const isX = matchedRow?.bits[idx] === 'X'
          const isOn = bit === '1'
          return (
            <button
              key={sig.name}
              type="button"
              onClick={() => {
                if (!validNum) return
                const flipped = parsedNum ^ sig.weight
                setDecimalInput(String(flipped))
              }}
              title="Click to toggle this control bit"
              style={{
                padding: '10px 8px',
                borderRadius: 11,
                border: `1.6px solid ${
                  isX ? 'var(--amber-border)' : isOn ? 'var(--emerald)' : 'var(--border)'
                }`,
                background: isX
                  ? 'var(--amber-soft)'
                  : isOn
                    ? 'var(--emerald-soft)'
                    : 'var(--surface-2)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 4,
                cursor: 'pointer',
              }}
            >
              <span style={{ fontFamily: MONO, fontSize: 11, color: 'var(--muted)' }}>
                2^{8 - idx} ({sig.weight})
              </span>
              <strong style={{ fontFamily: MONO, fontSize: 12.5, color: 'var(--ink)' }}>{sig.name}</strong>
              <span
                style={{
                  fontFamily: MONO,
                  fontSize: 20,
                  fontWeight: 800,
                  color: isX ? 'var(--amber)' : isOn ? 'var(--emerald)' : 'var(--muted)',
                }}
              >
                {bit}
                {isX ? ' (X)' : ''}
              </span>
              <span style={{ fontSize: 11, color: 'var(--ink-2)', textAlign: 'center', lineHeight: 1.3 }}>
                {isX ? "Don't Care" : isOn ? sig.one : sig.zero}
              </span>
            </button>
          )
        })}
      </div>

      {/* Verdict Strip */}
      <div
        style={{
          padding: '12px 15px',
          borderRadius: 12,
          border: `1.5px solid ${matchedRow ? 'var(--emerald)' : 'var(--rose)'}`,
          background: matchedRow ? 'var(--emerald-soft)' : 'var(--rose-soft)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
        }}
      >
        <div style={{ fontFamily: MONO, fontSize: 13.5, color: 'var(--ink)' }}>
          <strong>
            {validNum ? `${parsedNum}₁₀ = ${bitStr}₂` : 'Enter an integer 0–511'}
          </strong>
          {' → '}
          <span style={{ color: matchedRow ? 'var(--emerald)' : 'var(--rose)', fontWeight: 800 }}>
            {matchedRow ? `${matchedRow.label} [Op = ${matchedRow.opcode}]` : 'Invalid / Non-Standard MIPS Control Word'}
          </span>
        </div>
        {matchedRow && (
          <span style={{ fontFamily: MONO, fontSize: 12, color: 'var(--ink-2)' }}>
            {matchedRow.aluAction}
          </span>
        )}
      </div>

      <div className="arabic-note" style={{ '--card-accent': matchedRow ? 'var(--emerald)' : 'var(--rose)' } as CSSProperties}>
        <BiDiText
          text={
            matchedRow
              ? matchedRow.noteAr
              : 'الكلمة دي لا تطابق أي تعليمة من الأربعة الأساسيين في جدول **Fig. 4.18 (p. 266)** (مثلاً مفيش تعليمة تفعل `MemRead=1` و `MemWrite=1` مع بعض). اضغط على أي بت فوق لتعديله أو جرب **`290`** (R-type) أو **`240`** (`lw`)!'
          }
          block
        />
      </div>
    </VisualShell>
  )
}

/* ==========================================================================
   MAIN DISPATCHER FOR BLOCKS.TSX
   ========================================================================== */

export function Ch4InteractiveVisual({
  variant,
  title,
  subtitle,
  defaultPreset,
}: {
  variant: InteractiveVisualVariant
  title?: string
  subtitle?: string
  defaultPreset?: string
}) {
  switch (variant) {
    case 'interactive-datapath':
      return <InteractiveDatapath title={title} subtitle={subtitle} />
    case 'control-word-lab':
      return <ControlWordLab title={title} subtitle={subtitle} />
    case 'pipeline-timing-lab':
      return <PipelineTimingLab title={title} subtitle={subtitle} defaultPreset={defaultPreset} />
    case 'single-vs-pipelined':
      return <SingleVsPipelinedCompare title={title} subtitle={subtitle} />
    case 'branch-predictor-sim':
      return <BranchPredictorSim title={title} subtitle={subtitle} />
    case 'cache-locality-lab':
      return <CacheLocalityLab title={title} subtitle={subtitle} />
    default: {
      const _exhaustive: never = variant
      return (
        <div className="callout trap">
          <div className="callout-title">
            <AlertTriangle size={16} aria-hidden />
            <span>Unknown Interactive Visual: {String(_exhaustive)}</span>
          </div>
        </div>
      )
    }
  }
}

