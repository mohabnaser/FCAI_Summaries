import { useState } from 'react'
import type { LText } from '../../../types'
import { fmt, predictBursts } from '../../../lib/scheduling'
import { useLanguage } from '../../../context/LanguageContext'
import { BilingualProse } from '../../ui/Text'
import { cn } from '../../../lib/cn'
import { VisualFrame } from '../VisualFrame'

const ALPHAS = [0, 0.25, 0.5, 0.75, 1]
const DEFAULT_BURSTS = [6, 4, 6, 4, 13, 13, 13]

const alphaNote: Record<string, LText> = {
  '0': {
    en: '**α = 0:** `τ(n+1) = τ(n)`. Recent history does not count — the guess stays fixed at `τ0`.',
    ar: '**`α = 0`:** تصبح المعادلة `τ(n+1) = τ(n)`. لا يُحتسب التاريخ القريب — ويبقى التوقع ثابتًا عند `τ0`.',
  },
  '1': {
    en: '**α = 1:** `τ(n+1) = t(n)`. Only the actual last CPU burst counts — the guess mirrors it one step later.',
    ar: '**`α = 1`:** تصبح المعادلة `τ(n+1) = t(n)`. يعتمد التوقع على آخر CPU burst فعلي فقط وينسخه متأخرًا خطوة واحدة.',
  },
  mid: {
    en: 'Between 0 and 1, older bursts keep shrinking geometrically by `(1 − α)^j·α` because both `α ≤ 1` and `(1 − α) ≤ 1`. At `α = ½`, predictions react quickly while smoothing spikes.',
    ar: 'بين 0 و 1 تتناقص أوزان الـ bursts الأقدم أسيًا بالمعامل `(1 − α)^j·α` لأن `α ≤ 1` و `(1 − α) ≤ 1`. وعند `α = ½` يتجاوب التوقع بسرعة مع الحفاظ على السلاسة.',
  },
}

export function BurstPredictorVisual({ title, hint }: { title: LText; hint?: LText }) {
  const { isArabic } = useLanguage()
  const [alpha, setAlpha] = useState(0.5)
  const [tau0, setTau0] = useState(10)
  const [bursts, setBursts] = useState(DEFAULT_BURSTS)
  const [focus, setFocus] = useState(1)
  const guesses = predictBursts(bursts, alpha, tau0)
  const n = bursts.length
  const peak = Math.max(14, ...bursts, ...guesses, tau0)
  const yStep = peak <= 16 ? 4 : peak <= 25 ? 5 : 10
  const yMax = Math.ceil(peak / yStep) * yStep
  const yTicks = Array.from({ length: Math.floor(yMax / yStep) + 1 }, (_, i) => i * yStep)

  const plotLeft = 42
  const plotRight = 564
  const plotW = plotRight - plotLeft
  const colW = plotW / (n + 1)
  const X = (i: number) => plotLeft + i * colW
  const Y = (v: number) => 180 - (v / yMax) * 158
  const step = bursts.flatMap((burst, i) => [`${i ? 'L' : 'M'} ${X(i)} ${Y(burst)}`, `L ${X(i + 1)} ${Y(burst)}`]).join(' ')
  const guessPath = guesses.slice(0, n + 1).map((guess, i) => `${i ? 'L' : 'M'} ${X(i) + colW / 2} ${Y(guess)}`).join(' ')
  const f = Math.min(Math.max(0, focus), n)
  const note = alpha === 0 ? alphaNote['0'] : alpha === 1 ? alphaNote['1'] : alphaNote.mid

  // Expanded weights for the 4 most recent actual bursts + initial τ0 residual
  const weights = [
    { label: 't(n)', w: alpha },
    { label: 't(n−1)', w: (1 - alpha) * alpha },
    { label: 't(n−2)', w: (1 - alpha) ** 2 * alpha },
    { label: 't(n−3)', w: (1 - alpha) ** 3 * alpha },
    { label: 'older + τ0', w: (1 - alpha) ** 4 },
  ]

  return (
    <VisualFrame
      title={title}
      hint={
        hint ?? {
          en: 'Change α, edit any burst, or click any τ column to inspect how its prediction is calculated.',
          ar: 'غيّر `α` أو عدّل أي `burst` أو اضغط على أي عمود `τ` لمراجعة حساب توقعه.',
        }
      }
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[0.78rem] font-semibold tracking-[0.06em] text-mist-400">α</span>
        <div role="radiogroup" aria-label="Alpha" className="flex flex-wrap gap-1.5">
          {ALPHAS.map((value) => (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={value === alpha}
              onClick={() => setAlpha(value)}
              className={cn(
                'rounded-lg border px-2.5 py-1 font-mono text-[0.82rem] font-semibold transition-all',
                value === alpha ? 'border-cyan-neon bg-cyan-neon/15 text-mist-50' : 'border-line bg-ink-850 text-mist-300 hover:border-cyan-neon/50',
              )}
            >
              {value === 0.5 ? '½' : value}
            </button>
          ))}
        </div>
        <label className="ms-auto flex items-center gap-1.5 text-[0.8rem] text-mist-400">
          τ0 =
          <input
            type="number"
            min={0}
            max={30}
            value={tau0}
            onChange={(event) => {
              const raw = event.target.value
              if (raw === '') return
              const parsed = Number(raw)
              if (Number.isFinite(parsed)) setTau0(Math.max(0, Math.min(30, parsed)))
            }}
            className="w-14 rounded-md border border-line bg-ink-950/60 px-1.5 py-1 text-center font-mono text-mist-50"
            aria-label="Initial guess tau zero"
          />
        </label>
      </div>

      <div dir="ltr" className="mt-3 rounded-xl border border-line-soft/70 bg-ink-950/35 px-3 py-2.5">
        <svg viewBox="0 0 580 212" className="mx-auto block w-full max-w-[33rem]" role="img" aria-label={`Actual bursts ${bursts.join(', ')}; guesses ${guesses.map((g) => fmt(g)).join(', ')}`}>
          {yTicks.map((v) => (
            <g key={v}>
              <line x1={plotLeft} x2={plotRight} y1={Y(v)} y2={Y(v)} strokeWidth={1} style={{ stroke: 'var(--color-line-soft)' }} />
              <text x={plotLeft - 8} y={Y(v) + 4} textAnchor="end" fontSize="11" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-500)' }}>{v}</text>
            </g>
          ))}
          {guesses.slice(0, n + 1).map((_, i) => (
            <rect
              key={i}
              x={X(i)}
              y={14}
              width={colW}
              height={170}
              onClick={() => setFocus(i)}
              style={{ fill: i === f ? 'color-mix(in srgb, var(--color-cyan-neon) 10%, transparent)' : 'transparent', cursor: 'pointer' }}
            />
          ))}
          <path d={step} fill="none" strokeWidth={2.4} style={{ stroke: 'var(--color-mist-200)' }} />
          <path d={guessPath} fill="none" strokeWidth={3} strokeLinejoin="round" style={{ stroke: 'var(--color-cyan-neon)' }} />
          {guesses.slice(0, n + 1).map((guess, i) => (
            <g key={i}>
              {i === f ? (
                <circle cx={X(i) + colW / 2} cy={Y(guess)} r={8} fill="none" strokeWidth={1.8} style={{ stroke: 'var(--color-cyan-neon)', opacity: 0.7 }} />
              ) : null}
              <circle cx={X(i) + colW / 2} cy={Y(guess)} r={4.2} style={{ fill: 'var(--color-cyan-neon)' }} />
              <text
                x={X(i) + colW / 2}
                y={197}
                textAnchor="middle"
                fontSize="10"
                fontFamily="var(--font-mono)"
                style={{ fill: i === f ? 'var(--color-cyan-neon)' : 'var(--color-mist-500)' }}
              >
                τ{i}
              </text>
            </g>
          ))}
          <text x={plotRight} y={209} textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-400)' }}>time →</text>
        </svg>
      </div>
      <div className="mt-2 flex flex-wrap justify-center gap-4 text-[0.74rem] text-mist-400" dir="ltr">
        <span className="inline-flex items-center gap-1.5"><span className="h-0.5 w-5 bg-mist-200" aria-hidden="true" /> actual CPU burst t(i)</span>
        <span className="inline-flex items-center gap-1.5"><span className="h-0.5 w-5 bg-cyan-neon" aria-hidden="true" /> guess τ(i)</span>
      </div>

      {/* Exponential decay weights bar strip */}
      <div className="mt-3 rounded-xl border border-line bg-ink-950/45 p-3" dir="ltr">
        <p className="font-mono text-[0.66rem] uppercase tracking-[0.12em] text-mist-400">
          {isArabic ? 'تلاشي أوزان التاريخ الأقدم · Exponential Weight Decay' : 'Exponential Weight Decay (Recent → Older History)'}
        </p>
        <div className="mt-2 grid grid-cols-5 gap-2">
          {weights.map((item) => (
            <div key={item.label} className="text-center font-mono text-[0.7rem]">
              <div className="mx-auto flex h-12 w-full items-end rounded bg-ink-900/80 p-1">
                <div
                  className="w-full rounded-sm bg-cyan-neon/75 transition-all duration-300"
                  style={{ height: `${Math.max(4, Math.round(item.w * 100))}%` }}
                />
              </div>
              <span className="mt-1 block font-bold text-mist-200">{Math.round(item.w * 100)}%</span>
              <span className="block text-[0.64rem] text-mist-500">{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 overflow-x-auto rounded-xl border border-line" dir="ltr">
        <table className="w-full min-w-[30rem] border-collapse text-center font-mono text-[0.84rem]">
          <tbody>
            <tr className="border-b border-line-soft">
              <th scope="row" className="bg-ink-800/80 px-2 py-1.5 text-left text-[0.72rem] text-mist-400">CPU burst (tᵢ)</th>
              {bursts.map((burst, i) => (
                <td key={i} className={cn('px-1 py-1', i + 1 === f && 'bg-cyan-neon/[0.08]')}>
                  <input
                    type="number"
                    min={1}
                    max={30}
                    value={burst}
                    aria-label={`Actual burst ${i}`}
                    onChange={(event) => {
                      const raw = event.target.value
                      if (raw === '') return
                      const parsed = Number(raw)
                      if (Number.isFinite(parsed)) {
                        const value = Math.max(1, Math.min(30, parsed))
                        setBursts((list) => list.map((b, j) => (j === i ? value : b)))
                      }
                    }}
                    className="w-11 rounded border border-line bg-ink-950/60 py-0.5 text-center text-mist-50"
                  />
                </td>
              ))}
              <td className="px-2 text-mist-500">…</td>
            </tr>
            <tr>
              <th scope="row" className="bg-ink-800/80 px-2 py-1.5 text-left text-[0.72rem] text-mist-400">“guess” (τᵢ)</th>
              {guesses.map((guess, i) => (
                <td key={i} className={cn('px-1 py-1.5 text-cyan-neon', i === f && 'bg-cyan-neon/[0.12] font-bold')}>
                  <button type="button" onClick={() => setFocus(i)} className="w-full">{fmt(guess)}</button>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      <div className="mt-3 rounded-xl border border-cyan-neon/25 bg-cyan-neon/[0.04] p-3.5 font-mono text-[0.86rem] text-mist-100" aria-live="polite" dir="ltr">
        {f === 0 ? (
          <>
            τ0 = <strong className="text-cyan-neon">{fmt(tau0)}</strong> (initial baseline guess before any burst completes)
          </>
        ) : (
          <>
            τ{f} = α·t{f - 1} + (1 − α)·τ{f - 1} = {alpha}·{bursts[f - 1]} + {fmt(1 - alpha)}·{fmt(guesses[f - 1])} ={' '}
            <strong className="text-cyan-neon">{fmt(guesses[f])}</strong>
          </>
        )}
      </div>
      <div className="mt-2 rounded-xl border border-line bg-ink-850 p-3.5">
        <BilingualProse text={note} className="text-[0.9rem]" />
      </div>
      <button type="button" className="btn btn-ghost btn-sm mt-3" onClick={() => { setBursts(DEFAULT_BURSTS); setTau0(10); setAlpha(0.5); setFocus(1) }}>
        {isArabic ? 'استعادة قيم المحاضرة · Reset' : 'Reset to lecture values'}
      </button>
    </VisualFrame>
  )
}
