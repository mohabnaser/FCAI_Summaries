import { useState } from 'react'
import type { LText } from '../../../types'
import { useLanguage } from '../../../context/LanguageContext'
import { BilingualProse } from '../../ui/Text'
import { cn } from '../../../lib/cn'
import { VisualFrame } from '../VisualFrame'

type Scheme = 'contiguous' | 'paging' | 'segmentation'

export function TranslationCompareStudioVisual({ title, hint }: { title: LText; hint?: LText }) {
  const { isArabic } = useLanguage()
  const [scheme, setScheme] = useState<Scheme>('contiguous')

  return (
    <VisualFrame
      title={title}
      hint={
        hint ?? {
          en: 'Switch between Contiguous Allocation, Paging, and Segmentation to compare their exact hardware translation circuits.',
          ar: 'بدّل بين التخصيص المتصل (`Contiguous`) والـ `Paging` والـ `Segmentation` لمقارنة دوائر ترجمة العناوين بدقة.',
        }
      }
    >
      <div className="grid gap-2 sm:grid-cols-3" role="tablist" aria-label="Address translation scheme">
        {(
          [
            { id: 'contiguous' as const, en: 'a. Contiguous Allocation', ar: 'التخصيص المتصل' },
            { id: 'paging' as const, en: 'b. Paging', ar: 'التصفّح (Paging)' },
            { id: 'segmentation' as const, en: 'c. Segmentation', ar: 'التقطيع (Segmentation)' },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={scheme === item.id}
            onClick={() => setScheme(item.id)}
            className={cn(
              'rounded-xl border px-3 py-2 text-left transition-all',
              scheme === item.id
                ? 'border-cyan-neon bg-cyan-neon/12 text-mist-50'
                : 'border-line bg-ink-850 text-mist-300 hover:border-cyan-neon/50',
            )}
          >
            <span className="block text-[0.84rem] font-semibold">{item.en}</span>
            {isArabic ? (
              <span className="mt-0.5 block text-[0.74rem] text-mist-400" lang="ar" dir="rtl">
                {item.ar}
              </span>
            ) : null}
          </button>
        ))}
      </div>

      <div dir="ltr" className="mt-3 rounded-xl border border-line-soft bg-ink-950/50 p-3">
        {scheme === 'contiguous' ? (
          <svg viewBox="0 0 600 165" className="mx-auto block w-full max-w-[34rem] select-none" role="img" aria-label="Contiguous allocation translation diagram">
            <defs>
              <marker id="tc-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 0 L 10 5 L 0 10 z" style={{ fill: 'var(--color-cyan-neon)' }} />
              </marker>
            </defs>
            <rect x={14} y={58} width={72} height={42} rx={8} strokeWidth={1.6} style={{ fill: 'var(--color-ink-850)', stroke: 'var(--color-cyan-neon)' }} />
            <text x={50} y={83} textAnchor="middle" fontSize="11" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-50)' }}>CPU</text>
            <line x1={86} y1={79} x2={166} y2={79} strokeWidth={1.6} markerEnd="url(#tc-a)" style={{ stroke: 'var(--color-cyan-neon)' }} />
            <text x={126} y={71} textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-amber-neon)' }}>logical</text>

            <rect x={144} y={10} width={104} height={28} rx={6} strokeWidth={1.3} style={{ fill: 'var(--color-ink-900)', stroke: 'var(--color-violet-neon)' }} />
            <text x={196} y={28} textAnchor="middle" fontSize="9.8" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-violet-neon)' }}>limit register</text>
            <line x1={196} y1={38} x2={196} y2={56} strokeWidth={1.4} markerEnd="url(#tc-a)" style={{ stroke: 'var(--color-violet-neon)' }} />

            <circle cx={196} cy={79} r={20} strokeWidth={1.8} style={{ fill: 'var(--color-ink-900)', stroke: 'var(--color-teal-neon)' }} />
            <text x={196} y={84} textAnchor="middle" fontSize="15" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-50)' }}>&lt;</text>

            <line x1={196} y1={99} x2={196} y2={125} strokeWidth={1.4} style={{ stroke: 'var(--color-rose-neon)' }} />
            <text x={208} y={116} fontSize="9" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-rose-neon)' }}>no</text>
            <rect x={122} y={128} width={148} height={26} rx={6} strokeWidth={1.3} style={{ fill: 'var(--color-ink-900)', stroke: 'var(--color-rose-neon)' }} />
            <text x={196} y={145} textAnchor="middle" fontSize="9.2" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-rose-neon)' }}>trap: addressing error</text>

            <line x1={216} y1={79} x2={342} y2={79} strokeWidth={1.6} markerEnd="url(#tc-a)" style={{ stroke: 'var(--color-teal-neon)' }} />
            <text x={278} y={71} textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-teal-neon)' }}>yes</text>

            <rect x={300} y={10} width={132} height={28} rx={6} strokeWidth={1.3} style={{ fill: 'var(--color-ink-900)', stroke: 'var(--color-amber-neon)' }} />
            <text x={366} y={28} textAnchor="middle" fontSize="9.8" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-amber-neon)' }}>relocation register</text>
            <line x1={366} y1={38} x2={366} y2={56} strokeWidth={1.4} markerEnd="url(#tc-a)" style={{ stroke: 'var(--color-amber-neon)' }} />

            <circle cx={366} cy={79} r={20} strokeWidth={1.8} style={{ fill: 'var(--color-ink-900)', stroke: 'var(--color-cyan-neon)' }} />
            <text x={366} y={85} textAnchor="middle" fontSize="16" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-50)' }}>+</text>

            <line x1={386} y1={79} x2={474} y2={79} strokeWidth={1.6} markerEnd="url(#tc-a)" style={{ stroke: 'var(--color-cyan-neon)' }} />
            <text x={430} y={71} textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-teal-neon)' }}>physical</text>

            <rect x={480} y={54} width={106} height={50} rx={8} strokeWidth={1.6} style={{ fill: 'var(--color-ink-850)', stroke: 'var(--color-teal-neon)' }} />
            <text x={533} y={83} textAnchor="middle" fontSize="11" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-teal-neon)' }}>Memory</text>
          </svg>
        ) : scheme === 'paging' ? (
          <svg viewBox="0 0 600 165" className="mx-auto block w-full max-w-[34rem] select-none" role="img" aria-label="Paging address translation diagram">
            <defs>
              <marker id="tp-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 0 L 10 5 L 0 10 z" style={{ fill: 'var(--color-cyan-neon)' }} />
              </marker>
            </defs>
            <rect x={14} y={50} width={66} height={44} rx={8} strokeWidth={1.6} style={{ fill: 'var(--color-ink-850)', stroke: 'var(--color-cyan-neon)' }} />
            <text x={47} y={76} textAnchor="middle" fontSize="11" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-50)' }}>CPU</text>
            <line x1={80} y1={72} x2={116} y2={72} strokeWidth={1.6} markerEnd="url(#tp-a)" style={{ stroke: 'var(--color-cyan-neon)' }} />

            {/* Logical (p | d) */}
            <rect x={122} y={54} width={44} height={36} rx={5} strokeWidth={1.5} style={{ fill: 'color-mix(in srgb, var(--color-cyan-neon) 18%, var(--color-ink-900))', stroke: 'var(--color-cyan-neon)' }} />
            <text x={144} y={76} textAnchor="middle" fontSize="11" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-cyan-neon)' }}>p</text>
            <rect x={166} y={54} width={44} height={36} rx={5} strokeWidth={1.5} style={{ fill: 'color-mix(in srgb, var(--color-violet-neon) 18%, var(--color-ink-900))', stroke: 'var(--color-violet-neon)' }} />
            <text x={188} y={76} textAnchor="middle" fontSize="11" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-violet-neon)' }}>d</text>
            <text x={166} y={44} textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-400)' }}>logical address</text>

            {/* p -> Page table */}
            <path d="M 144 90 L 144 128 L 246 128" fill="none" strokeWidth={1.6} markerEnd="url(#tp-a)" style={{ stroke: 'var(--color-cyan-neon)' }} />
            <rect x={252} y={98} width={104} height={54} rx={8} strokeWidth={1.5} style={{ fill: 'var(--color-ink-900)', stroke: 'var(--color-amber-neon)' }} />
            <text x={304} y={120} textAnchor="middle" fontSize="10" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-amber-neon)' }}>Page Table</text>
            <text x={304} y={138} textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-300)' }}>PT[p] → f</text>

            {/* f -> (f | d) */}
            <path d="M 356 125 L 396 125 L 396 95" fill="none" strokeWidth={1.6} markerEnd="url(#tp-a)" style={{ stroke: 'var(--color-teal-neon)' }} />
            {/* d bypass */}
            <path d="M 188 54 L 188 22 L 440 22 L 440 49" fill="none" strokeWidth={1.5} markerEnd="url(#tp-a)" style={{ stroke: 'var(--color-violet-neon)' }} />

            {/* Physical (f | d) */}
            <rect x={374} y={54} width={44} height={36} rx={5} strokeWidth={1.5} style={{ fill: 'color-mix(in srgb, var(--color-teal-neon) 18%, var(--color-ink-900))', stroke: 'var(--color-teal-neon)' }} />
            <text x={396} y={76} textAnchor="middle" fontSize="11" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-teal-neon)' }}>f</text>
            <rect x={418} y={54} width={44} height={36} rx={5} strokeWidth={1.5} style={{ fill: 'color-mix(in srgb, var(--color-violet-neon) 18%, var(--color-ink-900))', stroke: 'var(--color-violet-neon)' }} />
            <text x={440} y={76} textAnchor="middle" fontSize="11" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-violet-neon)' }}>d</text>
            <text x={418} y={44} textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-400)' }}>physical</text>

            <line x1={462} y1={72} x2={492} y2={72} strokeWidth={1.6} markerEnd="url(#tp-a)" style={{ stroke: 'var(--color-teal-neon)' }} />
            <rect x={498} y={48} width={90} height={48} rx={8} strokeWidth={1.6} style={{ fill: 'var(--color-ink-850)', stroke: 'var(--color-teal-neon)' }} />
            <text x={543} y={76} textAnchor="middle" fontSize="10.5" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-teal-neon)' }}>Memory</text>
          </svg>
        ) : (
          <svg viewBox="0 0 600 165" className="mx-auto block w-full max-w-[34rem] select-none" role="img" aria-label="Segmentation address translation diagram">
            <defs>
              <marker id="ts-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 0 L 10 5 L 0 10 z" style={{ fill: 'var(--color-cyan-neon)' }} />
              </marker>
            </defs>
            <rect x={12} y={52} width={76} height={46} rx={8} strokeWidth={1.6} style={{ fill: 'var(--color-ink-850)', stroke: 'var(--color-cyan-neon)' }} />
            <text x={50} y={71} textAnchor="middle" fontSize="10.5" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-50)' }}>CPU</text>
            <text x={50} y={88} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-amber-neon)' }}>(s, d)</text>

            <line x1={88} y1={75} x2={126} y2={75} strokeWidth={1.6} markerEnd="url(#ts-a)" style={{ stroke: 'var(--color-cyan-neon)' }} />
            <rect x={132} y={44} width={116} height={62} rx={8} strokeWidth={1.5} style={{ fill: 'var(--color-ink-900)', stroke: 'var(--color-violet-neon)' }} />
            <text x={190} y={66} textAnchor="middle" fontSize="10" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-violet-neon)' }}>Segment Table</text>
            <text x={190} y={84} textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-300)' }}>limit | base</text>
            <text x={190} y={99} textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-500)' }}>(s &lt; STLR)</text>

            <line x1={248} y1={75} x2={290} y2={75} strokeWidth={1.6} markerEnd="url(#ts-a)" style={{ stroke: 'var(--color-cyan-neon)' }} />
            <circle cx={314} cy={75} r={20} strokeWidth={1.8} style={{ fill: 'var(--color-ink-900)', stroke: 'var(--color-teal-neon)' }} />
            <text x={314} y={80} textAnchor="middle" fontSize="11.5" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-50)' }}>d&lt;L</text>

            <line x1={314} y1={95} x2={314} y2={124} strokeWidth={1.4} style={{ stroke: 'var(--color-rose-neon)' }} />
            <rect x={238} y={128} width={152} height={26} rx={6} strokeWidth={1.3} style={{ fill: 'var(--color-ink-900)', stroke: 'var(--color-rose-neon)' }} />
            <text x={314} y={145} textAnchor="middle" fontSize="9.2" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-rose-neon)' }}>trap: addressing error</text>

            <line x1={334} y1={75} x2={382} y2={75} strokeWidth={1.6} markerEnd="url(#ts-a)" style={{ stroke: 'var(--color-teal-neon)' }} />
            <circle cx={404} cy={75} r={18} strokeWidth={1.8} style={{ fill: 'var(--color-ink-900)', stroke: 'var(--color-cyan-neon)' }} />
            <text x={404} y={81} textAnchor="middle" fontSize="15" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-50)' }}>+</text>
            <text x={404} y={48} textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-amber-neon)' }}>base + d</text>

            <line x1={422} y1={75} x2={474} y2={75} strokeWidth={1.6} markerEnd="url(#ts-a)" style={{ stroke: 'var(--color-teal-neon)' }} />
            <rect x={480} y={50} width={108} height={50} rx={8} strokeWidth={1.6} style={{ fill: 'var(--color-ink-850)', stroke: 'var(--color-teal-neon)' }} />
            <text x={534} y={79} textAnchor="middle" fontSize="10.5" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-teal-neon)' }}>Memory</text>
          </svg>
        )}
      </div>

      <div className="mt-3 rounded-xl border border-line bg-ink-850 p-3.5">
        <BilingualProse
          text={
            scheme === 'contiguous'
              ? {
                  en: '**Contiguous Allocation:** Single-register pair (`limit` + `relocation`). Check `logical < limit` (else trap), then add `relocation + logical` → physical address.',
                  ar: '**التخصيص المتصل:** زوج سجلّات واحد (`limit` + `relocation`). نفحص `logical < limit` (وإلا `trap`)، ثم نجمع `relocation + logical` للحصول على العنوان الفيزيائي.',
                }
              : scheme === 'paging'
                ? {
                    en: '**Paging:** Split logical address into `(p, d)`. Index `Page Table[p]` to obtain frame `f`, then **concatenate** `(f, d)` directly (no adder needed when page size is a power of 2!).',
                    ar: '**الـ Paging:** نقسّم العنوان المنطقي إلى `(p, d)`. نبحث بـ `p` في جدول الصفحات لجلب الإطار `f`، ثم **ندمج** `(f, d)` مباشرةً دون الحاجة لدائرة جمع!',
                  }
                : {
                    en: '**Segmentation:** Split logical address into 2D `(s, d)`. Index `Segment Table[s]` to fetch `(limit, base)`, check `d < limit` (else trap), then add `base + d` → physical address.',
                    ar: '**الـ Segmentation:** عنوان ثنائي الأبعاد `(s, d)`. نبحث بـ `s` في جدول المقاطع لجلب `(limit, base)`، نفحص `d < limit` (وإلا `trap`)، ثم نجمع `base + d`.',
                  }
          }
          className="text-[0.88rem]"
        />
      </div>
    </VisualFrame>
  )
}
