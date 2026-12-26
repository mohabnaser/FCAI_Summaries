import { useState } from 'react'
import type { LText } from '../../../types'
import { useLanguage } from '../../../context/LanguageContext'
import { BilingualProse } from '../../ui/Text'
import { cn } from '../../../lib/cn'
import { VisualFrame } from '../VisualFrame'

type Kind = 'io' | 'cpu' | 'overlap'

/** Burst-duration histogram, read off the lecture's frequency curve (ms → frequency). */
const curve: Array<[number, number]> = [
  [0, 18], [1, 95], [2, 152], [3, 130], [4, 82], [5, 48], [6, 30], [7, 21], [8, 15], [10, 11], [12, 9], [16, 6], [20, 5], [24, 4], [28, 3], [32, 2], [36, 2], [40, 1],
]

/** One program as an alternating sequence of CPU and I/O bursts (time units). */
const programs: Record<'io' | 'cpu', { label: string; labelAr: string; bursts: Array<{ type: 'cpu' | 'io'; length: number }>; note: LText }> = {
  io: {
    label: 'I/O-bound program',
    labelAr: 'برنامج I/O-bound',
    bursts: [
      { type: 'cpu', length: 1 }, { type: 'io', length: 4 }, { type: 'cpu', length: 2 }, { type: 'io', length: 5 },
      { type: 'cpu', length: 1 }, { type: 'io', length: 4 }, { type: 'cpu', length: 1 }, { type: 'io', length: 5 },
      { type: 'cpu', length: 2 }, { type: 'io', length: 4 }, { type: 'cpu', length: 1 },
    ],
    note: {
      en: 'An **I/O-bound** program spends most of its time waiting for I/O, so it has **many very short CPU bursts** — creating the tall peak on the left of the histogram.',
      ar: 'يقضي البرنامج الـ `I/O-bound` معظم وقته في انتظار I/O، فيمتلك **عددًا كبيرًا من الـ `CPU bursts` القصيرة جدًا** — مما يكوّن القمة العالية يسار الرسم.',
    },
  },
  cpu: {
    label: 'CPU-bound program',
    labelAr: 'برنامج CPU-bound',
    bursts: [
      { type: 'cpu', length: 12 }, { type: 'io', length: 2 }, { type: 'cpu', length: 14 }, { type: 'io', length: 2 }, { type: 'cpu', length: 6 },
    ],
    note: {
      en: 'A **CPU-bound** program performs long computations with **a few very long CPU bursts** — forming the thin tail on the right of the histogram.',
      ar: 'ينفّذ البرنامج الـ `CPU-bound` حسابات مطوّلة بـ **عدد قليل من الـ `CPU bursts` الطويلة جدًا** — مما يكوّن الذيل الرفيع يمين الرسم.',
    },
  },
}

const overlapNote: LText = {
  en: '**Why CPU scheduling matters (multiprogramming):** While Process A waits in an I/O burst, the scheduler switches the CPU to Process B (and vice versa) — raising CPU utilization from ~27% to nearly **100%**.',
  ar: '**أهمية جدولة المعالج (multiprogramming):** بينما تنتظر العملية `A` انتهاء الـ I/O، يسلّم الـ scheduler المعالج للعملية `B` (والعكس) — ليرتفع استغلال الـ CPU من ~27% إلى نحو **100%**.',
}

const X = (ms: number) => 44 + (ms / 40) * 520
const Y = (freq: number) => 196 - (freq / 160) * 170

export function CpuIoBurstsVisual({ title, hint }: { title: LText; hint?: LText }) {
  const { isArabic } = useLanguage()
  const [kind, setKind] = useState<Kind>('io')
  const program = kind === 'cpu' ? programs.cpu : programs.io
  const total = program.bursts.reduce((sum, burst) => sum + burst.length, 0)
  const path = curve.map(([ms, freq], index) => `${index ? 'L' : 'M'} ${X(ms).toFixed(1)} ${Y(freq).toFixed(1)}`).join(' ')
  const highlight = kind === 'cpu' ? { from: 8, to: 40 } : { from: 0, to: 8 }

  return (
    <VisualFrame
      title={title}
      hint={
        hint ?? {
          en: 'Compare I/O-bound vs CPU-bound burst patterns, or view multiprogramming CPU overlap.',
          ar: 'قارن بين نمط `I/O-bound` و `CPU-bound`، أو اعرض تداخل العمليات في الـ multiprogramming.',
        }
      }
    >
      <div dir="ltr" className="rounded-xl border border-line-soft/70 bg-ink-950/35 px-3 py-2.5">
        <svg viewBox="0 0 580 228" className="mx-auto block w-full max-w-[33rem]" role="img" aria-label="Histogram of CPU-burst durations: very many short bursts, few long ones">
          <rect
            x={X(highlight.from)}
            y={22}
            width={X(highlight.to) - X(highlight.from)}
            height={174}
            rx={6}
            style={{ fill: kind === 'cpu' ? 'color-mix(in srgb, var(--color-amber-neon) 10%, transparent)' : 'color-mix(in srgb, var(--color-cyan-neon) 10%, transparent)', transition: 'all 300ms ease' }}
          />
          {[0, 40, 80, 120, 160].map((freq) => (
            <g key={freq}>
              <line x1={44} x2={564} y1={Y(freq)} y2={Y(freq)} strokeWidth={1} style={{ stroke: 'var(--color-line-soft)' }} />
              <text x={36} y={Y(freq) + 4} textAnchor="end" fontSize="11" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-500)' }}>
                {freq}
              </text>
            </g>
          ))}
          {[0, 8, 16, 24, 32, 40].map((ms) => (
            <text key={ms} x={X(ms)} y={214} textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-500)' }}>
              {ms}
            </text>
          ))}
          <text x={564} y={226} textAnchor="end" fontSize="11" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-400)' }}>
            burst duration (ms)
          </text>
          <text x={8} y={14} fontSize="11" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-400)' }}>
            frequency
          </text>
          <path d={path} fill="none" strokeWidth={3} strokeLinejoin="round" style={{ stroke: 'var(--color-cyan-neon)' }} />
          <text x={X(3) + 14} y={Y(150)} fontSize="12" fontWeight={700} fontFamily="var(--font-sans)" style={{ fill: 'var(--color-mist-100)' }}>
            many short bursts
          </text>
          <text x={X(26)} y={Y(26)} textAnchor="middle" fontSize="12" fontWeight={700} fontFamily="var(--font-sans)" style={{ fill: 'var(--color-mist-300)' }}>
            few long bursts
          </text>
        </svg>
      </div>

      <div className="mt-3 grid gap-2 sm:grid-cols-3" role="radiogroup" aria-label="Program pattern">
        {(
          [
            { id: 'io' as const, en: programs.io.label, ar: programs.io.labelAr },
            { id: 'cpu' as const, en: programs.cpu.label, ar: programs.cpu.labelAr },
            { id: 'overlap' as const, en: 'Multiprogramming Overlap', ar: 'تداخل الـ Multiprogramming' },
          ] as const
        ).map((entry) => (
          <button
            key={entry.id}
            type="button"
            role="radio"
            aria-checked={entry.id === kind}
            onClick={() => setKind(entry.id)}
            className={cn(
              'rounded-xl border px-3 py-2 text-left text-[0.84rem] transition-all',
              entry.id === kind ? 'border-cyan-neon bg-cyan-neon/12 text-mist-50' : 'border-line bg-ink-850 text-mist-300 hover:border-cyan-neon/50',
            )}
          >
            <span className="block font-semibold">{entry.en}</span>
            {isArabic ? (
              <span className="mt-0.5 block text-[0.74rem] text-mist-400" lang="ar" dir="rtl">
                {entry.ar}
              </span>
            ) : null}
          </button>
        ))}
      </div>

      {kind === 'overlap' ? (
        <div className="mt-3 space-y-2" dir="ltr">
          {[
            { name: 'Process A', slots: [{ t: 'cpu', w: 20 }, { t: 'io', w: 30 }, { t: 'cpu', w: 20 }, { t: 'io', w: 30 }], color: 'bg-cyan-neon/30 text-cyan-neon' },
            { name: 'Process B', slots: [{ t: 'wait', w: 20 }, { t: 'cpu', w: 30 }, { t: 'io', w: 20 }, { t: 'cpu', w: 30 }], color: 'bg-teal-neon/30 text-teal-neon' },
          ].map((row) => (
            <div key={row.name} className="flex items-center gap-2">
              <span className="w-20 flex-none font-mono text-[0.74rem] font-bold text-mist-300">{row.name}</span>
              <div className="flex h-8 flex-1 overflow-hidden rounded-lg border border-line">
                {row.slots.map((slot, i) => (
                  <div
                    key={i}
                    className={cn(
                      'flex items-center justify-center border-r border-ink-950/60 font-mono text-[0.68rem] font-bold last:border-r-0',
                      slot.t === 'cpu'
                        ? row.color
                        : slot.t === 'io'
                          ? 'bg-[repeating-linear-gradient(135deg,transparent_0_6px,rgba(255,255,255,0.07)_6px_8px)] text-mist-400'
                          : 'bg-ink-950/50 text-mist-500',
                    )}
                    style={{ width: `${slot.w}%` }}
                  >
                    {slot.t === 'cpu' ? 'CPU' : slot.t === 'io' ? 'I/O wait' : 'ready'}
                  </div>
                ))}
              </div>
            </div>
          ))}
          <p className="font-mono text-[0.74rem] text-teal-neon">
            CPU stays ~100% busy: Process B executes while Process A waits on I/O.
          </p>
        </div>
      ) : (
        <div className="mt-3" dir="ltr">
          <div className="flex h-10 overflow-hidden rounded-lg border border-line" role="img" aria-label={`${program.label}: ${program.bursts.map((burst) => `${burst.type.toUpperCase()} ${burst.length}`).join(', ')}`}>
            {program.bursts.map((burst, index) => {
              const widthPct = (burst.length / total) * 100
              const showFullLabel = widthPct >= 7
              return (
                <div
                  key={index}
                  title={`${burst.type === 'cpu' ? 'CPU burst' : 'I/O burst'}: ${burst.length} ms`}
                  className={cn(
                    'flex items-center justify-center overflow-hidden border-r border-ink-950/60 font-mono text-[0.68rem] font-bold last:border-r-0',
                    burst.type === 'cpu'
                      ? 'bg-cyan-neon/30 text-cyan-neon'
                      : 'bg-[repeating-linear-gradient(135deg,transparent_0_6px,rgba(255,255,255,0.07)_6px_8px)] text-mist-500',
                  )}
                  style={{ width: `${widthPct}%` }}
                >
                  {showFullLabel ? (burst.type === 'cpu' ? 'CPU' : 'I/O') : burst.type === 'cpu' ? 'C' : ''}
                </div>
              )
            })}
          </div>
          <div className="mt-1.5 flex flex-wrap gap-3 text-[0.74rem] text-mist-400">
            <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-4 rounded-sm bg-cyan-neon/40" aria-hidden="true" /> CPU burst</span>
            <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-4 rounded-sm border border-line bg-ink-800" aria-hidden="true" /> I/O burst (waiting)</span>
            <span>{program.bursts.filter((burst) => burst.type === 'cpu').length} CPU bursts</span>
          </div>
        </div>
      )}

      <div className="mt-3 rounded-xl border border-line bg-ink-850 p-3.5" aria-live="polite">
        <BilingualProse text={kind === 'overlap' ? overlapNote : program.note} className="text-[0.92rem]" />
      </div>
    </VisualFrame>
  )
}
