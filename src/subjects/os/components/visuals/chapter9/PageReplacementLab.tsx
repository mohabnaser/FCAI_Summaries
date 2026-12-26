import { useState } from 'react'
import { Sparkles } from 'lucide-react'
import type { LText } from '../../../types'
import { useLanguage } from '../../../context/LanguageContext'
import { simulatePageReplacement, type ReplacementAlgorithm } from '../../../lib/memory'
import { BilingualProse } from '../../ui/Text'
import { cn } from '../../../lib/cn'
import { VisualFrame } from '../VisualFrame'

interface Preset {
  id: string
  label: string
  refs: Array<number | string>
  defaultFrames: number
}

const PRESETS: Preset[] = [
  {
    id: 'classic20',
    label: 'Classic 20-ref (7,0,1,2,…)',
    refs: [7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1],
    defaultFrames: 3,
  },
  {
    id: 'belady',
    label: 'Belady string (1,2,3,4,1,2,5,…)',
    refs: [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5],
    defaultFrames: 3,
  },
  {
    id: 'fourFrame',
    label: '4-frame trace (1,2,3,4,7,6,…)',
    refs: [1, 2, 3, 4, 7, 6, 3, 2, 1, 2, 3, 6, 2, 1, 5, 6, 2, 1, 2, 3],
    defaultFrames: 4,
  },
  {
    id: 'fiveFrame',
    label: '5-frame trace (1,2,3,4,2,1,5,…)',
    refs: [1, 2, 3, 4, 2, 1, 5, 6, 2, 1, 2, 3, 7, 6, 3, 2, 1, 2, 3, 6],
    defaultFrames: 5,
  },
]

export function PageReplacementLabVisual({ title, hint }: { title: LText; hint?: LText }) {
  const { isArabic } = useLanguage()
  const [presetId, setPresetId] = useState('classic20')
  const [frames, setFrames] = useState(3)
  const [algo, setAlgo] = useState<ReplacementAlgorithm | 'compare'>('fifo')

  const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0]!
  const fifo = simulatePageReplacement(preset.refs, frames, 'fifo')
  const lru = simulatePageReplacement(preset.refs, frames, 'lru')
  const opt = simulatePageReplacement(preset.refs, frames, 'opt')
  const fifo3 = presetId === 'belady' ? simulatePageReplacement(preset.refs, 3, 'fifo') : null
  const fifo4 = presetId === 'belady' ? simulatePageReplacement(preset.refs, 4, 'fifo') : null

  const active = algo === 'lru' ? lru : algo === 'opt' ? opt : fifo

  return (
    <VisualFrame
      title={title}
      hint={
        hint ?? {
          en: 'Switch algorithms, toggle frame count (try 3 vs 4 frames on the Belady string!), and watch Faults vs Replacements.',
          ar: 'بدّل الخوارزميات وعدد الإطارات (جرّب 3 مقابل 4 إطارات على سلسلة Belady!) ولاحظ الفرق بين `Page Faults` و `Page Replacements`.',
        }
      }
    >
      {/* Preset & frame selector */}
      <div className="flex flex-wrap items-center gap-2" dir="ltr">
        <select
          aria-label="Reference string preset"
          value={presetId}
          onChange={(e) => {
            const next = PRESETS.find((p) => p.id === e.target.value) ?? PRESETS[0]!
            setPresetId(next.id)
            setFrames(next.defaultFrames)
          }}
          className="rounded-lg border border-line bg-ink-900 px-2.5 py-1.5 font-mono text-[0.76rem] text-mist-100"
        >
          {PRESETS.map((p) => (
            <option key={p.id} value={p.id}>
              {p.label}
            </option>
          ))}
        </select>

        <div className="flex items-center gap-1 font-mono text-[0.75rem]">
          <span className="text-mist-400">Frames:</span>
          {[3, 4, 5].map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFrames(f)}
              className={cn(
                'rounded-md border px-2.5 py-1 font-bold transition-colors',
                frames === f
                  ? 'border-amber-neon bg-amber-neon/15 text-mist-50'
                  : 'border-line bg-ink-850 text-mist-300 hover:border-cyan-neon/50',
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Algorithm buttons */}
      <div className="mt-2.5 flex flex-wrap gap-1.5" role="radiogroup" aria-label="Replacement algorithm" dir="ltr">
        {(
          [
            { id: 'fifo' as const, label: 'FIFO' },
            { id: 'lru' as const, label: 'LRU' },
            { id: 'opt' as const, label: 'Optimal (OPT)' },
            { id: 'compare' as const, label: isArabic ? 'Compare all · مقارنة الكل' : 'Compare all' },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            role="radio"
            aria-checked={algo === item.id}
            onClick={() => setAlgo(item.id)}
            className={cn(
              'rounded-lg border px-3 py-1 font-mono text-[0.76rem] font-semibold transition-all',
              algo === item.id
                ? 'border-cyan-neon bg-cyan-neon/15 text-mist-50'
                : 'border-line bg-ink-850 text-mist-300 hover:border-cyan-neon/50',
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Belady anomaly callout when active */}
      {presetId === 'belady' && fifo3 && fifo4 ? (
        <div className="mt-3 rounded-xl border border-rose-neon/45 bg-rose-neon/[0.07] px-3.5 py-2 font-mono text-[0.78rem] text-rose-neon" dir="ltr">
          Belady’s Anomaly on FIFO: <strong>3 frames → {fifo3.pageFaults} faults</strong>, yet <strong>4 frames → {fifo4.pageFaults} faults</strong> (more frames = MORE faults!).
        </div>
      ) : null}

      {algo === 'compare' ? (
        <div className="mt-3 overflow-x-auto rounded-xl border border-line bg-ink-950/50" dir="ltr">
          <table className="w-full min-w-[26rem] border-collapse text-left font-mono text-[0.8rem]">
            <thead>
              <tr className="border-b border-line bg-ink-850/90 text-[0.7rem] uppercase text-mist-400">
                <th className="px-3 py-2">Algorithm ({frames} frames)</th>
                <th className="px-3 py-2">Page Faults</th>
                <th className="px-3 py-2">Page Replacements</th>
                <th className="px-3 py-2">Hits</th>
                <th className="px-3 py-2">Belady’s Anomaly?</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: 'Optimal (OPT)', res: opt, belady: 'No (stack algo)', best: true },
                { name: 'LRU', res: lru, belady: 'No (stack algo)', best: false },
                { name: 'FIFO', res: fifo, belady: 'Yes', best: false },
              ].map((row) => (
                <tr key={row.name} className="border-b border-line-soft/60 last:border-b-0">
                  <td className="px-3 py-2 font-semibold text-mist-100">{row.name}</td>
                  <td className="px-3 py-2">
                    <span className={cn('font-bold', row.best ? 'text-teal-neon' : 'text-mist-100')}>
                      {row.res.pageFaults}
                    </span>
                    {row.best ? <Sparkles className="ms-1 inline h-3 w-3 text-teal-neon" aria-hidden="true" /> : null}
                  </td>
                  <td className="px-3 py-2 text-amber-neon font-bold">{row.res.pageReplacements}</td>
                  <td className="px-3 py-2 text-mist-300">{row.res.pageHits}</td>
                  <td className={cn('px-3 py-2', row.belady === 'Yes' ? 'text-rose-neon' : 'text-teal-neon')}>{row.belady}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="mt-3 space-y-3" dir="ltr">
          {/* Live counters */}
          <div className="flex flex-wrap gap-2 font-mono text-[0.76rem]">
            <span className="rounded-lg border border-rose-neon/45 bg-rose-neon/10 px-2.5 py-1 text-rose-neon">
              Page Faults: <strong>{active.pageFaults}</strong>
            </span>
            <span className="rounded-lg border border-amber-neon/45 bg-amber-neon/10 px-2.5 py-1 text-amber-neon">
              Page Replacements: <strong>{active.pageReplacements}</strong> ({active.pageFaults} − {Math.min(frames, active.pageFaults)})
            </span>
            <span className="rounded-lg border border-teal-neon/45 bg-teal-neon/10 px-2.5 py-1 text-teal-neon">
              Hits: <strong>{active.pageHits}</strong>
            </span>
          </div>

          {/* Step-by-step frame grid */}
          <div className="overflow-x-auto rounded-xl border border-line bg-ink-950/50 p-2.5">
            <table className="w-full border-collapse text-center font-mono text-[0.74rem]">
              <thead>
                <tr className="border-b border-line-soft">
                  <th className="sticky left-0 z-10 bg-ink-900/95 px-2 py-1 text-left text-[0.68rem] uppercase text-mist-400">Ref</th>
                  {active.steps.map((s) => (
                    <th key={s.index} className="min-w-[2.1rem] px-1 py-1 font-bold text-mist-100">
                      {s.ref}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: frames }, (_, rowIdx) => (
                  <tr key={rowIdx} className="border-b border-line-soft/40">
                    <td className="sticky left-0 z-10 bg-ink-900/95 px-2 py-1 text-left text-[0.68rem] text-mist-500">F{rowIdx + 1}</td>
                    {active.steps.map((s) => {
                      const val = s.frames[rowIdx]
                      const isJustLoaded = !s.hit && val === s.ref
                      return (
                        <td
                          key={s.index}
                          title={s.victim !== null ? `Evicted ${s.victim}` : s.hit ? 'Hit' : 'Initial load'}
                          className={cn(
                            'px-1 py-1',
                            isJustLoaded ? 'bg-cyan-neon/20 font-bold text-cyan-neon' : 'text-mist-300',
                          )}
                        >
                          {val === null ? '·' : val}
                        </td>
                      )
                    })}
                  </tr>
                ))}
                <tr>
                  <td className="sticky left-0 z-10 bg-ink-900/95 px-2 py-1 text-left text-[0.66rem] uppercase text-mist-500">Status</td>
                  {active.steps.map((s) => (
                    <td key={s.index} className="px-1 py-1 text-[0.68rem] font-bold">
                      {s.hit ? (
                        <span className="text-teal-neon">H</span>
                      ) : s.replaced ? (
                        <span className="text-rose-neon" title={`Replaced ${s.victim}`}>R</span>
                      ) : (
                        <span className="text-amber-neon" title="Initial cold fault">F</span>
                      )}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      <div className="mt-3 rounded-xl border border-line bg-ink-850 p-3.5">
        <BilingualProse
          text={{
            en: '**Crucial distinction:** **Page Faults** count every miss (`F` initial fills + `R` replacements), whereas **Page Replacements** count **only** faults that evict an existing page (`R = Faults − initial empty frames filled`).',
            ar: '**فرق محوري جدًا:** عدد الـ **Page Faults** يشمل كل أخطاء الصفحات (بما فيها ملء الإطارات الفارغة الأولى `k` + عمليات الاستبدال `R`)، بينما **Page Replacements** تحسب **عمليات الإحلال فقط** (`R = Faults − k`).',
          }}
          className="text-[0.88rem]"
        />
      </div>
    </VisualFrame>
  )
}
