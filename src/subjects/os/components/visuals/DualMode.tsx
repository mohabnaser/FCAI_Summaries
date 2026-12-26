import { useState } from 'react'
import { ArrowDown, ArrowUp, Cpu, KeyRound, Shield, ShieldAlert, Timer } from 'lucide-react'
import type { LText } from '../../types'
import { BilingualProse } from '../ui/Text'
import { useLanguage } from '../../context/LanguageContext'
import { cn } from '../../lib/cn'
import { StepControls, VisualFrame } from './VisualFrame'

type ScenarioId = 'system-call' | 'timer' | 'illegal'
type Mode = 'user' | 'kernel'

interface ModeStep {
  title: string
  detail: LText
  note: LText
  mode: Mode
  bit: '1' | '0'
  actor: string
  crossing?: 'down' | 'up' | 'none'
  timerCounter?: number
}

interface Scenario {
  label: string
  labelAr: string
  summary: LText
  steps: ModeStep[]
}

const scenarios: Record<ScenarioId, Scenario> = {
  'system-call': {
    label: 'System call',
    labelAr: 'نداء نظام',
    summary: {
      en: 'A controlled crossing: user code requests a protected OS service via a trap, the kernel executes it safely, and return resets mode bit = 1.',
      ar: 'عبور متحكّم فيه: كود المستخدم يطلب خدمة محمية عبر trap، والـ kernel ينفذها بأمان، والرجوع يرجّع الـ mode bit إلى 1.',
    },
    steps: [
      {
        title: 'User process executes & calls system call',
        mode: 'user',
        bit: '1',
        actor: 'User process',
        crossing: 'none',
        detail: {
          en: 'The user process runs in user mode (mode bit = 1) and invokes a system call to request a protected OS service.',
          ar: 'عملية المستخدم بتشتغل في user mode (mode bit = 1) وتنادي system call لطلب خدمة محمية من نظام التشغيل.',
        },
        note: {
          en: 'The user program never runs privileged hardware operations directly.',
          ar: 'برنامج المستخدم عمره ما ينفّذ الأوامر ذات الصلاحية مباشرة.',
        },
      },
      {
        title: 'Trap switches mode bit → 0',
        mode: 'kernel',
        bit: '0',
        actor: 'Hardware trap',
        crossing: 'down',
        detail: {
          en: 'The hardware trap saves the user context, flips the mode bit to 0, and jumps to the kernel’s controlled entry point.',
          ar: 'الـ hardware trap يحفظ حالة المستخدم، ويحوّل الـ mode bit إلى 0، وينقل التحكم لنقطة دخول محمية جوه الـ kernel.',
        },
        note: {
          en: 'Only hardware can switch mode bit from 1 to 0 — user code cannot flip it freely.',
          ar: 'الـ hardware بس هو اللي يقدر يغيّر الـ mode bit من 1 إلى 0.',
        },
      },
      {
        title: 'Kernel executes system call',
        mode: 'kernel',
        bit: '0',
        actor: 'OS kernel',
        crossing: 'none',
        detail: {
          en: 'In kernel mode (mode bit = 0), the OS validates permissions and executes the privileged instructions needed for the service.',
          ar: 'في kernel mode (mode bit = 0)، الـ OS يتأكد من الصلاحيات وينفّذ الـ privileged instructions المطلوبة للخدمة.',
        },
        note: {
          en: 'Privileged instructions are allowed strictly in kernel mode.',
          ar: 'الـ privileged instructions مسموحة في kernel mode فقط.',
        },
      },
      {
        title: 'Return resets mode bit → 1',
        mode: 'user',
        bit: '1',
        actor: 'Hardware / OS',
        crossing: 'up',
        detail: {
          en: 'Returning from the system call restores the saved user context and resets the mode bit to 1 so the user program resumes.',
          ar: 'الرجوع من الـ system call يسترجع حالة المستخدم ويرجّع الـ mode bit إلى 1 عشان البرنامج يكمل.',
        },
        note: {
          en: 'The transition is complete: user code got the service without ever holding kernel privileges.',
          ar: 'الانتقال اكتمل بأمان: البرنامج أخد الخدمة من غير ما يمتلك صلاحيات الـ kernel.',
        },
      },
    ],
  },
  timer: {
    label: 'Timer countdown',
    labelAr: 'عدّاد الـ Timer',
    summary: {
      en: 'A variable timer counts down with every clock tick; reaching 0 raises an interrupt so an infinite loop can never monopolize the CPU.',
      ar: 'الـ timer بينقص مع كل نبضة ساعة؛ وأول ما يوصل 0 بيبعت interrupt عشان أي infinite loop ما تقدرش تحتكر الـ CPU.',
    },
    steps: [
      {
        title: 'OS loads timer counter = 5',
        mode: 'kernel',
        bit: '0',
        actor: 'OS kernel',
        crossing: 'none',
        timerCounter: 5,
        detail: {
          en: 'Before scheduling a process, the kernel sets the timer counter to 5 (setting the timer is a privileged instruction).',
          ar: 'قبل جدولة الـ process، الـ kernel بيضبط عدّاد الـ timer على 5 (وضبط الـ timer نفسه أمر privileged).',
        },
        note: {
          en: 'User processes cannot disable or reset the timer.',
          ar: 'عملية المستخدم ما تقدرش تعطّل أو تصفّر الـ timer.',
        },
      },
      {
        title: 'User loop runs — counter = 3',
        mode: 'user',
        bit: '1',
        actor: 'User process',
        crossing: 'up',
        timerCounter: 3,
        detail: {
          en: 'The user process runs in user mode (possibly stuck in an infinite loop) while the physical clock automatically decrements the counter.',
          ar: 'عملية المستخدم شغّالة في user mode (وحتى لو علقت في infinite loop) والساعة الفيزيائية بتنقص العدّاد تلقائيًا.',
        },
        note: {
          en: 'Dual mode alone cannot stop a legal infinite loop — the timer is essential.',
          ar: 'الـ dual mode لوحده مش هيوقف infinite loop قانونية — عشان كده الـ timer ضروري.',
        },
      },
      {
        title: 'Clock keeps ticking — counter = 1',
        mode: 'user',
        bit: '1',
        actor: 'Physical clock',
        crossing: 'none',
        timerCounter: 1,
        detail: {
          en: 'One tick remains before the allotted time expires.',
          ar: 'فاضل نبضة واحدة بس قبل انتهاء الوقت المخصص للعملية.',
        },
        note: {
          en: 'Hardware decrements the counter independently of user instructions.',
          ar: 'الـ hardware بينقص العدّاد بشكل مستقل تمامًا عن أوامر المستخدم.',
        },
      },
      {
        title: 'Counter = 0 → Timer interrupt!',
        mode: 'kernel',
        bit: '0',
        actor: 'Hardware timer',
        crossing: 'down',
        timerCounter: 0,
        detail: {
          en: 'When the counter hits 0, hardware raises a timer interrupt and flips mode bit to 0. The OS regains control and reschedules or terminates the runaway process.',
          ar: 'أول ما العدّاد يوصل 0، الـ hardware بيبعت timer interrupt ويحوّل الـ mode bit إلى 0 عشان الـ OS يستعيد التحكم ويجدول غيرها أو ينهيها.',
        },
        note: {
          en: 'The OS is guaranteed to regain control of the CPU.',
          ar: 'رجوع التحكم للـ OS مضمون مهما عمل برنامج المستخدم.',
        },
      },
    ],
  },
  illegal: {
    label: 'Illegal instruction',
    labelAr: 'أمر ممنوع',
    summary: {
      en: 'If user code tries to execute a privileged instruction directly, hardware treats it as illegal and traps immediately to the OS.',
      ar: 'لو كود المستخدم حاول ينفّذ أمر privileged مباشرة، الـ hardware بيوقفه فورًا كأمر غير قانوني ويبعت trap للـ OS.',
    },
    steps: [
      {
        title: 'User attempts privileged instruction',
        mode: 'user',
        bit: '1',
        actor: 'User program',
        crossing: 'none',
        detail: {
          en: 'While mode bit = 1, the user program attempts a privileged instruction such as disabling interrupts or halting the CPU.',
          ar: 'وهو لسه في user mode (mode bit = 1)، البرنامج بيحاول ينفّذ أمر privileged زي تعطيل الـ interrupts أو إيقاف الـ CPU.',
        },
        note: {
          en: 'Hardware checks the mode bit before executing privileged instructions.',
          ar: 'الـ hardware بيفحص الـ mode bit قبل السماح بأي أمر privileged.',
        },
      },
      {
        title: 'Hardware blocks & traps → mode bit = 0',
        mode: 'kernel',
        bit: '0',
        actor: 'Hardware trap',
        crossing: 'down',
        detail: {
          en: 'Hardware refuses to execute the instruction, switches mode bit to 0, and traps to the operating system.',
          ar: 'الـ hardware بيرفض تنفيذ الأمر، ويحوّل الـ mode bit إلى 0، ويبعت trap لنظام التشغيل.',
        },
        note: {
          en: 'The illegal instruction never runs — hardware stopped it at the boundary.',
          ar: 'الأمر المخالف عمره ما اتنفّذ — الـ hardware وقّفه عند الحد الفاصل.',
        },
      },
      {
        title: 'OS terminates offending process',
        mode: 'kernel',
        bit: '0',
        actor: 'OS kernel',
        crossing: 'none',
        detail: {
          en: 'The OS handles the protection violation — typically terminating the offending process so the rest of the system stays intact.',
          ar: 'نظام التشغيل بيتعامل مع مخالفة الحماية، وغالبًا بينهي العملية المخالفة عشان باقي النظام يفضل سليم.',
        },
        note: {
          en: 'This is how dual-mode operation provides rudimentary system protection.',
          ar: 'دي الطريقة اللي الـ dual-mode بيوفّر بيها حماية أساسية للنظام كله.',
        },
      },
    ],
  },
}

const scenarioIcons = {
  'system-call': KeyRound,
  timer: Timer,
  illegal: ShieldAlert,
}

export function DualModeVisual({ title, hint }: { title: LText; hint?: LText }) {
  const { isArabic } = useLanguage()
  const [scenarioId, setScenarioId] = useState<ScenarioId>('system-call')
  const [step, setStep] = useState(0)
  const scenario = scenarios[scenarioId]
  const current = scenario.steps[step]!
  const Icon = scenarioIcons[scenarioId]

  const chooseScenario = (next: ScenarioId) => {
    setScenarioId(next)
    setStep(0)
  }

  return (
    <VisualFrame title={title} hint={hint}>
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Mode transition scenario">
        {(Object.keys(scenarios) as ScenarioId[]).map((id) => {
          const ScenarioIcon = scenarioIcons[id]
          return (
            <button
              key={id}
              type="button"
              onClick={() => chooseScenario(id)}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[0.78rem] font-semibold transition-colors',
                scenarioId === id
                  ? 'border-cyan-neon/45 bg-cyan-neon/10 text-cyan-neon'
                  : 'border-line bg-ink-900/60 text-mist-400 hover:text-mist-200',
              )}
              aria-pressed={scenarioId === id}
            >
              <ScenarioIcon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{scenarios[id].label}</span>
              {isArabic ? (
                <span className="font-normal text-mist-300">· {scenarios[id].labelAr}</span>
              ) : null}
            </button>
          )
        })}
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-[1fr_1.05fr]">
        {/* Slide 34 Horizontal User / Kernel Boundary Diagram */}
        <div className="rounded-xl border border-line-soft bg-ink-950/55 p-3.5" dir="ltr">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] uppercase tracking-wider text-mist-400">
              <Icon className="h-3.5 w-3.5 text-cyan-neon" aria-hidden="true" />
              Hardware Mode State
            </span>
            <span
              className={cn(
                'rounded-md border px-2 py-0.5 font-mono text-[0.74rem] font-bold',
                current.bit === '1'
                  ? 'border-cyan-neon/50 bg-cyan-neon/12 text-cyan-neon'
                  : 'border-amber-neon/50 bg-amber-neon/12 text-amber-neon',
              )}
            >
              mode bit = {current.bit} ({current.mode})
            </span>
          </div>

          {/* User Mode Band */}
          <div
            className={cn(
              'mt-3 rounded-xl border p-3 transition-all duration-300',
              current.mode === 'user'
                ? 'border-cyan-neon/60 bg-cyan-neon/[0.1] shadow-[0_0_24px_-10px_var(--color-cyan-neon)]'
                : 'border-line-soft bg-ink-900/45 opacity-45',
            )}
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 font-mono text-[0.72rem] font-semibold uppercase tracking-wider text-cyan-neon">
                <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                User Mode (bit = 1)
              </span>
              <span className="font-mono text-[0.66rem] text-mist-400">Non-privileged only</span>
            </div>
            <p className="mt-1.5 text-[0.82rem] font-medium text-mist-100">
              {current.mode === 'user' ? `Active: ${current.actor}` : 'Suspended while kernel runs'}
            </p>
          </div>

          {/* Boundary Crossing Indicator */}
          <div className="my-2 flex items-center gap-2">
            <span className="h-px flex-1 border-t border-dashed border-line" />
            <span
              className={cn(
                'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[0.66rem] font-semibold transition-colors',
                current.crossing === 'down'
                  ? 'border-amber-neon/60 bg-amber-neon/15 text-amber-neon'
                  : current.crossing === 'up'
                    ? 'border-teal-neon/60 bg-teal-neon/15 text-teal-neon'
                    : 'border-line-soft bg-ink-900/70 text-mist-500',
              )}
            >
              {current.crossing === 'down' ? (
                <>
                  <ArrowDown className="h-3 w-3" aria-hidden="true" />
                  trap / IRQ → mode = 0
                </>
              ) : current.crossing === 'up' ? (
                <>
                  <ArrowUp className="h-3 w-3" aria-hidden="true" />
                  return → mode = 1
                </>
              ) : (
                'User / Kernel Boundary'
              )}
            </span>
            <span className="h-px flex-1 border-t border-dashed border-line" />
          </div>

          {/* Kernel Mode Band */}
          <div
            className={cn(
              'rounded-xl border p-3 transition-all duration-300',
              current.mode === 'kernel'
                ? 'border-amber-neon/60 bg-amber-neon/[0.1] shadow-[0_0_24px_-10px_var(--color-amber-neon)]'
                : 'border-line-soft bg-ink-900/45 opacity-45',
            )}
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 font-mono text-[0.72rem] font-semibold uppercase tracking-wider text-amber-neon">
                <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                Kernel Mode (bit = 0)
              </span>
              <span className="font-mono text-[0.66rem] text-mist-400">Privileged allowed</span>
            </div>
            <p className="mt-1.5 text-[0.82rem] font-medium text-mist-100">
              {current.mode === 'kernel' ? `Active: ${current.actor}` : 'Protected OS space'}
            </p>
          </div>

          {/* Live Timer Counter Strip (Timer scenario) */}
          {current.timerCounter !== undefined ? (
            <div className="mt-3 rounded-lg border border-line bg-ink-900/70 px-3 py-2">
              <div className="flex items-center justify-between font-mono text-[0.72rem]">
                <span className="flex items-center gap-1.5 text-mist-300">
                  <Timer className="h-3.5 w-3.5 text-amber-neon" aria-hidden="true" />
                  Hardware Timer Counter
                </span>
                <span
                  className={cn(
                    'font-bold',
                    current.timerCounter === 0 ? 'text-rose-neon' : 'text-cyan-neon',
                  )}
                >
                  {current.timerCounter} {current.timerCounter === 0 ? '→ INTERRUPT!' : 'ticks left'}
                </span>
              </div>
              <div className="mt-1.5 flex gap-1">
                {[1, 2, 3, 4, 5].map((tick) => (
                  <span
                    key={tick}
                    className={cn(
                      'h-2 flex-1 rounded-full transition-colors',
                      tick <= current.timerCounter!
                        ? 'bg-cyan-neon'
                        : current.timerCounter === 0
                          ? 'bg-rose-neon/50'
                          : 'bg-ink-800',
                    )}
                  />
                ))}
              </div>
            </div>
          ) : null}
        </div>

        {/* Step Narrative & Controls */}
        <div className="flex flex-col justify-between rounded-xl border border-line-soft bg-ink-900/45 p-4" aria-live="polite">
          <div>
            <BilingualProse text={scenario.summary} className="mb-3 border-b border-line-soft pb-3 text-[0.84rem] text-mist-300" />
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-cyan-neon">
              Step {step + 1} · {current.title}
            </p>
            <BilingualProse text={current.detail} className="mt-1.5 text-[0.9rem]" />
            <div className="mt-3 rounded-lg border border-line-soft bg-ink-950/45 p-3">
              <p className="font-mono text-[0.65rem] uppercase tracking-wider text-mist-400">
                Key point
              </p>
              <BilingualProse text={current.note} className="mt-1 text-[0.84rem] text-mist-300" />
            </div>
          </div>

          <StepControls
            step={step}
            total={scenario.steps.length}
            onPrev={() => setStep((value) => Math.max(0, value - 1))}
            onNext={() => setStep((value) => Math.min(scenario.steps.length - 1, value + 1))}
            onReset={() => setStep(0)}
          />
        </div>
      </div>
    </VisualFrame>
  )
}
