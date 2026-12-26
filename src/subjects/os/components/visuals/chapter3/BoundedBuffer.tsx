import { useState } from 'react'
import { FastForward, Minus, Plus, RotateCcw } from 'lucide-react'
import type { LText } from '../../../types'
import { useLanguage } from '../../../context/LanguageContext'
import { BilingualProse } from '../../ui/Text'
import { cn } from '../../../lib/cn'
import { VisualFrame } from '../VisualFrame'

const BUFFER_SIZE = 10

interface BufferState {
  slots: Array<number | null>
  in: number
  out: number
  produced: number
}

const initial: BufferState = { slots: Array(BUFFER_SIZE).fill(null), in: 0, out: 0, produced: 0 }

export function BoundedBufferVisual({ title, hint }: { title: LText; hint?: LText }) {
  const { isArabic } = useLanguage()
  const [buffer, setBuffer] = useState<BufferState>(initial)
  const [message, setMessage] = useState<LText>({
    en: 'Empty buffer: **`in == out == 0`**. Produce a few items or jump straight to 9.',
    ar: 'الـ buffer فارغ: **`in == out == 0`**. جرّب Produce لبعض العناصر أو املأه مباشرة حتى 9.',
  })
  const count = (buffer.in - buffer.out + BUFFER_SIZE) % BUFFER_SIZE
  const full = (buffer.in + 1) % BUFFER_SIZE === buffer.out
  const empty = buffer.in === buffer.out

  const produce = () => {
    if (full) {
      setMessage({
        en: `**\`(in + 1) % BUFFER_SIZE == out\`** → \`(${buffer.in} + 1) % 10 = ${(buffer.in + 1) % BUFFER_SIZE} == ${buffer.out}\`. The producer spins: one sentinel slot remains empty, yet the buffer is considered full.`,
        ar: `الشرط \`(in + 1) % BUFFER_SIZE == out\` تحقق (\`(${buffer.in} + 1) % 10 = ${(buffer.in + 1) % BUFFER_SIZE} == ${buffer.out}\`). ينتظر الـ producer رغم بقاء خانة واحدة فارغة للتمييز بين الامتلاء والفراغ.`,
      })
      return
    }
    const item = buffer.produced + 1
    const slots = [...buffer.slots]
    slots[buffer.in] = item
    const nextIn = (buffer.in + 1) % BUFFER_SIZE
    setBuffer({ ...buffer, slots, in: nextIn, produced: item })
    setMessage({
      en: `\`buffer[${buffer.in}] = item ${item}\`; \`in = (${buffer.in} + 1) % 10 = ${nextIn}\`.`,
      ar: `خُزِّن العنصر \`item ${item}\` في \`buffer[${buffer.in}]\`، وأصبح \`in = (${buffer.in} + 1) % 10 = ${nextIn}\`.`,
    })
  }

  const fillToNine = () => {
    const slots = [...buffer.slots]
    let curIn = buffer.in
    let produced = buffer.produced
    let added = 0
    while ((curIn + 1) % BUFFER_SIZE !== buffer.out) {
      produced += 1
      slots[curIn] = produced
      curIn = (curIn + 1) % BUFFER_SIZE
      added += 1
    }
    setBuffer({ slots, in: curIn, out: buffer.out, produced })
    setMessage({
      en:
        added > 0
          ? `Filled to **9 items** (the maximum for \`BUFFER_SIZE = 10\`). Notice \`(in + 1) % 10 == out\` (\`${(curIn + 1) % BUFFER_SIZE} == ${buffer.out}\`) while sentinel slot **${curIn}** stays empty!`
          : `Already at **9 items** — \`(in + 1) % 10 == out\`. Click **Produce** to see the producer block.`,
      ar:
        added > 0
          ? `امتلأ حتى **9 عناصر** (الحد الأقصى لـ \`BUFFER_SIZE = 10\`). لاحظ أن \`(in + 1) % 10 == out\` بينما تظل الخانة الفاصلة (sentinel) رقم **${curIn}** فارغة!`
          : 'الـ buffer ممتلئ بالفعل بـ **9 عناصر** (`(in + 1) % 10 == out`). اضغط Produce لمشاهدة حالة الامتلاء.',
    })
  }

  const consume = () => {
    if (empty) {
      setMessage({
        en: `**\`in == out\`** (\`${buffer.in} == ${buffer.out}\`). The consumer waits because the buffer is empty.`,
        ar: `الشرط \`in == out\` (\`${buffer.in} == ${buffer.out}\`) تحقق — ينتظر الـ consumer لأن الـ buffer فارغ.`,
      })
      return
    }
    const item = buffer.slots[buffer.out]
    const slots = [...buffer.slots]
    slots[buffer.out] = null
    const nextOut = (buffer.out + 1) % BUFFER_SIZE
    setBuffer({ ...buffer, slots, out: nextOut })
    setMessage({
      en: `\`next_consumed = buffer[${buffer.out}]\` (item ${item}); \`out = (${buffer.out} + 1) % 10 = ${nextOut}\`.`,
      ar: `استُهلِك العنصر \`item ${item}\` من \`buffer[${buffer.out}]\`، وأصبح \`out = (${buffer.out} + 1) % 10 = ${nextOut}\`.`,
    })
  }

  return (
    <VisualFrame
      title={title}
      hint={
        hint ?? {
          en: 'Produce, fill to 9, and consume to watch the circular pointers wrap and spot the reserved sentinel slot.',
          ar: 'جرّب Produce أو الملء حتى 9 أو Consume لمشاهدة دوران مؤشرَي `in` و`out` والخانة الفارغة المحجوزة.',
        }
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-2" dir="ltr">
        <span className="badge">BUFFER_SIZE = {BUFFER_SIZE}</span>
        <span className={cn('badge', full ? 'badge-amber' : 'badge-teal')}>
          <span>
            {count} item{count === 1 ? '' : 's'} · max {BUFFER_SIZE - 1}
          </span>
          {isArabic ? (
            <>
              <span aria-hidden="true" className="opacity-45">·</span>
              <span className="font-arabic font-normal" lang="ar" dir="rtl">
                الحد الأقصى {BUFFER_SIZE - 1}
              </span>
            </>
          ) : null}
        </span>
      </div>

      {/* Explicit dir="ltr" keeps circular indices 0 → 9 strictly left-to-right */}
      <div className="mt-4 grid grid-cols-5 gap-1.5 sm:grid-cols-10" aria-label="Buffer slots" dir="ltr">
        {buffer.slots.map((slot, index) => {
          const isSentinel = full && index === buffer.in
          return (
            <div key={index} className="flex flex-col items-center gap-1">
              <span className="font-mono text-[0.62rem] text-mist-500">{index}</span>
              <div
                className={cn(
                  'flex aspect-square w-full max-w-16 flex-col items-center justify-center rounded-lg border font-mono text-[0.78rem] font-bold transition-all duration-300 sm:text-[0.9rem]',
                  slot !== null
                    ? 'scale-100 border-cyan-neon/50 bg-cyan-neon/15 text-mist-50'
                    : isSentinel
                      ? 'border-dashed border-amber-neon/75 bg-amber-neon/10 text-amber-neon'
                      : 'border-line-soft bg-ink-950/50 text-mist-600',
                )}
              >
                {slot ?? (isSentinel ? <span className="text-[0.55rem] uppercase">guard</span> : '·')}
              </div>
              <span className="flex h-8 flex-col items-center font-mono text-[0.6rem] font-bold leading-tight">
                {buffer.in === index ? <span className="text-amber-neon">in</span> : null}
                {buffer.out === index ? <span className="text-teal-neon">out</span> : null}
              </span>
            </div>
          )
        })}
      </div>

      <div className="mt-2 grid gap-2 sm:grid-cols-2" dir="ltr">
        <div
          className={cn(
            'rounded-xl border px-3 py-2 font-mono text-[0.74rem]',
            full ? 'border-amber-neon/50 bg-amber-neon/10 text-amber-neon' : 'border-line-soft text-mist-400',
          )}
        >
          full? (in + 1) % 10 == out → {String(full)}
        </div>
        <div
          className={cn(
            'rounded-xl border px-3 py-2 font-mono text-[0.74rem]',
            empty ? 'border-teal-neon/50 bg-teal-neon/10 text-teal-neon' : 'border-line-soft text-mist-400',
          )}
        >
          empty? in == out → {String(empty)}
        </div>
      </div>

      <div className="mt-3 min-h-[3.5rem] rounded-xl border border-cyan-neon/20 bg-cyan-neon/[0.035] p-3.5" aria-live="polite">
        <BilingualProse text={message} className="text-[0.92rem]" />
      </div>

      <div className="mt-3 flex flex-wrap gap-2" dir="ltr">
        <button type="button" className="btn btn-primary btn-sm inline-flex items-center gap-1.5" onClick={produce}>
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Produce</span>
          {isArabic ? (
            <>
              <span aria-hidden="true" className="opacity-50">·</span>
              <span className="font-arabic font-normal" lang="ar" dir="rtl">إنتاج</span>
            </>
          ) : null}
        </button>
        <button
          type="button"
          className="btn btn-secondary btn-sm inline-flex items-center gap-1.5"
          onClick={fillToNine}
          disabled={full}
        >
          <FastForward className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Fill to 9</span>
          {isArabic ? (
            <>
              <span aria-hidden="true" className="opacity-45">·</span>
              <span className="font-arabic font-normal" lang="ar" dir="rtl">املأ لـ 9</span>
            </>
          ) : null}
        </button>
        <button type="button" className="btn btn-secondary btn-sm inline-flex items-center gap-1.5" onClick={consume}>
          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Consume</span>
          {isArabic ? (
            <>
              <span aria-hidden="true" className="opacity-45">·</span>
              <span className="font-arabic font-normal" lang="ar" dir="rtl">استهلاك</span>
            </>
          ) : null}
        </button>
        <button
          type="button"
          className="btn btn-ghost btn-sm inline-flex items-center gap-1.5"
          onClick={() => {
            setBuffer(initial)
            setMessage({ en: 'Reset: `in = out = 0`.', ar: 'تمت إعادة الضبط: `in = out = 0`.' })
          }}
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset</span>
          {isArabic ? (
            <>
              <span aria-hidden="true" className="opacity-45">·</span>
              <span className="font-arabic font-normal" lang="ar" dir="rtl">إعادة</span>
            </>
          ) : null}
        </button>
      </div>
    </VisualFrame>
  )
}
