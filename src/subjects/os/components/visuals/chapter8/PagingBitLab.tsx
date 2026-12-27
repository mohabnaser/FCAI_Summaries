import { useState } from 'react'
import type { LText } from '../../../types'
import { useLanguage } from '../../../context/LanguageContext'
import { analyzePagingSpace, calcPagingInternalFragmentation } from '../../../lib/memory'
import { BilingualProse } from '../../ui/Text'
import { cn } from '../../../lib/cn'
import { VisualFrame } from '../VisualFrame'

type Tab = 'bits' | 'bytes'

// Slide 8.40: 16-byte logical memory (4 pages × 4 bytes), 32-byte physical (8 frames), PT = [5, 6, 1, 2]
const LOGICAL_BYTES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p'] as const
const PAGE_TABLE = [5, 6, 1, 2] as const

export function PagingBitLabVisual({ title, hint }: { title: LText; hint?: LText }) {
  const { isArabic } = useLanguage()
  const [tab, setTab] = useState<Tab>('bits')

  // Bit-splitter state
  const [logicalPages, setLogicalPages] = useState(8)
  const [pageSizeKb, setPageSizeKb] = useState(2)
  const [physicalFrames, setPhysicalFrames] = useState(64)
  const [kernelKb, setKernelKb] = useState(0)

  // Byte translator state (Slide 8.40)
  const [logicalAddr, setLogicalAddr] = useState(5)

  const analysis = analyzePagingSpace({
    logicalPages,
    pageSizeBytes: pageSizeKb * 1024,
    physicalFrames,
    kernelBytes: kernelKb * 1024,
  })
  const frag = calcPagingInternalFragmentation(72766, 2048)

  const pageNum = Math.floor(logicalAddr / 4)
  const offset = logicalAddr % 4
  const frameNum = PAGE_TABLE[pageNum]!
  const physAddr = frameNum * 4 + offset
  const binLogical = logicalAddr.toString(2).padStart(4, '0')
  const binPhysical = physAddr.toString(2).padStart(5, '0')

  return (
    <VisualFrame
      title={title}
      hint={
        hint ?? {
          en: 'Compute logical/physical bit widths and max user pages, or step through byte-level paging translation.',
          ar: 'احسب الـ logical والـ physical bits وأقصى عدد pages، أو امشي ورا byte واحدة جوه الـ page table.',
        }
      }
    >
      <div className="grid gap-2 sm:grid-cols-2" role="tablist" aria-label="Paging lab tabs">
        {(
          [
            { id: 'bits' as const, en: 'Address Bit-Splitter & Space Calculator', ar: 'حساب الـ bits وأحجام الـ pages' },
            { id: 'bytes' as const, en: '32-Byte Paging Hardware Translator', ar: 'ترجمة العناوين (4-byte pages)' },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            onClick={() => setTab(item.id)}
            className={cn(
              'rounded-xl border px-3 py-2 text-left transition-all',
              tab === item.id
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

      {tab === 'bits' ? (
        <div className="mt-4 space-y-3" dir="ltr">
          {/* Quick presets */}
          <div className="flex flex-wrap gap-1.5">
            {[
              { label: '8 pages × 1 KB · 32 frames', lp: 8, ps: 1, pf: 32, k: 0 },
              { label: '8 pages × 2 KB · 64 frames', lp: 8, ps: 2, pf: 64, k: 0 },
              { label: '64 KB RAM / 16 frames (4 KB) · 12 KB kernel', lp: 16, ps: 4, pf: 16, k: 12 },
            ].map((pr) => (
              <button
                key={pr.label}
                type="button"
                onClick={() => {
                  setLogicalPages(pr.lp)
                  setPageSizeKb(pr.ps)
                  setPhysicalFrames(pr.pf)
                  setKernelKb(pr.k)
                }}
                className={cn(
                  'rounded-lg border px-2.5 py-1 font-mono text-[0.72rem] font-semibold transition-colors',
                  logicalPages === pr.lp && pageSizeKb === pr.ps && physicalFrames === pr.pf && kernelKb === pr.k
                    ? 'border-amber-neon bg-amber-neon/15 text-mist-50'
                    : 'border-line bg-ink-850 text-mist-300 hover:border-cyan-neon/50',
                )}
              >
                {pr.label}
              </button>
            ))}
          </div>

          <div className="grid gap-2.5 sm:grid-cols-4 font-mono text-[0.76rem]">
            <label className="rounded-xl border border-line bg-ink-950/45 p-2.5">
              <span className="block text-[0.66rem] uppercase text-mist-500">Logical pages (2^p)</span>
              <select
                value={logicalPages}
                onChange={(e) => setLogicalPages(Number(e.target.value))}
                className="mt-1 w-full rounded border border-line bg-ink-900 px-2 py-1 text-mist-100"
              >
                {[4, 8, 16, 32, 64].map((v) => (
                  <option key={v} value={v}>{v} pages (p={Math.log2(v)})</option>
                ))}
              </select>
            </label>
            <label className="rounded-xl border border-line bg-ink-950/45 p-2.5">
              <span className="block text-[0.66rem] uppercase text-mist-500">Page size (2^n)</span>
              <select
                value={pageSizeKb}
                onChange={(e) => setPageSizeKb(Number(e.target.value))}
                className="mt-1 w-full rounded border border-line bg-ink-900 px-2 py-1 text-mist-100"
              >
                {[1, 2, 4, 8].map((v) => (
                  <option key={v} value={v}>{v} KB (d={Math.log2(v * 1024)})</option>
                ))}
              </select>
            </label>
            <label className="rounded-xl border border-line bg-ink-950/45 p-2.5">
              <span className="block text-[0.66rem] uppercase text-mist-500">Physical frames (2^f)</span>
              <select
                value={physicalFrames}
                onChange={(e) => setPhysicalFrames(Number(e.target.value))}
                className="mt-1 w-full rounded border border-line bg-ink-900 px-2 py-1 text-mist-100"
              >
                {[8, 16, 32, 64, 128].map((v) => (
                  <option key={v} value={v}>{v} frames (f={Math.log2(v)})</option>
                ))}
              </select>
            </label>
            <label className="rounded-xl border border-line bg-ink-950/45 p-2.5">
              <span className="block text-[0.66rem] uppercase text-mist-500">Kernel size (KB)</span>
              <select
                value={kernelKb}
                onChange={(e) => setKernelKb(Number(e.target.value))}
                className="mt-1 w-full rounded border border-line bg-ink-900 px-2 py-1 text-mist-100"
              >
                {[0, 4, 8, 12, 16].map((v) => (
                  <option key={v} value={v}>{v} KB ({Math.ceil(v / pageSizeKb)} frames)</option>
                ))}
              </select>
            </label>
          </div>

          {/* Visual bit-split bars */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-cyan-neon/40 bg-cyan-neon/[0.05] p-3">
              <p className="font-mono text-[0.7rem] uppercase text-mist-400">
                Logical Address = <strong className="text-cyan-neon">{analysis.logicalAddressBits} bits</strong>
              </p>
              <div className="mt-2 flex h-10 overflow-hidden rounded-lg border border-line font-mono text-[0.78rem] font-bold">
                <div
                  className="flex items-center justify-center bg-cyan-neon/25 text-cyan-neon"
                  style={{ width: `${(analysis.pageNumberBits / analysis.logicalAddressBits) * 100}%`, minWidth: '4.5rem' }}
                >
                  p = {analysis.pageNumberBits}b
                </div>
                <div className="flex flex-1 items-center justify-center border-l border-ink-950 bg-violet-neon/25 text-violet-neon">
                  offset d = {analysis.offsetBits} bits
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-teal-neon/40 bg-teal-neon/[0.05] p-3">
              <p className="font-mono text-[0.7rem] uppercase text-mist-400">
                Physical Address = <strong className="text-teal-neon">{analysis.physicalAddressBits} bits</strong>
                {kernelKb > 0 ? <span className="text-amber-neon"> · Max user pages = {analysis.maxUserPages}</span> : null}
              </p>
              <div className="mt-2 flex h-10 overflow-hidden rounded-lg border border-line font-mono text-[0.78rem] font-bold">
                <div
                  className="flex items-center justify-center bg-teal-neon/25 text-teal-neon"
                  style={{ width: `${(analysis.frameNumberBits / analysis.physicalAddressBits) * 100}%`, minWidth: '4.5rem' }}
                >
                  f = {analysis.frameNumberBits}b
                </div>
                <div className="flex flex-1 items-center justify-center border-l border-ink-950 bg-violet-neon/25 text-violet-neon">
                  offset d = {analysis.offsetBits} bits (unchanged!)
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-line bg-ink-850 p-3.5">
            <BilingualProse
              text={{
                en: `**Power-of-2 payoff:** Page size = \`${pageSizeKb} KB = 2^${analysis.offsetBits}\`, so the low **${analysis.offsetBits} bits** pass straight through as offset \`d\` with zero division hardware! Only the high bits translate \`p (${analysis.pageNumberBits}b) → f (${analysis.frameNumberBits}b)\`. *(Internal fragmentation example: \`72,766 B\` on \`2,048 B\` pages uses \`${frag.framesNeeded}\` frames and wastes \`${frag.wastedBytes} B\` in the last frame.)*`,
                ar: `**ليه حجم الـ page power of 2؟** لأن \`${pageSizeKb} KB = 2^${analysis.offsetBits}\`، فآخر **${analysis.offsetBits} bits** بيعدّوا زي ما هم كـ offset \`d\` من غير أي قسمة. اللي بيتترجم الـ bits اللي فوق بس: من \`p (${analysis.pageNumberBits}b)\` لـ \`f (${analysis.frameNumberBits}b)\`. *(مثال على الـ internal fragmentation: process حجمها \`72,766 B\` مع pages حجمها \`2,048 B\` بتاخد \`${frag.framesNeeded}\` frame وبتضيّع \`${frag.wastedBytes} B\` في آخر واحد.)*`,
              }}
              className="text-[0.88rem]"
            />
          </div>
        </div>
      ) : (
        <div className="mt-4 space-y-3" dir="ltr">
          <p className="font-mono text-[0.74rem] text-mist-400">
            Click any logical byte (0..15) in 4-byte pages (n = 2, m = 4):
          </p>
          <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-8">
            {LOGICAL_BYTES.map((ch, addr) => (
              <button
                key={addr}
                type="button"
                onClick={() => setLogicalAddr(addr)}
                className={cn(
                  'rounded-lg border px-2 py-1.5 font-mono text-[0.76rem] transition-all',
                  logicalAddr === addr
                    ? 'border-cyan-neon bg-cyan-neon/20 font-bold text-mist-50'
                    : 'border-line-soft bg-ink-950/60 text-mist-300 hover:border-cyan-neon/50',
                )}
              >
                <span className="text-mist-500">{addr}:</span> {ch}
              </button>
            ))}
          </div>

          <div className="grid gap-3 sm:grid-cols-3 font-mono text-[0.78rem]">
            <div className="rounded-xl border border-cyan-neon/40 bg-ink-950/50 p-3">
              <p className="text-[0.68rem] uppercase text-mist-500">1. Split Logical Address {logicalAddr}</p>
              <p className="mt-1 text-mist-100">
                binary <span className="text-cyan-neon">{binLogical.slice(0, 2)}</span>
                <span className="text-violet-neon">{binLogical.slice(2)}</span>
              </p>
              <p className="mt-1 text-mist-300">p = {pageNum}, d = {offset} (byte "{LOGICAL_BYTES[logicalAddr]}")</p>
            </div>

            <div className="rounded-xl border border-amber-neon/40 bg-ink-950/50 p-3">
              <p className="text-[0.68rem] uppercase text-mist-500">2. Page Table Lookup</p>
              <div className="mt-1.5 flex gap-1.5">
                {PAGE_TABLE.map((f, p) => (
                  <span
                    key={p}
                    className={cn(
                      'rounded border px-1.5 py-0.5 text-[0.72rem]',
                      p === pageNum ? 'border-amber-neon bg-amber-neon/20 font-bold text-amber-neon' : 'border-line text-mist-400',
                    )}
                  >
                    {p}→{f}
                  </span>
                ))}
              </div>
              <p className="mt-1.5 text-mist-200">PT[{pageNum}] = frame <strong className="text-amber-neon">{frameNum}</strong></p>
            </div>

            <div className="rounded-xl border border-teal-neon/40 bg-ink-950/50 p-3">
              <p className="text-[0.68rem] uppercase text-mist-500">3. Physical Address</p>
              <p className="mt-1 text-mist-100">
                binary <span className="text-teal-neon">{binPhysical.slice(0, 3)}</span>
                <span className="text-violet-neon">{binPhysical.slice(3)}</span>
              </p>
              <p className="mt-1 text-teal-neon font-bold">
                {frameNum} × 4 + {offset} = {physAddr} ("{LOGICAL_BYTES[logicalAddr]}")
              </p>
            </div>
          </div>
        </div>
      )}
    </VisualFrame>
  )
}
