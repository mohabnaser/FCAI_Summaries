import { useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUp, Cpu, Database, Layers } from 'lucide-react'
import type { LText } from '../../../types'
import { useLanguage } from '../../../context/LanguageContext'
import { BilingualProse } from '../../ui/Text'
import { cn } from '../../../lib/cn'
import { VisualFrame } from '../VisualFrame'

type Method = 'registers' | 'table' | 'stack'
/** Illustrative only — real register counts depend on the CPU and the OS calling convention. */
const REGISTERS = 6

const methods: Array<{ id: Method; label: string; labelAr: string; icon: typeof Cpu }> = [
  { id: 'registers', label: '1 · Registers', labelAr: 'الـ registers (الأبسط)', icon: Cpu },
  { id: 'table', label: '2 · Block / table', labelAr: 'block في الـ memory', icon: Database },
  { id: 'stack', label: '3 · Stack', labelAr: 'الـ stack (push/pop)', icon: Layers },
]

function Param({ n, bad }: { n: number; bad?: boolean }) {
  return (
    <span
      className={cn(
        'flex h-8 min-w-[2.4rem] items-center justify-center rounded-md border px-1.5 font-mono text-[0.72rem] font-semibold',
        bad ? 'border-rose-neon/60 bg-rose-neon/15 text-rose-neon' : 'border-teal-neon/50 bg-teal-neon/12 text-teal-50',
      )}
    >
      P{n}
    </span>
  )
}

export function ParameterPassingVisual({ title, hint }: { title: LText; hint?: LText }) {
  const { isArabic } = useLanguage()
  const [method, setMethod] = useState<Method>('registers')
  const [count, setCount] = useState(3)
  const params = Array.from({ length: count }, (_, index) => index + 1)
  const overflow = method === 'registers' && count > REGISTERS

  const explanation: LText =
    method === 'registers'
      ? overflow
        ? {
            en: `**${count} parameters but only ${REGISTERS} registers** (illustrative count): the simplest method has run out of room — there can be more parameters than available registers.`,
            ar: `عندنا **${count} parameters و ${REGISTERS} registers بس** (رقم للتوضيح). أبسط طريقة اتملت، لأن الـ parameters ممكن تبقى أكتر من الـ registers.`,
          }
        : {
            en: 'The **simplest** method: each parameter is placed directly into a CPU register before invoking the system call.',
            ar: '**أبسط** طريقة: كل parameter بيتحط في CPU register قبل الـ system call.',
          }
      : method === 'table'
        ? {
            en: 'Parameters live in a memory block/table at address **X**. The program runs `load address X` (placing **only X** in a register) and invokes `system call 13`; the OS reads the parameters from table **X**. Used by **Linux and Solaris** — **no limit** on parameter count or length.',
            ar: 'الـ parameters في block/table عند العنوان **X**. البرنامج بيحط **X بس** في register وينادي `system call 13`، والـ OS بيقراهم من الجدول. مستخدمة في **Linux و Solaris**، ومن غير حد للعدد أو الطول.',
          }
        : {
            en: 'Parameters are **pushed onto the stack by the program** and **popped off by the operating system**. Like the block/table method, it does **not limit** the number or length of parameters.',
            ar: '**البرنامج بيعمل push** للـ parameters على الـ stack، **والـ OS بيعمل pop**. وزي الـ block، مفيش حد للعدد أو الطول.',
          }

  return (
    <VisualFrame
      title={title}
      hint={
        hint ?? {
          en: 'Pick a parameter-passing method and slide the parameter count.',
          ar: 'اختار طريقة وحرّك العدد، وشوف الـ registers بتتملي إمتى.',
        }
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Parameter-passing method">
          {methods.map((entry) => (
            <button
              key={entry.id}
              type="button"
              role="tab"
              aria-selected={method === entry.id}
              onClick={() => setMethod(entry.id)}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[0.8rem] font-semibold transition-colors',
                method === entry.id
                  ? 'border-cyan-neon/50 bg-cyan-neon/10 text-cyan-neon'
                  : 'border-line-soft bg-ink-900/50 text-mist-400 hover:text-mist-100',
              )}
            >
              <entry.icon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{entry.label}</span>
              {isArabic && /[\u0600-\u06FF]/.test(entry.labelAr) ? (
                <>
                  <span aria-hidden="true" className="opacity-45">·</span>
                  <span className="font-arabic text-[0.74rem] font-normal opacity-85" lang="ar" dir="rtl">
                    {entry.labelAr}
                  </span>
                </>
              ) : null}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-[0.8rem] text-mist-300" dir="ltr">
          <span className="inline-flex items-center gap-1.5">
            <span>{isArabic ? 'Parameters' : 'parameters'}</span>
            {isArabic ? (
              <>
                <span aria-hidden="true" className="opacity-45">·</span>
                <span className="font-arabic" lang="ar" dir="rtl">العدد</span>
              </>
            ) : null}
          </span>
          <input
            type="range"
            min={1}
            max={9}
            value={count}
            onChange={(event) => setCount(Number(event.target.value))}
            className="h-1.5 w-32 accent-cyan-neon"
          />
          <span className="w-4 font-mono text-mist-100">{count}</span>
        </label>
      </div>

      {/* Explicit dir="ltr" preserves user program -> register X -> OS table layout in Arabic mode */}
      <div className="mt-4 rounded-xl border border-line-soft bg-ink-950/50 p-4" dir="ltr">
        {method === 'registers' ? (
          <div className="space-y-3">
            <p className="font-mono text-[0.64rem] uppercase tracking-wider text-mist-500">
              CPU registers (illustrative: {REGISTERS})
            </p>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
              {Array.from({ length: REGISTERS }, (_, slot) => (
                <div key={slot} className="rounded-lg border border-line bg-ink-900/60 p-1.5 text-center">
                  <p className="font-mono text-[0.6rem] text-mist-500">R{slot + 1}</p>
                  <div className="mt-1 flex justify-center">
                    {slot < count ? <Param n={slot + 1} /> : <span className="h-8" />}
                  </div>
                </div>
              ))}
            </div>
            {overflow ? (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-mono text-[0.66rem] uppercase text-rose-neon">no register left for:</span>
                {params.slice(REGISTERS).map((n) => (
                  <Param key={n} n={n} bad />
                ))}
              </div>
            ) : null}
          </div>
        ) : null}

        {method === 'table' ? (
          <div className="grid items-center gap-3 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
            <div className="rounded-xl border border-cyan-neon/35 bg-cyan-neon/[0.06] p-3">
              <p className="font-display text-[0.9rem] font-semibold text-mist-50">user program</p>
              <div className="mt-2 rounded-lg border border-line bg-ink-900/60 p-2">
                <p className="font-mono text-[0.64rem] text-mist-400">X: parameters for call</p>
                <div className="mt-1.5 flex flex-wrap gap-1">
                  {params.map((n) => (
                    <Param key={n} n={n} />
                  ))}
                </div>
              </div>
              <div className="mt-2 space-y-1 font-mono text-[0.72rem]">
                <p className="flex items-center justify-between rounded bg-amber-neon/10 px-2 py-0.5 text-amber-100">
                  <span>load address X</span>
                  <ArrowRight className="h-3.5 w-3.5 text-amber-neon" aria-hidden="true" />
                </p>
                <p className="flex items-center justify-between rounded bg-violet-neon/10 px-2 py-0.5 text-violet-100">
                  <span>system call 13</span>
                  <ArrowRight className="h-3.5 w-3.5 text-violet-neon" aria-hidden="true" />
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center gap-1.5">
              <ArrowDown className="h-3.5 w-3.5 text-amber-neon md:hidden" aria-hidden="true" />
              <div className="flex flex-col items-center gap-1">
                <div className="flex items-center gap-1.5">
                  <ArrowRight className="hidden h-3.5 w-3.5 text-amber-neon md:inline" aria-hidden="true" />
                  <span className="rounded-md border border-amber-neon/50 bg-amber-neon/12 px-3 py-1.5 font-mono text-[0.9rem] font-bold text-amber-neon">
                    X
                  </span>
                  <ArrowRight className="hidden h-3.5 w-3.5 text-amber-neon md:inline" aria-hidden="true" />
                </div>
                <span className="font-mono text-[0.6rem] uppercase text-mist-500">register (address only)</span>
              </div>
              <span className="rounded-full border border-violet-neon/40 bg-violet-neon/10 px-2 py-0.5 font-mono text-[0.62rem] text-violet-200">
                trap #13 →
              </span>
              <ArrowDown className="h-3.5 w-3.5 text-violet-neon md:hidden" aria-hidden="true" />
            </div>

            <div className="rounded-xl border border-violet-neon/35 bg-violet-neon/[0.06] p-3">
              <p className="font-display text-[0.9rem] font-semibold text-mist-50">operating system</p>
              <div className="mt-2 rounded-lg border border-amber-neon/35 bg-ink-900/70 p-2 text-center font-mono text-[0.72rem] text-mist-100">
                use parameters from table X
              </div>
              <p className="mt-2 rounded border border-violet-neon/30 bg-violet-neon/10 px-2 py-1 text-center font-mono text-[0.68rem] text-violet-100">
                code for system call 13
              </p>
            </div>
          </div>
        ) : null}

        {method === 'stack' ? (
          <div className="grid grid-cols-2 items-start gap-3 sm:grid-cols-[1fr_auto_1fr] sm:gap-4">
            <div className="flex items-center justify-center gap-1.5 pt-1 text-[0.78rem] text-teal-neon sm:justify-end sm:pt-2 sm:text-[0.8rem]">
              <ArrowDown className="h-4 w-4 flex-none" aria-hidden="true" /> program pushes (top)
            </div>
            <div className="order-3 col-span-2 mx-auto w-28 rounded-xl border border-line bg-ink-900/60 p-2 sm:order-2 sm:col-span-1">
              <p className="mb-1 text-center font-mono text-[0.6rem] uppercase text-mist-500">stack (top)</p>
              <div className="flex flex-col-reverse gap-1">
                {params.map((n) => (
                  <div key={n} className="flex justify-center">
                    <Param n={n} />
                  </div>
                ))}
              </div>
              <p className="mt-1 text-center font-mono text-[0.58rem] text-mist-600">bottom</p>
            </div>
            <div className="order-2 flex items-center justify-center gap-1.5 pt-1 text-[0.78rem] text-violet-neon sm:order-3 sm:justify-start sm:pt-2 sm:text-[0.8rem]">
              <ArrowUp className="h-4 w-4 flex-none" aria-hidden="true" /> OS pops (top)
            </div>
          </div>
        ) : null}
      </div>

      <div
        className={cn(
          'mt-3 rounded-xl border p-3.5',
          overflow ? 'border-rose-neon/30 bg-rose-neon/[0.05]' : 'border-cyan-neon/20 bg-cyan-neon/[0.035]',
        )}
        aria-live="polite"
      >
        <BilingualProse text={explanation} className="text-[0.92rem]" />
      </div>
    </VisualFrame>
  )
}
