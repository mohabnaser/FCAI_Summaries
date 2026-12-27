import { useEffect, useState } from 'react'
import { AlertTriangle, CheckCircle2, Cpu, Database, HardDrive, Layers, MemoryStick } from 'lucide-react'
import type { LText } from '../../types'
import { BilingualProse } from '../ui/Text'
import { useLanguage } from '../../context/LanguageContext'
import { cn } from '../../lib/cn'
import { StepControls, VisualFrame } from './VisualFrame'

type TierState = 'empty' | 'fresh' | 'latest' | 'stale'

interface CoherencyStep {
  title: string
  titleAr: string
  detail: LText
  tiers: {
    disk: { value: string; state: TierState }
    ram: { value: string; state: TierState }
    cache0: { value: string; state: TierState }
    reg0: { value: string; state: TierState }
    cache1: { value: string; state: TierState }
  }
}

const steps: CoherencyStep[] = [
  {
    title: 'Initial value on magnetic disk',
    titleAr: 'القيمة الابتدائية على القرص',
    detail: {
      en: 'Integer A = 5 starts as a single copy stored on magnetic disk. No higher storage tier holds a copy yet.',
      ar: 'المتغيّر A = 5 بيبدأ بنسخة واحدة بس على الـ magnetic disk، ومفيش أي مستوى أعلى شايل نسخة لسه.',
    },
    tiers: {
      disk: { value: '5', state: 'fresh' },
      ram: { value: '—', state: 'empty' },
      cache0: { value: '—', state: 'empty' },
      reg0: { value: '—', state: 'empty' },
      cache1: { value: '—', state: 'empty' },
    },
  },
  {
    title: 'Explicit load into main memory',
    titleAr: 'تحميل صريح إلى الـ Main Memory',
    detail: {
      en: 'The OS explicitly copies A = 5 from disk into main memory so programs can access it.',
      ar: 'نظام التشغيل بينسخ A = 5 بشكل صريح (explicit) من القرص إلى الـ main memory عشان البرامج تقدر تستخدمه.',
    },
    tiers: {
      disk: { value: '5', state: 'fresh' },
      ram: { value: '5', state: 'fresh' },
      cache0: { value: '—', state: 'empty' },
      reg0: { value: '—', state: 'empty' },
      cache1: { value: '—', state: 'empty' },
    },
  },
  {
    title: 'Implicit cache & register fetch (CPU 0 & CPU 1)',
    titleAr: 'جلب تلقائي إلى الـ Cache والـ Register',
    detail: {
      en: 'Hardware implicitly caches A = 5 into both CPU 0 and CPU 1 caches, and loads it into CPU 0’s register. All copies agree.',
      ar: 'الـ hardware بينسخ A = 5 تلقائيًا (implicit) إلى الـ cache في CPU 0 وCPU 1 والـ register في CPU 0. كل النسخ متطابقة دلوقتي.',
    },
    tiers: {
      disk: { value: '5', state: 'fresh' },
      ram: { value: '5', state: 'fresh' },
      cache0: { value: '5', state: 'fresh' },
      reg0: { value: '5', state: 'fresh' },
      cache1: { value: '5', state: 'fresh' },
    },
  },
  {
    title: 'CPU 0 executes A++ → Register = 6 (Stale copies!)',
    titleAr: 'تنفيذ A++ على CPU 0 — باقي النسخ تصبح قديمة!',
    detail: {
      en: 'CPU 0 increments A to 6 inside its register. Immediately, every other copy — CPU 0 cache, CPU 1 cache, main memory, and disk — still holds the stale value 5.',
      ar: 'CPU 0 يزوّد A إلى 6 داخل الـ register. في نفس اللحظة، كل النسخ التانية — كاش CPU 0 وكاش CPU 1 والـ RAM والقرص — بتفضل شايلة القيمة القديمة 5 (stale).',
    },
    tiers: {
      disk: { value: '5', state: 'stale' },
      ram: { value: '5', state: 'stale' },
      cache0: { value: '5', state: 'stale' },
      reg0: { value: '6', state: 'latest' },
      cache1: { value: '5', state: 'stale' },
    },
  },
  {
    title: 'Hardware cache coherency synchronizes CPUs',
    titleAr: 'الـ Hardware Cache Coherency يوحّد القيمة بين المعالجات',
    detail: {
      en: 'CPU 0 writes 6 back to its cache, and hardware cache coherency updates or invalidates CPU 1’s cache so every processor sees the latest value 6. Coherency covers the CPU caches only: RAM and disk may keep the old value until it is written back later.',
      ar: 'CPU 0 يكتب 6 للـ cache بتاعه، وبتشتغل آلية hardware cache coherency عشان تحدّث أو تلغي نسخة CPU 1 بحيث كل الـ CPUs تشوف أحدث قيمة 6. الـ coherency للـ CPU caches بس: الـ RAM والـ disk ممكن يفضلوا بالقيمة القديمة لحد ما تتكتب بعدين.',
    },
    tiers: {
      disk: { value: '5', state: 'stale' },
      ram: { value: '5', state: 'stale' },
      cache0: { value: '6', state: 'latest' },
      reg0: { value: '6', state: 'latest' },
      cache1: { value: '6', state: 'latest' },
    },
  },
]

const stateBadge: Record<TierState, { border: string; bg: string; badge: string; label: string }> = {
  empty: {
    border: 'border-line-soft',
    bg: 'bg-ink-900/40 opacity-55',
    badge: 'text-mist-500',
    label: 'not loaded',
  },
  fresh: {
    border: 'border-cyan-neon/40',
    bg: 'bg-cyan-neon/[0.06]',
    badge: 'text-cyan-neon',
    label: 'valid',
  },
  latest: {
    border: 'border-teal-neon/65',
    bg: 'bg-teal-neon/[0.12]',
    badge: 'text-teal-neon',
    label: 'latest',
  },
  stale: {
    border: 'border-rose-neon/65',
    bg: 'bg-rose-neon/[0.1]',
    badge: 'text-rose-neon',
    label: 'STALE',
  },
}

export function CacheCoherencyVisual({ title, hint }: { title: LText; hint?: LText }) {
  const { isArabic } = useLanguage()
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)
  const current = steps[step]!

  useEffect(() => {
    if (!playing) return
    if (step >= steps.length - 1) {
      setPlaying(false)
      return
    }
    const timer = window.setTimeout(() => setStep((s) => s + 1), 1600)
    return () => window.clearTimeout(timer)
  }, [playing, step])

  const cards = [
    { key: 'disk', label: 'Magnetic Disk', icon: HardDrive, data: current.tiers.disk },
    { key: 'ram', label: 'Main Memory', icon: MemoryStick, data: current.tiers.ram },
    { key: 'cache0', label: 'CPU 0 Cache', icon: Layers, data: current.tiers.cache0 },
    { key: 'reg0', label: 'CPU 0 Register', icon: Cpu, data: current.tiers.reg0 },
    { key: 'cache1', label: 'CPU 1 Cache', icon: Database, data: current.tiers.cache1 },
  ] as const

  return (
    <VisualFrame
      title={title}
      hint={
        hint ?? {
          en: 'Step through A = 5 → A++ = 6 to watch stale copies appear and sync.',
          ar: 'تتبّع خطوات A = 5 → A++ = 6 وشوف النسخ القديمة وهي بتظهر وبتتزامن.',
        }
      }
    >
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5" dir="ltr">
        {cards.map((card) => {
          const Icon = card.icon
          const style = stateBadge[card.data.state]
          return (
            <div
              key={card.key}
              className={cn(
                'flex flex-col justify-between rounded-xl border p-3 transition-all duration-300',
                style.border,
                style.bg,
              )}
            >
              <div className="flex items-center justify-between gap-1.5">
                <span className="flex items-center gap-1.5 font-mono text-[0.68rem] font-semibold uppercase tracking-wider text-mist-300">
                  <Icon className="h-3.5 w-3.5 text-cyan-neon" aria-hidden="true" />
                  {card.label}
                </span>
              </div>
              <div className="my-3 flex items-baseline justify-between">
                <span className="font-mono text-2xl font-bold text-mist-50">
                  {card.data.value === '—' ? '—' : `A = ${card.data.value}`}
                </span>
              </div>
              <div className={cn('flex items-center gap-1 font-mono text-[0.68rem] font-semibold uppercase', style.badge)}>
                {card.data.state === 'stale' ? (
                  <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                ) : card.data.state === 'latest' ? (
                  <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                ) : null}
                <span>{style.label}</span>
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-4 rounded-xl border border-cyan-neon/25 bg-cyan-neon/[0.045] p-3.5" aria-live="polite">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="font-mono text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-cyan-neon" dir="ltr">
            {current.title}
          </p>
          {isArabic ? (
            <p className="font-arabic text-[0.82rem] font-semibold text-cyan-200/90" lang="ar" dir="rtl">
              {current.titleAr}
            </p>
          ) : null}
        </div>
        <BilingualProse text={current.detail} className="mt-1.5 text-[0.9rem]" />
      </div>

      <StepControls
        step={step}
        total={steps.length}
        playing={playing}
        onTogglePlay={() => {
          if (!playing && step >= steps.length - 1) setStep(0)
          setPlaying((p) => !p)
        }}
        onPrev={() => {
          setPlaying(false)
          setStep((s) => Math.max(0, s - 1))
        }}
        onNext={() => {
          setPlaying(false)
          setStep((s) => Math.min(steps.length - 1, s + 1))
        }}
        onReset={() => {
          setPlaying(false)
          setStep(0)
        }}
      />
    </VisualFrame>
  )
}
