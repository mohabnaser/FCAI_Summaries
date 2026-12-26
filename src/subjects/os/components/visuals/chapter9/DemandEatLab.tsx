import { useState } from 'react'
import type { LText } from '../../../types'
import { calcDemandPagingEat } from '../../../lib/memory'
import { BilingualProse } from '../../ui/Text'
import { cn } from '../../../lib/cn'
import { VisualFrame } from '../VisualFrame'

const PRESETS = [
  { label: '1 in 1,000 (40× slower!)', denom: 1000, ma: 200, faultMs: 8 },
  { label: '1 in 10,000', denom: 10000, ma: 200, faultMs: 8 },
  { label: '1 in 400,000 (<10% loss)', denom: 400000, ma: 200, faultMs: 8 },
] as const

export function DemandEatLabVisual({ title, hint }: { title: LText; hint?: LText }) {
  const [denom, setDenom] = useState(1000)
  const [maNs, setMaNs] = useState(200)
  const [faultMs, setFaultMs] = useState(8)

  const p = 1 / denom
  const eatNs = calcDemandPagingEat(p, maNs, faultMs * 1_000_000)
  const slowdown = eatNs / maNs
  const pctDegradation = (slowdown - 1) * 100

  return (
    <VisualFrame
      title={title}
      hint={
        hint ?? {
          en: 'Test how even a tiny page-fault rate p multiplies Effective Access Time because disk reads cost milliseconds.',
          ar: 'لاحظ كيف يضاعف معدل أخطاء صفحات ضئيل `p` زمن الوصول الفعلي لأن قراءة القرص تُقاس بالمللي ثانية.',
        }
      }
    >
      <div className="flex flex-wrap gap-2" dir="ltr">
        {PRESETS.map((pr) => (
          <button
            key={pr.label}
            type="button"
            onClick={() => {
              setDenom(pr.denom)
              setMaNs(pr.ma)
              setFaultMs(pr.faultMs)
            }}
            className={cn(
              'rounded-lg border px-2.5 py-1 font-mono text-[0.74rem] font-semibold transition-all',
              denom === pr.denom && maNs === pr.ma && faultMs === pr.faultMs
                ? 'border-cyan-neon bg-cyan-neon/15 text-mist-50'
                : 'border-line bg-ink-850 text-mist-300 hover:border-cyan-neon/50',
            )}
          >
            {pr.label}
          </button>
        ))}
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-3 font-mono" dir="ltr">
        <div className="rounded-xl border border-line bg-ink-950/50 p-3">
          <p className="text-[0.68rem] uppercase text-mist-500">Memory Access (ma)</p>
          <p className="mt-1 text-[1.15rem] font-bold text-cyan-neon">{maNs} ns</p>
          <input type="range" min={100} max={400} step={50} value={maNs} onChange={(e) => setMaNs(Number(e.target.value))} className="mt-1.5 w-full accent-cyan-neon" />
        </div>
        <div className="rounded-xl border border-line bg-ink-950/50 p-3">
          <p className="text-[0.68rem] uppercase text-mist-500">Page-Fault Service</p>
          <p className="mt-1 text-[1.15rem] font-bold text-amber-neon">{faultMs} ms</p>
          <input type="range" min={2} max={16} step={2} value={faultMs} onChange={(e) => setFaultMs(Number(e.target.value))} className="mt-1.5 w-full accent-amber-neon" />
        </div>
        <div
          className={cn(
            'rounded-xl border p-3',
            pctDegradation <= 10.5 ? 'border-teal-neon/50 bg-teal-neon/[0.06]' : 'border-rose-neon/50 bg-rose-neon/[0.06]',
          )}
        >
          <p className="text-[0.68rem] uppercase text-mist-400">Effective Access Time</p>
          <p className={cn('mt-1 text-[1.2rem] font-bold', pctDegradation <= 10.5 ? 'text-teal-neon' : 'text-rose-neon')}>
            {eatNs >= 1000 ? `${(eatNs / 1000).toFixed(2)} µs` : `${eatNs.toFixed(1)} ns`}
          </p>
          <p className="mt-0.5 text-[0.72rem] text-mist-300">
            {slowdown >= 1.5 ? `${slowdown.toFixed(1)}× slowdown` : `+${pctDegradation.toFixed(1)}% degradation`}
          </p>
        </div>
      </div>

      <div className="mt-3 rounded-xl border border-line bg-ink-850 p-3.5" aria-live="polite">
        <BilingualProse
          text={{
            en: `With \`p = 1 / ${denom.toLocaleString()}\`, \`EAT = (1 − p) × ${maNs} + p × ${(faultMs * 1_000_000).toLocaleString()} = ${eatNs.toFixed(1)} ns\`. To keep degradation **under 10%** at \`200 ns / 8 ms\`, the system needs **fewer than 1 page fault in 400,000 accesses** (\`p < 0.0000025\`)!`,
            ar: `عند \`p = 1 / ${denom.toLocaleString()}\` يصبح \`EAT = ${eatNs.toFixed(1)} ns\`. ولإبقاء التباطؤ **أقل من 10%** (عند \`200 ns\` و \`8 ms\`) يجب أن يقل معدل أخطاء الصفحات عن **خطأ واحد لكل 400,000 وصول**!`,
          }}
          className="text-[0.88rem]"
        />
      </div>
    </VisualFrame>
  )
}
