import { useState } from 'react'
import type { LText } from '../../../types'
import { translateSegmentation, type SegmentEntry } from '../../../lib/memory'
import { BilingualProse } from '../../ui/Text'
import { cn } from '../../../lib/cn'
import { VisualFrame } from '../VisualFrame'

const SEG_TABLE: SegmentEntry[] = [
  { segment: 0, label: 'subroutine', limit: 1000, base: 1400 },
  { segment: 1, label: 'Sqrt', limit: 400, base: 6300 },
  { segment: 2, label: 'main program', limit: 400, base: 4300 },
  { segment: 3, label: 'stack', limit: 1100, base: 3200 },
  { segment: 4, label: 'symbol table', limit: 1000, base: 4700 },
]

const PRESETS = [
  { label: '(2, 53) · valid', s: 2, d: 53 },
  { label: '(3, 852) · valid', s: 3, d: 852 },
  { label: '(1, 399) · last byte', s: 1, d: 399 },
  { label: '(1, 400) · d = limit trap', s: 1, d: 400 },
  { label: '(0, 1222) · d ≥ limit trap', s: 0, d: 1222 },
  { label: '(5, 10) · s ≥ STLR trap', s: 5, d: 10 },
] as const

export function SegmentationTranslatorVisual({ title, hint }: { title: LText; hint?: LText }) {
  const [seg, setSeg] = useState(2)
  const [offset, setOffset] = useState(53)

  const stlr = SEG_TABLE.length
  const res = translateSegmentation(seg, offset, SEG_TABLE, stlr)

  return (
    <VisualFrame
      title={title}
      hint={
        hint ?? {
          en: 'Pick a preset or enter any (s, d) pair to trace STLR check, segment table lookup, and d < limit hardware validation.',
          ar: 'اختار مثال أو اكتب أي `(s, d)`، وتابع مقارنة الـ `STLR` والـ segment table وشرط `d < limit`.',
        }
      }
    >
      <div className="flex flex-wrap items-center gap-2" dir="ltr">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => {
              setSeg(p.s)
              setOffset(p.d)
            }}
            className={cn(
              'rounded-lg border px-2.5 py-1 font-mono text-[0.75rem] font-semibold transition-all',
              seg === p.s && offset === p.d
                ? 'border-cyan-neon bg-cyan-neon/15 text-mist-50'
                : 'border-line bg-ink-850 text-mist-300 hover:border-cyan-neon/50',
            )}
          >
            {p.label}
          </button>
        ))}

        <div className="ms-auto flex items-center gap-2 font-mono text-[0.78rem]">
          <label className="flex items-center gap-1 text-mist-400">
            s =
            <input
              type="number"
              min={0}
              max={7}
              value={seg}
              onChange={(e) => setSeg(Math.max(0, Math.min(7, Number(e.target.value) || 0)))}
              className="w-12 rounded-md border border-line bg-ink-950/70 px-1.5 py-0.5 text-center text-mist-50"
            />
          </label>
          <label className="flex items-center gap-1 text-mist-400">
            d =
            <input
              type="number"
              min={0}
              max={2000}
              value={offset}
              onChange={(e) => setOffset(Math.max(0, Math.min(2000, Number(e.target.value) || 0)))}
              className="w-16 rounded-md border border-line bg-ink-950/70 px-1.5 py-0.5 text-center text-mist-50"
            />
          </label>
        </div>
      </div>

      {/* Hardware SVG */}
      <div dir="ltr" className="mt-3 rounded-xl border border-line-soft bg-ink-950/45 p-2.5">
        <svg
          viewBox="0 0 600 185"
          className="mx-auto block w-full max-w-[35rem] select-none"
          role="img"
          aria-label="Segmentation hardware address translation diagram"
        >
          <defs>
            <marker id="seg-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 0 L 10 5 L 0 10 z" style={{ fill: 'var(--color-cyan-neon)' }} />
            </marker>
            <marker id="seg-err" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 0 L 10 5 L 0 10 z" style={{ fill: 'var(--color-rose-neon)' }} />
            </marker>
          </defs>

          {/* CPU (s, d) */}
          <rect x={12} y={54} width={92} height={54} rx={8} strokeWidth={1.6} style={{ fill: 'var(--color-ink-850)', stroke: 'var(--color-cyan-neon)' }} />
          <text x={58} y={73} textAnchor="middle" fontSize="10.5" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-100)' }}>CPU</text>
          <text x={58} y={93} textAnchor="middle" fontSize="11" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-amber-neon)' }}>&lt;{seg}, {offset}&gt;</text>

          {/* STLR check badge */}
          <rect
            x={124}
            y={10}
            width={136}
            height={28}
            rx={6}
            strokeWidth={1.5}
            style={{
              fill: res.trap === 'illegal-segment' ? 'color-mix(in srgb, var(--color-rose-neon) 22%, var(--color-ink-900))' : 'var(--color-ink-900)',
              stroke: res.trap === 'illegal-segment' ? 'var(--color-rose-neon)' : 'var(--color-teal-neon)',
            }}
          />
          <text x={192} y={28} textAnchor="middle" fontSize="9.8" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: res.trap === 'illegal-segment' ? 'var(--color-rose-neon)' : 'var(--color-teal-neon)' }}>
            s &lt; STLR ({stlr}): {res.trap === 'illegal-segment' ? 'FAIL' : 'OK'}
          </text>

          {/* Segment Table */}
          <line x1={104} y1={72} x2={132} y2={72} strokeWidth={1.6} markerEnd="url(#seg-arr)" style={{ stroke: 'var(--color-cyan-neon)' }} />
          <rect x={136} y={48} width={118} height={66} rx={8} strokeWidth={1.5} style={{ fill: 'var(--color-ink-900)', stroke: 'var(--color-violet-neon)' }} />
          <text x={195} y={66} textAnchor="middle" fontSize="10" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-violet-neon)' }}>Segment Table</text>
          <text x={195} y={84} textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-200)' }}>
            {res.entry ? `limit = ${res.entry.limit}` : 'invalid entry'}
          </text>
          <text x={195} y={100} textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-amber-neon)' }}>
            {res.entry ? `base = ${res.entry.base}` : '—'}
          </text>

          {/* d < limit comparator */}
          <line x1={254} y1={81} x2={292} y2={81} strokeWidth={1.6} markerEnd="url(#seg-arr)" style={{ stroke: 'var(--color-cyan-neon)', opacity: res.entry ? 1 : 0.35 }} />
          <circle
            cx={318}
            cy={81}
            r={22}
            strokeWidth={2}
            style={{
              fill: res.valid
                ? 'color-mix(in srgb, var(--color-teal-neon) 16%, var(--color-ink-900))'
                : 'color-mix(in srgb, var(--color-rose-neon) 20%, var(--color-ink-900))',
              stroke: res.valid ? 'var(--color-teal-neon)' : 'var(--color-rose-neon)',
            }}
          />
          <text x={318} y={86} textAnchor="middle" fontSize="12" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-50)' }}>d&lt;L</text>

          {/* Trap output */}
          <line
            x1={318}
            y1={103}
            x2={318}
            y2={136}
            strokeWidth={res.valid ? 1 : 2.2}
            strokeDasharray={res.valid ? '3 3' : undefined}
            markerEnd="url(#seg-err)"
            style={{ stroke: 'var(--color-rose-neon)', opacity: res.valid ? 0.4 : 1 }}
          />
          <rect
            x={236}
            y={140}
            width={166}
            height={30}
            rx={6}
            strokeWidth={res.valid ? 1 : 2}
            style={{
              fill: res.valid ? 'var(--color-ink-900)' : 'color-mix(in srgb, var(--color-rose-neon) 22%, var(--color-ink-900))',
              stroke: 'var(--color-rose-neon)',
              opacity: res.valid ? 0.4 : 1,
            }}
          />
          <text x={319} y={159} textAnchor="middle" fontSize="9.5" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-rose-neon)', opacity: res.valid ? 0.5 : 1 }}>
            {res.trap === 'illegal-segment' ? 'TRAP: s ≥ STLR' : 'TRAP: addressing error'}
          </text>

          {/* Adder + */}
          <line x1={340} y1={81} x2={382} y2={81} strokeWidth={res.valid ? 2 : 1.1} markerEnd="url(#seg-arr)" style={{ stroke: 'var(--color-teal-neon)', opacity: res.valid ? 1 : 0.35 }} />
          <circle
            cx={406}
            cy={81}
            r={19}
            strokeWidth={res.valid ? 2 : 1.1}
            style={{
              fill: res.valid ? 'color-mix(in srgb, var(--color-cyan-neon) 16%, var(--color-ink-900))' : 'var(--color-ink-900)',
              stroke: res.valid ? 'var(--color-cyan-neon)' : 'var(--color-line)',
              opacity: res.valid ? 1 : 0.4,
            }}
          />
          <text x={406} y={86} textAnchor="middle" fontSize="15" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-50)' }}>+</text>

          {/* Physical Memory */}
          <line x1={425} y1={81} x2={466} y2={81} strokeWidth={res.valid ? 2 : 1.1} markerEnd="url(#seg-arr)" style={{ stroke: 'var(--color-teal-neon)', opacity: res.valid ? 1 : 0.35 }} />
          <rect
            x={472}
            y={52}
            width={116}
            height={58}
            rx={8}
            strokeWidth={res.valid ? 2 : 1.2}
            style={{
              fill: res.valid ? 'color-mix(in srgb, var(--color-teal-neon) 14%, var(--color-ink-900))' : 'var(--color-ink-900)',
              stroke: res.valid ? 'var(--color-teal-neon)' : 'var(--color-line)',
              opacity: res.valid ? 1 : 0.4,
            }}
          />
          <text x={530} y={74} textAnchor="middle" fontSize="10" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-100)' }}>Physical RAM</text>
          <text x={530} y={94} textAnchor="middle" fontSize="11.5" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: res.valid ? 'var(--color-teal-neon)' : 'var(--color-mist-500)' }}>
            {res.valid ? `${res.physical}` : 'blocked'}
          </text>
        </svg>
      </div>

      {/* Segment table compact strip */}
      <div className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-5" dir="ltr">
        {SEG_TABLE.map((row) => (
          <button
            key={row.segment}
            type="button"
            onClick={() => {
              setSeg(row.segment)
              setOffset(Math.min(offset, row.limit - 1))
            }}
            className={cn(
              'rounded-lg border px-2 py-1.5 text-left font-mono text-[0.72rem] transition-all',
              seg === row.segment
                ? 'border-cyan-neon bg-cyan-neon/12 text-mist-50'
                : 'border-line-soft bg-ink-950/50 text-mist-300 hover:border-cyan-neon/40',
            )}
          >
            <span className="block font-bold text-cyan-neon">Seg {row.segment} · {row.label}</span>
            <span className="text-mist-400">L={row.limit} · B={row.base}</span>
          </button>
        ))}
      </div>

      <div className="mt-3 rounded-xl border border-line bg-ink-850 p-3.5" aria-live="polite">
        <BilingualProse
          text={
            res.valid && res.entry
              ? {
                  en: `**Valid translation:** Segment \`${seg}\` (\`${res.entry.label}\`) passes \`s < STLR (${stlr})\`, and offset \`${offset} < limit (${res.entry.limit})\` → physical address \`${res.entry.base} + ${offset} = ${res.physical}\`.`,
                  ar: `**مسموح:** الـ segment \`${seg}\` (\`${res.entry.label}\`) فيه \`s < STLR (${stlr})\`، والـ offset \`${offset} < limit (${res.entry.limit})\` ← الـ physical address \`${res.entry.base} + ${offset} = ${res.physical}\`.`,
                }
              : res.trap === 'illegal-segment'
                ? {
                    en: `**TRAP (Illegal Segment):** Segment number \`s = ${seg}\` fails \`s < STLR (${stlr})\`. The Segment-Table Length Register (STLR) stops invalid segment numbers before reading memory.`,
                    ar: `**TRAP (الـ segment مش موجود):** \`s = ${seg}\` مش أصغر من \`STLR (${stlr})\`، فبنقف قبل ما نقرا الجدول أصلًا.`,
                  }
                : {
                    en: `**TRAP (Addressing Error):** Segment \`${seg}\` has \`limit = ${res.entry?.limit}\`, so offset \`d = ${offset}\` violates \`d < limit\`.`,
                    ar: `**TRAP (addressing error):** طول الـ segment \`${seg}\` هو \`${res.entry?.limit}\` بس، والـ offset \`d = ${offset}\` مش أصغر منه.`,
                  }
          }
          className="text-[0.9rem]"
        />
      </div>
    </VisualFrame>
  )
}
