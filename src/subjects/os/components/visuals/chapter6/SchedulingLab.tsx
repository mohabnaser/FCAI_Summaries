import { useMemo, useState } from 'react'
import { Minus, Plus, RotateCcw, SkipForward, Trash2 } from 'lucide-react'
import type { LText } from '../../../types'
import {
  algorithmLabels,
  fmt,
  schedule,
  type Algorithm,
  type Decision,
  type PriorityOrder,
  type ProcSpec,
  type RrTieRule,
  type Schedule,
} from '../../../lib/scheduling'
import { useLanguage } from '../../../context/LanguageContext'
import { BilingualProse } from '../../ui/Text'
import { cn } from '../../../lib/cn'
import { StepControls, VisualFrame } from '../VisualFrame'
import { GanttChart, ResultsTable, procTone } from './gantt'

export interface LabPreset {
  id: string
  label: string
  /** Pedagogical group tag. */
  group: 'core' | 'multi'
  processes: ProcSpec[]
  algorithm: Algorithm
  quantum?: number
  rrTie?: RrTieRule
  contextSwitch?: number
}

const P = (id: string, arrival: number, burst: number, priority?: number): ProcSpec => ({ id, arrival, burst, priority })

const workloadFourPriority = [P('P1', 0, 5, 2), P('P2', 1, 3, 1), P('P3', 2, 8, 4), P('P4', 3, 6, 3)]
const workloadFiveCompare = [P('P1', 0, 10, 2), P('P2', 1, 29, 3), P('P3', 2, 3, 4), P('P4', 3, 7, 3), P('P5', 4, 12, 1)]

export const labPresets: Record<string, LabPreset> = {
  'fcfs-1': { id: 'fcfs-1', label: 'FCFS: P1(24), P2(3), P3(3)', group: 'core', algorithm: 'fcfs', processes: [P('P1', 0, 24), P('P2', 0, 3), P('P3', 0, 3)] },
  'fcfs-2': { id: 'fcfs-2', label: 'FCFS: P2(3), P3(3), P1(24)', group: 'core', algorithm: 'fcfs', processes: [P('P2', 0, 3), P('P3', 0, 3), P('P1', 0, 24)] },
  sjf: { id: 'sjf', label: 'SJF: bursts 6, 8, 7, 3 (t = 0)', group: 'core', algorithm: 'sjf', processes: [P('P1', 0, 6), P('P2', 0, 8), P('P3', 0, 7), P('P4', 0, 3)] },
  'sjf-arrivals': { id: 'sjf-arrivals', label: 'SJF with arrivals: 7, 4, 1, 4', group: 'core', algorithm: 'sjf', processes: [P('P1', 0, 7), P('P2', 2, 4), P('P3', 4, 1), P('P4', 5, 4)] },
  srtf: { id: 'srtf', label: 'SRTF with arrivals: 7, 4, 1, 4', group: 'core', algorithm: 'srtf', processes: [P('P1', 0, 7), P('P2', 2, 4), P('P3', 4, 1), P('P4', 5, 4)] },
  'srtf-2': { id: 'srtf-2', label: 'SRTF: 8, 4, 9, 5', group: 'core', algorithm: 'srtf', processes: [P('P1', 0, 8), P('P2', 1, 4), P('P3', 2, 9), P('P4', 3, 5)] },
  priority: {
    id: 'priority',
    label: 'Priority: five processes (t = 0)',
    group: 'core',
    algorithm: 'priority',
    processes: [P('P1', 0, 10, 3), P('P2', 0, 1, 1), P('P3', 0, 2, 4), P('P4', 0, 1, 5), P('P5', 0, 5, 2)],
  },
  'rr-4': { id: 'rr-4', label: 'RR q = 4: 24, 3, 3', group: 'core', algorithm: 'rr', quantum: 4, processes: [P('P1', 0, 24), P('P2', 0, 3), P('P3', 0, 3)] },
  'rr-20': { id: 'rr-20', label: 'RR q = 20: 53, 17, 68, 24', group: 'core', algorithm: 'rr', quantum: 20, processes: [P('P1', 0, 53), P('P2', 0, 17), P('P3', 0, 68), P('P4', 0, 24)] },
  deterministic: {
    id: 'deterministic',
    label: 'Deterministic workload: 10, 29, 3, 7, 12',
    group: 'core',
    algorithm: 'fcfs',
    quantum: 10,
    processes: [P('P1', 0, 10), P('P2', 0, 29), P('P3', 0, 3), P('P4', 0, 7), P('P5', 0, 12)],
  },
  'multi-priority': {
    id: 'multi-priority',
    label: '4 processes · arrivals + priorities',
    group: 'multi',
    algorithm: 'fcfs',
    quantum: 2,
    processes: workloadFourPriority,
  },
  'rr-tie': {
    id: 'rr-tie',
    label: '4 processes · RR boundary tie (q = 3)',
    group: 'multi',
    algorithm: 'rr',
    quantum: 3,
    processes: [P('P1', 0, 6), P('P2', 1, 3), P('P3', 2, 8), P('P4', 3, 4)],
  },
  'rr-cs': {
    id: 'rr-cs',
    label: '4 processes · Context-switch overhead (CS = 1)',
    group: 'multi',
    algorithm: 'rr',
    quantum: 2,
    contextSwitch: 1,
    processes: [P('P1', 0, 8), P('P2', 2, 2), P('P3', 3, 5), P('P4', 5, 1)],
  },
  'multi-five': {
    id: 'multi-five',
    label: '5 processes · 4-algorithm compare',
    group: 'multi',
    algorithm: 'fcfs',
    quantum: 3,
    processes: workloadFiveCompare,
  },
}

const MAX_PROCS = 6

interface LabState {
  processes: ProcSpec[]
  algorithm: Algorithm
  quantum: number
  rrTie: RrTieRule
  contextSwitch: 0 | 1
  priorityOrder: PriorityOrder
}

const fresh = (preset: LabPreset): LabState => ({
  processes: preset.processes.map((process) => ({ ...process, priority: process.priority ?? 1 })),
  algorithm: preset.algorithm,
  quantum: preset.quantum ?? 4,
  rrTie: preset.rrTie ?? 'arrival-first',
  contextSwitch: preset.contextSwitch ? 1 : 0,
  priorityOrder: 'lower-is-higher',
})

function explain(decision: Decision, algorithm: Algorithm, quantum: number, priorityOrder: PriorityOrder): LText {
  const t = `t = ${decision.time}`
  if (decision.cause === 'idle' || !decision.chosen) {
    return {
      en: `${t} · No process has arrived yet, so the CPU remains **idle** until the next arrival.`,
      ar: `\`${t}\` · لم تصل أي عملية بعد، فيبقى الـ CPU **خاملًا (\`idle\`)** حتى الوصول التالي.`,
    }
  }
  const chosen = decision.chosen
  const prev = decision.previous
  if (decision.keptRunning) {
    return {
      en: `${t} · A new arrival entered the ready pool, but **no candidate strictly beats \`${chosen}\`** (remember strict \`<\` — ties never preempt). **\`${chosen}\`** keeps the CPU.`,
      ar: `\`${t}\` · وصلت عملية جديدة إلى طابور الجاهزين، لكن **لا يوجد مرشح يتفوّق صراحةً على \`${chosen}\`** (شرط \`<\` الصارم — التساوي لا يسبب مقاطعة). تستمر **\`${chosen}\`** على المعالج.`,
    }
  }
  const why: Record<string, LText> = {
    start: { en: 'The CPU is free.', ar: 'المعالج متاح.' },
    complete: {
      en: `${prev ?? 'The running process'} has **completed**.`,
      ar: `انتهت ${prev ? `\`${prev}\`` : 'العملية الجارية'}.`,
    },
    quantum: {
      en: `${prev}’s quantum (\`${quantum}\`) **expired** — it moves to the **tail** of the ready queue.`,
      ar: `انتهى الـ quantum الخاص بـ \`${prev}\` (\`${quantum}\`) — فتعود إلى **نهاية** طابور الجاهزين.`,
    },
    arrival: prev
      ? { en: `A new process arrived while \`${prev}\` was running.`, ar: `وصلت عملية جديدة أثناء تشغيل \`${prev}\`.` }
      : { en: 'A process arrived.', ar: 'وصلت عملية جديدة.' },
  }
  const reason = why[decision.cause] ?? why.start
  const prioHint = priorityOrder === 'higher-is-higher' ? 'largest integer' : 'smallest integer'
  const prioHintAr = priorityOrder === 'higher-is-higher' ? 'أكبر رقم' : 'أصغر رقم'
  const rule: Record<Algorithm, LText> = {
    fcfs: { en: `**${chosen}** arrived first and runs to completion.`, ar: `وصلت **\`${chosen}\`** أولًا فتعمل حتى الانتهاء.` },
    sjf: {
      en: `**${chosen}** has the shortest next CPU burst; nonpreemptive, so it runs to completion.`,
      ar: `تمتلك **\`${chosen}\`** أقصر CPU burst قادم؛ وبلا مقاطعة تستمر حتى الانتهاء.`,
    },
    srtf:
      prev && decision.cause === 'arrival'
        ? {
            en: `**${chosen}** has strictly less burst than \`${prev}\`’s remaining time, so it **preempts** \`${prev}\`.`,
            ar: `تحتاج **\`${chosen}\`** زمنًا أقل صراحةً من المتبقي لـ \`${prev}\`، فتعمل لها **preempt**.`,
          }
        : { en: `**${chosen}** has the shortest remaining time.`, ar: `تمتلك **\`${chosen}\`** أقصر وقت متبقٍ.` },
    priority: {
      en: `**${chosen}** has the highest priority (${prioHint}) and runs to completion.`,
      ar: `تمتلك **\`${chosen}\`** أعلى أولوية (${prioHintAr}) وتعمل حتى الانتهاء.`,
    },
    'priority-p':
      prev && decision.cause === 'arrival'
        ? {
            en: `**${chosen}** has strictly higher priority (${prioHint}) than \`${prev}\`, so it **preempts** it.`,
            ar: `تمتلك **\`${chosen}\`** أولوية أعلى صراحةً (${prioHintAr}) من \`${prev}\`، فتقاطعها فورًا.`,
          }
        : { en: `**${chosen}** has the highest priority (${prioHint}).`, ar: `تمتلك **\`${chosen}\`** أعلى أولوية (${prioHintAr}).` },
    rr: {
      en: `**${chosen}** sits at the head of the FIFO queue and receives up to **${quantum}** time units.`,
      ar: `تقف **\`${chosen}\`** في مقدمة الطابور وتأخذ شريحة تصل إلى **${quantum}** وحدة زمن.`,
    },
  }
  return {
    en: `${t} · ${reason.en} ${rule[algorithm].en}`,
    ar: `\`${t}\` · ${reason.ar} ${rule[algorithm].ar}`,
  }
}

function NumberField({ value, onChange, label, min = 0 }: { value: number; onChange: (value: number) => void; label: string; min?: number }) {
  return (
    <input
      type="number"
      inputMode="numeric"
      min={min}
      max={99}
      value={value}
      aria-label={label}
      onChange={(event) => {
        const raw = event.target.value
        if (raw === '') return
        const next = Math.floor(Number(raw))
        if (Number.isFinite(next)) onChange(Math.min(99, Math.max(min, next)))
      }}
      className="w-14 rounded-md border border-line bg-ink-950/60 px-1.5 py-1 text-center font-mono text-[0.84rem] text-mist-50 focus:border-cyan-neon focus:outline-none"
    />
  )
}

function CompareTable({
  processes,
  quantum,
  rrTie,
  contextSwitch,
  priorityOrder,
}: {
  processes: ProcSpec[]
  quantum: number
  rrTie: RrTieRule
  contextSwitch: number
  priorityOrder: PriorityOrder
}) {
  const order = processes.map((p) => p.id)
  const rows = (['fcfs', 'sjf', 'srtf', 'priority', 'priority-p', 'rr'] as Algorithm[]).map((algorithm) => ({
    algorithm,
    result: schedule(processes, algorithm, { quantum, rrTie, contextSwitch, priorityOrder }),
  }))
  const bestWait = Math.min(...rows.map((row) => row.result.avgWaiting))
  const bestTat = Math.min(...rows.map((row) => row.result.avgTurnaround))
  const bestResp = Math.min(...rows.map((row) => row.result.avgResponse))

  return (
    <div className="space-y-3" dir="ltr">
      <div className="overflow-x-auto rounded-xl border border-line print:overflow-visible">
        <table className="w-full min-w-[34rem] border-collapse text-left text-[0.84rem] print:min-w-0">
          <thead>
            <tr className="border-b border-line bg-ink-800/80 font-mono text-[0.66rem] uppercase tracking-[0.08em] text-mist-300">
              <th scope="col" className="px-3 py-2.5">Algorithm</th>
              <th scope="col" className="px-2.5 py-2.5">Avg WT</th>
              <th scope="col" className="px-2.5 py-2.5">Avg TAT</th>
              <th scope="col" className="px-2.5 py-2.5">Avg RT</th>
              <th scope="col" className="px-2.5 py-2.5">CPU Util</th>
              <th scope="col" className="px-2.5 py-2.5">Ctx Sw</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ algorithm, result }) => (
              <tr key={algorithm} className="border-b border-line-soft/60 odd:bg-ink-950/30">
                <th scope="row" className="px-3 py-2 font-medium text-mist-100">
                  {algorithm === 'rr' ? `RR (q = ${quantum})` : algorithmLabels[algorithm]}
                </th>
                <td className={cn('px-2.5 py-2 font-mono', result.avgWaiting === bestWait ? 'font-bold text-teal-neon' : 'text-mist-200')}>
                  {fmt(result.avgWaiting)}
                  {result.avgWaiting === bestWait ? ' ★' : ''}
                </td>
                <td className={cn('px-2.5 py-2 font-mono', result.avgTurnaround === bestTat ? 'font-bold text-teal-neon' : 'text-mist-200')}>
                  {fmt(result.avgTurnaround)}
                  {result.avgTurnaround === bestTat ? ' ★' : ''}
                </td>
                <td className={cn('px-2.5 py-2 font-mono', result.avgResponse === bestResp ? 'font-bold text-cyan-neon' : 'text-mist-200')}>
                  {fmt(result.avgResponse)}
                  {result.avgResponse === bestResp ? ' ★' : ''}
                </td>
                <td className="px-2.5 py-2 font-mono text-mist-300">{fmt(result.cpuUtilization, 0)}%</td>
                <td className="px-2.5 py-2 font-mono text-mist-300">{result.contextSwitches}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Stacked synchronized mini Gantt comparison */}
      <div className="space-y-2 rounded-xl border border-line bg-ink-950/40 p-3">
        <p className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-mist-400">
          Side-by-side Gantt comparison (FCFS · SJF · SRTF · Priority · RR)
        </p>
        {rows
          .filter((r) => r.algorithm !== 'priority-p')
          .map(({ algorithm, result }) => (
            <div key={algorithm}>
              <div className="mb-1 flex items-center justify-between font-mono text-[0.7rem]">
                <span className="font-semibold text-mist-200">
                  {algorithm === 'rr' ? `RR (q = ${quantum})` : algorithmLabels[algorithm]}
                </span>
                <span className="text-mist-400">
                  avg WT <strong className={result.avgWaiting === bestWait ? 'text-teal-neon' : 'text-cyan-neon'}>{fmt(result.avgWaiting)}</strong>
                </span>
              </div>
              <GanttChart slices={result.slices} order={order} label={algorithmLabels[algorithm]} compact />
            </div>
          ))}
      </div>
    </div>
  )
}

/**
 * Interactive scheduling lab with visual ready-queue rail, arrival-no-preempt checks,
 * context-switch overhead toggle, priority-order toggle, and deterministic Compare-all charts.
 */
export function SchedulingLab({
  title,
  hint,
  algorithms,
  presets,
  initial,
  allowCompare = false,
}: {
  title: LText
  hint?: LText
  algorithms: Algorithm[]
  presets: string[]
  initial: string
  allowCompare?: boolean
}) {
  const { isArabic } = useLanguage()
  const [presetId, setPresetId] = useState(initial)
  const preset = labPresets[presetId]
  const [state, setState] = useState<LabState>(() => fresh(preset))
  const [step, setStep] = useState(0)

  const algorithm = algorithms.includes(state.algorithm) ? state.algorithm : algorithms[0]
  const usesPriority = algorithm === 'priority' || algorithm === 'priority-p'
  const [compare, setCompare] = useState(false)
  const [responseOverride, setResponseOverride] = useState<boolean | null>(null)
  const showResponse = responseOverride ?? algorithm === 'rr'
  const editPriority = usesPriority || compare
  const showArrival = state.processes.some((process) => process.arrival !== 0) || presetId === 'custom'
  const result: Schedule = useMemo(
    () =>
      schedule(state.processes, algorithm, {
        quantum: state.quantum,
        rrTie: state.rrTie,
        contextSwitch: state.contextSwitch,
        priorityOrder: state.priorityOrder,
      }),
    [state, algorithm],
  )
  const order = state.processes.map((process) => process.id)
  const decisions = result.decisions
  const current = Math.min(step, decisions.length - 1)
  const decision = decisions[current]
  const nextDecision = decisions[current + 1]
  const upTo = nextDecision ? nextDecision.time : undefined
  const finishedBy = nextDecision ? nextDecision.time : undefined
  const runningSlice = result.slices.findIndex(
    (slice) => slice.pid === decision?.chosen && decision !== undefined && slice.start <= decision.time && decision.time < slice.end,
  )

  const choosePreset = (id: string) => {
    const next = labPresets[id]
    setPresetId(id)
    setState(fresh(next))
    setStep(0)
  }
  const edit = (index: number, field: 'arrival' | 'burst' | 'priority', value: number) => {
    setPresetId('custom')
    setState((prev) => ({ ...prev, processes: prev.processes.map((process, i) => (i === index ? { ...process, [field]: value } : process)) }))
    setStep(0)
  }
  const addProcess = () => {
    setPresetId('custom')
    setState((prev) => {
      const used = new Set(prev.processes.map((process) => process.id))
      let n = 1
      while (used.has(`P${n}`)) n += 1
      const last = prev.processes[prev.processes.length - 1]
      return { ...prev, processes: [...prev.processes, P(`P${n}`, last ? last.arrival + 1 : 0, 3, 1)] }
    })
    setStep(0)
  }
  const removeProcess = (index: number) => {
    setPresetId('custom')
    setState((prev) => ({ ...prev, processes: prev.processes.filter((_, i) => i !== index) }))
    setStep(0)
  }

  const presetGroups = [
    { label: 'Classic lecture sets', ids: presets.filter((id) => labPresets[id].group === 'core') },
    { label: 'Multi-arrival & edge-case workloads', ids: presets.filter((id) => labPresets[id].group === 'multi') },
  ].filter((group) => group.ids.length)

  return (
    <VisualFrame
      title={title}
      hint={
        hint ?? {
          en: 'Pick a workload and an algorithm, then step through every decision and ready-queue snapshot.',
          ar: 'اختر مجموعة عمليات وخوارزمية، ثم تتبّع كل قرار جدولة وحالة طابور الجاهزين خطوة بخطوة.',
        }
      }
    >
      <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        <div className="space-y-3">
          <div>
            <label htmlFor={`${initial}-preset`} className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-mist-500">
              {isArabic ? 'مجموعة العمليات · Workload' : 'Workload preset'}
            </label>
            <select
              id={`${initial}-preset`}
              value={presetId}
              onChange={(event) => choosePreset(event.target.value)}
              className="field mt-1 !py-2 text-[0.9rem]"
            >
              {presetGroups.map((group) => (
                <optgroup key={group.label} label={group.label}>
                  {group.ids.map((id) => (
                    <option key={id} value={id}>
                      {labPresets[id].label}
                    </option>
                  ))}
                </optgroup>
              ))}
              {presetId === 'custom' ? <option value="custom">Custom process set</option> : null}
            </select>
          </div>

          <div className="overflow-x-auto rounded-xl border border-line bg-ink-950/40" dir="ltr">
            <table className="w-full border-collapse text-[0.82rem]">
              <thead>
                <tr className="font-mono text-[0.64rem] uppercase tracking-[0.1em] text-mist-500">
                  <th scope="col" className="px-2 py-1.5 text-left">Process</th>
                  <th scope="col" className="px-1 py-1.5">Arrival</th>
                  <th scope="col" className="px-1 py-1.5">Burst</th>
                  {editPriority ? <th scope="col" className="px-1 py-1.5">Priority</th> : null}
                  <th scope="col" className="px-1 py-1.5"><span className="sr-only">Remove</span></th>
                </tr>
              </thead>
              <tbody>
                {state.processes.map((process, index) => (
                  <tr key={process.id} className="border-t border-line-soft/60">
                    <th scope="row" className={cn('px-2 py-1 text-left font-mono font-bold', procTone(index).text)}>{process.id}</th>
                    <td className="px-1 py-1 text-center">
                      <NumberField value={process.arrival} label={`${process.id} arrival time`} onChange={(value) => edit(index, 'arrival', value)} />
                    </td>
                    <td className="px-1 py-1 text-center">
                      <NumberField value={process.burst} min={1} label={`${process.id} burst time`} onChange={(value) => edit(index, 'burst', value)} />
                    </td>
                    {editPriority ? (
                      <td className="px-1 py-1 text-center">
                        <NumberField value={process.priority ?? 1} label={`${process.id} priority`} onChange={(value) => edit(index, 'priority', value)} />
                      </td>
                    ) : null}
                    <td className="px-1 py-1 text-center">
                      <button
                        type="button"
                        className="rounded-md p-1 text-mist-500 hover:text-rose-neon disabled:opacity-30"
                        onClick={() => removeProcess(index)}
                        disabled={state.processes.length <= 1}
                        aria-label={`Remove ${process.id}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <button
              type="button"
              className="flex w-full items-center justify-center gap-1 border-t border-line-soft py-1.5 text-[0.78rem] text-mist-400 hover:text-cyan-neon disabled:opacity-40"
              onClick={addProcess}
              disabled={state.processes.length >= MAX_PROCS}
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" /> Add process
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {editPriority ? (
              <button
                type="button"
                onClick={() => {
                  setState((prev) => ({
                    ...prev,
                    priorityOrder: prev.priorityOrder === 'lower-is-higher' ? 'higher-is-higher' : 'lower-is-higher',
                  }))
                  setStep(0)
                }}
                className="rounded-lg border border-line bg-ink-900/70 px-2.5 py-1 font-mono text-[0.72rem] text-mist-300 hover:border-cyan-neon/50"
              >
                Priority: {state.priorityOrder === 'lower-is-higher' ? 'smaller # = higher' : 'larger # = higher'}
              </button>
            ) : null}
            <button
              type="button"
              aria-pressed={state.contextSwitch === 1}
              onClick={() => {
                setState((prev) => ({ ...prev, contextSwitch: prev.contextSwitch === 0 ? 1 : 0 }))
                setStep(0)
              }}
              className={cn(
                'rounded-lg border px-2.5 py-1 font-mono text-[0.72rem] font-semibold transition-colors',
                state.contextSwitch === 1
                  ? 'border-rose-neon bg-rose-neon/15 text-rose-neon'
                  : 'border-line bg-ink-900/70 text-mist-400 hover:text-mist-200',
              )}
            >
              CS overhead = {state.contextSwitch}
            </button>
          </div>
        </div>

        <div className="space-y-3">
          <div role="radiogroup" aria-label="Algorithm" className="flex flex-wrap gap-1.5">
            {algorithms.map((entry) => (
              <button
                key={entry}
                type="button"
                role="radio"
                aria-checked={entry === algorithm && !compare}
                onClick={() => {
                  setState((prev) => ({ ...prev, algorithm: entry }))
                  setStep(0)
                  setCompare(false)
                }}
                className={cn(
                  'rounded-lg border px-2.5 py-1.5 text-[0.8rem] font-semibold transition-all',
                  entry === algorithm && !compare ? 'border-cyan-neon bg-cyan-neon/15 text-mist-50' : 'border-line bg-ink-850 text-mist-300 hover:border-cyan-neon/50',
                )}
              >
                {algorithmLabels[entry]}
              </button>
            ))}
            {allowCompare ? (
              <button
                type="button"
                aria-pressed={compare}
                onClick={() => setCompare((value) => !value)}
                className={cn(
                  'rounded-lg border px-2.5 py-1.5 text-[0.8rem] font-semibold transition-all',
                  compare ? 'border-amber-neon bg-amber-neon/15 text-mist-50' : 'border-dashed border-amber-neon/50 bg-ink-850 text-amber-neon hover:bg-amber-neon/10',
                )}
              >
                {isArabic ? 'مقارنة الكل · Compare all' : 'Compare all'}
              </button>
            ) : null}
          </div>

          {algorithm === 'rr' || compare ? (
            <div className="flex flex-wrap items-center gap-3 rounded-xl border border-line bg-ink-850 px-3 py-2">
              <span className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-mist-500">Quantum q</span>
              <div className="flex items-center gap-1">
                <button type="button" className="icon-btn !h-7 !w-7" aria-label="Smaller quantum" onClick={() => { setState((prev) => ({ ...prev, quantum: Math.max(1, prev.quantum - 1) })); setStep(0) }}>
                  <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <span className="w-8 text-center font-display text-[1.2rem] font-bold text-mist-50" aria-live="polite">{state.quantum}</span>
                <button type="button" className="icon-btn !h-7 !w-7" aria-label="Larger quantum" onClick={() => { setState((prev) => ({ ...prev, quantum: Math.min(40, prev.quantum + 1) })); setStep(0) }}>
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
              <label className="flex items-center gap-1.5 text-[0.76rem] text-mist-400">
                <span>Same-instant tie:</span>
                <select
                  value={state.rrTie}
                  onChange={(event) => { setState((prev) => ({ ...prev, rrTie: event.target.value as RrTieRule })); setStep(0) }}
                  className="rounded-md border border-line bg-ink-950/60 px-1.5 py-0.5 text-[0.76rem] text-mist-100"
                >
                  <option value="arrival-first">new arrival first</option>
                  <option value="preempted-first">preempted process first</option>
                </select>
              </label>
            </div>
          ) : null}

          {!compare && decision ? (
            <div className="space-y-2.5">
              {/* Visual Ready Queue / Pool Rail */}
              <div className="rounded-xl border border-line bg-ink-950/45 p-3" dir="ltr">
                <div className="flex items-center justify-between font-mono text-[0.66rem] uppercase tracking-[0.12em] text-mist-400">
                  <span>{algorithm === 'rr' ? 'Ready Queue (head → tail)' : 'Ready Pool at t = ' + decision.time}</span>
                  <span>Chosen: <strong className="text-cyan-neon">{decision.chosen ?? 'idle'}</strong></span>
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  {decision.ready.length === 0 ? (
                    <span className="font-mono text-[0.74rem] italic text-mist-500">empty</span>
                  ) : (
                    decision.ready.map((entry, idx) => {
                      const tone = procTone(order.indexOf(entry.id))
                      const picked = entry.id === decision.chosen
                      return (
                        <span
                          key={`${entry.id}-${idx}`}
                          className={cn(
                            'inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-[0.76rem] font-bold',
                            tone.bar,
                            tone.text,
                            picked && 'ring-2 ring-mist-50/75',
                          )}
                        >
                          {entry.id}
                          <span className="text-[0.65rem] font-normal opacity-85">
                            {usesPriority ? `p${entry.priority}` : `rem ${entry.remaining}`}
                          </span>
                        </span>
                      )
                    })
                  )}
                </div>
              </div>

              <div className="rounded-xl border border-line bg-ink-850 p-3" aria-live="polite">
                <BilingualProse text={explain(decision, algorithm, state.quantum, state.priorityOrder)} className="text-[0.88rem]" />
                {!nextDecision ? (
                  <p className="mt-2 font-mono text-[0.78rem] font-semibold text-teal-neon" dir="ltr">
                    Done at t = {result.makespan} · {result.contextSwitches} switches · CPU util {fmt(result.cpuUtilization, 1)}%
                  </p>
                ) : null}
              </div>
            </div>
          ) : null}
        </div>
      </div>

      {compare ? (
        <div className="mt-4 space-y-3">
          <CompareTable
            processes={state.processes}
            quantum={state.quantum}
            rrTie={state.rrTie}
            contextSwitch={state.contextSwitch}
            priorityOrder={state.priorityOrder}
          />
          <BilingualProse
            className="text-[0.86rem]"
            text={{
              en: 'This is **deterministic modeling**: one predetermined workload evaluated exactly across algorithms (`★` marks the minimum). SJF minimizes average waiting time when processes arrive together; with staggered arrivals, SRTF usually wins.',
              ar: 'هذا هو **الـ `deterministic modeling`**: تقييم تحليلي دقيق لنفس الـ workload الثابتة عبر الخوارزميات (`★` تشير للأقل). تحقق `SJF` أقل متوسط انتظار عند الوصول المتزامن، ومع تفاوت أوقات الوصول تتفوق `SRTF` عادةً.',
            }}
          />
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          <GanttChart slices={result.slices} order={order} upTo={upTo} highlight={runningSlice} label={algorithmLabels[algorithm]} />
          <StepControls
            step={current}
            total={decisions.length}
            onPrev={() => setStep(Math.max(0, current - 1))}
            onNext={() => setStep(Math.min(decisions.length - 1, current + 1))}
            onReset={() => setStep(0)}
            label={isArabic ? 'قرار' : 'Decision'}
            extra={
              nextDecision ? (
                <button type="button" className="btn btn-primary btn-sm" onClick={() => setStep(Number.MAX_SAFE_INTEGER)}>
                  <SkipForward className="h-3.5 w-3.5" aria-hidden="true" /> {isArabic ? 'إظهار الحل كاملًا' : 'Show full solution'}
                </button>
              ) : null
            }
          />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setResponseOverride(!showResponse)}
              aria-pressed={showResponse}
              className={cn(
                'rounded-lg border px-2.5 py-1 text-[0.76rem] font-medium transition-colors',
                showResponse
                  ? 'border-teal-neon/50 bg-teal-neon/10 text-teal-neon'
                  : 'border-line bg-ink-900/60 text-mist-400 hover:text-mist-100',
              )}
            >
              {showResponse ? '✓ Showing Response Time' : 'Show Response Time'}
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => choosePreset(presetId === 'custom' ? initial : presetId)}>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> {isArabic ? 'إعادة الضبط' : 'Reset workload'}
            </button>
          </div>
          <ResultsTable schedule={result} showArrival={showArrival} showPriority={usesPriority} showResponse={showResponse} finishedBy={finishedBy} />
        </div>
      )}
    </VisualFrame>
  )
}

const lessonTwoPresets = ['fcfs-1', 'fcfs-2', 'sjf', 'sjf-arrivals', 'srtf', 'srtf-2', 'multi-priority']
const lessonThreePresets = ['priority', 'rr-4', 'rr-20', 'rr-tie', 'rr-cs', 'multi-priority']
const allPresets = ['deterministic', 'fcfs-1', 'sjf-arrivals', 'srtf', 'priority', 'rr-4', 'rr-20', 'multi-priority', 'rr-tie', 'rr-cs', 'multi-five']

export function GanttFcfsSjfVisual({ title, hint }: { title: LText; hint?: LText }) {
  return <SchedulingLab title={title} hint={hint} algorithms={['fcfs', 'sjf', 'srtf']} presets={lessonTwoPresets} initial="fcfs-1" />
}

export function GanttPriorityRrVisual({ title, hint }: { title: LText; hint?: LText }) {
  return <SchedulingLab title={title} hint={hint} algorithms={['priority', 'priority-p', 'rr']} presets={lessonThreePresets} initial="rr-4" />
}

export function SchedulingLabVisual({ title, hint }: { title: LText; hint?: LText }) {
  return (
    <SchedulingLab
      title={title}
      hint={hint}
      algorithms={['fcfs', 'sjf', 'srtf', 'priority', 'priority-p', 'rr']}
      presets={allPresets}
      initial="deterministic"
      allowCompare
    />
  )
}
