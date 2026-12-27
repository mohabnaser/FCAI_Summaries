import { useState } from 'react'
import { RotateCcw, ShieldCheck, UserMinus, Users } from 'lucide-react'
import type { LText } from '../../../types'
import { BilingualProse } from '../../ui/Text'
import { useLanguage } from '../../../context/LanguageContext'
import { cn } from '../../../lib/cn'
import { VisualFrame } from '../VisualFrame'

type Phase = 'thinking' | 'has-first' | 'eating'
type Strategy = 'naive' | 'asymmetric' | 'max4'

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

/**
 * Matches Silberschatz & lesson prose strictly:
 * - Asymmetric: ODD philosophers (P1, P3) pick LEFT then RIGHT;
 *               EVEN philosophers (P0, P2, P4) pick RIGHT then LEFT.
 */
const firstStick = (i: number, strategy: Strategy) =>
  strategy === 'asymmetric' && i % 2 === 0 ? right(i) : left(i)

const secondStick = (i: number, strategy: Strategy) =>
  strategy === 'asymmetric' && i % 2 === 0 ? left(i) : right(i)

const isSeated = (i: number, strategy: Strategy) => strategy !== 'max4' || i < 4

const fresh = (strategy: Strategy): Table => ({
  phase: Array(N).fill('thinking'),
  holder: Array(N).fill(null),
  waitingFor: Array(N).fill(null),
  log:
    strategy === 'asymmetric'
      ? {
          en: '**Asymmetric order:** odd philosophers (`P1`, `P3`) pick **left → right**; even philosophers (`P0`, `P2`, `P4`) pick **right → left**. Circular wait is broken.',
          ar: '**Asymmetric:** الفردي (`P1` و `P3`) بياخد **الشمال وبعدين اليمين**، والزوجي (`P0` و `P2` و `P4`) بياخد **اليمين وبعدين الشمال**، فالدايرة بتتكسر.',
        }
      : strategy === 'max4'
        ? {
            en: '**At most 4 philosophers seated:** `P4` waits away from the table while 5 chopsticks remain available — at least one seated philosopher can always acquire both chopsticks.',
            ar: '**4 بالكتير:** `P4` قام من الترابيزة، فبقى 5 chopsticks لـ 4 philosophers، وأكيد واحد هياخد 2 ومفيش deadlock.',
          }
        : {
            en: 'All 5 philosophers are thinking (`chopstick[0..4] = 1`). Click any philosopher to execute their next `wait()`/`signal()`.',
            ar: 'الخمسة بيفكروا (`chopstick[0..4] = 1`). دوس على أي philosopher عشان ياخد خطوته الجاية.',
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
  if (!isSeated(i, strategy)) {
    return {
      en: `\`P${i}\` is waiting away from the table (at most 4 seated simultaneously).`,
      ar: `الـ \`P${i}\` مستني بره الترابيزة (قاعدة 4 بالكتير).`,
    }
  }
  if (table.waitingFor[i] !== null) {
    return {
      en: `\`P${i}\` is blocked on \`chopstick[${table.waitingFor[i]}]\`.`,
      ar: `الـ \`P${i}\` واقف (\`blocked\`) ومستني \`chopstick[${table.waitingFor[i]}]\`.`,
    }
  }
  const phase = table.phase[i]
  if (phase === 'eating') {
    release(table, firstStick(i, strategy))
    release(table, secondStick(i, strategy))
    table.phase[i] = 'thinking'
    return {
      en: `\`P${i}\` signals both chopsticks and returns to thinking.`,
      ar: `الـ \`P${i}\` عمل \`signal\` للاتنين ورجع يفكر.`,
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
          en: `\`P${i}\` picks up \`chopstick[${k}]\` (${sideEn}) — holds both and **eats**.`,
          ar: `الـ \`P${i}\` خد \`chopstick[${k}]\` (${sideAr})، بقى معاه الاتنين و**بياكل**.`,
        }
      : {
          en: `\`P${i}\`: \`wait(chopstick[${k}])\` — picks up its ${sideEn} chopstick first.`,
          ar: `الـ \`P${i}\`: عمل \`wait(chopstick[${k}])\` وخد اللي على ${sideAr} الأول.`,
        }
  }
  table.waitingFor[i] = k
  return {
    en: `\`P${i}\`: \`wait(chopstick[${k}])\` — held by \`P${table.holder[k]}\`, so \`P${i}\` **blocks**.`,
    ar: `الـ \`P${i}\`: عمل \`wait(chopstick[${k}])\`، بس هي مع \`P${table.holder[k]}\`، فوقف (**blocks**).`,
  }
}

export function DiningPhilosophersVisual({ title, hint }: { title: LText; hint?: LText }) {
  const { isArabic } = useLanguage()
  const [strategy, setStrategy] = useState<Strategy>('naive')
  const [table, setTable] = useState<Table>(() => fresh('naive'))

  const seatedIndices = Array.from({ length: N }, (_, i) => i).filter((i) => isSeated(i, strategy))
  const deadlock = seatedIndices.every((i) => table.waitingFor[i] !== null)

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
      for (const i of seatedIndices) stepPhilosopher(draft, i, strategy)
      for (const i of seatedIndices) stepPhilosopher(draft, i, strategy)
      const eaters = seatedIndices.filter((i) => draft.phase[i] === 'eating').map((i) => `P${i}`)
      draft.log =
        strategy === 'asymmetric'
          ? {
              en: `Odd philosophers picked left→right and even picked right→left. **No deadlock:** ${eaters.map((e) => `\`${e}\``).join(' and ')} acquired both chopsticks and are eating!`,
              ar: `الفردي خد شمال←يمين والزوجي يمين←شمال. **مفيش deadlock:** ${eaters.map((e) => `\`${e}\``).join(' و ')} معاهم الاتنين وبياكلوا!`,
            }
          : strategy === 'max4'
            ? {
                en: `All 4 seated philosophers grabbed their left chopstick, leaving \`chopstick[4]\` free for \`P3\`! **No deadlock:** \`P3\` eats and will release both sticks for its neighbours.`,
                ar: `الأربعة خدوا اللي على الشمال، و \`chopstick[4]\` فضلت فاضية لـ \`P3\`! **مفيش deadlock:** \`P3\` بياكل وهيسيب الاتنين لجيرانه.`,
              }
            : {
                en: 'All five ran `wait(chopstick[i])` first, then `wait(chopstick[(i + 1) % 5])` — every chopstick is held and everyone waits forever.',
                ar: 'الخمسة عملوا `wait(chopstick[i])` الأول وبعدين `wait(chopstick[(i + 1) % 5])`. كل chopstick مع حد والكل مستني للأبد.',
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
    const angle = (-90 + k * 72 - 36) * (Math.PI / 180)
    return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle), angle }
  }

  return (
    <VisualFrame
      title={title}
      hint={
        hint ?? {
          en: 'Compare the naive semaphore loop (deadlock) against two deadlock-free remedies: Asymmetric (odd L→R, even R→L) and Max 4 Seated.',
          ar: 'قارن الحل العادي (ممكن deadlock) بحلين آمنين: asymmetric (الفردي L→R والزوجي R→L)، أو 4 بالكتير.',
        }
      }
    >
      <div className="mb-4 flex flex-wrap items-center gap-1.5" role="group" aria-label="Chopstick acquisition strategy" dir="ltr">
        {[
          { id: 'naive' as const, en: 'Naive (all L→R)', ar: 'العادي', icon: Users, activeTone: 'border-rose-neon/55 bg-rose-neon/12 text-rose-neon' },
          { id: 'asymmetric' as const, en: 'Asymmetric (odd L→R)', ar: 'بترتيب مختلف', icon: ShieldCheck, activeTone: 'border-teal-neon/55 bg-teal-neon/12 text-teal-neon' },
          { id: 'max4' as const, en: 'Max 4 Seated', ar: '4 بالكتير', icon: UserMinus, activeTone: 'border-cyan-neon/55 bg-cyan-neon/12 text-cyan-neon' },
        ].map((item) => {
          const Icon = item.icon
          const active = strategy === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => switchStrategy(item.id)}
              aria-pressed={active}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[0.78rem] font-semibold transition-colors',
                active ? item.activeTone : 'border-line bg-ink-850 text-mist-300 hover:border-line-soft hover:text-mist-100',
              )}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{item.en}</span>
              {isArabic && /[\u0600-\u06FF]/.test(item.ar) ? (
                <>
                  <span aria-hidden="true" className="opacity-45">·</span>
                  <span className="font-arabic text-[0.72rem] font-normal opacity-85" lang="ar" dir="rtl">
                    {item.ar}
                  </span>
                </>
              ) : null}
            </button>
          )
        })}
      </div>

      <div className="grid items-center gap-4 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]" dir="ltr">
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
            const seated = isSeated(i, strategy)
            const blocked = table.waitingFor[i] !== null
            const phase = table.phase[i]
            const color = !seated
              ? 'var(--color-line-soft)'
              : blocked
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
                tabIndex={seated ? 0 : -1}
                aria-label={`Philosopher ${i}: ${!seated ? 'away from table' : blocked ? 'blocked' : phase}`}
                onClick={() => click(i)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    click(i)
                  }
                }}
                style={{ cursor: seated ? 'pointer' : 'default', opacity: seated ? 1 : 0.35, outline: 'none' }}
              >
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={24}
                  strokeWidth={seated ? 3 : 1.5}
                  strokeDasharray={seated ? undefined : '4 3'}
                  style={{ fill: 'var(--color-ink-900)', stroke: color }}
                />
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
              const seated = isSeated(i, strategy)
              const blocked = table.waitingFor[i]
              const orderTag = !seated ? 'away' : strategy === 'asymmetric' ? (i % 2 === 1 ? 'L→R' : 'R→L') : 'L→R'
              const held = firstStick(i, strategy)
              return (
                <li
                  key={i}
                  className={cn(
                    'flex items-center justify-between gap-2 rounded-lg border border-line bg-ink-850 px-3 py-1.5',
                    !seated && 'opacity-45',
                  )}
                >
                  <span className="flex items-center gap-2 font-mono font-semibold text-mist-100">
                    P{i}
                    <span className="text-[0.68rem] font-normal text-mist-500">
                      (c{left(i)}, c{right(i)} · {orderTag})
                    </span>
                  </span>
                  <span
                    className={cn(
                      'font-mono text-[0.76rem]',
                      !seated
                        ? 'text-mist-500'
                        : blocked !== null
                          ? 'text-rose-neon'
                          : phase === 'eating'
                            ? 'text-teal-neon'
                            : phase === 'has-first'
                              ? 'text-amber-neon'
                              : 'text-mist-400',
                    )}
                  >
                    {!seated ? 'not seated' : blocked !== null ? `blocked on c${blocked}` : phase === 'has-first' ? `holds c${held}` : phase}
                  </span>
                </li>
              )
            })}
          </ul>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn btn-primary btn-sm inline-flex items-center gap-1.5" onClick={everyoneGrab}>
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {strategy === 'asymmetric' ? 'Everyone grabs (asymmetric)' : strategy === 'max4' ? 'All 4 grab left' : 'Everyone grabs left'}
              </span>
              {isArabic ? (
                <>
                  <span aria-hidden="true" className="opacity-45">·</span>
                  <span className="font-arabic text-[0.72rem] font-normal opacity-85" lang="ar" dir="rtl">كله ياخد</span>
                </>
              ) : null}
            </button>
            <button type="button" className="btn btn-ghost btn-sm inline-flex items-center gap-1.5" onClick={() => setTable(fresh(strategy))}>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset</span>
              {isArabic ? (
                <>
                  <span aria-hidden="true" className="opacity-45">·</span>
                  <span className="font-arabic text-[0.72rem] font-normal opacity-85" lang="ar" dir="rtl">من الأول</span>
                </>
              ) : null}
            </button>
          </div>
        </div>
      </div>

      <div className={cn('mt-3 rounded-xl border p-3.5', deadlock ? 'border-rose-neon bg-rose-neon/12' : 'border-line bg-ink-850')} aria-live="polite">
        <BilingualProse
          text={
            deadlock
              ? {
                  en: '**Deadlock.** Every philosopher holds its left chopstick and waits forever for the right one held by its neighbour. Switch to **Asymmetric** or **Max 4 Seated** above to break the cycle.',
                  ar: '**Deadlock.** كل واحد ماسك اللي على شماله ومستني اللي على يمينه من جاره، للأبد. بدّل لـ **Asymmetric** أو **Max 4 Seated** وشوف الدايرة تتكسر.',
                }
              : table.log
          }
          className="text-[0.92rem]"
        />
      </div>
    </VisualFrame>
  )
}
