import { useState } from 'react'
import { RotateCcw } from 'lucide-react'
import type { LText } from '../../../types'
import { useLanguage } from '../../../context/LanguageContext'
import { BilingualProse } from '../../ui/Text'
import { cn } from '../../../lib/cn'
import { VisualFrame } from '../VisualFrame'

type Tab = 'clock' | 'enhanced'

interface ClockSlot {
  page: string
  ref: 0 | 1
}

const INITIAL_SLOTS: ClockSlot[] = [
  { page: 'P1', ref: 1 },
  { page: 'P2', ref: 1 },
  { page: 'P3', ref: 0 },
  { page: 'P4', ref: 1 },
  { page: 'P5', ref: 0 },
  { page: 'P6', ref: 1 },
]

interface EnhancedSlot {
  page: string
  ref: 0 | 1
  mod: 0 | 1
}

const INITIAL_ENHANCED: EnhancedSlot[] = [
  { page: 'P1', ref: 1, mod: 1 },
  { page: 'P2', ref: 1, mod: 0 },
  { page: 'P3', ref: 0, mod: 1 },
  { page: 'P4', ref: 0, mod: 0 },
]

function classOf(r: 0 | 1, m: 0 | 1): number {
  return r * 2 + m
}

export function ClockSecondChanceVisual({ title, hint }: { title: LText; hint?: LText }) {
  const { isArabic } = useLanguage()
  const [tab, setTab] = useState<Tab>('clock')
  const [slots, setSlots] = useState<ClockSlot[]>(INITIAL_SLOTS)
  const [ptr, setPtr] = useState(0)
  const [log, setLog] = useState<LText>({
    en: 'Clock hand points to **P1 (`ref = 1`)**. Click **Step clock hand** to watch Second-Chance clear `1 → 0` and advance until it hits a `0`.',
    ar: 'العقرب على **P1 (`ref = 1`)**. دوس **Step clock hand** وشوفه بيخلّي `1 → 0` ويتحرك لحد ما يلاقي أول `0`.',
  })
  const [evictedIdx, setEvictedIdx] = useState<number | null>(null)
  const [nextPageNum, setNextPageNum] = useState(7)

  const [enhanced, setEnhanced] = useState<EnhancedSlot[]>(INITIAL_ENHANCED)

  const stepClock = () => {
    if (evictedIdx !== null) {
      const incoming = `P${nextPageNum}`
      const oldPage = slots[evictedIdx]!.page
      const nextSlots = slots.map((s, idx) => (idx === evictedIdx ? { page: incoming, ref: 1 as const } : s))
      const nextPtr = (evictedIdx + 1) % slots.length
      setSlots(nextSlots)
      setPtr(nextPtr)
      setEvictedIdx(null)
      setNextPageNum((n) => n + 1)
      setLog({
        en: `**Loaded ${incoming} (\`r = 1\`)** into ${oldPage}’s slot and advanced the clock hand to **${nextSlots[nextPtr]!.page}** (\`r = ${nextSlots[nextPtr]!.ref}\`). Keep stepping!`,
        ar: `**حمّلنا ${incoming} (\`r = 1\`)** مكان ${oldPage} وحرّكنا العقرب لـ **${nextSlots[nextPtr]!.page}** (\`r = ${nextSlots[nextPtr]!.ref}\`). كمّل خطوة كمان!`,
      })
      return
    }
    const cur = slots[ptr]!
    if (cur.ref === 1) {
      const nextSlots = slots.map((s, idx) => (idx === ptr ? { ...s, ref: 0 as const } : s))
      const nextPtr = (ptr + 1) % slots.length
      setSlots(nextSlots)
      setPtr(nextPtr)
      setEvictedIdx(null)
      setLog({
        en: `**Second chance granted to ${cur.page}:** \`ref = 1\` is cleared to **\`0\`**, page stays in memory, and clock hand advances to **${nextSlots[nextPtr]!.page}**.`,
        ar: `**فرصة تانية لـ ${cur.page}:** الـ reference bit بقت \`0\` بدل \`1\` والـ page فضلت في الـ memory، والعقرب راح لـ **${nextSlots[nextPtr]!.page}**.`,
      })
    } else {
      setEvictedIdx(ptr)
      setLog({
        en: `**Victim selected — ${cur.page} (\`ref = 0\`):** Click again to load **P${nextPageNum}** (\`r = 1\`) here and advance the clock hand!`,
        ar: `**الـ victim هي ${cur.page} (\`ref = 0\`):** دوس تاني عشان نحمّل **P${nextPageNum}** (\`r = 1\`) مكانها ونحرّك العقرب!`,
      })
    }
  }

  const resetClock = () => {
    setSlots(INITIAL_SLOTS)
    setPtr(0)
    setEvictedIdx(null)
    setNextPageNum(7)
    setLog({
      en: 'Reset: Clock hand points to **P1 (`ref = 1`)**. Step forward to trace Second-Chance.',
      ar: 'من الأول: العقرب على **P1 (`ref = 1`)**. امشي خطوة بخطوة.',
    })
  }

  const toggleEnhancedBit = (idx: number, field: 'ref' | 'mod') => {
    setEnhanced((prev) =>
      prev.map((s, i) => (i === idx ? { ...s, [field]: s[field] === 1 ? 0 : 1 } : s)),
    )
  }

  // Lowest non-empty (ref, mod) class wins victim selection
  const bestClass = Math.min(...enhanced.map((s) => classOf(s.ref, s.mod)))
  const enhancedVictimIdx = enhanced.findIndex((s) => classOf(s.ref, s.mod) === bestClass)

  return (
    <VisualFrame
      title={title}
      hint={
        hint ?? {
          en: 'Step the circular Second-Chance (Clock) pointer, or toggle (ref, mod) bits to test Enhanced Second-Chance.',
          ar: 'حرّك العقرب، أو غيّر الـ `(ref, mod)` وجرّب الـ Enhanced Second-Chance.',
        }
      }
    >
      <div className="grid gap-2 sm:grid-cols-2" role="tablist" aria-label="LRU approximation tabs">
        {(
          [
            { id: 'clock' as const, en: 'Second-Chance (Clock) Circular Queue', ar: 'الـ Clock' },
            { id: 'enhanced' as const, en: 'Enhanced Second-Chance (ref, mod)', ar: 'الـ Enhanced (ref, mod)' },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            onClick={() => setTab(item.id)}
            className={cn(
              'rounded-xl border px-3 py-2 text-left transition-all',
              tab === item.id
                ? 'border-cyan-neon bg-cyan-neon/12 text-mist-50'
                : 'border-line bg-ink-850 text-mist-300 hover:border-cyan-neon/50',
            )}
          >
            <span className="block text-[0.84rem] font-semibold">{item.en}</span>
            {isArabic ? (
              <span className="mt-0.5 block text-[0.74rem] text-mist-400" lang="ar" dir="rtl">
                {item.ar}
              </span>
            ) : null}
          </button>
        ))}
      </div>

      {tab === 'clock' ? (
        <div className="mt-4 space-y-3">
          <div className="grid items-center gap-4 sm:grid-cols-[minmax(0,18rem)_minmax(0,1fr)]" dir="ltr">
            <div className="mx-auto w-full max-w-[17rem] rounded-xl border border-line-soft bg-ink-950/50 p-2">
              <svg viewBox="0 0 240 220" className="mx-auto block w-full max-w-[16rem] select-none" role="img" aria-label="Circular clock page replacement queue">
                <circle cx={120} cy={110} r={76} fill="none" strokeWidth={1.5} strokeDasharray="4 4" style={{ stroke: 'var(--color-line)' }} />
                {/* Pointer line */}
                {(() => {
                  const angle = (ptr / slots.length) * Math.PI * 2 - Math.PI / 2
                  const tx = 120 + Math.cos(angle) * 46
                  const ty = 110 + Math.sin(angle) * 46
                  return (
                    <line
                      x1={120}
                      y1={110}
                      x2={tx}
                      y2={ty}
                      strokeWidth={2.6}
                      style={{ stroke: evictedIdx === ptr ? 'var(--color-rose-neon)' : 'var(--color-amber-neon)' }}
                    />
                  )
                })()}
                <circle cx={120} cy={110} r={14} strokeWidth={1.5} style={{ fill: 'var(--color-ink-850)', stroke: 'var(--color-amber-neon)' }} />
                <text x={120} y={114} textAnchor="middle" fontSize="9" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-amber-neon)' }}>CLK</text>

                {slots.map((s, idx) => {
                  const angle = (idx / slots.length) * Math.PI * 2 - Math.PI / 2
                  const cx = 120 + Math.cos(angle) * 76
                  const cy = 110 + Math.sin(angle) * 76
                  const active = idx === ptr
                  const isVictim = evictedIdx === idx
                  return (
                    <g key={s.page}>
                      <circle
                        cx={cx}
                        cy={cy}
                        r={22}
                        strokeWidth={active ? 2.4 : 1.3}
                        style={{
                          fill: isVictim
                            ? 'color-mix(in srgb, var(--color-rose-neon) 24%, var(--color-ink-900))'
                            : active
                              ? 'color-mix(in srgb, var(--color-amber-neon) 20%, var(--color-ink-900))'
                              : 'var(--color-ink-900)',
                          stroke: isVictim
                            ? 'var(--color-rose-neon)'
                            : active
                              ? 'var(--color-amber-neon)'
                              : s.ref === 1
                                ? 'var(--color-cyan-neon)'
                                : 'var(--color-line)',
                        }}
                      />
                      <text x={cx} y={cy - 2} textAnchor="middle" fontSize="10.5" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-50)' }}>
                        {s.page}
                      </text>
                      <text x={cx} y={cy + 12} textAnchor="middle" fontSize="9.5" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: s.ref === 1 ? 'var(--color-teal-neon)' : 'var(--color-rose-neon)' }}>
                        r={s.ref}
                      </text>
                    </g>
                  )
                })}
              </svg>
            </div>

            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                <button type="button" className="btn btn-primary btn-sm" onClick={stepClock}>
                  {evictedIdx !== null ? `Load P${nextPageNum} & advance` : 'Step clock hand'}
                </button>
                <button type="button" className="btn btn-ghost btn-sm" onClick={resetClock}>
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Reset
                </button>
              </div>
              <div className="rounded-xl border border-line bg-ink-850 p-3.5" aria-live="polite">
                <BilingualProse text={log} className="text-[0.88rem]" />
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-4 space-y-3" dir="ltr">
          <div className="grid gap-2 sm:grid-cols-4 font-mono text-[0.76rem]">
            {enhanced.map((s, idx) => {
              const cls = classOf(s.ref, s.mod)
              const isVictim = idx === enhancedVictimIdx
              return (
                <div
                  key={s.page}
                  className={cn(
                    'rounded-xl border p-2.5 transition-all',
                    isVictim ? 'border-rose-neon bg-rose-neon/[0.1]' : 'border-line bg-ink-950/50',
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-mist-50">{s.page}</span>
                    <span className={cn('rounded px-1.5 py-0.5 text-[0.68rem] font-bold', isVictim ? 'bg-rose-neon/20 text-rose-neon' : 'bg-ink-850 text-mist-400')}>
                      ({s.ref}, {s.mod}) {isVictim ? '· VICTIM' : ''}
                    </span>
                  </div>
                  <div className="mt-2 flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => toggleEnhancedBit(idx, 'ref')}
                      className={cn(
                        'flex-1 rounded border py-1 text-[0.72rem] font-bold',
                        s.ref === 1 ? 'border-cyan-neon/60 bg-cyan-neon/15 text-cyan-neon' : 'border-line bg-ink-900 text-mist-400',
                      )}
                    >
                      R={s.ref}
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleEnhancedBit(idx, 'mod')}
                      className={cn(
                        'flex-1 rounded border py-1 text-[0.72rem] font-bold',
                        s.mod === 1 ? 'border-amber-neon/60 bg-amber-neon/15 text-amber-neon' : 'border-line bg-ink-900 text-mist-400',
                      )}
                    >
                      M={s.mod}
                    </button>
                  </div>
                  <p className="mt-1.5 text-[0.66rem] text-mist-400">
                    Class {cls + 1}: {cls === 0 ? 'Best to replace' : cls === 1 ? 'Dirty, not recent' : cls === 2 ? 'Clean, recent' : 'Worst to replace'}
                  </p>
                </div>
              )
            })}
          </div>
          <div className="rounded-xl border border-line bg-ink-850 p-3.5">
            <BilingualProse
              text={{
                en: `**Enhanced Second-Chance** evaluates ordered pair \`(reference, modify)\` and evicts the first page in the **lowest non-empty class**: \`(0,0) < (0,1) < (1,0) < (1,1)\`. Currently **${enhanced[enhancedVictimIdx]!.page}** \`(${enhanced[enhancedVictimIdx]!.ref}, ${enhanced[enhancedVictimIdx]!.mod})\` is replaced first!`,
                ar: `الـ **Enhanced Second-Chance** بيبص على \`(reference, modify)\` وبيطرد أول page في **أقل class فيه حد**: \`(0,0) < (0,1) < (1,0) < (1,1)\`. دلوقتي الـ victim هي **${enhanced[enhancedVictimIdx]!.page}**!`,
              }}
              className="text-[0.88rem]"
            />
          </div>
        </div>
      )}
    </VisualFrame>
  )
}
