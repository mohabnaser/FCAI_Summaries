import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  BookOpen,
  CornerDownLeft,
  FileText,
  GraduationCap,
  Search,
  Sigma,
  X,
} from 'lucide-react'
import { ALL_LESSONS } from '../data/chapters'
import { PAST_EXAMS } from '../data/exams'
import { TEXTBOOK_EXERCISES } from '../data/exams/textbookExercises'
import { FORMULAS } from '../data/formulas'
import { TOPIC_LABEL, TOPIC_MAP } from '../types'
import { archPath } from '../paths'
import { BiDiText } from './BiDiText'
import { Badge, type BadgeTone } from './UI'

type GroupKey = 'lessons' | 'exams' | 'textbook' | 'formulas'

interface RawSearchItem {
  id: string
  group: GroupKey
  title: string
  subtitle: string
  badge: string
  badgeTone: BadgeTone
  to: string
  searchPrimary: string
  searchSecondary: string
  featuredRank?: number
}

interface IndexedSearchItem extends RawSearchItem {
  flatIndex: number
}

interface SearchSection {
  key: GroupKey
  label: string
  tone: BadgeTone
  items: IndexedSearchItem[]
}

const GROUP_META: { key: GroupKey; label: string; tone: BadgeTone }[] = [
  { key: 'lessons', label: 'Lessons', tone: 'blue' },
  { key: 'exams', label: 'Past Exam Questions', tone: 'violet' },
  { key: 'textbook', label: 'Textbook Exercises', tone: 'emerald' },
  { key: 'formulas', label: 'Formulas', tone: 'amber' },
]

function normalizeSearch(value: string): string {
  return value
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/`/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function truncateText(text: string, maxLen = 96): string {
  const oneLine = text.replace(/\s+/g, ' ').trim()
  if (oneLine.length <= maxLen) return oneLine
  return oneLine.slice(0, maxLen).trimEnd() + '…'
}

function GroupIcon({ group }: { group: GroupKey }) {
  switch (group) {
    case 'lessons':
      return <BookOpen size={16} aria-hidden />
    case 'exams':
      return <FileText size={16} aria-hidden />
    case 'textbook':
      return <GraduationCap size={16} aria-hidden />
    case 'formulas':
      return <Sigma size={16} aria-hidden />
  }
}

export function SearchPalette({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  if (!open) return null
  return <SearchPaletteDialog onClose={onClose} />
}

function SearchPaletteDialog({ onClose }: { onClose: () => void }) {
  const navigate = useNavigate()
  const inputRef = useRef<HTMLInputElement>(null)
  const itemRefs = useRef<Record<number, HTMLButtonElement | null>>({})
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)

  const corpus = useMemo<RawSearchItem[]>(() => {
    const items: RawSearchItem[] = []

    // 1. Lessons (all syllabus chapters)
    for (const lesson of ALL_LESSONS) {
      const conceptBits: string[] = []
      for (const block of lesson.blocks) {
        if (block.kind === 'concept') {
          conceptBits.push(block.title, block.titleEn ?? '', block.intuition)
          if (block.keyTerms) {
            for (const kt of block.keyTerms) {
              conceptBits.push(kt.term, kt.meaning)
            }
          }
        } else if (block.kind === 'formula') {
          conceptBits.push(block.title, block.meaning)
        } else if (block.kind === 'example') {
          conceptBits.push(block.title, block.source ?? '')
        } else if (block.kind === 'pipeline') {
          conceptBits.push(block.title, block.caption ?? '')
        }
      }

      const topicInfo = TOPIC_MAP[lesson.topic]
      const isFeatured =
        lesson.id === 'c4-07-exam-playbook'
          ? 1
          : lesson.id === 'c2-07-sync-ll-sc'
            ? 2
            : lesson.id === 'c1-03-performance'
              ? 3
              : lesson.id === 'c4-05-forwarding'
                ? 4
                : undefined

      items.push({
        id: `lesson-${lesson.id}`,
        group: 'lessons',
        title: lesson.titleEn || lesson.title,
        subtitle: truncateText(lesson.summary, 100),
        badge: `Ch ${lesson.chapter} · Lesson ${lesson.order}`,
        badgeTone: 'blue',
        to: archPath(`/lesson/${lesson.id}`),
        searchPrimary: normalizeSearch(
          [
            lesson.title,
            lesson.titleEn,
            `شابتر ${lesson.chapter}`,
            `chapter ${lesson.chapter}`,
            topicInfo?.labelAr ?? '',
            topicInfo?.labelEn ?? '',
            ...lesson.examBadges,
          ].join(' '),
        ),
        searchSecondary: normalizeSearch(
          [
            lesson.summary,
            ...lesson.keyTakeaways,
            ...lesson.sections.map((s) => `${s.section} ${s.pages} ${s.note ?? ''}`),
            ...conceptBits,
          ].join(' '),
        ),
        featuredRank: isFeatured,
      })
    }

    // 2. Past Exams (all 7 exams + every question)
    for (const exam of PAST_EXAMS) {
      for (const q of exam.questions) {
        const topicInfo = TOPIC_MAP[q.topic]
        const isMidterm = exam.id === 'midterm-2026'
        const featuredRank =
          q.id === 'mid2026-q1a'
            ? 1
            : q.id === 'mid2026-q3'
              ? 2
              : q.id === 'mid2026-q4'
                ? 3
                : undefined

        items.push({
          id: `exam-${q.id}`,
          group: 'exams',
          title: `${q.examTag} · ${q.label} — ${topicInfo?.labelEn ?? TOPIC_LABEL[q.topic]}`,
          subtitle: truncateText(q.prompt, 100),
          badge: q.scope === 'out' ? 'Out of Scope' : `${q.marks} ${q.marks === 1 ? 'mark' : 'marks'}`,
          badgeTone: q.scope === 'out' ? 'default' : isMidterm ? 'rose' : 'violet',
          to: archPath(`/exam/${exam.id}#${q.id}`),
          searchPrimary: normalizeSearch(
            [
              exam.title,
              q.examTag,
              q.label,
              String(q.year),
              TOPIC_LABEL[q.topic],
              topicInfo?.labelEn ?? '',
              exam.kind === 'midterm' ? 'ميدترم midterm نوفمبر 2026' : 'فاينل final',
            ].join(' '),
          ),
          searchSecondary: normalizeSearch(
            [q.prompt, q.answerAr, q.modelAnswer, q.sourceNote ?? '', q.code ?? ''].join(' '),
          ),
          featuredRank,
        })
      }
    }

    // 3. Textbook Exercises
    for (const ex of TEXTBOOK_EXERCISES) {
      const topicInfo = TOPIC_MAP[ex.topic]
      const featuredRank = ex.id === 'ex-1-6' ? 1 : ex.id === 'ex-2-36' ? 2 : undefined

      items.push({
        id: `tb-${ex.id}`,
        group: 'textbook',
        title: `${ex.ref} (${ex.section}) — ${ex.title}`,
        subtitle: truncateText(ex.whyImportant || ex.prompt, 100),
        badge: `Ch ${ex.chapter} · Textbook`,
        badgeTone: 'emerald',
        to: archPath(`/exams?tab=textbook&q=${ex.id}`),
        searchPrimary: normalizeSearch(
          [
            ex.ref,
            ex.title,
            ex.section,
            `شابتر ${ex.chapter}`,
            TOPIC_LABEL[ex.topic],
            topicInfo?.labelEn ?? '',
            'patterson hennessy كتاب تمرين exercise',
          ].join(' '),
        ),
        searchSecondary: normalizeSearch(
          [ex.whyImportant, ex.prompt, ex.modelAnswer, ex.trap ?? ''].join(' '),
        ),
        featuredRank,
      })
    }

    // 4. Formulas
    for (const f of FORMULAS) {
      const featuredRank =
        f.id === 'cpu-time'
          ? 1
          : f.id === 'amdahl-ceiling'
            ? 2
            : f.id === 'f-pipe-cycles'
              ? 3
              : undefined

      items.push({
        id: `formula-${f.id}`,
        group: 'formulas',
        title: f.titleEn || f.title,
        subtitle: truncateText(f.whenToUse, 100),
        badge: `Formula · Ch ${f.chapter}`,
        badgeTone: 'amber',
        to: archPath(`/reference?tab=formulas&highlight=${f.id}`),
        searchPrimary: normalizeSearch(
          [f.title, f.titleEn, f.category, `شابتر ${f.chapter}`, 'قانون معادلة formula'].join(' '),
        ),
        searchSecondary: normalizeSearch(
          [
            f.latex,
            f.whenToUse,
            f.example ?? '',
            f.trap ?? '',
            ...f.variables.map((v) => `${v.sym} ${v.desc}`),
          ].join(' '),
        ),
        featuredRank,
      })
    }

    return items
  }, [])

  // Build ONE unified grouped + flatResults structure in exact visual order
  const { sections, flatResults } = useMemo<{
    sections: SearchSection[]
    flatResults: IndexedSearchItem[]
  }>(() => {
    const qNorm = normalizeSearch(query)
    const tokens = qNorm ? qNorm.split(' ').filter(Boolean) : []

    const grouped: Record<GroupKey, RawSearchItem[]> = {
      lessons: [],
      exams: [],
      textbook: [],
      formulas: [],
    }

    if (tokens.length === 0) {
      // Curated quick picks in exact group order
      for (const grp of GROUP_META) {
        grouped[grp.key] = corpus
          .filter((item) => item.group === grp.key && item.featuredRank !== undefined)
          .sort((a, b) => (a.featuredRank ?? 99) - (b.featuredRank ?? 99))
      }
      // Guarantee at least 2 textbook items even if IDs differ
      if (grouped.textbook.length === 0) {
        grouped.textbook = corpus.filter((item) => item.group === 'textbook').slice(0, 2)
      }
    } else {
      const scoredByGroup: Record<GroupKey, { item: RawSearchItem; score: number }[]> = {
        lessons: [],
        exams: [],
        textbook: [],
        formulas: [],
      }

      for (const item of corpus) {
        const combined = `${item.searchPrimary} ${item.searchSecondary}`
        const allMatch = tokens.every((tok) => combined.includes(tok))
        if (!allMatch) continue

        let score = 0
        if (item.searchPrimary.includes(qNorm)) score += 30
        for (const tok of tokens) {
          if (item.searchPrimary.includes(tok)) score += 10
          else if (item.searchSecondary.includes(tok)) score += 3
        }
        if (item.featuredRank !== undefined) score += 2
        scoredByGroup[item.group].push({ item, score })
      }

      for (const grp of GROUP_META) {
        grouped[grp.key] = scoredByGroup[grp.key]
          .sort((a, b) => b.score - a.score)
          .slice(0, 6)
          .map((entry) => entry.item)
      }
    }

    const flat: IndexedSearchItem[] = []
    const builtSections: SearchSection[] = []

    for (const grp of GROUP_META) {
      const list = grouped[grp.key]
      if (list.length === 0) continue
      const indexedItems: IndexedSearchItem[] = list.map((item) => {
        const flatIndex = flat.length
        const indexed: IndexedSearchItem = { ...item, flatIndex }
        flat.push(indexed)
        return indexed
      })
      builtSections.push({
        key: grp.key,
        label: grp.label,
        tone: grp.tone,
        items: indexedItems,
      })
    }

    return { sections: builtSections, flatResults: flat }
  }, [corpus, query])

  // Focus input when dialog mounts
  useEffect(() => {
    const timer = window.setTimeout(() => {
      inputRef.current?.focus()
    }, 15)
    return () => window.clearTimeout(timer)
  }, [])

  // Scroll highlighted result smoothly into view during keyboard navigation
  useEffect(() => {
    itemRefs.current[activeIndex]?.scrollIntoView({ block: 'nearest' })
  }, [activeIndex])

  function selectItem(item: IndexedSearchItem) {
    onClose()
    navigate(item.to)
  }

  function handleQueryChange(nextValue: string) {
    setQuery(nextValue)
    setActiveIndex(0)
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Escape') {
      e.preventDefault()
      onClose()
      return
    }
    if (flatResults.length === 0) return

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((prev) => (prev + 1) % flatResults.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((prev) => (prev - 1 + flatResults.length) % flatResults.length)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      const target = flatResults[activeIndex]
      if (target) selectItem(target)
    }
  }

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Global search"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="palette-input-row">
          <Search size={19} style={{ color: 'var(--accent)', flexShrink: 0 }} aria-hidden />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search lessons, formulas, past exams, textbook exercises..."
            aria-label="Search CS331 content"
          />
          {query && (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              style={{ padding: '4px 8px' }}
              onClick={() => {
                handleQueryChange('')
                inputRef.current?.focus()
              }}
              aria-label="Clear search"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            className="icon-btn"
            style={{ width: 34, height: 34 }}
            onClick={onClose}
            aria-label="Close search"
          >
            <X size={17} aria-hidden />
          </button>
        </div>

        <div className="palette-results" role="listbox" aria-label="Search results">
          {flatResults.length === 0 ? (
            <div style={{ padding: '32px 16px', textAlign: 'center' }}>
              <p style={{ fontWeight: 600, marginBottom: 6 }}>
                No matching results for &ldquo;{query}&rdquo;
              </p>
              <p className="muted" style={{ fontSize: 'var(--text-sm)' }}>
                Try searching for: <code className="code-inline">ll/sc</code>,{' '}
                <code className="code-inline">Amdahl</code>,{' '}
                <code className="code-inline">CPI</code>,{' '}
                <code className="code-inline">0xFFFC</code>, or <code className="code-inline">2026</code>
              </p>
            </div>
          ) : (
            <>
              {!query.trim() && (
                <div
                  className="muted"
                  style={{
                    fontSize: 'var(--text-xs)',
                    padding: '4px 12px 6px',
                    fontWeight: 600,
                  }}
                >
                  Quick access to high-yield CS331 topics &amp; exams:
                </div>
              )}

              {sections.map((section) => (
                <div key={section.key} style={{ marginBottom: 8 }}>
                  <div
                    className="row between"
                    style={{
                      padding: '6px 12px 4px',
                      fontSize: 'var(--text-xs)',
                      fontWeight: 700,
                      color: 'var(--muted)',
                    }}
                  >
                    <span className="row" style={{ gap: 6 }}>
                      <GroupIcon group={section.key} />
                      <span>{section.label}</span>
                    </span>
                    <span dir="ltr" style={{ fontFamily: 'var(--font-mono)' }}>
                      {section.items.length}
                    </span>
                  </div>

                  {section.items.map((item) => {
                    const isActive = item.flatIndex === activeIndex
                    return (
                      <button
                        key={item.id}
                        ref={(el) => {
                          itemRefs.current[item.flatIndex] = el
                        }}
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        className={`palette-item${isActive ? ' active' : ''}`}
                        onMouseEnter={() => setActiveIndex(item.flatIndex)}
                        onClick={() => selectItem(item)}
                      >
                        <div style={{ minWidth: 0, flex: 1 }}>
                          <div
                            style={{
                              fontWeight: 600,
                              fontSize: 15,
                              color: 'var(--ink)',
                              lineHeight: 1.4,
                            }}
                          >
                            <BiDiText text={item.title} />
                          </div>
                          <div
                            className="muted"
                            style={{
                              fontSize: 'var(--text-xs)',
                              marginTop: 2,
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                            }}
                          >
                            <BiDiText text={item.subtitle} />
                          </div>
                        </div>

                        <div className="row" style={{ gap: 6, flexShrink: 0 }}>
                          <Badge tone={item.badgeTone}>{item.badge}</Badge>
                          {isActive && (
                            <CornerDownLeft
                              size={15}
                              style={{ color: 'var(--accent)' }}
                              aria-hidden
                            />
                          )}
                        </div>
                      </button>
                    )
                  })}
                </div>
              ))}
            </>
          )}
        </div>

        <div
          className="row between wrap"
          style={{
            padding: '10px 16px',
            borderTop: '1px solid var(--border)',
            background: 'var(--surface-2)',
            fontSize: 'var(--text-xs)',
            color: 'var(--muted)',
          }}
        >
          <span>↑↓ to navigate · Enter to open · Esc to close</span>
          <span>
            {query.trim()
              ? `${flatResults.length} matching ${flatResults.length === 1 ? 'result' : 'results'}`
              : `${corpus.length} indexed items (Lessons · Exams · Textbook · Formulas)`}
          </span>
        </div>
      </div>
    </div>
  )
}

export default SearchPalette
