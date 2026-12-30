import { useState } from 'react'
import type { LText } from '../../../types'
import { useLanguage } from '../../../context/LanguageContext'
import { BilingualProse } from '../../ui/Text'
import { cn } from '../../../lib/cn'
import { VisualFrame } from '../VisualFrame'

type Family = 'user' | 'system'

interface ServiceEntry {
  id: string
  name: string
  family: Family
  text: LText
}

const uiService: ServiceEntry = {
  id: 'user-interface',
  name: 'user interfaces (GUI · batch · command line)',
  family: 'user',
  text: {
    en: 'Almost all operating systems have a user interface — varying between Command-Line Interface (CLI), Batch, and Graphics User Interface (GUI).',
    ar: 'تقريبًا كل OS فيه user interface: CLI أو Batch أو GUI.',
  },
}

const primaryServices: ServiceEntry[] = [
  {
    id: 'program-execution',
    name: 'program execution',
    family: 'user',
    text: {
      en: 'Load a program into memory, run it, and end execution normally or abnormally (indicating error).',
      ar: 'يحمّل البرنامج في الـ memory، ويشغّله، وينهيه عادي (normally) أو بسبب خطأ (abnormally).',
    },
  },
  {
    id: 'io-operations',
    name: 'I/O operations',
    family: 'user',
    text: {
      en: 'A running program may require I/O, which may involve a file or an I/O device.',
      ar: 'البرنامج وهو شغّال ممكن يحتاج I/O، سواء file أو I/O device.',
    },
  },
  {
    id: 'file-systems',
    name: 'file systems',
    family: 'user',
    text: {
      en: 'Read, write, create, delete, search, and list files and directories; manage access permissions.',
      ar: 'قراءة وكتابة وإنشاء ومسح وبحث وعرض للـ files والـ directories، وإدارة الـ permissions.',
    },
  },
  {
    id: 'communication',
    name: 'communication',
    family: 'user',
    text: {
      en: 'Processes exchange information on the same computer or over a network — via shared memory or message passing (packets moved by the OS).',
      ar: 'الـ processes بتتبادل معلومات على نفس الجهاز أو على network، بالـ shared memory أو الـ message passing (packets الـ OS بينقلها).',
    },
  },
  {
    id: 'resource-allocation',
    name: 'resource allocation',
    family: 'system',
    text: {
      en: 'Allocate CPU cycles, main memory, file storage (special allocation code) and I/O devices (general request/release code) among concurrent users and jobs.',
      ar: 'توزيع الـ CPU cycles والـ main memory والـ file storage والـ I/O devices على الـ users والـ jobs.',
    },
  },
  {
    id: 'accounting',
    name: 'accounting',
    family: 'system',
    text: {
      en: 'Keep track of which users use how much and what kinds of computer resources.',
      ar: 'بيسجّل أنهي user استخدم قد إيه ومن أنهي نوع موارد.',
    },
  },
]

const bottomServices: ServiceEntry[] = [
  {
    id: 'error-detection',
    name: 'error detection',
    family: 'user',
    text: {
      en: 'Constant awareness of errors in CPU/memory hardware, I/O devices, or user programs; takes appropriate action and offers debugging facilities.',
      ar: 'دايمًا بيراقب أخطاء الـ CPU والـ memory والـ I/O devices وبرامج المستخدم ويتصرف، ومعاه debugging tools.',
    },
  },
  {
    id: 'protection-security',
    name: 'protection and security',
    family: 'system',
    text: {
      en: 'Protection controls all access to system resources; security from outsiders requires user authentication and defends external I/O devices from invalid access.',
      ar: 'الـ protection: كل وصول للموارد تحت السيطرة. والـ security: user authentication وحماية الـ I/O devices من أي وصول مش مسموح.',
    },
  },
]

const allServices: ServiceEntry[] = [uiService, ...primaryServices, ...bottomServices]

const familyStyle: Record<Family, { chip: string; label: string; labelAr: string; text: LText }> = {
  user: {
    chip: 'border-teal-neon/50 bg-teal-neon/[0.1] text-teal-neon',
    label: 'Helpful to the user (6)',
    labelAr: 'بتساعد المستخدم (6)',
    text: {
      en: '6 user-helpful services: UI, program execution, I/O operations, file systems, communication, and error detection.',
      ar: '6 خدمات بتساعد المستخدم: UI وتنفيذ البرامج و I/O و files و communications و error detection.',
    },
  },
  system: {
    chip: 'border-amber-neon/50 bg-amber-neon/[0.1] text-amber-neon',
    label: 'System efficiency (3)',
    labelAr: 'كفاءة النظام (3)',
    text: {
      en: '3 system-efficiency services via resource sharing: resource allocation, accounting, and protection & security.',
      ar: '3 خدمات لكفاءة النظام عن طريق الـ resource sharing: resource allocation و accounting و protection & security.',
    },
  },
}

export function OsServicesMapVisual({ title, hint }: { title: LText; hint?: LText }) {
  const { isArabic } = useLanguage()
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [showFamilies, setShowFamilies] = useState(false)
  const current = allServices.find((service) => service.id === selectedId)

  const renderCard = (service: ServiceEntry) => {
    const active = service.id === selectedId
    return (
      <button
        key={service.id}
        type="button"
        onClick={() => setSelectedId(active ? null : service.id)}
        aria-pressed={active}
        className={cn(
          'rounded-lg border px-2 py-2 text-[0.78rem] font-medium transition-colors',
          showFamilies
            ? familyStyle[service.family].chip
            : 'border-line-soft bg-ink-950/60 text-mist-200 hover:border-line hover:text-mist-50',
          active && 'ring-2 ring-white/30',
        )}
      >
        {service.name}
      </button>
    )
  }

  return (
    <VisualFrame
      title={title}
      hint={
        hint ?? {
          en: 'Click any of the 9 services (including user interfaces) to inspect it, or colour by family.',
          ar: 'دوس على أي خدمة من الـ 9 عشان تعرف دورها، أو لوّنهم حسب المجموعتين.',
        }
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-2" dir="ltr">
        <button
          type="button"
          onClick={() => setShowFamilies((value) => !value)}
          aria-pressed={showFamilies}
          className={cn('btn btn-sm inline-flex items-center gap-1.5', showFamilies ? 'btn-primary' : 'btn-secondary')}
        >
          <span>{showFamilies ? 'Hide families' : 'Colour by family (6 + 3)'}</span>
          {isArabic ? (
            <>
              <span aria-hidden="true" className="opacity-50">·</span>
              <span className="font-arabic font-normal" lang="ar" dir="rtl">
                {showFamilies ? 'شيل الألوان' : 'لوّن المجموعتين'}
              </span>
            </>
          ) : null}
        </button>
        {showFamilies ? (
          <div className="flex flex-wrap gap-1.5 text-[0.72rem]">
            <span className={cn('inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5', familyStyle.user.chip)}>
              <span>{familyStyle.user.label}</span>
              {isArabic ? (
                <>
                  <span aria-hidden="true" className="opacity-50">·</span>
                  <span className="font-arabic" lang="ar" dir="rtl">
                    {familyStyle.user.labelAr}
                  </span>
                </>
              ) : null}
            </span>
            <span className={cn('inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5', familyStyle.system.chip)}>
              <span>{familyStyle.system.label}</span>
              {isArabic ? (
                <>
                  <span aria-hidden="true" className="opacity-50">·</span>
                  <span className="font-arabic" lang="ar" dir="rtl">
                    {familyStyle.system.labelAr}
                  </span>
                </>
              ) : null}
            </span>
          </div>
        ) : null}
      </div>

      {/* Slide 2.7 faithful hierarchy: Operating System encloses UI, System Calls, and Services */}
      <div className="mt-4 space-y-2 rounded-xl border border-line-soft bg-ink-950/50 p-3 sm:p-4" dir="ltr">
        <div className="rounded-xl border border-violet-neon/35 bg-violet-neon/[0.06] px-3 py-2 text-center">
          <p className="font-mono text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-mist-200">
            user and other system programs
          </p>
        </div>

        {/* Enclosing Operating System container */}
        <div className="rounded-xl border-2 border-cyan-neon/40 bg-cyan-neon/[0.045] p-2.5 sm:p-3">
          <div className="mb-2 flex items-center justify-between px-1">
            <span className="font-mono text-[0.64rem] font-semibold uppercase tracking-[0.18em] text-cyan-neon">
              operating system
            </span>
            <span className="font-mono text-[0.6rem] text-mist-500">9 core services</span>
          </div>

          <div className="space-y-2">
            {/* Clickable User Interfaces service band */}
            <button
              type="button"
              onClick={() => setSelectedId(selectedId === uiService.id ? null : uiService.id)}
              aria-pressed={selectedId === uiService.id}
              className={cn(
                'block w-full rounded-xl border px-3 py-2 text-center transition-all',
                showFamilies
                  ? familyStyle.user.chip
                  : 'border-cyan-neon/35 bg-ink-900/65 hover:border-cyan-neon/60',
                selectedId === uiService.id && 'ring-2 ring-white/30',
              )}
            >
              <p className="font-mono text-[0.64rem] uppercase tracking-[0.16em] text-mist-200">
                user interfaces
              </p>
              <div className="mt-1.5 flex flex-wrap justify-center gap-1.5">
                {['GUI', 'batch', 'command line'].map((ui) => (
                  <span key={ui} className={cn('vb-chip', showFamilies && '!border-teal-neon/50 !text-teal-neon')}>
                    {ui}
                  </span>
                ))}
              </div>
            </button>

            <div className="rounded-lg border border-line bg-ink-800/75 px-3 py-1.5 text-center">
              <p className="font-mono text-[0.64rem] font-semibold uppercase tracking-[0.18em] text-mist-200">
                system calls
              </p>
            </div>

            <div className="rounded-xl border border-line bg-ink-900/65 p-2.5">
              <p className="mb-2 text-center font-mono text-[0.62rem] uppercase tracking-[0.18em] text-mist-400">
                services
              </p>
              <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-6">
                {primaryServices.map(renderCard)}
              </div>
              <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                {bottomServices.map(renderCard)}
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-rose-neon/35 bg-rose-neon/[0.06] px-3 py-2 text-center">
          <p className="font-mono text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-mist-200">
            hardware
          </p>
        </div>
      </div>

      <div className="mt-3 rounded-xl border border-cyan-neon/20 bg-cyan-neon/[0.035] p-3.5" aria-live="polite">
        {current ? (
          <>
            <p className="font-display text-[1rem] font-semibold text-mist-50">
              {current.name}
              <span
                className={cn(
                  'ms-2 inline-block rounded-md border px-1.5 py-0.5 align-middle text-[0.66rem]',
                  isArabic && 'font-arabic',
                  familyStyle[current.family].chip,
                )}
                lang={isArabic ? 'ar' : undefined}
                dir={isArabic ? 'rtl' : undefined}
              >
                {isArabic ? familyStyle[current.family].labelAr : familyStyle[current.family].label}
              </span>
            </p>
            <BilingualProse text={current.text} className="mt-1 text-[0.92rem]" />
          </>
        ) : showFamilies ? (
          <div className="grid gap-3 sm:grid-cols-2">
            <BilingualProse text={familyStyle.user.text} className="text-[0.88rem]" />
            <BilingualProse text={familyStyle.system.text} className="text-[0.88rem]" />
          </div>
        ) : (
          <BilingualProse
            text={{
              en: 'Read top to bottom: user programs enter the operating system via a user interface, cross the system-call layer into OS services, and the OS drives the underlying hardware.',
              ar: 'اقرا من فوق لتحت: البرامج بتدخل من الـ user interface، وتعدّي على الـ system calls، وتوصل لخدمات الـ OS اللي بتدير الـ hardware.',
            }}
            className="text-[0.92rem]"
          />
        )}
      </div>
    </VisualFrame>
  )
}
