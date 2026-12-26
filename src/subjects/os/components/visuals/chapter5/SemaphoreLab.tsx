import { useState } from 'react'
import { AlertTriangle, Lock, RotateCcw } from 'lucide-react'
import type { LText } from '../../../types'
import { BilingualProse } from '../../ui/Text'
import { useLanguage } from '../../../context/LanguageContext'
import { cn } from '../../../lib/cn'
import { VisualFrame } from '../VisualFrame'

type Mode = 'correct' | 'signal-wait' | 'wait-wait' | 'two-sem'
type Op = 'wait' | 'signal'

const modes: Array<{ id: Mode; label: string; labelAr: string; entry: Op; exit: Op }> = [
  { id: 'correct', label: 'wait … signal', labelAr: 'الاستخدام الصحيح', entry: 'wait', exit: 'signal' },
  { id: 'signal-wait', label: 'signal … wait', labelAr: 'عكس العمليات', entry: 'signal', exit: 'wait' },
  { id: 'wait-wait', label: 'wait … wait', labelAr: 'تكرار wait', entry: 'wait', exit: 'wait' },
  { id: 'two-sem', label: 'S & Q Deadlock', labelAr: 'Deadlock بقفلين', entry: 'wait', exit: 'signal' },
]

const NAMES = ['P1', 'P2', 'P3']

interface Proc {
  /** 0 = remainder (next op: entry), 1 = in critical section (next op: exit). */
  pc: 0 | 1
  blocked: boolean
}

interface Lab {
  value: number
  queue: number[]
  procs: Proc[]
  lastAction: 'none' | 'wait-pass' | 'wait-block' | 'signal-pass' | 'signal-wake'
  log: LText
}

const fresh = (): Lab => ({
  value: 1,
  queue: [],
  procs: NAMES.map(() => ({ pc: 0, blocked: false })),
  lastAction: 'none',
  log: {
    en: '`mutex.value = 1`, `mutex.list = empty`. Step any process through its entry/exit calls.',
    ar: 'البداية: `mutex.value = 1` وقائمة الانتظار `mutex.list` فارغة. خطّ أي عملية لمتابعة `wait()` و `signal()`.',
  },
})

function applyStep(state: Lab, index: number, modeConfig: { entry: Op; exit: Op }): Lab {
  const procs = state.procs.map((proc) => ({ ...proc }))
  const proc = procs[index]
  if (proc.blocked) return state
  const op = proc.pc === 0 ? modeConfig.entry : modeConfig.exit
  const name = NAMES[index]
  let { value } = state
  let queue = [...state.queue]
  let lastAction: Lab['lastAction']
  let log: LText

  if (op === 'wait') {
    value -= 1
    if (value < 0) {
      proc.blocked = true
      queue.push(index)
      lastAction = 'wait-block'
      log = {
        en: `\`${name}\`: \`wait(mutex)\` → \`S.value = ${value} < 0\` → add \`${name}\` to \`S.list\` and call **\`block()\`** (no busy waiting).`,
        ar: `العملية \`${name}\` تنفّذ \`wait(mutex)\` فتصبح \`S.value = ${value} < 0\` ← تُضاف إلى \`S.list\` وتستدعي **\`block()\`** بدون busy waiting.`,
      }
    } else {
      proc.pc = proc.pc === 0 ? 1 : 0
      lastAction = 'wait-pass'
      log = {
        en: `\`${name}\`: \`wait(mutex)\` → \`S.value = ${value}\`, enters without blocking.`,
        ar: `العملية \`${name}\` تنفّذ \`wait(mutex)\` فتصبح \`S.value = ${value}\`، وتواصل التنفيذ مباشرةً.`,
      }
    }
  } else {
    value += 1
    proc.pc = proc.pc === 0 ? 1 : 0
    if (value <= 0 && queue.length) {
      const [woken, ...rest] = queue
      queue = rest
      procs[woken].blocked = false
      procs[woken].pc = procs[woken].pc === 0 ? 1 : 0
      lastAction = 'signal-wake'
      log = {
        en: `\`${name}\`: \`signal(mutex)\` → \`S.value = ${value} <= 0\` → remove \`${NAMES[woken]}\` from \`S.list\` and call **\`wakeup(${NAMES[woken]})\`**.`,
        ar: `العملية \`${name}\` تنفّذ \`signal(mutex)\` فتصبح \`S.value = ${value} <= 0\` ← تُخرج \`${NAMES[woken]}\` من \`S.list\` وتستدعي **\`wakeup(${NAMES[woken]})\`**.`,
      }
    } else {
      lastAction = 'signal-pass'
      log = {
        en: `\`${name}\`: \`signal(mutex)\` → \`S.value = ${value}\` (waiting list is empty).`,
        ar: `العملية \`${name}\` تنفّذ \`signal(mutex)\` فتصبح \`S.value = ${value}\` (قائمة الانتظار فارغة).`,
      }
    }
  }
  return { value, queue, procs, lastAction, log }
}

// ── 2-Semaphore Deadlock Mini-Lab (Slide 5.26: S = 1, Q = 1) ──
interface TwoSemState {
  S: { value: number; queue: string[] }
  Q: { value: number; queue: string[] }
  p0: { pc: number; blockedOn: 'S' | 'Q' | null } // 0: wait(S), 1: wait(Q), 2: signal(S), 3: signal(Q)
  p1: { pc: number; blockedOn: 'S' | 'Q' | null } // 0: wait(Q), 1: wait(S), 2: signal(Q), 3: signal(S)
  log: LText
}

const freshTwoSem = (): TwoSemState => ({
  S: { value: 1, queue: [] },
  Q: { value: 1, queue: [] },
  p0: { pc: 0, blockedOn: null },
  p1: { pc: 0, blockedOn: null },
  log: {
    en: 'Two semaphores `S = 1`, `Q = 1`. `P0` locks `S` then `Q`; `P1` locks `Q` then `S`. Step both once each to trigger classic circular deadlock.',
    ar: 'قفلان `S = 1` و `Q = 1`. العملية `P0` تطلب `S` ثم `Q`، والعملية `P1` تطلب `Q` ثم `S`. خطّ كليهما لتشاهد حدوث الـ Deadlock.',
  },
})

const p0Ops: Array<{ op: 'wait' | 'signal'; sem: 'S' | 'Q' }> = [
  { op: 'wait', sem: 'S' },
  { op: 'wait', sem: 'Q' },
  { op: 'signal', sem: 'S' },
  { op: 'signal', sem: 'Q' },
]
const p1Ops: Array<{ op: 'wait' | 'signal'; sem: 'S' | 'Q' }> = [
  { op: 'wait', sem: 'Q' },
  { op: 'wait', sem: 'S' },
  { op: 'signal', sem: 'Q' },
  { op: 'signal', sem: 'S' },
]

function stepTwoSem(prev: TwoSemState, who: 'p0' | 'p1'): TwoSemState {
  const s: TwoSemState = {
    S: { value: prev.S.value, queue: [...prev.S.queue] },
    Q: { value: prev.Q.value, queue: [...prev.Q.queue] },
    p0: { ...prev.p0 },
    p1: { ...prev.p1 },
    log: prev.log,
  }
  const actor = who === 'p0' ? s.p0 : s.p1
  const label = who === 'p0' ? 'P0' : 'P1'
  if (actor.blockedOn) return prev
  const ops = who === 'p0' ? p0Ops : p1Ops
  const stepOp = ops[actor.pc]
  const sem = s[stepOp.sem]

  if (stepOp.op === 'wait') {
    sem.value -= 1
    if (sem.value < 0) {
      sem.queue.push(label)
      actor.blockedOn = stepOp.sem
      s.log = {
        en: `\`${label}\` runs \`wait(${stepOp.sem})\` → \`${stepOp.sem}.value = ${sem.value} < 0\`, so \`${label}\` **blocks** waiting for \`${stepOp.sem}\`.`,
        ar: `العملية \`${label}\` تنفّذ \`wait(${stepOp.sem})\` فتصبح القيمة \`${sem.value} < 0\`، فتتوقف بانتظار \`${stepOp.sem}\`.`,
      }
    } else {
      actor.pc = (actor.pc + 1) % ops.length
      s.log = {
        en: `\`${label}\` acquires \`${stepOp.sem}\` (\`${stepOp.sem}.value = ${sem.value}\`).`,
        ar: `العملية \`${label}\` تحجز \`${stepOp.sem}\` (\`${stepOp.sem}.value = ${sem.value}\`).`,
      }
    }
  } else {
    sem.value += 1
    actor.pc = (actor.pc + 1) % ops.length
    if (sem.value <= 0 && sem.queue.length) {
      const woken = sem.queue.shift()!
      const wokenActor = woken === 'P0' ? s.p0 : s.p1
      wokenActor.blockedOn = null
      wokenActor.pc = (wokenActor.pc + 1) % 4
    }
    s.log = {
      en: `\`${label}\` signals \`${stepOp.sem}\` (\`${stepOp.sem}.value = ${sem.value}\`).`,
      ar: `العملية \`${label}\` تحرّر \`${stepOp.sem}\` (\`${stepOp.sem}.value = ${sem.value}\`).`,
    }
  }
  return s
}

export function SemaphoreLabVisual({ title, hint }: { title: LText; hint?: LText }) {
  const { isArabic } = useLanguage()
  const [mode, setMode] = useState<Mode>('correct')
  const [lab, setLab] = useState<Lab>(fresh)
  const [twoSem, setTwoSem] = useState<TwoSemState>(freshTwoSem)
  const current = modes.find((entry) => entry.id === mode)!

  const step = (index: number) => setLab((state) => applyStep(state, index, current))

  const runMeViolationPreset = () => {
    const cfg = modes.find((entry) => entry.id === 'signal-wait')!
    setMode('signal-wait')
    let next = fresh()
    next = applyStep(next, 0, cfg)
    next = applyStep(next, 1, cfg)
    setLab(next)
  }

  const runDeadlockPreset = () => {
    const cfg = modes.find((entry) => entry.id === 'wait-wait')!
    setMode('wait-wait')
    let next = fresh()
    next = applyStep(next, 0, cfg)
    next = applyStep(next, 0, cfg)
    next = applyStep(next, 1, cfg)
    setLab(next)
  }

  const runTwoSemDeadlock = () => {
    setMode('two-sem')
    let s = freshTwoSem()
    s = stepTwoSem(s, 'p0') // wait(S) -> S=0
    s = stepTwoSem(s, 'p1') // wait(Q) -> Q=0
    s = stepTwoSem(s, 'p0') // wait(Q) -> blocked on Q
    s = stepTwoSem(s, 'p1') // wait(S) -> blocked on S
    s.log = {
      en: '**Two-Semaphore Deadlock!** `P0` holds `S` and waits for `Q`; `P1` holds `Q` and waits for `S`. Neither can ever execute `signal()` to wake the other.',
      ar: '**Deadlock بين قفلين!** العملية `P0` تمسك `S` وتنتظر `Q`، والعملية `P1` تمسك `Q` وتنتظر `S`؛ فلا تستطيع أي منهما تنفيذ `signal()` لإيقاظ الأخرى.',
    }
    setTwoSem(s)
  }

  const inside = lab.procs.map((proc, index) => ({ proc, index })).filter(({ proc }) => proc.pc === 1 && !proc.blocked)
  const deadlock = lab.queue.length > 0 && inside.length === 0 && lab.procs.every((proc) => proc.blocked || proc.pc === 0) && mode === 'wait-wait'
  const violation = inside.length > 1
  const twoSemDeadlocked = twoSem.p0.blockedOn !== null && twoSem.p1.blockedOn !== null

  const status: { tone: string; text: LText } | null = deadlock
    ? {
        tone: 'border-rose-neon bg-rose-neon/12',
        text: {
          en: '**Deadlock.** The blocked process is the one that needed to call `signal(mutex)` — nobody can ever wake it, and every later `wait(mutex)` blocks forever.',
          ar: '**`Deadlock`.** العملية المتوقفة هي نفسها التي كان عليها استدعاء `signal(mutex)` — فلا أحد يوقظها، وكل `wait(mutex)` بعدها تتوقف للأبد.',
        },
      }
    : violation
      ? {
          tone: 'border-amber-neon bg-amber-neon/12',
          text: {
            en: `**Mutual exclusion violated:** ${inside.map(({ index }) => NAMES[index]).join(', ')} are executing in their critical sections simultaneously.`,
            ar: `**انتهاك للـ Mutual exclusion:** العمليات ${inside.map(({ index }) => `\`${NAMES[index]}\``).join(' و ')} موجودة داخل الـ critical section في الوقت نفسه.`,
          },
        }
      : null

  return (
    <VisualFrame
      title={title}
      hint={
        hint ?? {
          en: 'Inspect sleeping semaphores (`S.value`, `S.list`, `block()`, `wakeup()`), misuse bugs, and 2-semaphore deadlock.',
          ar: 'استكشف الـ semaphores بدون busy waiting (`S.value` و `S.list`)، وأخطاء الاستخدام، والـ Deadlock بقفلين.',
        }
      }
    >
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4" role="radiogroup" aria-label="Semaphore mode" dir="ltr">
        {modes.map((entry) => (
          <button
            key={entry.id}
            type="button"
            role="radio"
            aria-checked={entry.id === mode}
            onClick={() => {
              setMode(entry.id)
              setLab(fresh())
              setTwoSem(freshTwoSem())
            }}
            className={cn(
              'inline-flex flex-wrap items-center justify-center gap-1 rounded-xl border px-2 py-2 text-[0.75rem] font-semibold transition-all',
              entry.id === mode
                ? 'border-cyan-neon bg-cyan-neon/15 text-mist-50'
                : 'border-line bg-ink-850 text-mist-300 hover:border-cyan-neon/50',
            )}
          >
            <span className="font-mono">{entry.label}</span>
            {isArabic ? (
              <>
                <span aria-hidden="true" className="opacity-45">·</span>
                <span className="font-arabic text-[0.7rem] font-normal opacity-85" lang="ar" dir="rtl">
                  {entry.labelAr}
                </span>
              </>
            ) : null}
          </button>
        ))}
      </div>

      {mode === 'two-sem' ? (
        <div className="mt-4 space-y-3" dir="ltr">
          <div className="grid gap-3 md:grid-cols-2">
            {([
              { id: 'S' as const, sem: twoSem.S },
              { id: 'Q' as const, sem: twoSem.Q },
            ]).map(({ id, sem }) => (
              <div key={id} className="rounded-xl border border-violet-neon/55 bg-ink-850 p-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[0.72rem] font-bold text-violet-neon">semaphore {id}</span>
                  <span className="font-display text-[1.4rem] font-bold leading-none text-mist-50">{sem.value}</span>
                </div>
                <p className="mt-1.5 font-mono text-[0.72rem] text-mist-400">
                  {id}.list: <span className="text-rose-neon">{sem.queue.length ? sem.queue.join(' → ') : 'empty'}</span>
                </p>
              </div>
            ))}
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2">
            {([
              { who: 'p0' as const, label: 'P0', ops: p0Ops, actor: twoSem.p0 },
              { who: 'p1' as const, label: 'P1', ops: p1Ops, actor: twoSem.p1 },
            ]).map(({ who, label, ops, actor }) => (
              <div
                key={who}
                className={cn(
                  'flex flex-col rounded-xl border bg-ink-850 p-3',
                  actor.blockedOn ? 'border-rose-neon/75 bg-rose-neon/[0.06]' : 'border-line',
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-[1rem] font-semibold text-mist-50">{label}</span>
                  {actor.blockedOn ? (
                    <span className="rounded bg-rose-neon/15 px-1.5 py-0.5 font-mono text-[0.65rem] font-bold text-rose-neon">
                      BLOCKED ON {actor.blockedOn}
                    </span>
                  ) : null}
                </div>
                <ol className="mt-2 space-y-1 font-mono text-[0.74rem]">
                  {ops.map((o, idx) => (
                    <li
                      key={idx}
                      className={cn(
                        'rounded px-2 py-0.5',
                        idx === actor.pc
                          ? actor.blockedOn
                            ? 'bg-rose-neon/15 font-bold text-rose-neon'
                            : 'bg-cyan-neon/15 font-bold text-mist-50'
                          : 'text-mist-400',
                      )}
                    >
                      {o.op}({o.sem});
                    </li>
                  ))}
                </ol>
                <button
                  type="button"
                  disabled={actor.blockedOn !== null}
                  onClick={() => setTwoSem((prev) => stepTwoSem(prev, who))}
                  className="mt-3 rounded-lg border border-cyan-neon/60 bg-cyan-neon/12 px-2 py-1.5 font-mono text-[0.75rem] font-semibold text-cyan-neon hover:bg-cyan-neon/22 disabled:cursor-not-allowed disabled:opacity-45"
                >
                  Step {label}
                </button>
              </div>
            ))}
          </div>

          <div className={cn('rounded-xl border p-3.5', twoSemDeadlocked ? 'border-rose-neon bg-rose-neon/12' : 'border-line bg-ink-850')} aria-live="polite">
            <BilingualProse text={twoSem.log} className="text-[0.9rem]" />
          </div>
        </div>
      ) : (
        <>
          <div className="mt-4 grid gap-3 md:grid-cols-[13.5rem_minmax(0,1fr)]" dir="ltr">
            <div className="rounded-xl border border-violet-neon/60 bg-ink-850 p-3.5">
              <p className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-violet-neon">semaphore mutex</p>
              <p className="mt-1 font-display text-[2rem] font-bold leading-none text-mist-50">{lab.value}</p>
              <p className="mt-1 font-mono text-[0.72rem] text-mist-400">
                S.value: {lab.value < 0 ? `${-lab.value} waiting` : lab.value === 0 ? 'taken' : 'free'}
              </p>
              <p className="mt-3 font-mono text-[0.64rem] uppercase tracking-[0.14em] text-mist-500">S.list (waiting queue)</p>
              <div className="mt-1 flex min-h-[1.9rem] flex-wrap gap-1">
                {lab.queue.length ? (
                  lab.queue.map((index) => (
                    <span key={index} className="rounded-md border border-rose-neon/60 bg-rose-neon/12 px-2 py-0.5 font-mono text-[0.76rem] font-bold text-rose-neon">
                      {NAMES[index]}
                    </span>
                  ))
                ) : (
                  <span className="font-mono text-[0.74rem] text-mist-500">empty</span>
                )}
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="grid gap-2 sm:grid-cols-3">
                {lab.procs.map((proc, index) => {
                  const op = proc.pc === 0 ? current.entry : current.exit
                  const where = proc.blocked ? 'blocked in S.list' : proc.pc === 1 ? 'in critical section' : 'remainder section'
                  return (
                    <div
                      key={index}
                      className={cn(
                        'flex flex-col gap-2 rounded-xl border bg-ink-850 p-3',
                        proc.blocked ? 'border-rose-neon/70' : proc.pc === 1 ? 'border-amber-neon/70' : 'border-line',
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-display text-[1.02rem] font-semibold text-mist-50">{NAMES[index]}</span>
                        <span
                          className={cn(
                            'h-2.5 w-2.5 rounded-full',
                            proc.blocked ? 'bg-rose-neon' : proc.pc === 1 ? 'bg-amber-neon' : 'bg-teal-neon',
                          )}
                          aria-hidden="true"
                        />
                      </div>
                      <span className="font-mono text-[0.72rem] text-mist-300">{where}</span>
                      <button
                        type="button"
                        disabled={proc.blocked}
                        onClick={() => step(index)}
                        aria-label={`${NAMES[index]}: ${op}(mutex)`}
                        className="mt-auto rounded-lg border border-cyan-neon/60 bg-cyan-neon/12 px-2 py-1.5 font-mono text-[0.75rem] font-semibold text-cyan-neon transition-all hover:bg-cyan-neon/20 disabled:cursor-not-allowed disabled:border-line-soft disabled:bg-ink-900 disabled:text-mist-600"
                      >
                        {op}(mutex)
                      </button>
                    </div>
                  )
                })}
              </div>

              <div className="grid gap-2 font-mono text-[0.7rem] sm:grid-cols-2">
                <div
                  className={cn(
                    'rounded-lg border px-2.5 py-2',
                    lab.lastAction === 'wait-block' || lab.lastAction === 'wait-pass'
                      ? 'border-cyan-neon/55 bg-cyan-neon/[0.08] text-mist-100'
                      : 'border-line-soft bg-ink-900/60 text-mist-400',
                  )}
                >
                  <div>wait(semaphore S):</div>
                  <div className="pl-2">S.value--;</div>
                  <div className={cn('pl-2', lab.lastAction === 'wait-block' && 'font-bold text-rose-neon')}>
                    if (S.value &lt; 0) {'{ add to S.list; block(); }'}
                  </div>
                </div>
                <div
                  className={cn(
                    'rounded-lg border px-2.5 py-2',
                    lab.lastAction === 'signal-wake' || lab.lastAction === 'signal-pass'
                      ? 'border-teal-neon/55 bg-teal-neon/[0.08] text-mist-100'
                      : 'border-line-soft bg-ink-900/60 text-mist-400',
                  )}
                >
                  <div>signal(semaphore S):</div>
                  <div className="pl-2">S.value++;</div>
                  <div className={cn('pl-2', lab.lastAction === 'signal-wake' && 'font-bold text-teal-neon')}>
                    if (S.value &lt;= 0) {'{ remove P; wakeup(P); }'}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-3 rounded-xl border border-line bg-ink-850 p-3.5" aria-live="polite">
            <BilingualProse text={lab.log} className="text-[0.9rem]" />
          </div>
          {status ? (
            <div className={cn('mt-2 rounded-xl border p-3.5', status.tone)}>
              <BilingualProse text={status.text} className="text-[0.92rem]" />
            </div>
          ) : null}
        </>
      )}

      <div className="mt-3 flex flex-wrap gap-2" dir="ltr">
        <button type="button" className="btn btn-secondary btn-sm inline-flex items-center gap-1.5" onClick={runMeViolationPreset}>
          <AlertTriangle className="h-3.5 w-3.5 text-amber-neon" aria-hidden="true" />
          <span>ME Violation</span>
          {isArabic ? (
            <>
              <span aria-hidden="true" className="opacity-45">·</span>
              <span className="font-arabic text-[0.72rem] font-normal opacity-85" lang="ar" dir="rtl">كسر العزل</span>
            </>
          ) : null}
        </button>
        <button type="button" className="btn btn-secondary btn-sm inline-flex items-center gap-1.5" onClick={runDeadlockPreset}>
          <Lock className="h-3.5 w-3.5 text-rose-neon" aria-hidden="true" />
          <span>wait…wait Deadlock</span>
          {isArabic ? (
            <>
              <span aria-hidden="true" className="opacity-45">·</span>
              <span className="font-arabic text-[0.72rem] font-normal opacity-85" lang="ar" dir="rtl">تجمّد ذاتي</span>
            </>
          ) : null}
        </button>
        <button type="button" className="btn btn-secondary btn-sm inline-flex items-center gap-1.5" onClick={runTwoSemDeadlock}>
          <Lock className="h-3.5 w-3.5 text-violet-neon" aria-hidden="true" />
          <span>S &amp; Q Deadlock</span>
          {isArabic ? (
            <>
              <span aria-hidden="true" className="opacity-45">·</span>
              <span className="font-arabic text-[0.72rem] font-normal opacity-85" lang="ar" dir="rtl">تجمّد بقفلين</span>
            </>
          ) : null}
        </button>
        <button
          type="button"
          className="btn btn-ghost btn-sm inline-flex items-center gap-1.5"
          onClick={() => {
            setLab(fresh())
            setTwoSem(freshTwoSem())
          }}
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset</span>
          {isArabic ? (
            <>
              <span aria-hidden="true" className="opacity-45">·</span>
              <span className="font-arabic text-[0.72rem] font-normal opacity-85" lang="ar" dir="rtl">إعادة</span>
            </>
          ) : null}
        </button>
      </div>
    </VisualFrame>
  )
}
