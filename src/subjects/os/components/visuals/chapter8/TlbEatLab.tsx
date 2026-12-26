import { useState } from 'react'
import type { LText } from '../../../types'
import { useLanguage } from '../../../context/LanguageContext'
import { calcTlbEat } from '../../../lib/memory'
import { BilingualProse } from '../../ui/Text'
import { cn } from '../../../lib/cn'
import { VisualFrame } from '../VisualFrame'

export function TlbEatLabVisual({ title, hint }: { title: LText; hint?: LText }) {
  const { isArabic } = useLanguage()
  const [outcome, setOutcome] = useState<'hit' | 'miss'>('hit')
  const [alphaPct, setAlphaPct] = useState(80)
  const [memNs, setMemNs] = useState(100)
  const [tlbNs, setTlbNs] = useState(20)

  const alpha = alphaPct / 100
  const eat = calcTlbEat(alpha, memNs, tlbNs)
  const hitTime = memNs + tlbNs
  const missTime = 2 * memNs + tlbNs

  return (
    <VisualFrame
      title={title}
      hint={
        hint ?? {
          en: 'Toggle TLB Hit vs Miss on the hardware diagram, then slide α, m, and ε to compute Effective Access Time.',
          ar: 'بدّل بين TLB Hit و TLB Miss على الدائرة، ثم حرّك قيم `α` و `m` و `ε` لحساب زمن الوصول الفعلي `EAT`.',
        }
      }
    >
      <div className="grid gap-2 sm:grid-cols-2" role="radiogroup" aria-label="TLB outcome">
        {(
          [
            {
              id: 'hit' as const,
              en: `TLB Hit — 1 Memory Access (${hitTime} ns)`,
              ar: `TLB Hit — وصول واحد للذاكرة (${hitTime} ns)`,
            },
            {
              id: 'miss' as const,
              en: `TLB Miss — 2 Memory Accesses (${missTime} ns)`,
              ar: `TLB Miss — وصولان للذاكرة (${missTime} ns)`,
            },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            role="radio"
            aria-checked={outcome === item.id}
            onClick={() => setOutcome(item.id)}
            className={cn(
              'rounded-xl border px-3 py-2 text-left transition-all',
              outcome === item.id
                ? item.id === 'hit'
                  ? 'border-teal-neon bg-teal-neon/12 text-mist-50'
                  : 'border-amber-neon bg-amber-neon/12 text-mist-50'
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

      {/* TLB Hardware Flow SVG */}
      <div dir="ltr" className="mt-3 rounded-xl border border-line-soft bg-ink-950/45 p-2.5">
        <svg
          viewBox="0 0 600 185"
          className="mx-auto block w-full max-w-[34rem] select-none"
          role="img"
          aria-label="Paging hardware with TLB showing hit and miss translation paths"
        >
          <defs>
            <marker id="tlb-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 0 L 10 5 L 0 10 z" style={{ fill: 'var(--color-cyan-neon)' }} />
            </marker>
            <marker id="tlb-hit" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 0 L 10 5 L 0 10 z" style={{ fill: 'var(--color-teal-neon)' }} />
            </marker>
            <marker id="tlb-miss" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 0 L 10 5 L 0 10 z" style={{ fill: 'var(--color-amber-neon)' }} />
            </marker>
          </defs>

          {/* CPU (p, d) */}
          <rect x={12} y={54} width={86} height={54} rx={8} strokeWidth={1.6} style={{ fill: 'var(--color-ink-850)', stroke: 'var(--color-cyan-neon)' }} />
          <text x={55} y={74} textAnchor="middle" fontSize="11" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-50)' }}>CPU</text>
          <text x={55} y={94} textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-amber-neon)' }}>(p, d)</text>

          {/* TLB associative box */}
          <line x1={98} y1={72} x2={156} y2={42} strokeWidth={1.7} markerEnd="url(#tlb-arr)" style={{ stroke: 'var(--color-cyan-neon)' }} />
          <rect
            x={162}
            y={14}
            width={154}
            height={56}
            rx={8}
            strokeWidth={outcome === 'hit' ? 2.2 : 1.4}
            style={{
              fill: outcome === 'hit' ? 'color-mix(in srgb, var(--color-teal-neon) 16%, var(--color-ink-900))' : 'var(--color-ink-900)',
              stroke: outcome === 'hit' ? 'var(--color-teal-neon)' : 'var(--color-amber-neon)',
            }}
          />
          <text x={239} y={35} textAnchor="middle" fontSize="10.5" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-50)' }}>TLB (Parallel Lookup)</text>
          <text x={239} y={54} textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-300)' }}>Page # → Frame # (ε)</text>

          {/* Page Table in Main Memory */}
          <line
            x1={239}
            y1={70}
            x2={239}
            y2={112}
            strokeWidth={outcome === 'miss' ? 2.2 : 1.1}
            strokeDasharray={outcome === 'miss' ? undefined : '3 3'}
            markerEnd="url(#tlb-miss)"
            style={{ stroke: 'var(--color-amber-neon)', opacity: outcome === 'miss' ? 1 : 0.35 }}
          />
          <text x={248} y={96} fontSize="9.2" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-amber-neon)', opacity: outcome === 'miss' ? 1 : 0.4 }}>
            TLB Miss (+m)
          </text>
          <rect
            x={162}
            y={116}
            width={154}
            height={52}
            rx={8}
            strokeWidth={outcome === 'miss' ? 2.2 : 1.1}
            style={{
              fill: outcome === 'miss' ? 'color-mix(in srgb, var(--color-amber-neon) 16%, var(--color-ink-900))' : 'var(--color-ink-900)',
              stroke: outcome === 'miss' ? 'var(--color-amber-neon)' : 'var(--color-line)',
              opacity: outcome === 'miss' ? 1 : 0.45,
            }}
          />
          <text x={239} y={138} textAnchor="middle" fontSize="10" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-100)' }}>Page Table (in RAM)</text>
          <text x={239} y={155} textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-400)' }}>+ update TLB cache</text>

          {/* Hit path */}
          <line
            x1={316}
            y1={42}
            x2={456}
            y2={74}
            strokeWidth={outcome === 'hit' ? 2.4 : 1.1}
            strokeDasharray={outcome === 'hit' ? undefined : '3 3'}
            markerEnd="url(#tlb-hit)"
            style={{ stroke: 'var(--color-teal-neon)', opacity: outcome === 'hit' ? 1 : 0.35 }}
          />
          <text x={388} y={46} textAnchor="middle" fontSize="9.5" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-teal-neon)', opacity: outcome === 'hit' ? 1 : 0.4 }}>
            TLB Hit (f)
          </text>

          {/* Miss path to RAM */}
          <line
            x1={316}
            y1={142}
            x2={456}
            y2={100}
            strokeWidth={outcome === 'miss' ? 2.2 : 1.1}
            strokeDasharray={outcome === 'miss' ? undefined : '3 3'}
            markerEnd="url(#tlb-miss)"
            style={{ stroke: 'var(--color-amber-neon)', opacity: outcome === 'miss' ? 1 : 0.35 }}
          />

          {/* Physical Memory */}
          <rect x={462} y={52} width={126} height={68} rx={8} strokeWidth={2} style={{ fill: 'color-mix(in srgb, var(--color-cyan-neon) 12%, var(--color-ink-900))', stroke: 'var(--color-cyan-neon)' }} />
          <text x={525} y={76} textAnchor="middle" fontSize="10.5" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-50)' }}>Physical RAM</text>
          <text x={525} y={96} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-cyan-neon)' }}>(f, d) · +m</text>
          <text x={525} y={112} textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" style={{ fill: outcome === 'hit' ? 'var(--color-teal-neon)' : 'var(--color-amber-neon)' }}>
            Total = {outcome === 'hit' ? `${hitTime} ns` : `${missTime} ns`}
          </text>
        </svg>
      </div>

      {/* Live EAT Calculator */}
      <div className="mt-3 rounded-xl border border-line bg-ink-950/45 p-3.5" dir="ltr">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[0.76rem] text-mist-300">
            EAT = (m + ε)α + (2m + ε)(1 − α) = <strong className="text-cyan-neon">{eat.toFixed(1)} ns</strong>
          </span>
          <div className="flex gap-1.5">
            {[
              { label: 'α = 80% → 140 ns', a: 80, m: 100, e: 20 },
              { label: 'α = 99% → 121 ns', a: 99, m: 100, e: 20 },
            ].map((pr) => (
              <button
                key={pr.label}
                type="button"
                onClick={() => {
                  setAlphaPct(pr.a)
                  setMemNs(pr.m)
                  setTlbNs(pr.e)
                }}
                className={cn(
                  'rounded-md border px-2 py-0.5 font-mono text-[0.72rem]',
                  alphaPct === pr.a && memNs === pr.m && tlbNs === pr.e
                    ? 'border-cyan-neon bg-cyan-neon/15 font-bold text-mist-50'
                    : 'border-line bg-ink-900 text-mist-300 hover:border-cyan-neon/50',
                )}
              >
                {pr.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-3 font-mono text-[0.74rem]">
          <label className="block">
            <span className="text-mist-400"><strong className="text-mist-100">α</strong> · Hit ratio: <strong className="text-teal-neon">{alphaPct}%</strong></span>
            <input type="range" min={50} max={100} value={alphaPct} onChange={(e) => setAlphaPct(Number(e.target.value))} className="mt-1 w-full accent-teal-neon" />
          </label>
          <label className="block">
            <span className="text-mist-400"><strong className="text-mist-100">m</strong> · Memory time: <strong className="text-cyan-neon">{memNs} ns</strong></span>
            <input type="range" min={40} max={200} step={10} value={memNs} onChange={(e) => setMemNs(Number(e.target.value))} className="mt-1 w-full accent-cyan-neon" />
          </label>
          <label className="block">
            <span className="text-mist-400"><strong className="text-mist-100">ε</strong> · TLB lookup: <strong className="text-amber-neon">{tlbNs} ns</strong></span>
            <input type="range" min={5} max={40} step={5} value={tlbNs} onChange={(e) => setTlbNs(Number(e.target.value))} className="mt-1 w-full accent-amber-neon" />
          </label>
        </div>
      </div>

      <div className="mt-3 rounded-xl border border-line bg-ink-850 p-3.5">
        <BilingualProse
          text={{
            en: `Without a TLB, every access costs **2 memory accesses** (\`${2 * memNs} ns\`). With TLB hit ratio \`α = ${alphaPct}%\`, \`EAT = (${memNs}+${tlbNs})×${alpha.toFixed(2)} + (${2 * memNs}+${tlbNs})×${(1 - alpha).toFixed(2)} = ${eat.toFixed(1)} ns\`.`,
            ar: `بدون الـ TLB يحتاج كل وصول **وصولين للذاكرة** (\`${2 * memNs} ns\`). أما مع نسبة إصابة \`α = ${alphaPct}%\` فينخفض زمن الوصول الفعلي إلى **\`${eat.toFixed(1)} ns\`** فقط!`,
          }}
          className="text-[0.88rem]"
        />
      </div>
    </VisualFrame>
  )
}
