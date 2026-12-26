import { useState } from 'react'
import { RotateCcw } from 'lucide-react'
import type { LText } from '../../../types'
import { useLanguage } from '../../../context/LanguageContext'
import { BilingualProse } from '../../ui/Text'
import { cn } from '../../../lib/cn'
import { VisualFrame } from '../VisualFrame'

type State = 'new' | 'ready' | 'running' | 'waiting' | 'terminated'
type EventId = 'admitted' | 'dispatch' | 'interrupt' | 'io-wait' | 'io-done' | 'exit'

/**
 * Node positions in the 660 × 292 viewBox faithfully matching Slide 3.8:
 * - TOP arc (running → ready) = interrupt
 * - BOTTOM arc (ready → running) = scheduler dispatch
 */
const nodes: Record<State, { x: number; y: number; queue: string; queueAr: string }> = {
  new: { x: 95, y: 48, queue: 'job queue', queueAr: 'طابور المهام' },
  terminated: { x: 565, y: 48, queue: 'resources released', queueAr: 'تحرير الموارد' },
  ready: { x: 205, y: 152, queue: 'ready queue', queueAr: 'طابور الجاهزية' },
  running: { x: 455, y: 152, queue: 'on the CPU', queueAr: 'على الـ CPU' },
  waiting: { x: 330, y: 256, queue: 'device queue', queueAr: 'طابور الجهاز' },
}

const events: Array<{
  id: EventId
  label: string
  labelAr: string
  from: State
  to: State
  path: string
  labelAt: [number, number]
  anchor: 'start' | 'middle' | 'end'
  note: LText
}> = [
  {
    id: 'admitted',
    label: 'admitted',
    labelAr: 'قبول العملية',
    from: 'new',
    to: 'ready',
    path: 'M 126 70 L 172 128',
    labelAt: [134, 108],
    anchor: 'end',
    note: {
      en: 'The long-term scheduler **admits** the new process into the **ready queue**.',
      ar: 'الـ long-term scheduler يقبل العملية الجديدة ويُدخلها إلى الـ **ready queue**.',
    },
  },
  {
    id: 'interrupt',
    label: 'interrupt',
    labelAr: 'مقاطعة / انتهاء الشريحة',
    from: 'running',
    to: 'ready',
    // Slide 3.8: TOP arc curving upward from running → ready
    path: 'M 392 138 Q 330 96 268 138',
    labelAt: [330, 102],
    anchor: 'middle',
    note: {
      en: 'An **interrupt** (such as time-slice expiration) takes the process off the CPU and places it back into **ready** — never waiting.',
      ar: 'عند حدوث **interrupt** (مثل انتهاء الـ time slice) تُسحَب العملية من الـ CPU وتعود إلى حالة **ready** — وليست waiting.',
    },
  },
  {
    id: 'dispatch',
    label: 'scheduler dispatch',
    labelAr: 'تخصيص الـ CPU',
    from: 'ready',
    to: 'running',
    // Slide 3.8: BOTTOM arc curving downward from ready → running
    path: 'M 268 166 Q 330 202 392 166',
    labelAt: [330, 198],
    anchor: 'middle',
    note: {
      en: 'The **short-term scheduler** dispatches the process and allocates the **CPU** to it.',
      ar: 'الـ **short-term scheduler** يختار العملية ويخصّص لها الـ **CPU** فتنتقل إلى **running**.',
    },
  },
  {
    id: 'io-wait',
    label: 'I/O or event wait',
    labelAr: 'انتظار I/O أو حدث',
    from: 'running',
    to: 'waiting',
    path: 'M 452 176 L 382 238',
    labelAt: [436, 224],
    anchor: 'start',
    note: {
      en: 'The process requests I/O or waits for an event, moving to **waiting** (in a device queue) until the event completes.',
      ar: 'العملية طلبت I/O أو تنتظر حدثًا، فتنتقل إلى حالة **waiting** داخل device queue حتى ينتهي الحدث.',
    },
  },
  {
    id: 'io-done',
    label: 'I/O or event completion',
    labelAr: 'اكتمال الـ I/O أو الحدث',
    from: 'waiting',
    to: 'ready',
    path: 'M 278 238 L 208 176',
    labelAt: [224, 224],
    anchor: 'end',
    note: {
      en: 'When the I/O or event completes, the process moves to **ready** (never directly to running) and waits for dispatch.',
      ar: 'عند اكتمال الـ I/O أو الحدث تنتقل العملية إلى **ready** (ولا تعود أبدًا إلى running مباشرة) لتنتظر دورها في الـ dispatch.',
    },
  },
  {
    id: 'exit',
    label: 'exit',
    labelAr: 'إنهاء العملية',
    from: 'running',
    to: 'terminated',
    path: 'M 488 128 L 534 70',
    labelAt: [526, 108],
    anchor: 'start',
    note: {
      en: 'The process finishes execution and calls **`exit()`**: it enters **terminated** and the OS deallocates its resources.',
      ar: 'تنهي العملية آخر تعليمة وتستدعي **`exit()`** فتدخل حالة **terminated** ويحرّر نظام التشغيل مواردها.',
    },
  },
]

const stateNote: Record<State, LText> = {
  new: { en: '**new** — the process is being created.', ar: '**new** — العملية قيد الإنشاء.' },
  ready: { en: '**ready** — waiting to be assigned to a processor.', ar: '**ready** — جاهزة وتنتظر تخصيص الـ CPU.' },
  running: { en: '**running** — instructions are being executed.', ar: '**running** — تعليماتها قيد التنفيذ على الـ CPU.' },
  waiting: { en: '**waiting** — waiting for some event (such as I/O completion) to occur.', ar: '**waiting** — تنتظر وقوع حدث مثل اكتمال I/O.' },
  terminated: { en: '**terminated** — the process has finished execution.', ar: '**terminated** — انتهت العملية من التنفيذ.' },
}

export function ProcessStatesVisual({ title, hint }: { title: LText; hint?: LText }) {
  const { isArabic } = useLanguage()
  const [state, setState] = useState<State>('new')
  const [last, setLast] = useState<EventId | null>(null)
  const [history, setHistory] = useState<State[]>(['new'])
  const lastEvent = events.find((event) => event.id === last)

  const fire = (id: EventId) => {
    const event = events.find((entry) => entry.id === id)
    if (!event || event.from !== state) return
    setState(event.to)
    setLast(id)
    setHistory((value) => [...value, event.to].slice(-8))
  }

  const reset = () => {
    setState('new')
    setLast(null)
    setHistory(['new'])
  }

  const goTo = (target: State) => {
    const event = events.find((entry) => entry.from === state && entry.to === target)
    if (event) fire(event.id)
  }

  const keyActivate = (action: () => void) => (event: React.KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      action()
    }
  }

  return (
    <VisualFrame
      title={title}
      hint={
        hint ?? {
          en: 'Click a glowing arrow, a reachable state, or an event button to step through the 5-state lifecycle.',
          ar: 'اضغط على أي سهم مضيء أو حالة متاحة أو زر حدث لتتبع انتقالات دورة حياة العملية.',
        }
      }
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_17rem] lg:items-start" dir="ltr">
        <svg
          viewBox="0 6 660 286"
          className="mx-auto block w-full max-w-[36rem] select-none"
          role="group"
          aria-label={`Process state diagram. Current state: ${state}.`}
        >
          <defs>
            <marker id="ps-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" style={{ fill: 'var(--color-mist-500)' }} />
            </marker>
            <marker id="ps-arrow-live" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" style={{ fill: 'var(--color-amber-neon)' }} />
            </marker>
            <marker id="ps-arrow-on" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" style={{ fill: 'var(--color-cyan-neon)' }} />
            </marker>
          </defs>
          {events.map((event) => {
            const on = event.id === last
            const possible = event.from === state
            const color = possible ? 'var(--color-amber-neon)' : on ? 'var(--color-cyan-neon)' : 'var(--color-line)'
            return (
              <g
                key={event.id}
                onClick={possible ? () => fire(event.id) : undefined}
                onKeyDown={possible ? keyActivate(() => fire(event.id)) : undefined}
                role={possible ? 'button' : undefined}
                tabIndex={possible ? 0 : undefined}
                aria-label={possible ? `Fire ${event.label}` : undefined}
                style={{ cursor: possible ? 'pointer' : 'default', outline: 'none' }}
              >
                <path d={event.path} fill="none" stroke="transparent" strokeWidth={22} pointerEvents="stroke" />
                <path
                  d={event.path}
                  fill="none"
                  strokeWidth={possible ? 2.6 : on ? 2.6 : 1.6}
                  strokeDasharray={possible ? '7 5' : undefined}
                  markerEnd={`url(#${possible ? 'ps-arrow-live' : on ? 'ps-arrow-on' : 'ps-arrow'})`}
                  style={{ stroke: color }}
                >
                  {possible ? (
                    <animate attributeName="stroke-dashoffset" from="24" to="0" dur="0.9s" repeatCount="indefinite" />
                  ) : null}
                </path>
                <text
                  x={event.labelAt[0]}
                  y={event.labelAt[1]}
                  textAnchor={event.anchor}
                  fontSize="12.5"
                  fontWeight={possible ? 700 : 400}
                  fontFamily="var(--font-mono)"
                  style={{ fill: possible ? 'var(--color-amber-neon)' : on ? 'var(--color-cyan-neon)' : 'var(--color-mist-400)' }}
                >
                  {event.label}
                </text>
              </g>
            )
          })}
          {(Object.keys(nodes) as State[]).map((id) => {
            const node = nodes[id]
            const active = id === state
            const reachable = events.some((event) => event.from === state && event.to === id)
            return (
              <g
                key={id}
                onClick={reachable ? () => goTo(id) : undefined}
                onKeyDown={reachable ? keyActivate(() => goTo(id)) : undefined}
                role={reachable ? 'button' : undefined}
                tabIndex={reachable ? 0 : undefined}
                aria-label={reachable ? `Move to ${id}` : undefined}
                style={{ cursor: reachable ? 'pointer' : 'default', outline: 'none' }}
              >
                <ellipse
                  cx={node.x}
                  cy={node.y}
                  rx={62}
                  ry={24}
                  strokeWidth={active ? 3 : reachable ? 2 : 1.5}
                  strokeDasharray={reachable ? '5 4' : undefined}
                  style={{
                    fill: active ? 'color-mix(in srgb, var(--color-cyan-neon) 24%, var(--color-ink-900))' : 'var(--color-ink-900)',
                    stroke: active ? 'var(--color-cyan-neon)' : reachable ? 'var(--color-amber-neon)' : 'var(--color-line)',
                    transition: 'fill 300ms ease, stroke 300ms ease',
                  }}
                />
                <text
                  x={node.x}
                  y={node.y + 5}
                  textAnchor="middle"
                  fontSize="15.5"
                  fontWeight={active ? 700 : 500}
                  fontFamily="var(--font-display)"
                  style={{ fill: active ? 'var(--color-mist-50)' : 'var(--color-mist-300)' }}
                >
                  {id}
                </text>
              </g>
            )
          })}
        </svg>

        <div className="flex flex-col gap-2.5">
          <div className="rounded-xl border border-line-soft bg-ink-950/50 px-3.5 py-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[0.64rem] uppercase tracking-[0.14em] text-mist-500">Now in</span>
              <span className="text-right font-display text-[0.96rem] font-semibold text-mist-50">
                {state} · <span className="text-cyan-neon">{nodes[state].queue}</span>
              </span>
            </div>
            {isArabic ? (
              <p className="mt-1 text-right font-arabic text-[0.74rem] text-mist-400" lang="ar" dir="rtl">
                الحالة الحالية: {nodes[state].queueAr}
              </p>
            ) : null}
          </div>

          <div className="grid grid-cols-2 gap-1.5 lg:grid-cols-1" role="group" aria-label="Events">
            {events.map((event) => {
              const enabled = event.from === state
              return (
                <button
                  key={event.id}
                  type="button"
                  onClick={() => fire(event.id)}
                  disabled={!enabled}
                  className={cn(
                    'flex items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 text-left font-mono text-[0.74rem] font-semibold transition-all',
                    enabled
                      ? 'border-amber-neon/55 bg-amber-neon/12 text-amber-neon hover:-translate-y-0.5 hover:bg-amber-neon/20'
                      : 'cursor-not-allowed border-line-soft bg-ink-900/40 text-mist-600',
                  )}
                >
                  <span>
                    {enabled ? '▶ ' : ''}
                    {event.label}
                  </span>
                  {isArabic ? (
                    <span className="font-arabic text-[0.68rem] font-normal opacity-80" lang="ar" dir="rtl">
                      {event.labelAr}
                    </span>
                  ) : null}
                </button>
              )
            })}
          </div>

          <button type="button" className="btn btn-ghost btn-sm inline-flex items-center gap-1.5 self-start" onClick={reset}>
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>New process</span>
            {isArabic ? (
              <>
                <span aria-hidden="true" className="opacity-45">·</span>
                <span className="font-arabic font-normal" lang="ar" dir="rtl">
                  عملية جديدة
                </span>
              </>
            ) : null}
          </button>
        </div>
      </div>

      <div className="mt-3 rounded-xl border border-cyan-neon/20 bg-cyan-neon/[0.035] p-3.5" aria-live="polite">
        <BilingualProse text={lastEvent ? lastEvent.note : stateNote[state]} className="text-[0.92rem]" />
        <p className="mt-2 font-mono text-[0.72rem] text-mist-400" dir="ltr">
          {history.join(' → ')}
        </p>
      </div>
    </VisualFrame>
  )
}
