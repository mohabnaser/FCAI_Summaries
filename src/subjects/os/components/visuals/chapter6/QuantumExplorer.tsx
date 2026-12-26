import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import type { LText } from '../../../types'
import { fmt, schedule, type ProcSpec } from '../../../lib/scheduling'
import { useLanguage } from '../../../context/LanguageContext'
import { BilingualProse } from '../../ui/Text'
import { cn } from '../../../lib/cn'
import { VisualFrame } from '../VisualFrame'
import { GanttChart } from './gantt'

/** The lecture's turnaround-vs-quantum process set. */
const procs: ProcSpec[] = [
  { id: 'P1', arrival: 0, burst: 6 },
  { id: 'P2', arrival: 0, burst: 3 },
  { id: 'P3', arrival: 0, burst: 1 },
  { id: 'P4', arrival: 0, burst: 7 },
]
const QS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]

export function QuantumExplorerVisual({ title, hint }: { title: LText; hint?: LText }) {
  const { isArabic } = useLanguage()
  const [q, setQ] = useState(4)
  const [cs, setCs] = useState<0 | 1>(0)
  const curve = QS.map((qq) => schedule(procs, 'rr', { quantum: qq, contextSwitch: cs }).avgTurnaround)
  const result = schedule(procs, 'rr', { quantum: q, contextSwitch: cs })
  const fcfs = schedule(procs, 'fcfs', { contextSwitch: cs })
  const behavesLikeFcfs = result.slices.length === fcfs.slices.length
  const pieces = Math.ceil(10 / q)
  const switches = pieces - 1
  const shorter = procs.filter((proc) => proc.burst <= q).length
  const shorterPct = Math.round((shorter / procs.length) * 100)
  const minY = Math.floor(Math.min(...curve) - 0.5)
  const maxY = Math.ceil(Math.max(...curve) + 0.5)
  const yTicks = Array.from({ length: 5 }, (_, i) => minY + ((maxY - minY) / 4) * i)
  const X = (qq: number) => 44 + ((qq - 1) / 11) * 500
  const Y = (v: number) => 150 - ((v - minY) / Math.max(1, maxY - minY)) * 130

  const verdict: LText = behavesLikeFcfs
    ? {
        en: `\`q = ${q}\` is at least as long as every burst (\`max = 7\`), so no process is preempted: RR degenerates into **FCFS** (flat plateau).`,
        ar: `قيمة \`q = ${q}\` أكبر من أو تساوي كل الـ bursts (\`max = 7\`)، فلا تحدث أي مقاطعة ويتحول \`RR\` إلى **\`FCFS\`** تمامًا.`,
      }
    : q <= 1
      ? {
          en: '`q = 1`: very responsive, but the CPU switches after **every** time unit. With non-zero context-switch time (`CS = 1`), overhead cuts CPU utilization dramatically.',
          ar: 'عند `q = 1`: استجابة فورية، لكن المعالج يبدّل بعد **كل** وحدة زمن. ومع إضافة زمن تبديل السياق (`CS = 1`) يهبط استغلال الـ CPU بحدة.',
        }
      : {
          en: `\`q = ${q}\`: **${shorter} of 4 bursts (${shorterPct}%)** finish within one quantum. Rule of thumb: about **80% of CPU bursts should be shorter than \`q\`**.`,
          ar: `عند \`q = ${q}\`: ينتهي **${shorter} من 4 عمليات (${shorterPct}%)** داخل شريحة واحدة. القاعدة العملية: يجب أن تكون **80% من الـ CPU bursts أقصر من \`q\`**.`,
        }

  return (
    <VisualFrame
      title={title}
      hint={
        hint ?? {
          en: 'Adjust q (1–12), toggle context-switch overhead (CS = 0 or 1), or click any point on the curve.',
          ar: 'عدّل `q` (من 1 إلى 12)، أو فعّل تكلفة تبديل السياق (`CS = 1`)، أو اضغط على أي نقطة في المنحنى.',
        }
      }
    >
      <div className="flex flex-wrap items-center gap-3">
        <span className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-mist-500">Time quantum q</span>
        <div className="flex items-center gap-1">
          <button type="button" className="icon-btn !h-8 !w-8" aria-label="Smaller quantum" onClick={() => setQ((value) => Math.max(1, value - 1))} disabled={q <= 1}>
            <Minus className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="w-10 text-center font-display text-[1.6rem] font-bold text-mist-50" aria-live="polite">{q}</span>
          <button type="button" className="icon-btn !h-8 !w-8" aria-label="Larger quantum" onClick={() => setQ((value) => Math.min(12, value + 1))} disabled={q >= 12}>
            <Plus className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <button
          type="button"
          aria-pressed={cs === 1}
          onClick={() => setCs((prev) => (prev === 0 ? 1 : 0))}
          className={cn(
            'rounded-lg border px-2.5 py-1 font-mono text-[0.76rem] font-semibold transition-all',
            cs === 1
              ? 'border-rose-neon bg-rose-neon/15 text-rose-neon'
              : 'border-line bg-ink-850 text-mist-300 hover:border-cyan-neon/50',
          )}
        >
          CS overhead = {cs}
        </button>
        <div className="ms-auto flex flex-wrap gap-2 font-mono text-[0.76rem]">
          <span className="rounded-lg border border-line bg-ink-850 px-2.5 py-1 text-mist-300">
            avg TAT <strong className="text-cyan-neon">{fmt(result.avgTurnaround)}</strong>
          </span>
          <span className="rounded-lg border border-line bg-ink-850 px-2.5 py-1 text-mist-300">
            CPU util <strong className={cn(result.cpuUtilization < 70 ? 'text-rose-neon' : 'text-teal-neon')}>{fmt(result.cpuUtilization, 0)}%</strong>
          </span>
          <span className="rounded-lg border border-line bg-ink-850 px-2.5 py-1 text-mist-300">
            ≤ q <strong className={cn(shorterPct >= 75 ? 'text-teal-neon' : 'text-amber-neon')}>{shorterPct}%</strong>
          </span>
        </div>
      </div>

      {/* Dr. Wassif's ceil(Bi/Q) occurrence check */}
      <div className="mt-2.5 flex flex-wrap items-center gap-1.5 font-mono text-[0.72rem]" dir="ltr">
        <span className="text-mist-400">Occurrences ⌈Bi / q⌉:</span>
        {procs.map((p) => (
          <span key={p.id} className="rounded-md border border-line bg-ink-950/50 px-2 py-0.5 text-mist-200">
            {p.id} ({p.burst}): <strong className="text-violet-neon">{Math.ceil(p.burst / q)}×</strong>
          </span>
        ))}
      </div>

      <div className="mt-3">
        <p className="mb-1.5 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-mist-500">
          P1 = 6, P2 = 3, P3 = 1, P4 = 7 · RR (q = {q}{cs ? ', CS = 1' : ''})
        </p>
        <GanttChart slices={result.slices} order={procs.map((proc) => proc.id)} label={`Round robin, q = ${q}`} />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <div dir="ltr">
          <p
            className={cn('mb-1.5 text-mist-400', isArabic ? 'text-[0.78rem] font-semibold' : 'font-mono text-[0.68rem] uppercase tracking-[0.12em] text-mist-500')}
            lang={isArabic ? 'ar' : undefined}
            dir={isArabic ? 'rtl' : undefined}
          >
            {isArabic ? 'متوسط الـ Turnaround مقابل q (من 1 إلى 12)' : 'Average turnaround vs q (1–12)'}
          </p>
          <svg viewBox="0 0 560 180" className="mx-auto block w-full max-w-[31rem]" role="group" aria-label={`Average turnaround for q = 1 to 12: ${curve.map((v) => fmt(v)).join(', ')}`}>
            {yTicks.map((v, idx) => (
              <g key={idx}>
                <line x1={44} x2={544} y1={Y(v)} y2={Y(v)} strokeWidth={1} style={{ stroke: 'var(--color-line-soft)' }} />
                <text x={36} y={Y(v) + 4} textAnchor="end" fontSize="10.5" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-500)' }}>{fmt(v, 1)}</text>
              </g>
            ))}
            <path d={curve.map((v, i) => `${i ? 'L' : 'M'} ${X(QS[i])} ${Y(v)}`).join(' ')} fill="none" strokeWidth={2.6} style={{ stroke: 'var(--color-cyan-neon)' }} />
            <text x={X(9.5)} y={Y(curve[7]!) - 12} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-400)' }}>
              FCFS plateau (q ≥ 7)
            </text>
            {curve.map((v, i) => (
              <g
                key={i}
                role="button"
                tabIndex={0}
                aria-pressed={QS[i] === q}
                aria-label={`Set quantum q = ${QS[i]}, average turnaround ${fmt(v)}`}
                onClick={() => setQ(QS[i]!)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    setQ(QS[i]!)
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                <circle cx={X(QS[i]!)} cy={Y(v)} r={12} fill="transparent" />
                <circle cx={X(QS[i]!)} cy={Y(v)} r={QS[i] === q ? 7 : 4.2} strokeWidth={2} style={{ fill: QS[i] === q ? 'var(--color-amber-neon)' : 'var(--color-ink-900)', stroke: 'var(--color-cyan-neon)' }} />
                <text x={X(QS[i]!)} y={172} textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" style={{ fill: QS[i] === q ? 'var(--color-mist-50)' : 'var(--color-mist-500)' }}>{QS[i]}</text>
              </g>
            ))}
          </svg>
          <BilingualProse
            text={{
              en: 'Turnaround does not improve monotonically with `q` — it zig-zags before flattening at FCFS (`q ≥ max burst`).',
              ar: 'لا يتحسن متوسط الـ `turnaround` تدريجيًا بزيادة `q` — بل يتذبذب قبل أن يثبت عند مستوى `FCFS` (`q ≥ max burst`).',
            }}
            className="mt-1 text-[0.78rem] text-mist-400"
          />
        </div>

        <div dir="ltr">
          <p
            className={cn('mb-1.5 text-mist-400', isArabic ? 'text-[0.78rem] font-semibold' : 'font-mono text-[0.68rem] uppercase tracking-[0.12em] text-mist-500')}
            lang={isArabic ? 'ar' : undefined}
            dir={isArabic ? 'rtl' : undefined}
          >
            {isArabic ? 'عملية واحدة طولها 10 وحدات' : 'One process of 10 time units'}
          </p>
          <div className="flex h-10 overflow-hidden rounded-lg border border-line" role="img" aria-label={`${pieces} pieces, ${switches} context switches`}>
            {Array.from({ length: pieces }, (_, i) => {
              const len = Math.min(q, 10 - i * q)
              return (
                <div key={i} className={cn('flex items-center justify-center border-r border-ink-950 font-mono text-[0.7rem] font-bold last:border-r-0', i % 2 ? 'bg-violet-neon/25 text-violet-neon' : 'bg-cyan-neon/25 text-cyan-neon')} style={{ width: `${len * 10}%` }}>
                  {len >= 1 && pieces <= 10 ? len : ''}
                </div>
              )
            })}
          </div>
          <div className="mt-2 grid grid-cols-3 gap-1.5 text-center font-mono text-[0.76rem]">
            {[12, 6, 1].map((value) => (
              <button key={value} type="button" onClick={() => setQ(value)} className={cn('rounded-lg border px-2 py-1.5', value === q ? 'border-amber-neon bg-amber-neon/12 text-mist-50' : 'border-line bg-ink-850 text-mist-300')}>
                q = {value} → {Math.ceil(10 / value) - 1} switches
              </button>
            ))}
          </div>
          <BilingualProse
            text={{
              en: `\`q = ${q}\`: a 10-unit process splits into \`⌈10/${q}⌉ = ${pieces}\` slice${pieces === 1 ? '' : 's'} → **${switches}** context switch${switches === 1 ? '' : 'es'}.`,
              ar: `عند \`q = ${q}\`: تنقسم العملية ذات الـ 10 وحدات إلى \`⌈10/${q}⌉ = ${pieces}\` شرائح، أي **${switches}** تبديل سياق (\`context switches\`).`,
            }}
            className="mt-2 text-[0.82rem] text-mist-300"
          />
        </div>
      </div>

      <div className="mt-3 rounded-xl border border-line bg-ink-850 p-3.5" aria-live="polite">
        <BilingualProse text={verdict} className="text-[0.92rem]" />
      </div>
    </VisualFrame>
  )
}
