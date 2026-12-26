import { useState } from 'react'
import type { LText } from '../../../types'
import { useLanguage } from '../../../context/LanguageContext'
import { computeWorkingSet } from '../../../lib/memory'
import { BilingualProse } from '../../ui/Text'
import { cn } from '../../../lib/cn'
import { VisualFrame } from '../VisualFrame'

type Tab = 'thrashing' | 'workingset'

const WS_REF = [2, 6, 1, 5, 7, 7, 7, 7, 5, 1, 6, 2, 3, 4, 1, 2, 3, 4, 4, 4, 3, 4, 3, 4, 4, 4]

// Smooth CPU utilization curve rising to peak at deg = 6 then collapsing into thrashing
const CURVE_POINTS: Array<[number, number]> = [
  [1, 28],
  [2, 50],
  [3, 68],
  [4, 80],
  [5, 88],
  [6, 92],
  [7, 62],
  [8, 30],
  [9, 14],
  [10, 7],
]

export function ThrashingWorkingSetVisual({ title, hint }: { title: LText; hint?: LText }) {
  const { isArabic } = useLanguage()
  const [tab, setTab] = useState<Tab>('thrashing')
  const [deg, setDeg] = useState(6)

  const [endIdx, setEndIdx] = useState(9) // t1 = index 9 -> {1,2,5,6,7} (WSS = 5)
  const [delta, setDelta] = useState(10)

  const X = (d: number) => 46 + ((d - 1) / 9) * 488
  const Y = (u: number) => 160 - (u / 100) * 132
  const curvePath = CURVE_POINTS.map(([d, u], i) => `${i ? 'L' : 'M'} ${X(d).toFixed(1)} ${Y(u).toFixed(1)}`).join(' ')
  const curUtil = CURVE_POINTS[deg - 1]![1]
  const thrashing = deg >= 7

  const ws = computeWorkingSet(WS_REF, endIdx, delta)
  const pffState = thrashing ? 'high' : deg <= 2 ? 'low' : 'ok'

  return (
    <VisualFrame
      title={title}
      hint={
        hint ?? {
          en: 'Drag the multiprogramming slider past the peak to trigger Thrashing, or slide the Working-Set window Δ.',
          ar: 'حرّك مؤشر تعدد البرامج بعد القمة لترى انهيار الـ `Thrashing`، أو حرّك نافذة الـ `Working Set (Δ)`.',
        }
      }
    >
      <div className="grid gap-2 sm:grid-cols-2" role="tablist" aria-label="Thrashing and working set tabs">
        {(
          [
            { id: 'thrashing' as const, en: 'Thrashing Curve & PFF Bounds', ar: 'منحنى الـ Thrashing وحدود PFF' },
            { id: 'workingset' as const, en: 'Working-Set Window (Δ) Explorer', ar: 'مستكشف نافذة الـ Working Set (Δ)' },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            onClick={() => setTab(item.id)}
            className={cn(
              'rounded-xl border px-3 py-2 text-left transition-all',
              tab === item.id
                ? 'border-cyan-neon bg-cyan-neon/12 text-mist-50'
                : 'border-line bg-ink-850 text-mist-300 hover:border-cyan-neon/50',
            )}
          >
            <span className="block text-[0.84rem] font-semibold">{item.en}</span>
            {isArabic ? (
              <span className="mt-0.5 block text-[0.74rem] text-mist-400" lang="ar" dir="rtl">
                {item.ar}
              </span>
            ) : null}
          </button>
        ))}
      </div>

      {tab === 'thrashing' ? (
        <div className="mt-4 space-y-3">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[0.76rem]" dir="ltr">
            <label className="flex items-center gap-2 text-mist-300">
              Degree of multiprogramming: <strong className={thrashing ? 'text-rose-neon' : 'text-teal-neon'}>{deg} processes</strong>
              <input type="range" min={1} max={10} value={deg} onChange={(e) => setDeg(Number(e.target.value))} className="w-36 accent-cyan-neon" />
            </label>
            <span className={cn('ms-auto rounded-lg border px-2.5 py-1 font-bold', thrashing ? 'border-rose-neon bg-rose-neon/15 text-rose-neon' : 'border-teal-neon/50 bg-teal-neon/10 text-teal-neon')}>
              CPU util: {curUtil}% · {thrashing ? 'THRASHING (D > m)!' : 'Healthy (D ≤ m)'}
            </span>
          </div>

          <div dir="ltr" className="rounded-xl border border-line-soft bg-ink-950/50 p-2.5">
            <svg viewBox="0 0 560 190" className="mx-auto block w-full max-w-[33rem] select-none" role="img" aria-label="CPU utilization versus degree of multiprogramming showing thrashing drop">
              {/* Thrashing zone shading */}
              <rect x={X(6.4)} y={22} width={X(10) - X(6.4) + 12} height={138} rx={6} style={{ fill: 'color-mix(in srgb, var(--color-rose-neon) 10%, transparent)' }} />
              <text x={(X(6.6) + X(10)) / 2} y={40} textAnchor="middle" fontSize="10.5" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-rose-neon)' }}>
                THRASHING ZONE (D &gt; m)
              </text>

              {/* Axes */}
              <line x1={46} x2={540} y1={160} y2={160} strokeWidth={1.3} style={{ stroke: 'var(--color-line)' }} />
              <line x1={46} x2={46} y1={22} y2={160} strokeWidth={1.3} style={{ stroke: 'var(--color-line)' }} />
              <text x={14} y={16} fontSize="10" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-400)' }}>CPU util %</text>
              <text x={540} y={182} textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-400)' }}>degree of multiprogramming →</text>

              {/* Curve */}
              <path d={curvePath} fill="none" strokeWidth={2.8} strokeLinejoin="round" style={{ stroke: 'var(--color-cyan-neon)' }} />

              {/* Active point */}
              <circle
                cx={X(deg)}
                cy={Y(curUtil)}
                r={7}
                strokeWidth={2.2}
                style={{
                  fill: thrashing ? 'var(--color-rose-neon)' : 'var(--color-teal-neon)',
                  stroke: 'var(--color-mist-50)',
                }}
              />
            </svg>
          </div>

          <div className="rounded-xl border border-line bg-ink-850 p-3.5" aria-live="polite">
            <BilingualProse
              text={
                pffState === 'high'
                  ? {
                      en: '**Thrashing triggered (`D = Σ WSS_i > m`):** Processes spend more time paging than executing, so CPU utilization plunges! **Fix:** Reduce degree of multiprogramming (suspend/swap out a process) and raise frames for remaining processes (PFF above upper bound → allocate more frames).',
                      ar: '**حدوث الـ Thrashing (`D > m`):** تقضي العمليات وقتها في تبديل الصفحات بدل التنفيذ فتنهار كفاءة المعالج! **الحل:** تقليل تعدد البرامج عبر تعليق/إخراج عملية (`suspend / swap out`) وإعطاء إطاراتها لباقي العمليات.',
                    }
                  : pffState === 'low'
                    ? {
                        en: '**Low multiprogramming (PFF below lower bound):** Page-fault rate is very low and spare frames sit idle — the OS can remove excess frames from processes and safely admit more processes to raise CPU utilization.',
                        ar: '**تعدد برامج منخفض (PFF أقل من الحد الأدنى):** معدل أخطاء الصفحات منخفض جدًا وتوجد إطارات فائضة — يمكن تقليل إطارات العملية وإدخال عمليات جديدة لرفع استغلال المعالج.',
                      }
                    : {
                        en: '**Optimal operating window (`D ≤ m`):** Every running process holds its active **locality** in RAM, keeping page-fault frequency between the PFF lower and upper bounds with peak CPU utilization.',
                        ar: '**النطاق المثالي (`D ≤ m`):** تحتفظ كل عملية بمجموعة صفحاتها النشطة (**locality**) في الذاكرة، فيبقى معدل الأخطاء داخل حدود الـ `PFF` مع أقصى استغلال للمعالج.',
                      }
              }
              className="text-[0.88rem]"
            />
          </div>
        </div>
      ) : (
        <div className="mt-4 space-y-3" dir="ltr">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[0.75rem]">
            <button
              type="button"
              onClick={() => {
                setEndIdx(9)
                setDelta(10)
              }}
              className={cn(
                'rounded-lg border px-2.5 py-1 font-semibold',
                endIdx === 9 && delta === 10 ? 'border-cyan-neon bg-cyan-neon/15 text-mist-50' : 'border-line bg-ink-850 text-mist-300',
              )}
            >
              t1 (Δ = 10) → WSS = 5
            </button>
            <button
              type="button"
              onClick={() => {
                setEndIdx(25)
                setDelta(10)
              }}
              className={cn(
                'rounded-lg border px-2.5 py-1 font-semibold',
                endIdx === 25 && delta === 10 ? 'border-cyan-neon bg-cyan-neon/15 text-mist-50' : 'border-line bg-ink-850 text-mist-300',
              )}
            >
              t2 (Δ = 10) → WSS = 2
            </button>
            <label className="ms-auto flex items-center gap-2 text-mist-300">
              <span>Window <strong className="text-amber-neon">Δ = {delta}</strong></span>
              <input type="range" min={3} max={16} value={delta} onChange={(e) => setDelta(Number(e.target.value))} className="w-28 accent-amber-neon" />
            </label>
          </div>

          <div className="overflow-x-auto rounded-xl border border-line bg-ink-950/50 p-2.5">
            <div className="flex min-w-max gap-1 font-mono text-[0.76rem]">
              {WS_REF.map((page, idx) => {
                const inWindow = idx >= ws.startIndex && idx <= ws.endIndex
                const isEnd = idx === ws.endIndex
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setEndIdx(idx)}
                    className={cn(
                      'flex h-8 w-7 items-center justify-center rounded border font-bold transition-all',
                      isEnd
                        ? 'border-amber-neon bg-amber-neon/25 text-mist-50'
                        : inWindow
                          ? 'border-cyan-neon/60 bg-cyan-neon/15 text-cyan-neon'
                          : 'border-line-soft bg-ink-900 text-mist-500 hover:text-mist-200',
                    )}
                  >
                    {page}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 rounded-xl border border-line bg-ink-850 p-3.5 font-mono text-[0.8rem]">
            <span className="text-mist-300">
              WS(t) = <strong className="text-teal-neon">{`{ ${[...ws.pages].sort((a, b) => a - b).join(', ')} }`}</strong>
            </span>
            <span className="ms-auto rounded-md border border-cyan-neon/50 bg-cyan-neon/15 px-2.5 py-0.5 font-bold text-cyan-neon">
              WSS = {ws.wss} frames needed
            </span>
          </div>
        </div>
      )}
    </VisualFrame>
  )
}
