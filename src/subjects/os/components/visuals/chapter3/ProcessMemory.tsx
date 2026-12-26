import { useState } from 'react'
import { Check, RotateCcw, X } from 'lucide-react'
import type { LText } from '../../../types'
import { useLanguage } from '../../../context/LanguageContext'
import { BilingualProse } from '../../ui/Text'
import { cn } from '../../../lib/cn'
import { VisualFrame } from '../VisualFrame'

type Region = 'stack' | 'heap' | 'data' | 'text' | 'pcb'

const regions: Array<{
  id: Region
  label: string
  sub: string
  subAr: string
  tone: string
  ring: string
}> = [
  { id: 'stack', label: 'Stack ↓', sub: 'temporary data', subAr: 'بيانات مؤقتة', tone: 'border-cyan-neon/45 text-cyan-neon', ring: 'bg-cyan-neon/[0.07]' },
  { id: 'heap', label: 'Heap ↑', sub: 'run-time allocation', subAr: 'تخصيص وقت التشغيل', tone: 'border-amber-neon/45 text-amber-neon', ring: 'bg-amber-neon/[0.07]' },
  { id: 'data', label: 'Data', sub: 'global variables', subAr: 'المتغيرات العامة', tone: 'border-teal-neon/45 text-teal-neon', ring: 'bg-teal-neon/[0.07]' },
  { id: 'text', label: 'Text', sub: 'program code', subAr: 'كود البرنامج', tone: 'border-rose-neon/45 text-rose-neon', ring: 'bg-rose-neon/[0.07]' },
  { id: 'pcb', label: 'PCB (OS kernel)', sub: 'not in address space', subAr: 'خارج مساحة العملية', tone: 'border-violet-neon/45 text-violet-neon', ring: 'bg-violet-neon/[0.07]' },
]

const stackRegion = regions.find((r) => r.id === 'stack')!
const lowerAddressRegions = regions.filter((r) => r.id === 'heap' || r.id === 'data' || r.id === 'text')
const pcbRegion = regions.find((r) => r.id === 'pcb')!

const items: Array<{ id: string; label: string; answer: Region; why: LText }> = [
  {
    id: 'param',
    label: 'Function parameters',
    answer: 'stack',
    why: {
      en: 'The **stack** holds temporary data including function parameters, return addresses, and local variables.',
      ar: 'الـ stack يخزّن البيانات المؤقتة مثل function parameters و return addresses و local variables.',
    },
  },
  {
    id: 'global',
    label: 'int count; declared outside main()',
    answer: 'data',
    why: {
      en: 'A global variable lives in the **data section**, never on the stack.',
      ar: 'المتغير العام (global variable) مكانه في الـ **data section**، وليس في الـ stack أبدًا.',
    },
  },
  {
    id: 'ret',
    label: 'Return address of a call',
    answer: 'stack',
    why: {
      en: 'Return addresses are pushed onto the **stack** on every function call.',
      ar: 'عناوين الرجوع (return addresses) تُدفع على الـ **stack** عند كل استدعاء دالة.',
    },
  },
  {
    id: 'malloc',
    label: 'Block returned by malloc()',
    answer: 'heap',
    why: {
      en: 'Memory **dynamically allocated during run time** lives in the **heap**.',
      ar: 'الذاكرة المحجوزة ديناميكيًا وقت التشغيل (dynamically allocated) مكانها في الـ **heap**.',
    },
  },
  {
    id: 'code',
    label: 'Machine instructions of main()',
    answer: 'text',
    why: {
      en: 'Executable program code resides in the **text section**.',
      ar: 'كود البرنامج التنفيذي مكانه في الـ **text section**.',
    },
  },
  {
    id: 'pid',
    label: 'Process ID (pid)',
    answer: 'pcb',
    why: {
      en: 'The process number (`pid`) is stored by the OS inside the **PCB**, not on the process stack.',
      ar: 'رقم العملية (`pid`) محفوظ لدى نظام التشغيل داخل الـ **PCB**، وليس داخل الـ stack.',
    },
  },
  {
    id: 'local',
    label: 'int i; inside a function',
    answer: 'stack',
    why: {
      en: 'A local variable is temporary data placed on the **stack**.',
      ar: 'المتغير المحلي (local variable) بيانات مؤقتة مكانها في الـ **stack**.',
    },
  },
  {
    id: 'pc',
    label: 'Program counter (saved on a switch)',
    answer: 'pcb',
    why: {
      en: 'Current CPU activity (program counter and registers) is saved inside the **PCB** during a context switch.',
      ar: 'الـ program counter والـ registers تُحفَظ داخل الـ **PCB** أثناء تبديل السياق (context switch).',
    },
  },
]

export function ProcessMemoryVisual({ title, hint }: { title: LText; hint?: LText }) {
  const [selected, setSelected] = useState<string>(items[0]!.id)
  const [placed, setPlaced] = useState<Record<string, { region: Region; ok: boolean }>>({})
  const [feedback, setFeedback] = useState<{ ok: boolean; text: LText } | null>(null)
  const { isArabic } = useLanguage()
  const item = items.find((entry) => entry.id === selected)
  const remaining = items.filter((entry) => !placed[entry.id])
  const correctCount = items.filter((entry) => placed[entry.id]?.ok).length

  const place = (region: Region) => {
    if (!item || placed[item.id]) return
    const ok = item.answer === region
    const answerLabel = regions.find((entry) => entry.id === item.answer)?.label ?? item.answer
    setPlaced((value) => ({ ...value, [item.id]: { region: item.answer, ok } }))
    setFeedback({
      ok,
      text: {
        en: `${ok ? 'Correct.' : `Not there — it belongs in **${answerLabel}**.`} ${item.why.en}`,
        ar: `${ok ? 'صح!' : `مش هنا — مكانه في **${answerLabel}**.`} ${item.why.ar ?? ''}`,
      },
    })
    const next = items.find((entry) => entry.id !== item.id && !placed[entry.id])
    if (next) setSelected(next.id)
  }

  const reset = () => {
    setPlaced({})
    setFeedback(null)
    setSelected(items[0]!.id)
  }

  const renderRegionButton = (region: (typeof regions)[number]) => {
    const inside = items.filter((entry) => placed[entry.id]?.region === region.id)
    const isPcb = region.id === 'pcb'
    return (
      <button
        key={region.id}
        type="button"
        onClick={() => place(region.id)}
        disabled={!item || Boolean(placed[item.id]) || remaining.length === 0}
        className={cn(
          'w-full rounded-xl border px-3 py-2.5 text-left transition-all hover:-translate-y-0.5 disabled:hover:translate-y-0',
          region.tone,
          region.ring,
          isPcb && 'border-dashed',
        )}
      >
        <span className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="font-display text-[0.98rem] font-semibold">{region.label}</span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[0.66rem] text-mist-400">
            <span>{region.sub}</span>
            {isArabic ? (
              <>
                <span aria-hidden="true" className="opacity-45">·</span>
                <span className="font-arabic text-[0.72rem]" lang="ar" dir="rtl">
                  {region.subAr}
                </span>
              </>
            ) : null}
          </span>
        </span>
        {inside.length ? (
          <span className="mt-1.5 flex flex-wrap gap-1">
            {inside.map((entry) => (
              <span key={entry.id} className="rounded-md bg-ink-950/65 px-1.5 py-0.5 font-mono text-[0.68rem] text-mist-100">
                {entry.label}
              </span>
            ))}
          </span>
        ) : null}
      </button>
    )
  }

  return (
    <VisualFrame
      title={title}
      hint={
        hint ?? {
          en: 'Pick an item, then click the matching memory region or PCB.',
          ar: 'اختار عنصرًا، ثم اضغط على المنطقة المناسبة له في الذاكرة أو الـ PCB.',
        }
      }
    >
      <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        <div>
          <p className="inline-flex items-center gap-1.5 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-mist-500" dir="ltr">
            <span>Items · {remaining.length} left</span>
            {isArabic ? (
              <>
                <span aria-hidden="true" className="opacity-45">·</span>
                <span className="font-arabic normal-case tracking-normal" lang="ar" dir="rtl">
                  المتبقي {remaining.length}
                </span>
              </>
            ) : null}
          </p>
          <div className="mt-2 flex flex-wrap gap-2" dir="ltr">
            {items.map((entry) => {
              const done = Boolean(placed[entry.id])
              const right = Boolean(placed[entry.id]?.ok)
              return (
                <button
                  key={entry.id}
                  type="button"
                  disabled={done}
                  onClick={() => setSelected(entry.id)}
                  className={cn(
                    'rounded-lg border px-2.5 py-1.5 text-left font-mono text-[0.78rem] transition-all',
                    done
                      ? right
                        ? 'border-teal-neon/40 bg-teal-neon/10 text-teal-neon'
                        : 'border-rose-neon/40 bg-rose-neon/10 text-rose-neon'
                      : entry.id === selected
                        ? 'border-cyan-neon/60 bg-cyan-neon/15 text-mist-50 ring-2 ring-cyan-neon/30'
                        : 'border-line bg-ink-900/50 text-mist-200 hover:border-cyan-neon/40',
                  )}
                >
                  {done ? (
                    right ? (
                      <Check className="mr-1 inline h-3 w-3" aria-hidden="true" />
                    ) : (
                      <X className="mr-1 inline h-3 w-3" aria-hidden="true" />
                    )
                  ) : null}
                  {entry.label}
                </button>
              )
            })}
          </div>

          <div className="mt-4 min-h-[4.5rem] rounded-xl border border-cyan-neon/20 bg-cyan-neon/[0.035] p-3.5" aria-live="polite">
            {remaining.length === 0 ? (
              <BilingualProse
                text={{
                  en: `**All ${items.length} items placed (${correctCount}/${items.length} on first try).** Stack holds temporary data, Data holds globals, Heap grows dynamically, Text holds code, and the PCB stays in the OS kernel.`,
                  ar: `**تم تصنيف جميع العناصر الـ ${items.length} (${correctCount}/${items.length} من أول محاولة).** الـ Stack للبيانات المؤقتة، والـ Data للـ globals، والـ Heap للتخصيص الديناميكي، والـ Text للكود، والـ PCB داخل الـ OS kernel.`,
                }}
                className="text-[0.9rem]"
              />
            ) : feedback ? (
              <BilingualProse text={feedback.text} className="text-[0.9rem]" />
            ) : item ? (
              <BilingualProse
                text={{
                  en: `Where does \`${item.label}\` live? Choose the matching region.`,
                  ar: `أين يقع \`${item.label}\`؟ اختار المنطقة الصحيحة في الرسم.`,
                }}
                className="text-[0.88rem] text-mist-300"
              />
            ) : null}
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2" dir="ltr">
            <span className="badge badge-teal">
              <span>{correctCount}/{items.length} correct</span>
              {isArabic ? (
                <>
                  <span aria-hidden="true" className="opacity-45">·</span>
                  <span className="font-arabic font-normal" lang="ar" dir="rtl">
                    صحيح
                  </span>
                </>
              ) : null}
            </span>
            <button type="button" className="btn btn-ghost btn-sm inline-flex items-center gap-1.5" onClick={reset}>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Restart</span>
              {isArabic ? (
                <>
                  <span aria-hidden="true" className="opacity-45">·</span>
                  <span className="font-arabic font-normal" lang="ar" dir="rtl">
                    إعادة
                  </span>
                </>
              ) : null}
            </button>
          </div>
        </div>

        {/* Slide 3.6 Faithful Process Memory Layout: Stack ↓ [free space] ↑ Heap / Data / Text + PCB */}
        <div className="flex flex-col" dir="ltr">
          <div className="flex gap-3">
            <div className="flex flex-col items-center justify-between py-1 font-mono text-[0.66rem] text-mist-500" aria-hidden="true">
              <span>max</span>
              <span className="my-1 w-px flex-1 bg-line" />
              <span>0</span>
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-1.5">
              {renderRegionButton(stackRegion)}

              {/* Explicit Slide 3.6 growing free-space band between Stack ↓ and Heap ↑ */}
              <div
                className="flex items-center justify-between rounded-lg border border-dashed border-line-soft bg-ink-950/45 px-3 py-1.5 font-mono text-[0.66rem] text-mist-400"
                aria-label="Free space between stack and heap"
              >
                <span className="text-cyan-neon">↓ stack grows down</span>
                <span className="uppercase tracking-wider text-mist-500">free space</span>
                <span className="text-amber-neon">heap grows up ↑</span>
              </div>

              {lowerAddressRegions.map((region) => renderRegionButton(region))}
            </div>
          </div>

          <div className="mt-3.5 border-t border-dashed border-line pt-3">
            <div className="mb-1.5 flex flex-wrap items-center justify-between gap-1 font-mono text-[0.64rem] uppercase tracking-wider text-violet-neon/80">
              <span>Outside process address space (OS kernel)</span>
              {isArabic ? (
                <span className="font-arabic text-[0.74rem] normal-case tracking-normal text-mist-400" lang="ar" dir="rtl">
                  خارج مساحة عناوين العملية
                </span>
              ) : null}
            </div>
            {renderRegionButton(pcbRegion)}
          </div>
        </div>
      </div>
    </VisualFrame>
  )
}
