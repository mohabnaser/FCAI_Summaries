import type { ProcResult, Schedule, Slice } from '../../../lib/scheduling'
import { fmt } from '../../../lib/scheduling'
import { useLanguage } from '../../../context/LanguageContext'
import { cn } from '../../../lib/cn'

/**
 * One colour per process, in listing order. Class names are spelled out so
 * Tailwind's scanner sees every one of them.
 */
const PROC_TONES = [
  { bar: 'bg-cyan-neon/25 border-cyan-neon/70', text: 'text-cyan-neon', dot: 'bg-cyan-neon' },
  { bar: 'bg-violet-neon/25 border-violet-neon/70', text: 'text-violet-neon', dot: 'bg-violet-neon' },
  { bar: 'bg-teal-neon/25 border-teal-neon/70', text: 'text-teal-neon', dot: 'bg-teal-neon' },
  { bar: 'bg-amber-neon/25 border-amber-neon/70', text: 'text-amber-neon', dot: 'bg-amber-neon' },
  { bar: 'bg-lime-neon/25 border-lime-neon/70', text: 'text-lime-neon', dot: 'bg-lime-neon' },
  { bar: 'bg-rose-neon/25 border-rose-neon/70', text: 'text-rose-neon', dot: 'bg-rose-neon' },
] as const

export function procTone(index: number) {
  return PROC_TONES[((index % PROC_TONES.length) + PROC_TONES.length) % PROC_TONES.length]
}

/**
 * A Gantt bar with the time of every boundary underneath. `upTo` hides slices that
 * start at or after that time (used by step-through views).
 */
export function GanttChart({
  slices,
  order,
  upTo,
  highlight,
  label = 'Gantt chart',
  compact = false,
}: {
  slices: Slice[]
  /** Process IDs in listing order (decides the colour). */
  order: string[]
  upTo?: number
  highlight?: number
  label?: string
  compact?: boolean
}) {
  const end = slices.length ? slices[slices.length - 1].end : 0
  if (!end) return null
  const shown = upTo === undefined ? slices : slices.filter((slice) => slice.start < upTo)
  const uniqueTicks = [...new Set([0, ...shown.map((slice) => slice.end)])].sort((a, b) => a - b)
  const pctNum = (time: number) => (time / end) * 100
  const pct = (time: number) => `${pctNum(time)}%`

  // Scale min-width from slice count & makespan cleanly, staying responsive and print-safe.
  const minWidthRem = Math.max(18, Math.min(Math.max(shown.length * 2.25, end * 0.65), 44))
  // Minimum horizontal % gap between two tick labels on the same row so 1-unit slices never collide.
  const minGapPct = Math.max(3.6, (30 / (minWidthRem * 16)) * 100)
  let lastRow0 = -Infinity
  let lastRow1 = -Infinity
  let hasStagger = false
  const tickLayout = uniqueTicks.map((time, idx) => {
    const pos = pctNum(time)
    const isLast = idx === uniqueTicks.length - 1
    if (pos - lastRow0 >= minGapPct || idx === 0) {
      lastRow0 = pos
      return { time, pos, row: 0 as const }
    }
    if (pos - lastRow1 >= minGapPct || isLast) {
      lastRow1 = pos
      hasStagger = true
      return { time, pos, row: 1 as const }
    }
    hasStagger = true
    return { time, pos, row: (idx % 2) as 0 | 1 }
  })

  return (
    <div
      dir="ltr"
      className="overflow-x-auto pb-1 print:overflow-visible"
      role="img"
      aria-label={`${label}: ${shown.map((slice) => `${slice.kind === 'cs' ? 'CS' : (slice.pid ?? 'idle')} ${slice.start} to ${slice.end}`).join(', ')}`}
    >
      <div className="relative print:!min-w-0 print:!w-full" style={{ minWidth: `${minWidthRem}rem` }}>
        <div className={cn('relative rounded-lg border border-line bg-ink-950/50', compact ? 'h-9' : 'h-12')}>
          {shown.map((slice, index) => {
            const isCs = slice.kind === 'cs'
            const tone = slice.pid ? procTone(order.indexOf(slice.pid)) : null
            const tag = isCs ? 'CS' : (slice.pid ?? 'idle')
            const tip = `${tag}: t = ${slice.start} → ${slice.end} (${slice.end - slice.start} unit${slice.end - slice.start === 1 ? '' : 's'})`
            return (
              <div
                key={`${slice.start}-${index}`}
                title={tip}
                className={cn(
                  'absolute inset-y-0 flex items-center justify-center overflow-hidden border-x font-mono font-bold transition-[opacity,transform] duration-300',
                  compact ? 'text-[0.68rem]' : 'text-[0.76rem]',
                  tone
                    ? cn(tone.bar, tone.text)
                    : isCs
                      ? 'border-rose-neon/60 bg-[repeating-linear-gradient(135deg,rgba(255,112,150,0.22)_0_4px,rgba(255,112,150,0.06)_4px_8px)] text-rose-neon'
                      : 'border-line bg-[repeating-linear-gradient(135deg,transparent_0_6px,rgba(255,255,255,0.06)_6px_8px)] text-mist-500',
                  highlight === index && 'ring-2 ring-inset ring-mist-50/70',
                )}
                style={{ left: pct(slice.start), width: pct(slice.end - slice.start) }}
              >
                <span className="truncate px-0.5">{tag}</span>
              </div>
            )
          })}
        </div>
        <div className={cn('relative mt-1', hasStagger ? 'h-9' : 'h-5')}>
          {tickLayout.map(({ time, pos, row }) => (
            <span
              key={time}
              className={cn(
                'absolute font-mono text-[0.68rem] leading-none text-mist-400',
                row === 1 ? 'top-4 text-mist-300' : 'top-0.5',
                time === 0 ? '' : time === end ? '-translate-x-full' : '-translate-x-1/2',
              )}
              style={{ left: `${pos}%` }}
            >
              {row === 1 ? (
                <span
                  className="pointer-events-none absolute -top-3.5 left-1/2 h-3 w-px -translate-x-1/2 bg-line"
                  aria-hidden="true"
                />
              ) : null}
              {time}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

/** "(0 + 24 + 27) / 3 = 17" */
export function averageExpression(values: number[]): string {
  const total = values.reduce((sum, value) => sum + value, 0)
  return `(${values.join(' + ')}) / ${values.length} = ${fmt(total / (values.length || 1))}`
}

/**
 * The worked table under a Gantt chart: finish, turnaround = finish − arrival and
 * waiting = finish − (arrival + burst) for every process, then averages + CPU metrics.
 * `finishedBy` hides results of processes that have not finished yet.
 */
export function ResultsTable({
  schedule,
  showArrival = true,
  showPriority = false,
  showResponse = false,
  showOccurrences,
  finishedBy,
}: {
  schedule: Schedule
  showArrival?: boolean
  showPriority?: boolean
  showResponse?: boolean
  showOccurrences?: boolean
  finishedBy?: number
}) {
  const { isArabic } = useLanguage()
  const visible = (result: ProcResult) => finishedBy === undefined || result.finish <= finishedBy
  const all = schedule.results.every(visible)
  const order = schedule.results.map((result) => result.id)
  const showOcc = showOccurrences ?? schedule.algorithm === 'rr'

  return (
    <div className="overflow-x-auto rounded-xl border border-line print:overflow-visible" dir="ltr">
      <table className="w-full min-w-[30rem] border-collapse text-left text-[0.86rem] print:min-w-0">
        <thead>
          <tr className="border-b border-line bg-ink-800/80 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-mist-300">
            <th scope="col" className="px-3 py-2.5">
              Process{isArabic ? <span className="block font-sans text-[0.66rem] normal-case text-mist-500">الـ process</span> : null}
            </th>
            {showArrival ? (
              <th scope="col" className="px-3 py-2.5">
                Arrival{isArabic ? <span className="block font-sans text-[0.66rem] normal-case text-mist-500">الوصول</span> : null}
              </th>
            ) : null}
            <th scope="col" className="px-3 py-2.5">
              Burst{isArabic ? <span className="block font-sans text-[0.66rem] normal-case text-mist-500">الـ burst</span> : null}
            </th>
            {showPriority ? (
              <th scope="col" className="px-3 py-2.5">
                Priority{isArabic ? <span className="block font-sans text-[0.66rem] normal-case text-mist-500">الـ priority</span> : null}
              </th>
            ) : null}
            {showOcc ? (
              <th scope="col" className="px-3 py-2.5" title="Number of Gantt occurrences = ceil(Bi / Q)">
                Slices <span className="normal-case text-mist-500">⌈B/q⌉</span>
              </th>
            ) : null}
            <th scope="col" className="px-3 py-2.5">
              Finish{isArabic ? <span className="block font-sans text-[0.66rem] normal-case text-mist-500">خلصت</span> : null}
            </th>
            <th scope="col" className="px-3 py-2.5">
              Turnaround <span className="normal-case text-mist-500">= F − A</span>
            </th>
            <th scope="col" className="px-3 py-2.5">
              Waiting <span className="normal-case text-mist-500">= F − (A + B)</span>
            </th>
            {showResponse ? (
              <th scope="col" className="px-3 py-2.5">
                Response <span className="normal-case text-mist-500">= start − A</span>
              </th>
            ) : null}
          </tr>
        </thead>
        <tbody>
          {schedule.results.map((result) => {
            const tone = procTone(order.indexOf(result.id))
            const shown = visible(result)
            return (
              <tr key={result.id} className="border-b border-line-soft/60 odd:bg-ink-950/30">
                <th scope="row" className="px-3 py-2 font-mono font-bold">
                  <span className={cn('inline-flex items-center gap-1.5', tone.text)}>
                    <span className={cn('h-2 w-2 rounded-full', tone.dot)} aria-hidden="true" />
                    {result.id}
                  </span>
                </th>
                {showArrival ? <td className="px-3 py-2 font-mono text-mist-300">{result.arrival}</td> : null}
                <td className="px-3 py-2 font-mono text-mist-300">{result.burst}</td>
                {showPriority ? <td className="px-3 py-2 font-mono text-mist-300">{result.priority ?? '—'}</td> : null}
                {showOcc ? (
                  <td className="px-3 py-2 font-mono text-violet-neon" title={`ceil(${result.burst} / q) = ${result.occurrences}`}>
                    {result.occurrences}
                  </td>
                ) : null}
                <td className="px-3 py-2 font-mono text-mist-100">{shown ? result.finish : '…'}</td>
                <td className="whitespace-nowrap px-3 py-2 font-mono text-mist-100">
                  {shown ? (
                    <>
                      <span className="text-mist-500">{result.finish} − {result.arrival} = </span>
                      <strong>{result.turnaround}</strong>
                    </>
                  ) : (
                    '…'
                  )}
                </td>
                <td className="whitespace-nowrap px-3 py-2 font-mono text-mist-100">
                  {shown ? (
                    <>
                      <span className="text-mist-500">{result.turnaround} − {result.burst} = </span>
                      <strong>{result.waiting}</strong>
                    </>
                  ) : (
                    '…'
                  )}
                </td>
                {showResponse ? (
                  <td className="whitespace-nowrap px-3 py-2 font-mono text-mist-100">
                    {shown ? (
                      <>
                        <span className="text-mist-500">{result.firstStart} − {result.arrival} = </span>
                        <strong>{result.response}</strong>
                      </>
                    ) : (
                      '…'
                    )}
                  </td>
                ) : null}
              </tr>
            )
          })}
        </tbody>
      </table>
      <div className="space-y-1.5 border-t border-line bg-ink-900/60 px-3 py-2.5 font-mono text-[0.78rem]">
        <div className={cn('grid gap-1.5', showResponse ? 'sm:grid-cols-3' : 'sm:grid-cols-2')}>
          <p className="text-mist-300">
            <span className="text-mist-500">Avg turnaround </span>
            {all ? <strong className="text-mist-50">{averageExpression(schedule.results.map((result) => result.turnaround))}</strong> : '…'}
          </p>
          <p className="text-mist-300">
            <span className="text-mist-500">Avg waiting </span>
            {all ? <strong className="text-cyan-neon">{averageExpression(schedule.results.map((result) => result.waiting))}</strong> : '…'}
          </p>
          {showResponse ? (
            <p className="text-mist-300">
              <span className="text-mist-500">Avg response </span>
              {all ? <strong className="text-teal-neon">{averageExpression(schedule.results.map((result) => result.response))}</strong> : '…'}
            </p>
          ) : null}
        </div>
        {all ? (
          <div className="flex flex-wrap gap-3 border-t border-line-soft/60 pt-1.5 text-[0.72rem] text-mist-400">
            <span>
              CPU util <strong className="text-teal-neon">{fmt(schedule.cpuUtilization, 1)}%</strong>
            </span>
            <span>
              Throughput <strong className="text-mist-200">{fmt(schedule.throughput, 3)} proc/unit</strong>
            </span>
            <span>
              Context switches <strong className="text-amber-neon">{schedule.contextSwitches}</strong>
            </span>
          </div>
        ) : null}
      </div>
    </div>
  )
}
