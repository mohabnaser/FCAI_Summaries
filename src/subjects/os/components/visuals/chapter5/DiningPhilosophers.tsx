import { useState } from 'react'
import { RotateCcw, ShieldCheck, Users } from 'lucide-react'
import type { LText } from '../../../types'
import { BilingualProse } from '../../ui/Text'
import { cn } from '../../../lib/cn'
import { VisualFrame } from '../VisualFrame'

type Phase = 'thinking' | 'has-first' | 'eating'
type Strategy = 'naive' | 'asymmetric'

interface Table {
  phase: Phase[]
  /** Who holds chopstick k (null = free). Philosopher i sits between chopstick i (left) and (i+1)%5 (right). */
  holder: Array<number | null>
  /** Which chopstick each philosopher is blocked on, if any. */
  waitingFor: Array<number | null>
  log: LText
}

const N = 5
const left = (i: number) => i
const right = (i: number) => (i + 1) % N

const firstStick = (i: number, strategy: Strategy) =>
  strategy === 'asymmetric' && i % 2 === 1 ? right(i) : left(i)

const secondStick = (i: number, strategy: Strategy) =>
  strategy === 'asymmetric' && i % 2 === 1 ? left(i) : right(i)

const fresh = (strategy: Strategy): Table => ({
  phase: Array(N).fill('thinking'),
  holder: Array(N).fill(null),
  waitingFor: Array(N).fill(null),
  log:
    strategy === 'asymmetric'
      ? {
          en: '**Asymmetric mode:** even philosophers (P0, P2, P4) grab left then right; odd philosophers (P1, P3) grab right then left. Circular wait is broken.',
          ar: '**وضع الحل غير المتماثل (Asymmetric):** الفلاسفة الزوجيون (`P0, P2, P4`) بياخدوا الشمال ثم اليمين، والفرديون (`P1, P3`) بياخدوا اليمين ثم الشمال. كده دائرة الانتظار (`circular wait`) بتتكسر.',
        }
      : {
          en: 'Everyone is thinking. Click a philosopher to run their next line of code.',
          ar: 'الكل بيفكر. اضغط على أي فيلسوف عشان ينفّذ السطر اللي عليه الدور.',
        },
})

function acquired(table: Table, i: number) {
  table.waitingFor[i] = null
  table.phase[i] = table.phase[i] === 'thinking' ? 'has-first' : 'eating'
}

/** signal(chopstick[k]): hand it straight to a philosopher blocked on it, if any. */
function release(table: Table, k: number) {
  table.holder[k] = null
  const waiter = table.waitingFor.findIndex((wanted) => wanted === k)
  if (waiter >= 0) {
    table.holder[k] = waiter
    acquired(table, waiter)
  }
}

function stepPhilosopher(table: Table, i: number, strategy: Strategy): LText {
  if (table.waitingFor[i] !== null) {
    return {
      en: `P${i} is blocked on chopstick ${table.waitingFor[i]}.`,
      ar: `الفيلسوف \`P${i}\` متوقف (\`blocked\`) ومستني \`chopstick ${table.waitingFor[i]}\`.`,
    }
  }
  const phase = table.phase[i]
  if (phase === 'eating') {
    release(table, firstStick(i, strategy))
    release(table, secondStick(i, strategy))
    table.phase[i] = 'thinking'
    return {
      en: `P${i} signals both chopsticks and goes back to thinking.`,
      ar: `الفيلسوف \`P${i}\` عمل \`signal\` للعودين ورجع يفكر تاني.`,
    }
  }
  const pickingFirst = phase === 'thinking'
  const k = pickingFirst ? firstStick(i, strategy) : secondStick(i, strategy)
  const sideEn = k === left(i) ? 'left' : 'right'
  const sideAr = k === left(i) ? 'الشمال' : 'اليمين'

  if (table.holder[k] === null) {
    table.holder[k] = i
    acquired(table, i)
    return table.phase[i] === 'eating'
      ? {
          en: `P${i} picks up chopstick ${k} (${sideEn}) — it has both and **eats**.`,
          ar: `الفيلسوف \`P${i}\` مسك \`chopstick ${k}\` (${sideAr}) — بقى معاه الاتنين وبدأ **ياكل**.`,
        }
      : {
          en: `P${i}: wait(chopstick[${k}]) — picks up its ${sideEn} chopstick first.`,
          ar: `\`P${i}: wait(chopstick[${k}])\` — مسك الـ chopstick ${sideAr} الأول.`,
        }
  }
  table.waitingFor[i] = k
  return {
    en: `P${i}: wait(chopstick[${k}]) — held by P${table.holder[k]}, so P${i} **blocks**.`,
    ar: `\`P${i}: wait(chopstick[${k}])\` — ماسكه \`P${table.holder[k]}\`، فـ \`P${i}\` **بيتوقف (blocks)**.`,
  }
}

export function DiningPhilosophersVisual({ title, hint }: { title: LText; hint?: LText }) {
  const [strategy, setStrategy] = useState<Strategy>('naive')
  const [table, setTable] = useState<Table>(() => fresh('naive'))
  const deadlock = table.waitingFor.every((wanted) => wanted !== null)

  const switchStrategy = (next: Strategy) => {
    setStrategy(next)
    setTable(fresh(next))
  }

  const click = (i: number) =>
    setTable((current) => {
      const draft: Table = {
        phase: [...current.phase],
        holder: [...current.holder],
        waitingFor: [...current.waitingFor],
        log: current.log,
      }
      draft.log = stepPhilosopher(draft, i, strategy)
      return draft
    })

  const everyoneGrab = () =>
    setTable(() => {
      const draft = fresh(strategy)
      for (let i = 0; i < N; i += 1) stepPhilosopher(draft, i, strategy)
      for (let i = 0; i < N; i += 1) stepPhilosopher(draft, i, strategy)
      draft.log =
        strategy === 'asymmetric'
          ? {
              en: 'Even philosophers tried left first and odd philosophers tried right first. **No deadlock:** P0 and P3 already got both chopsticks and are eating — click either to release and wake their neighbours.',
              ar: 'الفلاسفة الزوجيون طلبوا الشمال الأول والفرديون طلبوا اليمين الأول. **مفيش Deadlock:** `P0` و`P3` أخدوا العودين وبياكلوا دلوقتي — اضغط على أي واحد منهم عشان يسيبهم ويصحّي جيرانه.',
            }
          : {
              en: 'All five ran wait(chopstick[i]) first, then wait(chopstick[(i + 1) % 5]).',
              ar: 'الخمسة نفّذوا `wait(chopstick[i])` الأول، وبعدها `wait(chopstick[(i + 1) % 5])`.',
            }
      return draft
    })

  const cx = 160
  const cy = 150
  const seat = (i: number, r: number) => {
    const angle = (-90 + i * 72) * (Math.PI / 180)
    return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) }
  }
  const stickAt = (k: number, r: number) => {
    // c0 sits between P4 and P0 (-126°), c1 between P0 and P1 (-54°), matching left(i)=i and right(i)=(i+1)%5.
    const angle = (-90 + k * 72 - 36) * (Math.PI / 180)
    return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle), angle }
  }

  return (
    <VisualFrame
      title={title}
      hint={
        hint ?? {
          en: 'Click philosophers, or test the naive vs. asymmetric pick-up order.',
          ar: 'اضغط على الفلاسفة، أو جرّب الفرق بين الترتيب العادي والحل غير المتماثل.',
        }
      }
    >
      <div className="mb-4 flex flex-wrap items-center gap-1.5" role="group" aria-label="Chopstick acquisition strategy">
        <button
          type="button"
          onClick={() => switchStrategy('naive')}
          aria-pressed={strategy === 'naive'}
          className={cn(
            'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[0.8rem] font-medium transition-colors',
            strategy === 'naive'
              ? 'border-rose-neon/50 bg-rose-neon/12 text-rose-neon'
              : 'border-line bg-ink-850 text-mist-300 hover:border-line-soft hover:text-mist-100',
          )}
        >
          <Users className="h-3.5 w-3.5" aria-hidden="true" />
          Naive (all left first)
        </button>
        <button
          type="button"
          onClick={() => switchStrategy('asymmetric')}
          aria-pressed={strategy === 'asymmetric'}
          className={cn(
            'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[0.8rem] font-medium transition-colors',
            strategy === 'asymmetric'
              ? 'border-teal-neon/50 bg-teal-neon/12 text-teal-neon'
              : 'border-line bg-ink-850 text-mist-300 hover:border-line-soft hover:text-mist-100',
          )}
        >
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          Asymmetric (deadlock-free)
        </button>
      </div>

      <div className="grid items-center gap-4 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
        <svg viewBox="0 0 320 300" className="mx-auto w-full max-w-[20rem] select-none" role="group" aria-label="Dining philosophers table">
          <circle cx={cx} cy={cy} r={78} style={{ fill: 'var(--color-ink-850)', stroke: 'var(--color-line)' }} strokeWidth={2} />
          <circle cx={cx} cy={cy} r={26} style={{ fill: 'var(--color-ink-750)', stroke: 'var(--color-amber-neon)' }} strokeWidth={1.5} />
          <text x={cx} y={cy + 4} textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-amber-neon)' }}>
            RICE
          </text>
          {Array.from({ length: N }, (_, k) => {
            const a = stickAt(k, 50)
            const b = stickAt(k, 74)
            const labelPos = stickAt(k, 92)
            const holder = table.holder[k]
            const holderPos = holder !== null ? seat(holder, 94) : null
            return (
              <g key={`stick-${k}`}>
                {holderPos ? (
                  <line
                    x1={b.x}
                    y1={b.y}
                    x2={holderPos.x}
                    y2={holderPos.y}
                    strokeWidth={1.5}
                    strokeDasharray="3 3"
                    style={{ stroke: 'var(--color-cyan-neon)', opacity: 0.7 }}
                  />
                ) : null}
                <line
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  strokeWidth={5}
                  strokeLinecap="round"
                  style={{ stroke: holder === null ? 'var(--color-mist-400)' : 'var(--color-cyan-neon)' }}
                />
                <text
                  x={labelPos.x}
                  y={labelPos.y + 4}
                  textAnchor="middle"
                  fontSize="10"
                  fontFamily="var(--font-mono)"
                  style={{ fill: holder === null ? 'var(--color-mist-500)' : 'var(--color-cyan-neon)' }}
                >
                  c{k}
                </text>
              </g>
            )
          })}
          {Array.from({ length: N }, (_, i) => {
            const p = seat(i, 116)
            const blocked = table.waitingFor[i] !== null
            const phase = table.phase[i]
            const color = blocked
              ? 'var(--color-rose-neon)'
              : phase === 'eating'
                ? 'var(--color-teal-neon)'
                : phase === 'has-first'
                  ? 'var(--color-amber-neon)'
                  : 'var(--color-line)'
            return (
              <g
                key={`p-${i}`}
                role="button"
                tabIndex={0}
                aria-label={`Philosopher ${i}: ${blocked ? 'blocked' : phase}`}
                onClick={() => click(i)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    click(i)
                  }
                }}
                style={{ cursor: 'pointer', outline: 'none' }}
              >
                <circle cx={p.x} cy={p.y} r={24} strokeWidth={3} style={{ fill: 'var(--color-ink-900)', stroke: color }} />
                <text x={p.x} y={p.y + 5} textAnchor="middle" fontSize="14" fontWeight={700} fontFamily="var(--font-display)" style={{ fill: 'var(--color-mist-50)' }}>
                  P{i}
                </text>
              </g>
            )
          })}
        </svg>

        <div className="flex flex-col gap-2">
          <ul className="grid gap-1 text-[0.82rem]">
            {table.phase.map((phase, i) => {
              const blocked = table.waitingFor[i]
              const orderTag = strategy === 'asymmetric' ? (i % 2 === 1 ? 'R→L' : 'L→R') : 'L→R'
              const held = firstStick(i, strategy)
              return (
                <li key={i} className="flex items-center justify-between gap-2 rounded-lg border border-line bg-ink-850 px-3 py-1.5">
                  <span className="flex items-center gap-2 font-mono font-semibold text-mist-100">
                    P{i}
                    <span className="text-[0.68rem] font-normal text-mist-500">
                      (c{left(i)}, c{right(i)} · {orderTag})
                    </span>
                  </span>
                  <span
                    className={cn(
                      'font-mono text-[0.76rem]',
                      blocked !== null ? 'text-rose-neon' : phase === 'eating' ? 'text-teal-neon' : phase === 'has-first' ? 'text-amber-neon' : 'text-mist-400',
                    )}
                  >
                    {blocked !== null ? `blocked on c${blocked}` : phase === 'has-first' ? `holds c${held}` : phase}
                  </span>
                </li>
              )
            })}
          </ul>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn btn-primary btn-sm" onClick={everyoneGrab}>
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              {strategy === 'asymmetric' ? 'Everyone grabs (asymmetric)' : 'Everyone grabs left'}
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setTable(fresh(strategy))}>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Reset
            </button>
          </div>
        </div>
      </div>

      <div className={cn('mt-3 rounded-xl border p-3.5', deadlock ? 'border-rose-neon bg-rose-neon/12' : 'border-line bg-ink-850')} aria-live="polite">
        <BilingualProse
          text={
            deadlock
              ? {
                  en: '**Deadlock.** Each philosopher holds its left chopstick and waits forever for the right one, which its neighbour holds. Switch to **Asymmetric** above to see how reversing odd philosophers breaks the cycle.',
                  ar: '**Deadlock.** كل فيلسوف ماسك الـ chopstick الشمال ومستني اليمين للأبد، واليمين مع جاره. جرّب تحوّل لوضع **Asymmetric** فوق وشوف إزاي عكس ترتيب الفلاسفة الفرديين بيكسر الدائرة.',
                }
              : table.log
          }
          className="text-[0.92rem]"
        />
      </div>
    </VisualFrame>
  )
}
