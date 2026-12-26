import { useState } from 'react'
import { AlertTriangle, Lock, PackageMinus, PackagePlus, RotateCcw, ShieldCheck } from 'lucide-react'
import type { LText } from '../../../types'
import { BilingualProse } from '../../ui/Text'
import { useLanguage } from '../../../context/LanguageContext'
import { cn } from '../../../lib/cn'
import { VisualFrame } from '../VisualFrame'

type OrderMode = 'correct' | 'swapped'
type SemName = 'mutex' | 'empty' | 'full'

interface Actor {
  pc: number // 0=wait1, 1=wait2, 2=buffer-op, 3=sig1, 4=sig2
  blockedOn: SemName | null
}

interface SimState {
  buffer: Array<string | null>
  inIdx: number
  outIdx: number
  nextItem: number
  sems: Record<SemName, { value: number; queue: string[] }>
  producer: Actor
  consumer: Actor
  log: LText
}

const CAP = 4

const fresh = (mode: OrderMode): SimState => ({
  buffer: Array(CAP).fill(null),
  inIdx: 0,
  outIdx: 0,
  nextItem: 1,
  sems: {
    mutex: { value: 1, queue: [] },
    empty: { value: CAP, queue: [] },
    full: { value: 0, queue: [] },
  },
  producer: { pc: 0, blockedOn: null },
  consumer: { pc: 0, blockedOn: null },
  log:
    mode === 'correct'
      ? {
          en: 'Init: `mutex = 1`, `empty = 4`, `full = 0`. Producer waits on **`empty`** before **`mutex`**; consumer waits on **`full`** before **`mutex`**.',
          ar: 'التهيئة: `mutex = 1`، `empty = 4`، `full = 0`. الـ Producer ينفّذ `wait(empty)` قبل `wait(mutex)`، والـ Consumer ينفّذ `wait(full)` قبل `wait(mutex)`.',
        }
      : {
          en: '**Swapped order mode:** Both grab **`wait(mutex)` FIRST** before checking `empty` / `full`. Fill the buffer or trigger the deadlock preset to watch both lock up permanently.',
          ar: '**وضع الترتيب المعكوس:** الاثنان يأخذان **`wait(mutex)` أولًا** قبل فحص `empty` أو `full`. جرّب زر الـ Deadlock لتشاهد التجمّد الكامل.',
        },
})

function cloneState(s: SimState): SimState {
  return {
    ...s,
    buffer: [...s.buffer],
    sems: {
      mutex: { value: s.sems.mutex.value, queue: [...s.sems.mutex.queue] },
      empty: { value: s.sems.empty.value, queue: [...s.sems.empty.queue] },
      full: { value: s.sems.full.value, queue: [...s.sems.full.queue] },
    },
    producer: { ...s.producer },
    consumer: { ...s.consumer },
    log: s.log,
  }
}

function producerOps(mode: OrderMode): Array<{ kind: 'wait' | 'signal' | 'buf'; sem?: SemName; label: string }> {
  const first: SemName = mode === 'correct' ? 'empty' : 'mutex'
  const second: SemName = mode === 'correct' ? 'mutex' : 'empty'
  return [
    { kind: 'wait', sem: first, label: `wait(${first})` },
    { kind: 'wait', sem: second, label: `wait(${second})` },
    { kind: 'buf', label: 'add item to buffer' },
    { kind: 'signal', sem: 'mutex', label: 'signal(mutex)' },
    { kind: 'signal', sem: 'full', label: 'signal(full)' },
  ]
}

function consumerOps(mode: OrderMode): Array<{ kind: 'wait' | 'signal' | 'buf'; sem?: SemName; label: string }> {
  const first: SemName = mode === 'correct' ? 'full' : 'mutex'
  const second: SemName = mode === 'correct' ? 'mutex' : 'full'
  return [
    { kind: 'wait', sem: first, label: `wait(${first})` },
    { kind: 'wait', sem: second, label: `wait(${second})` },
    { kind: 'buf', label: 'remove item from buffer' },
    { kind: 'signal', sem: 'mutex', label: 'signal(mutex)' },
    { kind: 'signal', sem: 'empty', label: 'signal(empty)' },
  ]
}

function applyActorStep(prev: SimState, who: 'producer' | 'consumer', mode: OrderMode): SimState {
  const s = cloneState(prev)
  const actor = who === 'producer' ? s.producer : s.consumer
  const tag = who === 'producer' ? 'Producer' : 'Consumer'
  if (actor.blockedOn) return prev

  const ops = who === 'producer' ? producerOps(mode) : consumerOps(mode)
  const op = ops[actor.pc]

  if (op.kind === 'wait' && op.sem) {
    const sem = s.sems[op.sem]
    sem.value -= 1
    if (sem.value < 0) {
      sem.queue.push(tag)
      actor.blockedOn = op.sem
      s.log = {
        en: `\`${tag}\`: \`wait(${op.sem})\` → \`${op.sem}.value = ${sem.value} < 0\`, so \`${tag}\` **blocks** on \`${op.sem}\`.`,
        ar: `الـ \`${tag}\` ينفّذ \`wait(${op.sem})\` فتصبح القيمة \`${sem.value} < 0\`، فيتوقف (**block**) في طابور \`${op.sem}\`.`,
      }
    } else {
      actor.pc = (actor.pc + 1) % ops.length
      s.log = {
        en: `\`${tag}\`: \`wait(${op.sem})\` → \`${op.sem}.value = ${sem.value}\`, proceeds.`,
        ar: `الـ \`${tag}\` ينفّذ \`wait(${op.sem})\` فتصبح القيمة \`${sem.value}\`، ويكمل.`,
      }
    }
  } else if (op.kind === 'buf') {
    if (who === 'producer') {
      const item = `I${s.nextItem++}`
      s.buffer[s.inIdx] = item
      s.inIdx = (s.inIdx + 1) % CAP
      actor.pc = (actor.pc + 1) % ops.length
      s.log = {
        en: `\`Producer\` inserts **\`${item}\`** into the buffer inside the \`mutex\` critical section.`,
        ar: `الـ \`Producer\` يضيف العنصر **\`${item}\`** إلى الـ buffer داخل منطقة \`mutex\`.`,
      }
    } else {
      const removed = s.buffer[s.outIdx] ?? '—'
      s.buffer[s.outIdx] = null
      s.outIdx = (s.outIdx + 1) % CAP
      actor.pc = (actor.pc + 1) % ops.length
      s.log = {
        en: `\`Consumer\` removes **\`${removed}\`** from the buffer inside the \`mutex\` critical section.`,
        ar: `الـ \`Consumer\` يسحب العنصر **\`${removed}\`** من الـ buffer داخل منطقة \`mutex\`.`,
      }
    }
  } else if (op.kind === 'signal' && op.sem) {
    const sem = s.sems[op.sem]
    sem.value += 1
    actor.pc = (actor.pc + 1) % ops.length
    let woke = ''
    if (sem.value <= 0 && sem.queue.length > 0) {
      const wokenTag = sem.queue.shift()!
      const wokenActor = wokenTag === 'Producer' ? s.producer : s.consumer
      const wokenOps = wokenTag === 'Producer' ? producerOps(mode) : consumerOps(mode)
      wokenActor.blockedOn = null
      wokenActor.pc = (wokenActor.pc + 1) % wokenOps.length
      woke = wokenTag
    }
    s.log = woke
      ? {
          en: `\`${tag}\`: \`signal(${op.sem})\` → \`${op.sem}.value = ${sem.value} ≤ 0\`, wakes **\`${woke}\`**.`,
          ar: `الـ \`${tag}\` ينفّذ \`signal(${op.sem})\` فتصبح القيمة \`${sem.value} ≤ 0\`، فيوقظ **\`${woke}\`**.`,
        }
      : {
          en: `\`${tag}\`: \`signal(${op.sem})\` → \`${op.sem}.value = ${sem.value}\`.`,
          ar: `الـ \`${tag}\` ينفّذ \`signal(${op.sem})\` فتصبح القيمة \`${sem.value}\`.`,
        }
  }

  return s
}

function runFullCycle(prev: SimState, who: 'producer' | 'consumer', mode: OrderMode): SimState {
  let s = prev
  for (let k = 0; k < 5; k += 1) {
    const actor = who === 'producer' ? s.producer : s.consumer
    if (actor.blockedOn) break
    s = applyActorStep(s, who, mode)
  }
  return s
}

export function BoundedBufferSyncVisual({ title, hint }: { title: LText; hint?: LText }) {
  const { isArabic } = useLanguage()
  const [mode, setMode] = useState<OrderMode>('correct')
  const [state, setState] = useState<SimState>(() => fresh('correct'))

  const switchMode = (next: OrderMode) => {
    setMode(next)
    setState(fresh(next))
  }

  const triggerDeadlock = () => {
    setMode('swapped')
    let s = fresh('swapped')
    for (let k = 0; k < CAP; k += 1) s = runFullCycle(s, 'producer', 'swapped')
    // Now buffer is full (empty=0, full=4, mutex=1)
    s = applyActorStep(s, 'producer', 'swapped') // wait(mutex) -> 0
    s = applyActorStep(s, 'producer', 'swapped') // wait(empty) -> -1 (blocked while holding mutex!)
    s = applyActorStep(s, 'consumer', 'swapped') // wait(mutex) -> -1 (blocked waiting on Producer's mutex!)
    s.log = {
      en: '**DEADLOCK!** Buffer is full (`empty = 0`). Producer acquired `mutex` FIRST and blocked on `wait(empty)`. Now Consumer tries `wait(mutex)` to free a slot — and blocks on `mutex` forever!',
      ar: '**حالة DEADLOCK كاملة!** الـ buffer ممتلئ (`empty = 0`). أخذ الـ Producer القفل `mutex` أولًا ثم توقف عند `wait(empty)`، وعندما حاول الـ Consumer الدخول لتفريغ خانة توقف على `mutex` للأبد!',
    }
    setState(s)
  }

  const deadlocked = state.producer.blockedOn !== null && state.consumer.blockedOn !== null
  const pOps = producerOps(mode)
  const cOps = consumerOps(mode)

  return (
    <VisualFrame
      title={title}
      hint={
        hint ?? {
          en: 'Step Producer and Consumer with 3 semaphores (`mutex`, `empty`, `full`), or swap wait order to trigger deadlock.',
          ar: 'تتبّع الـ Producer والـ Consumer مع الـ 3 semaphores، أو اعكس ترتيب الـ wait لتشاهد سبب حدوث الـ Deadlock.',
        }
      }
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2" dir="ltr">
        <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Wait ordering">
          <button
            type="button"
            role="radio"
            aria-checked={mode === 'correct'}
            onClick={() => switchMode('correct')}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[0.78rem] font-semibold transition-colors',
              mode === 'correct'
                ? 'border-teal-neon/60 bg-teal-neon/12 text-teal-neon'
                : 'border-line bg-ink-900/60 text-mist-400 hover:text-mist-100',
            )}
          >
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Correct order</span>
            {isArabic ? (
              <>
                <span aria-hidden="true" className="opacity-45">·</span>
                <span className="font-arabic text-[0.72rem] font-normal opacity-85" lang="ar" dir="rtl">الترتيب الصحيح</span>
              </>
            ) : null}
          </button>
          <button
            type="button"
            role="radio"
            aria-checked={mode === 'swapped'}
            onClick={() => switchMode('swapped')}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[0.78rem] font-semibold transition-colors',
              mode === 'swapped'
                ? 'border-rose-neon/60 bg-rose-neon/12 text-rose-neon'
                : 'border-line bg-ink-900/60 text-mist-400 hover:text-mist-100',
            )}
          >
            <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Swapped (wait(mutex) first)</span>
            {isArabic ? (
              <>
                <span aria-hidden="true" className="opacity-45">·</span>
                <span className="font-arabic text-[0.72rem] font-normal opacity-85" lang="ar" dir="rtl">الترتيب المعكوس</span>
              </>
            ) : null}
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button type="button" className="btn btn-secondary btn-sm inline-flex items-center gap-1.5" onClick={triggerDeadlock}>
            <Lock className="h-3.5 w-3.5 text-rose-neon" aria-hidden="true" />
            <span>Trigger Deadlock</span>
            {isArabic ? (
              <>
                <span aria-hidden="true" className="opacity-45">·</span>
                <span className="font-arabic text-[0.72rem] font-normal opacity-85" lang="ar" dir="rtl">تشغيل الـ Deadlock</span>
              </>
            ) : null}
          </button>
          <button type="button" className="btn btn-ghost btn-sm inline-flex items-center gap-1.5" onClick={() => setState(fresh(mode))}>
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
      </div>

      {/* Three Semaphores + 4-Slot Buffer */}
      <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]" dir="ltr">
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-2">
            {([
              { id: 'mutex' as const, role: 'binary (1)', tone: 'border-violet-neon/55 text-violet-neon' },
              { id: 'empty' as const, role: 'counting (n=4)', tone: 'border-cyan-neon/55 text-cyan-neon' },
              { id: 'full' as const, role: 'counting (0)', tone: 'border-amber-neon/55 text-amber-neon' },
            ]).map((item) => {
              const sem = state.sems[item.id]
              return (
                <div key={item.id} className={cn('rounded-xl border bg-ink-900/75 p-2.5', item.tone)}>
                  <p className="font-mono text-[0.68rem] font-bold">{item.id}</p>
                  <p className="mt-0.5 font-display text-[1.45rem] font-bold leading-none text-mist-50">{sem.value}</p>
                  <p className="mt-1 font-mono text-[0.62rem] text-mist-400">{item.role}</p>
                  <p className="mt-1 font-mono text-[0.64rem] text-rose-neon">
                    {sem.queue.length ? `Q: ${sem.queue.join(', ')}` : 'Q: empty'}
                  </p>
                </div>
              )
            })}
          </div>

          <div className="rounded-xl border border-line bg-ink-950/65 p-3">
            <div className="flex items-center justify-between font-mono text-[0.68rem] text-mist-400">
              <span>BUFFER (n = {CAP} slots)</span>
              <span>{state.buffer.filter(Boolean).length} / {CAP} occupied</span>
            </div>
            <div className="mt-2 grid grid-cols-4 gap-2">
              {state.buffer.map((slot, idx) => (
                <div
                  key={idx}
                  className={cn(
                    'flex h-12 flex-col items-center justify-center rounded-lg border font-mono text-[0.8rem] font-bold',
                    slot ? 'border-teal-neon/60 bg-teal-neon/12 text-teal-neon' : 'border-dashed border-line-soft bg-ink-900/50 text-mist-600',
                  )}
                >
                  <span>{slot ?? 'empty'}</span>
                  <span className="text-[0.58rem] font-normal text-mist-500">[{idx}]</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Producer & Consumer Step Cards */}
        <div className="grid gap-2.5 sm:grid-cols-2">
          {([
            { who: 'producer' as const, title: 'Producer', ops: pOps, actor: state.producer, Icon: PackagePlus, tone: 'text-cyan-neon' },
            { who: 'consumer' as const, title: 'Consumer', ops: cOps, actor: state.consumer, Icon: PackageMinus, tone: 'text-amber-neon' },
          ]).map(({ who, title: cardTitle, ops, actor, Icon, tone }) => (
            <div
              key={who}
              className={cn(
                'flex flex-col rounded-xl border bg-ink-900/70 p-3',
                actor.blockedOn ? 'border-rose-neon/75 bg-rose-neon/[0.06]' : 'border-line',
              )}
            >
              <div className="flex items-center justify-between">
                <span className={cn('inline-flex items-center gap-1.5 font-display text-[0.95rem] font-semibold', tone)}>
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" /> {cardTitle}
                </span>
                {actor.blockedOn ? (
                  <span className="rounded bg-rose-neon/15 px-1.5 py-0.5 font-mono text-[0.64rem] font-bold text-rose-neon">
                    BLOCKED ({actor.blockedOn})
                  </span>
                ) : null}
              </div>

              <ol className="mt-2 space-y-1 font-mono text-[0.7rem]">
                {ops.map((op, idx) => {
                  const isCurrent = idx === actor.pc
                  return (
                    <li
                      key={idx}
                      className={cn(
                        'rounded px-2 py-0.5 transition-colors',
                        isCurrent
                          ? actor.blockedOn
                            ? 'bg-rose-neon/18 font-bold text-rose-neon'
                            : 'bg-cyan-neon/15 font-bold text-mist-50'
                          : 'text-mist-400',
                      )}
                    >
                      {idx + 1}. {op.label}
                    </li>
                  )
                })}
              </ol>

              <button
                type="button"
                disabled={actor.blockedOn !== null}
                onClick={() => setState((prev) => applyActorStep(prev, who, mode))}
                className="mt-3 rounded-lg border border-cyan-neon/55 bg-cyan-neon/12 px-2 py-1.5 font-mono text-[0.74rem] font-semibold text-cyan-neon transition-colors hover:bg-cyan-neon/22 disabled:cursor-not-allowed disabled:opacity-45"
              >
                Step {cardTitle}
              </button>
            </div>
          ))}
        </div>
      </div>

      <div
        className={cn(
          'mt-3 rounded-xl border p-3.5',
          deadlocked ? 'border-rose-neon bg-rose-neon/12' : 'border-line bg-ink-850',
        )}
        aria-live="polite"
      >
        <BilingualProse text={state.log} className="text-[0.9rem]" />
      </div>
    </VisualFrame>
  )
}
