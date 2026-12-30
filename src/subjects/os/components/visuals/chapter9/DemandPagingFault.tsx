import { useState } from 'react'
import { RotateCcw } from 'lucide-react'
import type { LText } from '../../../types'
import { useLanguage } from '../../../context/LanguageContext'
import { BilingualProse } from '../../ui/Text'
import { cn } from '../../../lib/cn'
import { VisualFrame } from '../VisualFrame'

type Tab = 'fault' | 'cow'

const FAULT_STEPS: Array<{ num: number; title: string; ar: string; detail: LText }> = [
  {
    num: 1,
    title: '1. Reference page 3 (load 12388 → p = 3, d = 100; bit = i)',
    ar: '1. طلبنا page 3 (load 12388 ← p = 3, d = 100؛ الـ bit = i)',
    detail: {
      en: 'Instruction `load 12388` (with `4096 B` pages) accesses **`p = 3, d = 100`**, whose page-table entry has valid–invalid bit **`i`** (not in RAM).',
      ar: 'الـ instruction `load 12388` (حجم الصفحة `4096 B`) بتطلب **`p = 3, d = 100`**، والـ bit بتاعتها في الـ page table **`i`** (مش في الـ RAM).',
    },
  },
  {
    num: 2,
    title: '2. Hardware traps to OS (software interrupt)',
    ar: '2. trap للـ OS (software interrupt)',
    detail: {
      en: 'The MMU triggers a **page fault trap** (a **software interrupt**). The OS saves registers and checks its internal table: **invalid reference → abort**; valid page `3` on disk → continue.',
      ar: 'الـ MMU بتعمل **page fault (trap)**، وهو **software interrupt**. الـ OS يحفظ الـ registers ويفحص جدوله: عنوان غير قانوني ← abort؛ page `3` قانونية على الـ disk ← نكمّل.',
    },
  },
  {
    num: 3,
    title: '3. Locate page 3 on backing store & pick free frame 9',
    ar: '3. نلاقي page 3 على الـ disk ونحجز free frame 9',
    detail: {
      en: 'The OS locates page `3` in **swap space** (backing store) and allocates **free frame `9`** (from the zero-fill-on-demand pool).',
      ar: 'الـ OS يلاقي page `3` في الـ **swap space** ويحجز **free frame `9`** في الـ RAM.',
    },
  },
  {
    num: 4,
    title: '4. Read page 3 from disk (context switch during ~8 ms)',
    ar: '4. نقرا page 3 من الـ disk (ومعاه context switch)',
    detail: {
      en: 'Disk I/O is slow (`~8 ms`), so the OS **performs a context switch** to run another ready process on the CPU while the disk copies page `3` into **frame `9`**.',
      ar: 'الـ disk بطيء (`~8 ms`)، فالـ OS يعمل **context switch** ويشغّل process تانية على الـ CPU لحد ما page `3` توصل لـ **frame `9`**.',
    },
  },
  {
    num: 5,
    title: '5. Update page table entry 3 → (frame 9 | v)',
    ar: '5. نحدّث صف 3 في الـ page table ← (frame 9 | v)',
    detail: {
      en: 'On disk-completion interrupt, the OS writes **`frame 9`** into page-table entry `3` and flips the valid–invalid bit from **`i` → `v`** (now resident!).',
      ar: 'بعد ما الـ disk يخلص، الـ OS يكتب **`frame 9`** في الصف `3` ويقلب الـ bit من **`i`** إلى **`v`** (بقت في الـ RAM!).',
    },
  },
  {
    num: 6,
    title: '6. Restart load 12388 → physical 9×4096 + 100 = 36964 ✓',
    ar: '6. نعيد نفس load 12388 ← العنوان الفعلي 36964 ✓',
    detail: {
      en: 'The process is rescheduled and **restarts the exact interrupted instruction `load 12388`** — now entry `3` is `v`, translating cleanly to **`9 × 4096 + 100 = 36964`**!',
      ar: 'الـ process ترجع وتنفّذ **نفس الـ `load 12388` من أولها** — المرة دي `v` فالعنوان **`9 × 4096 + 100 = 36964`** يشتغل فورًا!',
    },
  },
]

export function DemandPagingFaultVisual({ title, hint }: { title: LText; hint?: LText }) {
  const { isArabic } = useLanguage()
  const [tab, setTab] = useState<Tab>('fault')
  const [step, setStep] = useState(0)
  const [cowModified, setCowModified] = useState(false)

  const current = FAULT_STEPS[step]!

  return (
    <VisualFrame
      title={title}
      hint={
        hint ?? {
          en: 'Step through all 6 stages of handling a page fault, then switch tabs to trigger Copy-on-Write.',
          ar: 'امشي مع الـ 6 خطوات، وبعدين بدّل وجرّب الـ Copy-on-Write.',
        }
      }
    >
      <div className="grid gap-2 sm:grid-cols-2" role="tablist" aria-label="Demand paging and COW tabs">
        {(
          [
            { id: 'fault' as const, en: '6-Step Page Fault Handling', ar: 'الـ 6 خطوات' },
            { id: 'cow' as const, en: 'Copy-on-Write (COW) & Zero-Fill', ar: 'الـ COW والـ zero-fill' },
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

      {tab === 'fault' ? (
        <div className="mt-4 space-y-3">
          <div dir="ltr" className="rounded-xl border border-line-soft bg-ink-950/50 p-2.5">
            <svg
              viewBox="0 0 600 175"
              className="mx-auto block w-full max-w-[34rem] select-none"
              role="img"
              aria-label="Six steps in handling a page fault"
            >
              {/* Nodes */}
              {(
                [
                  { x: 16, y: 18, w: 120, h: 46, label: 'Instruction', sub: 'load 12388 (p=3)', active: step === 0 || step === 5, color: 'var(--color-cyan-neon)' },
                  { x: 174, y: 18, w: 128, h: 46, label: 'Page Table [3]', sub: step >= 4 ? 'frame 9 | v ✓' : 'entry 3 | i (fault)', active: step === 0 || step === 4, color: step >= 4 ? 'var(--color-teal-neon)' : 'var(--color-rose-neon)' },
                  { x: 344, y: 18, w: 112, h: 46, label: 'OS Handler', sub: 'trap (step 2)', active: step === 1, color: 'var(--color-amber-neon)' },
                  { x: 478, y: 18, w: 108, h: 46, label: 'Backing Store', sub: 'page 3 on disk', active: step === 2 || step === 3, color: 'var(--color-violet-neon)' },
                  { x: 240, y: 110, w: 158, h: 48, label: 'Physical RAM', sub: step >= 3 ? 'Frame 9 ← Page 3' : 'Free Frame 9 ready', active: step === 3 || step === 4, color: 'var(--color-teal-neon)' },
                ] as const
              ).map((box) => (
                <g key={box.label}>
                  <rect
                    x={box.x}
                    y={box.y}
                    width={box.w}
                    height={box.h}
                    rx={8}
                    strokeWidth={box.active ? 2.2 : 1.2}
                    style={{
                      fill: box.active ? `color-mix(in srgb, ${box.color} 18%, var(--color-ink-900))` : 'var(--color-ink-900)',
                      stroke: box.active ? box.color : 'var(--color-line)',
                    }}
                  />
                  <text x={box.x + box.w / 2} y={box.y + 20} textAnchor="middle" fontSize="10" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-50)' }}>
                    {box.label}
                  </text>
                  <text x={box.x + box.w / 2} y={box.y + 36} textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" style={{ fill: box.active ? box.color : 'var(--color-mist-400)' }}>
                    {box.sub}
                  </text>
                </g>
              ))}

              {/* Arrows */}
              <line x1={136} y1={41} x2={172} y2={41} strokeWidth={step === 0 || step === 5 ? 2.2 : 1.1} style={{ stroke: 'var(--color-cyan-neon)' }} />
              <line x1={302} y1={41} x2={342} y2={41} strokeWidth={step === 1 ? 2.2 : 1.1} style={{ stroke: 'var(--color-amber-neon)' }} />
              <line x1={456} y1={41} x2={476} y2={41} strokeWidth={step === 2 ? 2.2 : 1.1} style={{ stroke: 'var(--color-violet-neon)' }} />
              <path d="M 532 64 L 532 134 L 400 134" fill="none" strokeWidth={step === 3 ? 2.2 : 1.1} style={{ stroke: 'var(--color-teal-neon)' }} />
              <text x={468} y={126} textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-teal-neon)' }}>4. swap in</text>
              <path d="M 240 134 L 210 134 L 210 66" fill="none" strokeWidth={step === 4 ? 2.2 : 1.1} style={{ stroke: 'var(--color-teal-neon)' }} />
              <text x={156} y={102} textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-teal-neon)' }}>5. set v</text>
            </svg>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
              {isArabic ? 'السابق · Prev' : 'Prev'}
            </button>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => setStep((s) => Math.min(FAULT_STEPS.length - 1, s + 1))} disabled={step === FAULT_STEPS.length - 1}>
              {isArabic ? 'التالي · Next' : 'Next'}
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setStep(0)}>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              {isArabic ? 'من الأول' : 'Reset'}
            </button>
            <span className="ms-auto font-mono text-[0.75rem] text-mist-400">
              Step {current.num} / {FAULT_STEPS.length}
            </span>
          </div>

          <div className="rounded-xl border border-line bg-ink-850 p-3.5" aria-live="polite">
            <p className="font-display text-[0.95rem] font-semibold text-cyan-neon">{current.title}</p>
            <BilingualProse text={current.detail} className="mt-1.5 text-[0.88rem]" />
          </div>
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setCowModified(false)}
              aria-pressed={!cowModified}
              className={cn(
                'rounded-lg border px-3 py-1.5 font-mono text-[0.76rem] font-semibold transition-all',
                !cowModified ? 'border-teal-neon bg-teal-neon/15 text-mist-50' : 'border-line bg-ink-850 text-mist-300',
              )}
            >
              1. Right after fork() — All Shared
            </button>
            <button
              type="button"
              onClick={() => setCowModified(true)}
              aria-pressed={cowModified}
              className={cn(
                'rounded-lg border px-3 py-1.5 font-mono text-[0.76rem] font-semibold transition-all',
                cowModified ? 'border-amber-neon bg-amber-neon/15 text-mist-50' : 'border-line bg-ink-850 text-mist-300',
              )}
            >
              2. Process 1 writes Page C → Copy!
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 font-mono text-[0.78rem]" dir="ltr">
            <div className="rounded-xl border border-cyan-neon/40 bg-ink-950/50 p-3">
              <p className="font-bold text-cyan-neon">Process 1 (Parent)</p>
              <div className="mt-2 space-y-1">
                <div className="rounded bg-ink-900 px-2 py-1 text-mist-200">Page A → Frame 1 (shared)</div>
                <div className="rounded bg-ink-900 px-2 py-1 text-mist-200">Page B → Frame 2 (shared)</div>
                <div className={cn('rounded px-2 py-1 font-bold', cowModified ? 'bg-amber-neon/20 text-amber-neon' : 'bg-ink-900 text-mist-200')}>
                  Page C → {cowModified ? 'Frame 4 (Copy of C!)' : 'Frame 3 (shared)'}
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-teal-neon/40 bg-ink-950/50 p-3">
              <p className="font-bold text-teal-neon">Physical Memory Frames</p>
              <div className="mt-2 space-y-1">
                <div className="rounded border border-teal-neon/35 bg-teal-neon/10 px-2 py-1 text-teal-neon">Frame 1: Page A</div>
                <div className="rounded border border-teal-neon/35 bg-teal-neon/10 px-2 py-1 text-teal-neon">Frame 2: Page B</div>
                <div className="rounded border border-teal-neon/35 bg-teal-neon/10 px-2 py-1 text-teal-neon">Frame 3: Page C</div>
                <div className={cn('rounded border px-2 py-1 transition-all', cowModified ? 'border-amber-neon bg-amber-neon/20 font-bold text-amber-neon' : 'border-dashed border-line text-mist-500')}>
                  Frame 4: {cowModified ? 'Copy of Page C (modified)' : 'Zero-fill-on-demand pool'}
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-violet-neon/40 bg-ink-950/50 p-3">
              <p className="font-bold text-violet-neon">Process 2 (Child)</p>
              <div className="mt-2 space-y-1">
                <div className="rounded bg-ink-900 px-2 py-1 text-mist-200">Page A → Frame 1 (shared)</div>
                <div className="rounded bg-ink-900 px-2 py-1 text-mist-200">Page B → Frame 2 (shared)</div>
                <div className="rounded bg-ink-900 px-2 py-1 text-mist-200">Page C → Frame 3 (original)</div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-line bg-ink-850 p-3.5" aria-live="polite">
            <BilingualProse
              text={
                cowModified
                  ? {
                      en: '**Copy-on-Write triggered:** Only `Page C` was copied into a fresh frame drawn from the **zero-fill-on-demand pool** (pages zeroed-out **before** allocation to erase prior contents). `Page A` and `Page B` remain shared!',
                      ar: '**حصل copy-on-write:** الـ page `C` بس اتنسخت في frame جديد من الـ **zero-fill-on-demand** (متصفّر **قبل** ما ناخده عشان القديم يتمسح)، و `A` و `B` لسه مشتركين!',
                    }
                  : {
                      en: '**Before any write:** Parent and child share the exact same physical pages (`A, B, C`) — making process creation (`fork()`) far faster and more memory-efficient because unmodified pages are never copied.',
                      ar: '**قبل أي كتابة:** الـ parent والـ child مشتركين في نفس الـ pages (`A, B, C`)، فإنشاء الـ process أسرع لأن اللي بيتعدّل بس هو اللي بيتنسخ.',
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
