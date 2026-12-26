import { useState } from 'react'
import { ArrowRightLeft, Cpu, Gauge, Layers, RefreshCw } from 'lucide-react'
import type { LText } from '../../../types'
import { useLanguage } from '../../../context/LanguageContext'
import { BilingualProse } from '../../ui/Text'
import { cn } from '../../../lib/cn'
import { StepControls, VisualFrame } from '../VisualFrame'

type TabId = 'queueing' | 'mix' | 'context'

const tabs: Array<{ id: TabId; label: string; labelAr: string; icon: typeof Layers }> = [
  { id: 'queueing', label: 'Queueing Diagram', labelAr: 'مخطط الطوابير', icon: Layers },
  { id: 'mix', label: 'Process Mix Meter', labelAr: 'توازن العمليات', icon: Gauge },
  { id: 'context', label: 'Context Switch (P0 ↔ P1)', labelAr: 'تبديل السياق', icon: ArrowRightLeft },
]

// ── Tab 1: Fig 3.16 Queueing Diagram + Fig 3.19 Medium-Term Swapping ──
type RouteId = 'dispatch' | 'io' | 'slice' | 'fork' | 'interrupt' | 'swap' | 'exit'

const routeDetails: Record<
  RouteId,
  { label: string; labelAr: string; state: string; text: LText }
> = {
  dispatch: {
    label: 'Ready queue → CPU',
    labelAr: 'من Ready إلى الـ CPU',
    state: 'ready → running',
    text: {
      en: 'A process enters the **ready queue** (a linked list of PCBs) and waits until the **short-term scheduler** dispatches it to the **CPU**.',
      ar: 'تدخل العملية إلى الـ ready queue (قائمة متصلة من الـ PCBs) وتنتظر حتى يختارها الـ short-term scheduler للعمل على الـ CPU.',
    },
  },
  io: {
    label: 'I/O request → I/O queue → I/O',
    labelAr: 'طلب I/O ثم العودة',
    state: 'running → waiting → ready',
    text: {
      en: 'The process issues an **I/O request**, waits in an **I/O device queue**, completes the **I/O** operation, and returns to the **ready queue**.',
      ar: 'تطلب العملية I/O فتنتظر في I/O device queue، وبعد انتهاء العملية تعود إلى الـ ready queue (وليس للـ CPU مباشرة).',
    },
  },
  slice: {
    label: 'Time slice expired',
    labelAr: 'انتهاء الشريحة الزمنية',
    state: 'running → ready',
    text: {
      en: 'When its **time slice expires** (timer interrupt), the process is preempted off the CPU and placed straight back in the **ready queue**.',
      ar: 'عند انتهاء الـ time slice (عبر timer interrupt) تُسحَب العملية من الـ CPU وتعود مباشرة إلى الـ ready queue.',
    },
  },
  fork: {
    label: 'Fork a child → child executes',
    labelAr: 'إنشاء عملية ابنة',
    state: 'running → waiting → ready',
    text: {
      en: 'The process **forks a child** and waits for the **child to execute** (e.g., via `wait()`), then re-enters the **ready queue**.',
      ar: 'تقوم العملية بإنشاء child وتنتظر تنفيذه (مثل `wait()`)، ثم تعود إلى الـ ready queue.',
    },
  },
  interrupt: {
    label: 'Wait for an interrupt → interrupt occurs',
    labelAr: 'انتظار مقاطعة (Interrupt)',
    state: 'running → waiting → ready',
    text: {
      en: 'The process is removed from the CPU to **wait for an interrupt**; once the **interrupt occurs**, it returns to the **ready queue**.',
      ar: 'تُخرج العملية من الـ CPU لتنتظر حدوث interrupt؛ وبمجرد حدوثه تعود إلى الـ ready queue.',
    },
  },
  swap: {
    label: 'Medium-term swap out → swap in',
    labelAr: 'تبديل الذاكرة (Swapping)',
    state: 'swapped out → ready',
    text: {
      en: 'The **medium-term scheduler** swaps partially executed processes out of memory to disk to **reduce the degree of multiprogramming**, then swaps them back into the **ready queue** later.',
      ar: 'يقوم الـ medium-term scheduler بإخراج عمليات منفَّذة جزئيًا من الذاكرة إلى القرص (swap out) لتقليل الـ degree of multiprogramming، ثم يعيد إدخالها (swap in) لاحقًا للـ ready queue.',
    },
  },
  exit: {
    label: 'Process terminates (exit)',
    labelAr: 'إنهاء العملية',
    state: 'running → terminated',
    text: {
      en: 'When execution finishes, the process exits the CPU, leaves all scheduling queues, and the OS deallocates its PCB and resources.',
      ar: 'عند اكتمال التنفيذ تغادر العملية الـ CPU وكل طوابير الجدولة ويحرّر نظام التشغيل مواردها والـ PCB الخاص بها.',
    },
  },
}

function QueueingTab() {
  const { isArabic } = useLanguage()
  const [route, setRoute] = useState<RouteId>('io')
  const [showMedium, setShowMedium] = useState(false)

  const toggleMedium = () => {
    setShowMedium((prev) => {
      const next = !prev
      if (next) setRoute('swap')
      else if (route === 'swap') setRoute('io')
      return next
    })
  }

  const active = (id: RouteId) => route === id
  const stroke = (id: RouteId) => (active(id) ? 'var(--color-cyan-neon)' : 'var(--color-line)')
  const strokeW = (id: RouteId) => (active(id) ? 2.6 : 1.5)

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2" dir="ltr">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Queueing paths">
          {(['dispatch', 'io', 'slice', 'fork', 'interrupt', 'exit'] as RouteId[]).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setRoute(id)}
              aria-pressed={active(id)}
              className={cn(
                'rounded-lg border px-2.5 py-1 font-mono text-[0.72rem] font-semibold transition-colors',
                active(id)
                  ? 'border-cyan-neon/60 bg-cyan-neon/12 text-cyan-neon'
                  : 'border-line-soft bg-ink-900/50 text-mist-400 hover:text-mist-100',
              )}
            >
              {routeDetails[id].label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={toggleMedium}
          aria-pressed={showMedium}
          className={cn(
            'btn btn-sm inline-flex items-center gap-1.5',
            showMedium ? 'btn-primary' : 'btn-secondary',
          )}
        >
          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>+ Medium-Term Swapping</span>
          {isArabic ? (
            <>
              <span aria-hidden="true" className="opacity-50">·</span>
              <span className="font-arabic font-normal" lang="ar" dir="rtl">
                إضافة Swapping
              </span>
            </>
          ) : null}
        </button>
      </div>

      {/* Fig 3.16 + Fig 3.19 SVG (explicit LTR) */}
      <div className="overflow-x-auto rounded-xl border border-line-soft bg-ink-950/60 p-2 sm:p-3" dir="ltr">
        <svg
          viewBox={showMedium ? '0 0 680 350' : '0 62 680 288'}
          className="mx-auto block w-full min-w-[26rem] max-w-[36rem] select-none"
          role="img"
          aria-label="Queueing diagram of process scheduling"
        >
          <defs>
            <marker id="q-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 0 L 10 5 L 0 10 z" style={{ fill: 'var(--color-mist-500)' }} />
            </marker>
            <marker id="q-arr-on" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 0 L 10 5 L 0 10 z" style={{ fill: 'var(--color-cyan-neon)' }} />
            </marker>
            <marker id="q-arr-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 0 L 10 5 L 0 10 z" style={{ fill: 'var(--color-amber-neon)' }} />
            </marker>
          </defs>

          {/* Medium-term upper swapping loop (Slide 3.19) */}
          {showMedium ? (
            <g onClick={() => setRoute('swap')} style={{ cursor: 'pointer' }}>
              <path
                d="M 526 95 L 526 34 L 480 34"
                fill="none"
                strokeWidth={active('swap') ? 2.6 : 1.7}
                strokeDasharray={active('swap') ? '6 4' : undefined}
                markerEnd={`url(#${active('swap') ? 'q-arr-amber' : 'q-arr'})`}
                style={{ stroke: active('swap') ? 'var(--color-amber-neon)' : 'var(--color-line)' }}
              />
              <rect
                x={190}
                y={14}
                width={286}
                height={38}
                rx={8}
                strokeWidth={active('swap') ? 2.2 : 1.4}
                style={{
                  fill: active('swap') ? 'color-mix(in srgb, var(--color-amber-neon) 16%, var(--color-ink-900))' : 'var(--color-ink-900)',
                  stroke: active('swap') ? 'var(--color-amber-neon)' : 'var(--color-line)',
                }}
              />
              <text x={333} y={37} textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-100)' }}>
                partially executed swapped-out processes
              </text>
              <path
                d="M 190 34 L 106 34 L 106 112 L 154 112"
                fill="none"
                strokeWidth={active('swap') ? 2.6 : 1.7}
                strokeDasharray={active('swap') ? '6 4' : undefined}
                markerEnd={`url(#${active('swap') ? 'q-arr-amber' : 'q-arr'})`}
                style={{ stroke: active('swap') ? 'var(--color-amber-neon)' : 'var(--color-line)' }}
              />
              <text x={556} y={62} fontSize="10.5" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-amber-neon)' }}>
                swap out
              </text>
              <text x={114} y={62} fontSize="10.5" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-amber-neon)' }}>
                swap in
              </text>
            </g>
          ) : null}

          {/* Entry into Ready Queue */}
          <path
            d="M 24 116 L 154 116"
            fill="none"
            strokeWidth={active('dispatch') ? 2.6 : 1.6}
            markerEnd={`url(#${active('dispatch') ? 'q-arr-on' : 'q-arr'})`}
            style={{ stroke: stroke('dispatch') }}
          />
          <text x={82} y={106} textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-400)' }}>
            new job
          </text>

          {/* Ready Queue box */}
          <rect
            x={158}
            y={94}
            width={156}
            height={44}
            rx={8}
            strokeWidth={active('dispatch') ? 2.4 : 1.6}
            style={{
              fill: 'color-mix(in srgb, var(--color-cyan-neon) 11%, var(--color-ink-900))',
              stroke: 'var(--color-cyan-neon)',
            }}
          />
          <text x={236} y={120} textAnchor="middle" fontSize="13.5" fontWeight={700} fontFamily="var(--font-display)" style={{ fill: 'var(--color-mist-50)' }}>
            ready queue
          </text>

          {/* Ready Queue → CPU */}
          <path
            d="M 314 116 L 490 116"
            fill="none"
            strokeWidth={active('dispatch') ? 2.8 : 1.8}
            strokeDasharray={active('dispatch') ? '6 4' : undefined}
            markerEnd={`url(#${active('dispatch') ? 'q-arr-on' : 'q-arr'})`}
            style={{ stroke: stroke('dispatch') }}
          />
          <text x={402} y={107} textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-300)' }}>
            short-term dispatch
          </text>

          {/* CPU circle */}
          <circle
            cx={526}
            cy={116}
            r={30}
            strokeWidth={2.4}
            style={{
              fill: 'color-mix(in srgb, var(--color-teal-neon) 16%, var(--color-ink-900))',
              stroke: 'var(--color-teal-neon)',
            }}
          />
          <text x={526} y={121} textAnchor="middle" fontSize="14.5" fontWeight={700} fontFamily="var(--font-display)" style={{ fill: 'var(--color-mist-50)' }}>
            CPU
          </text>

          {/* Exit arrow */}
          <path
            d="M 556 116 L 656 116"
            fill="none"
            strokeWidth={strokeW('exit')}
            markerEnd={`url(#${active('exit') ? 'q-arr-on' : 'q-arr'})`}
            style={{ stroke: stroke('exit') }}
          />
          <text x={614} y={106} textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" style={{ fill: active('exit') ? 'var(--color-cyan-neon)' : 'var(--color-mist-400)' }}>
            exit
          </text>

          {/* Feedback Trunk right side (from CPU exit line downward) */}
          <line x1={594} y1={116} x2={594} y2={316} strokeWidth={1.6} style={{ stroke: 'var(--color-line)' }} />
          {/* Feedback Trunk left side (back up into Ready Queue) */}
          <path d="M 74 316 L 74 122 L 154 122" fill="none" strokeWidth={1.6} markerEnd="url(#q-arr)" style={{ stroke: 'var(--color-line)' }} />

          {/* Feedback Row 1: I/O request → I/O queue → (I/O) */}
          <g onClick={() => setRoute('io')} style={{ cursor: 'pointer' }}>
            <path d="M 594 176 L 520 176" fill="none" strokeWidth={strokeW('io')} markerEnd={`url(#${active('io') ? 'q-arr-on' : 'q-arr'})`} style={{ stroke: stroke('io') }} />
            <rect x={410} y={160} width={106} height={32} rx={6} strokeWidth={strokeW('io')} style={{ fill: 'var(--color-ink-900)', stroke: stroke('io') }} />
            <text x={463} y={180} textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-100)' }}>I/O request</text>
            <path d="M 410 176 L 368 176" fill="none" strokeWidth={strokeW('io')} markerEnd={`url(#${active('io') ? 'q-arr-on' : 'q-arr'})`} style={{ stroke: stroke('io') }} />
            <rect x={264} y={160} width={100} height={32} rx={6} strokeWidth={strokeW('io')} style={{ fill: 'var(--color-ink-900)', stroke: stroke('io') }} />
            <text x={314} y={180} textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-100)' }}>I/O queue</text>
            <path d="M 264 176 L 214 176" fill="none" strokeWidth={strokeW('io')} markerEnd={`url(#${active('io') ? 'q-arr-on' : 'q-arr'})`} style={{ stroke: stroke('io') }} />
            <circle cx={190} cy={176} r={20} strokeWidth={strokeW('io')} style={{ fill: 'var(--color-ink-900)', stroke: stroke('io') }} />
            <text x={190} y={180} textAnchor="middle" fontSize="11" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-100)' }}>I/O</text>
            <path d="M 170 176 L 74 176" fill="none" strokeWidth={strokeW('io')} strokeDasharray={active('io') ? '6 4' : undefined} style={{ stroke: stroke('io') }} />
          </g>

          {/* Feedback Row 2: time slice expired */}
          <g onClick={() => setRoute('slice')} style={{ cursor: 'pointer' }}>
            <path d="M 594 224 L 414 224" fill="none" strokeWidth={strokeW('slice')} markerEnd={`url(#${active('slice') ? 'q-arr-on' : 'q-arr'})`} style={{ stroke: stroke('slice') }} />
            <rect x={264} y={208} width={146} height={32} rx={6} strokeWidth={strokeW('slice')} style={{ fill: 'var(--color-ink-900)', stroke: stroke('slice') }} />
            <text x={337} y={228} textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-100)' }}>time slice expired</text>
            <path d="M 264 224 L 74 224" fill="none" strokeWidth={strokeW('slice')} strokeDasharray={active('slice') ? '6 4' : undefined} style={{ stroke: stroke('slice') }} />
          </g>

          {/* Feedback Row 3: fork a child → (child executes) */}
          <g onClick={() => setRoute('fork')} style={{ cursor: 'pointer' }}>
            <path d="M 594 270 L 494 270" fill="none" strokeWidth={strokeW('fork')} markerEnd={`url(#${active('fork') ? 'q-arr-on' : 'q-arr'})`} style={{ stroke: stroke('fork') }} />
            <rect x={378} y={254} width={112} height={32} rx={6} strokeWidth={strokeW('fork')} style={{ fill: 'var(--color-ink-900)', stroke: stroke('fork') }} />
            <text x={434} y={274} textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-100)' }}>fork a child</text>
            <path d="M 378 270 L 312 270" fill="none" strokeWidth={strokeW('fork')} markerEnd={`url(#${active('fork') ? 'q-arr-on' : 'q-arr'})`} style={{ stroke: stroke('fork') }} />
            <ellipse cx={244} cy={270} rx={64} ry={17} strokeWidth={strokeW('fork')} style={{ fill: 'var(--color-ink-900)', stroke: stroke('fork') }} />
            <text x={244} y={274} textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-100)' }}>child executes</text>
            <path d="M 180 270 L 74 270" fill="none" strokeWidth={strokeW('fork')} strokeDasharray={active('fork') ? '6 4' : undefined} style={{ stroke: stroke('fork') }} />
          </g>

          {/* Feedback Row 4: wait for an interrupt → (interrupt occurs) */}
          <g onClick={() => setRoute('interrupt')} style={{ cursor: 'pointer' }}>
            <path d="M 594 316 L 516 316" fill="none" strokeWidth={strokeW('interrupt')} markerEnd={`url(#${active('interrupt') ? 'q-arr-on' : 'q-arr'})`} style={{ stroke: stroke('interrupt') }} />
            <rect x={372} y={300} width={140} height={32} rx={6} strokeWidth={strokeW('interrupt')} style={{ fill: 'var(--color-ink-900)', stroke: stroke('interrupt') }} />
            <text x={442} y={320} textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-100)' }}>wait for interrupt</text>
            <path d="M 372 316 L 316 316" fill="none" strokeWidth={strokeW('interrupt')} markerEnd={`url(#${active('interrupt') ? 'q-arr-on' : 'q-arr'})`} style={{ stroke: stroke('interrupt') }} />
            <ellipse cx={244} cy={316} rx={68} ry={17} strokeWidth={strokeW('interrupt')} style={{ fill: 'var(--color-ink-900)', stroke: stroke('interrupt') }} />
            <text x={244} y={320} textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-100)' }}>interrupt occurs</text>
            <path d="M 176 316 L 74 316" fill="none" strokeWidth={strokeW('interrupt')} strokeDasharray={active('interrupt') ? '6 4' : undefined} style={{ stroke: stroke('interrupt') }} />
          </g>
        </svg>
      </div>

      {/* Linked-list PCB Queue Reference Strip (Slide 3.15) */}
      <div className="grid gap-2 rounded-xl border border-line-soft bg-ink-950/45 p-3 font-mono text-[0.72rem] sm:grid-cols-2" dir="ltr">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="rounded bg-cyan-neon/15 px-1.5 py-0.5 text-cyan-neon">ready queue</span>
          <span className="text-mist-400">head →</span>
          <span className="rounded border border-line bg-ink-900 px-1.5 py-0.5 text-mist-100">PCB7</span>
          <span className="text-mist-500">→</span>
          <span className="rounded border border-line bg-ink-900 px-1.5 py-0.5 text-mist-100">PCB2</span>
          <span className="text-mist-500">→ ⊥</span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="rounded bg-amber-neon/15 px-1.5 py-0.5 text-amber-neon">disk unit 0</span>
          <span className="text-mist-400">head →</span>
          <span className="rounded border border-line bg-ink-900 px-1.5 py-0.5 text-mist-100">PCB3</span>
          <span className="text-mist-500">→</span>
          <span className="rounded border border-line bg-ink-900 px-1.5 py-0.5 text-mist-100">PCB14</span>
          <span className="text-mist-500">→</span>
          <span className="rounded border border-line bg-ink-900 px-1.5 py-0.5 text-mist-100">PCB6</span>
          <span className="text-mist-500">→ ⊥</span>
        </div>
      </div>

      <div className="rounded-xl border border-cyan-neon/20 bg-cyan-neon/[0.04] p-3.5" aria-live="polite">
        <div className="mb-1 flex flex-wrap items-center justify-between gap-2" dir="ltr">
          <span className="badge badge-cyan">{routeDetails[route].state}</span>
          {isArabic ? (
            <span className="font-arabic text-[0.78rem] font-semibold text-mist-200" lang="ar" dir="rtl">
              {routeDetails[route].labelAr}
            </span>
          ) : null}
        </div>
        <BilingualProse text={routeDetails[route].text} className="text-[0.9rem]" />
      </div>
    </div>
  )
}

// ── Tab 2: Process Mix Meter (I/O-bound vs CPU-bound · Slide 3.18) ──
const TOTAL_PROCS = 8

function ProcessMixTab() {
  const { isArabic } = useLanguage()
  const [cpuCount, setCpuCount] = useState(4)
  const ioCount = TOTAL_PROCS - cpuCount

  const verdict: LText =
    cpuCount === 0
      ? {
          en: '**All I/O-bound:** The **ready queue is almost always empty**, so the short-term scheduler has little work to do while processes pile up in I/O device queues — poor CPU utilization.',
          ar: '**كل العمليات I/O-bound:** الـ ready queue يكون شبه فارغ دائمًا، فلا يجد الـ short-term scheduler عملاً كافيًا بينما تتكدس العمليات في طوابير الـ I/O.',
        }
      : cpuCount === TOTAL_PROCS
        ? {
            en: '**All CPU-bound:** The **I/O waiting queues stay almost empty** (devices sit unused) while long CPU-bound jobs monopolize the ready queue — unbalanced system.',
            ar: '**كل العمليات CPU-bound:** طوابير أجهزة الـ I/O تظل شبه فارغة (الأجهزة عاطلة) بينما تتكدس العمليات الطويلة في الـ ready queue — نظام غير متوازن.',
          }
        : {
            en: `**Balanced mix (${ioCount} I/O-bound + ${cpuCount} CPU-bound):** Both the CPU and I/O devices stay productively busy — the ideal target of the **long-term scheduler** (controlling the degree of multiprogramming = ${TOTAL_PROCS}).`,
            ar: `**توازن جيد (${ioCount} I/O-bound و ${cpuCount} CPU-bound):** يظل كل من الـ CPU وأجهزة الـ I/O مشغولَين بكفاءة — وهذا هو هدف الـ long-term scheduler الذي يتحكم في درجة تعدد البرمجة (${TOTAL_PROCS}).`,
          }

  const readyFill = Math.round((cpuCount / TOTAL_PROCS) * 85 + 10)
  const ioFill = Math.round((ioCount / TOTAL_PROCS) * 85 + 10)

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3" dir="ltr">
        <div className="flex flex-wrap gap-1.5">
          {[
            { label: 'All I/O-bound', labelAr: 'كلها I/O', val: 0 },
            { label: 'Balanced mix (4 + 4)', labelAr: 'متوازن', val: 4 },
            { label: 'All CPU-bound', labelAr: 'كلها CPU', val: 8 },
          ].map((preset) => (
            <button
              key={preset.val}
              type="button"
              onClick={() => setCpuCount(preset.val)}
              aria-pressed={cpuCount === preset.val}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[0.76rem] font-semibold transition-colors',
                cpuCount === preset.val
                  ? 'border-cyan-neon/60 bg-cyan-neon/12 text-cyan-neon'
                  : 'border-line-soft bg-ink-900/50 text-mist-400 hover:text-mist-100',
              )}
            >
              <span>{preset.label}</span>
              {isArabic ? (
                <>
                  <span aria-hidden="true" className="opacity-45">·</span>
                  <span className="font-arabic text-[0.72rem] font-normal opacity-85" lang="ar" dir="rtl">
                    {preset.labelAr}
                  </span>
                </>
              ) : null}
            </button>
          ))}
        </div>

        <label className="flex items-center gap-2 font-mono text-[0.76rem] text-mist-300">
          <span>I/O</span>
          <input
            type="range"
            min={0}
            max={TOTAL_PROCS}
            value={cpuCount}
            onChange={(e) => setCpuCount(Number(e.target.value))}
            className="h-1.5 w-32 accent-cyan-neon"
          />
          <span>CPU ({cpuCount}/{TOTAL_PROCS})</span>
        </label>
      </div>

      {/* Live Queue Occupancy Bars */}
      <div className="grid gap-3 md:grid-cols-2" dir="ltr">
        <div className="rounded-xl border border-line bg-ink-950/60 p-3.5">
          <div className="flex items-center justify-between font-mono text-[0.72rem]">
            <span className="text-cyan-neon">Ready Queue (CPU demand)</span>
            <span className="text-mist-200">{cpuCount === 0 ? 'Almost empty' : cpuCount === 8 ? 'Congested' : 'Healthy'}</span>
          </div>
          <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-ink-800">
            <div className="h-full rounded-full bg-cyan-neon transition-all duration-300" style={{ width: `${readyFill}%` }} />
          </div>
          <p className="mt-2 font-mono text-[0.68rem] text-mist-400">
            CPU-bound: few very long CPU bursts
          </p>
          <div className="mt-1.5 flex gap-1">
            <span className="h-2.5 flex-[6] rounded bg-cyan-neon/70" />
            <span className="h-2.5 flex-1 rounded bg-ink-700" />
            <span className="h-2.5 flex-[6] rounded bg-cyan-neon/70" />
          </div>
        </div>

        <div className="rounded-xl border border-line bg-ink-950/60 p-3.5">
          <div className="flex items-center justify-between font-mono text-[0.72rem]">
            <span className="text-amber-neon">I/O Device Queues</span>
            <span className="text-mist-200">{ioCount === 0 ? 'Idle / empty' : ioCount === 8 ? 'Overloaded' : 'Healthy'}</span>
          </div>
          <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-ink-800">
            <div className="h-full rounded-full bg-amber-neon transition-all duration-300" style={{ width: `${ioFill}%` }} />
          </div>
          <p className="mt-2 font-mono text-[0.68rem] text-mist-400">
            I/O-bound: many short CPU bursts
          </p>
          <div className="mt-1.5 flex gap-1">
            {Array.from({ length: 10 }, (_, idx) => (
              <span key={idx} className={cn('h-2.5 flex-1 rounded', idx % 2 === 0 ? 'bg-amber-neon/75' : 'bg-ink-700')} />
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-cyan-neon/20 bg-cyan-neon/[0.04] p-3.5" aria-live="polite">
        <BilingualProse text={verdict} className="text-[0.9rem]" />
      </div>
    </div>
  )
}

// ── Tab 3: Context Switch (P0 ↔ P1 · Slides 3.11 & 3.21) ──
interface SwitchStep {
  active: 'p0' | 'os' | 'p1'
  overhead: boolean
  cpuHolder: string
  pcb0: string
  pcb1: string
  action: string
  text: LText
}

const switchSteps: SwitchStep[] = [
  {
    active: 'p0',
    overhead: false,
    cpuHolder: 'P0 (PC = 0x1040, R0..Rn)',
    pcb0: 'running',
    pcb1: 'saved (PC = 0x2080)',
    action: 'P0 executing',
    text: {
      en: '**Process P0** executes user instructions on the CPU while **P1** stays idle with its state preserved inside `PCB1`.',
      ar: 'العملية **P0** تنفّذ تعليماتها على الـ CPU بينما تبقى **P1** متوقفة وحالتها محفوظة داخل `PCB1`.',
    },
  },
  {
    active: 'os',
    overhead: true,
    cpuHolder: 'OS Kernel (interrupt / syscall)',
    pcb0: 'saving state…',
    pcb1: 'saved (PC = 0x2080)',
    action: 'interrupt or system call → save state into PCB0',
    text: {
      en: 'An **interrupt or system call** transfers control to the OS. The kernel saves P0’s **program counter and CPU registers** into `PCB0`.',
      ar: 'ينقل interrupt أو system call التحكم للـ OS، فيحفظ الـ kernel قيمة الـ program counter وCPU registers الخاصة بـ P0 داخل `PCB0`.',
    },
  },
  {
    active: 'os',
    overhead: true,
    cpuHolder: 'OS Kernel (pure overhead)',
    pcb0: 'saved (PC = 0x1044)',
    pcb1: 'reloading state…',
    action: 'reload state from PCB1',
    text: {
      en: 'The kernel **reloads P1’s saved context** (PC, registers, state) from `PCB1` into the CPU. No useful user work happens during the switch — it is **pure overhead**.',
      ar: 'يعيد الـ kernel تحميل سياق P1 المحفوظ من `PCB1` إلى الـ CPU. لا يتم أي عمل مفيد للمستخدم أثناء التبديل — إنه **pure overhead**.',
    },
  },
  {
    active: 'p1',
    overhead: false,
    cpuHolder: 'P1 (PC = 0x2080, R0..Rn)',
    pcb0: 'saved (PC = 0x1044)',
    pcb1: 'running',
    action: 'P1 executing (P0 idle)',
    text: {
      en: '**Process P1** resumes seamlessly from its exact saved instruction while **P0** waits idle.',
      ar: 'تستأنف العملية **P1** التنفيذ بسلاسة من نفس النقطة التي توقفت عندها بينما تنتظر **P0**.',
    },
  },
  {
    active: 'os',
    overhead: true,
    cpuHolder: 'OS Kernel (interrupt / syscall)',
    pcb0: 'saved (PC = 0x1044)',
    pcb1: 'saving state…',
    action: 'interrupt or system call → save state into PCB1',
    text: {
      en: 'Another **interrupt or system call** triggers a second context switch: the OS saves P1’s updated registers and PC into `PCB1`.',
      ar: 'يحدث interrupt أو system call آخر فيبدأ تبديل سياق جديد: يحفظ الـ OS حالة P1 المحدَّثة داخل `PCB1`.',
    },
  },
  {
    active: 'os',
    overhead: true,
    cpuHolder: 'OS Kernel (pure overhead)',
    pcb0: 'reloading state…',
    pcb1: 'saved (PC = 0x209C)',
    action: 'reload state from PCB0',
    text: {
      en: 'The OS reloads P0’s context from `PCB0`. The more complex the OS and PCB, the longer the context switch — and switch speed depends heavily on **hardware support**.',
      ar: 'يعيد الـ OS تحميل سياق P0 من `PCB0`. وكلما زاد تعقيد الـ OS والـ PCB طال زمن التبديل، وتعتمد سرعته بشدة على **دعم الـ hardware**.',
    },
  },
  {
    active: 'p0',
    overhead: false,
    cpuHolder: 'P0 (PC = 0x1044, R0..Rn)',
    pcb0: 'running',
    pcb1: 'saved (PC = 0x209C)',
    action: 'P0 resumes executing (P1 idle)',
    text: {
      en: '**Process P0** resumes right where it left off (`0x1044`). Only PCB context (PC, registers, process state) is saved — hardware caches like the TLB do not need to be saved into the PCB.',
      ar: 'تستأنف **P0** من نفس العنوان (`0x1044`). يُحفَظ سياق الـ PCB فقط (PC والـ registers وحالة العملية)، ولا يلزم حفظ الـ TLB داخل الـ PCB.',
    },
  },
]

function ContextSwitchTab() {
  const { isArabic } = useLanguage()
  const [step, setStep] = useState(0)
  const current = switchSteps[step]!

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2" dir="ltr">
        <span className="font-mono text-[0.74rem] text-mist-300">{current.action}</span>
        <span className={cn('badge', current.overhead ? 'badge-rose' : 'badge-teal')}>
          <Cpu className="h-3 w-3" aria-hidden="true" />
          <span>{current.overhead ? 'Pure overhead (no useful work)' : 'Useful user work'}</span>
          {isArabic ? (
            <>
              <span aria-hidden="true" className="opacity-45">·</span>
              <span className="font-arabic font-normal" lang="ar" dir="rtl">
                {current.overhead ? 'وقت مهدر للتبديل' : 'تنفيذ مفيد'}
              </span>
            </>
          ) : null}
        </span>
      </div>

      {/* 3-column Slide 3.11 swimlanes */}
      <div className="grid gap-2.5 sm:grid-cols-3" dir="ltr">
        <div className="viz-node p-3 text-center" data-active={current.active === 'p0'} data-dim={current.active !== 'p0'}>
          <p className="font-display text-[0.95rem] font-semibold text-mist-50">process P0</p>
          <p className="mt-1 font-mono text-[0.7rem] text-cyan-neon">
            {current.active === 'p0' ? '● executing' : '○ idle'}
          </p>
          <p className="mt-2 rounded bg-ink-950/70 px-2 py-1 font-mono text-[0.68rem] text-mist-300">
            PCB0: {current.pcb0}
          </p>
        </div>

        <div className="viz-node p-3 text-center" data-active={current.active === 'os'} data-dim={current.active !== 'os'}>
          <p className="font-display text-[0.95rem] font-semibold text-mist-50">operating system</p>
          <p className="mt-1 font-mono text-[0.7rem] text-amber-neon">
            {current.active === 'os' ? '● switching PCBs' : '○ standby'}
          </p>
          <p className="mt-2 rounded bg-ink-950/70 px-2 py-1 font-mono text-[0.68rem] text-mist-200">
            CPU: {current.cpuHolder}
          </p>
        </div>

        <div className="viz-node p-3 text-center" data-active={current.active === 'p1'} data-dim={current.active !== 'p1'}>
          <p className="font-display text-[0.95rem] font-semibold text-mist-50">process P1</p>
          <p className="mt-1 font-mono text-[0.7rem] text-teal-neon">
            {current.active === 'p1' ? '● executing' : '○ idle'}
          </p>
          <p className="mt-2 rounded bg-ink-950/70 px-2 py-1 font-mono text-[0.68rem] text-mist-300">
            PCB1: {current.pcb1}
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-cyan-neon/20 bg-cyan-neon/[0.04] p-3.5" aria-live="polite">
        <BilingualProse text={current.text} className="text-[0.9rem]" />
      </div>

      <StepControls
        step={step}
        total={switchSteps.length}
        onPrev={() => setStep((v) => Math.max(0, v - 1))}
        onNext={() => setStep((v) => Math.min(switchSteps.length - 1, v + 1))}
        onReset={() => setStep(0)}
      />
    </div>
  )
}

export function QueueingContextSimVisual({ title, hint }: { title: LText; hint?: LText }) {
  const { isArabic } = useLanguage()
  const [tab, setTab] = useState<TabId>('queueing')

  return (
    <VisualFrame
      title={title}
      hint={
        hint ?? {
          en: 'Trace scheduling queues, tune the I/O vs CPU process mix, and step through a P0 ↔ P1 context switch.',
          ar: 'تتبّع طوابير الجدولة، وجرّب توازن عمليات I/O و CPU، وخطوات تبديل السياق بين P0 و P1.',
        }
      }
    >
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Scheduling simulator view" dir="ltr">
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
                'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[0.8rem] font-semibold transition-colors',
                active
                  ? 'border-cyan-neon/50 bg-cyan-neon/10 text-cyan-neon'
                  : 'border-line-soft bg-ink-900/50 text-mist-400 hover:text-mist-100',
              )}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{entry.label}</span>
              {isArabic ? (
                <>
                  <span aria-hidden="true" className="opacity-45">·</span>
                  <span className="font-arabic text-[0.74rem] font-normal opacity-85" lang="ar" dir="rtl">
                    {entry.labelAr}
                  </span>
                </>
              ) : null}
            </button>
          )
        })}
      </div>

      <div className="mt-4">
        {tab === 'queueing' ? <QueueingTab /> : null}
        {tab === 'mix' ? <ProcessMixTab /> : null}
        {tab === 'context' ? <ContextSwitchTab /> : null}
      </div>
    </VisualFrame>
  )
}
