import { useEffect, useState } from 'react'
import type { LText } from '../../../types'
import { BilingualProse } from '../../ui/Text'
import { useLanguage } from '../../../context/LanguageContext'
import { cn } from '../../../lib/cn'
import { StepControls, VisualFrame } from '../VisualFrame'

type Who = 'P' | 'C'
type Op = { who: Who; text: string; apply: (s: Regs) => Regs }
type Regs = { counter: number; r1: number | null; r2: number | null; overwrittenFrom: number | null }

const load1: Op = { who: 'P', text: 'register1 = counter', apply: (s) => ({ ...s, r1: s.counter, overwrittenFrom: null }) }
const add1: Op = { who: 'P', text: 'register1 = register1 + 1', apply: (s) => ({ ...s, r1: (s.r1 ?? 0) + 1, overwrittenFrom: null }) }
const store1: Op = {
  who: 'P',
  text: 'counter = register1',
  apply: (s) => ({
    ...s,
    overwrittenFrom: s.counter !== 5 ? s.counter : null,
    counter: s.r1 ?? s.counter,
  }),
}
const load2: Op = { who: 'C', text: 'register2 = counter', apply: (s) => ({ ...s, r2: s.counter, overwrittenFrom: null }) }
const sub2: Op = { who: 'C', text: 'register2 = register2 - 1', apply: (s) => ({ ...s, r2: (s.r2 ?? 0) - 1, overwrittenFrom: null }) }
const store2: Op = {
  who: 'C',
  text: 'counter = register2',
  apply: (s) => ({
    ...s,
    overwrittenFrom: s.counter !== 5 ? s.counter : null,
    counter: s.r2 ?? s.counter,
  }),
}

const modes: Array<{ id: string; label: string; labelAr: string; ops: Op[]; verdict: LText }> = [
  {
    id: 'race',
    label: 'Interleaved (S0–S5)',
    labelAr: 'S0–S5 متداخلين',
    ops: [load1, add1, load2, sub2, store1, store2],
    verdict: {
      en: 'Final `counter = 4` (should be **5**). Both processes read `5` before either wrote — at `S5` the consumer overwrote the producer’s `6` with `4` (**lost update / race condition**).',
      ar: 'الـ `counter = 4` بدل **5**. الاتنين قروا `5` قبل ما حد يكتب، وفي `S5` كتابة الـ consumer (`4`) مسحت الـ `6` (**race condition**).',
    },
  },
  {
    id: 'race6',
    label: 'Swap S4 and S5',
    labelAr: 'S4 و S5 معكوسين',
    ops: [load1, add1, load2, sub2, store2, store1],
    verdict: {
      en: 'Final `counter = 6` — wrong in the opposite direction. The exact same six instructions in a different interleaving yield a different value: a classic **race condition**.',
      ar: 'الـ `counter = 6`، غلط برضه بس الناحية التانية. نفس الـ 6 instructions بترتيب مختلف طلّعوا نتيجة مختلفة، وده معنى **race condition**.',
    },
  },
  {
    id: 'serial',
    label: 'Atomic (no interleaving)',
    labelAr: 'واحد ورا التاني',
    ops: [load1, add1, store1, load2, sub2, store2],
    verdict: {
      en: 'Final `counter = 5` — **consistent**. Executing each update atomically inside a **critical section** prevents data inconsistency.',
      ar: 'الـ `counter = 5`، **صح**. كل update اتنفّذ كله على بعضه في **critical section**، فمفيش data inconsistency.',
    },
  },
]

const start: Regs = { counter: 5, r1: null, r2: null, overwrittenFrom: null }

export function RaceConditionVisual({ title, hint }: { title: LText; hint?: LText }) {
  const { isArabic } = useLanguage()
  const [modeId, setModeId] = useState('race')
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)
  const mode = modes.find((entry) => entry.id === modeId) ?? modes[0]
  const regs = mode.ops.slice(0, step).reduce((state, op) => op.apply(state), start)
  const done = step === mode.ops.length

  useEffect(() => {
    if (!playing) return
    if (step >= mode.ops.length) {
      setPlaying(false)
      return
    }
    const timer = window.setTimeout(() => setStep((value) => value + 1), 1000)
    return () => window.clearTimeout(timer)
  }, [playing, step, mode.ops.length])

  const togglePlay = () => {
    if (!playing && step >= mode.ops.length) setStep(0)
    setPlaying((value) => !value)
  }

  return (
    <VisualFrame
      title={title}
      hint={
        hint ?? {
          en: 'Pick an interleaving order, then step through S0–S5 or press Play.',
          ar: 'اختار الترتيب، وبعدين امشي مع S0–S5 خطوة بخطوة أو دوس Play.',
        }
      }
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3" role="radiogroup" aria-label="Execution order" dir="ltr">
        {modes.map((entry) => (
          <button
            key={entry.id}
            type="button"
            role="radio"
            aria-checked={entry.id === modeId}
            onClick={() => {
              setPlaying(false)
              setModeId(entry.id)
              setStep(0)
            }}
            className={cn(
              'inline-flex items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2 text-[0.78rem] font-semibold transition-all',
              entry.id === modeId
                ? 'border-cyan-neon bg-cyan-neon/15 text-mist-50'
                : 'border-line bg-ink-850 text-mist-300 hover:border-cyan-neon/50',
            )}
          >
            <span>{entry.label}</span>
            {isArabic && /[\u0600-\u06FF]/.test(entry.labelAr) ? (
              <>
                <span aria-hidden="true" className="opacity-45">·</span>
                <span className="font-arabic text-[0.72rem] font-normal opacity-85" lang="ar" dir="rtl">
                  {entry.labelAr}
                </span>
              </>
            ) : null}
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]" dir="ltr">
        <ol className="space-y-1.5">
          {mode.ops.map((op, index) => {
            const executed = index < step
            const next = index === step
            return (
              <li
                key={`${modeId}-${index}`}
                className={cn(
                  'flex items-center gap-3 rounded-lg border px-3 py-2 font-mono text-[0.8rem] transition-all',
                  next
                    ? 'border-amber-neon bg-amber-neon/12'
                    : executed
                      ? 'border-line bg-ink-850'
                      : 'border-line-soft bg-ink-900 opacity-60',
                )}
              >
                <span className="w-7 flex-none text-mist-500">S{index}</span>
                <span className={cn('w-20 flex-none text-[0.7rem] font-bold uppercase', op.who === 'P' ? 'text-cyan-neon' : 'text-rose-neon')}>
                  {op.who === 'P' ? 'producer' : 'consumer'}
                </span>
                <span className="text-mist-100">{op.text}</span>
              </li>
            )
          })}
        </ol>

        <div className="grid grid-cols-3 gap-2 md:grid-cols-1">
          {[
            { label: 'register1 (P)', value: regs.r1, tone: 'text-cyan-neon border-cyan-neon/50', overwrite: null as number | null },
            { label: 'register2 (C)', value: regs.r2, tone: 'text-rose-neon border-rose-neon/50', overwrite: null as number | null },
            {
              label: 'counter (shared)',
              value: regs.counter,
              tone:
                done && modeId !== 'serial'
                  ? 'text-rose-neon border-rose-neon/75 bg-rose-neon/[0.06]'
                  : done
                    ? 'text-teal-neon border-teal-neon/70 bg-teal-neon/[0.06]'
                    : 'text-amber-neon border-amber-neon/60',
              overwrite: regs.overwrittenFrom,
            },
          ].map((box) => (
            <div key={box.label} className={cn('rounded-xl border bg-ink-850 px-3 py-2.5', box.tone)}>
              <p className="font-mono text-[0.64rem] uppercase tracking-[0.12em] text-mist-400">{box.label}</p>
              <div className="mt-1 flex items-baseline gap-2">
                {box.overwrite !== null ? (
                  <span className="font-mono text-[0.95rem] text-mist-500 line-through">{box.overwrite}</span>
                ) : null}
                <p className="font-display text-[1.6rem] font-bold leading-none">{box.value ?? '—'}</p>
                {box.overwrite !== null ? (
                  <span className="rounded bg-rose-neon/15 px-1.5 py-0.5 font-mono text-[0.62rem] font-bold text-rose-neon">
                    OVERWRITTEN
                  </span>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        className={cn(
          'mt-3 min-h-[3.5rem] rounded-xl border p-3.5',
          done ? (modeId === 'serial' ? 'border-teal-neon/60 bg-teal-neon/10' : 'border-rose-neon/60 bg-rose-neon/10') : 'border-line bg-ink-850',
        )}
        aria-live="polite"
      >
        {done ? (
          <BilingualProse text={mode.verdict} className="text-[0.92rem]" />
        ) : (
          <BilingualProse
            text={{
              en: `Start: \`counter = 5\`. Next instruction (\`S${step}\`): \`${mode.ops[step].text}\`.`,
              ar: `البداية: \`counter = 5\`. الـ instruction الجاية (\`S${step}\`): \`${mode.ops[step].text}\`.`,
            }}
            className="text-[0.9rem] text-mist-300"
          />
        )}
      </div>

      <StepControls
        step={step}
        total={mode.ops.length + 1}
        label="Position"
        playing={playing}
        onTogglePlay={togglePlay}
        onPrev={() => {
          setPlaying(false)
          setStep((value) => Math.max(0, value - 1))
        }}
        onNext={() => {
          setPlaying(false)
          setStep((value) => Math.min(mode.ops.length, value + 1))
        }}
        onReset={() => {
          setPlaying(false)
          setStep(0)
        }}
      />
    </VisualFrame>
  )
}
