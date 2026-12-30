import { useState } from 'react'
import type { LText } from '../../../types'
import { useLanguage } from '../../../context/LanguageContext'
import { BilingualProse } from '../../ui/Text'
import { cn } from '../../../lib/cn'
import { VisualFrame } from '../VisualFrame'

type ArchTab = 'hierarchical' | 'hashed' | 'inverted'

export function PageTableArchitectVisual({ title, hint }: { title: LText; hint?: LText }) {
  const { isArabic } = useLanguage()
  const [tab, setTab] = useState<ArchTab>('hierarchical')
  const [bits, setBits] = useState<32 | 64>(32)

  return (
    <VisualFrame
      title={title}
      hint={
        hint ?? {
          en: 'Inspect how Hierarchical, Hashed, and Inverted page tables shrink huge flat page tables.',
          ar: 'قارن بين التلات أنواع: `Hierarchical` و `Hashed` و `Inverted`.',
        }
      }
    >
      <div className="grid gap-2 sm:grid-cols-3" role="tablist" aria-label="Page table structure tabs">
        {(
          [
            { id: 'hierarchical' as const, en: '1. Hierarchical Paging', ar: 'page table على كذا level' },
            { id: 'hashed' as const, en: '2. Hashed Page Tables', ar: 'page table بالـ hash' },
            { id: 'inverted' as const, en: '3. Inverted Page Table', ar: 'صف لكل frame' },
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

      {tab === 'hierarchical' ? (
        <div className="mt-4 space-y-3" dir="ltr">
          <div className="flex flex-wrap gap-2">
            {[
              { b: 32 as const, label: '32-bit · 1 KB page → 2-Level (12 | 10 | 10)' },
              { b: 64 as const, label: '64-bit · 4 KB page → 3-Level (32 | 10 | 10 | 12)' },
            ].map((opt) => (
              <button
                key={opt.b}
                type="button"
                onClick={() => setBits(opt.b)}
                className={cn(
                  'rounded-lg border px-2.5 py-1 font-mono text-[0.74rem] font-semibold',
                  bits === opt.b
                    ? 'border-amber-neon bg-amber-neon/15 text-mist-50'
                    : 'border-line bg-ink-850 text-mist-300 hover:border-cyan-neon/50',
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="rounded-xl border border-line-soft bg-ink-950/50 p-3.5">
            <p className="font-mono text-[0.7rem] uppercase text-mist-500">
              {bits === 32 ? 'Two-Level Logical Address Split (32 bits total)' : 'Three-Level Logical Address Split (64 bits total)'}
            </p>
            <div className="mt-2 flex h-11 overflow-hidden rounded-lg border border-line font-mono text-[0.78rem] font-bold">
              {bits === 32 ? (
                <>
                  <div className="flex w-[37.5%] items-center justify-center bg-cyan-neon/25 text-cyan-neon">p1 · 12 bits</div>
                  <div className="flex w-[31.25%] items-center justify-center border-l border-ink-950 bg-amber-neon/25 text-amber-neon">p2 · 10 bits</div>
                  <div className="flex flex-1 items-center justify-center border-l border-ink-950 bg-violet-neon/25 text-violet-neon">d · 10 bits</div>
                </>
              ) : (
                <>
                  <div className="flex w-[44%] items-center justify-center bg-rose-neon/25 text-rose-neon">2nd outer · 32 bits</div>
                  <div className="flex w-[18%] items-center justify-center border-l border-ink-950 bg-cyan-neon/25 text-cyan-neon">outer · 10b</div>
                  <div className="flex w-[18%] items-center justify-center border-l border-ink-950 bg-amber-neon/25 text-amber-neon">inner · 10b</div>
                  <div className="flex flex-1 items-center justify-center border-l border-ink-950 bg-violet-neon/25 text-violet-neon">d · 12b</div>
                </>
              )}
            </div>
            <p className="mt-2.5 font-mono text-[0.75rem] text-mist-300">
              {bits === 32
                ? 'Outer PT (p1) → Inner Page of PT (p2) → Physical Frame + d  (3 memory accesses without TLB)'
                : '2nd Outer PT (32b) → Outer PT (10b) → Inner PT (10b) → Physical Frame + d  (4 memory accesses! Too large for 64-bit)'}
            </p>
          </div>

          <div className="rounded-xl border border-line bg-ink-850 p-3.5">
            <BilingualProse
              text={{
                en: '**Hierarchical paging** pages the page table itself so unused regions never need inner tables allocated. Works great for **32-bit**, but for **64-bit** even a 3-level outer table remains huge and requires **4 memory accesses**.',
                ar: 'الـ **hierarchical paging** بيقسّم الـ page table نفسه، فالمناطق اللي مش مستخدمة مش محتاجة inner tables. كويس للـ **32-bit**، بس في الـ **64-bit** حتى مع 3 levels الجدول الخارجي لسه ضخم وممكن نحتاج **4 memory accesses**.',
              }}
              className="text-[0.88rem]"
            />
          </div>
        </div>
      ) : tab === 'hashed' ? (
        <div className="mt-4 space-y-3" dir="ltr">
          <div className="rounded-xl border border-line-soft bg-ink-950/50 p-3.5">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[0.78rem]">
              <span className="rounded-lg border border-cyan-neon/50 bg-cyan-neon/15 px-2.5 py-1.5 font-bold text-cyan-neon">
                Logical (p, d)
              </span>
              <span className="text-mist-500">→</span>
              <span className="rounded-lg border border-violet-neon/50 bg-violet-neon/15 px-2.5 py-1.5 font-bold text-violet-neon">
                hash(p)
              </span>
              <span className="text-mist-500">→</span>
              <div className="flex flex-wrap items-center gap-1.5 rounded-lg border border-line bg-ink-900/80 px-2.5 py-1.5">
                <span className="rounded border border-line bg-ink-950 px-2 py-0.5 text-mist-400">[ q | s | next ]</span>
                <span className="text-mist-500">→</span>
                <span className="rounded border border-teal-neon/60 bg-teal-neon/15 px-2 py-0.5 font-bold text-teal-neon">[ p | r | next ] ✓</span>
              </div>
              <span className="text-mist-500">→</span>
              <span className="rounded-lg border border-teal-neon/50 bg-teal-neon/15 px-2.5 py-1.5 font-bold text-teal-neon">
                Physical (r, d)
              </span>
            </div>
            <p className="mt-2.5 font-mono text-[0.73rem] text-mist-400">
              Each chain node stores 3 fields: (1) virtual page number, (2) mapped frame number, (3) pointer to next element.
            </p>
          </div>
          <div className="rounded-xl border border-line bg-ink-850 p-3.5">
            <BilingualProse
              text={{
                en: '**Hashed page tables** are common for address spaces **> 32 bits**. The virtual page number `p` hashes to a bucket holding a linked list of colliding entries; walking the chain finds matching `p` and extracts frame `r`.',
                ar: 'الـ **hashed page tables** منتشرة لما العناوين تبقى **أكبر من 32-bit**. بنعمل hash لرقم الـ page `p` فنوصل لـ chain من nodes، ونقارن واحدة واحدة لحد ما نلاقي `p` وناخد الـ frame `r`.',
              }}
              className="text-[0.88rem]"
            />
          </div>
        </div>
      ) : (
        <div className="mt-4 space-y-3" dir="ltr">
          <div className="rounded-xl border border-line-soft bg-ink-950/50 p-3.5 space-y-3">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[0.78rem]">
              <span className="rounded-lg border border-cyan-neon/50 bg-cyan-neon/15 px-2.5 py-1.5 font-bold text-cyan-neon">
                CPU: &lt;pid = 2, p = 7, d&gt;
              </span>
              <span className="text-mist-500">→</span>
              <span className="rounded-lg border border-amber-neon/50 bg-amber-neon/15 px-2.5 py-1.5 text-amber-neon">
                Search 1 global table → match at row <strong>Frame 2</strong>
              </span>
              <span className="text-mist-500">→</span>
              <span className="rounded-lg border border-teal-neon/50 bg-teal-neon/15 px-2.5 py-1.5 font-bold text-teal-neon">
                Physical (2, d)
              </span>
            </div>

            <div className="overflow-x-auto rounded-lg border border-line bg-ink-900/75">
              <table className="w-full border-collapse text-left font-mono text-[0.76rem]">
                <thead>
                  <tr className="border-b border-line bg-ink-850/90 text-[0.68rem] uppercase text-mist-400">
                    <th className="px-3 py-1.5">Physical Frame (Index i)</th>
                    <th className="px-3 py-1.5">PID</th>
                    <th className="px-3 py-1.5">Virtual Page (p)</th>
                    <th className="px-3 py-1.5">Match?</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { frame: 0, pid: 1, page: 3, match: false },
                    { frame: 1, pid: 2, page: 5, match: false },
                    { frame: 2, pid: 2, page: 7, match: true },
                    { frame: 3, pid: 3, page: 1, match: false },
                  ].map((row) => (
                    <tr
                      key={row.frame}
                      className={cn(
                        'border-b border-line-soft/60 last:border-b-0',
                        row.match ? 'bg-teal-neon/12 font-bold text-teal-neon' : 'text-mist-300',
                      )}
                    >
                      <td className="px-3 py-1.5">Frame {row.frame}</td>
                      <td className="px-3 py-1.5">P{row.pid}</td>
                      <td className="px-3 py-1.5">Page {row.page}</td>
                      <td className="px-3 py-1.5">{row.match ? '✓ Match → use Frame 2' : '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid gap-2 sm:grid-cols-3 font-mono text-[0.73rem]">
              <div className="rounded-lg border border-teal-neon/40 bg-teal-neon/[0.06] px-2.5 py-1.5 text-teal-neon">
                ✓ Decreases page-table memory
              </div>
              <div className="rounded-lg border border-rose-neon/40 bg-rose-neon/[0.06] px-2.5 py-1.5 text-rose-neon">
                ✗ Increases search time (hash + TLB help)
              </div>
              <div className="rounded-lg border border-amber-neon/40 bg-amber-neon/[0.06] px-2.5 py-1.5 text-amber-neon">
                ⚠ Harder to implement shared memory
              </div>
            </div>
          </div>
          <div className="rounded-xl border border-line bg-ink-850 p-3.5">
            <BilingualProse
              text={{
                en: '**Inverted page table:** Keeps **one global entry per physical frame** storing `<pid, p>` instead of one table per process. It **decreases memory** needed to store page tables, but **increases search time** on a reference (and makes memory sharing hard since each frame holds only one virtual mapping).',
                ar: 'الـ **inverted page table** فيه جدول واحد للنظام كله، وصف واحد لكل **physical frame** جواه `<pid, p>` بدل جدول لكل process. **بيوفّر RAM**، بس **التدوير أبطأ** والـ sharing أصعب لأن كل frame مربوط بعنوان واحد.',
              }}
              className="text-[0.88rem]"
            />
          </div>
        </div>
      )}
    </VisualFrame>
  )
}
