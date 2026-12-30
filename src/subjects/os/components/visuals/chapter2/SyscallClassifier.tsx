import { useMemo, useState } from 'react'
import { Check, RotateCcw, SkipForward, X } from 'lucide-react'
import type { LText } from '../../../types'
import { useLanguage } from '../../../context/LanguageContext'
import { BilingualProse } from '../../ui/Text'
import { cn } from '../../../lib/cn'
import { VisualFrame } from '../VisualFrame'

type Category = 'process' | 'file' | 'device' | 'info' | 'comms' | 'protection'

const categories: Array<{ id: Category; label: string; labelAr: string; tone: string }> = [
  { id: 'process', label: 'Process control', labelAr: 'تحكم في الـ process', tone: 'border-cyan-neon/45 text-cyan-neon' },
  { id: 'file', label: 'File manipulation', labelAr: 'إدارة الملفات', tone: 'border-teal-neon/45 text-teal-neon' },
  { id: 'device', label: 'Device manipulation', labelAr: 'إدارة الأجهزة', tone: 'border-violet-neon/45 text-violet-neon' },
  { id: 'info', label: 'Information maintenance', labelAr: 'معلومات النظام', tone: 'border-amber-neon/45 text-amber-neon' },
  { id: 'comms', label: 'Communication', labelAr: 'تواصل (IPC)', tone: 'border-rose-neon/45 text-rose-neon' },
  { id: 'protection', label: 'Protection', labelAr: 'حماية وصلاحيات', tone: 'border-lime-neon/45 text-lime-neon' },
]

/** Windows and UNIX system-call equivalents aligned by category. */
const table: Array<{ category: Category; windows: string[]; unix: string[] }> = [
  { category: 'process', windows: ['CreateProcess()', 'ExitProcess()', 'WaitForSingleObject()'], unix: ['fork()', 'exit()', 'wait()'] },
  { category: 'file', windows: ['CreateFile()', 'ReadFile()', 'WriteFile()', 'CloseHandle()'], unix: ['open()', 'read()', 'write()', 'close()'] },
  { category: 'device', windows: ['SetConsoleMode()', 'ReadConsole()', 'WriteConsole()'], unix: ['ioctl()', 'read()', 'write()'] },
  { category: 'info', windows: ['GetCurrentProcessID()', 'SetTimer()', 'Sleep()'], unix: ['getpid()', 'alarm()', 'sleep()'] },
  { category: 'comms', windows: ['CreatePipe()', 'CreateFileMapping()', 'MapViewOfFile()'], unix: ['pipe()', 'shmget()', 'mmap()'] },
  { category: 'protection', windows: ['SetFileSecurity()', 'InitializeSecurityDescriptor()', 'SetSecurityDescriptorGroup()'], unix: ['chmod()', 'umask()', 'chown()'] },
]

interface Card {
  name: string
  os: 'Windows' | 'UNIX'
  accepted: Category[]
  partners: string[]
}

function buildDeck(): Card[] {
  const cards = new Map<string, Card>()
  for (const row of table) {
    row.windows.forEach((name, index) => {
      cards.set(`W:${name}`, { name, os: 'Windows', accepted: [row.category], partners: [row.unix[index]!] })
    })
    row.unix.forEach((name, index) => {
      const key = `U:${name}`
      const existing = cards.get(key)
      const counterpart = row.windows[index]!
      // UNIX read()/write() appear in both file and device rows.
      if (existing) {
        existing.accepted.push(row.category)
        if (!existing.partners.includes(counterpart)) existing.partners.push(counterpart)
      } else {
        cards.set(key, { name, os: 'UNIX', accepted: [row.category], partners: [counterpart] })
      }
    })
  }
  const list = [...cards.values()]
  return list
    .map((card, index) => ({ card, key: (index * 7) % list.length }))
    .sort((a, b) => a.key - b.key)
    .map((entry) => entry.card)
}

export function SyscallClassifierVisual({ title, hint }: { title: LText; hint?: LText }) {
  const { isArabic } = useLanguage()
  const deck = useMemo(buildDeck, [])
  const [index, setIndex] = useState(0)
  const [choice, setChoice] = useState<Category | null>(null)
  const [score, setScore] = useState({ right: 0, answered: 0 })
  const card = deck[index % deck.length]!
  const correct = choice ? card.accepted.includes(choice) : null
  const labelEn = (id: Category) => categories.find((entry) => entry.id === id)?.label ?? id
  const labelAr = (id: Category) => categories.find((entry) => entry.id === id)?.labelAr ?? id

  const answer = (id: Category) => {
    if (choice) return
    setChoice(id)
    setScore((value) => ({ right: value.right + (card.accepted.includes(id) ? 1 : 0), answered: value.answered + 1 }))
  }

  const next = () => {
    setChoice(null)
    setIndex((value) => value + 1)
  }

  const partnerText = card.partners.join(' / ')
  const otherOs = card.os === 'UNIX' ? 'Windows' : 'UNIX'

  const feedback: LText | null = choice
    ? {
        en: `${correct ? 'Correct.' : `Not quite — it belongs to ${card.accepted.map(labelEn).join(' / ')}.`} **${card.name}** (${card.os}) ↔ **${partnerText}** (${otherOs}).${
          card.accepted.length > 1 ? ' UNIX uses read() and write() for both files and devices.' : ''
        }`,
        ar: `${correct ? 'صح!' : `مش بالظبط، دي من نوع **${card.accepted.map(labelAr).join(' / ')}**.`} الأمر \`${card.name}\` (${card.os}) المقابل ليه \`${partnerText}\` في ${otherOs}.${
          card.accepted.length > 1 ? ' و UNIX بيستخدم `read()` و `write()` للـ files والـ devices.' : ''
        }`,
      }
    : null

  return (
    <VisualFrame
      title={title}
      hint={
        hint ?? {
          en: 'Match each Windows or UNIX system call to its functional family.',
          ar: 'حدد نوع كل system call في Windows أو UNIX.',
        }
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-2" dir="ltr">
        <span className="badge">
          {isArabic ? `Card ${(index % deck.length) + 1} / ${deck.length}` : `card ${(index % deck.length) + 1} / ${deck.length}`}
        </span>
        <span className="badge badge-teal">
          {score.right}/{score.answered} {isArabic ? 'correct · صحيح' : 'correct'}
        </span>
      </div>

      <div className="mt-4 flex flex-col items-center gap-1 rounded-2xl border border-line bg-ink-950/60 px-4 py-6 text-center" dir="ltr">
        <span className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-mist-500">
          {card.os} system call
        </span>
        <span className="max-w-full break-all font-mono text-[1.05rem] font-bold text-mist-50 sm:break-normal sm:text-[1.65rem]">
          {card.name}
        </span>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3" role="group" aria-label="Categories">
        {categories.map((category) => {
          const isAnswer = choice !== null && card.accepted.includes(category.id)
          const isWrongPick = choice === category.id && !card.accepted.includes(category.id)
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => answer(category.id)}
              disabled={choice !== null}
              className={cn(
                'flex flex-col items-center justify-center gap-0.5 rounded-xl border bg-ink-900/55 px-2 py-2.5 text-[0.8rem] font-semibold transition-colors disabled:cursor-default',
                category.tone,
                isAnswer && 'bg-teal-neon/15 ring-2 ring-teal-neon/50',
                isWrongPick && 'bg-rose-neon/15 ring-2 ring-rose-neon/50',
                choice !== null && !isAnswer && !isWrongPick && 'opacity-50',
              )}
            >
              <span className="inline-flex items-center gap-1.5">
                {isAnswer ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : null}
                {isWrongPick ? <X className="h-3.5 w-3.5" aria-hidden="true" /> : null}
                {category.label}
              </span>
              {isArabic && /[\u0600-\u06FF]/.test(category.labelAr) ? (
                <span className="font-arabic text-[0.72rem] font-normal opacity-80" lang="ar" dir="rtl">
                  {category.labelAr}
                </span>
              ) : null}
            </button>
          )
        })}
      </div>

      <div className="mt-3 min-h-[3.5rem] rounded-xl border border-cyan-neon/20 bg-cyan-neon/[0.035] p-3.5" aria-live="polite">
        {feedback ? (
          <BilingualProse text={feedback} className="text-[0.92rem]" />
        ) : (
          <BilingualProse
            text={{
              en: 'Which of the six system-call families does this call belong to?',
              ar: 'الـ system call دي من أنهي نوع من الستة؟',
            }}
            className="text-[0.88rem] text-mist-300"
          />
        )}
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" className="btn btn-primary btn-sm" onClick={next}>
          <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
          {choice ? (isArabic ? 'Next · التالي' : 'Next call') : isArabic ? 'Skip · تخطي' : 'Skip'}
        </button>
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={() => {
            setIndex(0)
            setChoice(null)
            setScore({ right: 0, answered: 0 })
          }}
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          {isArabic ? 'Restart · إعادة' : 'Restart'}
        </button>
      </div>
    </VisualFrame>
  )
}
