import { useState } from 'react'
import type { LText } from '../../../types'
import { useLanguage } from '../../../context/LanguageContext'
import { BilingualProse } from '../../ui/Text'
import { cn } from '../../../lib/cn'
import { StepControls, VisualFrame } from '../VisualFrame'

type Tab = 'dispatcher' | 'metrics'
type MetricKey = 'tat' | 'wt' | 'rt'

interface DispatchStep {
  title: LText
  detail: LText
  stage: 0 | 1 | 2 | 3
}

const dispatchSteps: DispatchStep[] = [
  {
    stage: 0,
    title: { en: '1 · Short-term scheduler picks P1 & stops P0', ar: '1 · الـ Short-term scheduler يختار P1 ويوقف P0' },
    detail: {
      en: 'P0 leaves the CPU (blocks, yields, or is preempted). The **short-term scheduler** selects P1 from the ready queue and hands over to the **dispatcher**.',
      ar: 'تترك `P0` المعالج (بطلب I/O أو انتهاء الشريحة أو مقاطعة). يختار **الـ short-term scheduler** العملية `P1` من الـ `ready queue` ويسلّم المهمة إلى **الـ dispatcher**.',
    },
  },
  {
    stage: 1,
    title: { en: '2 · Switch context (save PCB0, restore PCB1)', ar: '2 · تبديل السياق (حفظ PCB0 واستعادة PCB1)' },
    detail: {
      en: 'First job of the dispatcher: save P0’s registers and program counter into `PCB0`, then reload P1’s saved state from `PCB1`. **No user instructions run during this gap.**',
      ar: 'أول مهام الـ dispatcher: حفظ سجلات `P0` والـ `PC` داخل `PCB0`، ثم تحميل الحالة المحفوظة لـ `P1` من `PCB1`. **لا تُنفَّذ أي تعليمات للمستخدم خلال هذا الفاصل.**',
    },
  },
  {
    stage: 2,
    title: { en: '3 · Switch to user mode', ar: '3 · الانتقال إلى User Mode' },
    detail: {
      en: 'Second job of the dispatcher: flip the hardware **mode bit** from kernel mode (`0`) back to **user mode (`1`)** so P1 runs safely without privileged access.',
      ar: 'ثاني مهام الـ dispatcher: تغيير الـ **mode bit** من وضع النواة (`0`) إلى **user mode (`1`)** لضمان تشغيل `P1` بأمان دون صلاحيات مميزة.',
    },
  },
  {
    stage: 3,
    title: { en: '4 · Jump to user PC → P1 resumes execution', ar: '4 · القفز إلى PC المستخدم ← استئناف تنفيذ P1' },
    detail: {
      en: 'Third job of the dispatcher: jump to the proper location in P1’s user program to restart it. The entire gap from stopping P0 to starting P1 is **dispatch latency**.',
      ar: 'ثالث مهام الـ dispatcher: القفز للموضع الصحيح داخل برنامج `P1` لاستئنافه. إجمالي الزمن من إيقاف `P0` حتى بدء `P1` هو **dispatch latency**.',
    },
  },
]

const metricInfo: Record<MetricKey, { title: string; titleAr: string; formula: string; value: string; tone: string; note: LText }> = {
  tat: {
    title: 'Turnaround Time (TAT)',
    titleAr: 'زمن الدورة الكلي (TAT)',
    formula: 'TAT = Finish − Arrival = 16 − 2',
    value: '14 ms',
    tone: 'cyan',
    note: {
      en: '**Turnaround time** spans the entire stay of P1 in the system: from **Arrival (`t = 2`)** all the way to **Finish (`t = 16`)**, combining both ready-queue waiting (`8 ms`) and CPU bursts (`6 ms`).',
      ar: 'يمتد **الـ Turnaround time** طوال بقاء `P1` في النظام: من **الوصول (`t = 2`)** حتى **الانتهاء (`t = 16`)**، جامعًا وقت الانتظار في الـ ready queue (`8 ms`) ووقت التنفيذ (`6 ms`).',
    },
  },
  wt: {
    title: 'Waiting Time (WT)',
    titleAr: 'زمن الانتظار (WT)',
    formula: 'WT = Finish − (Arrival + Burst) = 16 − (2 + 6)',
    value: '8 ms',
    tone: 'amber',
    note: {
      en: 'Notice P1 waits **twice** in the ready queue: `2 → 5` (`3 ms`) before starting, and `8 → 13` (`5 ms`) while preempted. Total **WT = 3 + 5 = 8 ms** = `Finish − (Arrival + Burst)`. Using `FirstStart − Arrival` gives `3 ms`, which misses the second wait!',
      ar: 'لاحظ أن `P1` انتظرت **مرتين** في الـ ready queue: من `2 → 5` (`3 ms`) قبل أول تشغيل، ومن `8 → 13` (`5 ms`) أثناء المقاطعة. المجموع **WT = 3 + 5 = 8 ms** = `Finish − (Arrival + Burst)`. استخدام `FirstStart − Arrival` يعطي `3 ms` فقط ويُغفل الانتظار الثاني!',
    },
  },
  rt: {
    title: 'Response Time (RT)',
    titleAr: 'زمن الاستجابة (RT)',
    formula: 'RT = FirstStart − Arrival = 5 − 2',
    value: '3 ms',
    tone: 'teal',
    note: {
      en: '**Response time** measures only the delay from **Arrival (`t = 2`)** until P1 gets the CPU for the **first time (`t = 5`)** to produce its first response — ignoring later preemptions.',
      ar: 'يقيس **الـ Response time** فقط المدة من **الوصول (`t = 2`)** حتى حصول `P1` على الـ CPU **لأول مرة (`t = 5`)** لإنتاج أول استجابة — متجاهلًا أي مقاطعات لاحقة.',
    },
  },
}

export function DispatchAndCriteriaVisual({ title, hint }: { title: LText; hint?: LText }) {
  const { isArabic } = useLanguage()
  const [tab, setTab] = useState<Tab>('dispatcher')
  const [step, setStep] = useState(0)
  const [metric, setMetric] = useState<MetricKey>('wt')

  const activeDispatch = dispatchSteps[step]!
  const activeMetric = metricInfo[metric]

  // Timeline coordinate helper for 0..18 scale on 560px SVG
  const tx = (t: number) => 28 + (t / 18) * 504

  return (
    <VisualFrame
      title={title}
      hint={
        hint ?? {
          en: 'Step through the dispatcher’s 3-step handover, then switch tabs to see why WT ≠ RT on preemptive timelines.',
          ar: 'تتبّع خطوات تسليم الـ dispatcher الثلاث، ثم بدّل التبويب لترى بصريًا لماذا يختلف WT عن RT عند حدوث مقاطعة.',
        }
      }
    >
      <div className="grid gap-2 sm:grid-cols-2" role="tablist" aria-label="Dispatcher and criteria modes">
        {(
          [
            { id: 'dispatcher' as const, en: 'Dispatcher & Dispatch Latency', ar: 'الـ Dispatcher وزمن Dispatch Latency' },
            { id: 'metrics' as const, en: 'Preemptive Timeline: TAT vs WT vs RT', ar: 'المخطط الزمني: TAT مقابل WT مقابل RT' },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            onClick={() => setTab(item.id)}
            className={cn(
              'rounded-xl border px-3 py-2 text-left text-[0.84rem] transition-all',
              tab === item.id
                ? 'border-cyan-neon bg-cyan-neon/12 text-mist-50'
                : 'border-line bg-ink-850 text-mist-300 hover:border-cyan-neon/50',
            )}
          >
            <span className="block font-semibold">{item.en}</span>
            {isArabic ? (
              <span className="mt-0.5 block text-[0.76rem] text-mist-400" lang="ar" dir="rtl">
                {item.ar}
              </span>
            ) : null}
          </button>
        ))}
      </div>

      {tab === 'dispatcher' ? (
        <div className="mt-4 space-y-3">
          <div dir="ltr" className="overflow-x-auto">
            <svg viewBox="0 0 600 185" className="mx-auto block w-full min-w-[28rem] max-w-[35rem]" role="img" aria-label="Dispatcher handover timeline showing dispatch latency between P0 and P1">
              {/* P0 running */}
              <rect
                x={20}
                y={26}
                width={110}
                height={42}
                rx={8}
                strokeWidth={step === 0 ? 2.4 : 1.4}
                style={{
                  fill: 'color-mix(in srgb, var(--color-violet-neon) 22%, var(--color-ink-900))',
                  stroke: 'var(--color-violet-neon)',
                }}
              />
              <text x={75} y={45} textAnchor="middle" fontSize="13" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-50)' }}>
                P0 running
              </text>
              <text x={75} y={60} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-400)' }}>
                user mode (1)
              </text>

              {/* Dispatch latency bracket */}
              <rect
                x={142}
                y={20}
                width={316}
                height={54}
                rx={10}
                strokeDasharray="5 4"
                strokeWidth={1.6}
                style={{
                  fill: 'color-mix(in srgb, var(--color-rose-neon) 9%, var(--color-ink-950))',
                  stroke: 'var(--color-rose-neon)',
                }}
              />
              <text x={300} y={14} textAnchor="middle" fontSize="11" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-rose-neon)' }}>
                DISPATCH LATENCY (pure overhead · kernel mode 0)
              </text>

              {/* 3 Dispatcher sub-steps */}
              {(
                [
                  { x: 150, w: 102, label: '1. Switch', sub: 'context', activeAt: 1 },
                  { x: 258, w: 94, label: '2. Switch', sub: 'user mode', activeAt: 2 },
                  { x: 358, w: 92, label: '3. Jump', sub: 'to P1 PC', activeAt: 3 },
                ] as const
              ).map((box) => {
                const active = step === box.activeAt
                const done = step > box.activeAt
                return (
                  <g key={box.label}>
                    <rect
                      x={box.x}
                      y={28}
                      width={box.w}
                      height={38}
                      rx={7}
                      strokeWidth={active ? 2.4 : 1.2}
                      style={{
                        fill: active
                          ? 'color-mix(in srgb, var(--color-amber-neon) 24%, var(--color-ink-900))'
                          : done
                            ? 'color-mix(in srgb, var(--color-teal-neon) 14%, var(--color-ink-900))'
                            : 'var(--color-ink-900)',
                        stroke: active
                          ? 'var(--color-amber-neon)'
                          : done
                            ? 'var(--color-teal-neon)'
                            : 'var(--color-line)',
                      }}
                    />
                    <text x={box.x + box.w / 2} y={44} textAnchor="middle" fontSize="11" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: active ? 'var(--color-mist-50)' : 'var(--color-mist-300)' }}>
                      {box.label}
                    </text>
                    <text x={box.x + box.w / 2} y={58} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-400)' }}>
                      {box.sub}
                    </text>
                  </g>
                )
              })}

              {/* P1 running */}
              <rect
                x={470}
                y={26}
                width={110}
                height={42}
                rx={8}
                strokeWidth={step === 3 ? 2.4 : 1.4}
                style={{
                  fill: step === 3
                    ? 'color-mix(in srgb, var(--color-teal-neon) 26%, var(--color-ink-900))'
                    : 'color-mix(in srgb, var(--color-cyan-neon) 12%, var(--color-ink-900))',
                  stroke: step === 3 ? 'var(--color-teal-neon)' : 'var(--color-cyan-neon)',
                }}
              />
              <text x={525} y={45} textAnchor="middle" fontSize="13" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-50)' }}>
                P1 running
              </text>
              <text x={525} y={60} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-400)' }}>
                user mode (1)
              </text>

              {/* Mode-bit trace underneath */}
              <text x={20} y={108} fontSize="11" fontWeight={600} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-400)' }}>
                CPU Mode Bit:
              </text>
              <path d="M 20 124 L 136 124 L 142 152 L 352 152 L 358 124 L 580 124" fill="none" strokeWidth={2.5} style={{ stroke: 'var(--color-cyan-neon)' }} />
              <text x={78} y={118} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-300)' }}>
                User (1)
              </text>
              <text x={248} y={168} textAnchor="middle" fontSize="10" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-rose-neon)' }}>
                Kernel (0) — Dispatcher executes
              </text>
              <text x={490} y={118} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-teal-neon)' }}>
                User (1)
              </text>
            </svg>
          </div>

          <StepControls
            step={step}
            total={dispatchSteps.length}
            onPrev={() => setStep((s) => Math.max(0, s - 1))}
            onNext={() => setStep((s) => Math.min(dispatchSteps.length - 1, s + 1))}
            onReset={() => setStep(0)}
            label={isArabic ? 'الخطوة' : 'Stage'}
          />

          <div className="rounded-xl border border-line bg-ink-850 p-3.5" aria-live="polite">
            <p className="font-display text-[0.98rem] font-semibold text-cyan-neon">{activeDispatch.title.en}</p>
            {isArabic && activeDispatch.title.ar ? (
              <p className="mt-0.5 text-[0.84rem] text-mist-400" lang="ar" dir="rtl">
                {activeDispatch.title.ar}
              </p>
            ) : null}
            <BilingualProse text={activeDispatch.detail} className="mt-2 text-[0.9rem]" />
          </div>
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          <div className="grid gap-2 sm:grid-cols-3" role="radiogroup" aria-label="Select scheduling metric">
            {(['tat', 'wt', 'rt'] as MetricKey[]).map((key) => {
              const info = metricInfo[key]
              const selected = metric === key
              return (
                <button
                  key={key}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setMetric(key)}
                  className={cn(
                    'rounded-xl border px-3 py-2 text-left transition-all',
                    selected
                      ? 'border-cyan-neon bg-cyan-neon/12 text-mist-50'
                      : 'border-line bg-ink-850 text-mist-300 hover:border-cyan-neon/50',
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[0.82rem] font-semibold">{info.title}</span>
                    <span className="font-mono text-[0.8rem] font-bold text-cyan-neon">{info.value}</span>
                  </div>
                  {isArabic ? (
                    <span className="mt-0.5 block text-[0.74rem] text-mist-400" lang="ar" dir="rtl">
                      {info.titleAr}
                    </span>
                  ) : null}
                </button>
              )
            })}
          </div>

          <div dir="ltr" className="overflow-x-auto">
            <svg viewBox="0 0 560 190" className="mx-auto block w-full min-w-[26rem] max-w-[33rem]" role="img" aria-label="Preemptive timeline for process P1 arriving at t=2, running 5 to 8 and 13 to 16">
              {/* Time axis */}
              <line x1={tx(0)} x2={tx(18)} y1={108} y2={108} strokeWidth={1.5} style={{ stroke: 'var(--color-line)' }} />
              {[0, 2, 5, 8, 13, 16].map((t) => (
                <g key={t}>
                  <line x1={tx(t)} x2={tx(t)} y1={103} y2={113} strokeWidth={1.5} style={{ stroke: 'var(--color-mist-500)' }} />
                  <text x={tx(t)} y={128} textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-300)' }}>
                    t={t}
                  </text>
                </g>
              ))}

              {/* Wait 1: 2..5 */}
              <rect
                x={tx(2)}
                y={64}
                width={tx(5) - tx(2)}
                height={36}
                rx={4}
                strokeWidth={metric === 'wt' || metric === 'rt' ? 2.4 : 1.2}
                style={{
                  fill: metric === 'wt' ? 'color-mix(in srgb, var(--color-amber-neon) 28%, var(--color-ink-900))' : metric === 'rt' ? 'color-mix(in srgb, var(--color-teal-neon) 26%, var(--color-ink-900))' : 'var(--color-ink-850)',
                  stroke: metric === 'wt' ? 'var(--color-amber-neon)' : metric === 'rt' ? 'var(--color-teal-neon)' : 'var(--color-line)',
                }}
              />
              <text x={(tx(2) + tx(5)) / 2} y={86} textAnchor="middle" fontSize="10.5" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-100)' }}>
                wait 1 (3)
              </text>

              {/* Run 1: 5..8 */}
              <rect
                x={tx(5)}
                y={64}
                width={tx(8) - tx(5)}
                height={36}
                rx={4}
                strokeWidth={1.5}
                style={{ fill: 'color-mix(in srgb, var(--color-cyan-neon) 24%, var(--color-ink-900))', stroke: 'var(--color-cyan-neon)' }}
              />
              <text x={(tx(5) + tx(8)) / 2} y={86} textAnchor="middle" fontSize="10.5" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-cyan-neon)' }}>
                CPU (3)
              </text>

              {/* Wait 2 (preempted): 8..13 */}
              <rect
                x={tx(8)}
                y={64}
                width={tx(13) - tx(8)}
                height={36}
                rx={4}
                strokeWidth={metric === 'wt' ? 2.4 : 1.2}
                style={{
                  fill: metric === 'wt' ? 'color-mix(in srgb, var(--color-amber-neon) 28%, var(--color-ink-900))' : 'var(--color-ink-850)',
                  stroke: metric === 'wt' ? 'var(--color-amber-neon)' : 'var(--color-line)',
                }}
              />
              <text x={(tx(8) + tx(13)) / 2} y={85} textAnchor="middle" fontSize="9.2" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-100)' }}>
                wait 2 · preempt (5)
              </text>

              {/* Run 2: 13..16 */}
              <rect
                x={tx(13)}
                y={64}
                width={tx(16) - tx(13)}
                height={36}
                rx={4}
                strokeWidth={1.5}
                style={{ fill: 'color-mix(in srgb, var(--color-cyan-neon) 24%, var(--color-ink-900))', stroke: 'var(--color-cyan-neon)' }}
              />
              <text x={(tx(13) + tx(16)) / 2} y={86} textAnchor="middle" fontSize="10.5" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-cyan-neon)' }}>
                CPU (3)
              </text>

              {/* Top event markers */}
              <text x={tx(2)} y={52} textAnchor="middle" fontSize="10" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-200)' }}>
                Arrival (2)
              </text>
              <text x={tx(5)} y={52} textAnchor="middle" fontSize="10" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-teal-neon)' }}>
                FirstStart (5)
              </text>
              <text x={tx(16)} y={52} textAnchor="middle" fontSize="10" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-cyan-neon)' }}>
                Finish (16)
              </text>

              {/* Active metric bracket underneath */}
              {metric === 'tat' ? (
                <g>
                  <path d={`M ${tx(2)} 142 L ${tx(2)} 154 L ${tx(16)} 154 L ${tx(16)} 142`} fill="none" strokeWidth={2.5} style={{ stroke: 'var(--color-cyan-neon)' }} />
                  <text x={(tx(2) + tx(16)) / 2} y={174} textAnchor="middle" fontSize="12" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-cyan-neon)' }}>
                    TAT = Finish − Arrival = 16 − 2 = 14 ms (Burst = 6 ms)
                  </text>
                </g>
              ) : null}

              {metric === 'rt' ? (
                <g>
                  <path d={`M ${tx(2)} 142 L ${tx(2)} 154 L ${tx(5)} 154 L ${tx(5)} 142`} fill="none" strokeWidth={2.5} style={{ stroke: 'var(--color-teal-neon)' }} />
                  <text x={tx(8.5)} y={174} textAnchor="middle" fontSize="12" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-teal-neon)' }}>
                    RT = FirstStart − Arrival = 5 − 2 = 3 ms (stops at first response)
                  </text>
                </g>
              ) : null}

              {metric === 'wt' ? (
                <g>
                  <path d={`M ${tx(2)} 142 L ${tx(2)} 154 L ${tx(5)} 154 L ${tx(5)} 142`} fill="none" strokeWidth={2.5} style={{ stroke: 'var(--color-amber-neon)' }} />
                  <path d={`M ${tx(8)} 142 L ${tx(8)} 154 L ${tx(13)} 154 L ${tx(13)} 142`} fill="none" strokeWidth={2.5} style={{ stroke: 'var(--color-amber-neon)' }} />
                  <text x={tx(9)} y={174} textAnchor="middle" fontSize="12" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-amber-neon)' }}>
                    WT = wait 1 (3) + wait 2 (5) = 8 ms = 16 − (2 + 6)
                  </text>
                </g>
              ) : null}
            </svg>
          </div>

          <div className="rounded-xl border border-cyan-neon/30 bg-cyan-neon/[0.05] px-3.5 py-2.5 font-mono text-[0.84rem] text-mist-100" dir="ltr">
            {activeMetric.formula} = <strong className="text-cyan-neon">{activeMetric.value}</strong>
          </div>

          <div className="rounded-xl border border-line bg-ink-850 p-3.5" aria-live="polite">
            <BilingualProse text={activeMetric.note} className="text-[0.9rem]" />
          </div>
        </div>
      )}
    </VisualFrame>
  )
}
