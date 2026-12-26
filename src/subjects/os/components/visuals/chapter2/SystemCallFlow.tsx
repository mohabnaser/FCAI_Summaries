import { useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUp } from 'lucide-react'
import type { LText } from '../../../types'
import { useLanguage } from '../../../context/LanguageContext'
import { BilingualProse } from '../../ui/Text'
import { cn } from '../../../lib/cn'
import { StepControls, VisualFrame } from '../VisualFrame'

type Path = 'open' | 'printf'
type Node = 'app' | 'lib' | 'interface' | 'table' | 'impl'

interface Step {
  active: Node[]
  mode: 'user' | 'kernel'
  direction: 'down' | 'right' | 'up' | 'none'
  arrow: string
  text: LText
}

const paths: Record<Path, { label: string; tableIndex: number; impl: string; steps: Step[] }> = {
  open: {
    label: 'open()',
    tableIndex: 5,
    impl: 'Implementation of open() system call',
    steps: [
      {
        active: ['app'],
        mode: 'user',
        direction: 'none',
        arrow: 'open()',
        text: {
          en: 'The user application invokes `open()` through the high-level API in user mode (`mode bit = 1`).',
          ar: 'تطبيق المستخدم ينادي `open()` عبر الـ API في user mode (`mode bit = 1`).',
        },
      },
      {
        active: ['app', 'interface'],
        mode: 'kernel',
        direction: 'down',
        arrow: 'trap ↓ (mode 1 → 0)',
        text: {
          en: 'A software trap enters the **system-call interface**, flipping the hardware mode bit from `1` to `0` (kernel mode).',
          ar: 'الـ trap ينقل التحكم إلى الـ system-call interface ويحوّل الـ mode bit من `1` إلى `0` (kernel mode).',
        },
      },
      {
        active: ['interface', 'table'],
        mode: 'kernel',
        direction: 'down',
        arrow: 'index i',
        text: {
          en: 'The interface looks up the call’s **unique number i** in its indexed **system-call table**.',
          ar: 'الـ interface يستخدم الرقم المميز `i` للوصول إلى الخانة المقابلة في جدول الـ system calls.',
        },
      },
      {
        active: ['table', 'impl'],
        mode: 'kernel',
        direction: 'right',
        arrow: '→ kernel code',
        text: {
          en: 'Table entry `i` points directly to the **implementation of `open()`**, which executes inside the OS kernel.',
          ar: 'خانة الجدول `i` تشاور مباشرة على كود تنفيذ `open()` الذي يعمل داخل الـ kernel.',
        },
      },
      {
        active: ['impl', 'interface'],
        mode: 'kernel',
        direction: 'up',
        arrow: 'status + value',
        text: {
          en: 'The kernel handler completes and returns **status and any return values** back to the system-call interface.',
          ar: 'كود الـ kernel ينتهي ويرجّع حالة التنفيذ وأي قيم راجعة إلى الـ system-call interface.',
        },
      },
      {
        active: ['app'],
        mode: 'user',
        direction: 'up',
        arrow: 'return ↑ (mode 0 → 1)',
        text: {
          en: 'Control returns to user mode (`mode bit = 1`). The caller never needed to know how `open()` is implemented internally.',
          ar: 'يرجع التحكم لـ user mode (`mode bit = 1`) — والمبرمج لم يحتج أبدًا معرفة تفاصيل تنفيذ `open()` الداخلية.',
        },
      },
    ],
  },
  printf: {
    label: 'printf()',
    tableIndex: 2,
    impl: 'write() system call',
    steps: [
      {
        active: ['app'],
        mode: 'user',
        direction: 'none',
        arrow: 'printf("Greetings")',
        text: {
          en: 'The C program calls `printf("Greetings")` — a **standard C library function**, NOT a system call.',
          ar: 'برنامج الـ C ينادي `printf("Greetings")` — وهي دالة في مكتبة C القياسية، وليست system call.',
        },
      },
      {
        active: ['app', 'lib'],
        mode: 'user',
        direction: 'right',
        arrow: '→ C library',
        text: {
          en: 'The **standard C library** formats the output string — still running completely in **user mode** (`mode bit = 1`).',
          ar: 'مكتبة C القياسية تنسّق النص المطلوب طباعته — وكل ذلك ما زال في user mode (`mode bit = 1`).',
        },
      },
      {
        active: ['lib', 'interface'],
        mode: 'kernel',
        direction: 'down',
        arrow: 'write() ↓ (mode 1 → 0)',
        text: {
          en: 'The library invokes the **`write()` system call**, trapping across the boundary into kernel mode (`mode bit = 0`).',
          ar: 'المكتبة تنادي الـ system call المسؤولة عن الكتابة `write()` فينتقل التنفيذ إلى kernel mode (`mode bit = 0`).',
        },
      },
      {
        active: ['interface', 'table', 'impl'],
        mode: 'kernel',
        direction: 'right',
        arrow: '→ kernel write()',
        text: {
          en: 'The system-call table dispatches to the kernel’s `write()` implementation to send the characters to the output device.',
          ar: 'جدول الـ system calls يوجّه التنفيذ إلى دالة `write()` داخل الـ kernel لإخراج النص على الشاشة.',
        },
      },
      {
        active: ['lib'],
        mode: 'user',
        direction: 'up',
        arrow: 'return ↑ (mode 0 → 1)',
        text: {
          en: '`write()` returns status back to the standard C library in user mode.',
          ar: 'ترجع دالة `write()` بالنتيجة إلى مكتبة C في user mode.',
        },
      },
      {
        active: ['app'],
        mode: 'user',
        direction: 'up',
        arrow: 'return to main()',
        text: {
          en: '`printf()` returns to `main()`, hiding all low-level system-call details from the programmer.',
          ar: 'وترجع `printf()` إلى `main()` بعد أن أخفت كل تفاصيل الـ system call عن المبرمج.',
        },
      },
    ],
  },
}

function Box({ id, step, children, className }: { id: Node; step: Step; children: React.ReactNode; className?: string }) {
  const active = step.active.includes(id)
  return (
    <div className={cn('viz-node px-3 py-2 text-center', className)} data-active={active} data-dim={!active}>
      {children}
    </div>
  )
}

export function SystemCallFlowVisual({ title, hint }: { title: LText; hint?: LText }) {
  const { isArabic } = useLanguage()
  const [path, setPath] = useState<Path>('open')
  const [index, setIndex] = useState(0)
  const current = paths[path]
  const step = current.steps[index]!

  return (
    <VisualFrame
      title={title}
      hint={
        hint ?? {
          en: 'Compare open() and printf() crossing the user/kernel boundary.',
          ar: 'قارن بين مسار open() ومسار printf() عند عبور الحد بين user mode وkernel mode.',
        }
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5" dir="ltr">
          {(Object.keys(paths) as Path[]).map((candidate) => (
            <button
              key={candidate}
              type="button"
              onClick={() => {
                setPath(candidate)
                setIndex(0)
              }}
              aria-pressed={path === candidate}
              className={cn(
                'rounded-lg border px-3 py-1.5 font-mono text-[0.78rem] font-semibold transition-colors',
                path === candidate
                  ? 'border-cyan-neon/50 bg-cyan-neon/10 text-cyan-neon'
                  : 'border-line-soft bg-ink-900/50 text-mist-400 hover:text-mist-100',
              )}
            >
              {paths[candidate].label}
            </button>
          ))}
        </div>
        <span className={cn('badge', step.mode === 'user' ? 'badge-amber' : 'badge-cyan')} dir="ltr">
          {step.mode === 'user' ? 'User mode · bit = 1' : 'Kernel mode · bit = 0'}
        </span>
      </div>

      {/* Explicit dir="ltr" keeps syscall table on left pointing right into kernel implementation */}
      <div className="mt-4 rounded-xl border border-line-soft bg-ink-950/50 p-3 sm:p-4" dir="ltr">
        <div className="grid gap-2 sm:grid-cols-2">
          <Box id="app" step={step} className="sm:col-span-1">
            <p className="font-display text-[0.92rem] font-semibold text-mist-50">
              {path === 'open' ? 'user application' : 'C program — main()'}
            </p>
            <p className="font-mono text-[0.7rem] text-mist-400">
              {path === 'open' ? 'open()' : '#include <stdio.h> · printf("Greetings");'}
            </p>
          </Box>
          {path === 'printf' ? (
            <Box id="lib" step={step}>
              <p className="font-display text-[0.92rem] font-semibold text-mist-50">standard C library</p>
              <p className="font-mono text-[0.7rem] text-mist-400">printf() → invokes write()</p>
            </Box>
          ) : (
            <div className="hidden items-center justify-center gap-1.5 rounded-lg border border-dashed border-line-soft px-3 font-mono text-[0.7rem] text-mist-500 sm:flex">
              <span>{isArabic ? 'obeys API only' : 'obeys API only · hides kernel details'}</span>
              {isArabic ? (
                <>
                  <span aria-hidden="true" className="opacity-45">·</span>
                  <span className="font-arabic" lang="ar" dir="rtl">
                    يلتزم بالـ <bdi dir="ltr">API</bdi> فقط
                  </span>
                </>
              ) : null}
            </div>
          )}
        </div>

        <div className="my-3 flex items-center gap-2" aria-hidden="true">
          <span className="font-mono text-[0.6rem] uppercase tracking-wider text-amber-neon">user mode (1)</span>
          <span className="h-px flex-1 border-t border-dashed border-amber-neon/60" />
          <span className="inline-flex items-center gap-1 rounded-md border border-line bg-ink-800 px-2.5 py-0.5 font-mono text-[0.68rem] text-mist-100">
            {step.direction === 'down' ? <ArrowDown className="h-3 w-3 text-cyan-neon" /> : null}
            {step.direction === 'up' ? <ArrowUp className="h-3 w-3 text-teal-neon" /> : null}
            {step.direction === 'right' ? <ArrowRight className="h-3 w-3 text-violet-neon" /> : null}
            {step.arrow}
          </span>
          <span className="h-px flex-1 border-t border-dashed border-cyan-neon/60" />
          <span className="font-mono text-[0.6rem] uppercase tracking-wider text-cyan-neon">kernel mode (0)</span>
        </div>

        <Box id="interface" step={step} className="mb-3">
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-mist-200">
            system call interface
          </p>
        </Box>

        <div className="grid grid-cols-[4.8rem_auto_minmax(0,1fr)] items-center gap-2.5">
          <Box id="table" step={step} className="!px-1 !py-1.5">
            <ol className="space-y-0.5 font-mono text-[0.62rem]" aria-label="System-call table">
              {Array.from({ length: 7 }, (_, slot) => (
                <li
                  key={slot}
                  className={cn(
                    'rounded px-1',
                    slot === current.tableIndex ? 'bg-cyan-neon/25 font-bold text-cyan-50' : 'text-mist-500',
                  )}
                >
                  {slot === current.tableIndex ? 'i →' : '·'}
                </li>
              ))}
            </ol>
          </Box>
          <ArrowRight
            className={cn(
              'h-4 w-4 transition-colors',
              step.active.includes('table') && step.active.includes('impl') ? 'text-cyan-neon' : 'text-mist-600',
            )}
            aria-hidden="true"
          />
          <Box id="impl" step={step}>
            <p className="font-display text-[0.9rem] font-semibold text-mist-50">{current.impl}</p>
            <p className="font-mono text-[0.66rem] text-mist-400">kernel code · returns status + values</p>
          </Box>
        </div>
      </div>

      <div className="mt-3 rounded-xl border border-cyan-neon/20 bg-cyan-neon/[0.035] p-3.5" aria-live="polite">
        <BilingualProse text={step.text} className="text-[0.92rem]" />
      </div>

      <StepControls
        step={index}
        total={current.steps.length}
        onPrev={() => setIndex((value) => Math.max(0, value - 1))}
        onNext={() => setIndex((value) => Math.min(current.steps.length - 1, value + 1))}
        onReset={() => setIndex(0)}
      />
    </VisualFrame>
  )
}
