import { useMemo, useState } from 'react'
import type { LText } from '../../../types'
import { useLanguage } from '../../../context/LanguageContext'
import { BilingualProse } from '../../ui/Text'
import { cn } from '../../../lib/cn'
import { StepControls, VisualFrame } from '../VisualFrame'

interface TickState {
  tick: number
  running: string
  runningPri: number
  lowPri: number
  lowStatus: 'waiting' | 'running' | 'done'
  incoming: string | null
  note: LText
}

function buildSimulation(agingOn: boolean): TickState[] {
  const highStream = [
    { id: 'H1', pri: 2 },
    { id: 'H2', pri: 3 },
    { id: 'H3', pri: 2 },
    { id: 'H4', pri: 3 },
    { id: 'H5', pri: 2 },
    { id: 'H6', pri: 3 },
    { id: 'H7', pri: 2 },
  ]
  const steps: TickState[] = []
  let lowPri = 8
  let lowDone = false

  for (let tick = 0; tick < highStream.length; tick++) {
    const arrival = highStream[tick]!
    if (!lowDone && agingOn && tick > 0) {
      lowPri = Math.max(1, lowPri - 2)
    }

    if (!lowDone && lowPri < arrival.pri) {
      lowDone = true
      steps.push({
        tick,
        running: 'P_low',
        runningPri: lowPri,
        lowPri,
        lowStatus: 'running',
        incoming: `${arrival.id} (pri ${arrival.pri})`,
        note: {
          en: `**Aging succeeds!** After waiting, \`P_low\`’s priority has risen to **${lowPri}** (smaller integer = higher priority), beating \`${arrival.id}\` (pri ${arrival.pri}). \`P_low\` finally gets the CPU and completes.`,
          ar: '**نجح الـ Aging!** بعد الانتظار ارتفعت أولوية `P_low` إلى **' + lowPri + '** (الرقم الأصغر يعني أولوية أعلى)، فتفوّقت على `' + arrival.id + '` (أولوية ' + arrival.pri + ') وحصلت أخيرًا على الـ CPU.',
        },
      })
    } else {
      steps.push({
        tick,
        running: arrival.id,
        runningPri: arrival.pri,
        lowPri,
        lowStatus: lowDone ? 'done' : 'waiting',
        incoming: `${arrival.id} (pri ${arrival.pri})`,
        note: lowDone
          ? {
              en: `\`P_low\` already completed — \`${arrival.id}\` (pri ${arrival.pri}) runs normally.`,
              ar: 'اكتملت `P_low` بالفعل — وتعمل `' + arrival.id + '` (أولوية ' + arrival.pri + ') بشكل طبيعي.',
            }
          : agingOn
            ? {
                en: `\`${arrival.id}\` (pri ${arrival.pri}) runs, while waiting \`P_low\` **ages** to priority **${lowPri}** (climbing toward the front every tick).`,
                ar: 'تعمل `' + arrival.id + '` (أولوية ' + arrival.pri + ') بينما ترتفع أولوية `P_low` المنتظرة عبر الـ **aging** إلى **' + lowPri + '** مع مرور الوقت.',
              }
            : {
                en: `\`${arrival.id}\` (pri ${arrival.pri}) arrives and runs ahead of \`P_low\` (stuck at pri **8**). Without aging, \`P_low\` faces **indefinite blocking (starvation)**.`,
                ar: 'تصل `' + arrival.id + '` (أولوية ' + arrival.pri + ') وتسبق `P_low` (الثابتة عند أولوية **8**). بدون aging تواجه `P_low` **حرمانًا دائمًا (starvation)**.',
              },
      })
    }
  }
  return steps
}

export function PriorityAgingVisual({ title, hint }: { title: LText; hint?: LText }) {
  const { isArabic } = useLanguage()
  const [agingOn, setAgingOn] = useState(false)
  const [step, setStep] = useState(0)

  const timeline = useMemo(() => buildSimulation(agingOn), [agingOn])
  const current = timeline[Math.min(step, timeline.length - 1)]!

  return (
    <VisualFrame
      title={title}
      hint={
        hint ?? {
          en: 'Toggle Aging OFF vs ON and step through ticks as high-priority jobs keep arriving.',
          ar: 'بدّل بين إيقاف وتشغيل الـ Aging وتابع عبر الزمن بينما تستمر العمليات ذات الأولوية العالية في الوصول.',
        }
      }
    >
      <div className="grid gap-2 sm:grid-cols-2" role="radiogroup" aria-label="Aging mode">
        {(
          [
            { on: false, en: 'Aging OFF — Starvation', ar: 'بدون Aging — حدوث Starvation', sub: 'P_low stays at priority 8 forever' },
            { on: true, en: 'Aging ON — Priority Increases', ar: 'مع Aging — رفع الأولوية تدريجيًا', sub: 'Priority improves by −2 each waiting tick' },
          ] as const
        ).map((opt) => (
          <button
            key={String(opt.on)}
            type="button"
            role="radio"
            aria-checked={agingOn === opt.on}
            onClick={() => {
              setAgingOn(opt.on)
              setStep(0)
            }}
            className={cn(
              'rounded-xl border px-3 py-2 text-left transition-all',
              agingOn === opt.on
                ? opt.on
                  ? 'border-teal-neon bg-teal-neon/12 text-mist-50'
                  : 'border-rose-neon bg-rose-neon/12 text-mist-50'
                : 'border-line bg-ink-850 text-mist-300 hover:border-cyan-neon/50',
            )}
          >
            <span className="block text-[0.84rem] font-semibold">{opt.en}</span>
            {isArabic ? (
              <span className="mt-0.5 block text-[0.76rem] text-mist-400" lang="ar" dir="rtl">
                {opt.ar}
              </span>
            ) : null}
            <span className="mt-0.5 block font-mono text-[0.7rem] text-mist-500">{opt.sub}</span>
          </button>
        ))}
      </div>

      {/* Live status dashboard */}
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-line bg-ink-950/45 p-3">
          <p
            className={cn('text-mist-500', isArabic ? 'text-[0.74rem] font-semibold' : 'font-mono text-[0.66rem] uppercase tracking-[0.12em]')}
            lang={isArabic ? 'ar' : undefined}
            dir={isArabic ? 'rtl' : undefined}
          >
            {isArabic ? 'العملية الجارية الآن' : 'Currently Running'}
          </p>
          <p
            className={cn(
              'mt-1 font-display text-[1.25rem] font-bold',
              current.running === 'P_low' ? 'text-teal-neon' : 'text-cyan-neon',
            )}
          >
            {current.running} <span className="font-mono text-[0.82rem] font-normal text-mist-400">(pri {current.runningPri})</span>
          </p>
        </div>

        <div
          className={cn(
            'rounded-xl border p-3',
            current.lowStatus === 'waiting'
              ? 'border-rose-neon/40 bg-rose-neon/[0.06]'
              : 'border-teal-neon/40 bg-teal-neon/[0.06]',
          )}
        >
          <p
            className={cn('text-mist-500', isArabic ? 'text-[0.74rem] font-semibold' : 'font-mono text-[0.66rem] uppercase tracking-[0.12em]')}
            lang={isArabic ? 'ar' : undefined}
            dir={isArabic ? 'rtl' : undefined}
          >
            {isArabic ? 'أولوية P_low الحالية' : 'P_low Current Priority'}
          </p>
          <div className="mt-1 flex items-baseline justify-between">
            <span
              className={cn(
                'font-display text-[1.25rem] font-bold',
                current.lowStatus === 'waiting' ? 'text-rose-neon' : 'text-teal-neon',
              )}
            >
              {current.lowStatus === 'done' ? 'Finished' : `pri ${current.lowPri}`}
            </span>
            <span className="font-mono text-[0.72rem] text-mist-400">
              {current.lowStatus === 'waiting'
                ? `waiting ${step + 1} ticks`
                : current.lowStatus === 'running'
                  ? 'DISPATCHED!'
                  : 'completed'}
            </span>
          </div>
          {/* Priority bar (1 = top/full, 8 = bottom/low) */}
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-ink-950/70">
            <div
              className={cn(
                'h-full rounded-full transition-all duration-300',
                current.lowStatus === 'waiting' ? 'bg-amber-neon' : 'bg-teal-neon',
              )}
              style={{ width: `${Math.max(12, ((9 - current.lowPri) / 8) * 100)}%` }}
            />
          </div>
        </div>

        <div className="rounded-xl border border-line bg-ink-950/45 p-3">
          <p className="font-mono text-[0.66rem] uppercase tracking-[0.12em] text-mist-500">
            {isArabic ? 'القاعدة · Rule' : 'Priority Convention'}
          </p>
          <p className="mt-1 font-mono text-[0.82rem] font-semibold text-mist-200">
            Smallest integer = Highest priority
          </p>
          <p className="mt-0.5 text-[0.74rem] text-mist-400">
            {agingOn ? 'pri: 8 → 6 → 4 → 2 → 1' : 'pri: 8 → 8 → 8 → 8 (no change)'}
          </p>
        </div>
      </div>

      {/* Mini execution strip */}
      <div className="mt-3 flex gap-1 overflow-x-auto pb-1" dir="ltr">
        {timeline.slice(0, step + 1).map((item) => (
          <div
            key={item.tick}
            className={cn(
              'flex min-w-[4.5rem] flex-1 flex-col items-center rounded-lg border px-2 py-1.5 font-mono text-[0.74rem]',
              item.running === 'P_low'
                ? 'border-teal-neon bg-teal-neon/20 text-teal-neon'
                : 'border-cyan-neon/40 bg-cyan-neon/10 text-cyan-neon',
            )}
          >
            <span className="font-bold">{item.running}</span>
            <span className="text-[0.64rem] text-mist-400">
              t={item.tick} · p{item.runningPri}
            </span>
          </div>
        ))}
      </div>

      <StepControls
        step={step}
        total={timeline.length}
        onPrev={() => setStep((s) => Math.max(0, s - 1))}
        onNext={() => setStep((s) => Math.min(timeline.length - 1, s + 1))}
        onReset={() => setStep(0)}
        label={isArabic ? 'اللحظة' : 'Tick'}
      />

      <div className="mt-3 rounded-xl border border-line bg-ink-850 p-3.5" aria-live="polite">
        <BilingualProse text={current.note} className="text-[0.9rem]" />
      </div>
    </VisualFrame>
  )
}
