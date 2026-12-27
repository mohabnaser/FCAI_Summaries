import { useState } from 'react'
import type { LText } from '../../../types'
import { fmt } from '../../../lib/scheduling'
import { useLanguage } from '../../../context/LanguageContext'
import { BilingualProse } from '../../ui/Text'
import { cn } from '../../../lib/cn'
import { VisualFrame } from '../VisualFrame'

type EvalTab = 'little' | 'trace'
type SolveTarget = 'W' | 'n' | 'lambda'

const TRACE_EVENTS = [
  { kind: 'cpu' as const, label: 'CPU 10', ms: 10 },
  { kind: 'io' as const, label: 'I/O 213', ms: 213 },
  { kind: 'cpu' as const, label: 'CPU 12', ms: 12 },
  { kind: 'io' as const, label: 'I/O 112', ms: 112 },
  { kind: 'cpu' as const, label: 'CPU 2', ms: 2 },
  { kind: 'io' as const, label: 'I/O 147', ms: 147 },
  { kind: 'cpu' as const, label: 'CPU 173', ms: 173 },
]

const METHODS = [
  { name: 'Deterministic Modeling', accuracy: 25, cost: 10, note: 'Exact on 1 fixed workload; cannot generalize.' },
  { name: 'Queueing Models', accuracy: 45, cost: 25, note: 'Mathematical approximations; Little’s Law n = λW.' },
  { name: 'Simulation (Trace Tapes)', accuracy: 78, cost: 68, note: 'Programmed model + clock; expensive compute & storage.' },
  { name: 'Implementation', accuracy: 100, cost: 96, note: 'Only completely accurate method; high cost, risk, shifting env.' },
]

export function EvaluationWorkbenchVisual({ title, hint }: { title: LText; hint?: LText }) {
  const { isArabic } = useLanguage()
  const [tab, setTab] = useState<EvalTab>('little')
  const [solveFor, setSolveFor] = useState<SolveTarget>('W')
  const [lambda, setLambda] = useState(7)
  const [nVal, setNVal] = useState(14)
  const [wVal, setWVal] = useState(2)
  const [traceIdx, setTraceIdx] = useState(TRACE_EVENTS.length)

  const computedW = lambda > 0 ? nVal / lambda : 0
  const computedN = lambda * wVal
  const computedLambda = wVal > 0 ? nVal / wVal : 0

  const effectiveN = solveFor === 'n' ? computedN : nVal
  const effectiveLambda = solveFor === 'lambda' ? computedLambda : lambda
  const effectiveW = solveFor === 'W' ? computedW : wVal

  const shownDots = Math.min(24, Math.max(1, Math.round(effectiveN)))

  return (
    <VisualFrame
      title={title}
      hint={
        hint ?? {
          en: 'Experiment with Little’s Formula (n = λ × W) in steady state, or inspect trace-tape simulation and the 4-method spectrum.',
          ar: 'جرّب `n = λ × W` في الـ steady state، أو شغّل الـ trace tape وقارن الـ 4 طرق.',
        }
      }
    >
      <div className="grid gap-2 sm:grid-cols-2" role="tablist" aria-label="Evaluation tools">
        {(
          [
            { id: 'little' as const, en: 'Little’s Formula Simulator (n = λ × W)', ar: 'جرّب `n = λ × W`' },
            { id: 'trace' as const, en: 'Trace-Tape Simulation & 4-Method Spectrum', ar: 'الـ trace tape ومقارنة الـ 4 طرق' },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            onClick={() => setTab(item.id)}
            className={cn(
              'rounded-xl border px-3 py-2 text-left text-[0.84rem] transition-all',
              tab === item.id
                ? 'border-cyan-neon bg-cyan-neon/12 text-mist-50'
                : 'border-line bg-ink-850 text-mist-300 hover:border-cyan-neon/50',
            )}
          >
            <span className="block font-semibold">{item.en}</span>
            {isArabic ? (
              <span className="mt-0.5 block text-[0.74rem] text-mist-400" lang="ar" dir="rtl">
                {item.ar}
              </span>
            ) : null}
          </button>
        ))}
      </div>

      {tab === 'little' ? (
        <div className="mt-4 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-mist-500">
              {isArabic ? 'احسب:' : 'Solve for:'}
            </span>
            {(
              [
                { id: 'W' as const, label: 'W = n / λ (avg wait)' },
                { id: 'n' as const, label: 'n = λ × W (avg queue)' },
                { id: 'lambda' as const, label: 'λ = n / W (arrival rate)' },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                aria-pressed={solveFor === btn.id}
                onClick={() => setSolveFor(btn.id)}
                className={cn(
                  'rounded-lg border px-2.5 py-1 font-mono text-[0.76rem] font-semibold transition-all',
                  solveFor === btn.id
                    ? 'border-cyan-neon bg-cyan-neon/15 text-mist-50'
                    : 'border-line bg-ink-850 text-mist-300 hover:border-cyan-neon/50',
                )}
              >
                {btn.label}
              </button>
            ))}
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className={cn('rounded-xl border p-3', solveFor === 'lambda' ? 'border-cyan-neon bg-cyan-neon/[0.08]' : 'border-line bg-ink-950/45')}>
              <label className="block font-mono text-[0.7rem] text-mist-400" htmlFor="little-lambda">
                <span className="font-bold text-mist-200">λ</span> · <span className="uppercase">Arrival rate (proc/s)</span>
              </label>
              {solveFor === 'lambda' ? (
                <p className="mt-2 font-display text-[1.45rem] font-bold text-cyan-neon">{fmt(computedLambda)} /s</p>
              ) : (
                <div className="mt-1.5 flex items-center gap-2">
                  <input
                    id="little-lambda"
                    type="range"
                    min={1}
                    max={20}
                    step={1}
                    value={lambda}
                    onChange={(e) => setLambda(Number(e.target.value))}
                    className="w-full accent-cyan-neon"
                  />
                  <span className="w-12 text-right font-mono text-[0.9rem] font-bold text-mist-50">{lambda}/s</span>
                </div>
              )}
            </div>

            <div className={cn('rounded-xl border p-3', solveFor === 'n' ? 'border-cyan-neon bg-cyan-neon/[0.08]' : 'border-line bg-ink-950/45')}>
              <label className="block font-mono text-[0.7rem] text-mist-400" htmlFor="little-n">
                <span className="font-bold text-mist-200">n</span> · <span className="uppercase">Avg queue length (procs)</span>
              </label>
              {solveFor === 'n' ? (
                <p className="mt-2 font-display text-[1.45rem] font-bold text-cyan-neon">{fmt(computedN)}</p>
              ) : (
                <div className="mt-1.5 flex items-center gap-2">
                  <input
                    id="little-n"
                    type="range"
                    min={1}
                    max={40}
                    step={1}
                    value={nVal}
                    onChange={(e) => setNVal(Number(e.target.value))}
                    className="w-full accent-cyan-neon"
                  />
                  <span className="w-10 text-right font-mono text-[0.9rem] font-bold text-mist-50">{nVal}</span>
                </div>
              )}
            </div>

            <div className={cn('rounded-xl border p-3', solveFor === 'W' ? 'border-cyan-neon bg-cyan-neon/[0.08]' : 'border-line bg-ink-950/45')}>
              <label className="block font-mono text-[0.7rem] uppercase text-mist-400" htmlFor="little-w">
                W · Avg waiting time (s)
              </label>
              {solveFor === 'W' ? (
                <p className="mt-2 font-display text-[1.45rem] font-bold text-cyan-neon">{fmt(computedW)} s</p>
              ) : (
                <div className="mt-1.5 flex items-center gap-2">
                  <input
                    id="little-w"
                    type="range"
                    min={0.5}
                    max={10}
                    step={0.5}
                    value={wVal}
                    onChange={(e) => setWVal(Number(e.target.value))}
                    className="w-full accent-cyan-neon"
                  />
                  <span className="w-12 text-right font-mono text-[0.9rem] font-bold text-mist-50">{wVal}s</span>
                </div>
              )}
            </div>
          </div>

          {/* Steady-state queue visual */}
          <div className="rounded-xl border border-line bg-ink-950/45 p-3.5" dir="ltr">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[0.76rem]">
              <span className="text-teal-neon">Arrivals λ = {fmt(effectiveLambda)} proc/s →</span>
              <span className="text-mist-300">Steady-state queue (n = {fmt(effectiveN)})</span>
              <span className="text-amber-neon">→ Departures = {fmt(effectiveLambda)} proc/s</span>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {Array.from({ length: shownDots }, (_, idx) => (
                <span
                  key={idx}
                  className="flex h-6 w-6 items-center justify-center rounded-md border border-cyan-neon/50 bg-cyan-neon/15 font-mono text-[0.65rem] font-bold text-cyan-neon"
                >
                  P
                </span>
              ))}
              {effectiveN > 24 ? (
                <span className="self-center font-mono text-[0.74rem] text-mist-400">+{fmt(effectiveN - 24)} more</span>
              ) : null}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-cyan-neon/30 bg-cyan-neon/[0.05] px-3.5 py-2.5 font-mono text-[0.84rem] text-mist-100" dir="ltr">
            <span>
              n = λ × W &nbsp;⇒&nbsp; <strong>{fmt(effectiveN)}</strong> = {fmt(effectiveLambda)} × {fmt(effectiveW)}
            </span>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => {
                setSolveFor('W')
                setLambda(7)
                setNVal(14)
                setWVal(2)
              }}
            >
              Lecture preset (λ=7, n=14)
            </button>
          </div>

          <div className="rounded-xl border border-line bg-ink-850 p-3.5">
            <BilingualProse
              text={{
                en: 'In steady state, arrival rate equals departure rate, so **`n = λ × W`** holds for **any scheduling algorithm** and **any arrival distribution**.',
                ar: 'في الـ steady state الـ arrival rate = الـ departure rate، عشان كده **`n = λ × W`** صح مع **أي scheduling algorithm** و **أي arrival distribution**.',
              }}
              className="text-[0.9rem]"
            />
          </div>
        </div>
      ) : (
        <div className="mt-4 space-y-4">
          <div className="rounded-xl border border-line bg-ink-950/45 p-3.5" dir="ltr">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-mist-400">
                Recorded Trace Tape (Real Execution Stream)
              </p>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => setTraceIdx((i) => (i >= TRACE_EVENTS.length ? 1 : i + 1))}
                >
                  Step event ({traceIdx}/{TRACE_EVENTS.length})
                </button>
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => setTraceIdx(TRACE_EVENTS.length)}>
                  All
                </button>
              </div>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {TRACE_EVENTS.map((ev, i) => (
                <span
                  key={i}
                  className={cn(
                    'rounded-md border px-2 py-1 font-mono text-[0.74rem] font-semibold transition-opacity',
                    i < traceIdx ? 'opacity-100' : 'opacity-25',
                    ev.kind === 'cpu'
                      ? 'border-cyan-neon/50 bg-cyan-neon/15 text-cyan-neon'
                      : 'border-violet-neon/50 bg-violet-neon/15 text-violet-neon',
                  )}
                >
                  {ev.label}
                </span>
              ))}
            </div>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              {['FCFS Simulation', 'SJF Simulation', 'RR (q = 14) Simulation'].map((sim) => (
                <div key={sim} className="rounded-lg border border-teal-neon/35 bg-teal-neon/[0.06] px-2.5 py-2 text-center font-mono text-[0.76rem] font-semibold text-teal-neon">
                  {sim} → stats
                </div>
              ))}
            </div>
          </div>

          {/* 4-Method Accuracy vs Cost Spectrum */}
          <div className="space-y-2.5">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-mist-400">
              {isArabic ? 'الدقة والتكلفة للـ 4 طرق (الترتيب بس، مش أرقام حقيقية)' : 'Accuracy vs cost of the 4 methods (relative order only, not measured values)'}
            </p>
            {METHODS.map((m) => (
              <div key={m.name} className="rounded-xl border border-line bg-ink-950/40 p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-display text-[0.9rem] font-semibold text-mist-100">{m.name}</span>
                  <span className="text-[0.76rem] text-mist-400">{m.note}</span>
                </div>
                <div className="mt-2 grid gap-2 sm:grid-cols-2" dir="ltr">
                  <div>
                    <div className="flex justify-between font-mono text-[0.68rem] text-teal-neon">
                      <span>Accuracy</span>
                      <span aria-hidden="true">{'●'.repeat(Math.max(1, Math.round(m.accuracy / 25)))}</span>
                    </div>
                    <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-ink-900">
                      <div className="h-full rounded-full bg-teal-neon" style={{ width: `${m.accuracy}%` }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between font-mono text-[0.68rem] text-amber-neon">
                      <span>Cost & Risk</span>
                      <span aria-hidden="true">{'●'.repeat(Math.max(1, Math.round(m.cost / 25)))}</span>
                    </div>
                    <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-ink-900">
                      <div className="h-full rounded-full bg-amber-neon" style={{ width: `${m.cost}%` }} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </VisualFrame>
  )
}
