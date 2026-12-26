import { useState } from 'react'
import { Cpu, HardDrive, MemoryStick, Microchip } from 'lucide-react'
import type { LText } from '../../../types'
import { useLanguage } from '../../../context/LanguageContext'
import { BilingualProse } from '../../ui/Text'
import { cn } from '../../../lib/cn'
import { StepControls, VisualFrame } from '../VisualFrame'

type Mode = 'one' | 'two'
type Where = 'cpu' | 'rom' | 'disk' | 'memory'

interface Step {
  title: string
  titleAr: string
  where: Where[]
  memory: string[]
  text: LText
  grub?: boolean
}

const grubEntries = [
  { id: 'a', label: 'Linux 3.10 · disk 0 · default options', kernel: 'kernel 3.10', disk: 'disk 0' },
  { id: 'b', label: 'Linux 3.10 · disk 0 · recovery (single-user) options', kernel: 'kernel 3.10 (recovery)', disk: 'disk 0' },
  { id: 'c', label: 'Linux 3.2 · disk 1 · older kernel version', kernel: 'kernel 3.2', disk: 'disk 1' },
]

function buildSteps(mode: Mode, chosen: { kernel: string; disk: string } | null): Step[] {
  const kernelLabel = chosen ? chosen.kernel : 'kernel'
  const start: Step[] = [
    {
      title: 'Power on',
      titleAr: 'تشغيل الطاقة',
      where: ['cpu'],
      memory: [],
      text: {
        en: 'When power is initialized, **execution starts at a fixed memory location**.',
        ar: 'عند تشغيل الكهرباء، يبدأ التنفيذ من عنوان ثابت في الـ memory (fixed memory location).',
      },
    },
    {
      title: 'Firmware ROM',
      titleAr: 'قراءة Firmware ROM',
      where: ['cpu', 'rom'],
      memory: [],
      text: {
        en: 'That fixed location resides in **firmware ROM**, which holds the **initial boot code**.',
        ar: 'العنوان الثابت موجود في firmware ROM الذي يحتفظ بكود الإقلاع الأولي (initial boot code).',
      },
    },
  ]
  const end: Step[] = [
    {
      title: 'Locate the kernel',
      titleAr: 'إيجاد الـ Kernel',
      // In two-step mode, GRUB / bootstrap loader is already running in main memory!
      where: mode === 'two' ? ['memory', 'disk'] : ['rom', 'disk'],
      memory: mode === 'two' ? ['bootstrap loader'] : [],
      text: chosen
        ? {
            en: `The **bootstrap loader** (running in memory) locates **${chosen.kernel}** on **${chosen.disk}**.`,
            ar: `الـ bootstrap loader (الشغّال في الذاكرة) يعثر على ${chosen.kernel} على ${chosen.disk}.`,
          }
        : {
            en: 'The **bootstrap loader** locates the operating-system kernel on disk.',
            ar: 'الـ bootstrap loader يعثر على نواة نظام التشغيل (kernel) على القرص.',
          },
    },
    {
      title: 'Load it into memory',
      titleAr: 'تحميل الـ Kernel في الذاكرة',
      where: ['disk', 'memory'],
      memory: [...(mode === 'two' ? ['bootstrap loader'] : []), kernelLabel],
      text: {
        en: 'It **loads the kernel into main memory**.',
        ar: 'ثم يحمّل الـ kernel داخل الـ main memory.',
      },
    },
    {
      title: 'Start the kernel',
      titleAr: 'تشغيل الـ Kernel',
      where: ['cpu', 'memory'],
      memory: [kernelLabel],
      text: {
        en: 'It **starts the kernel**. Once the kernel finishes loading, the system is running.',
        ar: 'ثم يبدأ تشغيل الـ kernel — وبمجرد اكتمال التحميل يصبح النظام يعمل بالكامل.',
      },
    },
  ]
  if (mode === 'one') {
    return [
      ...start,
      {
        title: 'Bootstrap loader in ROM/EEPROM',
        titleAr: 'تشغيل الـ Bootstrap Loader',
        where: ['rom'],
        memory: [],
        text: {
          en: 'A small piece of code — the **bootstrap loader**, stored in **ROM or EEPROM** — takes control.',
          ar: 'كود صغير هو الـ bootstrap loader المتخزن في ROM أو EEPROM يستلم التحكم.',
        },
      },
      ...end,
    ]
  }
  return [
    ...start,
    {
      title: 'ROM loads the boot block',
      titleAr: 'تحميل الـ Boot Block',
      where: ['rom', 'disk', 'memory'],
      memory: ['boot block'],
      text: {
        en: 'Two-step boot: ROM code loads a **boot block at a fixed location** on disk into memory.',
        ar: 'إقلاع على خطوتين: كود الـ ROM يحمّل boot block من موقع ثابت على القرص إلى الذاكرة.',
      },
    },
    {
      title: 'Boot block loads the loader',
      titleAr: 'تحميل الـ Bootstrap Loader من القرص',
      where: ['disk', 'memory'],
      memory: ['boot block', 'bootstrap loader'],
      text: {
        en: 'The boot block **loads the full bootstrap loader from disk** into main memory.',
        ar: 'الـ boot block يحمّل برنامج الـ bootstrap loader الكامل من القرص إلى الذاكرة.',
      },
    },
    {
      title: 'GRUB menu',
      titleAr: 'قائمة GRUB',
      where: ['memory'],
      memory: ['bootstrap loader'],
      grub: true,
      text: {
        en: '**GRUB**, a common bootstrap loader, allows selecting the kernel **from multiple disks, kernel versions, and kernel options**. Pick an entry below.',
        ar: 'برنامج GRUB (أشهر bootstrap loader) يسمح باختيار الـ kernel من عدة أقراص وإصدارات وخيارات تشغيل — اختار واحد بالأسفل.',
      },
    },
    ...end,
  ]
}

export function BootSequenceVisual({ title, hint }: { title: LText; hint?: LText }) {
  const { isArabic } = useLanguage()
  const [mode, setMode] = useState<Mode>('one')
  const [step, setStep] = useState(0)
  const [entry, setEntry] = useState(grubEntries[0]!.id)
  const chosen = grubEntries.find((candidate) => candidate.id === entry) ?? grubEntries[0]!
  const steps = buildSteps(mode, mode === 'two' ? { kernel: chosen.kernel, disk: chosen.disk } : null)
  const current = steps[Math.min(step, steps.length - 1)]!

  const place = (id: Where, label: string, Icon: typeof Cpu) => (
    <div
      className="viz-node flex items-center gap-2 px-3 py-2"
      data-active={current.where.includes(id)}
      data-dim={!current.where.includes(id)}
    >
      <Icon className="h-4 w-4 text-cyan-neon" aria-hidden="true" />
      <span className="text-[0.84rem] font-semibold text-mist-50">{label}</span>
    </div>
  )

  return (
    <VisualFrame
      title={title}
      hint={
        hint ?? {
          en: 'Step through one-step ROM boot or the two-step boot-block + GRUB path.',
          ar: 'تتبّع الإقلاع ذي الخطوة الواحدة أو مسار الخطوتين مع boot block وGRUB.',
        }
      }
    >
      <div className="flex flex-wrap gap-1.5" dir="ltr">
        {(['one', 'two'] as Mode[]).map((candidate) => (
          <button
            key={candidate}
            type="button"
            onClick={() => {
              setMode(candidate)
              setStep(0)
            }}
            aria-pressed={mode === candidate}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[0.8rem] font-semibold transition-colors',
              mode === candidate
                ? 'border-cyan-neon/50 bg-cyan-neon/10 text-cyan-neon'
                : 'border-line-soft bg-ink-900/50 text-mist-400 hover:text-mist-100',
            )}
          >
            <span>{candidate === 'one' ? '1-Step: ROM loader' : '2-Step: Boot block + GRUB'}</span>
            {isArabic ? (
              <>
                <span aria-hidden="true" className="opacity-45">·</span>
                <span className="font-arabic text-[0.74rem] font-normal opacity-85" lang="ar" dir="rtl">
                  {candidate === 'one' ? 'خطوة واحدة' : 'خطوتان'}
                </span>
              </>
            ) : null}
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]" dir="ltr">
        <div className="grid grid-cols-2 gap-2">
          {place('cpu', 'CPU', Cpu)}
          {place('rom', 'ROM / EEPROM', Microchip)}
          {place('disk', 'Disk', HardDrive)}
          {place('memory', 'Main memory', MemoryStick)}
          <div className="col-span-2 rounded-lg border border-line-soft bg-ink-950/50 p-2">
            <p className="inline-flex items-center gap-1.5 font-mono text-[0.6rem] uppercase tracking-wider text-mist-500">
              <span>in memory now</span>
              {isArabic ? (
                <>
                  <span aria-hidden="true" className="opacity-45">·</span>
                  <span className="font-arabic normal-case tracking-normal" lang="ar" dir="rtl">
                    المحمّل بالذاكرة
                  </span>
                </>
              ) : null}
            </p>
            <div className="mt-1 flex min-h-[1.75rem] flex-wrap gap-1">
              {current.memory.length === 0 ? (
                <span className="text-[0.74rem] text-mist-600">nothing loaded yet</span>
              ) : null}
              {current.memory.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-teal-neon/50 bg-teal-neon/10 px-2 py-0.5 font-mono text-[0.7rem] text-teal-50"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <ol className="space-y-1" aria-label="Boot steps">
            {steps.map((entryStep, index) => (
              <li key={entryStep.title}>
                <button
                  type="button"
                  onClick={() => setStep(index)}
                  aria-current={index === step ? 'step' : undefined}
                  className={cn(
                    'flex w-full items-center justify-between gap-2 rounded-lg px-2 py-1 text-left text-[0.8rem] transition-colors',
                    index === step
                      ? 'bg-cyan-neon/10 text-cyan-neon ring-1 ring-cyan-neon/40'
                      : index < step
                        ? 'text-mist-300 hover:bg-ink-900/50'
                        : 'text-mist-600 hover:bg-ink-900/40 hover:text-mist-300',
                  )}
                >
                  <span className="flex items-center gap-2">
                    <span className="w-4 font-mono text-[0.66rem]">{index + 1}</span>
                    <span>{entryStep.title}</span>
                  </span>
                  {isArabic ? (
                    <span className="font-arabic text-[0.72rem] opacity-80" lang="ar" dir="rtl">
                      {entryStep.titleAr}
                    </span>
                  ) : null}
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {current.grub ? (
        <div className="mt-3 rounded-xl border border-teal-neon/35 bg-ink-950 p-3 font-mono text-[0.76rem] text-mist-200" dir="ltr">
          <p className="mb-1.5 text-center text-mist-400">GNU GRUB</p>
          <ul className="space-y-1" role="radiogroup" aria-label="GRUB menu">
            {grubEntries.map((candidate) => (
              <li key={candidate.id}>
                <button
                  type="button"
                  role="radio"
                  aria-checked={entry === candidate.id}
                  onClick={() => setEntry(candidate.id)}
                  className={cn(
                    'w-full rounded px-2 py-1 text-left transition-colors',
                    entry === candidate.id ? 'bg-teal-neon/20 text-teal-neon' : 'hover:bg-ink-800',
                  )}
                >
                  {entry === candidate.id ? '▶ ' : '  '}
                  {candidate.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="mt-3 rounded-xl border border-cyan-neon/20 bg-cyan-neon/[0.035] p-3.5" aria-live="polite">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="font-mono text-[0.66rem] font-semibold uppercase tracking-[0.13em] text-cyan-neon" dir="ltr">
            Step {step + 1} · {current.title}
          </p>
          {isArabic ? (
            <p className="font-arabic text-[0.8rem] font-semibold text-cyan-200/90" lang="ar" dir="rtl">
              {current.titleAr}
            </p>
          ) : null}
        </div>
        <BilingualProse text={current.text} className="mt-1 text-[0.92rem]" />
      </div>

      <StepControls
        step={step}
        total={steps.length}
        onPrev={() => setStep((value) => Math.max(0, value - 1))}
        onNext={() => setStep((value) => Math.min(steps.length - 1, value + 1))}
        onReset={() => setStep(0)}
      />
    </VisualFrame>
  )
}
