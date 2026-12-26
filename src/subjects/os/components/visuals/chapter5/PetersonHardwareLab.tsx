import { useState } from 'react'
import { AlertTriangle, Cpu, RefreshCw, RotateCcw, ShieldCheck, Zap } from 'lucide-react'
import type { LText } from '../../../types'
import { BilingualProse } from '../../ui/Text'
import { useLanguage } from '../../../context/LanguageContext'
import { cn } from '../../../lib/cn'
import { VisualFrame } from '../VisualFrame'

type TabId = 'peterson' | 'atomic' | 'bounded'

function BilingualLabel({ en, ar, isArabic }: { en: string; ar: string; isArabic: boolean }) {
  return (
    <>
      <span>{en}</span>
      {isArabic ? (
        <>
          <span aria-hidden="true" className="opacity-45">·</span>
          <span className="font-arabic text-[0.74rem] font-normal opacity-85" lang="ar" dir="rtl">
            {ar}
          </span>
        </>
      ) : null}
    </>
  )
}

function ReqBadge({ label, ok, warn }: { label: string; ok?: boolean; warn?: boolean }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[0.7rem] font-semibold',
        warn
          ? 'border-amber-neon/60 bg-amber-neon/12 text-amber-neon'
          : ok
            ? 'border-teal-neon/55 bg-teal-neon/10 text-teal-neon'
            : 'border-rose-neon/60 bg-rose-neon/12 text-rose-neon',
      )}
    >
      {label}
    </span>
  )
}

// ── Tab 1: Peterson's 2-Process Software Solution (Slides 5.11–5.12) ──
// pc: 0 = remainder, 1 = flag[i]=true, 2 = turn=j, 3 = while(flag[j] && turn==j), 4 = in CS
interface PetersonState {
  flag: [boolean, boolean]
  turn: 0 | 1
  pc: [number, number]
  spins: [number, number]
  log: LText
}

const freshPeterson = (): PetersonState => ({
  flag: [false, false],
  turn: 0,
  pc: [0, 0],
  spins: [0, 0],
  log: {
    en: 'Both `P0` and `P1` are in their remainder section (`flag = [false, false]`). Step either process or run the **Tie-Break Race** preset.',
    ar: 'العمليتان `P0` و`P1` في الـ `remainder section` (`flag = [false, false]`). خطّ أي عملية أو جرّب سيناريو **سباق التعادل**.',
  },
})

const petersonStepNames = [
  'flag[i] = true',
  'turn = j',
  'while (flag[j] && turn == j)',
  'exit: flag[i] = false',
]

function stepPeterson(state: PetersonState, i: 0 | 1): PetersonState {
  const j: 0 | 1 = i === 0 ? 1 : 0
  const flag: [boolean, boolean] = [...state.flag]
  const pc: [number, number] = [...state.pc]
  const spins: [number, number] = [...state.spins]
  let turn = state.turn
  let log: LText

  if (pc[i] === 0) {
    flag[i] = true
    pc[i] = 1
    log = {
      en: `\`P${i}\` sets \`flag[${i}] = true\` (announces intent to enter the critical section).`,
      ar: `العملية \`P${i}\` تضبط \`flag[${i}] = true\` (تعلن رغبتها في دخول الـ critical section).`,
    }
  } else if (pc[i] === 1) {
    turn = j
    pc[i] = 2
    log = {
      en: `\`P${i}\` politely sets \`turn = ${j}\` (giving priority to \`P${j}\` if it also wants in).`,
      ar: `العملية \`P${i}\` تضبط \`turn = ${j}\` (تعطي الأولوية لـ \`P${j}\` إذا كانت تريد الدخول أيضًا).`,
    }
  } else if (pc[i] === 2) {
    if (flag[j] && turn === j) {
      spins[i] += 1
      log = {
        en: `\`P${i}\` checks \`while (flag[${j}] && turn == ${j})\` → **true**! \`P${i}\` **busy-waits (spins #${spins[i]})** on the CPU — Peterson does NOT avoid busy waiting.`,
        ar: `العملية \`P${i}\` تفحص \`while (flag[${j}] && turn == ${j})\` ← النتيجة **true**! فتدور في **busy waiting (لفة #${spins[i]})** — حل Peterson لا يمنع الـ busy waiting.`,
      }
    } else {
      pc[i] = 3
      log = {
        en: `\`P${i}\` passes \`while (flag[${j}] && turn == ${j})\` (${!flag[j] ? `\`flag[${j}] == false\`` : `\`turn == ${i}\``}) and **enters its critical section**.`,
        ar: `العملية \`P${i}\` تتجاوز شرط الانتظار (${!flag[j] ? `\`flag[${j}] == false\`` : `\`turn == ${i}\``}) وتدخل الـ **critical section**.`,
      }
    }
  } else {
    flag[i] = false
    pc[i] = 0
    spins[i] = 0
    log = {
      en: `\`P${i}\` exits its critical section and sets \`flag[${i}] = false\`, immediately unblocking \`P${j}\` if waiting (at most 1 turn wait).`,
      ar: `العملية \`P${i}\` تخرج وتضبط \`flag[${i}] = false\`، فتسمح لـ \`P${j}\` بالدخول فورًا (أقصى انتظار دور واحد فقط).`,
    }
  }

  return { flag, turn, pc, spins, log }
}

function PetersonTab({ isArabic }: { isArabic: boolean }) {
  const [state, setState] = useState<PetersonState>(freshPeterson)

  const runTieBreakPreset = () => {
    let s = freshPeterson()
    s = stepPeterson(s, 0) // P0: flag[0]=true
    s = stepPeterson(s, 1) // P1: flag[1]=true
    s = stepPeterson(s, 0) // P0: turn=1
    s = stepPeterson(s, 1) // P1: turn=0 (overwrites!)
    s = stepPeterson(s, 0) // P0 enters CS (turn==0)
    s = stepPeterson(s, 1) // P1 spins (flag[0] && turn==0)
    s = {
      ...s,
      log: {
        en: '**Tie-break proof in action:** Both set `flag = true`, `P0` set `turn = 1`, then `P1` overwrote `turn = 0`. Since `turn` can hold only ONE value, **`P0` enters CS** while **`P1` spins** — proving Mutual Exclusion while still using **busy waiting**.',
        ar: '**إثبات كسر التعادل عمليًا:** كلتاهما ضبطت `flag = true`، ثم كتبت `P0` قيمة `turn = 1` وغطّت عليها `P1` بـ `turn = 0`. ولأن `turn` يحمل قيمة واحدة فقط، **تدخل `P0`** بينما **تدور `P1` في busy waiting**.',
      },
    }
    setState(s)
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2" dir="ltr">
        <div className="flex flex-wrap gap-1.5">
          <ReqBadge label="ME ✓" ok />
          <ReqBadge label="Progress ✓" ok />
          <ReqBadge label="Bounded Waiting ✓ (≤ 1 turn)" ok />
          <ReqBadge label="Busy Waiting: YES (spins)" warn />
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button type="button" className="btn btn-secondary btn-sm inline-flex items-center gap-1.5" onClick={runTieBreakPreset}>
            <Zap className="h-3.5 w-3.5 text-amber-neon" aria-hidden="true" />
            <BilingualLabel en="Tie-Break Race" ar="سباق التعادل" isArabic={isArabic} />
          </button>
          <button type="button" className="btn btn-ghost btn-sm inline-flex items-center gap-1.5" onClick={() => setState(freshPeterson())}>
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <BilingualLabel en="Reset" ar="إعادة" isArabic={isArabic} />
          </button>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-[12.5rem_minmax(0,1fr)]" dir="ltr">
        <div className="rounded-xl border border-violet-neon/50 bg-ink-900/75 p-3">
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-violet-neon">Shared variables</p>
          <dl className="mt-2.5 space-y-2 font-mono text-[0.8rem]">
            <div className="flex items-center justify-between rounded-lg border border-line-soft bg-ink-950/60 px-2.5 py-1.5">
              <dt className="text-mist-400">flag[0]</dt>
              <dd className={state.flag[0] ? 'font-bold text-cyan-neon' : 'text-mist-500'}>{String(state.flag[0])}</dd>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-line-soft bg-ink-950/60 px-2.5 py-1.5">
              <dt className="text-mist-400">flag[1]</dt>
              <dd className={state.flag[1] ? 'font-bold text-amber-neon' : 'text-mist-500'}>{String(state.flag[1])}</dd>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-amber-neon/40 bg-amber-neon/[0.06] px-2.5 py-1.5">
              <dt className="text-mist-300">turn</dt>
              <dd className="font-bold text-amber-neon">{state.turn}</dd>
            </div>
          </dl>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2">
          {([0, 1] as const).map((i) => {
            const j = i === 0 ? 1 : 0
            const inCs = state.pc[i] === 3
            const spinning = state.pc[i] === 2 && state.flag[j] && state.turn === j
            const nextAction = petersonStepNames[state.pc[i]]
              .replace(/\[i\]/g, `[${i}]`)
              .replace(/\[j\]/g, `[${j}]`)
              .replace(/\bj\b/g, String(j))
            return (
              <div
                key={i}
                className={cn(
                  'flex flex-col gap-2 rounded-xl border bg-ink-900/70 p-3.5 transition-colors',
                  inCs ? 'border-teal-neon/70 bg-teal-neon/[0.06]' : spinning ? 'border-amber-neon/70 bg-amber-neon/[0.06]' : 'border-line',
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-[1rem] font-semibold text-mist-50">Process P{i}</span>
                  <span
                    className={cn(
                      'rounded-full px-2 py-0.5 font-mono text-[0.66rem] font-semibold',
                      inCs
                        ? 'bg-teal-neon/15 text-teal-neon'
                        : spinning
                          ? 'bg-amber-neon/15 text-amber-neon'
                          : state.pc[i] > 0
                            ? 'bg-cyan-neon/15 text-cyan-neon'
                            : 'bg-ink-850 text-mist-400',
                    )}
                  >
                    {inCs ? 'IN CRITICAL SECTION' : spinning ? `BUSY-WAIT (${state.spins[i]})` : state.pc[i] > 0 ? 'ENTRY SECTION' : 'REMAINDER'}
                  </span>
                </div>
                <p className="font-mono text-[0.74rem] text-mist-300">
                  next: <span className="text-mist-50">{nextAction}</span>
                </p>
                <button
                  type="button"
                  onClick={() => setState((prev) => stepPeterson(prev, i))}
                  className="mt-auto rounded-lg border border-cyan-neon/55 bg-cyan-neon/12 px-2.5 py-1.5 font-mono text-[0.76rem] font-semibold text-cyan-neon transition-colors hover:bg-cyan-neon/22"
                >
                  Step P{i}
                </button>
              </div>
            )
          })}
        </div>
      </div>

      <div className="rounded-xl border border-line bg-ink-850 p-3.5" aria-live="polite">
        <BilingualProse text={state.log} className="text-[0.9rem]" />
      </div>
    </div>
  )
}

// ── Tab 2: Atomic test_and_set / compare_and_swap (Slides 5.14–5.17) ──
type AtomicKind = 'tas' | 'cas'

interface AtomicState {
  lock: boolean
  holder: number | null
  attempts: [number, number, number]
  entries: [number, number, number]
  lastReturn: string
  log: LText
}

const freshAtomic = (kind: AtomicKind): AtomicState => ({
  lock: false,
  holder: null,
  attempts: [0, 0, 0],
  entries: [0, 0, 0],
  lastReturn: '—',
  log: {
    en:
      kind === 'tas'
        ? '`lock = false`. `test_and_set(&lock)` atomically reads the old value and sets `lock = true`. Only the first caller sees `false` and enters.'
        : '`lock = 0`. `compare_and_swap(&lock, 0, 1)` atomically sets `lock = 1` ONLY if `*value == 0` and returns the old value (`0` enters, `1` spins).',
    ar:
      kind === 'tas'
        ? 'القيمة الابتدائية `lock = false`. تعليمة `test_and_set(&lock)` تقرأ القيمة القديمة وتضبط `lock = true` بشكل ذري (atomic)؛ أول عملية ترى `false` تدخل.'
        : 'القيمة الابتدائية `lock = 0`. تعليمة `compare_and_swap(&lock, 0, 1)` تضبط `lock = 1` فقط إذا كانت القيمة `0` وترجع القيمة القديمة.',
  },
})

function AtomicTab({ isArabic }: { isArabic: boolean }) {
  const [kind, setKind] = useState<AtomicKind>('tas')
  const [state, setState] = useState<AtomicState>(() => freshAtomic('tas'))

  const switchKind = (next: AtomicKind) => {
    setKind(next)
    setState(freshAtomic(next))
  }

  const callProc = (i: number) => {
    setState((prev) => {
      const attempts: [number, number, number] = [...prev.attempts]
      const entries: [number, number, number] = [...prev.entries]
      if (prev.holder === i) {
        return {
          ...prev,
          lock: false,
          holder: null,
          lastReturn: kind === 'tas' ? 'lock = false' : 'lock = 0',
          log: {
            en: `\`P${i}\` exits its critical section and releases the lock (\`${kind === 'tas' ? 'lock = false' : 'lock = 0'}\`). Any spinning process may win the next race.`,
            ar: `العملية \`P${i}\` تخرج وتفتح القفل (\`${kind === 'tas' ? 'lock = false' : 'lock = 0'}\`). أي عملية منتظرة قد تفوز في السباق التالي دون ضمان للدور.`,
          },
        }
      }
      attempts[i] += 1
      if (!prev.lock) {
        entries[i] += 1
        return {
          lock: true,
          holder: i,
          attempts,
          entries,
          lastReturn: kind === 'tas' ? 'false → lock=true' : '0 → lock=1',
          log: {
            en: `\`P${i}\` runs atomic \`${kind === 'tas' ? 'test_and_set(&lock)' : 'compare_and_swap(&lock, 0, 1)'}\` → returns \`${kind === 'tas' ? 'false' : '0'}\`, sets lock busy, and **enters CS** (entry #${entries[i]}).`,
            ar: `العملية \`P${i}\` تنفّذ \`${kind === 'tas' ? 'test_and_set(&lock)' : 'compare_and_swap(&lock, 0, 1)'}\` ← ترجع \`${kind === 'tas' ? 'false' : '0'}\` وتغلق القفل و**تدخل الـ CS** (المرة #${entries[i]}).`,
          },
        }
      }
      return {
        ...prev,
        attempts,
        lastReturn: kind === 'tas' ? 'true (spin)' : '1 (spin)',
        log: {
          en: `\`P${i}\` runs atomic \`${kind === 'tas' ? 'test_and_set(&lock)' : 'compare_and_swap(&lock, 0, 1)'}\` → lock is held by \`P${prev.holder}\`, returns \`${kind === 'tas' ? 'true' : '1'}\`, so \`P${i}\` **busy-waits** (attempt #${attempts[i]}).`,
          ar: `العملية \`P${i}\` تجد القفل مع \`P${prev.holder}\` فترجع \`${kind === 'tas' ? 'true' : '1'}\` وتستمر في **busy waiting** (محاولة #${attempts[i]}).`,
        },
      }
    })
  }

  const runStarvationDemo = () => {
    setState({
      lock: true,
      holder: 0,
      attempts: [3, 3, 6],
      entries: [3, 2, 0],
      lastReturn: kind === 'tas' ? 'true (P2 spins)' : '1 (P2 spins)',
      log: {
        en: '**Bounded Waiting violated!** `P0` entered **3 times** and `P1` entered **2 times**, while `P2` attempted **6 times** and still has **0 entries**. Because simple atomic locking has no waiting queue, `P2` can starve indefinitely.',
        ar: '**غياب شرط Bounded Waiting:** دخلت `P0` **3 مرات** و`P1` **مرتين** بينما حاولت `P2` **6 مرات** ولم تدخل ولو مرة واحدة! لأن القفل الذري البسيط بلا طابور دور، قد تتعرض `P2` للـ **starvation**.',
      },
    })
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2" dir="ltr">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => switchKind('tas')}
            className={cn(
              'rounded-lg border px-2.5 py-1 font-mono text-[0.75rem] font-semibold transition-colors',
              kind === 'tas' ? 'border-cyan-neon bg-cyan-neon/15 text-cyan-neon' : 'border-line bg-ink-900 text-mist-400',
            )}
          >
            test_and_set(&amp;lock)
          </button>
          <button
            type="button"
            onClick={() => switchKind('cas')}
            className={cn(
              'rounded-lg border px-2.5 py-1 font-mono text-[0.75rem] font-semibold transition-colors',
              kind === 'cas' ? 'border-cyan-neon bg-cyan-neon/15 text-cyan-neon' : 'border-line bg-ink-900 text-mist-400',
            )}
          >
            compare_and_swap(&amp;lock, 0, 1)
          </button>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button type="button" className="btn btn-secondary btn-sm inline-flex items-center gap-1.5" onClick={runStarvationDemo}>
            <AlertTriangle className="h-3.5 w-3.5 text-rose-neon" aria-hidden="true" />
            <BilingualLabel en="Starvation Demo" ar="تجربة غياب Bounded Waiting" isArabic={isArabic} />
          </button>
          <button type="button" className="btn btn-ghost btn-sm inline-flex items-center gap-1.5" onClick={() => setState(freshAtomic(kind))}>
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <BilingualLabel en="Reset" ar="إعادة" isArabic={isArabic} />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5" dir="ltr">
        <ReqBadge label="Atomic (non-interruptible)" ok />
        <ReqBadge label="ME ✓" ok />
        <ReqBadge label="Progress ✓" ok />
        <ReqBadge label="Bounded Waiting ✗" />
      </div>

      <div className="grid gap-3 md:grid-cols-[12.5rem_minmax(0,1fr)]" dir="ltr">
        <div className="rounded-xl border border-rose-neon/45 bg-ink-900/75 p-3">
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-rose-neon">Shared lock</p>
          <p className="mt-1.5 font-display text-[1.6rem] font-bold leading-none text-mist-50">
            {kind === 'tas' ? String(state.lock) : state.lock ? '1' : '0'}
          </p>
          <p className="mt-2 font-mono text-[0.7rem] text-mist-400">
            holder: <span className="text-mist-100">{state.holder !== null ? `P${state.holder}` : 'none'}</span>
          </p>
          <p className="mt-1 font-mono text-[0.7rem] text-mist-400">
            last op: <span className="text-amber-neon">{state.lastReturn}</span>
          </p>
        </div>

        <div className="grid gap-2 sm:grid-cols-3">
          {[0, 1, 2].map((i) => {
            const holds = state.holder === i
            const starved = !holds && state.entries[i] === 0 && state.attempts[i] >= 4
            return (
              <div
                key={i}
                className={cn(
                  'flex flex-col gap-2 rounded-xl border bg-ink-900/70 p-3',
                  holds ? 'border-teal-neon/70 bg-teal-neon/[0.06]' : starved ? 'border-rose-neon/75 bg-rose-neon/[0.06]' : 'border-line',
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-[1rem] font-semibold text-mist-50">P{i}</span>
                  <span className="font-mono text-[0.68rem] text-mist-400">entries: {state.entries[i]}</span>
                </div>
                <p className="font-mono text-[0.72rem] text-mist-300">
                  {holds ? 'in critical section' : starved ? `starving (${state.attempts[i]} tries)` : `tries: ${state.attempts[i]}`}
                </p>
                <button
                  type="button"
                  onClick={() => callProc(i)}
                  className={cn(
                    'mt-auto rounded-lg border px-2 py-1.5 font-mono text-[0.74rem] font-semibold transition-colors',
                    holds
                      ? 'border-amber-neon/60 bg-amber-neon/12 text-amber-neon hover:bg-amber-neon/22'
                      : 'border-cyan-neon/55 bg-cyan-neon/12 text-cyan-neon hover:bg-cyan-neon/22',
                  )}
                >
                  {holds ? (kind === 'tas' ? 'lock = false' : 'lock = 0') : kind === 'tas' ? 'test_and_set()' : 'compare_and_swap()'}
                </button>
              </div>
            )
          })}
        </div>
      </div>

      <div className="rounded-xl border border-line bg-ink-850 p-3.5" aria-live="polite">
        <BilingualProse text={state.log} className="text-[0.9rem]" />
      </div>
    </div>
  )
}

// ── Tab 3: Bounded-Waiting Mutual Exclusion with test_and_set (Slide 5.18) ──
const N = 4

interface BoundedState {
  lock: boolean
  waiting: boolean[]
  holder: number | null
  lastScan: string
  log: LText
}

const freshBounded = (): BoundedState => ({
  lock: false,
  waiting: Array(N).fill(false),
  holder: null,
  lastScan: '—',
  log: {
    en: 'Init: `waiting[0..3] = false`, `lock = false`. Request CS on several processes, then release the holder to watch the cyclic handoff `j = (i + 1) % n`.',
    ar: 'التهيئة: `waiting[0..3] = false` و`lock = false`. اطلب دخول الـ CS لأكثر من عملية ثم اخرج من العملية الحالية لتشاهد التسليم الدائري `j = (i + 1) % n`.',
  },
})

function BoundedTab({ isArabic }: { isArabic: boolean }) {
  const [state, setState] = useState<BoundedState>(freshBounded)

  const requestOrExit = (i: number) => {
    setState((prev) => {
      const waiting = [...prev.waiting]
      if (prev.holder === i) {
        let j = (i + 1) % N
        const visited: string[] = []
        while (j !== i && !waiting[j]) {
          visited.push(`P${j}:false`)
          j = (j + 1) % N
        }
        if (j === i) {
          return {
            lock: false,
            waiting,
            holder: null,
            lastScan: `scanned ${visited.join(' → ')} → j == i`,
            log: {
              en: `\`P${i}\` exits: cyclic scan wrapped back to \`j == ${i}\` (no process waiting), so \`P${i}\` releases \`lock = false\`.`,
              ar: `خروج \`P${i}\`: المسح الدائري عاد إلى \`j == ${i}\` (لا أحد ينتظر)، فتفتح القفل \`lock = false\`.`,
            },
          }
        }
        waiting[j] = false
        return {
          lock: true,
          waiting,
          holder: j,
          lastScan: `j = (${i}+1)%${N} → hit P${j} → waiting[${j}] = false`,
          log: {
            en: `\`P${i}\` exits: cyclic scan hits \`waiting[${j}] == true\`, keeps \`lock = true\`, and sets **\`waiting[${j}] = false\`** — handing CS straight to \`P${j}\` (guaranteed wait ≤ \`n − 1\`).`,
            ar: `خروج \`P${i}\`: المسح الدائري يجد \`waiting[${j}] == true\`، فيبقي \`lock = true\` ويضبط **\`waiting[${j}] = false\`** لتسليم الـ CS مباشرةً إلى \`P${j}\` (أقصى انتظار \`n − 1\`).`,
          },
        }
      }
      if (waiting[i]) return prev
      if (!prev.lock && prev.holder === null) {
        return {
          lock: true,
          waiting,
          holder: i,
          lastScan: `test_and_set(&lock) → false`,
          log: {
            en: `\`P${i}\` sets \`waiting[${i}] = true\`, calls \`test_and_set(&lock)\` → gets \`false\`, clears \`waiting[${i}] = false\`, and **enters CS**.`,
            ar: `العملية \`P${i}\` تنفّذ \`test_and_set(&lock)\` فتحصل على \`false\` وتضبط \`waiting[${i}] = false\` وتدخل الـ **CS**.`,
          },
        }
      }
      waiting[i] = true
      return {
        ...prev,
        waiting,
        lastScan: `P${i} waiting (lock == true)`,
        log: {
          en: `\`P${i}\` sets \`waiting[${i}] = true\` and waits in \`while (waiting[${i}] && key)\` until the cyclic scanner hands it the turn.`,
          ar: `العملية \`P${i}\` تضبط \`waiting[${i}] = true\` وتنتظر حتى يصلها الدور عبر المسح الدائري.`,
        },
      }
    })
  }

  const runHandoffDemo = () => {
    setState({
      lock: true,
      waiting: [false, false, true, true],
      holder: 0,
      lastScan: 'P0 in CS · P2, P3 waiting',
      log: {
        en: '`P0` is in CS while `P2` and `P3` are waiting (`waiting = [F, F, T, T]`). Click **Exit P0** now: the scan skips `P1` (`false`) and hands CS directly to **`P2`**!',
        ar: 'العملية `P0` داخل الـ CS بينما `P2` و`P3` تنتظران (`waiting = [F, F, T, T]`). اضغط **Exit P0** الآن: سيتخطى المسح `P1` ويسلّم الـ CS مباشرةً إلى **`P2`**!',
      },
    })
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2" dir="ltr">
        <div className="flex flex-wrap gap-1.5">
          <ReqBadge label="ME ✓" ok />
          <ReqBadge label="Progress ✓" ok />
          <ReqBadge label="Bounded Waiting ✓ (≤ n − 1)" ok />
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button type="button" className="btn btn-secondary btn-sm inline-flex items-center gap-1.5" onClick={runHandoffDemo}>
            <RefreshCw className="h-3.5 w-3.5 text-teal-neon" aria-hidden="true" />
            <BilingualLabel en="Cyclic Handoff Setup" ar="تجهيز التسليم الدائري" isArabic={isArabic} />
          </button>
          <button type="button" className="btn btn-ghost btn-sm inline-flex items-center gap-1.5" onClick={() => setState(freshBounded())}>
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <BilingualLabel en="Reset" ar="إعادة" isArabic={isArabic} />
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-line-soft bg-ink-950/60 p-3" dir="ltr">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[0.74rem]">
          <span>
            lock = <strong className={state.lock ? 'text-amber-neon' : 'text-teal-neon'}>{String(state.lock)}</strong>
          </span>
          <span className="text-mist-400">
            scan: <strong className="text-cyan-neon">{state.lastScan}</strong>
          </span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {Array.from({ length: N }, (_, i) => {
            const holds = state.holder === i
            const waits = state.waiting[i]
            return (
              <div
                key={i}
                className={cn(
                  'flex flex-col gap-1.5 rounded-xl border bg-ink-900/80 p-2.5',
                  holds ? 'border-teal-neon/75 bg-teal-neon/[0.08]' : waits ? 'border-amber-neon/70 bg-amber-neon/[0.06]' : 'border-line',
                )}
              >
                <div className="flex items-center justify-between font-mono text-[0.76rem]">
                  <span className="font-display text-[0.95rem] font-semibold text-mist-50">P{i}</span>
                  <span className={waits ? 'font-bold text-amber-neon' : 'text-mist-500'}>w[{i}]={waits ? 'T' : 'F'}</span>
                </div>
                <span className="font-mono text-[0.68rem] text-mist-300">
                  {holds ? 'IN CS' : waits ? 'waiting[i] = true' : 'remainder'}
                </span>
                <button
                  type="button"
                  disabled={waits}
                  onClick={() => requestOrExit(i)}
                  className={cn(
                    'mt-auto rounded-lg border px-2 py-1 font-mono text-[0.72rem] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50',
                    holds
                      ? 'border-amber-neon/60 bg-amber-neon/15 text-amber-neon hover:bg-amber-neon/25'
                      : 'border-cyan-neon/55 bg-cyan-neon/12 text-cyan-neon hover:bg-cyan-neon/22',
                  )}
                >
                  {holds ? `Exit P${i}` : `Request CS`}
                </button>
              </div>
            )
          })}
        </div>
      </div>

      <div className="rounded-xl border border-line bg-ink-850 p-3.5" aria-live="polite">
        <BilingualProse text={state.log} className="text-[0.9rem]" />
      </div>
    </div>
  )
}

export function PetersonHardwareLabVisual({ title, hint }: { title: LText; hint?: LText }) {
  const { isArabic } = useLanguage()
  const [tab, setTab] = useState<TabId>('peterson')

  const tabs: Array<{ id: TabId; en: string; ar: string; icon: typeof ShieldCheck }> = [
    { id: 'peterson', en: "Peterson's Solution", ar: 'حل Peterson', icon: ShieldCheck },
    { id: 'atomic', en: 'TAS / CAS Atomic Lock', ar: 'أقفال TAS و CAS', icon: Cpu },
    { id: 'bounded', en: 'Bounded-Waiting TAS', ar: 'حل Bounded-Waiting', icon: RefreshCw },
  ]

  return (
    <VisualFrame
      title={title}
      hint={
        hint ?? {
          en: "Step through Peterson's tie-break, trigger starvation on simple TAS/CAS locks, and trace the cyclic bounded-waiting handoff.",
          ar: 'تتبّع كسر التعادل في Peterson، وشاهد غياب الـ bounded waiting في TAS/CAS، ثم جرّب التسليم الدائري المضمون.',
        }
      }
    >
      <div className="mb-4 flex flex-wrap gap-1.5" role="tablist" aria-label="Critical-section solution explorer" dir="ltr">
        {tabs.map((entry) => {
          const Icon = entry.icon
          const active = tab === entry.id
          return (
            <button
              key={entry.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(entry.id)}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[0.78rem] font-semibold transition-colors',
                active
                  ? 'border-cyan-neon/60 bg-cyan-neon/12 text-cyan-neon'
                  : 'border-line-soft bg-ink-900/50 text-mist-400 hover:text-mist-100',
              )}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              <BilingualLabel en={entry.en} ar={entry.ar} isArabic={isArabic} />
            </button>
          )
        })}
      </div>

      {tab === 'peterson' ? <PetersonTab isArabic={isArabic} /> : null}
      {tab === 'atomic' ? <AtomicTab isArabic={isArabic} /> : null}
      {tab === 'bounded' ? <BoundedTab isArabic={isArabic} /> : null}
    </VisualFrame>
  )
}
