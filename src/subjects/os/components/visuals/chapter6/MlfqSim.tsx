import { useMemo, useState } from 'react'
import type { LText } from '../../../types'
import { useLanguage } from '../../../context/LanguageContext'
import { BilingualProse } from '../../ui/Text'
import { cn } from '../../../lib/cn'
import { StepControls, VisualFrame } from '../VisualFrame'
import { procTone } from './gantt'

/** The lecture's three-queue example. */
const LEVELS = [
  { name: 'Q0', rule: 'RR · quantum 8', quantum: 8 },
  { name: 'Q1', rule: 'RR · quantum 16', quantum: 16 },
  { name: 'Q2', rule: 'FCFS', quantum: Infinity },
] as const

const JOBS = ['A', 'B', 'C']
const PRESETS: Array<{ label: string; bursts: number[] }> = [
  { label: 'Short, medium, long', bursts: [5, 20, 40] },
  { label: 'All short', bursts: [3, 6, 8] },
  { label: 'All long', bursts: [30, 26, 34] },
]

interface Run {
  job: number
  level: number
  start: number
  end: number
  remainingAfter: number
  promoted?: boolean
}

/** All jobs arrive at time 0 in Q0; a lower queue runs only when every higher queue is empty. */
export function runMlfq(bursts: number[]): Run[] {
  const queues: number[][] = [bursts.map((_, index) => index), [], []]
  const remaining = [...bursts]
  const runs: Run[] = []
  let time = 0
  while (queues.some((queue) => queue.length)) {
    const level = queues.findIndex((queue) => queue.length)
    const job = queues[level].shift()!
    const slice = Math.min(LEVELS[level].quantum, remaining[job])
    remaining[job] -= slice
    runs.push({ job, level, start: time, end: time + slice, remainingAfter: remaining[job] })
    time += slice
    if (remaining[job] > 0) queues[Math.min(level + 1, 2)].push(job)
  }
  return runs
}

type SimMode = 'mlfq' | 'mlq'
type MlqPolicy = 'fixed' | 'slice'

export function MlfqSimVisual({ title, hint }: { title: LText; hint?: LText }) {
  const { isArabic } = useLanguage()
  const [simMode, setSimMode] = useState<SimMode>('mlfq')
  const [mlqPolicy, setMlqPolicy] = useState<MlqPolicy>('fixed')
  const [bursts, setBursts] = useState(PRESETS[0].bursts)
  const [agingPreview, setAgingPreview] = useState(false)
  const [step, setStep] = useState(0)
  const runs = useMemo(() => runMlfq(bursts), [bursts])
  const safeStep = Math.min(step, runs.length - 1)
  const current = runs[safeStep]
  const prior = runs.slice(0, safeStep)
  const done = runs.slice(0, safeStep + 1)
  const end = runs[runs.length - 1].end

  const stateByJob = JOBS.map((_, job) => {
    if (job === current.job) {
      return {
        status: 'running' as const,
        level: current.level,
        remaining: current.remainingAfter,
        finishedAt: current.remainingAfter === 0 ? current.end : null,
      }
    }
    const mine = prior.filter((run) => run.job === job)
    const last = mine[mine.length - 1]
    if (!last) {
      return { status: 'waiting' as const, level: 0, remaining: bursts[job], finishedAt: null }
    }
    if (last.remainingAfter === 0) {
      return { status: 'finished' as const, level: last.level, remaining: 0, finishedAt: last.end }
    }
    return {
      status: 'waiting' as const,
      level: Math.min(last.level + 1, 2),
      remaining: last.remainingAfter,
      finishedAt: null,
    }
  })

  const finishedJobs = JOBS.map((_, job) => ({ job, info: stateByJob[job] })).filter(
    ({ info }) => info.status === 'finished' || info.finishedAt !== null,
  )

  const sliceLen = current.end - current.start
  const note: LText =
    current.remainingAfter === 0
      ? {
          en: `Job ${JOBS[current.job]} runs ${sliceLen} ms in ${LEVELS[current.level].name} and **finishes** at \`t = ${current.end}\`.`,
          ar: `تعمل المهمة \`${JOBS[current.job]}\` لمدة ${sliceLen} ms في \`${LEVELS[current.level].name}\` **وتنتهي** عند \`t = ${current.end}\`.`,
        }
      : current.level < 2
        ? {
            en: `Job ${JOBS[current.job]} exhausts its quantum (${LEVELS[current.level].quantum} ms) in ${LEVELS[current.level].name}, so it is **demoted** to ${LEVELS[current.level + 1].name} (${current.remainingAfter} ms left).`,
            ar: `تستنفد المهمة \`${JOBS[current.job]}\` كامل الشريحة (${LEVELS[current.level].quantum} ms) في \`${LEVELS[current.level].name}\`، فتهبط إلى \`${LEVELS[current.level + 1].name}\` (متبقٍ ${current.remainingAfter} ms).`,
          }
        : {
            en: `Job ${JOBS[current.job]} runs in \`Q2 (FCFS)\` for ${sliceLen} ms.${agingPreview ? ' With **aging**, long-waiting `Q2` jobs can be promoted back to `Q1/Q0` to prevent starvation.' : ''}`,
            ar: `تعمل المهمة \`${JOBS[current.job]}\` في \`Q2 (FCFS)\` لمدة ${sliceLen} ms.${agingPreview ? ' ومع تفعيل **الـ aging** تُرقّى المهام المنتظرة طويلًا في `Q2` إلى `Q1/Q0` لمنع الـ starvation.' : ''}`,
          }

  // Staggered tick layout so tight slices never collide
  const uniqueTicks = [...new Set([0, ...done.map((run) => run.end)])].sort((a, b) => a - b)
  let lastRow0 = -Infinity
  let hasStagger = false
  const tickLayout = uniqueTicks.map((time, idx) => {
    const pos = (time / end) * 100
    if (pos - lastRow0 >= 6 || idx === 0) {
      lastRow0 = pos
      return { time, pos, row: 0 as const }
    }
    hasStagger = true
    return { time, pos, row: 1 as const }
  })

  return (
    <VisualFrame
      title={title}
      hint={
        hint ?? {
          en: 'Compare permanent MLQ (fixed priority vs 80/20 slice) with dynamic MLFQ (Q0 → Q1 → Q2 + aging).',
          ar: 'قارن بين MLQ الدائمة (أولوية ثابتة مقابل تقسيم 80/20) و MLFQ الديناميكية (`Q0 → Q1 → Q2` مع aging).',
        }
      }
    >
      <div className="grid gap-2 sm:grid-cols-2" role="tablist" aria-label="Queue architecture">
        {(
          [
            { id: 'mlfq' as const, en: 'MLFQ — Dynamic Movement (Q0 → Q1 → Q2)', ar: 'MLFQ — انتقال ديناميكي بين الطوابير' },
            { id: 'mlq' as const, en: 'MLQ — Fixed Priority vs 80/20 Time Slice', ar: 'MLQ — أولوية ثابتة مقابل تقسيم 80/20' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={simMode === tab.id}
            onClick={() => setSimMode(tab.id)}
            className={cn(
              'rounded-xl border px-3 py-2 text-left text-[0.82rem] transition-all',
              simMode === tab.id
                ? 'border-cyan-neon bg-cyan-neon/12 text-mist-50'
                : 'border-line bg-ink-850 text-mist-300 hover:border-cyan-neon/50',
            )}
          >
            <span className="block font-semibold">{tab.en}</span>
            {isArabic ? (
              <span className="mt-0.5 block text-[0.74rem] text-mist-400" lang="ar" dir="rtl">
                {tab.ar}
              </span>
            ) : null}
          </button>
        ))}
      </div>

      {simMode === 'mlq' ? (
        <div className="mt-4 space-y-3">
          <div className="grid gap-2 sm:grid-cols-2" role="radiogroup" aria-label="Between-queue policy">
            {(
              [
                { id: 'fixed' as const, en: 'Fixed Priority (FG before BG)', ar: 'أولوية ثابتة (احتمال Starvation)' },
                { id: 'slice' as const, en: 'Time Slice (80% FG · 20% BG)', ar: 'تقسيم زمني (80% أمامي · 20% خلفي)' },
              ] as const
            ).map((p) => (
              <button
                key={p.id}
                type="button"
                role="radio"
                aria-checked={mlqPolicy === p.id}
                onClick={() => setMlqPolicy(p.id)}
                className={cn(
                  'rounded-lg border px-3 py-2 text-left text-[0.8rem] transition-all',
                  mlqPolicy === p.id
                    ? p.id === 'fixed'
                      ? 'border-rose-neon bg-rose-neon/12 text-mist-50'
                      : 'border-teal-neon bg-teal-neon/12 text-mist-50'
                    : 'border-line bg-ink-850 text-mist-300',
                )}
              >
                <span className="block font-semibold">{p.en}</span>
                {isArabic ? <span className="block text-[0.72rem] text-mist-400" lang="ar" dir="rtl">{p.ar}</span> : null}
              </button>
            ))}
          </div>

          <div className="space-y-2" dir="ltr">
            <div className="rounded-xl border border-cyan-neon/50 bg-cyan-neon/[0.06] p-3">
              <div className="flex items-center justify-between font-mono text-[0.76rem]">
                <span className="font-bold text-cyan-neon">Foreground Queue (Interactive · RR)</span>
                <span className="text-mist-300">{mlqPolicy === 'fixed' ? '100% CPU while non-empty' : '80% guaranteed CPU slice'}</span>
              </div>
              <div className="mt-2 flex h-7 overflow-hidden rounded-md border border-line">
                <div className="flex items-center justify-center bg-cyan-neon/30 font-mono text-[0.7rem] font-bold text-cyan-neon" style={{ width: mlqPolicy === 'fixed' ? '100%' : '80%' }}>
                  FG1 · FG2 · FG3 (RR)
                </div>
                {mlqPolicy === 'slice' ? (
                  <div className="flex w-[20%] items-center justify-center bg-ink-900 font-mono text-[0.68rem] text-mist-500">
                    yields 20%
                  </div>
                ) : null}
              </div>
            </div>

            <div className={cn('rounded-xl border p-3', mlqPolicy === 'fixed' ? 'border-rose-neon/50 bg-rose-neon/[0.06]' : 'border-teal-neon/50 bg-teal-neon/[0.06]')}>
              <div className="flex items-center justify-between font-mono text-[0.76rem]">
                <span className="font-bold text-violet-neon">Background Queue (Batch · FCFS)</span>
                <span className={mlqPolicy === 'fixed' ? 'font-bold text-rose-neon' : 'font-bold text-teal-neon'}>
                  {mlqPolicy === 'fixed' ? '0% CPU — STARVING!' : '20% guaranteed CPU slice'}
                </span>
              </div>
              <div className="mt-2 flex h-7 overflow-hidden rounded-md border border-line">
                {mlqPolicy === 'fixed' ? (
                  <div className="flex w-full items-center justify-center bg-rose-neon/15 font-mono text-[0.7rem] font-bold text-rose-neon">
                    BG1 · BG2 waiting indefinitely (cannot move to Foreground in MLQ)
                  </div>
                ) : (
                  <>
                    <div className="flex w-[80%] items-center justify-center bg-ink-900 font-mono text-[0.68rem] text-mist-500">
                      waiting during FG 80% slice
                    </div>
                    <div className="flex w-[20%] items-center justify-center bg-teal-neon/30 font-mono text-[0.7rem] font-bold text-teal-neon">
                      BG1 runs!
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-line bg-ink-850 p-3.5">
            <BilingualProse
              text={
                mlqPolicy === 'fixed'
                  ? {
                      en: 'In plain **MLQ**, processes are **permanently** assigned to queues. Under **fixed priority**, background jobs suffer **starvation** whenever foreground jobs keep arriving.',
                      ar: 'في **MLQ** العادية تُعيَّن العمليات **بشكل دائم** لطابور واحد. ومع **الأولوية الثابتة** تتعرض عمليات الـ background للـ **starvation** طالما تصل مهام foreground.',
                    }
                  : {
                      en: '**Time slicing between queues** (e.g., **80%** foreground RR, **20%** background FCFS) guarantees progress for lower queues and prevents starvation.',
                      ar: '**التقسيم الزمني بين الطوابير** (مثل **80%** للأمامي بالـ RR و **20%** للخلفي بالـ FCFS) يضمن تقدم الطوابير السفلى ويمنع الـ starvation.',
                    }
              }
              className="text-[0.9rem]"
            />
          </div>
        </div>
      ) : (
        <div className="mt-4">
          <div className="flex flex-wrap items-center gap-2">
            {PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                aria-pressed={preset.bursts.join() === bursts.join()}
                onClick={() => {
                  setBursts(preset.bursts)
                  setStep(0)
                }}
                className={cn(
                  'rounded-lg border px-2.5 py-1.5 text-[0.8rem] font-semibold transition-all',
                  preset.bursts.join() === bursts.join() ? 'border-cyan-neon bg-cyan-neon/15 text-mist-50' : 'border-line bg-ink-850 text-mist-300 hover:border-cyan-neon/50',
                )}
              >
                {preset.label}
              </button>
            ))}
            <button
              type="button"
              aria-pressed={agingPreview}
              onClick={() => setAgingPreview((v) => !v)}
              className={cn(
                'rounded-lg border px-2.5 py-1.5 font-mono text-[0.76rem] font-semibold transition-all',
                agingPreview ? 'border-teal-neon bg-teal-neon/15 text-teal-neon' : 'border-line bg-ink-850 text-mist-400',
              )}
            >
              {agingPreview ? '↑ Aging rule shown' : 'Show ↑ aging rule'}
            </button>
            <div className="ms-auto flex items-center gap-2" dir="ltr">
              {JOBS.map((name, index) => (
                <label key={name} className={cn('flex items-center gap-1 font-mono text-[0.8rem] font-bold', procTone(index).text)}>
                  {name}
                  <input
                    type="number"
                    min={1}
                    max={60}
                    value={bursts[index]}
                    aria-label={`Job ${name} CPU time`}
                    onChange={(event) => {
                      const raw = event.target.value
                      if (raw === '') return
                      const parsed = Number(raw)
                      if (Number.isFinite(parsed)) {
                        const value = Math.max(1, Math.min(60, parsed))
                        setBursts((list) => list.map((b, i) => (i === index ? value : b)))
                        setStep(0)
                      }
                    }}
                    className="w-12 rounded-md border border-line bg-ink-950/60 px-1 py-0.5 text-center text-mist-50"
                  />
                </label>
              ))}
            </div>
          </div>

          <div className="mt-4 space-y-2" dir="ltr">
            {LEVELS.map((level, index) => {
              const waitingHere = JOBS.map((_, job) => job).filter(
                (job) => stateByJob[job].status === 'waiting' && stateByJob[job].level === index,
              )
              const running = current.level === index
              const nextLevelName = current.level < 2 ? LEVELS[current.level + 1].name : null
              return (
                <div key={level.name} className={cn('flex flex-wrap items-center gap-3 rounded-xl border px-3 py-2.5 transition-colors', running ? 'border-cyan-neon/70 bg-cyan-neon/[0.07]' : 'border-line bg-ink-850')}>
                  <div className="w-28 flex-none sm:w-32">
                    <p className="font-display text-[1rem] font-semibold text-mist-50">{level.name}</p>
                    <p className="font-mono text-[0.68rem] text-mist-400">{level.rule}</p>
                  </div>
                  <div className="flex min-h-[2rem] flex-1 flex-wrap items-center gap-1.5">
                    {waitingHere.map((job) => (
                      <span key={job} className={cn('rounded-md border px-2 py-0.5 font-mono text-[0.78rem] font-bold', procTone(job).bar, procTone(job).text)}>
                        {JOBS[job]} <span className="font-normal opacity-80">({stateByJob[job].remaining} ms)</span>
                      </span>
                    ))}
                    {running ? (
                      <span className="ms-auto inline-flex flex-wrap items-center gap-1.5 rounded-md border border-cyan-neon/60 bg-cyan-neon/10 px-2.5 py-0.5 font-mono text-[0.74rem] text-cyan-neon">
                        <span>running {JOBS[current.job]}</span>
                        <span className="text-mist-300">
                          {current.remainingAfter === 0
                            ? `· finishes at t=${current.end}`
                            : `· ${current.remainingAfter} ms left${nextLevelName ? ` → ${nextLevelName}` : ''}`}
                        </span>
                      </span>
                    ) : waitingHere.length === 0 ? (
                      <span className="font-mono text-[0.7rem] text-mist-600">empty</span>
                    ) : null}
                  </div>
                  {index < 2 ? (
                    <span className="hidden font-mono text-[0.66rem] text-mist-500 sm:block">↓ demote</span>
                  ) : agingPreview ? (
                    <span className="hidden font-mono text-[0.66rem] font-semibold text-teal-neon sm:block">↑ age → Q1/Q0</span>
                  ) : null}
                </div>
              )
            })}

            <div className="flex flex-wrap items-center gap-2 rounded-xl border border-teal-neon/30 bg-teal-neon/[0.05] px-3 py-2">
              <span className="font-mono text-[0.72rem] font-semibold uppercase tracking-wider text-teal-neon">Finished</span>
              {finishedJobs.length ? (
                finishedJobs.map(({ job, info }) => (
                  <span
                    key={job}
                    className={cn(
                      'rounded-md border px-2 py-0.5 font-mono text-[0.76rem] font-semibold',
                      procTone(job).bar,
                      procTone(job).text,
                    )}
                  >
                    {JOBS[job]} · t={info.finishedAt}
                  </span>
                ))
              ) : (
                <span className="font-mono text-[0.72rem] text-mist-500">none yet</span>
              )}
            </div>
          </div>

          <div className="mt-4 overflow-x-auto pb-1" dir="ltr">
            <div className="relative h-11 min-w-[24rem] rounded-lg border border-line bg-ink-950/50">
              {done.map((run, index) => (
                <div
                  key={index}
                  title={`Job ${JOBS[run.job]} in ${LEVELS[run.level].name}: ${run.start}–${run.end}`}
                  className={cn('absolute inset-y-0 flex flex-col items-center justify-center overflow-hidden border-x font-mono text-[0.7rem] font-bold leading-tight', procTone(run.job).bar, procTone(run.job).text)}
                  style={{ left: `${(run.start / end) * 100}%`, width: `${((run.end - run.start) / end) * 100}%` }}
                >
                  <span>{JOBS[run.job]}</span>
                  <span className="text-[0.6rem] font-normal opacity-80">{LEVELS[run.level].name}</span>
                </div>
              ))}
            </div>
            <div className={cn('relative mt-1 min-w-[24rem]', hasStagger ? 'h-8' : 'h-4')}>
              {tickLayout.map(({ time, pos, row }) => (
                <span
                  key={time}
                  className={cn(
                    'absolute font-mono text-[0.66rem] leading-none text-mist-400',
                    row === 1 ? 'top-3.5 text-mist-300' : 'top-0.5',
                    time === 0 ? '' : time === end ? '-translate-x-full' : '-translate-x-1/2',
                  )}
                  style={{ left: `${pos}%` }}
                >
                  {time}
                </span>
              ))}
            </div>
          </div>

          <StepControls step={Math.min(step, runs.length - 1)} total={runs.length} onPrev={() => setStep((s) => Math.max(0, s - 1))} onNext={() => setStep((s) => Math.min(runs.length - 1, s + 1))} onReset={() => setStep(0)} label={isArabic ? 'الشريحة' : 'Run'} />

          <div className="mt-3 rounded-xl border border-line bg-ink-850 p-3.5" aria-live="polite">
            <BilingualProse text={note} className="text-[0.92rem]" />
          </div>
        </div>
      )}
    </VisualFrame>
  )
}
