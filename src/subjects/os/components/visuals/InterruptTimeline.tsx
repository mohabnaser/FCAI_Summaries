import { useEffect, useState } from 'react'
import { Activity, Cpu, HardDrive, Zap } from 'lucide-react'
import type { LText } from '../../types'
import { BilingualProse } from '../ui/Text'
import { cn } from '../../lib/cn'
import { StepControls, VisualFrame } from './VisualFrame'

const steps = [
  {
    title: 'User process executing',
    description: {
      en: 'The CPU executes the user process normally while the I/O device sits idle.',
      ar: 'الـ CPU بينفّذ عملية المستخدم (user process) بشكل طبيعي وجهاز الـ I/O فاضي (idle).',
    },
    note: {
      en: 'No OS code runs while the user process executes uninterrupted.',
      ar: 'مفيش كود OS بيشتغل طول ما عملية المستخدم شغالة بدون مقاطعة.',
    },
  },
  {
    title: 'I/O request starts transfer',
    description: {
      en: 'An I/O request passes to the controller, which begins transferring data between the device and its local buffer.',
      ar: 'طلب الـ I/O بيوصل للـ controller اللي بيبدأ نقل البيانات بين الجهاز والـ local buffer بتاعه.',
    },
    note: {
      en: 'The CPU hands off the transfer to the controller instead of polling the device.',
      ar: 'الـ CPU بيسلّم النقل للـ controller بدل ما يضيع وقته في الـ polling.',
    },
  },
  {
    title: 'CPU & device run concurrently',
    description: {
      en: 'While the I/O device transfers data into its local buffer, the CPU continues executing user instructions concurrently.',
      ar: 'أثناء نقل الجهاز للبيانات جوه الـ local buffer، الـ CPU بيكمل تنفيذ الأوامر بالتوازي (concurrently).',
    },
    note: {
      en: 'Concurrent CPU + device execution is the core benefit of interrupt-driven I/O.',
      ar: 'التشغيل المتوازي بين الـ CPU والجهاز هو الفايدة الأساسية لـ interrupt-driven I/O.',
    },
  },
  {
    title: 'Transfer done → Hardware interrupt!',
    description: {
      en: 'The device finishes the transfer and immediately asserts a hardware interrupt. The CPU pauses user code, saves registers and PC, and jumps to the ISR via the interrupt vector.',
      ar: 'الجهاز بيخلص النقل ويبعت hardware interrupt فورًا. الـ CPU بيوقف التنفيذ ويحفظ الـ registers والـ PC وينط للـ ISR عبر الـ interrupt vector.',
    },
    note: {
      en: 'Notice the ISR slice begins almost at once after the transfer completes: the CPU first finishes its current instruction.',
      ar: 'لاحظ إن الـ ISR بيبدأ على طول تقريبًا بعد ما النقل يخلص: الـ CPU بيكمّل الـ instruction اللي في إيده الأول.',
    },
  },
  {
    title: 'ISR finishes & user process resumes',
    description: {
      en: 'The OS restores the saved registers and program counter, and the user process resumes right at the interrupted instruction.',
      ar: 'نظام التشغيل بيرجّع الـ registers والـ program counter المحفوظين، وعملية المستخدم بتكمل من نفس التعليمة اللي اتقطعت عندها.',
    },
    note: {
      en: 'The device returns to idle until the next I/O operation is requested.',
      ar: 'والجهاز بيرجع لحالة idle لحد ما يُطلب منه عملية I/O جديدة.',
    },
  },
] as const

const cpuSegments = [
  { id: 'u1', label: 'User process', start: 0, end: 1, tone: 'cyan', stages: [0] },
  { id: 'req', label: 'I/O req', start: 1, end: 1.5, tone: 'amber', stages: [1] },
  { id: 'u2', label: 'User executing', start: 1.5, end: 3.5, tone: 'cyan', stages: [2] },
  { id: 'isr', label: 'OS / ISR', start: 3.5, end: 4.5, tone: 'amber', stages: [3] },
  { id: 'u3', label: 'User resumes', start: 4.5, end: 6, tone: 'teal', stages: [4] },
] as const

const deviceSegments = [
  { id: 'idle1', label: 'idle', start: 0, end: 1.5, tone: 'muted', stages: [0, 1] },
  { id: 'transfer', label: 'I/O transfer', start: 1.5, end: 3.5, tone: 'violet', stages: [1, 2] },
  { id: 'done', label: 'done (IRQ)', start: 3.5, end: 4.5, tone: 'amber', stages: [3] },
  { id: 'idle2', label: 'idle', start: 4.5, end: 6, tone: 'muted', stages: [4] },
] as const

const toneClasses = {
  cyan: 'border-cyan-neon/50 bg-cyan-neon/15 text-cyan-100',
  teal: 'border-teal-neon/50 bg-teal-neon/15 text-teal-100',
  violet: 'border-violet-neon/50 bg-violet-neon/15 text-violet-100',
  amber: 'border-amber-neon/55 bg-amber-neon/15 text-amber-100',
  muted: 'border-line bg-ink-800/60 text-mist-500',
} as const

function TimelineLane({
  icon: Icon,
  label,
  segments,
  step,
}: {
  icon: typeof Cpu
  label: string
  segments: readonly {
    id: string
    label: string
    start: number
    end: number
    tone: keyof typeof toneClasses
    stages: readonly number[]
  }[]
  step: number
}) {
  return (
    <div className="grid grid-cols-1 gap-1 sm:grid-cols-[4.5rem_1fr] sm:items-center sm:gap-2">
      <div className="flex items-center gap-1.5 text-[0.72rem] font-medium text-mist-400 sm:text-[0.78rem]">
        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
        {label}
      </div>
      <div className="relative h-10 overflow-hidden rounded-lg border border-line-soft bg-ink-950/65">
        {segments.map((segment) => {
          const active = segment.stages.includes(step)
          return (
            <div
              key={segment.id}
              className={cn(
                'absolute inset-y-0 flex items-center justify-center border-e px-0.5 text-center font-mono text-[0.62rem] font-semibold leading-tight tracking-tight transition-all duration-300 sm:px-1 sm:text-[0.65rem]',
                toneClasses[segment.tone],
                active ? 'z-10 opacity-100' : 'opacity-40',
              )}
              style={{
                left: `${(segment.start / 6) * 100}%`,
                width: `${((segment.end - segment.start) / 6) * 100}%`,
                boxShadow: active ? '0 0 22px -6px var(--color-cyan-neon)' : undefined,
              }}
            >
              <span className="truncate">{segment.label}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function InterruptTimelineVisual({ title, hint }: { title: LText; hint?: LText }) {
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)
  const current = steps[step]!

  useEffect(() => {
    if (!playing) return
    if (step >= steps.length - 1) {
      setPlaying(false)
      return
    }
    const timer = window.setTimeout(() => setStep((value) => value + 1), 1500)
    return () => window.clearTimeout(timer)
  }, [playing, step])

  const togglePlay = () => {
    if (!playing && step >= steps.length - 1) setStep(0)
    setPlaying((value) => !value)
  }

  return (
    <VisualFrame title={title} hint={hint}>
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {steps.map((item, index) => (
              <button
                key={item.title}
                type="button"
                onClick={() => {
                  setPlaying(false)
                  setStep(index)
                }}
                className={cn(
                  'flex-none rounded-full border px-2.5 py-1 font-mono text-[0.7rem] transition-colors',
                  index === step
                    ? 'border-cyan-neon/55 bg-cyan-neon/10 text-cyan-neon'
                    : 'border-line bg-ink-900/70 text-mist-500 hover:text-mist-200',
                )}
                aria-pressed={index === step}
              >
                {index + 1}
              </button>
            ))}
          </div>
          {step === 3 ? (
            <span className="badge badge-amber inline-flex items-center gap-1">
              <Zap className="h-3 w-3" aria-hidden="true" />
              interrupt
            </span>
          ) : (
            <span className="badge">
              <Activity className="h-3 w-3" aria-hidden="true" />
              step {step + 1}
            </span>
          )}
        </div>

        <div className="rounded-xl border border-line-soft bg-ink-950/45 p-3" dir="ltr">
          <div className="mb-1.5 flex items-center justify-between text-[0.7rem] text-mist-500">
            <span className="font-mono uppercase tracking-wider">Single-Process Timeline</span>
            <span>time →</span>
          </div>
          <TimelineLane icon={Cpu} label="CPU" segments={cpuSegments} step={step} />
          <div className="relative my-1 h-5">
            {step === 3 ? (
              <div className="absolute inset-x-10 top-0 flex items-center gap-1 text-[0.7rem] text-amber-neon">
                <span className="h-px flex-1 bg-amber-neon/40" />
                <Zap className="h-3 w-3" aria-hidden="true" />
                <span className="font-mono">device → CPU interrupt (ISR starts immediately)</span>
                <span className="h-px flex-1 bg-amber-neon/40" />
              </div>
            ) : null}
          </div>
          <TimelineLane icon={HardDrive} label="Device" segments={deviceSegments} step={step} />
          <div className="ms-0 mt-1.5 grid grid-cols-6 text-center font-mono text-[0.65rem] text-mist-500 sm:ms-[4.5rem]">
            {[0, 1, 2, 3, 4, 5].map((tick) => (
              <span key={tick}>{tick}</span>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-cyan-neon/20 bg-cyan-neon/[0.04] p-3.5" aria-live="polite">
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-cyan-neon">
            {current.title}
          </p>
          <BilingualProse text={current.description} className="mt-1.5 text-[0.9rem]" />
          <div className="mt-2.5 border-t border-line-soft pt-2.5">
            <p className="font-mono text-[0.65rem] uppercase tracking-wider text-mist-400">
              Key point
            </p>
            <BilingualProse text={current.note} className="mt-1 text-[0.84rem] text-mist-300" />
          </div>
        </div>

        <StepControls
          step={step}
          total={steps.length}
          playing={playing}
          onTogglePlay={togglePlay}
          onPrev={() => {
            setPlaying(false)
            setStep((value) => Math.max(0, value - 1))
          }}
          onNext={() => {
            setPlaying(false)
            setStep((value) => Math.min(steps.length - 1, value + 1))
          }}
          onReset={() => {
            setPlaying(false)
            setStep(0)
          }}
        />
      </div>
    </VisualFrame>
  )
}
