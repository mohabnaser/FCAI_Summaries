import { describe, expect, it } from 'vitest'
import { allSectionsById } from './chapters'
import { LESSON_INTRO, lessonLinkFor, lessonParts } from './lessonLinks'
import { examPapers } from './papers'
import { allQuestions, questionsById } from './questions'

describe('lesson links', () => {
  it('links every question of every past exam to a lesson part', () => {
    for (const { examId, items } of examPapers) {
      for (const { label, question } of items) expect(lessonLinkFor(question), `${examId} ${label} (${question.id})`).toBeDefined()
    }
  })

  it('lists each question exactly once, and only real questions', () => {
    const ids = Object.values(lessonParts).flatMap((parts) => Object.values(parts).flat())
    expect(ids.filter((id) => !questionsById.has(id))).toEqual([])
    expect(ids.filter((id, index) => ids.indexOf(id) !== index)).toEqual([])
    expect(ids).toHaveLength(allQuestions.length)
  })

  it('uses titles that exist once in their lesson', () => {
    for (const [sectionId, parts] of Object.entries(lessonParts)) {
      const section = allSectionsById.get(sectionId)
      expect(section, sectionId).toBeDefined()
      const titles = section!.blocks.flatMap((block) => (block.kind === 'subsection' ? [block.title.en] : []))
      for (const title of Object.keys(parts)) {
        if (title === LESSON_INTRO) expect(section!.blocks[0]!.kind, `${sectionId} introduction`).toBe('lead')
        else expect(titles.filter((entry) => entry === title), `${sectionId}: ${title}`).toHaveLength(1)
      }
    }
  })

  it('points to the block that holds the part’s heading', () => {
    for (const question of allQuestions) {
      const link = lessonLinkFor(question)!
      const index = Number(link.href.match(/^\/3rd-year\/os\/section\/[\w-]+#block-(\d+)$/)?.[1])
      const block = link.section.blocks[index]!
      if (link.partNumber === 0) expect(index, question.id).toBe(0)
      else expect(block.kind === 'subsection' && block.title.en, question.id).toBe(link.partTitle)
    }
  })
})
