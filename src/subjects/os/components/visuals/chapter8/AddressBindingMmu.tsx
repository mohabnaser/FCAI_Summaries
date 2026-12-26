import { useState } from 'react'
import type { LText } from '../../../types'
import { useLanguage } from '../../../context/LanguageContext'
import { checkBaseLimitAddress, translateContiguous } from '../../../lib/memory'
import { BilingualProse } from '../../ui/Text'
import { cn } from '../../../lib/cn'
import { VisualFrame } from '../VisualFrame'

type Tab = 'binding' | 'mmu'
type StageId = 'compile' | 'load' | 'execution'
type MmuMode = 'relocation' | 'base-limit'

const stages: Array<{
  id: StageId
  title: string
  ar: string
  codeType: string
  sameAddr: boolean
  canMove: boolean
  summary: LText
}> = [
  {
    id: 'compile',
    title: '1. Compile time',
    ar: 'وقت الترجمة (Compile time)',
    codeType: 'Absolute code',
    sameAddr: true,
    canMove: false,
    summary: {
      en: '**Compile-time binding:** Memory location is known in advance, so the compiler generates **absolute code**. Logical and physical addresses are **identical**; if the starting address changes, you must recompile.',
      ar: '**الربط وقت الترجمة:** موقع الذاكرة معروف مسبقًا، فيولّد المترجم **كودًا مطلقًا (`absolute code`)**. العنوان المنطقي والفيزيائي **متطابقان**، وإذا تغيّر موقع البداية يجب إعادة الترجمة.',
    },
  },
  {
    id: 'load',
    title: '2. Load time',
    ar: 'وقت التحميل (Load time)',
    codeType: 'Relocatable code',
    sameAddr: true,
    canMove: false,
    summary: {
      en: '**Load-time binding:** Starting location is unknown at compile time, so the compiler generates **relocatable code** and final binding happens when loaded. Logical and physical addresses are still **identical**; moving later requires reloading.',
      ar: '**الربط وقت التحميل:** موقع البداية غير معروف عند الترجمة، فيُنتَج **كود قابل للنقل (`relocatable code`)** ويتم الربط النهائي عند التحميل. العنوانان ما زالا **متطابقين**، ولا يمكن نقل العملية أثناء التشغيل.',
    },
  },
  {
    id: 'execution',
    title: '3. Execution time',
    ar: 'وقت التنفيذ (Execution time)',
    codeType: 'MMU hardware mapping',
    sameAddr: false,
    canMove: true,
    summary: {
      en: '**Execution-time binding:** Binding is delayed until run time via **MMU hardware** (relocation + limit registers). Logical and physical addresses **differ**, enabling **swapping** to new addresses and **compaction**!',
      ar: '**الربط وقت التنفيذ:** يتأجل الربط للحظة التشغيل عبر عتاد الـ **MMU** (سجلّي الـ `relocation` و الـ `limit`). هنا **يختلف** العنوان المنطقي عن الفيزيائي، وهو ما يتيح **الـ swapping** لموقع مختلف و**الـ compaction**!',
    },
  },
]

export function AddressBindingMmuVisual({ title, hint }: { title: LText; hint?: LText }) {
  const { isArabic } = useLanguage()
  const [tab, setTab] = useState<Tab>('mmu')
  const [stage, setStage] = useState<StageId>('execution')
  const [mmuMode, setMmuMode] = useState<MmuMode>('relocation')
  const [logical, setLogical] = useState(346)
  const [physProbe, setPhysProbe] = useState(350000)

  const activeStage = stages.find((s) => s.id === stage) ?? stages[2]!
  const reloc = 14000
  const relocLimit = 1000
  const relocRes = translateContiguous(logical, reloc, relocLimit)

  const base = 300040
  const limit = 120900
  const end = base + limit
  const baseRes = checkBaseLimitAddress(physProbe, base, limit)

  return (
    <VisualFrame
      title={title}
      hint={
        hint ?? {
          en: 'Test live MMU address translation and traps, or compare the 3 binding stages.',
          ar: 'جرّب ترجمة العناوين وفحص الحدود عبر الـ MMU، أو قارن مراحل ربط العناوين الثلاث.',
        }
      }
    >
      <div className="grid gap-2 sm:grid-cols-2" role="tablist" aria-label="Address binding and MMU tabs">
        {(
          [
            { id: 'mmu' as const, en: 'Hardware MMU & Protection Gate', ar: 'بوابة الحماية وترجمة الـ MMU' },
            { id: 'binding' as const, en: '3 Address-Binding Stages', ar: 'مراحل ربط العناوين الثلاث' },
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

      {tab === 'mmu' ? (
        <div className="mt-4 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'relocation' as const, label: 'Logical → Relocation + Limit (MMU)' },
                { id: 'base-limit' as const, label: 'Physical Base ≤ addr < Base + Limit' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                aria-pressed={mmuMode === opt.id}
                onClick={() => setMmuMode(opt.id)}
                className={cn(
                  'rounded-lg border px-2.5 py-1 font-mono text-[0.75rem] font-semibold transition-colors',
                  mmuMode === opt.id
                    ? 'border-cyan-neon bg-cyan-neon/15 text-mist-50'
                    : 'border-line bg-ink-850 text-mist-300 hover:border-cyan-neon/50',
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {mmuMode === 'relocation' ? (
            <>
              <div className="flex flex-wrap items-center gap-2 text-[0.8rem]" dir="ltr">
                <span className="font-mono text-mist-400">Logical address:</span>
                {[0, 346, 999, 1000, 1250].map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setLogical(v)}
                    className={cn(
                      'rounded-md border px-2 py-0.5 font-mono text-[0.76rem]',
                      logical === v
                        ? 'border-amber-neon bg-amber-neon/15 font-bold text-mist-50'
                        : 'border-line bg-ink-900/70 text-mist-300 hover:border-cyan-neon/50',
                    )}
                  >
                    {v}
                  </button>
                ))}
                <input
                  type="range"
                  min={0}
                  max={1300}
                  step={1}
                  value={logical}
                  onChange={(e) => setLogical(Number(e.target.value))}
                  aria-label="Logical address"
                  className="ms-auto w-36 accent-cyan-neon"
                />
              </div>

              <div dir="ltr" className="rounded-xl border border-line-soft bg-ink-950/45 p-2.5">
                <svg
                  viewBox="0 0 600 170"
                  className="mx-auto block w-full max-w-[35rem] select-none"
                  role="img"
                  aria-label="Hardware support for relocation and limit registers"
                >
                  <defs>
                    <marker id="mmu-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                      <path d="M 0 0 L 10 5 L 0 10 z" style={{ fill: 'var(--color-cyan-neon)' }} />
                    </marker>
                    <marker id="mmu-err" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                      <path d="M 0 0 L 10 5 L 0 10 z" style={{ fill: 'var(--color-rose-neon)' }} />
                    </marker>
                  </defs>

                  {/* CPU */}
                  <rect x={14} y={56} width={78} height={46} rx={8} strokeWidth={1.6} style={{ fill: 'var(--color-ink-850)', stroke: 'var(--color-cyan-neon)' }} />
                  <text x={53} y={76} textAnchor="middle" fontSize="11" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-50)' }}>CPU</text>
                  <text x={53} y={92} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-amber-neon)' }}>L = {logical}</text>

                  {/* Limit register box */}
                  <rect x={136} y={8} width={114} height={30} rx={6} strokeWidth={1.3} style={{ fill: 'var(--color-ink-900)', stroke: 'var(--color-violet-neon)' }} />
                  <text x={193} y={27} textAnchor="middle" fontSize="10" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-violet-neon)' }}>limit = {relocLimit}</text>
                  <line x1={193} y1={38} x2={193} y2={58} strokeWidth={1.4} markerEnd="url(#mmu-arr)" style={{ stroke: 'var(--color-violet-neon)' }} />

                  {/* Comparator < */}
                  <line x1={92} y1={79} x2={162} y2={79} strokeWidth={1.8} markerEnd="url(#mmu-arr)" style={{ stroke: 'var(--color-cyan-neon)' }} />
                  <circle
                    cx={193}
                    cy={79}
                    r={22}
                    strokeWidth={2}
                    style={{
                      fill: relocRes.valid
                        ? 'color-mix(in srgb, var(--color-teal-neon) 16%, var(--color-ink-900))'
                        : 'color-mix(in srgb, var(--color-rose-neon) 20%, var(--color-ink-900))',
                      stroke: relocRes.valid ? 'var(--color-teal-neon)' : 'var(--color-rose-neon)',
                    }}
                  />
                  <text x={193} y={84} textAnchor="middle" fontSize="15" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-50)' }}>&lt;</text>

                  {/* Trap branch */}
                  <line
                    x1={193}
                    y1={101}
                    x2={193}
                    y2={128}
                    strokeWidth={relocRes.valid ? 1.1 : 2.2}
                    strokeDasharray={relocRes.valid ? '3 3' : undefined}
                    markerEnd="url(#mmu-err)"
                    style={{ stroke: 'var(--color-rose-neon)', opacity: relocRes.valid ? 0.45 : 1 }}
                  />
                  <text x={208} y={118} fontSize="9.5" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-rose-neon)', opacity: relocRes.valid ? 0.5 : 1 }}>no</text>
                  <rect
                    x={116}
                    y={132}
                    width={154}
                    height={28}
                    rx={6}
                    strokeWidth={relocRes.valid ? 1 : 2}
                    style={{
                      fill: relocRes.valid ? 'var(--color-ink-900)' : 'color-mix(in srgb, var(--color-rose-neon) 22%, var(--color-ink-900))',
                      stroke: 'var(--color-rose-neon)',
                      opacity: relocRes.valid ? 0.45 : 1,
                    }}
                  />
                  <text x={193} y={150} textAnchor="middle" fontSize="9.5" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-rose-neon)', opacity: relocRes.valid ? 0.55 : 1 }}>
                    TRAP: addressing error
                  </text>

                  {/* Relocation register */}
                  <rect x={294} y={8} width={140} height={30} rx={6} strokeWidth={1.3} style={{ fill: 'var(--color-ink-900)', stroke: 'var(--color-amber-neon)' }} />
                  <text x={364} y={27} textAnchor="middle" fontSize="10" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-amber-neon)' }}>relocation = {reloc}</text>
                  <line x1={364} y1={38} x2={364} y2={58} strokeWidth={1.4} markerEnd="url(#mmu-arr)" style={{ stroke: 'var(--color-amber-neon)' }} />

                  {/* Adder + */}
                  <line
                    x1={215}
                    y1={79}
                    x2={338}
                    y2={79}
                    strokeWidth={relocRes.valid ? 2 : 1.1}
                    markerEnd="url(#mmu-arr)"
                    style={{ stroke: 'var(--color-teal-neon)', opacity: relocRes.valid ? 1 : 0.35 }}
                  />
                  <text x={275} y={71} textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" style={{ fill: 'var(--color-teal-neon)', opacity: relocRes.valid ? 1 : 0.4 }}>yes (L &lt; {relocLimit})</text>
                  <circle
                    cx={364}
                    cy={79}
                    r={20}
                    strokeWidth={relocRes.valid ? 2 : 1.2}
                    style={{
                      fill: relocRes.valid ? 'color-mix(in srgb, var(--color-cyan-neon) 16%, var(--color-ink-900))' : 'var(--color-ink-900)',
                      stroke: relocRes.valid ? 'var(--color-cyan-neon)' : 'var(--color-line)',
                      opacity: relocRes.valid ? 1 : 0.45,
                    }}
                  />
                  <text x={364} y={84} textAnchor="middle" fontSize="16" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-50)' }}>+</text>

                  {/* Physical Memory */}
                  <line
                    x1={384}
                    y1={79}
                    x2={458}
                    y2={79}
                    strokeWidth={relocRes.valid ? 2 : 1.1}
                    markerEnd="url(#mmu-arr)"
                    style={{ stroke: 'var(--color-teal-neon)', opacity: relocRes.valid ? 1 : 0.35 }}
                  />
                  <rect
                    x={464}
                    y={50}
                    width={122}
                    height={58}
                    rx={8}
                    strokeWidth={relocRes.valid ? 2 : 1.2}
                    style={{
                      fill: relocRes.valid ? 'color-mix(in srgb, var(--color-teal-neon) 14%, var(--color-ink-900))' : 'var(--color-ink-900)',
                      stroke: relocRes.valid ? 'var(--color-teal-neon)' : 'var(--color-line)',
                      opacity: relocRes.valid ? 1 : 0.45,
                    }}
                  />
                  <text x={525} y={74} textAnchor="middle" fontSize="10.5" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: 'var(--color-mist-100)' }}>Physical RAM</text>
                  <text x={525} y={94} textAnchor="middle" fontSize="11" fontWeight={700} fontFamily="var(--font-mono)" style={{ fill: relocRes.valid ? 'var(--color-teal-neon)' : 'var(--color-mist-500)' }}>
                    {relocRes.valid ? `P = ${relocRes.physical}` : 'blocked'}
                  </text>
                </svg>
              </div>

              <div className="rounded-xl border border-line bg-ink-850 p-3.5" aria-live="polite">
                <BilingualProse
                  text={
                    relocRes.valid
                      ? {
                          en: `**Legal access:** Logical \`${logical} < ${relocLimit}\` passes the limit check; the MMU adds the relocation register \`${reloc}\` → physical address **\`${relocRes.physical}\`**.`,
                          ar: `**وصول سليم:** العنوان المنطقي \`${logical} < ${relocLimit}\` يجتاز فحص الحد؛ ويضيف الـ MMU قيمة سجل الـ \`relocation\` (\`${reloc}\`) ليعطي العنوان الفيزيائي **\`${relocRes.physical}\`**.`,
                        }
                      : {
                          en: `**TRAP (Addressing Error):** Logical \`${logical} ≥ ${relocLimit}\` fails the strict \`< limit\` check (remember valid range is \`0 .. limit − 1\`). CPU traps to the OS immediately!`,
                          ar: `**خطأ عنونة (TRAP):** العنوان المنطقي \`${logical} ≥ ${relocLimit}\` يفشل في شرط \`< limit\` الصارم (النطاق المسموح هو \`0 .. limit − 1\`)، فيقاطع المعالج فورًا نحو نظام التشغيل!`,
                        }
                  }
                  className="text-[0.9rem]"
                />
              </div>
            </>
          ) : (
            <>
              <div className="flex flex-wrap items-center gap-2 text-[0.8rem]" dir="ltr">
                <span className="font-mono text-mist-400">CPU address probe:</span>
                {[280000, 300040, 350000, 420939, 420940].map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setPhysProbe(v)}
                    className={cn(
                      'rounded-md border px-2 py-0.5 font-mono text-[0.75rem]',
                      physProbe === v
                        ? 'border-amber-neon bg-amber-neon/15 font-bold text-mist-50'
                        : 'border-line bg-ink-900/70 text-mist-300 hover:border-cyan-neon/50',
                    )}
                  >
                    {v}
                  </button>
                ))}
              </div>
              <div className="grid gap-2.5 sm:grid-cols-3" dir="ltr">
                <div className="rounded-xl border border-line bg-ink-950/45 p-3">
                  <p className="font-mono text-[0.68rem] uppercase text-mist-500">Base Register</p>
                  <p className="mt-1 font-mono text-[1.1rem] font-bold text-cyan-neon">{base}</p>
                </div>
                <div className="rounded-xl border border-line bg-ink-950/45 p-3">
                  <p className="font-mono text-[0.68rem] uppercase text-mist-500">Limit Register</p>
                  <p className="mt-1 font-mono text-[1.1rem] font-bold text-violet-neon">{limit}</p>
                </div>
                <div className="rounded-xl border border-line bg-ink-950/45 p-3">
                  <p className="font-mono text-[0.68rem] uppercase text-mist-500">Legal Range</p>
                  <p className="mt-1 font-mono text-[0.92rem] font-bold text-teal-neon">[{base}, {end})</p>
                </div>
              </div>
              <div
                className={cn(
                  'rounded-xl border p-3.5',
                  baseRes.valid ? 'border-teal-neon/50 bg-teal-neon/[0.06]' : 'border-rose-neon/50 bg-rose-neon/[0.06]',
                )}
                aria-live="polite"
              >
                <BilingualProse
                  text={
                    baseRes.valid
                      ? {
                          en: `**Granted:** \`${physProbe} ≥ ${base}\` AND \`${physProbe} < ${end}\` — both hardware comparators succeed.`,
                          ar: `**مسموح:** العنوان \`${physProbe}\` يحقق \`≥ ${base}\` و \`< ${end}\` معًا، فتسمح الدائرة بالوصول للذاكرة.`,
                        }
                      : baseRes.reason === 'below-base'
                        ? {
                            en: `**Immediate TRAP (\`${physProbe} < base ${base}\`):** Hardware traps right at the first comparator — it NEVER proceeds to check the limit register!`,
                            ar: `**TRAP فوري (\`${physProbe} < base ${base}\`):** تفشل المقارنة الأولى فورًا وتطلق \`trap\` — ولا ينتقل المعالج أبدًا لفحص الـ \`limit register\`!`,
                          }
                        : {
                            en: `**TRAP (\`${physProbe} ≥ base + limit = ${end}\`):** Passed \`≥ base\`, but failed the strict upper bound \`< base + limit\`.`,
                            ar: `**TRAP (\`${physProbe} ≥ base + limit = ${end}\`):** اجتاز فحص الـ \`base\` لكنه فشل في الحد الأعلى الصارم \`< base + limit\`.`,
                          }
                  }
                  className="text-[0.9rem]"
                />
              </div>
            </>
          )}
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          <div className="grid gap-2 sm:grid-cols-3" role="radiogroup" aria-label="Address binding stages">
            {stages.map((item) => (
              <button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={stage === item.id}
                onClick={() => setStage(item.id)}
                className={cn(
                  'rounded-xl border px-3 py-2.5 text-left transition-all',
                  stage === item.id
                    ? 'border-cyan-neon bg-cyan-neon/12 text-mist-50'
                    : 'border-line bg-ink-850 text-mist-300 hover:border-cyan-neon/50',
                )}
              >
                <span className="block text-[0.84rem] font-semibold">{item.title}</span>
                {isArabic ? (
                  <span className="mt-0.5 block text-[0.74rem] text-mist-400" lang="ar" dir="rtl">
                    {item.ar}
                  </span>
                ) : null}
                <span className="mt-1.5 inline-block rounded bg-ink-950/70 px-1.5 py-0.5 font-mono text-[0.68rem] text-amber-neon">
                  {item.codeType}
                </span>
              </button>
            ))}
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2" dir="ltr">
            <div className="rounded-xl border border-line bg-ink-950/45 p-3">
              <p className="font-mono text-[0.68rem] uppercase text-mist-500">Logical vs Physical Addresses</p>
              <p className={cn('mt-1 font-display text-[1rem] font-bold', activeStage.sameAddr ? 'text-amber-neon' : 'text-teal-neon')}>
                {activeStage.sameAddr ? 'Identical (Logical == Physical)' : 'Different (Logical ≠ Physical via MMU)'}
              </p>
            </div>
            <div className="rounded-xl border border-line bg-ink-950/45 p-3">
              <p className="font-mono text-[0.68rem] uppercase text-mist-500">Swap to New Address / Compaction?</p>
              <p className={cn('mt-1 font-display text-[1rem] font-bold', activeStage.canMove ? 'text-teal-neon' : 'text-rose-neon')}>
                {activeStage.canMove ? 'Yes — relocate dynamically at runtime' : 'No — fixed once bound'}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-line bg-ink-850 p-3.5" aria-live="polite">
            <BilingualProse text={activeStage.summary} className="text-[0.9rem]" />
          </div>
        </div>
      )}
    </VisualFrame>
  )
}
