import { describe, expect, it } from 'vitest'
import type { Block, LText } from '../types'
import { legacySectionAliases, resolveSectionId, sections, sectionsById } from './sections'
import { cheatSheetGroups, highYieldTraps } from './cheatsheet'
import { chapter2Sections } from './chapter2'
import { chapter2CheatSheetGroups, chapter2HighYieldTraps } from './chapter2/cheatsheet'
import { chapter3Sections } from './chapter3'
import { chapter3CheatSheetGroups, chapter3HighYieldTraps } from './chapter3/cheatsheet'
import { chapter5Sections } from './chapter5'
import { chapter5CheatSheetGroups, chapter5HighYieldTraps } from './chapter5/cheatsheet'
import { chapter6Sections } from './chapter6'
import { chapter6CheatSheetGroups, chapter6HighYieldTraps } from './chapter6/cheatsheet'
import { chapter8Sections } from './chapter8'
import { chapter8CheatSheetGroups, chapter8HighYieldTraps } from './chapter8/cheatsheet'
import { chapter9Sections } from './chapter9'
import { chapter9CheatSheetGroups, chapter9HighYieldTraps } from './chapter9/cheatsheet'
import { chapters } from './chapters'
import { questionsById } from './questions'
import { hasVisual } from '../components/visuals/VisualRenderer'
import { accessCache } from '../components/visuals/CacheLookup'

const arabicPattern = /[؀-ۿݐ-ݿ]/
const slideLeakPattern = /\bslides?\s+\d+\b|السلايدز|السلايد\b/i
const examMentionPattern =
  /\b(final\s+exam|past\s+final|exam\s+radar|exam\s+trap|high[- ]yield|mcq\b|t\/f\b|true\/false\s+question|fill[- ]in\s+question|final\s+20\d{2})\b|امتحان|الامتحان|فاينل|الفاينل|سؤال\s+متكرر/i

function isLText(value: unknown): value is LText {
  return typeof value === 'object' && value !== null && 'en' in value && typeof (value as LText).en === 'string'
}

/** Every LText reachable from a value, depth-first. */
function collectLTexts(value: unknown, out: LText[] = []): LText[] {
  if (Array.isArray(value)) {
    for (const entry of value) collectLTexts(entry, out)
  } else if (isLText(value)) {
    out.push(value)
  } else if (typeof value === 'object' && value !== null) {
    for (const entry of Object.values(value)) collectLTexts(entry, out)
  }
  return out
}

/** Flatten blocks recursively, descending into `details` reference drawers. */
function flattenBlocks(blocks: Block[]): Block[] {
  const out: Block[] = []
  for (const block of blocks) {
    out.push(block)
    if (block.kind === 'details') {
      out.push(...flattenBlocks(block.blocks))
    }
  }
  return out
}

/** Collect LTexts that must carry an Arabic explanation (excluding bare table/trace cell data). */
function collectTeachingLTexts(blocks: Block[]): LText[] {
  const out: LText[] = []
  for (const block of blocks) {
    if (block.kind === 'table') {
      if (block.caption) out.push(block.caption)
      if (block.trap) out.push(block.trap)
      continue
    }
    if (block.kind === 'trace') {
      if (block.title) out.push(block.title)
      if (block.caption) out.push(block.caption)
      if (block.trap) out.push(block.trap)
      continue
    }
    if (block.kind === 'details') {
      out.push(block.title)
      out.push(...collectTeachingLTexts(block.blocks))
      continue
    }
    collectLTexts(block, out)
  }
  return out
}

describe('Chapter 1 structure', () => {
  it('follows the lecture order with nine contiguous sections', () => {
    expect(sections.map((section) => section.order)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9])
  })

  it('redirects every legacy URL to a real section', () => {
    for (const [legacy, target] of Object.entries(legacySectionAliases)) {
      expect(sectionsById.has(target), `${legacy} → ${target}`).toBe(true)
      expect(resolveSectionId(legacy)).toBe(target)
    }
    expect(resolveSectionId('multiprogramming')).toBe('multiprogramming')
  })

  it('keeps all upgraded chapters (Chapters 1, 2, 3, 5, 6, 8 & 9) lessons and cheat sheets professional and free of inline exam clutter', () => {
    for (const section of [
      ...sections,
      ...chapter2Sections,
      ...chapter3Sections,
      ...chapter5Sections,
      ...chapter6Sections,
      ...chapter8Sections,
      ...chapter9Sections,
    ]) {
      expect(section.examWeight, `${section.id} examWeight`).toBeUndefined()
      expect(section.examFocus, `${section.id} examFocus`).toBeUndefined()
      for (const block of flattenBlocks(section.blocks)) {
        expect(block.kind, `${section.id} has kind: exam block`).not.toBe('exam')
        if (block.kind === 'callout') {
          expect(block.tone, `${section.id} has callout tone: exam`).not.toBe('exam')
        }
      }
      const texts = collectLTexts({
        summary: section.summary,
        tldr: section.tldr,
        keyTerms: section.keyTerms,
        blocks: section.blocks,
      })
      for (const text of texts) {
        expect(text.en, `${section.id} en exam leak: ${text.en}`).not.toMatch(examMentionPattern)
        if (text.ar) {
          expect(text.ar, `${section.id} ar exam leak: ${text.ar}`).not.toMatch(examMentionPattern)
        }
      }
    }

    for (const group of [
      ...cheatSheetGroups,
      ...chapter2CheatSheetGroups,
      ...chapter3CheatSheetGroups,
      ...chapter5CheatSheetGroups,
      ...chapter6CheatSheetGroups,
      ...chapter8CheatSheetGroups,
      ...chapter9CheatSheetGroups,
    ]) {
      expect(group.examBadge, `cheatsheet ${group.id} examBadge`).toBeUndefined()
    }
    const cheatTexts = collectLTexts({
      cheatSheetGroups,
      highYieldTraps,
      chapter2CheatSheetGroups,
      chapter2HighYieldTraps,
      chapter3CheatSheetGroups,
      chapter3HighYieldTraps,
      chapter5CheatSheetGroups,
      chapter5HighYieldTraps,
      chapter6CheatSheetGroups,
      chapter6HighYieldTraps,
      chapter8CheatSheetGroups,
      chapter8HighYieldTraps,
      chapter9CheatSheetGroups,
      chapter9HighYieldTraps,
    })
    for (const text of cheatTexts) {
      expect(text.en, `cheatsheet en exam leak: ${text.en}`).not.toMatch(examMentionPattern)
      if (text.ar) {
        expect(text.ar, `cheatsheet ar exam leak: ${text.ar}`).not.toMatch(examMentionPattern)
      }
    }
  })
})

describe.each(chapters.map((chapter) => [chapter.meta.id, chapter] as const))('%s content', (_id, chapter) => {
  it('numbers its sections 1…n and names each quiz after its section', () => {
    expect(chapter.sections.map((section) => section.order)).toEqual(chapter.sections.map((_, index) => index + 1))
    for (const section of chapter.sections) {
      expect(section.quizId).toBe(`quiz-${section.id}`)
      expect(section.chapterId).toBe(chapter.meta.id)
    }
  })

  it('provides a bilingual final-review checklist on every chapter', () => {
    expect(chapter.meta.checklist?.length ?? 0).toBeGreaterThanOrEqual(5)
    for (const item of chapter.meta.checklist ?? []) {
      expect(item.en).not.toMatch(arabicPattern)
      expect(item.ar).toBeTruthy()
    }
  })

  it('uses only registered visuals', () => {
    for (const section of chapter.sections) {
      for (const block of flattenBlocks(section.blocks)) {
        if (block.kind === 'visual') expect(hasVisual(block.id), `${section.id}: ${block.id}`).toBe(true)
      }
    }
  })

  it('contains zero legacy confusions blocks', () => {
    for (const section of chapter.sections) {
      for (const block of flattenBlocks(section.blocks)) {
        expect((block as { kind: string }).kind, `${section.id} has legacy confusions block`).not.toBe('confusions')
      }
    }
  })

  it('cross-references only questions owned by another chapter', () => {
    for (const section of chapter.sections) {
      for (const id of section.crossRefQuestionIds ?? []) {
        const question = questionsById.get(id)
        expect(question, `${section.id}: ${id}`).toBeDefined()
        expect(question?.chapterId, `${section.id}: ${id}`).not.toBe(chapter.meta.id)
      }
    }
  })

  it('cites only its own or cross-referenced questions in exam notes', () => {
    for (const section of chapter.sections) {
      const allowed = new Set([
        ...[...questionsById.values()].filter((question) => question.sectionId === section.id).map((question) => question.id),
        ...(section.crossRefQuestionIds ?? []),
      ])
      for (const block of flattenBlocks(section.blocks)) {
        if ((block.kind === 'exam' || block.kind === 'callout') && block.refs) {
          for (const ref of block.refs) expect(allowed.has(ref), `${section.id}: ${ref}`).toBe(true)
        }
      }
    }
  })

  it('cites every one of its quiz questions in an exam note (legacy chapters)', () => {
    // Upgraded chapters keep teaching prose free of inline exam radar blocks;
    // past-exam provenance lives exclusively in the section quiz & coverage ledger.
    if (
      chapter.meta.id === 'chapter-1' ||
      chapter.meta.id === 'chapter-2' ||
      chapter.meta.id === 'chapter-3' ||
      chapter.meta.id === 'chapter-5' ||
      chapter.meta.id === 'chapter-6' ||
      chapter.meta.id === 'chapter-8' ||
      chapter.meta.id === 'chapter-9'
    )
      return
    for (const section of chapter.sections) {
      const cited = new Set(
        flattenBlocks(section.blocks).flatMap((block: Block) => (block.kind === 'exam' ? (block.refs ?? []) : [])),
      )
      const own = [...questionsById.values()].filter((question) => question.sectionId === section.id)
      for (const question of own) expect(cited.has(question.id), `${section.id}: ${question.id}`).toBe(true)
      for (const id of section.crossRefQuestionIds ?? []) expect(cited.has(id), `${section.id}: ${id}`).toBe(true)
    }
  })

  it('gives every section numbered parts and a recap', () => {
    for (const section of chapter.sections) {
      expect(section.blocks.filter((block) => block.kind === 'subsection').length, section.id).toBeGreaterThanOrEqual(2)
      expect(section.blocks.some((block) => block.kind === 'recap'), section.id).toBe(true)
    }
  })

  it('keeps English text free of Arabic, supplies Arabic explanations, and leaks zero slide numbers', () => {
    for (const section of chapter.sections) {
      const teachingTexts: LText[] = [
        section.summary,
        ...(section.tldr ? [section.tldr] : []),
        ...(section.objectives ?? []),
        ...(section.examFocus ?? []),
        ...section.keyTerms.map((term) => term.definition),
        ...collectTeachingLTexts(section.blocks),
      ]
      for (const text of teachingTexts) {
        expect(text.en, `${section.id}: ${text.en}`).not.toMatch(arabicPattern)
        expect(text.ar, `${section.id}: missing Arabic for “${text.en}”`).toBeTruthy()
      }

      // Every LText anywhere in the section (including tables & traces) must keep EN free of Arabic and free of slide leaks
      const allTexts = collectLTexts({
        summary: section.summary,
        tldr: section.tldr,
        objectives: section.objectives,
        examFocus: section.examFocus,
        keyTerms: section.keyTerms,
        blocks: section.blocks,
      })
      for (const text of allTexts) {
        expect(text.en, `${section.id}: Arabic leaked into en: ${text.en}`).not.toMatch(arabicPattern)
        expect(text.en, `${section.id}: slide reference leaked in en: ${text.en}`).not.toMatch(slideLeakPattern)
        if (text.ar) {
          expect(text.ar, `${section.id}: slide reference leaked in ar: ${text.ar}`).not.toMatch(slideLeakPattern)
        }
      }
    }
  })
})

describe('cache simulator', () => {
  it('hits, misses and evicts according to the policy', () => {
    const run = (policy: 'LRU' | 'FIFO') =>
      'ABCADABEAB'.split('').reduce((state, item) => accessCache(state, item, policy), {
        cache: [] as string[],
        log: [] as Array<{ item: string; hit: boolean; evicted?: string }>,
      })
    const lru = run('LRU')
    const fifo = run('FIFO')
    expect(lru.log.filter((entry) => entry.hit)).toHaveLength(4)
    expect(fifo.log.filter((entry) => entry.hit)).toHaveLength(3)
    expect(lru.cache).toEqual(['E', 'A', 'B'])
    expect(fifo.log[5]).toEqual({ item: 'A', hit: false, evicted: 'B' })
  })
})
