import { useState } from 'react'
import { Layers, Sparkles } from 'lucide-react'
import type { LText } from '../../../types'
import { useLanguage } from '../../../context/LanguageContext'
import { allocateContiguous, type FitStrategy } from '../../../lib/memory'
import { BilingualProse } from '../../ui/Text'
import { cn } from '../../../lib/cn'
import { VisualFrame } from '../VisualFrame'

type MainTab = 'allocator' | 'fragmentation'

const INITIAL_HOLES = [100, 500, 200, 300, 600] as const
const REQUESTS = [
  { id: 'P1', size: 212 },
  { id: 'P2', size: 417 },
  { id: 'P3', size: 112 },
  { id: 'P4', size: 426 },
] as const

const PROC_COLORS = [
  'bg-cyan-neon/30 text-cyan-neon border-cyan-neon/50',
  'bg-violet-neon/30 text-violet-neon border-violet-neon/50',
  'bg-teal-neon/30 text-teal-neon border-teal-neon/50',
  'bg-amber-neon/30 text-amber-neon border-amber-neon/50',
]

export function ContiguousAllocatorVisual({ title, hint }: { title: LText; hint?: LText }) {
  const { isArabic } = useLanguage()
  const [tab, setTab] = useState<MainTab>('allocator')
  const [mode, setMode] = useState<FitStrategy | 'compare'>('first-fit')
  const [compacted, setCompacted] = useState(false)

  const runs = {
    'first-fit': allocateContiguous(INITIAL_HOLES, REQUESTS, 'first-fit'),
    'best-fit': allocateContiguous(INITIAL_HOLES, REQUESTS, 'best-fit'),
    'worst-fit': allocateContiguous(INITIAL_HOLES, REQUESTS, 'worst-fit'),
  }

  const activeRun = mode === 'compare' ? runs['best-fit'] : runs[mode]
  const waitingReq = activeRun.placements.find((p) => p.waited)

  return (
    <VisualFrame
      title={title}
      hint={
        hint ?? {
          en: 'Compare First-fit, Best-fit, and Worst-fit on 5 holes, or switch tabs to see External vs. Internal (200K rule) & the 50-Percent Rule visually.',
          ar: 'قارن First-fit و Best-fit و Worst-fit على 5 holes، أو بدّل للتبويب التاني عشان تشوف فرق External و Internal (قاعدة الـ 200K) وقاعدة الـ 50% بالرسم.',
        }
      }
    >
      <div className="grid gap-2 sm:grid-cols-2" role="tablist" aria-label="Contiguous memory visual tabs">
        {(
          [
            { id: 'allocator' as const, en: 'First / Best / Worst-Fit & Compaction', ar: 'محاكي First / Best / Worst-fit والـ Compaction' },
            { id: 'fragmentation' as const, en: 'External vs. Internal (200K) & 50% Rule', ar: 'فرق External و Internal (200K) وقاعدة الـ 50%' },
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
            <span className="block text-[0.83rem] font-semibold">{item.en}</span>
            {isArabic ? (
              <span className="mt-0.5 block text-[0.73rem] text-mist-400" lang="ar" dir="rtl">
                {item.ar}
              </span>
            ) : null}
          </button>
        ))}
      </div>

      {tab === 'fragmentation' ? (
        <div className="mt-4 space-y-4">
          {/* Visual 1: Same 500K / 300K / 200K comparison */}
          <div className="rounded-xl border border-line bg-ink-950/50 p-3.5 space-y-3" dir="ltr">
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-cyan-neon">
              Same 500K space · Process needs 300K → Where did the 200K go?
            </p>

            {/* Case A: External */}
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[0.74rem]">
                <span className="font-bold text-teal-neon">Case 1 · External Fragmentation (First-fit / Best-fit / Worst-fit)</span>
                <span className="text-mist-400">OS gives only 300K → 200K stays FREE</span>
              </div>
              <div className="flex h-11 gap-2">
                <div className="flex w-[60%] items-center justify-center rounded-lg border border-cyan-neon/60 bg-cyan-neon/20 font-mono text-[0.78rem] font-bold text-cyan-neon">
                  Process · 300K
                </div>
                <div className="flex w-[40%] items-center justify-center rounded-lg border border-dashed border-teal-neon/70 bg-teal-neon/10 font-mono text-[0.76rem] font-bold text-teal-neon">
                  200K Free Hole ✓
                </div>
              </div>
            </div>

            {/* Case B: Internal */}
            <div className="space-y-1.5 pt-1">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[0.74rem]">
                <span className="font-bold text-amber-neon">Case 2 · Internal Fragmentation (Fixed Block / Paging Frame)</span>
                <span className="text-mist-400">OS allocates full 500K → 200K trapped INSIDE</span>
              </div>
              <div className="flex h-11 overflow-hidden rounded-lg border-2 border-amber-neon/75 bg-amber-neon/10">
                <div className="flex w-[60%] items-center justify-center border-r border-amber-neon/50 bg-cyan-neon/20 font-mono text-[0.78rem] font-bold text-cyan-neon">
                  300K Used
                </div>
                <div className="flex w-[40%] items-center justify-center bg-rose-neon/20 font-mono text-[0.76rem] font-bold text-rose-neon">
                  200K Wasted Inside ✗
                </div>
              </div>
            </div>
          </div>

          {/* Visual 2: 50-Percent Rule (10 Allocated + 5 Holes = 15) */}
          <div className="rounded-xl border border-line bg-ink-950/50 p-3.5 space-y-3" dir="ltr">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-amber-neon">
                50-Percent Rule Picture: N = 10 Allocated + 0.5N = 5 Holes (15 Blocks Total)
              </p>
              <span className="rounded bg-rose-neon/15 px-2 py-0.5 font-mono text-[0.72rem] font-bold text-rose-neon">
                5 / 15 = 1/3 (33.3%) RAM lost
              </span>
            </div>
            <div className="grid grid-cols-5 gap-1.5 sm:grid-cols-[repeat(15,minmax(0,1fr))] font-mono text-[0.68rem] font-bold">
              {Array.from({ length: 15 }, (_, idx) => {
                const isHole = idx % 3 === 2
                return (
                  <div
                    key={idx}
                    className={cn(
                      'flex h-9 items-center justify-center rounded-md border text-center',
                      isHole
                        ? 'border-dashed border-rose-neon/70 bg-rose-neon/15 text-rose-neon'
                        : 'border-cyan-neon/50 bg-cyan-neon/18 text-cyan-neon',
                    )}
                    title={isHole ? 'Unusable small hole' : 'Allocated block'}
                  >
                    {isHole ? 'Hole' : `B${idx - Math.floor(idx / 3) + 1}`}
                  </div>
                )
              })}
            </div>
            <div className="grid gap-2 sm:grid-cols-2 font-mono text-[0.74rem]">
              <div className="rounded-lg border border-line bg-ink-900/70 px-3 py-2 text-mist-200">
                Why named <strong className="text-amber-neon">50%</strong>? Holes ÷ Allocated = <strong className="text-amber-neon">5 / 10 = 50%</strong>
              </div>
              <div className="rounded-lg border border-line bg-ink-900/70 px-3 py-2 text-mist-200">
                Lost of <strong className="text-rose-neon">Total RAM</strong>: Holes ÷ All = <strong className="text-rose-neon">5 / 15 = 1/3</strong>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-line bg-ink-850 p-3.5">
            <BilingualProse
              text={{
                en: '**Quick check:** Can another process use the leftover `200K`? **Yes → External (free hole)**. **No → Internal (wasted inside the allocated block)**. And in the **50-percent rule**, `5` holes out of `15` total blocks means **`1/3` of total RAM** is unusable (not half!).',
                ar: '**الخلاصة في ثانية:** هل الـ `200K` الباقية متاحة لـ process تانية؟ **أيوه ← External (Hole حرة)**، **لأ ← Internal (ضايعة جوا البلوك)**. وفي **قاعدة 50%**، عندك `5` holes من أصل `15` جزء ← يعني **ثلث الذاكرة (`1/3`)** هو اللي بيضيع مش نصها!',
              }}
              className="text-[0.88rem]"
            />
          </div>
        </div>
      ) : (
        <>
          <div className="mt-4 flex flex-wrap items-center gap-2" role="radiogroup" aria-label="Allocation strategy">
            {(
              [
                { id: 'first-fit' as const, label: 'First-fit' },
                { id: 'best-fit' as const, label: 'Best-fit' },
                { id: 'worst-fit' as const, label: 'Worst-fit' },
                { id: 'compare' as const, label: isArabic ? 'Compare all · مقارنة الكل' : 'Compare all' },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={mode === item.id}
                onClick={() => {
                  setMode(item.id)
                  setCompacted(false)
                }}
                className={cn(
                  'rounded-lg border px-3 py-1.5 font-mono text-[0.78rem] font-semibold transition-all',
                  mode === item.id
                    ? 'border-cyan-neon bg-cyan-neon/15 text-mist-50'
                    : 'border-line bg-ink-850 text-mist-300 hover:border-cyan-neon/50',
                )}
              >
                {item.label}
              </button>
            ))}

            {mode !== 'compare' && activeRun.waitingCount > 0 ? (
              <button
                type="button"
                onClick={() => setCompacted((v) => !v)}
                className={cn(
                  'ms-auto inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-[0.75rem] font-semibold transition-all',
                  compacted
                    ? 'border-teal-neon bg-teal-neon/15 text-teal-neon'
                    : 'border-amber-neon/60 bg-amber-neon/12 text-amber-neon hover:bg-amber-neon/20',
                )}
              >
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                {compacted ? 'Undo compaction' : 'Compact free holes'}
              </button>
            ) : null}
          </div>

          {/* Request ribbon */}
          <div className="mt-3 flex flex-wrap items-center gap-1.5 font-mono text-[0.74rem]" dir="ltr">
            <span className="text-mist-500">Requests in order:</span>
            {REQUESTS.map((req, idx) => {
              const p = activeRun.placements[idx]!
              return (
                <span
                  key={req.id}
                  className={cn(
                    'rounded-md border px-2 py-0.5',
                    mode !== 'compare' && p.waited && !compacted
                      ? 'border-rose-neon/60 bg-rose-neon/15 text-rose-neon'
                      : PROC_COLORS[idx],
                  )}
                >
                  {req.id}: {req.size}K {mode !== 'compare' && p.waited && !compacted ? '· WAITS' : ''}
                </span>
              )
            })}
          </div>

          {mode === 'compare' ? (
            <div className="mt-4 overflow-x-auto rounded-xl border border-line bg-ink-950/45" dir="ltr">
              <table className="w-full min-w-[30rem] border-collapse text-left font-mono text-[0.8rem]">
                <thead>
                  <tr className="border-b border-line bg-ink-850/90 text-[0.7rem] uppercase text-mist-400">
                    <th className="px-3 py-2">Algorithm</th>
                    <th className="px-3 py-2">212K</th>
                    <th className="px-3 py-2">417K</th>
                    <th className="px-3 py-2">112K</th>
                    <th className="px-3 py-2">426K</th>
                    <th className="px-3 py-2">Result</th>
                  </tr>
                </thead>
                <tbody>
                  {(['first-fit', 'best-fit', 'worst-fit'] as const).map((strat) => {
                    const r = runs[strat]
                    const winner = r.waitingCount === 0
                    return (
                      <tr key={strat} className="border-b border-line-soft/60 last:border-b-0">
                        <td className="px-3 py-2 font-semibold text-mist-100">{strat}</td>
                        {r.placements.map((pl) => (
                          <td key={pl.processId} className="px-3 py-2">
                            {pl.waited ? (
                              <span className="font-bold text-rose-neon">Must wait</span>
                            ) : (
                              <span className="text-mist-200">
                                {pl.holeSizeBefore}K <span className="text-mist-500">→ {pl.holeSizeAfter}K</span>
                              </span>
                            )}
                          </td>
                        ))}
                        <td className="px-3 py-2">
                          {winner ? (
                            <span className="inline-flex items-center gap-1 rounded bg-teal-neon/15 px-2 py-0.5 font-bold text-teal-neon">
                              <Sparkles className="h-3 w-3" aria-hidden="true" />
                              4/4 placed
                            </span>
                          ) : (
                            <span className="text-rose-neon">3/4 (1 waits)</span>
                          )}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="mt-4 space-y-3" dir="ltr">
              {compacted ? (
                <div className="rounded-xl border border-teal-neon/50 bg-teal-neon/[0.06] p-3.5">
                  <p className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-teal-neon">
                    After Compaction (Execution-Time Relocation Required)
                  </p>
                  <div className="mt-2.5 flex h-12 overflow-hidden rounded-lg border border-line">
                    {activeRun.placements
                      .filter((p) => !p.waited)
                      .map((p) => {
                        const idx = REQUESTS.findIndex((r) => r.id === p.processId)
                        return (
                          <div
                            key={p.processId}
                            className={cn('flex items-center justify-center border-r border-ink-950 font-mono text-[0.76rem] font-bold', PROC_COLORS[idx])}
                            style={{ width: `${(p.size / 1700) * 100}%` }}
                          >
                            {p.processId} ({p.size}K)
                          </div>
                        )
                      })}
                    {waitingReq ? (
                      <div
                        className="flex items-center justify-center border-r border-ink-950 bg-amber-neon/30 font-mono text-[0.76rem] font-bold text-amber-neon"
                        style={{ width: `${(waitingReq.size / 1700) * 100}%` }}
                      >
                        {waitingReq.processId} ({waitingReq.size}K) FITS!
                      </div>
                    ) : null}
                    <div className="flex flex-1 items-center justify-center bg-ink-950/60 font-mono text-[0.74rem] text-mist-400">
                      Free: {activeRun.totalFree - (waitingReq?.size ?? 0)}K
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid gap-2 sm:grid-cols-5">
                  {activeRun.holes.map((hole) => (
                    <div key={hole.id} className="flex flex-col rounded-xl border border-line bg-ink-950/50 p-2.5">
                      <div className="flex items-center justify-between font-mono text-[0.72rem]">
                        <span className="text-mist-400">Hole {hole.id + 1}</span>
                        <span className="font-bold text-mist-100">{hole.initialSize}K</span>
                      </div>
                      <div className="mt-2 flex min-h-[5.2rem] flex-col justify-between gap-1 rounded-lg border border-line-soft bg-ink-900/70 p-1.5">
                        {hole.allocated.map((item) => {
                          const idx = REQUESTS.findIndex((r) => r.id === item.processId)
                          return (
                            <div
                              key={item.processId}
                              className={cn('rounded border px-1.5 py-1 text-center font-mono text-[0.74rem] font-bold', PROC_COLORS[idx])}
                            >
                              {item.processId} · {item.size}K
                            </div>
                          )
                        })}
                        <div className="rounded bg-ink-950/75 px-1.5 py-1 text-center font-mono text-[0.7rem] text-mist-400">
                          free: <strong className="text-mist-200">{hole.remaining}K</strong>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Live stats */}
              <div className="grid gap-2 sm:grid-cols-3 font-mono text-[0.76rem]">
                <div className="rounded-lg border border-line bg-ink-950/45 px-3 py-2">
                  <span className="text-mist-500">Total free memory: </span>
                  <strong className="text-cyan-neon">{activeRun.totalFree}K</strong>
                </div>
                <div className="rounded-lg border border-line bg-ink-950/45 px-3 py-2">
                  <span className="text-mist-500">Largest contiguous hole: </span>
                  <strong className={activeRun.waitingCount > 0 && !compacted ? 'text-rose-neon' : 'text-teal-neon'}>
                    {compacted ? `${activeRun.totalFree}K` : `${activeRun.largestFreeHole}K`}
                  </strong>
                </div>
                <div className="rounded-lg border border-line bg-ink-950/45 px-3 py-2">
                  <span className="text-mist-500">Status: </span>
                  <strong className={activeRun.waitingCount === 0 || compacted ? 'text-teal-neon' : 'text-rose-neon'}>
                    {activeRun.waitingCount === 0 || compacted ? 'All 4 placed' : 'External fragmentation!'}
                  </strong>
                </div>
              </div>
            </div>
          )}

          <div className="mt-3 rounded-xl border border-line bg-ink-850 p-3.5" aria-live="polite">
            <BilingualProse
              text={
                mode === 'compare'
                  ? {
                      en: '**Best-fit wins here:** It places all four processes (`212K→300K, 417K→500K, 112K→200K, 426K→600K`) with zero waiting. Both First-fit and Worst-fit leave **959K** total free, yet `426K` must wait because no single contiguous hole is `≥ 426K`!',
                      ar: '**الـ Best-fit كسب في المثال ده:** دخّل الأربعة من غير انتظار (`212K→300K, 417K→500K, 112K→200K, 426K→600K`). الـ First-fit والـ Worst-fit سابوا **959K** فاضيين ومع ذلك `426K` بتستنى بسبب الـ **external fragmentation**.',
                    }
                  : compacted
                    ? {
                        en: '**Compaction** shuffles allocated blocks together, merging the scattered `959K` holes into one contiguous block so `P4 (426K)` fits immediately — **possible only with execution-time dynamic relocation**.',
                        ar: '**الـ compaction** بيزق الـ processes جنب بعض، فالـ holes المتفرقة (`959K`) تبقى حتة واحدة و`P4 (426K)` تدخل على طول. **وده مينفعش غير مع execution-time relocation**.',
                      }
                    : activeRun.waitingCount > 0
                      ? {
                          en: `**External fragmentation in action:** Total free memory is **${activeRun.totalFree}K** (\`≥ 426K\`), yet the largest contiguous hole is only **${activeRun.largestFreeHole}K**, so \`P4 (426K)\` must wait! Click **Compact free holes** to see how compaction resolves it.`,
                          ar: `**External fragmentation قدامك:** الفاضي كله **${activeRun.totalFree}K** (أكبر من \`426K\`)، بس أكبر hole متصلة **${activeRun.largestFreeHole}K** بس، فـ \`P4\` بتستنى. دوس **Compact free holes** وشوف الحل.`,
                        }
                      : {
                          en: '**Best-fit** selects the smallest hole that fits (`≥ n`), producing the smallest leftover holes — and here placing all 4 processes without compaction.',
                          ar: 'الـ **Best-fit** بياخد أصغر hole تكفي (`≥ n`) فبيسيب أصغر باقي، وهنا دخّل الأربعة من غير compaction.',
                        }
              }
              className="text-[0.9rem]"
            />
          </div>
        </>
      )}
    </VisualFrame>
  )
}
