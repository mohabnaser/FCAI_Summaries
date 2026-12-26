import { useEffect, useMemo, useState, type KeyboardEvent } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Check,
  Eye,
  EyeOff,
  FileText,
  FlaskConical,
  Languages,
  Layers,
  Printer,
  RotateCcw,
  Search,
  Sparkles,
  X,
} from 'lucide-react'
import type { CheatSheetFormula, CheatSheetGroup } from '../data/cheatsheet'
import { chapters, chaptersById, getChapter, type ChapterBundle } from '../data/chapters'
import type { ChapterId, LText } from '../types'
import { NotFoundPage } from './NotFoundPage'
import { BilingualCell, RichText, hasDistinctArabic } from '../components/ui/Text'
import { useLanguage } from '../context/LanguageContext'
import { useActiveChapter } from '../lib/activeChapter'
import { osPath } from '../paths'

const CHAPTER_SEARCH_HINTS: Record<ChapterId | 'all', { placeholder: string; examples: string }> = {
  'chapter-1': {
    placeholder: 'Search Ch 1… e.g. kernel, DMA, dual mode, virtualization',
    examples: '“kernel”, “DMA”, “dual mode”, or “virtualization”',
  },
  'chapter-2': {
    placeholder: 'Search Ch 2… e.g. syscall, fork, microkernel, SYSGEN',
    examples: '“syscall”, “fork”, “microkernel”, or “policy”',
  },
  'chapter-3': {
    placeholder: 'Search Ch 3… e.g. PCB, context switch, IPC, RPC, pipes',
    examples: '“PCB”, “context switch”, “mailbox”, or “RPC”',
  },
  'chapter-5': {
    placeholder: 'Search Ch 5… e.g. Peterson, semaphore, deadlock, priority inversion',
    examples: '“Peterson”, “semaphore”, “deadlock”, or “philosophers”',
  },
  'chapter-6': {
    placeholder: 'Search Ch 6… e.g. SRTF, Round Robin, Little’s Law, aging',
    examples: '“SRTF”, “Round Robin”, “Little”, or “aging”',
  },
  'chapter-8': {
    placeholder: 'Search Ch 8… e.g. MMU, Best-fit, STLR, paging, TLB, inverted',
    examples: '“MMU”, “Best-fit”, “STLR”, “TLB”, or “inverted”',
  },
  'chapter-9': {
    placeholder: 'Search Ch 9… e.g. demand paging, COW, Belady, LRU, Clock, thrashing',
    examples: '“COW”, “Belady”, “LRU”, “Clock”, or “thrashing”',
  },
  all: {
    placeholder: 'Search all 7 chapters… e.g. DMA, fork, semaphore, SRTF, TLB, Belady',
    examples: '“DMA”, “fork”, “semaphore”, “TLB”, or “Belady”',
  },
}

function groupSearchText(group: CheatSheetGroup): string {
  const parts: string[] = [
    group.title,
    group.titleAr ?? '',
    group.subtitle,
    group.subtitleAr ?? '',
    group.examBadge ?? '',
  ]
  for (const formula of group.formulas ?? []) {
    parts.push(formula.expr, formula.label.en, formula.label.ar ?? '', formula.note?.en ?? '', formula.note?.ar ?? '')
  }
  for (const point of group.points ?? []) parts.push(point.en, point.ar ?? '')
  for (const trap of group.traps ?? []) parts.push(trap.en, trap.ar ?? '')
  if (group.table) {
    for (const h of group.table.headers) {
      if (typeof h === 'string') parts.push(h)
      else parts.push(h.en, h.ar ?? '')
    }
    for (const row of group.table.rows) {
      for (const cell of row) parts.push(cell.en, cell.ar ?? '')
    }
  }
  return parts.join(' ').toLowerCase()
}

/**
 * Groups cheat-sheet cards into explicit layout rows:
 * - `full` rows render as normal block flow (prevents Chromium print-grid pagination overlap).
 * - `pair` rows pair consecutive half-width cards side-by-side cleanly on desktop & A4 print.
 */
type BentoRow =
  | { kind: 'full'; key: string; group: CheatSheetGroup }
  | { kind: 'pair'; key: string; groups: CheatSheetGroup[] }

function chunkBentoRows(groups: CheatSheetGroup[]): BentoRow[] {
  const rows: BentoRow[] = []
  let pending: CheatSheetGroup[] = []

  const flushPending = () => {
    if (pending.length === 0) return
    if (pending.length === 1) {
      rows.push({ kind: 'pair', key: `row-${pending[0]!.id}`, groups: pending })
    } else {
      rows.push({ kind: 'pair', key: `row-${pending.map((g) => g.id).join('__')}`, groups: pending })
    }
    pending = []
  }

  for (const group of groups) {
    if (group.span === 'full') {
      flushPending()
      rows.push({ kind: 'full', key: `row-${group.id}`, group })
    } else {
      pending.push(group)
      if (pending.length === 2) flushPending()
    }
  }
  flushPending()
  return rows
}

/**
 * Splits a definition bullet such as `**Term:** explanation...` into a visible
 * active-recall prompt (`**Term:**`) and a blurrable answer (`explanation...`).
 */
function splitLeadPrompt(en: string): { prompt: string; answer: string } | null {
  const match = en.match(/^(\*\*[^*]+:\*\*\s*|\*\*[^*]+\*\*\s*(?:=|:|—|–)\s*)(.+)$/)
  if (!match) return null
  return { prompt: match[1]!, answer: match[2]! }
}

interface RevealControl {
  selfTest: boolean
  revealed: Set<string>
  toggleReveal: (key: string) => void
}

function BlurTarget({
  id,
  control,
  className = '',
  children,
}: {
  id: string
  control: RevealControl
  className?: string
  children: React.ReactNode
}) {
  const isRevealed = control.revealed.has(id)
  if (!control.selfTest) {
    return <span className={className}>{children}</span>
  }
  const onKeyDown = (event: KeyboardEvent<HTMLSpanElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      control.toggleReveal(id)
    }
  }
  return (
    <span
      role="button"
      tabIndex={0}
      aria-pressed={isRevealed}
      title={isRevealed ? 'Click to hide again' : 'Hover to peek · click to reveal'}
      className={`cs-blur-target ${className}`}
      data-revealed={isRevealed ? 'true' : 'false'}
      onClick={() => control.toggleReveal(id)}
      onKeyDown={onKeyDown}
    >
      {children}
    </span>
  )
}

function BilingualText({
  text,
  showArabic,
  compact = false,
}: {
  text: LText
  showArabic: boolean
  compact?: boolean
}) {
  const renderAr = showArabic && hasDistinctArabic(text)
  return (
    <span className="rich-inline block">
      <RichText text={text.en} />
      {renderAr ? (
        <span className={compact ? 'cs-ar cs-ar--compact' : 'cs-ar'} lang="ar" dir="rtl">
          <RichText text={text.ar!} rtl />
        </span>
      ) : null}
    </span>
  )
}

function FormulaStrip({
  formulas,
  groupId,
  showArabic,
  control,
}: {
  formulas: CheatSheetFormula[]
  groupId: string
  showArabic: boolean
  control: RevealControl
}) {
  return (
    <div className="cs-formula-grid">
      {formulas.map((formula, index) => {
        const key = `${groupId}-f-${index}`
        return (
          <div key={key} className="cs-formula-tile">
            <div className="cs-formula-label">
              <BilingualText text={formula.label} showArabic={showArabic} compact />
            </div>
            <BlurTarget id={key} control={control} className="block">
              <div className="cs-formula-expr">{formula.expr}</div>
              {formula.note ? (
                <div className="cs-formula-note">
                  <BilingualText text={formula.note} showArabic={showArabic} compact />
                </div>
              ) : null}
            </BlurTarget>
          </div>
        )
      })}
    </div>
  )
}

function CheatSheetCard({
  group,
  showArabic,
  control,
}: {
  group: CheatSheetGroup
  showArabic: boolean
  control: RevealControl
}) {
  const isFull = group.span === 'full'
  const tone = group.tone ?? 'cyan'

  return (
    <section
      id={`cheat-${group.id}`}
      data-tone={tone}
      className={`cs-card scroll-mt-24 ${isFull ? 'cs-group--full cs-card--full' : 'cs-card--half'}`}
      aria-labelledby={`cheat-${group.id}-title`}
    >
      <div className="cs-card-header">
        <div className="min-w-[13rem] flex-1">
          <p className="cs-card-eyebrow">{group.subtitle}</p>
          <h3 id={`cheat-${group.id}-title`} className="cs-card-title">
            {group.title}
          </h3>
          {showArabic && group.titleAr ? (
            <p className="cs-ar cs-ar--header" lang="ar" dir="rtl">
              <RichText text={group.titleAr} rtl />
              {group.subtitleAr ? (
                <span className="opacity-75">
                  {' · '}
                  <RichText text={group.subtitleAr} rtl />
                </span>
              ) : null}
            </p>
          ) : null}
        </div>
        {group.examBadge ? <span className="cs-card-badge">{group.examBadge}</span> : null}
      </div>

      <div className="cs-card-body">
        {group.formulas && group.formulas.length > 0 ? (
          <FormulaStrip
            formulas={group.formulas}
            groupId={group.id}
            showArabic={showArabic}
            control={control}
          />
        ) : null}

        {group.table ? (
          <div className="cs-table-wrap">
            <table className="cs-table">
              <thead>
                <tr>
                  {group.table.headers.map((header, hIndex) => (
                    <th key={`${typeof header === 'string' ? header : header.en}-${hIndex}`} scope="col">
                      {typeof header === 'string' ? (
                        header
                      ) : (
                        <span className="block">
                          <span>{header.en}</span>
                          {showArabic && hasDistinctArabic(header) ? (
                            <span className="table-header-ar" lang="ar" dir="rtl">
                              {header.ar}
                            </span>
                          ) : null}
                        </span>
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {group.table.rows.map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    {row.map((cell, cellIndex) => {
                      const cellKey = `${group.id}-r${rowIndex}-c${cellIndex}`
                      const cellContent = <BilingualCell text={cell} showArabic={showArabic} />
                      return (
                        <td key={cellIndex}>
                          {cellIndex === 0 ? (
                            cellContent
                          ) : (
                            <BlurTarget id={cellKey} control={control} className="block">
                              {cellContent}
                            </BlurTarget>
                          )}
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}

        {group.points && group.points.length > 0 ? (
          <ul className="cs-points">
            {group.points.map((point, index) => {
              const pointKey = `${group.id}-p-${index}`
              const split = control.selfTest ? splitLeadPrompt(point.en) : null
              const showAr = showArabic && hasDistinctArabic(point)

              return (
                <li key={pointKey} className="cs-point-item">
                  <span className="cs-point-dot" aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    {split ? (
                      <span className="rich-inline block">
                        <RichText text={split.prompt} />
                        <BlurTarget id={pointKey} control={control} className="inline">
                          <RichText text={split.answer} />
                          {showAr ? (
                            <span className="cs-ar" lang="ar" dir="rtl">
                              <RichText text={point.ar!} rtl />
                            </span>
                          ) : null}
                        </BlurTarget>
                      </span>
                    ) : (
                      <BlurTarget id={pointKey} control={control} className="block">
                        <BilingualText text={point} showArabic={showArabic} />
                      </BlurTarget>
                    )}
                  </div>
                </li>
              )
            })}
          </ul>
        ) : null}

        {group.traps && group.traps.length > 0 ? (
          <div className="cs-group-trap">
            <p className="cs-group-trap-label">
              <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
              {showArabic ? 'Key Distinction · تمييز مهم' : 'Key Distinction'}
            </p>
            <ul className="space-y-1.5">
              {group.traps.map((trap, index) => (
                <li key={index}>
                  <BlurTarget id={`${group.id}-t-${index}`} control={control} className="block">
                    <BilingualText text={trap} showArabic={showArabic} compact />
                  </BlurTarget>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  )
}

function ChapterSheetSection({
  chapter,
  filteredGroups,
  showTraps,
  showArabic,
  control,
  multiChapter,
}: {
  chapter: ChapterBundle
  filteredGroups: CheatSheetGroup[]
  showTraps: boolean
  showArabic: boolean
  control: RevealControl
  multiChapter: boolean
}) {
  const { meta, sections } = chapter
  const { traps } = chapter.cheatSheet
  const formulaCount = chapter.cheatSheet.groups.reduce((sum, g) => sum + (g.formulas?.length ?? 0), 0)
  const bentoRows = useMemo(() => chunkBentoRows(filteredGroups), [filteredGroups])

  return (
    <article
      id={`ch-${meta.id}`}
      className="cs-chapter-section scroll-mt-24"
      aria-labelledby={`ch-heading-${meta.id}`}
    >
      <header className="cs-chapter-band">
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between">
          <div className="min-w-0 flex-1 sm:min-w-[16rem]">
            <p className="eyebrow">
              Chapter {Number(meta.number)} · {meta.shortTitle}
            </p>
            {multiChapter ? (
              <h2
                id={`ch-heading-${meta.id}`}
                className="mt-1 font-display text-xl font-semibold tracking-tight text-mist-50 sm:text-2xl"
              >
                {meta.title}
              </h2>
            ) : (
              <h1 id={`ch-heading-${meta.id}`} className="section-title mt-1">
                {meta.title} — Cheat Sheet
              </h1>
            )}
            <p className="mt-1.5 max-w-3xl text-[0.92rem] leading-relaxed text-mist-300">
              {meta.subtitle}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5 font-mono text-[0.72rem]">
            <span className="badge badge-cyan">{chapter.cheatSheet.groups.length} groups</span>
            <span className="badge badge-amber">{traps.length} pitfalls</span>
            {formulaCount > 0 ? <span className="badge badge-teal">{formulaCount} formulas</span> : null}
          </div>
        </div>

        <nav
          aria-label={`Chapter ${Number(meta.number)} teaching sections`}
          className="cs-section-pills no-print"
        >
          <span className="inline-flex items-center gap-1 pr-1 font-mono text-[0.68rem] uppercase tracking-wider text-mist-500">
            <BookOpen className="h-3.5 w-3.5 text-cyan-neon" aria-hidden="true" />
            Sections:
          </span>
          {sections.map((section) => (
            <Link
              key={section.id}
              to={osPath(`/section/${section.id}`)}
              className="cs-section-pill"
              title={`Open section: ${section.title}`}
            >
              <span className="font-mono text-[0.66rem] text-cyan-neon">
                {String(section.order).padStart(2, '0')}
              </span>
              <span>{section.shortTitle}</span>
            </Link>
          ))}
        </nav>
      </header>

      {showTraps && traps.length > 0 ? (
        <section className="cs-traps-strip" aria-labelledby={`traps-heading-${meta.id}`}>
          <div className="cs-traps-header flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 flex-none items-center justify-center rounded-lg border border-amber-neon/35 bg-amber-neon/10 text-amber-neon">
                <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="cs-traps-eyebrow font-mono text-[0.68rem] font-semibold uppercase tracking-[0.13em] text-amber-neon">
                  Key distinctions · Chapter {Number(meta.number)}
                </p>
                <h2
                  id={`traps-heading-${meta.id}`}
                  className="mt-0.5 font-display text-base font-semibold text-mist-50 sm:text-[1.06rem]"
                >
                  Top {traps.length} Common Pitfalls to Keep Sharp
                </h2>
              </div>
            </div>
            {showArabic ? (
              <p className="cs-ar !mt-0 text-[0.86rem] text-amber-200/90" lang="ar" dir="rtl">
                أهم {traps.length} فروقات دقيقة ومغالطات شائعة في هذا الشابتر
              </p>
            ) : null}
          </div>

          <ul className="cs-traps-grid">
            {traps.map((trap, index) => (
              <li key={index} className="cs-trap-item">
                <span className="cs-trap-num" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="min-w-0 flex-1">
                  <BlurTarget id={`${meta.id}-htrap-${index}`} control={control} className="block">
                    <BilingualText text={trap} showArabic={showArabic} compact />
                  </BlurTarget>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <div className="cs-bento-rows">
        {bentoRows.map((row) =>
          row.kind === 'full' ? (
            <div key={row.key} className="cs-row-full">
              <CheatSheetCard group={row.group} showArabic={showArabic} control={control} />
            </div>
          ) : (
            <div
              key={row.key}
              className={row.groups.length === 1 ? 'cs-row-full' : 'cs-row-pair'}
            >
              {row.groups.map((group) => (
                <CheatSheetCard
                  key={group.id}
                  group={group}
                  showArabic={showArabic}
                  control={control}
                />
              ))}
            </div>
          ),
        )}
      </div>
    </article>
  )
}

export function CheatSheetPage({ allChapters = false }: { allChapters?: boolean }) {
  const { chapterId = '' } = useParams()
  const activeChapter = useActiveChapter()
  const known = allChapters || chaptersById.has(chapterId as ChapterId)
  const singleChapter = getChapter(allChapters ? activeChapter.meta.id : chapterId)

  const { isArabic, setLang } = useLanguage()
  const [query, setQuery] = useState('')
  const [selfTest, setSelfTest] = useState(false)
  const [revealed, setRevealed] = useState<Set<string>>(() => new Set())
  const [printWarn, setPrintWarn] = useState(false)
  const [selectedChapters, setSelectedChapters] = useState<Set<ChapterId>>(
    () => new Set(chapters.map((c) => c.meta.id)),
  )

  useEffect(() => {
    if (!allChapters) return
    const previous = document.title
    document.title = 'Full Final Cheat Sheet · All Chapters · OS Atlas'
    return () => {
      document.title = previous
    }
  }, [allChapters])

  useEffect(() => {
    setQuery('')
    setPrintWarn(false)
    setRevealed(new Set())
  }, [allChapters, chapterId])

  const targetChapters = useMemo(() => {
    if (!allChapters) return [singleChapter]
    const chosen = chapters.filter((c) => selectedChapters.has(c.meta.id))
    return chosen.length > 0 ? chosen : chapters
  }, [allChapters, singleChapter, selectedChapters])

  const needle = query.trim().toLowerCase()

  const chaptersWithFilteredGroups = useMemo(() => {
    return targetChapters
      .map((chapter) => {
        const groups = needle
          ? chapter.cheatSheet.groups.filter((g) => groupSearchText(g).includes(needle))
          : chapter.cheatSheet.groups
        return { chapter, groups }
      })
      .filter(({ groups }) => !needle || groups.length > 0)
  }, [targetChapters, needle])

  const totalGroupsAvailable = useMemo(
    () => targetChapters.reduce((sum, c) => sum + c.cheatSheet.groups.length, 0),
    [targetChapters],
  )
  const totalGroupsShown = useMemo(
    () => chaptersWithFilteredGroups.reduce((sum, entry) => sum + entry.groups.length, 0),
    [chaptersWithFilteredGroups],
  )
  const totalTraps = useMemo(
    () => targetChapters.reduce((sum, c) => sum + c.cheatSheet.traps.length, 0),
    [targetChapters],
  )
  const totalFormulas = useMemo(
    () =>
      targetChapters.reduce(
        (sum, c) => sum + c.cheatSheet.groups.reduce((acc, g) => acc + (g.formulas?.length ?? 0), 0),
        0,
      ),
    [targetChapters],
  )

  if (!known) return <NotFoundPage />

  const searchHints = allChapters
    ? CHAPTER_SEARCH_HINTS.all
    : CHAPTER_SEARCH_HINTS[singleChapter.meta.id]

  const toggleReveal = (key: string) => {
    setRevealed((prev) => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }

  const toggleSelfTest = () => {
    setSelfTest((current) => {
      if (current) setRevealed(new Set())
      return !current
    })
  }

  const toggleChapterFilter = (id: ChapterId) => {
    setSelectedChapters((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        if (next.size > 1) next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  const selectAllChapters = () => {
    setSelectedChapters(new Set(chapters.map((c) => c.meta.id)))
  }

  const triggerPrint = () => {
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        window.print()
      })
    })
  }

  const handlePrintClick = () => {
    if (needle.length > 0) {
      setPrintWarn(true)
      return
    }
    triggerPrint()
  }

  const handleClearAndPrint = () => {
    setQuery('')
    setPrintWarn(false)
    triggerPrint()
  }

  const handlePrintFiltered = () => {
    setPrintWarn(false)
    triggerPrint()
  }

  const revealControl: RevealControl = {
    selfTest,
    revealed,
    toggleReveal,
  }

  const printScopeLabel = allChapters
    ? targetChapters.length === chapters.length
      ? 'Complete Final Pack · Ch 1, 2, 3, 5 & 6'
      : `Custom Final Pack · ${targetChapters.map((c) => `Ch ${Number(c.meta.number)}`).join(', ')}`
    : `Chapter ${Number(singleChapter.meta.number)}: ${singleChapter.meta.title}`

  return (
    <div
      className="fade-up print-area cs-sheet"
      data-scope={allChapters ? 'all' : 'single'}
      data-print-lang={isArabic ? 'bilingual' : 'en'}
      data-self-test={selfTest ? 'true' : 'false'}
    >
      {/* Official A4 Print-Only Header Banner */}
      <div className="cs-print-header print-only" aria-hidden="true">
        <div>
          <p className="cs-print-brand">
            FCAI · Cairo University · Operating Systems (CS341)
          </p>
          <p className="cs-print-title">Final Exam Cheat Sheet — {printScopeLabel}</p>
        </div>
        <div className="cs-print-meta">
          <span className="cs-print-pill">
            {isArabic ? 'Bilingual Edition · EN + عربي' : 'English Edition'}
          </span>
          <p className="mt-1">Silberschatz 9e · OS Atlas</p>
        </div>
      </div>

      {/* ─── Cheat Sheet Studio Control Deck (Screen Only) ─── */}
      <section className="cs-studio-bar no-print" aria-label="Cheat sheet studio controls">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Scope & Chapter Switcher */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-mist-400">
              <Layers className="h-3.5 w-3.5 text-cyan-neon" aria-hidden="true" />
              Scope
            </span>
            <div className="cs-segmented" role="navigation" aria-label="Cheat sheet scope">
              {chapters.map((entry) => {
                const isActive = !allChapters && entry.meta.id === singleChapter.meta.id
                return (
                  <Link
                    key={entry.meta.id}
                    to={`${entry.path}/cheat-sheet`}
                    className="cs-seg-btn"
                    data-active={isActive ? 'true' : 'false'}
                    aria-current={isActive ? 'page' : undefined}
                    title={`Chapter ${Number(entry.meta.number)}: ${entry.meta.title}`}
                  >
                    Ch {Number(entry.meta.number)}
                  </Link>
                )
              })}
              <Link
                to={osPath('/cheat-sheet/all')}
                className="cs-seg-btn cs-seg-btn--all"
                data-active={allChapters ? 'true' : 'false'}
                aria-current={allChapters ? 'page' : undefined}
                title="All 5 Chapters — Full Final Sheet"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                All Chapters · Full Final
              </Link>
            </div>
          </div>

          {/* Language, Self-Test Blur, and Export PDF Actions */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="cs-segmented" role="group" aria-label="Sheet and PDF language mode">
              <button
                type="button"
                className="cs-seg-btn"
                data-active={!isArabic ? 'true' : 'false'}
                onClick={() => setLang('en')}
              >
                <Languages className="h-3.5 w-3.5" aria-hidden="true" />
                English Only
              </button>
              <button
                type="button"
                className="cs-seg-btn"
                data-active={isArabic ? 'true' : 'false'}
                onClick={() => setLang('ar')}
              >
                Bilingual EN + عربي
              </button>
            </div>

            <button
              type="button"
              className="cs-recall-btn"
              aria-pressed={selfTest}
              onClick={toggleSelfTest}
              title="Blur definitions, formulas and table answers to quiz yourself"
            >
              {selfTest ? (
                <Eye className="h-4 w-4 text-violet-neon" aria-hidden="true" />
              ) : (
                <EyeOff className="h-4 w-4 text-mist-400" aria-hidden="true" />
              )}
              <span>{selfTest ? 'Self-Test: ON' : 'Self-Test Blur'}</span>
            </button>

            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={handlePrintClick}
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>Export A4 PDF</span>
            </button>
          </div>
        </div>

        {/* All-Chapters Master Summary + Custom Chapter Selector */}
        {allChapters ? (
          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 border-t border-line-soft/80 pt-3.5">
            <div>
              <h1 className="font-display text-xl font-semibold tracking-tight text-mist-50 sm:text-2xl">
                Full Final-Exam Cheat Sheet
              </h1>
              <p className="mt-0.5 text-[0.84rem] text-mist-400">
                {totalGroupsAvailable} revision groups · {totalTraps} key pitfalls · {totalFormulas}{' '}
                formulas · prints cleanly with each chapter on a fresh A4 page.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Include chapters in view and PDF">
              <button
                type="button"
                onClick={selectAllChapters}
                className={`rounded-md border px-2.5 py-1 font-mono text-[0.72rem] font-semibold transition-colors ${
                  selectedChapters.size === chapters.length
                    ? 'border-cyan-neon/50 bg-cyan-neon/15 text-mist-50'
                    : 'border-line-soft bg-ink-950/45 text-mist-400 hover:text-mist-100'
                }`}
              >
                All 5
              </button>
              {chapters.map((entry) => {
                const included = selectedChapters.has(entry.meta.id)
                return (
                  <button
                    key={entry.meta.id}
                    type="button"
                    aria-pressed={included}
                    onClick={() => toggleChapterFilter(entry.meta.id)}
                    className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-[0.75rem] font-medium transition-colors ${
                      included
                        ? 'border-teal-neon/45 bg-teal-neon/12 text-mist-100'
                        : 'border-line-soft bg-ink-950/35 text-mist-500 hover:text-mist-200'
                    }`}
                  >
                    {included ? <Check className="h-3 w-3 text-teal-neon" aria-hidden="true" /> : null}
                    Ch {Number(entry.meta.number)} · {entry.meta.shortTitle}
                  </button>
                )
              })}
            </div>
          </div>
        ) : null}

        {/* Search + Self-Test Status Row */}
        <div className="mt-3.5 flex flex-wrap items-end justify-between gap-3 border-t border-line-soft/80 pt-3.5">
          <div className="w-full max-w-lg flex-1">
            <label htmlFor="cheat-search" className="mb-1 block text-[0.72rem] font-medium text-mist-400">
              Filter revision groups, formulas, tables &amp; key distinctions
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-mist-500"
                aria-hidden="true"
              />
              <input
                id="cheat-search"
                type="search"
                className="field !py-2 pl-9 pr-9 text-[0.86rem]"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value)
                  if (printWarn) setPrintWarn(false)
                }}
                placeholder={searchHints.placeholder}
                autoComplete="off"
              />
              {query ? (
                <button
                  type="button"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-mist-400 hover:text-mist-50"
                  onClick={() => {
                    setQuery('')
                    setPrintWarn(false)
                  }}
                  aria-label="Clear search"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ) : null}
            </div>
            <p className="mt-1 text-[0.72rem] text-mist-500" role="status" aria-live="polite">
              {needle
                ? `Showing ${totalGroupsShown} of ${totalGroupsAvailable} revision groups matching “${query.trim()}”.`
                : `Showing all ${totalGroupsAvailable} revision groups · Print tip: A4 Portrait · Background graphics ON.`}
            </p>
          </div>

          {selfTest ? (
            <div className="flex flex-wrap items-center gap-2 rounded-lg border border-violet-neon/35 bg-violet-neon/10 px-3 py-2 text-[0.78rem] text-mist-200">
              <FlaskConical className="h-4 w-4 text-violet-neon" aria-hidden="true" />
              <span>
                <strong>Active Recall:</strong> hover to peek, click to reveal ({revealed.size} unlocked)
              </span>
              {revealed.size > 0 ? (
                <button
                  type="button"
                  onClick={() => setRevealed(new Set())}
                  className="inline-flex items-center gap-1 rounded border border-violet-neon/40 bg-ink-950/60 px-2 py-0.5 text-[0.72rem] font-semibold text-mist-100 hover:border-violet-neon"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  Hide all
                </button>
              ) : null}
            </div>
          ) : null}
        </div>

        {/* Smart Print Guard Alert when Search Filter is Active */}
        {printWarn ? (
          <div
            role="alert"
            className="mt-3 flex flex-wrap items-center justify-between gap-2.5 rounded-lg border border-amber-neon/45 bg-amber-neon/10 px-3.5 py-2.5 text-[0.82rem] text-mist-100"
          >
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 flex-none text-amber-neon" aria-hidden="true" />
              <span>
                Search filter <strong>“{query.trim()}”</strong> is active (showing {totalGroupsShown} of{' '}
                {totalGroupsAvailable} groups). Clear it before exporting the full A4 PDF?
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button type="button" className="btn btn-primary btn-sm" onClick={handleClearAndPrint}>
                Clear search &amp; Print All
              </button>
              {totalGroupsShown > 0 ? (
                <button type="button" className="btn btn-secondary btn-sm" onClick={handlePrintFiltered}>
                  Print filtered ({totalGroupsShown})
                </button>
              ) : null}
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setPrintWarn(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        ) : null}

        {/* Quick Group / Chapter Jump Chips */}
        {!needle ? (
          <nav
            className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-line-soft/65 pt-2.5"
            aria-label={allChapters ? 'Jump to chapter' : 'Jump to revision group'}
          >
            <span className="inline-flex items-center gap-1 pr-1 font-mono text-[0.66rem] uppercase tracking-wider text-mist-500">
              <Sparkles className="h-3 w-3 text-cyan-neon" aria-hidden="true" />
              Jump:
            </span>
            {allChapters
              ? targetChapters.map((entry) => (
                  <a
                    key={entry.meta.id}
                    href={`#ch-${entry.meta.id}`}
                    className="rounded-md border border-line-soft bg-ink-950/45 px-2.5 py-1 text-[0.73rem] text-mist-300 transition-colors hover:border-cyan-neon/40 hover:text-mist-50"
                  >
                    Ch {Number(entry.meta.number)}: {entry.meta.shortTitle}
                  </a>
                ))
              : singleChapter.cheatSheet.groups.map((group) => (
                  <a
                    key={group.id}
                    href={`#cheat-${group.id}`}
                    className="rounded-md border border-line-soft bg-ink-950/45 px-2.5 py-1 text-[0.73rem] text-mist-300 transition-colors hover:border-cyan-neon/40 hover:text-mist-50"
                  >
                    {group.title}
                  </a>
                ))}
          </nav>
        ) : null}
      </section>

      {/* ─── Main Printable Cheat Sheet Body ─── */}
      {chaptersWithFilteredGroups.length === 0 ? (
        <section className="panel p-8 text-center">
          <Search className="mx-auto h-6 w-6 text-mist-500" aria-hidden="true" />
          <h2 className="mt-2 font-display text-base font-semibold text-mist-100">
            No matching revision group
          </h2>
          <p className="mt-1 text-sm text-mist-400">
            Try a broader term such as {searchHints.examples}.
          </p>
          <button
            type="button"
            className="btn btn-secondary btn-sm mt-3"
            onClick={() => {
              setQuery('')
              setPrintWarn(false)
            }}
          >
            Clear search
          </button>
        </section>
      ) : (
        chaptersWithFilteredGroups.map(({ chapter, groups }) => (
          <ChapterSheetSection
            key={chapter.meta.id}
            chapter={chapter}
            filteredGroups={groups}
            showTraps={!needle}
            showArabic={isArabic}
            control={revealControl}
            multiChapter={allChapters}
          />
        ))
      )}

      {/* ─── Bottom Revision Action Bar (Screen Only) ─── */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line-soft bg-ink-900/45 px-4 py-3 text-[0.82rem] text-mist-400">
        <span>
          Ready to stress-test recall? Use <strong>Self-Test Blur</strong> above or jump straight into past final-exam questions.
        </span>
        <div className="flex flex-wrap items-center gap-4">
          {!allChapters ? (
            <Link to={osPath('/cheat-sheet/all')} className="link-arrow shrink-0">
              Open All-Chapters Final Sheet
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          ) : null}
          <Link to={`${singleChapter.path}/assessment`} className="link-arrow shrink-0">
            Chapter {Number(singleChapter.meta.number)} Final Assessment
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  )
}
