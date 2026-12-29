import { useEffect, useMemo, useState } from 'react'
import {
  AlertTriangle,
  Binary,
  Calculator,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Cpu,
  FastForward,
  History,
  Info,
  MemoryStick,
  Pause,
  Play,
  RefreshCw,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  StepBack,
  StepForward,
  Terminal,
  Zap,
} from 'lucide-react'
import {
  assemble,
  breakReservation,
  createInitialState,
  decodeMachineWord,
  encodeInstruction,
  encodeProgram,
  groupBits,
  parseReg,
  REG_NAMES,
  REG_USAGE,
  runAll,
  step,
  toBin,
  toHex32,
  type AssembledProgram,
  type EncodedField,
  type SimState,
} from '../lib/mips'
import { SIM_PROGRAMS } from '../data/simPrograms'
import { BiDiText } from '../components/BiDiText'
import { CodeBlock, highlightLine } from '../components/CodeBlock'
import { TeX } from '../components/Math'

type MipsTab = 'simulator' | 'encoder' | 'decoder' | 'addressing'

const DEFAULT_CUSTOM_BASE = 0x00400000
const DEFAULT_CUSTOM_DATA_BASE = 0x10010000

const DEFAULT_CUSTOM_REGS: Record<string, number> = {
  $9: DEFAULT_CUSTOM_DATA_BASE,
  $12: 7,
  $a0: DEFAULT_CUSTOM_DATA_BASE,
  $a1: 4,
  $s1: 4,
  $s2: DEFAULT_CUSTOM_DATA_BASE,
  $s3: DEFAULT_CUSTOM_DATA_BASE,
  $t0: 0x1234ab78,
}

const DEFAULT_CUSTOM_MEM: Record<number, number> = {
  [DEFAULT_CUSTOM_DATA_BASE]: 10,
  [DEFAULT_CUSTOM_DATA_BASE + 4]: 20,
  [DEFAULT_CUSTOM_DATA_BASE + 8]: 30,
  [DEFAULT_CUSTOM_DATA_BASE + 12]: 40,
  [DEFAULT_CUSTOM_DATA_BASE + 16]: 50,
}

const ENCODER_PRESETS: { code: string; tag: string }[] = [
  { code: 'll $t0, 8($9)', tag: 'Nov 2026' },
  { code: 'add $t0, $t0, $12', tag: 'Nov 2026' },
  { code: 'sc $t0, 8($9)', tag: 'Nov 2026' },
  { code: 'beq $t0, $zero, -4', tag: 'Nov 2026 (-4)' },
  { code: 'lw $v0, 4($v1)', tag: '2011' },
  { code: 'j 0x00400034', tag: 'J-Format' },
  { code: 'sll $t2, $s0, 4', tag: 'Shift' },
]

const DECODER_PRESETS: { word: string; label: string }[] = [
  { word: '0xC1280008', label: 'll $t0, 8($9) · 2026' },
  { word: '0x1100FFFC', label: 'beq $t0, $zero, -4 · 2026' },
  { word: '0xE1280008', label: 'sc $t0, 8($9) · 2026' },
  { word: '0x8C620004', label: 'lw $v0, 4($v1) · 2011' },
  { word: '0x02324020', label: 'add $t0, $s1, $s2 · R-Type' },
  { word: '0x0810000D', label: 'j 0x00400034 · J-Type' },
]

const FIELD_TONES: Record<
  EncodedField['name'],
  { color: string; bg: string; border: string; label: string }
> = {
  op: {
    color: 'var(--accent)',
    bg: 'var(--accent-soft)',
    border: 'var(--accent-border)',
    label: 'Operation Code (Opcode)',
  },
  rs: {
    color: 'var(--emerald)',
    bg: 'var(--emerald-soft)',
    border: 'var(--emerald-border)',
    label: 'First Source / Base Register (rs)',
  },
  rt: {
    color: 'var(--amber)',
    bg: 'var(--amber-soft)',
    border: 'var(--amber-border)',
    label: 'Second Source / I-Format Destination (rt)',
  },
  rd: {
    color: 'var(--violet)',
    bg: 'var(--violet-soft)',
    border: 'var(--violet-border)',
    label: 'R-Format Destination Register (rd)',
  },
  shamt: {
    color: 'var(--rose)',
    bg: 'var(--rose-soft)',
    border: 'var(--rose-border)',
    label: 'Shift Amount (shamt)',
  },
  funct: {
    color: 'var(--accent)',
    bg: 'var(--accent-soft)',
    border: 'var(--accent-border)',
    label: 'R-Format Function Code (funct)',
  },
  imm: {
    color: 'var(--rose)',
    bg: 'var(--rose-soft)',
    border: 'var(--rose-border)',
    label: '16-bit Immediate / Offset (imm)',
  },
  address: {
    color: 'var(--emerald)',
    bg: 'var(--emerald-soft)',
    border: 'var(--emerald-border)',
    label: '26-bit Word Jump Address (address)',
  },
}

function parseHexOrInt(raw: string, fallback: number): number {
  const s = raw.trim().replace(/_/g, '')
  if (!s) return fallback
  if (/^[+-]?0x[0-9a-f]+$/i.test(s)) {
    const neg = s.startsWith('-')
    const v = Number.parseInt(s.replace(/^[+-]?0x/i, ''), 16)
    return Number.isFinite(v) ? (neg ? -v : v) : fallback
  }
  if (/^[+-]?\d+$/.test(s)) {
    const v = Number.parseInt(s, 10)
    return Number.isFinite(v) ? v : fallback
  }
  return fallback
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const area = document.createElement('textarea')
    area.value = text
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    try {
      document.execCommand('copy')
      return true
    } catch {
      return false
    } finally {
      document.body.removeChild(area)
    }
  }
}

/* ==================== Reusable 32-bit Visual Bit Strip ==================== */

function BitFieldStrip({
  fields,
  selectedIndex,
  onSelect,
}: {
  fields: EncodedField[]
  selectedIndex: number
  onSelect: (idx: number) => void
}) {
  const activeField = fields[selectedIndex] ?? fields[0]

  return (
    <div className="stack-sm">
      <div className="bit-strip" role="group" aria-label="32-bit instruction field breakdown">
        {fields.map((f, idx) => {
          const tone = FIELD_TONES[f.name]
          const isActive = idx === selectedIndex
          return (
            <button
              type="button"
              key={`${f.name}-${idx}`}
              onClick={() => onSelect(idx)}
              className={`bit-field-chip bit-seg${isActive ? ' active' : ''}`}
              style={{
                flexGrow: f.width,
                borderColor: isActive ? tone.color : tone.border,
                background: isActive ? tone.bg : 'var(--surface-2)',
                boxShadow: isActive ? `0 0 0 2px ${tone.border}` : undefined,
              }}
              aria-pressed={isActive}
            >
              <span className="bf-name" style={{ color: tone.color }}>
                {f.name} ({f.width}b)
              </span>
              <span className="bf-bits" style={{ wordBreak: 'break-all' }}>
                {f.bits}
              </span>
              <span className="bf-dec">
                dec: {f.value} · {f.hex}
              </span>
            </button>
          )
        })}
      </div>

      {activeField && (
        <div
          className="card-pad-sm"
          style={{
            background: FIELD_TONES[activeField.name].bg,
            border: `1px solid ${FIELD_TONES[activeField.name].border}`,
            borderRadius: 12,
          }}
        >
          <div className="row between wrap" style={{ gap: 8 }}>
            <div className="row wrap" style={{ gap: 8 }}>
              <span
                className="code-inline"
                style={{
                  fontWeight: 700,
                  color: FIELD_TONES[activeField.name].color,
                }}
              >
                {activeField.name}
              </span>
              <strong style={{ fontSize: 15, color: 'var(--ink)' }}>
                {FIELD_TONES[activeField.name].label}
              </strong>
            </div>
            <span className="badge">
              {activeField.width} bits · {activeField.hex}
            </span>
          </div>
          <div
            className="row wrap"
            style={{ marginTop: 8, gap: 10, fontSize: 14.5, color: 'var(--ink-2)' }}
          >
            <span>
              Decimal: <strong style={{ fontFamily: 'var(--font-mono)' }}>{activeField.value}</strong>
            </span>
            <span>|</span>
            <span>
              Binary ({activeField.width}-bit):{' '}
              <code className="code-inline">{activeField.bits}</code>
            </span>
            {(activeField.name === 'rs' ||
              activeField.name === 'rt' ||
              activeField.name === 'rd') &&
              REG_NAMES[activeField.unsignedValue] && (
                <>
                  <span>|</span>
                  <span>
                    Register #{activeField.unsignedValue}:{' '}
                    <span className="reg-token">{REG_NAMES[activeField.unsignedValue]}</span>
                  </span>
                </>
              )}
          </div>
          {activeField.role && (
            <div style={{ marginTop: 6, fontSize: 14.5, color: 'var(--ink-2)' }}>
              <BiDiText text={activeField.role} block />
            </div>
          )}
        </div>
      )}

      <div className="table-wrap">
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>Field</th>
                <th>Bits</th>
                <th>Decimal</th>
                <th>Binary</th>
                <th>Hex</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {fields.map((f, idx) => {
                const tone = FIELD_TONES[f.name]
                return (
                  <tr
                    key={`${f.name}-row-${idx}`}
                    onClick={() => onSelect(idx)}
                    style={{
                      cursor: 'pointer',
                      background: idx === selectedIndex ? tone.bg : undefined,
                    }}
                  >
                    <td>
                      <strong
                        className="ltr-block"
                        style={{
                          fontFamily: 'var(--font-mono)',
                          color: tone.color,
                        }}
                      >
                        {f.name}
                      </strong>
                    </td>
                    <td style={{ fontFamily: 'var(--font-mono)' }}>
                      {f.width}
                    </td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
                      {f.value}
                      {f.value < 0 && (
                        <span className="muted" style={{ fontWeight: 400, marginLeft: 6 }}>
                          (u: {f.unsignedValue})
                        </span>
                      )}
                    </td>
                    <td style={{ fontFamily: 'var(--font-mono)' }}>
                      {f.bits}
                    </td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
                      {f.hex}
                    </td>
                    <td>
                      <BiDiText text={f.role} />
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

/* ==================== TAB 1: LIVE MIPS SIMULATOR ==================== */

function SimulatorTab({
  selectedPresetId,
  onSelectPreset,
  editorCode,
  onChangeEditorCode,
  assembledSource,
  assembled,
  onAssembleNow,
  baseAddress,
  initialRegisters,
  initialMemory,
  supportsContention,
  dataDescription,
  injectedBanner,
  onJumpToEncoder,
}: {
  selectedPresetId: string | null
  onSelectPreset: (id: string) => void
  editorCode: string
  onChangeEditorCode: (val: string) => void
  assembledSource: string
  assembled: AssembledProgram
  onAssembleNow: () => void
  baseAddress: number
  initialRegisters: Record<string, number>
  initialMemory: Record<number, number>
  supportsContention: boolean
  dataDescription: string
  injectedBanner: boolean
  onJumpToEncoder: () => void
}) {
  const [session, setSession] = useState<{ current: SimState; historyStack: SimState[] }>(() => ({
    current: createInitialState({
      initialRegisters,
      memory: initialMemory,
      baseAddress,
    }),
    historyStack: [],
  }))
  const simState = session.current
  const historyStack = session.historyStack
  const [playing, setPlaying] = useState(false)
  const [showAllRegs, setShowAllRegs] = useState(false)
  const [contentionFlash, setContentionFlash] = useState<string | null>(null)
  const [showFullLog, setShowFullLog] = useState(false)

  // Reset execution whenever the assembled program or initial data changes
  useEffect(() => {
    setPlaying(false)
    setContentionFlash(null)
    setSession({
      current: createInitialState({
        initialRegisters,
        memory: initialMemory,
        baseAddress,
      }),
      historyStack: [],
    })
  }, [assembled, initialRegisters, initialMemory, baseAddress])

  // Stop auto-play cleanly when execution halts
  useEffect(() => {
    if (simState.halted) setPlaying(false)
  }, [simState.halted])

  // Auto-play interval (pure atomic updater — StrictMode safe)
  useEffect(() => {
    if (!playing || !assembled.ok || assembled.instructions.length === 0) return
    const timer = window.setInterval(() => {
      setSession((prev) => {
        if (prev.current.halted) return prev
        return {
          current: step(assembled, prev.current),
          historyStack: [...prev.historyStack, prev.current],
        }
      })
    }, 520)
    return () => window.clearInterval(timer)
  }, [playing, assembled])

  // Reverse lookup: address -> labels bound to that address
  const labelsByAddress = useMemo(() => {
    const map = new Map<number, string[]>()
    for (const [label, addr] of Object.entries(assembled.labels)) {
      const list = map.get(addr) ?? []
      list.push(label)
      map.set(addr, list)
    }
    return map
  }, [assembled.labels])

  const trailingLabels = useMemo(
    () => labelsByAddress.get(assembled.endAddress) ?? [],
    [labelsByAddress, assembled.endAddress],
  )

  const usesLlSc = useMemo(
    () =>
      supportsContention ||
      assembled.instructions.some((inst) => inst.op === 'll' || inst.op === 'sc'),
    [supportsContention, assembled.instructions],
  )

  // Collect referenced registers so "Used Only" view is smart & focused
  const referencedRegIndices = useMemo(() => {
    const set = new Set<number>([0])
    for (const key of Object.keys(initialRegisters)) {
      const idx = parseReg(key)
      if (idx !== null) set.add(idx)
    }
    for (const inst of assembled.instructions) {
      for (const arg of inst.args) {
        const idx = parseReg(arg)
        if (idx !== null) set.add(idx)
      }
      if (inst.op === 'jal') set.add(31)
    }
    for (let i = 0; i < 32; i++) {
      if (simState.regs[i] !== 0) set.add(i)
    }
    for (const changed of simState.lastChanges.regs) {
      set.add(changed)
    }
    return set
  }, [initialRegisters, assembled.instructions, simState.regs, simState.lastChanges.regs])

  const visibleRegIndices = useMemo(() => {
    if (showAllRegs) return Array.from({ length: 32 }, (_, i) => i)
    return Array.from(referencedRegIndices).sort((a, b) => a - b)
  }, [showAllRegs, referencedRegIndices])

  const memoryEntries = useMemo(() => {
    return Object.entries(simState.memory)
      .map(([k, v]) => [Number(k) >>> 0, v] as const)
      .sort((a, b) => a[0] - b[0])
  }, [simState.memory])

  const minMemAddr = memoryEntries.length > 0 ? memoryEntries[0][0] : DEFAULT_CUSTOM_DATA_BASE
  const lastHistory = simState.history[simState.history.length - 1]
  const isDirty = editorCode.trim() !== assembledSource.trim()

  function handleStepForward() {
    if (!assembled.ok || simState.halted || assembled.instructions.length === 0) return
    setPlaying(false)
    setContentionFlash(null)
    setSession((prev) => ({
      current: step(assembled, prev.current),
      historyStack: [...prev.historyStack, prev.current],
    }))
  }

  function handleStepBack() {
    if (historyStack.length === 0) return
    setPlaying(false)
    setContentionFlash(null)
    setSession((prev) => {
      if (prev.historyStack.length === 0) return prev
      const previous = prev.historyStack[prev.historyStack.length - 1]
      return {
        current: previous,
        historyStack: prev.historyStack.slice(0, -1),
      }
    })
  }

  function handleRunAll() {
    if (!assembled.ok || simState.halted || assembled.instructions.length === 0) return
    setPlaying(false)
    setContentionFlash(null)
    setSession((prev) => ({
      current: runAll(assembled, prev.current, 500),
      historyStack: [...prev.historyStack, prev.current],
    }))
  }

  function handleReset() {
    setPlaying(false)
    setContentionFlash(null)
    setSession({
      current: createInitialState({
        initialRegisters,
        memory: initialMemory,
        baseAddress,
      }),
      historyStack: [],
    })
  }

  function handleBreakReservation() {
    setPlaying(false)
    const wasReserved = simState.llReserved
    const prevAddr = simState.llAddress
    setSession((prev) => ({
      current: breakReservation(prev.current),
      historyStack: [...prev.historyStack, prev.current],
    }))
    if (wasReserved && prevAddr !== null) {
      setContentionFlash(
        `Simulated another core write / Context Switch! Atomic reservation at ${toHex32(prevAddr)} invalidated (LLbit ← 0). Click Step at sc now to watch it fail ($t0 ← 0) and trigger the beq retry loop!`,
      )
    } else {
      setContentionFlash(
        'Contention event logged (no active reservation yet — step through ll first so reservation becomes Active, then trigger contention before sc!).',
      )
    }
  }

  return (
    <div className="stack">
      {injectedBanner && (
        <div className="callout principle">
          <div className="callout-title">
            <CheckCircle2 size={18} aria-hidden />
            <span>Code Loaded Directly into MIPS Simulator</span>
          </div>
          <p style={{ fontSize: 15 }}>
            Ready for step-by-step execution with default data memory at{' '}
            <code className="code-inline">0x10010000</code>. Edit freely and click{' '}
            <strong>Assemble &amp; Reset</strong>.
          </p>
        </div>
      )}

      {/* Preset Selector Cards */}
      <section className="card card-pad">
        <div className="row between wrap" style={{ gap: 10, marginBottom: 14 }}>
          <div>
            <h3 style={{ fontSize: 18 }}>Preset Exam &amp; Syllabus Programs</h3>
            <p className="muted" style={{ fontSize: 14.5, marginTop: 2 }}>
              Each program comes preloaded with realistic initial registers and memory — edit any
              line and reassemble immediately.
            </p>
          </div>
          <span className="badge blue">{SIM_PROGRAMS.length} Ready Programs</span>
        </div>

        <div className="grid-3" style={{ gap: 12 }}>
          {SIM_PROGRAMS.map((prog) => {
            const active = selectedPresetId === prog.id
            return (
              <button
                key={prog.id}
                type="button"
                onClick={() => onSelectPreset(prog.id)}
                className="card card-pad-sm card-interactive"
                style={{
                  textAlign: 'start',
                  cursor: 'pointer',
                  borderWidth: active ? 2 : 1,
                  borderColor: active ? 'var(--accent)' : 'var(--border)',
                  background: active ? 'var(--accent-soft)' : 'var(--surface-2)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                <div className="row between wrap" style={{ gap: 6 }}>
                  <span
                    className={`badge ${prog.supportsContention ? 'amber' : active ? 'blue' : ''}`}
                    style={{ fontSize: 12.5 }}
                  >
                    {prog.badge}
                  </span>
                  {prog.supportsContention && (
                    <span className="badge emerald" style={{ fontSize: 12 }}>
                      ll/sc Atomic
                    </span>
                  )}
                </div>
                <strong style={{ fontSize: 15, color: 'var(--ink)', lineHeight: 1.45, width: '100%' }}>
                  <BiDiText text={prog.title} block />
                </strong>
                <div
                  className="muted"
                  style={{
                    fontSize: 13.5,
                    lineHeight: 1.5,
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                    width: '100%',
                  }}
                >
                  <BiDiText text={prog.description} block />
                </div>
              </button>
            )
          })}
        </div>

        {dataDescription && (
          <div
            style={{
              marginTop: 14,
              padding: '11px 15px',
              borderRadius: 11,
              background: 'var(--surface-2)',
              border: '1px solid var(--border)',
              fontSize: 14.5,
              color: 'var(--ink-2)',
            }}
          >
            <strong style={{ color: 'var(--accent)', display: 'block', marginBottom: 4 }}>
              Initial Registers &amp; Memory:
            </strong>
            <BiDiText text={dataDescription} block />
          </div>
        )}
      </section>

      {/* Live Editable MIPS Editor */}
      <section className="card card-pad">
        <div className="row between wrap" style={{ gap: 10, marginBottom: 12 }}>
          <div className="row wrap" style={{ gap: 8 }}>
            <Terminal size={18} style={{ color: 'var(--accent)' }} aria-hidden />
            <h3 style={{ fontSize: 17 }}>MIPS Assembly Editor</h3>
            {isDirty && (
              <span className="badge amber">
                Modified — click Assemble &amp; Reset
              </span>
            )}
          </div>

          <div className="row wrap" style={{ gap: 8 }}>
            <button type="button" className="btn btn-sm" onClick={onJumpToEncoder}>
              <Binary size={15} aria-hidden />
              Full-Program Encoder
            </button>
            <button type="button" className="btn btn-sm btn-primary" onClick={onAssembleNow}>
              <RefreshCw size={15} aria-hidden />
              Assemble &amp; Reset
            </button>
          </div>
        </div>

        <textarea
          className="code-textarea code-editor-area"
          dir="ltr"
          spellCheck={false}
          value={editorCode}
          onChange={(e) => onChangeEditorCode(e.target.value)}
          aria-label="MIPS Assembly Editor"
          rows={Math.min(14, Math.max(6, editorCode.split('\n').length + 1))}
        />

        {!assembled.ok && (
          <div className="callout trap" style={{ marginTop: 14 }}>
            <div className="callout-title">
              <AlertTriangle size={18} aria-hidden />
              <span>Assembly Errors</span>
            </div>
            <ul>
              {assembled.errors.map((err, idx) => (
                <li key={idx}>
                  <BiDiText text={err} block />
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* HERO FEATURE: ll / sc Contention & Context-Switch Simulator Panel */}
      {usesLlSc && (
        <section
          className="card card-pad"
          style={{
            borderWidth: 2,
            borderColor: simState.llReserved ? 'var(--emerald)' : 'var(--amber-border)',
            background: simState.llReserved ? 'var(--emerald-soft)' : 'var(--amber-soft)',
          }}
        >
          <div className="row between wrap" style={{ gap: 14, alignItems: 'flex-start' }}>
            <div className="stack-sm" style={{ flex: '1 1 380px', gap: 8 }}>
              <div className="row wrap" style={{ gap: 8 }}>
                <span className="badge violet">Nov 2026 Midterm · Q1(a) &amp; Q1(b)</span>
                {simState.llReserved && simState.llAddress !== null ? (
                  <span className="badge emerald">
                    <ShieldCheck size={14} aria-hidden />
                    Hardware Reservation Status: Active @ {toHex32(simState.llAddress)}
                  </span>
                ) : (
                  <span className="badge">
                    <ShieldAlert size={14} aria-hidden />
                    Hardware Reservation Status: Inactive
                  </span>
                )}
              </div>
              <h3 style={{ fontSize: 18 }}>
                Atomic Contention &amp; Context-Switch Lab (ll / sc)
              </h3>
              <p style={{ fontSize: 14.5, color: 'var(--ink-2)' }}>
                Step through <code className="code-inline">ll</code> until the reservation turns{' '}
                <strong>Active</strong>, click the contention button to simulate another core
                modifying memory or an OS context switch, then step{' '}
                <code className="code-inline">sc</code> to watch{' '}
                <span className="reg-token">$t0</span> become <code className="code-inline">0</code>{' '}
                and <code className="code-inline">beq</code> retry{' '}
                <code className="code-inline">again:</code> automatically!
              </p>
            </div>

            <div className="stack-sm" style={{ flex: '0 1 360px', gap: 10 }}>
              <button
                type="button"
                className="btn btn-rose"
                onClick={handleBreakReservation}
                disabled={!assembled.ok || simState.halted}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  fontWeight: 700,
                  borderWidth: 1.5,
                }}
              >
                <Zap size={17} aria-hidden />
                Simulate Core Contention / Context Switch (Invalidate Reservation)
              </button>

              <div className="grid-2" style={{ gap: 8 }}>
                <div className="stat-card" style={{ padding: '10px 14px' }}>
                  <span className="stat-lbl">Contention Events</span>
                  <span className="stat-val" style={{ fontSize: 22 }}>
                    {simState.contentionEvents}
                  </span>
                </div>
                <div className="stat-card" style={{ padding: '10px 14px' }}>
                  <span className="stat-lbl">Last sc Result</span>
                  <span
                    style={{
                      fontSize: 14.5,
                      fontWeight: 700,
                      color:
                        simState.lastScResult === 1
                          ? 'var(--emerald)'
                          : simState.lastScResult === 0
                            ? 'var(--rose)'
                            : 'var(--muted)',
                    }}
                  >
                    {simState.lastScResult === 1
                      ? '1 — Success'
                      : simState.lastScResult === 0
                        ? '0 — Failed, Must Retry'
                        : 'Not Executed'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {contentionFlash && (
            <div
              className="feedback-box partial"
              style={{ marginTop: 12, background: 'var(--surface)' }}
            >
              <strong style={{ color: 'var(--rose)', display: 'block', marginBottom: 4 }}>
                Hardware Alert (Link Register Cleared):
              </strong>
              <div style={{ fontSize: 14.5, color: 'var(--ink)' }}>
                <BiDiText text={contentionFlash} block />
              </div>
            </div>
          )}
        </section>
      )}

      {/* Playback Toolbar + Status Pills */}
      <section className="card card-pad-sm">
        <div className="row between wrap" style={{ gap: 12 }}>
          <div className="row wrap" style={{ gap: 8 }}>
            <button
              type="button"
              className="btn btn-sm btn-primary"
              onClick={handleStepForward}
              disabled={!assembled.ok || simState.halted || assembled.instructions.length === 0}
            >
              <StepForward size={16} aria-hidden />
              Step
            </button>
            <button
              type="button"
              className="btn btn-sm"
              onClick={handleStepBack}
              disabled={historyStack.length === 0}
            >
              <StepBack size={16} aria-hidden />
              Step Back
            </button>
            <button
              type="button"
              className={`btn btn-sm ${playing ? 'btn-emerald' : ''}`}
              onClick={() => setPlaying((p) => !p)}
              disabled={!assembled.ok || simState.halted || assembled.instructions.length === 0}
            >
              {playing ? <Pause size={16} aria-hidden /> : <Play size={16} aria-hidden />}
              {playing ? 'Pause' : 'Play'}
            </button>
            <button
              type="button"
              className="btn btn-sm"
              onClick={handleRunAll}
              disabled={!assembled.ok || simState.halted || assembled.instructions.length === 0}
            >
              <FastForward size={16} aria-hidden />
              Run All
            </button>
            <button type="button" className="btn btn-sm btn-ghost" onClick={handleReset}>
              <RotateCcw size={16} aria-hidden />
              Reset
            </button>
          </div>

          <div className="row wrap" style={{ gap: 8 }}>
            <span className="badge blue" style={{ fontFamily: 'var(--font-mono)' }}>
              PC = {toHex32(simState.pcAddress)}
            </span>
            <span className="badge" style={{ fontFamily: 'var(--font-mono)' }}>
              Steps: {simState.stepCount}
            </span>
            <span
              className={`badge ${
                simState.halted ? 'emerald' : playing ? 'blue' : 'amber'
              }`}
            >
              {simState.halted ? 'Halted' : playing ? 'Running...' : 'Paused'}
            </span>
          </div>
        </div>
      </section>

      {/* Synchronized Execution View: Instructions + Trace | Registers + Memory */}
      <div className="grid-2" style={{ alignItems: 'start' }}>
        {/* Left Column: Assembled Instructions + Live Trace */}
        <div className="stack">
          <div className="code-studio" dir="ltr">
            <div className="code-studio-header">
              <div className="code-studio-title">
                <span className="code-lang-pill">EXECUTION</span>
                <span>Instructions (PC / Assembly · {assembled.instructions.length})</span>
              </div>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 12.5,
                  color: 'var(--code-muted)',
                }}
              >
                Base: {toHex32(assembled.baseAddress)}
              </span>
            </div>

            <div className="code-body" style={{ padding: '10px 0' }}>
              {assembled.instructions.length === 0 ? (
                <div style={{ padding: '14px 18px', color: 'var(--code-muted)' }}>
                  No instructions assembled.
                </div>
              ) : (
                assembled.instructions.map((inst, idx) => {
                  const isActive = !simState.halted && idx === simState.pc
                  const boundLabels = labelsByAddress.get(inst.address) ?? []
                  return (
                    <div
                      key={`${inst.address}-${idx}`}
                      className={`code-line${isActive ? ' active' : ''}`}
                      style={{
                        gridTemplateColumns: '104px 22px minmax(0, 1fr)',
                        padding: '3px 14px',
                        alignItems: 'center',
                      }}
                    >
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: 12.5,
                          color: isActive ? '#38bdf8' : '#64748b',
                          fontWeight: isActive ? 700 : 500,
                        }}
                      >
                        {inst.hexAddress}
                      </span>
                      <span style={{ color: '#38bdf8', fontWeight: 700 }}>
                        {isActive ? '▶' : ''}
                      </span>
                      <span className="code-content" style={{ whiteSpace: 'pre-wrap' }}>
                        {boundLabels.map((lbl) => (
                          <span key={lbl} className="tok-lbl" style={{ marginRight: 8 }}>
                            {lbl}:
                          </span>
                        ))}
                        {highlightLine(inst.text, 'mips')}
                        {inst.isPseudoExpansion && (
                          <span
                            style={{
                              marginLeft: 8,
                              fontSize: 11.5,
                              color: '#94a3b8',
                              fontStyle: 'italic',
                            }}
                          >
                            [pseudo]
                          </span>
                        )}
                      </span>
                    </div>
                  )
                })
              )}

              {trailingLabels.length > 0 && (
                <div
                  className={`code-line${simState.halted ? ' active' : ''}`}
                  style={{
                    gridTemplateColumns: '104px 22px minmax(0, 1fr)',
                    padding: '3px 14px',
                    opacity: 0.85,
                  }}
                >
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, color: '#64748b' }}>
                    {toHex32(assembled.endAddress)}
                  </span>
                  <span style={{ color: '#34d399' }}>{simState.halted ? '■' : ''}</span>
                  <span className="code-content">
                    {trailingLabels.map((lbl) => (
                      <span key={lbl} className="tok-lbl" style={{ marginRight: 8 }}>
                        {lbl}:
                      </span>
                    ))}
                    <span className="tok-cmt"># End of program (Halt)</span>
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Live Step Delta / Explanation */}
          <div className="card card-pad-sm">
            <div className="row between wrap" style={{ gap: 8, marginBottom: 8 }}>
              <strong style={{ fontSize: 15.5, color: 'var(--ink)' }}>
                Last Executed Step
              </strong>
              {lastHistory && (
                <span className="badge blue" style={{ fontFamily: 'var(--font-mono)' }}>
                  Step #{lastHistory.step} · {toHex32(lastHistory.address)}
                </span>
              )}
            </div>

            {lastHistory ? (
              <div className="stack-sm" style={{ gap: 8 }}>
                <div
                  style={{
                    padding: '10px 14px',
                    borderRadius: 10,
                    background:
                      lastHistory.scResult === 0
                        ? 'var(--rose-soft)'
                        : lastHistory.scResult === 1
                          ? 'var(--emerald-soft)'
                          : 'var(--accent-soft)',
                    border: `1px solid ${
                      lastHistory.scResult === 0
                        ? 'var(--rose-border)'
                        : lastHistory.scResult === 1
                          ? 'var(--emerald-border)'
                          : 'var(--accent-border)'
                    }`,
                    fontSize: 15,
                    color: 'var(--ink)',
                  }}
                >
                  <BiDiText text={lastHistory.note} block />
                </div>

                {(lastHistory.changes.regs.length > 0 || lastHistory.changes.mem.length > 0) && (
                  <div className="row wrap" style={{ gap: 6 }}>
                    {lastHistory.changes.regs.map((rIdx) => (
                      <span key={rIdx} className="badge emerald" style={{ fontFamily: 'var(--font-mono)' }}>
                        {REG_NAMES[rIdx]} = {simState.regs[rIdx]} ({toHex32(simState.regs[rIdx])})
                      </span>
                    ))}
                    {lastHistory.changes.mem.map((addr) => (
                      <span key={addr} className="badge violet" style={{ fontFamily: 'var(--font-mono)' }}>
                        Mem[{toHex32(addr)}] = {simState.memory[addr]}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <p className="muted" style={{ fontSize: 14.5 }}>
                Click <strong>Step</strong> or <strong>Play</strong> to inspect each instruction&apos;s
                effect on registers, data memory, and the program counter (PC).
              </p>
            )}

            {simState.halted && (
              <div className="callout principle" style={{ marginTop: 12, padding: '12px 16px' }}>
                <div className="callout-title" style={{ marginBottom: 4 }}>
                  <CheckCircle2 size={16} aria-hidden />
                  <span>Program Halted Successfully in {simState.stepCount} Steps!</span>
                </div>
                <p style={{ fontSize: 14 }}>
                  Compare the final register and memory contents with the expected outcome, or click{' '}
                  <strong>Step Back</strong> to inspect earlier steps.
                </p>
              </div>
            )}
          </div>

          {/* Execution History Log */}
          <div className="card card-pad-sm">
            <div className="row between wrap" style={{ gap: 8, marginBottom: 8 }}>
              <div className="row" style={{ gap: 8 }}>
                <History size={16} style={{ color: 'var(--accent)' }} aria-hidden />
                <strong style={{ fontSize: 15 }}>
                  Execution Trace ({simState.history.length})
                </strong>
              </div>
              {simState.history.length > 6 && (
                <button
                  type="button"
                  className="btn btn-sm btn-ghost"
                  onClick={() => setShowFullLog((v) => !v)}
                >
                  {showFullLog ? 'Show Last 6' : `Show All (${simState.history.length})`}
                </button>
              )}
            </div>

            {simState.history.length === 0 ? (
              <p className="muted" style={{ fontSize: 14 }}>
                No instructions executed yet.
              </p>
            ) : (
              <div
                className="stack-sm"
                style={{ gap: 6, maxHeight: 260, overflowY: 'auto', paddingInlineEnd: 4 }}
              >
                {[...simState.history]
                  .reverse()
                  .slice(0, showFullLog ? simState.history.length : 6)
                  .map((entry) => (
                    <div
                      key={entry.step}
                      style={{
                        padding: '8px 11px',
                        borderRadius: 9,
                        background: 'var(--surface-2)',
                        border: '1px solid var(--border)',
                        fontSize: 13.5,
                      }}
                    >
                      <div className="row between wrap" style={{ gap: 6 }}>
                        <span
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontWeight: 600,
                            color: 'var(--accent)',
                          }}
                        >
                          #{entry.step} · {toHex32(entry.address)} · {entry.text}
                        </span>
                        {entry.scResult !== undefined && (
                          <span className={`badge ${entry.scResult === 1 ? 'emerald' : 'rose'}`}>
                            sc → {entry.scResult}
                          </span>
                        )}
                      </div>
                      <div style={{ marginTop: 4, color: 'var(--ink-2)' }}>
                        <BiDiText text={entry.note} block />
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Registers Grid + Data Memory Table */}
        <div className="stack">
          {/* Registers Grid */}
          <div className="card card-pad-sm">
            <div className="row between wrap" style={{ gap: 8, marginBottom: 12 }}>
              <div className="row" style={{ gap: 8 }}>
                <Cpu size={17} style={{ color: 'var(--accent)' }} aria-hidden />
                <strong style={{ fontSize: 16 }}>
                  Registers ({visibleRegIndices.length}/32)
                </strong>
              </div>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => setShowAllRegs((v) => !v)}
              >
                {showAllRegs ? 'Used Only' : 'All 32'}
              </button>
            </div>

            <div
              className="reg-grid"
              style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(156px, 1fr))' }}
            >
              {visibleRegIndices.map((idx) => {
                const name = REG_NAMES[idx]
                const val = simState.regs[idx] | 0
                const changed = simState.lastChanges.regs.includes(idx)
                return (
                  <div
                    key={idx}
                    className={`reg-cell${changed ? ' changed' : ''}`}
                    title={`${name} ($${idx}): ${REG_USAGE[name] ?? ''}`}
                    style={{
                      flexDirection: 'column',
                      alignItems: 'stretch',
                      gap: 3,
                      padding: '8px 10px',
                    }}
                  >
                    <div className="row between" style={{ gap: 6 }}>
                      <span
                        style={{
                          fontWeight: 700,
                          color: changed ? 'var(--emerald)' : 'var(--accent)',
                        }}
                      >
                        {name}
                      </span>
                      <span style={{ fontSize: 11.5, color: 'var(--muted)' }}>${idx}</span>
                    </div>
                    <div className="row between" style={{ gap: 6 }}>
                      <span style={{ fontWeight: 700, color: 'var(--ink)' }}>{val}</span>
                      <span style={{ fontSize: 11.5, color: 'var(--muted)' }}>{toHex32(val)}</span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Data Memory Words Table */}
          <div className="table-wrap">
            <div className="table-title row between wrap" style={{ gap: 8 }}>
              <div className="row" style={{ gap: 8 }}>
                <MemoryStick size={17} style={{ color: 'var(--accent)' }} aria-hidden />
                <span>Data Memory (Word-Aligned)</span>
              </div>
              <span className="badge">
                {memoryEntries.length} words
              </span>
            </div>

            {memoryEntries.length === 0 ? (
              <div style={{ padding: '16px 18px', fontSize: 14.5, color: 'var(--muted)' }}>
                This program operates on registers only with no initialized data memory words.
              </div>
            ) : (
              <div className="table-scroll">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Address (Hex)</th>
                      <th>Offset</th>
                      <th>Value (Dec)</th>
                      <th>Value (Hex)</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {memoryEntries.map(([addr, val]) => {
                      const isModified = simState.lastChanges.mem.includes(addr)
                      const isReserved = simState.llReserved && simState.llAddress === addr
                      const byteOffset = addr - minMemAddr
                      return (
                        <tr
                          key={addr}
                          style={{
                            background: isModified
                              ? 'var(--emerald-soft)'
                              : isReserved
                                ? 'var(--amber-soft)'
                                : undefined,
                          }}
                        >
                          <td
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontWeight: 700,
                              color: 'var(--accent)',
                            }}
                          >
                            {toHex32(addr)}
                          </td>
                          <td style={{ fontFamily: 'var(--font-mono)', fontSize: 13.5 }}>
                            +{byteOffset} (A[{Math.floor(byteOffset / 4)}])
                          </td>
                          <td
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontWeight: 700,
                              color: isModified ? 'var(--emerald)' : 'var(--ink)',
                            }}
                          >
                            {val | 0}
                          </td>
                          <td style={{ fontFamily: 'var(--font-mono)', fontSize: 13.5 }}>
                            {toHex32(val)}
                          </td>
                          <td>
                            <div className="row wrap" style={{ gap: 4 }}>
                              {isModified && <span className="badge emerald">Modified</span>}
                              {isReserved && <span className="badge amber">LL Reserved</span>}
                              {!isModified && !isReserved && (
                                <span className="muted" style={{ fontSize: 13 }}>
                                  —
                                </span>
                              )}
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}

            <div className="table-note">
              Each <code className="code-inline">int</code> occupies 4 bytes (Word = 32 bits), so
              the 3rd element <code className="code-inline">A[2]</code> sits at byte offset{' '}
              <code className="code-inline">+8</code> from the base address.
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ==================== TAB 2: SINGLE + FULL PROGRAM ENCODER ==================== */

function EncoderTab({
  editorCode,
  baseAddress,
  onSelectPresetCode,
  onSendHexToDecoder,
}: {
  editorCode: string
  baseAddress: number
  onSelectPresetCode: (id: string) => void
  onSendHexToDecoder: (hex: string) => void
}) {
  const [singleInput, setSingleInput] = useState('ll $t0, 8($9)')
  const [selectedField, setSelectedField] = useState(0)
  const [copiedSingle, setCopiedSingle] = useState(false)
  const [copiedTable, setCopiedTable] = useState(false)
  const [progBaseInput, setProgBaseInput] = useState(() => toHex32(baseAddress))

  useEffect(() => {
    setProgBaseInput(toHex32(baseAddress))
  }, [baseAddress])

  const singleResult = useMemo(() => encodeInstruction(singleInput), [singleInput])
  const progBaseAddr = useMemo(
    () => parseHexOrInt(progBaseInput, 0x00400000) >>> 0,
    [progBaseInput],
  )

  const assembledForLabels = useMemo(
    () => assemble(editorCode, progBaseAddr),
    [editorCode, progBaseAddr],
  )
  const encodedRows = useMemo(
    () => encodeProgram(editorCode, progBaseAddr),
    [editorCode, progBaseAddr],
  )

  async function handleCopySingle(text: string) {
    if (await copyText(text)) {
      setCopiedSingle(true)
      window.setTimeout(() => setCopiedSingle(false), 1600)
    }
  }

  async function handleCopyAllTable() {
    const lines = encodedRows
      .filter((r) => !r.error && r.hex)
      .map((r) => `${r.hexAddress}  ${r.hex}  # ${r.source}`)
      .join('\n')
    if (lines && (await copyText(lines))) {
      setCopiedTable(true)
      window.setTimeout(() => setCopiedTable(false), 1800)
    }
  }

  return (
    <div className="stack">
      {/* Section 1: Single Instruction Live Encoder */}
      <section className="card card-pad stack-sm">
        <div className="row between wrap" style={{ gap: 10 }}>
          <div>
            <h3 style={{ fontSize: 18 }}>1. Single-Instruction Live Encoder</h3>
            <p className="muted" style={{ fontSize: 14.5, marginTop: 2 }}>
              Type any MIPS instruction (or pick an exam preset) to see its color-coded 32-bit field
              split, Binary, and Hex word live.
            </p>
          </div>
          {singleResult.ok && singleResult.format && (
            <span
              className={`badge ${
                singleResult.format === 'R'
                  ? 'emerald'
                  : singleResult.format === 'I'
                    ? 'amber'
                    : 'violet'
              }`}
            >
              {singleResult.format}-Format (32-bit)
            </span>
          )}
        </div>

        <input
          className="input-field"
          dir="ltr"
          style={{ fontFamily: 'var(--font-mono)', fontSize: 16, fontWeight: 600 }}
          value={singleInput}
          onChange={(e) => {
            setSingleInput(e.target.value)
            setSelectedField(0)
          }}
          placeholder="e.g., ll $t0, 8($9)"
          spellCheck={false}
          aria-label="MIPS instruction to encode"
        />

        <div className="row wrap" style={{ gap: 7 }}>
          {ENCODER_PRESETS.map((preset) => (
            <button
              key={preset.code}
              type="button"
              className={`btn btn-sm ${singleInput.trim() === preset.code ? 'btn-primary' : ''}`}
              onClick={() => {
                setSingleInput(preset.code)
                setSelectedField(0)
              }}
            >
              <span style={{ fontFamily: 'var(--font-mono)' }}>
                {preset.code}
              </span>
              <span style={{ fontSize: 12, opacity: 0.85 }}>({preset.tag})</span>
            </button>
          ))}
        </div>

        {singleResult.ok && singleResult.fields && singleResult.binary && singleResult.hex ? (
          <div className="stack-sm" style={{ marginTop: 8 }}>
            {/* Continuous 32-bit Hex & Binary Hero Cards */}
            <div className="grid-2" style={{ gap: 12 }}>
              <div className="stat-card">
                <div className="row between">
                  <span className="stat-lbl">8-Digit Hex Word</span>
                  <div className="row" style={{ gap: 6 }}>
                    <button
                      type="button"
                      className="btn btn-sm btn-ghost"
                      onClick={() => onSendHexToDecoder(singleResult.hex!)}
                    >
                      Open in Decoder
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-ghost"
                      onClick={() => handleCopySingle(singleResult.hex!)}
                    >
                      {copiedSingle ? <Check size={14} aria-hidden /> : <Copy size={14} aria-hidden />}
                      {copiedSingle ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </div>
                <span className="stat-val" style={{ color: 'var(--accent)' }}>
                  {singleResult.hex}
                </span>
                <span className="stat-sub" style={{ fontFamily: 'var(--font-mono)' }}>
                  Unsigned: {singleResult.decimal?.toLocaleString('en-US')}
                </span>
              </div>

              <div className="stat-card">
                <span className="stat-lbl">32-bit Binary Word</span>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 15,
                    fontWeight: 700,
                    color: 'var(--ink)',
                    wordBreak: 'break-all',
                    lineHeight: 1.5,
                  }}
                >
                  {singleResult.groupedBinary}
                </div>
                <span
                  className="stat-sub"
                  style={{ fontFamily: 'var(--font-mono)', wordBreak: 'break-all' }}
                >
                  Continuous: {singleResult.binary}
                </span>
              </div>
            </div>

            <BitFieldStrip
              fields={singleResult.fields}
              selectedIndex={selectedField}
              onSelect={setSelectedField}
            />

            {singleResult.notes && singleResult.notes.length > 0 && (
              <div className="callout rule">
                <div className="callout-title">
                  <Info size={17} aria-hidden />
                  <span>Encoding Notes</span>
                </div>
                <ul>
                  {singleResult.notes.map((n, i) => (
                    <li key={i}>
                      <BiDiText text={n} block />
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ) : (
          <div className="callout trap" style={{ marginTop: 8 }}>
            <div className="callout-title">
              <AlertTriangle size={17} aria-hidden />
              <span>Encoding Failed</span>
            </div>
            <div>
              <BiDiText text={singleResult.error ?? 'Check your instruction syntax.'} block />
            </div>
          </div>
        )}
      </section>

      {/* Section 2: Full Multi-Line Program Encoder (encodeProgram) */}
      <section className="card card-pad stack-sm">
        <div className="row between wrap" style={{ gap: 12 }}>
          <div>
            <h3 style={{ fontSize: 18 }}>
              2. Machine Code Table (Full Program)
            </h3>
            <p className="muted" style={{ fontSize: 14.5, marginTop: 2 }}>
              Encodes the active simulator program, resolves all labels (such as{' '}
              <code className="code-inline">again:</code> and{' '}
              <code className="code-inline">Loop:</code>) automatically, and computes every
              PC-relative branch and jump field.
            </p>
          </div>

          <div className="row wrap" style={{ gap: 8 }}>
            <label className="row" style={{ gap: 6, fontSize: 14 }}>
              <span className="muted">Base PC:</span>
              <input
                className="input-field"
                dir="ltr"
                style={{
                  width: 132,
                  padding: '6px 10px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 13.5,
                }}
                value={progBaseInput}
                onChange={(e) => setProgBaseInput(e.target.value)}
                aria-label="Program base PC address"
              />
            </label>
            <button type="button" className="btn btn-sm btn-primary" onClick={handleCopyAllTable}>
              {copiedTable ? <Check size={15} aria-hidden /> : <Copy size={15} aria-hidden />}
              {copiedTable ? 'Copied Table' : 'Copy All Hex'}
            </button>
          </div>
        </div>

        {/* Quick Preset Switcher right inside Encoder */}
        <div className="row wrap" style={{ gap: 6 }}>
          <span className="muted" style={{ fontSize: 13.5 }}>
            Switch Program:
          </span>
          {SIM_PROGRAMS.map((prog) => (
            <button
              key={prog.id}
              type="button"
              className="btn btn-sm"
              onClick={() => onSelectPresetCode(prog.id)}
            >
              {prog.badge}
            </button>
          ))}
        </div>

        {/* Resolved Labels Strip */}
        {Object.keys(assembledForLabels.labels).length > 0 && (
          <div className="row wrap" style={{ gap: 8 }}>
            <span className="muted" style={{ fontSize: 13.5 }}>
              Symbol Table:
            </span>
            {Object.entries(assembledForLabels.labels).map(([lbl, addr]) => (
              <span key={lbl} className="badge violet" style={{ fontFamily: 'var(--font-mono)' }}>
                {lbl} = {toHex32(addr)}
              </span>
            ))}
          </div>
        )}

        <div className="table-wrap">
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Address</th>
                  <th>Instruction</th>
                  <th>Format</th>
                  <th>Decimal Fields</th>
                  <th>32-bit Binary</th>
                  <th>Hex</th>
                  <th>Decode</th>
                </tr>
              </thead>
              <tbody>
                {encodedRows.map((row) => (
                  <tr key={`${row.index}-${row.hexAddress}`}>
                    <td
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontWeight: 600,
                        color: 'var(--accent)',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {row.hexAddress}
                    </td>
                    <td
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontWeight: 600,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {row.source}
                    </td>
                    <td>
                      {row.format ? (
                        <span
                          className={`badge ${
                            row.format === 'R'
                              ? 'emerald'
                              : row.format === 'I'
                                ? 'amber'
                                : 'violet'
                          }`}
                        >
                          {row.format}
                        </span>
                      ) : (
                        <span className="badge rose">Error</span>
                      )}
                    </td>
                    <td
                      style={{ fontFamily: 'var(--font-mono)', fontSize: 13, whiteSpace: 'nowrap' }}
                    >
                      {row.error ? (
                        <span style={{ color: 'var(--rose)' }}>{row.error}</span>
                      ) : (
                        row.fields?.map((f) => `${f.name}=${f.value}`).join(' | ')
                      )}
                    </td>
                    <td
                      style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, whiteSpace: 'nowrap' }}
                    >
                      {row.binary ? groupBits(row.binary) : '—'}
                    </td>
                    <td
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontWeight: 700,
                        color: 'var(--emerald)',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {row.hex ?? '—'}
                    </td>
                    <td>
                      {row.hex && (
                        <button
                          type="button"
                          className="btn btn-sm btn-ghost"
                          onClick={() => onSendHexToDecoder(row.hex!)}
                        >
                          Decode
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  )
}

/* ==================== TAB 3: 32-BIT MACHINE CODE DECODER ==================== */

function DecoderTab({
  decodeInput,
  onChangeDecodeInput,
}: {
  decodeInput: string
  onChangeDecodeInput: (val: string) => void
}) {
  const [selectedField, setSelectedField] = useState(0)
  const decoded = useMemo(() => decodeMachineWord(decodeInput), [decodeInput])

  return (
    <div className="stack">
      <section className="card card-pad stack-sm">
        <div className="row between wrap" style={{ gap: 10 }}>
          <div>
            <h3 style={{ fontSize: 18 }}>32-bit Decoder (Hex or Binary)</h3>
            <p className="muted" style={{ fontSize: 14.5, marginTop: 2 }}>
              Enter a 32-bit machine word in Hex (e.g.,{' '}
              <code className="code-inline">0xC1280008</code>) or Binary (32 bits with or without
              spaces) to extract the MIPS instruction and inspect every field.
            </p>
          </div>
          {decoded.ok && decoded.format && (
            <span
              className={`badge ${
                decoded.format === 'R'
                  ? 'emerald'
                  : decoded.format === 'I'
                    ? 'amber'
                    : 'violet'
              }`}
            >
              {decoded.format}-Format
            </span>
          )}
        </div>

        <input
          className="input-field"
          dir="ltr"
          style={{ fontFamily: 'var(--font-mono)', fontSize: 16, fontWeight: 600 }}
          value={decodeInput}
          onChange={(e) => {
            onChangeDecodeInput(e.target.value)
            setSelectedField(0)
          }}
          placeholder="e.g., 0xC1280008 or 110000 01001 01000 0000000000001000"
          spellCheck={false}
          aria-label="32-bit machine word to decode"
        />

        <div className="row wrap" style={{ gap: 7 }}>
          {DECODER_PRESETS.map((preset) => (
            <button
              key={preset.word}
              type="button"
              className={`btn btn-sm ${
                decodeInput.trim().toUpperCase() === preset.word.toUpperCase() ? 'btn-primary' : ''
              }`}
              onClick={() => {
                onChangeDecodeInput(preset.word)
                setSelectedField(0)
              }}
            >
              <span style={{ fontFamily: 'var(--font-mono)' }}>
                {preset.word}
              </span>
              <span style={{ fontSize: 12, opacity: 0.85 }}>({preset.label})</span>
            </button>
          ))}
        </div>

        {decoded.ok && decoded.assembly && decoded.fields ? (
          <div className="stack" style={{ marginTop: 10 }}>
            <CodeBlock
              code={decoded.assembly}
              language="mips"
              title={`Decoded MIPS Assembly · ${decoded.format}-Format · ${decoded.hex}`}
              compact
            />

            <div className="grid-2" style={{ gap: 12 }}>
              <div className="stat-card">
                <span className="stat-lbl">Hex Word</span>
                <span className="stat-val" style={{ color: 'var(--accent)' }}>
                  {decoded.hex}
                </span>
                <span className="stat-sub">Mnemonic: {decoded.mnemonic}</span>
              </div>
              <div className="stat-card">
                <span className="stat-lbl">Grouped 32-bit Binary</span>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 15,
                    fontWeight: 700,
                    color: 'var(--ink)',
                  }}
                >
                  {decoded.groupedBinary}
                </span>
                <span className="stat-sub" style={{ fontFamily: 'var(--font-mono)' }}>
                  op = {(parseHexOrInt(decoded.hex ?? '0', 0) >>> 26) & 0x3f}
                </span>
              </div>
            </div>

            {decoded.note && (
              <div className="callout rule" style={{ padding: '12px 16px' }}>
                <BiDiText text={decoded.note} block />
              </div>
            )}

            <BitFieldStrip
              fields={decoded.fields}
              selectedIndex={selectedField}
              onSelect={setSelectedField}
            />
          </div>
        ) : (
          <div className="callout trap" style={{ marginTop: 10 }}>
            <div className="callout-title">
              <AlertTriangle size={17} aria-hidden />
              <span>Decoding Failed</span>
            </div>
            <div>
              <BiDiText text={decoded.error ?? 'Enter 8 Hex digits or 32 binary bits.'} block />
            </div>
            {decoded.groupedBinary && (
              <p
                style={{
                  marginTop: 8,
                  fontFamily: 'var(--font-mono)',
                  fontSize: 13.5,
                  color: 'var(--ink-2)',
                }}
              >
                Parsed bits ({decoded.hex}): {decoded.groupedBinary}
              </p>
            )}
          </div>
        )}
      </section>
    </div>
  )
}

/* ==================== TAB 4: 3-IN-1 ADDRESSING CALCULATOR ==================== */

function AddressingTab() {
  // 1. Array Element Calculator
  const [arrBaseStr, setArrBaseStr] = useState('0x10010000')
  const [arrOneBased, setArrOneBased] = useState(false)
  const [arrInputNum, setArrInputNum] = useState(2)

  const arrBase = parseHexOrInt(arrBaseStr, 0x10010000) >>> 0
  const zeroBasedIndex = arrOneBased ? Math.max(0, arrInputNum - 1) : Math.max(0, arrInputNum)
  const byteOffset = zeroBasedIndex * 4
  const elemAddress = (arrBase + byteOffset) >>> 0

  // 2. PC-Relative Branch Offset Calculator
  const [branchPcStr, setBranchPcStr] = useState('0x0040000C')
  const [branchTargetStr, setBranchTargetStr] = useState('0x00400000')

  const branchPc = parseHexOrInt(branchPcStr, 0x0040000c) >>> 0
  const branchTarget = parseHexOrInt(branchTargetStr, 0x00400000) >>> 0
  const branchPcPlus4 = (branchPc + 4) >>> 0
  const branchByteDiff = branchTarget - branchPcPlus4
  const branchAligned = branchByteDiff % 4 === 0
  const branchWordOffset = branchAligned ? branchByteDiff / 4 : Math.trunc(branchByteDiff / 4)
  const branchInRange = branchWordOffset >= -32768 && branchWordOffset <= 32767
  const branchImm16 = branchWordOffset & 0xffff
  const branchBin16 = toBin(branchImm16, 16)
  const branchHex16 = '0x' + branchImm16.toString(16).toUpperCase().padStart(4, '0')

  // 3. Pseudodirect Jump Field Calculator
  const [jumpPcStr, setJumpPcStr] = useState('0x00400020')
  const [jumpTargetStr, setJumpTargetStr] = useState('0x00400034')
  const [jumpOp, setJumpOp] = useState<'j' | 'jal'>('j')

  const jumpPc = parseHexOrInt(jumpPcStr, 0x00400020) >>> 0
  const jumpTarget = parseHexOrInt(jumpTargetStr, 0x00400034) >>> 0
  const jumpPcPlus4 = (jumpPc + 4) >>> 0
  const jumpAligned = (jumpTarget & 3) === 0
  const pcTop4 = (jumpPcPlus4 & 0xf0000000) >>> 0
  const targetTop4 = (jumpTarget & 0xf0000000) >>> 0
  const sameRegion = pcTop4 === targetTop4
  const field26 = (jumpTarget >>> 2) & 0x3ffffff
  const jumpOpNum = jumpOp === 'j' ? 2 : 3
  const jumpFullWord = (((jumpOpNum << 26) | field26) >>> 0)
  const jumpReconstructed = (pcTop4 | ((field26 << 2) >>> 0)) >>> 0

  return (
    <div className="stack">
      {/* Calculator 1: Array Element Address */}
      <section className="card card-pad stack-sm">
        <div className="row between wrap" style={{ gap: 10 }}>
          <div>
            <h3 style={{ fontSize: 18 }}>
              1. Array Address Calculator
            </h3>
            <p className="muted" style={{ fontSize: 14.5, marginTop: 2 }}>
              Calculate the byte offset and effective address of any element in{' '}
              <code className="code-inline">int A[]</code> (4 bytes per word).
            </p>
          </div>
          <div className="tab-bar" role="group" aria-label="Array indexing mode">
            <button
              type="button"
              className={`tab-btn ${!arrOneBased ? 'active' : ''}`}
              style={{ padding: '6px 12px', fontSize: 13.5 }}
              onClick={() => {
                if (arrOneBased) {
                  setArrInputNum((n) => Math.max(0, n - 1))
                  setArrOneBased(false)
                }
              }}
            >
              0-based Index (A[i])
            </button>
            <button
              type="button"
              className={`tab-btn ${arrOneBased ? 'active' : ''}`}
              style={{ padding: '6px 12px', fontSize: 13.5 }}
              onClick={() => {
                if (!arrOneBased) {
                  setArrInputNum((n) => n + 1)
                  setArrOneBased(true)
                }
              }}
            >
              1-based Ordinal (&quot;Nth Element&quot;)
            </button>
          </div>
        </div>

        <div className="grid-2" style={{ gap: 14 }}>
          <label className="stack-sm" style={{ gap: 6 }}>
            <span style={{ fontSize: 14.5, fontWeight: 600 }}>Base Address (&amp;A[0])</span>
            <input
              className="input-field"
              dir="ltr"
              style={{ fontFamily: 'var(--font-mono)' }}
              value={arrBaseStr}
              onChange={(e) => setArrBaseStr(e.target.value)}
            />
          </label>

          <label className="stack-sm" style={{ gap: 6 }}>
            <span style={{ fontSize: 14.5, fontWeight: 600 }}>
              {arrOneBased
                ? `Ordinal Element N = ${arrInputNum} (0-based index i = ${zeroBasedIndex})`
                : `0-based Index i = ${arrInputNum} (Element #${arrInputNum + 1})`}
            </span>
            <div className="row" style={{ gap: 10 }}>
              <input
                type="range"
                min={arrOneBased ? 1 : 0}
                max={arrOneBased ? 32 : 31}
                value={arrInputNum}
                onChange={(e) => setArrInputNum(Number(e.target.value))}
                style={{ flex: 1 }}
              />
              <input
                type="number"
                className="input-field"
                dir="ltr"
                style={{ width: 88, fontFamily: 'var(--font-mono)', textAlign: 'center' }}
                min={arrOneBased ? 1 : 0}
                max={4096}
                value={arrInputNum}
                onChange={(e) => setArrInputNum(Math.max(arrOneBased ? 1 : 0, Number(e.target.value) || 0))}
              />
            </div>
          </label>
        </div>

        <div className="formula-math-area" style={{ borderRadius: 12, border: '1px solid var(--border)' }}>
          <TeX display>
            {`\\&A[${zeroBasedIndex}] = \\text{Base} + 4 \\times ${zeroBasedIndex} = \\texttt{${toHex32(arrBase)}} + ${byteOffset} = \\texttt{${toHex32(elemAddress)}}`}
          </TeX>
        </div>

        <div className="grid-4">
          <div className="stat-card">
            <span className="stat-lbl">0-based Index</span>
            <span className="stat-val">A[{zeroBasedIndex}]</span>
            <span className="stat-sub">Element #{zeroBasedIndex + 1}</span>
          </div>
          <div className="stat-card">
            <span className="stat-lbl">Byte Offset (4 × i)</span>
            <span className="stat-val" style={{ color: 'var(--amber)' }}>
              {byteOffset} B
            </span>
            <span className="stat-sub" style={{ fontFamily: 'var(--font-mono)' }}>
              0x{byteOffset.toString(16).toUpperCase()}
            </span>
          </div>
          <div className="stat-card">
            <span className="stat-lbl">Effective Address &amp;A[{zeroBasedIndex}]</span>
            <span className="stat-val" style={{ color: 'var(--accent)', fontSize: 20 }}>
              {toHex32(elemAddress)}
            </span>
            <span className="stat-sub" style={{ fontFamily: 'var(--font-mono)' }}>
              dec: {elemAddress.toLocaleString('en-US')}
            </span>
          </div>
          <div className="stat-card">
            <span className="stat-lbl">Load Instruction</span>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 16,
                fontWeight: 700,
                color: 'var(--emerald)',
              }}
            >
              lw $t0, {byteOffset}($9)
            </span>
            <span className="stat-sub" style={{ fontFamily: 'var(--font-mono)' }}>
              ll $t0, {byteOffset}($9)
            </span>
          </div>
        </div>

        <div className="callout tip" style={{ padding: '12px 16px' }}>
          <div className="callout-title" style={{ marginBottom: 4 }}>
            <AlertTriangle size={16} aria-hidden />
            <span>Nov 2026 Midterm Trap: &quot;3rd Element&quot; = A[2] → Offset 8 Bytes!</span>
          </div>
          <p style={{ fontSize: 14.5 }}>
            The 1st element is <code className="code-inline">A[0]</code> (offset 0), the 2nd is{' '}
            <code className="code-inline">A[1]</code> (offset 4), and the 3rd is{' '}
            <code className="code-inline">A[2]</code> (offset <strong>8 bytes</strong>, not 12!).
          </p>
        </div>
      </section>

      {/* Calculator 2: PC-Relative Branch Offset */}
      <section className="card card-pad stack-sm">
        <div className="row between wrap" style={{ gap: 10 }}>
          <div>
            <h3 style={{ fontSize: 18 }}>
              2. PC-Relative Branch Calculator
            </h3>
            <p className="muted" style={{ fontSize: 14.5, marginTop: 2 }}>
              Computes the 16-bit signed word offset for{' '}
              <code className="code-inline">beq</code> and{' '}
              <code className="code-inline">bne</code> in Two&apos;s Complement.
            </p>
          </div>
          <div className="row wrap" style={{ gap: 6 }}>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => {
                setBranchPcStr('0x0040000C')
                setBranchTargetStr('0x00400000')
              }}
            >
              Midterm 2026 (−4)
            </button>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => {
                setBranchPcStr('0x00400010')
                setBranchTargetStr('0x0040002C')
              }}
            >
              Forward Branch (+6)
            </button>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => {
                setBranchPcStr('0x00400000')
                setBranchTargetStr('0x00480000')
              }}
            >
              Out of Range!
            </button>
          </div>
        </div>

        <div className="grid-2" style={{ gap: 14 }}>
          <label className="stack-sm" style={{ gap: 6 }}>
            <span style={{ fontSize: 14.5, fontWeight: 600 }}>Branch Instruction Address (PC)</span>
            <input
              className="input-field"
              dir="ltr"
              style={{ fontFamily: 'var(--font-mono)' }}
              value={branchPcStr}
              onChange={(e) => setBranchPcStr(e.target.value)}
            />
          </label>
          <label className="stack-sm" style={{ gap: 6 }}>
            <span style={{ fontSize: 14.5, fontWeight: 600 }}>Target Address (Target PC)</span>
            <input
              className="input-field"
              dir="ltr"
              style={{ fontFamily: 'var(--font-mono)' }}
              value={branchTargetStr}
              onChange={(e) => setBranchTargetStr(e.target.value)}
            />
          </label>
        </div>

        <div className="formula-math-area" style={{ borderRadius: 12, border: '1px solid var(--border)' }}>
          <TeX display>
            {`\\text{offset} = \\frac{\\text{Target} - (\\text{PC} + 4)}{4} = \\frac{\\texttt{${toHex32(branchTarget)}} - \\texttt{${toHex32(branchPcPlus4)}}}{4} = \\frac{${branchByteDiff}}{4} = ${branchAligned ? branchWordOffset : (branchByteDiff / 4).toFixed(2)}`}
          </TeX>
        </div>

        <div className="row wrap" style={{ gap: 8 }}>
          {branchAligned ? (
            <span className="badge emerald">Word-Aligned: byte delta divisible by 4 ✓</span>
          ) : (
            <span className="badge rose">Alignment Error: addresses must be multiples of 4!</span>
          )}
          {branchInRange ? (
            <span className="badge emerald">Within 16-bit Signed Range (−32,768 .. +32,767 words) ✓</span>
          ) : (
            <span className="badge rose">
              Out of Branch Range (±32,768 words)! Invert condition and use a j instruction.
            </span>
          )}
        </div>

        <div className="grid-4">
          <div className="stat-card">
            <span className="stat-lbl">PC + 4 (Reference)</span>
            <span className="stat-val" style={{ fontSize: 19 }}>
              {toHex32(branchPcPlus4)}
            </span>
            <span className="stat-sub">Next sequential instruction</span>
          </div>
          <div className="stat-card">
            <span className="stat-lbl">Signed Word Offset</span>
            <span
              className="stat-val"
              style={{ color: branchInRange ? 'var(--accent)' : 'var(--rose)' }}
            >
              {branchWordOffset}
            </span>
            <span className="stat-sub">
              {branchWordOffset < 0
                ? 'Backward Branch (Loop)'
                : branchWordOffset > 0
                  ? 'Forward Branch'
                  : 'Immediate Next Instruction'}
            </span>
          </div>
          <div className="stat-card">
            <span className="stat-lbl">16-bit Hex (Two&apos;s Comp)</span>
            <span className="stat-val" style={{ color: 'var(--emerald)' }}>
              {branchInRange ? branchHex16 : 'Overflow'}
            </span>
            <span className="stat-sub" style={{ fontFamily: 'var(--font-mono)' }}>
              unsigned: {branchImm16}
            </span>
          </div>
          <div className="stat-card">
            <span className="stat-lbl">16-bit Binary</span>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 14.5,
                fontWeight: 700,
                color: 'var(--ink)',
                lineHeight: 1.5,
              }}
            >
              {branchInRange ? groupBits(branchBin16) : '—'}
            </span>
            <span className="stat-sub">Stored in low 16 bits</span>
          </div>
        </div>
      </section>

      {/* Calculator 3: Pseudodirect Jump Field */}
      <section className="card card-pad stack-sm">
        <div className="row between wrap" style={{ gap: 10 }}>
          <div>
            <h3 style={{ fontSize: 18 }}>
              3. Pseudodirect Jump Calculator
            </h3>
            <p className="muted" style={{ fontSize: 14.5, marginTop: 2 }}>
              Computes the 26-bit word address field and final 32-bit machine word for{' '}
              <code className="code-inline">j</code> or{' '}
              <code className="code-inline">jal</code> while checking the 256 MB region boundary.
            </p>
          </div>
          <div className="row wrap" style={{ gap: 6 }}>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => {
                setJumpPcStr('0x00400020')
                setJumpTargetStr('0x00400034')
                setJumpOp('j')
              }}
            >
              Example 0x0810000D
            </button>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => {
                setJumpPcStr('0x0FFFFFFC')
                setJumpTargetStr('0x10000008')
                setJumpOp('j')
              }}
            >
              256 MB Boundary Trap!
            </button>
          </div>
        </div>

        <div className="grid-3" style={{ gap: 12 }}>
          <label className="stack-sm" style={{ gap: 6 }}>
            <span style={{ fontSize: 14.5, fontWeight: 600 }}>Current PC</span>
            <input
              className="input-field"
              dir="ltr"
              style={{ fontFamily: 'var(--font-mono)' }}
              value={jumpPcStr}
              onChange={(e) => setJumpPcStr(e.target.value)}
            />
          </label>
          <label className="stack-sm" style={{ gap: 6 }}>
            <span style={{ fontSize: 14.5, fontWeight: 600 }}>Target Byte Address</span>
            <input
              className="input-field"
              dir="ltr"
              style={{ fontFamily: 'var(--font-mono)' }}
              value={jumpTargetStr}
              onChange={(e) => setJumpTargetStr(e.target.value)}
            />
          </label>
          <label className="stack-sm" style={{ gap: 6 }}>
            <span style={{ fontSize: 14.5, fontWeight: 600 }}>Instruction</span>
            <select
              className="select-field"
              value={jumpOp}
              onChange={(e) => setJumpOp(e.target.value as 'j' | 'jal')}
            >
              <option value="j">j (opcode = 2 · 000010)</option>
              <option value="jal">jal (opcode = 3 · 000011)</option>
            </select>
          </label>
        </div>

        <div className="formula-math-area" style={{ borderRadius: 12, border: '1px solid var(--border)' }}>
          <TeX display>
            {`\\text{Target}_{32} = (\\text{PC}+4)_{[31:28]} \\;\\|\\; \\text{addr}_{26} \\;\\|\\; 00_2 \\implies \\text{addr}_{26} = \\frac{\\texttt{${toHex32(jumpTarget)}}}{4} = \\texttt{0x${field26.toString(16).toUpperCase().padStart(7, '0')}}`}
          </TeX>
        </div>

        <div className="row wrap" style={{ gap: 8 }}>
          {jumpAligned ? (
            <span className="badge emerald">Target is 4-byte aligned (lowest 2 bits 00) ✓</span>
          ) : (
            <span className="badge rose">Target is not 4-byte aligned — lowest 2 bits are truncated!</span>
          )}
          {sameRegion ? (
            <span className="badge emerald">
              Top-4-Bits Match: {toHex32(pcTop4).slice(0, 3)}xxxxxxx ✓ (Same 256 MB Region)
            </span>
          ) : (
            <span className="badge rose">
              Crosses 256 MB boundary! Top 4 bits of (PC+4) are {toHex32(pcTop4)} while target is in{' '}
              {toHex32(targetTop4)} — {jumpOp} jumps wrongly to {toHex32(jumpReconstructed)}! Use jr $reg instead.
            </span>
          )}
        </div>

        <div className="grid-4">
          <div className="stat-card">
            <span className="stat-lbl">Top 4 Bits of (PC+4)</span>
            <span className="stat-val" style={{ fontSize: 19 }}>
              {toBin((jumpPcPlus4 >>> 28) & 0xf, 4)}
            </span>
            <span className="stat-sub" style={{ fontFamily: 'var(--font-mono)' }}>
              {toHex32(pcTop4)}
            </span>
          </div>
          <div className="stat-card">
            <span className="stat-lbl">26-bit Address Field (Hex)</span>
            <span className="stat-val" style={{ fontSize: 19, color: 'var(--accent)' }}>
              0x{field26.toString(16).toUpperCase().padStart(7, '0')}
            </span>
            <span className="stat-sub" style={{ fontFamily: 'var(--font-mono)' }}>
              dec: {field26.toLocaleString('en-US')}
            </span>
          </div>
          <div className="stat-card">
            <span className="stat-lbl">Final {jumpOp} Word (32-bit Hex)</span>
            <span className="stat-val" style={{ fontSize: 20, color: 'var(--emerald)' }}>
              {toHex32(jumpFullWord)}
            </span>
            <span className="stat-sub">
              op = {jumpOpNum} ({toBin(jumpOpNum, 6)})
            </span>
          </div>
          <div className="stat-card">
            <span className="stat-lbl">Reconstructed Target</span>
            <span
              className="stat-val"
              style={{
                fontSize: 19,
                color: sameRegion && jumpAligned ? 'var(--emerald)' : 'var(--rose)',
              }}
            >
              {toHex32(jumpReconstructed)}
            </span>
            <span className="stat-sub">{sameRegion ? 'Matches Target ✓' : 'Target Mismatch!'}</span>
          </div>
        </div>

        <div
          className="card-pad-sm"
          style={{
            background: 'var(--surface-2)',
            border: '1px solid var(--border)',
            borderRadius: 11,
            fontFamily: 'var(--font-mono)',
            fontSize: 13.5,
          }}
        >
          <span style={{ color: 'var(--accent)', fontWeight: 700 }}>{toBin(jumpOpNum, 6)}</span>{' '}
          <span style={{ color: 'var(--emerald)', fontWeight: 700 }}>{groupBits(toBin(field26, 26))}</span>{' '}
          <span className="muted">→ {toHex32(jumpFullWord)}</span>
        </div>
      </section>
    </div>
  )
}

/* ==================== MAIN MIPS LAB CONTAINER ==================== */

export function MipsLab({ initialCode }: { initialCode?: string }) {
  const defaultPreset = SIM_PROGRAMS[0]

  const [tab, setTab] = useState<MipsTab>('simulator')
  const [selectedPresetId, setSelectedPresetId] = useState<string | null>(
    initialCode ? null : defaultPreset.id,
  )
  const [editorCode, setEditorCode] = useState<string>(initialCode ?? defaultPreset.code)
  const [assembledSource, setAssembledSource] = useState<string>(initialCode ?? defaultPreset.code)
  const [baseAddress, setBaseAddress] = useState<number>(
    initialCode ? DEFAULT_CUSTOM_BASE : defaultPreset.baseAddress,
  )
  const [initialRegisters, setInitialRegisters] = useState<Record<string, number>>(
    initialCode ? DEFAULT_CUSTOM_REGS : defaultPreset.initialRegisters,
  )
  const [initialMemory, setInitialMemory] = useState<Record<number, number>>(
    initialCode ? DEFAULT_CUSTOM_MEM : defaultPreset.memory,
  )
  const [supportsContention, setSupportsContention] = useState<boolean>(
    initialCode ? /\b(ll|sc)\b/i.test(initialCode) : Boolean(defaultPreset.supportsContention),
  )
  const [dataDescription, setDataDescription] = useState<string>(
    initialCode
      ? 'Loaded from lesson with default state: $9/$a0/$s2/$s3 = 0x10010000, $12 = 7, Memory = [10, 20, 30, 40, 50].'
      : defaultPreset.dataDescription,
  )
  const [injectedBanner, setInjectedBanner] = useState<boolean>(Boolean(initialCode))
  const [decodeInput, setDecodeInput] = useState<string>('0xC1280008')

  // React to new initialCode injected from another page ("Try in MIPS Lab")
  useEffect(() => {
    if (!initialCode) return
    const matchingPreset = SIM_PROGRAMS.find(
      (p) => p.code.trim() === initialCode.trim(),
    )
    setTab('simulator')
    if (matchingPreset) {
      setSelectedPresetId(matchingPreset.id)
      setEditorCode(matchingPreset.code)
      setAssembledSource(matchingPreset.code)
      setBaseAddress(matchingPreset.baseAddress)
      setInitialRegisters(matchingPreset.initialRegisters)
      setInitialMemory(matchingPreset.memory)
      setSupportsContention(Boolean(matchingPreset.supportsContention))
      setDataDescription(matchingPreset.dataDescription)
    } else {
      setSelectedPresetId(null)
      setEditorCode(initialCode)
      setAssembledSource(initialCode)
      setBaseAddress(DEFAULT_CUSTOM_BASE)
      setInitialRegisters(DEFAULT_CUSTOM_REGS)
      setInitialMemory(DEFAULT_CUSTOM_MEM)
      setSupportsContention(/\b(ll|sc)\b/i.test(initialCode))
      setDataDescription(
        'Loaded from lesson with default state: $9/$a0/$s2/$s3 = 0x10010000, $12 = 7, Memory = [10, 20, 30, 40, 50].',
      )
    }
    setInjectedBanner(true)
  }, [initialCode])

  const assembled = useMemo(
    () => assemble(assembledSource, baseAddress),
    [assembledSource, baseAddress],
  )

  function handleSelectPreset(id: string) {
    const found = SIM_PROGRAMS.find((p) => p.id === id)
    if (!found) return
    setSelectedPresetId(found.id)
    setEditorCode(found.code)
    setAssembledSource(found.code)
    setBaseAddress(found.baseAddress)
    setInitialRegisters(found.initialRegisters)
    setInitialMemory(found.memory)
    setSupportsContention(Boolean(found.supportsContention))
    setDataDescription(found.dataDescription)
    setInjectedBanner(false)
  }

  function handleAssembleNow() {
    setAssembledSource(editorCode)
    setSupportsContention(/\b(ll|sc)\b/i.test(editorCode))
  }

  function handleSendHexToDecoder(hex: string) {
    setDecodeInput(hex)
    setTab('decoder')
  }

  return (
    <div className="stack">
      {/* 4 High-Impact Interactive Sub-Tabs */}
      <div className="tab-bar" role="tablist" aria-label="MIPS Lab tools">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'simulator'}
          className={`tab-btn${tab === 'simulator' ? ' active' : ''}`}
          onClick={() => setTab('simulator')}
        >
          <Cpu size={17} aria-hidden />
          Live Simulator (ll / sc)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'encoder'}
          className={`tab-btn${tab === 'encoder' ? ' active' : ''}`}
          onClick={() => setTab('encoder')}
        >
          <Binary size={17} aria-hidden />
          Full-Program Encoder
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'decoder'}
          className={`tab-btn${tab === 'decoder' ? ' active' : ''}`}
          onClick={() => setTab('decoder')}
        >
          <Code2 size={17} aria-hidden />
          32-bit Decoder
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'addressing'}
          className={`tab-btn${tab === 'addressing' ? ' active' : ''}`}
          onClick={() => setTab('addressing')}
        >
          <Calculator size={17} aria-hidden />
          Branch &amp; Jump Calculator
        </button>
      </div>

      {tab === 'simulator' && (
        <SimulatorTab
          selectedPresetId={selectedPresetId}
          onSelectPreset={handleSelectPreset}
          editorCode={editorCode}
          onChangeEditorCode={setEditorCode}
          assembledSource={assembledSource}
          assembled={assembled}
          onAssembleNow={handleAssembleNow}
          baseAddress={baseAddress}
          initialRegisters={initialRegisters}
          initialMemory={initialMemory}
          supportsContention={supportsContention}
          dataDescription={dataDescription}
          injectedBanner={injectedBanner}
          onJumpToEncoder={() => {
            setAssembledSource(editorCode)
            setTab('encoder')
          }}
        />
      )}

      {tab === 'encoder' && (
        <EncoderTab
          editorCode={editorCode}
          baseAddress={baseAddress}
          onSelectPresetCode={handleSelectPreset}
          onSendHexToDecoder={handleSendHexToDecoder}
        />
      )}

      {tab === 'decoder' && (
        <DecoderTab decodeInput={decodeInput} onChangeDecodeInput={setDecodeInput} />
      )}

      {tab === 'addressing' && <AddressingTab />}
    </div>
  )
}

export default MipsLab
