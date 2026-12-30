import { useState } from 'react'
import type { LText } from '../../../types'
import { useLanguage } from '../../../context/LanguageContext'
import { allocateFramesProportional } from '../../../lib/memory'
import { BilingualProse } from '../../ui/Text'
import { cn } from '../../../lib/cn'
import { VisualFrame } from '../VisualFrame'

type Tab = 'proportional' | 'scope'

export function FrameAllocationLabVisual({ title, hint }: { title: LText; hint?: LText }) {
  const { isArabic } = useLanguage()
  const [tab, setTab] = useState<Tab>('proportional')
  const [m, setM] = useState(128)
  const [s1, setS1] = useState(30)
  const [s2, setS2] = useState(215)
  const [policy, setPolicy] = useState<'global' | 'local'>('global')

  const [a1, a2] = allocateFramesProportional(m, [s1, s2]) as [number, number]
  const totalS = s1 + s2

  return (
    <VisualFrame
      title={title}
      hint={
        hint ?? {
          en: 'Calculate proportional frame shares a_i = (s_i / S) × m, or compare Global vs Local page replacement.',
          ar: 'احسب الـ proportional `a_i = (s_i / S) × m`، أو قارن الـ global والـ local.',
        }
      }
    >
      <div className="grid gap-2 sm:grid-cols-2" role="tablist" aria-label="Frame allocation tabs">
        {(
          [
            { id: 'proportional' as const, en: 'Proportional & Equal Allocation', ar: 'الـ proportional والـ equal' },
            { id: 'scope' as const, en: 'Global vs. Local Replacement', ar: 'الـ global والـ local' },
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

      {tab === 'proportional' ? (
        <div className="mt-4 space-y-3" dir="ltr">
          <div className="flex flex-wrap gap-2">
            {[
              { label: 'm = 64 · s1 = 10, s2 = 127 → (5, 59)', m: 64, s1: 10, s2: 127 },
              { label: 'm = 128 · s1 = 30, s2 = 215 → (16, 112)', m: 128, s1: 30, s2: 215 },
              { label: 'Rounding check: m = 36 · s1 = 10, s2 = 70 → (5, 31)', m: 36, s1: 10, s2: 70 },
              { label: 'Equal sizes: m = 100 · s1 = 50, s2 = 50 → (50, 50)', m: 100, s1: 50, s2: 50 },
            ].map((pr) => (
              <button
                key={pr.label}
                type="button"
                onClick={() => {
                  setM(pr.m)
                  setS1(pr.s1)
                  setS2(pr.s2)
                }}
                className={cn(
                  'rounded-lg border px-2.5 py-1 font-mono text-[0.72rem] font-semibold transition-all',
                  m === pr.m && s1 === pr.s1 && s2 === pr.s2
                    ? 'border-amber-neon bg-amber-neon/15 text-mist-50'
                    : 'border-line bg-ink-850 text-mist-300 hover:border-cyan-neon/50',
                )}
              >
                {pr.label}
              </button>
            ))}
          </div>

          <div className="grid gap-3 sm:grid-cols-3 font-mono text-[0.76rem]">
            <label className="rounded-xl border border-line bg-ink-950/50 p-3">
              <span className="text-mist-400">Total frames m: <strong className="text-cyan-neon">{m}</strong></span>
              <input type="range" min={32} max={256} step={4} value={m} onChange={(e) => setM(Number(e.target.value))} className="mt-1.5 w-full accent-cyan-neon" />
            </label>
            <label className="rounded-xl border border-line bg-ink-950/50 p-3">
              <span className="text-mist-400">Process 1 size s1: <strong className="text-teal-neon">{s1}</strong></span>
              <input type="range" min={10} max={200} step={5} value={s1} onChange={(e) => setS1(Number(e.target.value))} className="mt-1.5 w-full accent-teal-neon" />
            </label>
            <label className="rounded-xl border border-line bg-ink-950/50 p-3">
              <span className="text-mist-400">Process 2 size s2: <strong className="text-violet-neon">{s2}</strong></span>
              <input type="range" min={10} max={250} step={5} value={s2} onChange={(e) => setS2(Number(e.target.value))} className="mt-1.5 w-full accent-violet-neon" />
            </label>
          </div>

          {/* Visual proportional bar */}
          <div className="rounded-xl border border-line-soft bg-ink-950/50 p-3">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[0.74rem]">
              <p className="text-mist-300">
                S = {s1} + {s2} = {totalS} &nbsp;·&nbsp; a1 = ({s1}/{totalS}) × {m} ≈ <strong className="text-teal-neon">{a1}</strong> &nbsp;·&nbsp; a2 = ({s2}/{totalS}) × {m} ≈ <strong className="text-violet-neon">{a2}</strong>
              </p>
              <span className="rounded bg-teal-neon/15 px-2 py-0.5 text-[0.72rem] font-bold text-teal-neon">
                Sum check: {a1} + {a2} = {a1 + a2} = m ✓
              </span>
            </div>
            <div className="mt-2 flex h-10 overflow-hidden rounded-lg border border-line font-mono text-[0.78rem] font-bold">
              <div
                className="flex items-center justify-center bg-teal-neon/25 text-teal-neon transition-all"
                style={{ width: `${Math.max(12, (a1 / m) * 100)}%` }}
              >
                P1: {a1} frames
              </div>
              <div className="flex flex-1 items-center justify-center border-l border-ink-950 bg-violet-neon/25 text-violet-neon">
                P2: {a2} frames
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          <div className="grid gap-2 sm:grid-cols-2" role="radiogroup" aria-label="Replacement scope">
            {(
              [
                { id: 'global' as const, en: 'Global Replacement (All Frames)', ar: 'global: من كل الـ frames' },
                { id: 'local' as const, en: 'Local Replacement (Own Frames Only)', ar: 'local: من بتوعها بس' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                role="radio"
                aria-checked={policy === opt.id}
                onClick={() => setPolicy(opt.id)}
                className={cn(
                  'rounded-xl border px-3 py-2 text-left transition-all',
                  policy === opt.id
                    ? 'border-amber-neon bg-amber-neon/12 text-mist-50'
                    : 'border-line bg-ink-850 text-mist-300 hover:border-cyan-neon/50',
                )}
              >
                <span className="block text-[0.84rem] font-semibold">{opt.en}</span>
                {isArabic ? (
                  <span className="mt-0.5 block text-[0.74rem] text-mist-400" lang="ar" dir="rtl">
                    {opt.ar}
                  </span>
                ) : null}
              </button>
            ))}
          </div>

          <div className="grid gap-3 sm:grid-cols-2 font-mono text-[0.76rem]" dir="ltr">
            <div className="rounded-xl border border-cyan-neon/50 bg-cyan-neon/[0.06] p-3">
              <p className="font-bold text-cyan-neon">Process P1 (Page Fault!)</p>
              <div className="mt-2 flex gap-1.5">
                <span className="rounded border border-cyan-neon/40 bg-ink-900 px-2 py-1 text-mist-200">F1</span>
                <span className="rounded border border-cyan-neon/40 bg-ink-900 px-2 py-1 text-mist-200">F2</span>
                <span
                  className={cn(
                    'rounded border px-2 py-1 font-bold',
                    policy === 'local' ? 'border-rose-neon bg-rose-neon/20 text-rose-neon' : 'border-cyan-neon/40 bg-ink-900 text-mist-200',
                  )}
                >
                  F3 {policy === 'local' ? '← Victim' : ''}
                </span>
              </div>
            </div>

            <div className="rounded-xl border border-violet-neon/50 bg-violet-neon/[0.06] p-3">
              <p className="font-bold text-violet-neon">Process P2 (Other Process)</p>
              <div className="mt-2 flex gap-1.5">
                <span
                  className={cn(
                    'rounded border px-2 py-1 font-bold',
                    policy === 'global' ? 'border-rose-neon bg-rose-neon/20 text-rose-neon' : 'border-violet-neon/40 bg-ink-900 text-mist-200',
                  )}
                >
                  F4 {policy === 'global' ? '← Taken by P1!' : '(protected)'}
                </span>
                <span className="rounded border border-violet-neon/40 bg-ink-900 px-2 py-1 text-mist-200">F5</span>
                <span className="rounded border border-violet-neon/40 bg-ink-900 px-2 py-1 text-mist-200">F6</span>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-line bg-ink-850 p-3.5">
            <BilingualProse
              text={
                policy === 'global'
                  ? {
                      en: '**Global replacement:** P1 selects a victim frame from the **set of ALL frames** (can take `F4` from P2). Gives **greater overall throughput** (more common), but individual process execution time varies widely and one thrashing process can spread faults to others.',
                      ar: '**Global:** الـ process بتختار الـ victim من **كل الـ frames** (ممكن تاخد من غيرها). **throughput أعلى** والأكثر استخدامًا، بس أداء الـ process بيتأثر بغيرها.',
                    }
                  : {
                      en: '**Local replacement:** P1 selects **only from its own allocated frames** (`F1–F3`). Gives **consistent per-process performance** and contains thrashing, but may underutilize idle frames owned by other processes.',
                      ar: '**Local:** الـ process بتختار من **الـ frames بتاعتها بس**. أداء أثبت والـ thrashing مبينتقلش لغيرها، بس ممكن frames تانية تفضل مش مستغلة.',
                    }
              }
              className="text-[0.88rem]"
            />
          </div>
        </div>
      )}
    </VisualFrame>
  )
}
