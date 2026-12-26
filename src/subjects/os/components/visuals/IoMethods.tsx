import { useState } from 'react'
import { Clock3, Cpu, HardDrive, User, Zap } from 'lucide-react'
import type { LText } from '../../types'
import { BilingualProse } from '../ui/Text'
import { useLanguage } from '../../context/LanguageContext'
import { cn } from '../../lib/cn'
import { StepControls, VisualFrame } from './VisualFrame'

type IoMode = 'sync' | 'async'

interface SwimlaneStep {
  title: string
  userState: 'running' | 'blocked' | 'request' | 'resume'
  userLabel: string
  kernelLabel: string
  hardwareLabel: string
  control: string
  detail: LText
}

interface IoScenario {
  label: string
  labelAr: string
  short: string
  icon: typeof Clock3
  summary: LText
  steps: SwimlaneStep[]
}

const scenarios: Record<IoMode, IoScenario> = {
  sync: {
    label: 'Synchronous I/O',
    labelAr: 'متزامن · ينتظر',
    short: 'caller waits',
    icon: Clock3,
    summary: {
      en: 'Control returns to the user program only after the I/O operation finishes. At most one I/O request is outstanding at a time.',
      ar: 'التحكم بيرجع لبرنامج المستخدم بعد انتهاء عملية الـ I/O فقط، وبيكون فيه طلب I/O واحد بالكتير في نفس الوقت.',
    },
    steps: [
      {
        title: '1 · Request issued',
        userState: 'request',
        userLabel: 'Calls I/O → enters kernel',
        kernelLabel: 'Device driver starts controller',
        hardwareLabel: 'Transfer begins',
        control: 'OS takes control',
        detail: {
          en: 'The user process issues an I/O request. Control enters the kernel and the device driver initiates the transfer.',
          ar: 'عملية المستخدم بتطلب I/O فينتقل التحكم للـ kernel ويبدأ الـ device driver تشغيل الجهاز.',
        },
      },
      {
        title: '2 · Caller stalls during transfer',
        userState: 'blocked',
        userLabel: 'STALLED (wait instruction / loop)',
        kernelLabel: 'Waiting for hardware interrupt',
        hardwareLabel: 'Moving data to local buffer',
        control: 'Not returned to user',
        detail: {
          en: 'While hardware transfers data, the user process cannot proceed — either a wait instruction idles the CPU or a wait loop spins.',
          ar: 'أثناء نقل الجهاز للبيانات، عملية المستخدم بتقف تستنى (إما بـ wait instruction أو wait loop) ومش بتكمل شغل.',
        },
      },
      {
        title: '3 · Hardware interrupt arrives',
        userState: 'blocked',
        userLabel: 'Still waiting',
        kernelLabel: 'Interrupt handler processes done',
        hardwareLabel: 'Raises completion interrupt',
        control: 'Interrupt serviced',
        detail: {
          en: 'The controller finishes the transfer and raises a hardware interrupt. The kernel interrupt handler records completion and moves data.',
          ar: 'الـ controller بيخلص النقل ويبعت hardware interrupt، والـ interrupt handler بيعالج الانتهاء ويجهّز البيانات.',
        },
      },
      {
        title: '4 · Control returns to user',
        userState: 'resume',
        userLabel: 'Resumes with completed data',
        kernelLabel: 'Returns control to user mode',
        hardwareLabel: 'Idle',
        control: 'Returned AFTER completion',
        detail: {
          en: 'Only after the I/O completes does control return to the user process with the ready data.',
          ar: 'دلوقتي بس — بعد اكتمال الـ I/O بالكامل — بيرجع التحكم لبرنامج المستخدم ومعاه البيانات جاهزة.',
        },
      },
    ],
  },
  async: {
    label: 'Asynchronous I/O',
    labelAr: 'غير متزامن · يرجع فورًا',
    short: 'caller continues',
    icon: Zap,
    summary: {
      en: 'Control returns to the user program immediately without waiting for I/O completion. Multiple requests can overlap via the device-status table.',
      ar: 'التحكم بيرجع لبرنامج المستخدم فورًا بدون انتظار اكتمال الـ I/O، ويمكن تنفيذ عدة طلبات بالتوازي عبر الـ device-status table.',
    },
    steps: [
      {
        title: '1 · Request issued',
        userState: 'request',
        userLabel: 'Calls I/O → returns immediately',
        kernelLabel: 'Driver starts device & updates table',
        hardwareLabel: 'Transfer begins',
        control: 'Returned BEFORE completion',
        detail: {
          en: 'The user process starts I/O, the driver logs it in the device-status table, and control returns to the user process right away.',
          ar: 'عملية المستخدم تبدأ طلب الـ I/O، والـ driver يسجّله في الـ device-status table، ويرجع التحكم فورًا لبرنامج المستخدم.',
        },
      },
      {
        title: '2 · Concurrent execution',
        userState: 'running',
        userLabel: 'EXECUTING useful code concurrently',
        kernelLabel: 'Tracking device in status table',
        hardwareLabel: 'Moving data to local buffer',
        control: 'User + device overlap',
        detail: {
          en: 'The user program keeps executing instructions on the CPU at the same time the hardware transfers data.',
          ar: 'برنامج المستخدم بيكمل تنفيذ أوامره على الـ CPU بالتوازي في نفس لحظة ما الجهاز بينقل البيانات.',
        },
      },
      {
        title: '3 · Hardware interrupt arrives',
        userState: 'running',
        userLabel: 'Briefly paused for ISR',
        kernelLabel: 'ISR updates device-status table',
        hardwareLabel: 'Raises completion interrupt',
        control: 'Completion recorded',
        detail: {
          en: 'When the transfer finishes, the controller raises an interrupt and the kernel updates the device-status table.',
          ar: 'لما النقل يخلص، الـ controller بيبعت interrupt والـ kernel بيحدّث حالة الجهاز في الـ device-status table.',
        },
      },
      {
        title: '4 · User consumes result',
        userState: 'resume',
        userLabel: 'Continues & uses ready I/O data',
        kernelLabel: 'Wait syscall only if needed early',
        hardwareLabel: 'Idle',
        control: 'Data ready without early stall',
        detail: {
          en: 'The program uses the completed data (or calls a wait system call only if it needed the result before completion).',
          ar: 'البرنامج يستخدم النتيجة الجاهزة (وما بيناديش wait system call إلا لو احتاج النتيجة قبل ما النقل يخلص).',
        },
      },
    ],
  },
}

const modeKeys: IoMode[] = ['sync', 'async']

export function IoMethodsVisual({ title, hint }: { title: LText; hint?: LText }) {
  const { isArabic } = useLanguage()
  const [mode, setMode] = useState<IoMode>('sync')
  const [step, setStep] = useState(0)
  const scenario = scenarios[mode]
  const current = scenario.steps[step]!

  const chooseMode = (next: IoMode) => {
    setMode(next)
    setStep(0)
  }

  return (
    <VisualFrame title={title} hint={hint}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="I/O method">
          {modeKeys.map((key) => {
            const option = scenarios[key]
            const Icon = option.icon
            return (
              <button
                key={key}
                type="button"
                onClick={() => chooseMode(key)}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[0.8rem] font-semibold transition-colors',
                  mode === key
                    ? 'border-cyan-neon/50 bg-cyan-neon/12 text-cyan-neon'
                    : 'border-line bg-ink-900/60 text-mist-400 hover:text-mist-200',
                )}
                aria-pressed={mode === key}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{option.label}</span>
                {isArabic ? (
                  <span className="text-[0.74rem] font-normal text-mist-300" lang="ar" dir="rtl">
                    · {option.labelAr}
                  </span>
                ) : null}
              </button>
            )
          })}
        </div>
        <span className="badge badge-cyan">{current.control}</span>
      </div>

      {/* User / Kernel / Hardware Swimlanes (Slide 21 faithful) */}
      <div className="mt-3.5 rounded-xl border border-line-soft bg-ink-950/55 p-3.5" dir="ltr">
        {/* Step header buttons */}
        <div className="grid grid-cols-[6.5rem_1fr] gap-2 pb-2">
          <span className="font-mono text-[0.65rem] uppercase tracking-wider text-mist-500">
            Swimlane
          </span>
          <div className="grid grid-cols-4 gap-1.5">
            {scenario.steps.map((item, idx) => (
              <button
                key={item.title}
                type="button"
                onClick={() => setStep(idx)}
                aria-pressed={idx === step}
                className={cn(
                  'rounded-md border px-2 py-1 text-center font-mono text-[0.66rem] font-semibold transition-colors',
                  idx === step
                    ? 'border-cyan-neon bg-cyan-neon/15 text-cyan-neon'
                    : 'border-line-soft bg-ink-900/50 text-mist-500 hover:text-mist-200',
                )}
              >
                Step {idx + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Lane 1: User Process */}
        <div className="grid grid-cols-[6.5rem_1fr] items-center gap-2 py-1.5">
          <div className="flex items-center gap-1.5 font-mono text-[0.72rem] font-semibold text-cyan-neon">
            <User className="h-3.5 w-3.5 flex-none" aria-hidden="true" />
            User
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            {scenario.steps.map((item, idx) => {
              const active = idx === step
              const tone =
                item.userState === 'blocked'
                  ? 'border-amber-neon/50 bg-amber-neon/12 text-amber-100'
                  : item.userState === 'running' || item.userState === 'resume'
                    ? 'border-teal-neon/50 bg-teal-neon/12 text-teal-100'
                    : 'border-cyan-neon/45 bg-cyan-neon/12 text-cyan-100'
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setStep(idx)}
                  className={cn(
                    'min-h-[3.1rem] rounded-lg border px-2 py-1.5 text-center text-[0.7rem] font-medium leading-tight transition-all',
                    tone,
                    active ? 'ring-2 ring-cyan-neon/50 opacity-100' : 'opacity-45 hover:opacity-75',
                  )}
                >
                  {item.userLabel}
                </button>
              )
            })}
          </div>
        </div>

        {/* User / Kernel boundary divider */}
        <div className="my-1.5 flex items-center gap-2">
          <span className="h-px flex-1 border-t border-dashed border-line" />
          <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-mist-500">
            User / Kernel Boundary
          </span>
          <span className="h-px flex-1 border-t border-dashed border-line" />
        </div>

        {/* Lane 2: Kernel / Driver */}
        <div className="grid grid-cols-[6.5rem_1fr] items-center gap-2 py-1.5">
          <div className="flex items-center gap-1.5 font-mono text-[0.72rem] font-semibold text-violet-neon">
            <Cpu className="h-3.5 w-3.5 flex-none" aria-hidden="true" />
            Kernel
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            {scenario.steps.map((item, idx) => {
              const active = idx === step
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setStep(idx)}
                  className={cn(
                    'min-h-[3rem] rounded-lg border border-violet-neon/40 bg-violet-neon/10 px-2 py-1.5 text-center text-[0.7rem] leading-tight text-violet-100 transition-all',
                    active ? 'ring-2 ring-violet-neon/50 opacity-100' : 'opacity-45 hover:opacity-75',
                  )}
                >
                  {item.kernelLabel}
                </button>
              )
            })}
          </div>
        </div>

        {/* Lane 3: Hardware Device */}
        <div className="grid grid-cols-[6.5rem_1fr] items-center gap-2 pt-1.5">
          <div className="flex items-center gap-1.5 font-mono text-[0.72rem] font-semibold text-mist-300">
            <HardDrive className="h-3.5 w-3.5 flex-none" aria-hidden="true" />
            Hardware
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            {scenario.steps.map((item, idx) => {
              const active = idx === step
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setStep(idx)}
                  className={cn(
                    'min-h-[2.7rem] rounded-lg border border-line bg-ink-900/75 px-2 py-1.5 text-center text-[0.7rem] leading-tight text-mist-200 transition-all',
                    active ? 'border-teal-neon/55 ring-2 ring-teal-neon/40 opacity-100' : 'opacity-45 hover:opacity-75',
                  )}
                >
                  {item.hardwareLabel}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="mt-3 rounded-xl border border-line-soft bg-ink-900/55 p-3.5" aria-live="polite">
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-cyan-neon">
          {current.title}
        </p>
        <BilingualProse text={current.detail} className="mt-1.5 text-[0.88rem]" />
      </div>

      <div className="mt-3 rounded-xl border border-line-soft bg-ink-900/35 p-3">
        <BilingualProse text={scenario.summary} className="text-[0.85rem] text-mist-300" />
      </div>

      <StepControls
        step={step}
        total={scenario.steps.length}
        onPrev={() => setStep((value) => Math.max(0, value - 1))}
        onNext={() => setStep((value) => Math.min(scenario.steps.length - 1, value + 1))}
        onReset={() => setStep(0)}
      />
    </VisualFrame>
  )
}
