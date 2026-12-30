import { useState } from 'react'
import { CheckCircle2, Lock, Settings2, Sliders, ShieldCheck, Timer } from 'lucide-react'
import type { LText } from '../../../types'
import { BilingualProse, RichText } from '../../ui/Text'
import { useLanguage } from '../../../context/LanguageContext'
import { cn } from '../../../lib/cn'
import { VisualFrame } from '../VisualFrame'

type DomainId = 'timer' | 'scheduling' | 'access'

interface PolicyOption {
  id: string
  label: string
  labelAr: string
  setting: string
  effect: LText
}

interface DomainSpec {
  id: DomainId
  label: string
  labelAr: string
  icon: typeof Timer
  mechanismTitle: string
  mechanismDetail: LText
  mechanismCode: string
  policies: PolicyOption[]
}

const domains: DomainSpec[] = [
  {
    id: 'timer',
    label: 'CPU Timer',
    labelAr: 'الـ CPU timer',
    icon: Timer,
    mechanismTitle: 'Hardware countdown timer + interrupt circuit',
    mechanismDetail: {
      en: 'Counts down every clock tick and raises a hardware interrupt at 0 to return control to the OS. Built once in hardware/kernel.',
      ar: 'counter في الـ hardware بيقل مع كل clock tick، ولما يوصل صفر بيعمل interrupt ويرجّع التحكم للـ OS. بيتبني مرة ومبيتغيرش.',
    },
    mechanismCode: 'set_timer(quantum); // privileged kernel mechanism',
    policies: [
      {
        id: 'interactive',
        label: '10 ms (Interactive)',
        labelAr: '10 ms (تفاعلي)',
        setting: 'quantum = 10 ms',
        effect: {
          en: 'Snappy response for desktop/time-sharing users — swapped by changing one policy parameter without touching the timer hardware.',
          ar: 'رد سريع للمستخدم. غيّرنا الـ policy برقم واحد، ومحدش لمس الـ timer.',
        },
      },
      {
        id: 'balanced',
        label: '50 ms (Balanced)',
        labelAr: '50 ms (متوازن)',
        setting: 'quantum = 50 ms',
        effect: {
          en: 'Balances user responsiveness against context-switch overhead — same underlying timer mechanism.',
          ar: 'توازن بين سرعة الرد وتكلفة التبديل، وبنفس الـ timer.',
        },
      },
      {
        id: 'batch',
        label: '200 ms (Batch)',
        labelAr: '200 ms (للـ batch الطويلة)',
        setting: 'quantum = 200 ms',
        effect: {
          en: 'Favors long compute throughput on a server — policy changed completely while the timer mechanism stayed 100% identical.',
          ar: 'أحسن للـ jobs الطويلة على الـ server. الـ policy اتغيرت والـ mechanism زي ما هو.',
        },
      },
    ],
  },
  {
    id: 'scheduling',
    label: 'CPU Priority',
    labelAr: 'الـ scheduling priority',
    icon: Sliders,
    mechanismTitle: 'Kernel dispatcher + priority queue structure',
    mechanismDetail: {
      en: 'Maintains ready queues and switches CPU context to whichever process carries the selected priority score.',
      ar: 'الـ kernel عنده ready queues وبيدّي الـ CPU لصاحب الأولوية. mechanism عام ومبيتغيرش.',
    },
    mechanismCode: 'dispatch(next_by_priority()); // fixed kernel mechanism',
    policies: [
      {
        id: 'io-first',
        label: 'Favor I/O-interactive jobs',
        labelAr: 'الـ I/O-bound الأول',
        setting: 'priority = high(interactive)',
        effect: {
          en: 'Prioritizes I/O-heavy interactive tasks so keyboards and screens feel instant.',
          ar: 'الأولوية للـ jobs التفاعلية عشان المستخدم ياخد رد على طول.',
        },
      },
      {
        id: 'fair',
        label: 'Equal share for all users',
        labelAr: 'الكل زي بعض',
        setting: 'priority = equal(all_users)',
        effect: {
          en: 'Treats every user equally on a university multiuser server — zero changes to the dispatcher mechanism.',
          ar: 'كل الـ users متساويين على server مشترك، من غير أي تعديل في الـ dispatcher.',
        },
      },
      {
        id: 'deadline',
        label: 'Favor real-time tasks',
        labelAr: 'الـ real-time الأول',
        setting: 'priority = strict(realtime)',
        effect: {
          en: 'Guarantees critical audio/control jobs run first — purely a policy change over the same queue mechanism.',
          ar: 'الـ jobs اللي وقتها مهم بتشتغل الأول. غيّرنا الـ policy بس فوق نفس الـ mechanism.',
        },
      },
    ],
  },
  {
    id: 'access',
    label: 'Access Control',
    labelAr: 'الـ access control',
    icon: ShieldCheck,
    mechanismTitle: 'Kernel permission-check gate (UID / GID / ACL)',
    mechanismDetail: {
      en: 'Checks the calling user ID against resource permission bits on every open/read/write system call.',
      ar: 'الـ kernel بيراجع صلاحيات الـ user وصاحب الـ file مع كل open أو read أو write.',
    },
    mechanismCode: 'if (!check_perm(uid, file_acl)) return -EACCES;',
    policies: [
      {
        id: 'private',
        label: 'Owner-only (Private)',
        labelAr: 'صاحبه بس (private)',
        setting: 'chmod 600 (rw-------)',
        effect: {
          en: 'Only the file owner can read or write — ideal for exams or personal credentials.',
          ar: 'صاحب الـ file بس يقرا ويكتب. مناسبة للـ files السرية، والـ mechanism زي ما هو.',
        },
      },
      {
        id: 'team',
        label: 'Team read-only',
        labelAr: 'الـ group تقرا',
        setting: 'chmod 640 (rw-r-----)',
        effect: {
          en: 'Group members can read while only the owner edits — same kernel check gate enforces it.',
          ar: 'الـ group بتقرا وصاحب الـ file بس يعدّل، ونفس الـ mechanism بينفّذ الـ policy الجديدة.',
        },
      },
      {
        id: 'public',
        label: 'Public read',
        labelAr: 'الكل يقرا',
        setting: 'chmod 644 (rw-r--r--)',
        effect: {
          en: 'Every user on the system can read the file — maximum flexibility with zero kernel recompilation.',
          ar: 'كل الـ users يقدروا يقروا الـ file، من غير ما نكتب الـ kernel من جديد.',
        },
      },
    ],
  },
]

export function PolicyMechanismLabVisual({ title, hint }: { title: LText; hint?: LText }) {
  const { isArabic } = useLanguage()
  const [domainId, setDomainId] = useState<DomainId>('timer')
  const [policyIdx, setPolicyIdx] = useState(0)

  const domain = domains.find((d) => d.id === domainId) ?? domains[0]!
  const policy = domain.policies[policyIdx] ?? domain.policies[0]!

  return (
    <VisualFrame
      title={title}
      hint={
        hint ?? {
          en: 'Swap policies on top and watch the underlying kernel mechanism stay untouched.',
          ar: 'بدّل بين الـ policies فوق وشوف إزاي الـ mechanism تحت بيفضل ثابت من غير أي تعديل.',
        }
      }
    >
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="OS subsystem" dir="ltr">
        {domains.map((entry) => {
          const Icon = entry.icon
          const active = entry.id === domainId
          return (
            <button
              key={entry.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setDomainId(entry.id)
                setPolicyIdx(0)
              }}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[0.8rem] font-semibold transition-colors',
                active
                  ? 'border-cyan-neon/50 bg-cyan-neon/10 text-cyan-neon'
                  : 'border-line-soft bg-ink-900/50 text-mist-400 hover:text-mist-100',
              )}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{entry.label}</span>
              {isArabic && /[\u0600-\u06FF]/.test(entry.labelAr) ? (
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

      <div className="mt-4 space-y-3" dir="ltr">
        {/* Top Layer: Swappable Policy (WHAT) */}
        <div className="rounded-xl border border-violet-neon/40 bg-violet-neon/[0.06] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex flex-wrap items-center gap-1.5 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-violet-neon">
              <Sliders className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isArabic ? 'Policy (WHAT)' : 'Policy (WHAT) · Easily swapped'}</span>
              {isArabic ? (
                <>
                  <span aria-hidden="true" className="opacity-45">·</span>
                  <span className="font-arabic normal-case tracking-normal" lang="ar" dir="rtl">
                    الـ policy: سهل تتغير
                  </span>
                </>
              ) : null}
            </span>
            <span className="rounded-md border border-violet-neon/45 bg-ink-950/70 px-2.5 py-0.5 font-mono text-[0.72rem] text-violet-100">
              {policy.setting}
            </span>
          </div>

          <div className="mt-3 grid gap-2 sm:grid-cols-3" role="radiogroup" aria-label="Policy choice">
            {domain.policies.map((option, idx) => {
              const active = idx === policyIdx
              return (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setPolicyIdx(idx)}
                  className={cn(
                    'rounded-lg border px-3 py-2 text-left transition-all',
                    active
                      ? 'border-violet-neon bg-violet-neon/15 text-mist-50 ring-1 ring-violet-neon/50'
                      : 'border-line bg-ink-900/60 text-mist-300 hover:border-violet-neon/40 hover:text-mist-100',
                  )}
                >
                  <span className="block text-[0.8rem] font-semibold">{option.label}</span>
                  {isArabic && /[\u0600-\u06FF]/.test(option.labelAr) ? (
                    <span className="mt-0.5 block text-right font-arabic text-[0.74rem] text-mist-400" lang="ar" dir="rtl">
                      <RichText text={option.labelAr} rtl />
                    </span>
                  ) : null}
                </button>
              )
            })}
          </div>

          <div className="mt-3 rounded-lg border border-violet-neon/25 bg-ink-950/55 p-3" aria-live="polite">
            <BilingualProse text={policy.effect} className="text-[0.88rem]" />
          </div>
        </div>

        {/* Clean separation boundary */}
        <div className="flex items-center gap-2 px-1">
          <span className="h-px flex-1 border-t border-dashed border-teal-neon/50" />
          <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-neon/35 bg-teal-neon/10 px-3 py-0.5 font-mono text-[0.66rem] font-semibold uppercase tracking-[0.12em] text-teal-neon">
            <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
            <span>{isArabic ? 'Maximum flexibility' : 'Clean separation → Maximum flexibility'}</span>
            {isArabic ? (
              <>
                <span aria-hidden="true" className="opacity-45">·</span>
                <span className="font-arabic normal-case tracking-normal" lang="ar" dir="rtl">
                  أقصى مرونة لو غيّرنا
                </span>
              </>
            ) : null}
          </span>
          <span className="h-px flex-1 border-t border-dashed border-teal-neon/50" />
        </div>

        {/* Bottom Layer: Fixed Mechanism (HOW) */}
        <div className="rounded-xl border border-teal-neon/35 bg-teal-neon/[0.05] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-teal-neon">
              <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Mechanism (HOW)</span>
              {isArabic ? (
                <>
                  <span aria-hidden="true" className="opacity-45">·</span>
                  <span className="font-arabic normal-case tracking-normal" lang="ar" dir="rtl">
                    الـ mechanism
                  </span>
                </>
              ) : null}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-teal-neon/40 bg-teal-neon/12 px-2 py-0.5 font-mono text-[0.66rem] font-semibold text-teal-100">
              <Lock className="h-3 w-3" aria-hidden="true" />
              <span>UNCHANGED</span>
              {isArabic ? (
                <>
                  <span aria-hidden="true" className="opacity-45">·</span>
                  <span className="font-arabic font-normal" lang="ar" dir="rtl">
                    مبيتغيرش
                  </span>
                </>
              ) : null}
            </span>
          </div>
          <p className="mt-2 font-display text-[0.95rem] font-semibold text-mist-50">
            {domain.mechanismTitle}
          </p>
          <p className="mt-1.5 rounded-md border border-line-soft bg-ink-950/75 px-3 py-1.5 font-mono text-[0.76rem] text-cyan-200">
            {domain.mechanismCode}
          </p>
          <BilingualProse text={domain.mechanismDetail} className="mt-2 text-[0.86rem]" />
        </div>
      </div>
    </VisualFrame>
  )
}
