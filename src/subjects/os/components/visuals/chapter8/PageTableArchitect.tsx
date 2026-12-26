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
          ar: 'قارن بين الهياكل الثلاثة لجدول الصفحات: الهرمي (`Hierarchical`)، والمبني على التجزئة (`Hashed`)، والمعكوس (`Inverted`).',
        }
      }
    >
      <div className="grid gap-2 sm:grid-cols-3" role="tablist" aria-label="Page table structure tabs">
        {(
          [
            { id: 'hierarchical' as const, en: '1. Hierarchical Paging', ar: 'التصفّح الهرمي (متعدد المستويات)' },
            { id: 'hashed' as const, en: '2. Hashed Page Tables', ar: 'جداول الصفحات بالـ Hash' },
            { id: 'inverted' as const, en: '3. Inverted Page Table', ar: 'جدول الصفحات المعكوس' },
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
                ar: '**التصفّح الهرمي** يقسّم جدول الصفحات نفسه إلى مستويات حتى لا نحجز جداول فرعية للمناطق غير المستخدمة. مناسب جدًا لأنظمة **32-bit**، لكنه في **64-bit** يظل ضخمًا ويحتاج حتى **4 وصولات للذاكرة**.',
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
                ar: '**جداول الصفحات بالـ Hash** شائعة في مساحات العناوين **الأكبر من 32-bit**. يُطبَّق الـ hash على رقم الصفحة `p` للوصول لقائمة مترابطة من العقد، وتُقارن أرقام الصفحات حتى إيجاد `p` واستخراج الإطار `r`.',
              }}
              className="text-[0.88rem]"
            />
          </div>
        </div>
      ) : (
        <div className="mt-4 space-y-3" dir="ltr">
          <div className="rounded-xl border border-line-soft bg-ink-950/50 p-3.5">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[0.78rem]">
              <span className="rounded-lg border border-cyan-neon/50 bg-cyan-neon/15 px-2.5 py-1.5 font-bold text-cyan-neon">
                CPU: &lt;pid, p, d&gt;
              </span>
              <span className="text-mist-500">→</span>
              <span className="rounded-lg border border-amber-neon/50 bg-amber-neon/15 px-2.5 py-1.5 text-amber-neon">
                Search 1 global table (1 slot per physical frame) → match at index <strong>i</strong>
              </span>
              <span className="text-mist-500">→</span>
              <span className="rounded-lg border border-teal-neon/50 bg-teal-neon/15 px-2.5 py-1.5 font-bold text-teal-neon">
                Physical (i, d)
              </span>
            </div>
            <div className="mt-2.5 grid gap-2 sm:grid-cols-3 font-mono text-[0.73rem]">
              <div className="rounded-lg border border-teal-neon/40 bg-teal-neon/[0.06] px-2.5 py-1.5 text-teal-neon">
                ✓ Decreases page-table memory
              </div>
              <div className="rounded-lg border border-rose-neon/40 bg-rose-neon/[0.06] px-2.5 py-1.5 text-rose-neon">
                ✗ Increases search time (mitigated by hash + TLB)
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
                ar: '**جدول الصفحات المعكوس (Inverted):** يحتفظ بمدخل واحد فقط لكل **إطار فيزيائي** في الذاكرة يحمل `<pid, p>` بدل جدول منفصل لكل عملية. **يقلّل الذاكرة** المطلوبة لجداول الصفحات، لكنه **يزيد زمن البحث** (ويُصعّب مشاركة الذاكرة لأن لكل إطار تعيينًا واحدًا فقط).',
              }}
              className="text-[0.88rem]"
            />
          </div>
        </div>
      )}
    </VisualFrame>
  )
}
