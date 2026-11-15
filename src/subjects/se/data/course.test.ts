import { describe, expect, it } from 'vitest'
import type { Block, LText } from '../types'
import { diagrams } from '../components/diagrams'
import { icons } from '../components/icons'
import { allLessons, quizFor, quizzes, weeks } from './course'

/** Every LText inside a block, so Arabic coverage can be checked generically. */
function textsOf(block: Block): LText[] {
  const out: LText[] = []
  const visit = (value: unknown, key?: string) => {
    if (!value || typeof value !== 'object') return
    if (Array.isArray(value)) return value.forEach((item) => visit(item))
    const record = value as Record<string, unknown>
    if (typeof record.en === 'string' && Object.keys(record).every((k) => k === 'en' || k === 'ar')) {
      // Part intros are slide references and table cells for tags/titles are English-only by design.
      if (key !== 'intro') out.push(record as unknown as LText)
      return
    }
    Object.entries(record).forEach(([k, v]) => visit(v, k))
  }
  visit(block)
  return out
}

/** A lesson's blocks with every practice answer opened up, so nested blocks are checked like top-level ones. */
function flatBlocks(blocks: Block[]): Block[] {
  return blocks.flatMap((block) => (block.kind === 'practice' ? [{ ...block, answer: [] }, ...flatBlocks(block.answer)] : [block]))
}

describe('course content', () => {
  it('maps every slide of every week to a lesson — nothing skipped', () => {
    for (const week of weeks) {
      const taught = new Set(week.lessons.flatMap((lesson) => lesson.slides))
      const missing = week.slides.filter((slide) => !taught.has(slide.n)).map((slide) => slide.n)
      expect(missing, `${week.id} slides with no lesson`).toEqual([])
      const unknown = [...taught].filter((n) => !week.slides.some((slide) => slide.n === n))
      expect(unknown, `${week.id} lessons cite slides that do not exist`).toEqual([])
      expect(week.slides.map((slide) => slide.n)).toEqual(week.slides.map((_, i) => i + 1))
    }
  })

  it('uses unique, stable lesson ids that point back to their week', () => {
    const ids = allLessons.map((lesson) => lesson.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const week of weeks) {
      week.lessons.forEach((lesson, index) => {
        expect(lesson.weekId).toBe(week.id)
        expect(lesson.order).toBe(index + 1)
      })
    }
  })

  it('only references registered diagrams and icons', () => {
    for (const lesson of allLessons) {
      for (const block of flatBlocks(lesson.blocks)) {
        if (block.kind === 'diagram') expect(diagrams).toHaveProperty(block.id)
        const json = JSON.stringify(block)
        for (const match of json.matchAll(/"icon":"([^"]+)"/g)) expect(icons, `${lesson.id}: icon ${match[1]}`).toHaveProperty(match[1])
      }
    }
  })

  it('gives every explanation an Arabic version', () => {
    const englishOnlyTableCells = new Set(['CleanArch', 'DDIA', 'HFDP-2e', 'CD', 'FSA', 'DMLS', 'SAiP-4e', 'AIE', 'BM-2e'])
    for (const lesson of allLessons) {
      expect(lesson.tldr.ar, `${lesson.id} tldr`).toBeTruthy()
      lesson.recap.forEach((item) => expect(item.ar, `${lesson.id} recap: ${item.en}`).toBeTruthy())
      lesson.keyTerms.forEach((term) => expect(term.definition.ar, `${lesson.id} term ${term.term}`).toBeTruthy())
      for (const block of flatBlocks(lesson.blocks)) {
        if (block.kind === 'table') {
          // Table cells that are names (tags, book titles, rows labels) stay English.
          continue
        }
        for (const text of textsOf(block)) {
          if (englishOnlyTableCells.has(text.en)) continue
          expect(text.ar, `${lesson.id} (${block.kind}): ${text.en.slice(0, 60)}`).toBeTruthy()
        }
      }
    }
  })

  it('keeps practice answers free of headings and nested practice, and gives each case study real practice', () => {
    for (const lesson of allLessons) {
      for (const block of lesson.blocks) {
        if (block.kind !== 'practice') continue
        expect(block.answer.length, `${lesson.id}: ${block.title} has no answer`).toBeGreaterThan(0)
        expect(block.answer.some((inner) => inner.kind === 'part' || inner.kind === 'practice'), `${lesson.id}: ${block.title}`).toBe(false)
      }
      if (lesson.track === 'training') {
        expect(lesson.slides, lesson.id).toEqual([])
        expect(lesson.blocks.filter((block) => block.kind === 'practice').length, lesson.id).toBeGreaterThanOrEqual(8)
      }
    }
    for (const week of weeks) {
      const firstTraining = week.lessons.findIndex((lesson) => lesson.track === 'training')
      if (firstTraining >= 0) expect(week.lessons.slice(firstTraining).every((lesson) => lesson.track === 'training'), `${week.id}: training cases come after the lectures`).toBe(true)
    }
  })

  it('ends every lesson with key terms and a recap', () => {
    for (const lesson of allLessons) {
      expect(lesson.keyTerms.length, lesson.id).toBeGreaterThanOrEqual(5)
      expect(lesson.recap.length, lesson.id).toBeGreaterThanOrEqual(4)
      expect(lesson.blocks.some((block) => block.kind === 'part'), lesson.id).toBe(true)
    }
  })
})

describe('lesson quizzes', () => {
  it('gives every lesson a short quiz, and has no quiz for a lesson that does not exist', () => {
    for (const lesson of allLessons) {
      const count = quizFor(lesson.id).length
      expect(count, `${lesson.id} quiz size`).toBeGreaterThanOrEqual(3)
      expect(count, `${lesson.id} quiz size`).toBeLessThanOrEqual(6)
    }
    const lessonIds = new Set(allLessons.map((lesson) => lesson.id))
    expect(Object.keys(quizzes).filter((id) => !lessonIds.has(id))).toEqual([])
  })

  it('writes well-formed questions: four distinct choices, a valid answer and a bilingual explanation', () => {
    for (const [lessonId, questions] of Object.entries(quizzes)) {
      questions.forEach((question, i) => {
        const where = `${lessonId} Q${i + 1}`
        expect(question.options.length, where).toBe(4)
        expect(new Set(question.options).size, `${where}: duplicate choices`).toBe(4)
        expect(Number.isInteger(question.answer) && question.answer >= 0 && question.answer < 4, `${where}: answer index`).toBe(true)
        expect(question.question.en.trim(), where).not.toBe('')
        expect(question.question.ar, `${where}: Arabic question`).toBeTruthy()
        expect(question.explanation.en.trim(), where).not.toBe('')
        expect(question.explanation.ar, `${where}: Arabic explanation`).toBeTruthy()
        // Lessons are standalone study pages: nothing refers back to the lecture deck.
        expect(JSON.stringify(question), where).not.toMatch(/\bslides?\b|سلايد/i)
      })
    }
  })

  it('orders each quiz from recall to application and does not give the answer away by position', () => {
    const rank = { recall: 0, understand: 1, apply: 2 }
    for (const [lessonId, questions] of Object.entries(quizzes)) {
      const ranks = questions.map((question) => rank[question.level])
      expect(ranks, `${lessonId}: levels must not go back down`).toEqual([...ranks].sort((a, b) => a - b))
      expect(ranks[0], `${lessonId}: starts with a warm-up`).toBe(0)
      expect(ranks[ranks.length - 1], `${lessonId}: ends with an application question`).toBe(2)
      expect(new Set(questions.map((question) => question.answer)).size, `${lessonId}: answers share one position`).toBeGreaterThanOrEqual(3)
    }
  })
})
