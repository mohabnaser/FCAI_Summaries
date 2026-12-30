import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, FileText } from 'lucide-react'
import type { LText } from '../../../types'
import { useLanguage } from '../../../context/LanguageContext'
import { BilingualProse, RichText } from '../../ui/Text'
import { cn } from '../../../lib/cn'
import { StepControls, VisualFrame } from '../VisualFrame'

type Scenario = 'normal' | 'missing-input' | 'output-exists'
type Category = 'device' | 'file' | 'process'

interface Call {
  label: string
  ar: string
  category: Category
  note?: string
}

const categoryStyle: Record<Category, { label: string; labelAr: string; chip: string }> = {
  device: {
    label: 'device / console I/O',
    labelAr: 'أجهزة و I/O',
    chip: 'border-violet-neon/40 bg-violet-neon/[0.08] text-violet-neon',
  },
  file: {
    label: 'file management',
    labelAr: 'إدارة الملفات',
    chip: 'border-teal-neon/40 bg-teal-neon/[0.08] text-teal-neon',
  },
  process: {
    label: 'process control',
    labelAr: 'تحكم في الـ process',
    chip: 'border-amber-neon/40 bg-amber-neon/[0.08] text-amber-neon',
  },
}

const BLOCKS = 3

function buildCalls(scenario: Scenario): Call[] {
  const calls: Call[] = [
    { label: 'Write prompt to screen', ar: 'يكتب على الشاشة: اكتب اسم الـ input file', category: 'device', note: 'acquire input name' },
    { label: 'Accept input', ar: 'يقرا اسم الـ input file من المستخدم', category: 'device', note: 'acquire input name' },
    { label: 'Write prompt to screen', ar: 'يكتب على الشاشة: اكتب اسم الـ output file', category: 'device', note: 'acquire output name' },
    { label: 'Accept input', ar: 'يقرا اسم الـ output file من المستخدم', category: 'device', note: 'acquire output name' },
    { label: 'Open the input file', ar: 'يفتح الـ input file', category: 'file' },
  ]
  if (scenario === 'missing-input') {
    return [
      ...calls,
      {
        label: 'File doesn’t exist → abort',
        ar: 'الـ input file مش موجود، فالبرنامج يعمل abort',
        category: 'process',
        note: 'abnormal termination',
      },
    ]
  }
  calls.push({ label: 'Create output file', ar: 'ينشئ الـ output file', category: 'file' })
  if (scenario === 'output-exists') {
    return [
      ...calls,
      {
        label: 'File exists → abort',
        ar: 'الـ output file موجود أصلًا، فالبرنامج يعمل abort',
        category: 'process',
        note: 'abnormal termination',
      },
    ]
  }
  for (let block = 1; block <= BLOCKS; block += 1) {
    calls.push({
      label: `Read from input file (block ${block})`,
      ar: `يقرا block ${block} من الـ input file`,
      category: 'file',
      note: 'loop',
    })
    calls.push({
      label: `Write to output file (block ${block})`,
      ar: `يكتب block ${block} في الـ output file`,
      category: 'file',
      note: 'loop',
    })
  }
  calls.push(
    { label: 'Read from input file → returns 0 (EOF)', ar: 'الـ read() رجّعت 0 يعني الـ file خلص (EOF)، فالـ loop بيقف', category: 'file', note: 'loop ends' },
    { label: 'Close output file', ar: 'يقفل الـ output file', category: 'file' },
    { label: 'Write completion message to screen', ar: 'يكتب على الشاشة إن النسخ خلص', category: 'device' },
    { label: 'Terminate normally', ar: 'البرنامج ينتهي عادي (exit)', category: 'process' },
  )
  return calls
}

const scenarioText: Record<Scenario, { label: string; labelAr: string; text: LText }> = {
  normal: {
    label: 'Normal copy',
    labelAr: 'نسخ عادي',
    text: {
      en: 'Even a trivial 3-block file copy issues well over a dozen individual system calls — which is why programmers normally work through a high-level API.',
      ar: 'حتى file صغير فيه 3 blocks محتاج أكتر من 12 system call. عشان كده المبرمجين بيستخدموا API.',
    },
  },
  'missing-input': {
    label: 'Input missing',
    labelAr: 'الـ input مش موجود',
    text: {
      en: 'If the input file does not exist, the program aborts abnormally right after open() fails.',
      ar: 'لو الـ input file مش موجود، الـ open() بتفشل والبرنامج يعمل abort على طول.',
    },
  },
  'output-exists': {
    label: 'Output exists',
    labelAr: 'الـ output موجود أصلًا',
    text: {
      en: 'If the output file already exists, creating it fails and the program aborts before copying begins.',
      ar: 'لو الـ output file موجود أصلًا، الـ create بتفشل والبرنامج يعمل abort قبل ما يبدأ النسخ.',
    },
  },
}

export function FileCopySyscallsVisual({ title, hint }: { title: LText; hint?: LText }) {
  const [scenario, setScenario] = useState<Scenario>('normal')
  const [step, setStep] = useState(0)
  const { isArabic } = useLanguage()
  const calls = useMemo(() => buildCalls(scenario), [scenario])
  const done = calls.slice(0, step + 1)
  const activeRef = useRef<HTMLLIElement | null>(null)
  const didMountRef = useRef(false)

  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true
      return
    }
    activeRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [step, scenario])

  const counts = done.reduce<Record<Category, number>>(
    (acc, call) => ({ ...acc, [call.category]: acc[call.category] + 1 }),
    { device: 0, file: 0, process: 0 },
  )

  return (
    <VisualFrame
      title={title}
      hint={
        hint ?? {
          en: 'Pick a scenario and step through every system call in the copy sequence.',
          ar: 'اختار حالة وامشي مع الـ system calls خطوة بخطوة.',
        }
      }
    >
      <div className="flex flex-wrap items-center gap-2" dir="ltr">
        {(Object.keys(scenarioText) as Scenario[]).map((candidate) => (
          <button
            key={candidate}
            type="button"
            onClick={() => {
              setScenario(candidate)
              setStep(0)
            }}
            aria-pressed={scenario === candidate}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[0.8rem] font-semibold transition-colors',
              scenario === candidate
                ? 'border-cyan-neon/50 bg-cyan-neon/10 text-cyan-neon'
                : 'border-line-soft bg-ink-900/50 text-mist-400 hover:text-mist-100',
            )}
          >
            <span>{scenarioText[candidate].label}</span>
            {isArabic && /[\u0600-\u06FF]/.test(scenarioText[candidate].labelAr) ? (
              <>
                <span aria-hidden="true" className="opacity-45">·</span>
                <span className="font-arabic text-[0.74rem] font-normal opacity-85" lang="ar" dir="rtl">
                  {scenarioText[candidate].labelAr}
                </span>
              </>
            ) : null}
          </button>
        ))}
      </div>

      <div
        className="mt-3 flex items-center justify-center gap-3 rounded-xl border border-line-soft bg-ink-950/50 px-3 py-2.5 text-[0.82rem] text-mist-200"
        dir="ltr"
      >
        <span className="inline-flex items-center gap-1.5">
          <FileText className="h-4 w-4 text-teal-neon" aria-hidden="true" /> source file
        </span>
        <ArrowRight className="h-4 w-4 text-mist-500" aria-hidden="true" />
        <span className="inline-flex items-center gap-1.5">
          <FileText className="h-4 w-4 text-amber-neon" aria-hidden="true" /> destination file
        </span>
      </div>

      <div className="mt-3 grid gap-3 md:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]">
        <ol
          className="max-h-[22rem] space-y-1 overflow-y-auto rounded-xl border border-line-soft bg-ink-950/50 p-2.5"
          aria-label="System-call sequence"
        >
          {calls.map((call, index) => (
            <li
              key={`${call.label}-${index}`}
              ref={index === step ? activeRef : undefined}
              onClick={() => setStep(index)}
              className={cn(
                'flex cursor-pointer items-start gap-2 rounded-lg px-2 py-1.5 text-[0.82rem] transition-colors hover:bg-ink-900/60',
                index === step && 'bg-cyan-neon/10 ring-1 ring-cyan-neon/40',
                index > step && 'opacity-45',
              )}
            >
              <span className="mt-0.5 w-6 flex-none text-right font-mono text-[0.68rem] text-mist-500">
                {index + 1}
              </span>
              <span className="min-w-0 flex-1 text-mist-100">
                <span className="block" dir="ltr">
                  {call.label}
                  {call.note ? <span className="ms-1.5 text-[0.7rem] text-mist-500">· {call.note}</span> : null}
                </span>
                {isArabic ? (
                  <span className="ar-inline !mt-0.5 !text-[0.78rem]" lang="ar" dir="rtl">
                    <RichText text={call.ar} rtl />
                  </span>
                ) : null}
              </span>
              <span
                className={cn(
                  'mt-0.5 hidden flex-none rounded-md border px-1.5 py-0.5 font-mono text-[0.6rem] sm:inline',
                  categoryStyle[call.category].chip,
                )}
              >
                {call.category}
              </span>
            </li>
          ))}
        </ol>

        <div className="space-y-2">
          <div className="rounded-xl border border-line-soft bg-ink-900/55 p-3">
            <p className="inline-flex items-center gap-1.5 font-mono text-[0.62rem] uppercase tracking-wider text-mist-500" dir="ltr">
              <span>System calls so far</span>
              {isArabic ? (
                <>
                  <span aria-hidden="true" className="opacity-45">·</span>
                  <span className="font-arabic normal-case tracking-normal" lang="ar" dir="rtl">
                    عدد الـ calls
                  </span>
                </>
              ) : null}
            </p>
            <p className="mt-1 font-display text-[2rem] font-bold leading-none text-cyan-neon">{done.length}</p>
            <ul className="mt-2 space-y-1">
              {(Object.keys(categoryStyle) as Category[]).map((category) => (
                <li key={category} className="flex items-center justify-between gap-2 text-[0.76rem]">
                  <span className={cn('rounded-md border px-1.5 py-0.5', categoryStyle[category].chip)}>
                    {isArabic ? categoryStyle[category].labelAr : categoryStyle[category].label}
                  </span>
                  <span className="font-mono text-mist-200">{counts[category]}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-cyan-neon/20 bg-cyan-neon/[0.035] p-3" aria-live="polite">
            <BilingualProse text={scenarioText[scenario].text} className="text-[0.86rem]" />
          </div>
        </div>
      </div>

      <StepControls
        step={step}
        total={calls.length}
        onPrev={() => setStep((value) => Math.max(0, value - 1))}
        onNext={() => setStep((value) => Math.min(calls.length - 1, value + 1))}
        onReset={() => setStep(0)}
        label="Call"
      />
    </VisualFrame>
  )
}
