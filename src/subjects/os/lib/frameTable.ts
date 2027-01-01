import type { FrameTableQuestion } from '../types'
import { simulatePageReplacement } from './memory'

/** Answer keys: frames `lru-f0-5`, fault marks `lru-x-5`, and the total under the table id, `lru`. */
export const frameCellId = (tableId: string, row: number, step: number) => `${tableId}-f${row}-${step}`
export const frameFaultId = (tableId: string, step: number) => `${tableId}-x-${step}`

const run = (question: FrameTableQuestion, algorithm: FrameTableQuestion['tables'][number]['algorithm']) =>
  simulatePageReplacement(question.reference, question.frameCount, algorithm)

/** The completed table, in the same shape as a student's answer. */
export function frameTableSolution(question: FrameTableQuestion): Record<string, string> {
  const values: Record<string, string> = {}
  for (const table of question.tables) {
    const result = run(question, table.algorithm)
    result.steps.forEach((step, index) => {
      step.frames.forEach((page, row) => {
        if (page !== null) values[frameCellId(table.id, row, index)] = String(page)
      })
      if (!step.hit) values[frameFaultId(table.id, index)] = 'F'
    })
    values[table.id] = String(result.pageFaults)
  }
  return values
}

/**
 * Grades a column by the set of pages in it, because the row a page sits in is only a drawing
 * choice. A hit changes nothing, so its frames may be left empty, as students do on paper.
 */
export function gradeFrameTable(question: FrameTableQuestion, answer: Record<string, string>) {
  const cellResults: Record<string, boolean> = {}
  const read = (id: string) => (answer[id] ?? '').trim()
  const sameNumber = (text: string, value: number) => /^\d+$/.test(text) && Number(text) === value

  for (const table of question.tables) {
    const result = run(question, table.algorithm)
    result.steps.forEach((step, index) => {
      const ids = step.frames.map((_, row) => frameCellId(table.id, row, index))
      const missing = step.frames.filter((page): page is number => page !== null)
      const skippedHit = step.hit && ids.every((id) => !read(id))
      let emptyLeft = ids.length - missing.length
      for (const id of ids) {
        const text = read(id)
        if (!text) {
          cellResults[id] = skippedHit || emptyLeft-- > 0
          continue
        }
        const match = missing.findIndex((page) => sameNumber(text, page))
        cellResults[id] = match !== -1
        if (match !== -1) missing.splice(match, 1)
      }
      const faultId = frameFaultId(table.id, index)
      cellResults[faultId] = Boolean(read(faultId)) !== step.hit
    })
    cellResults[table.id] = sameNumber(read(table.id), result.pageFaults)
  }

  // Cells that are rightly empty earn nothing, so a nearly blank table does not look half done.
  const counted = Object.keys(cellResults).filter((id) => read(id) || !cellResults[id])
  const right = counted.filter((id) => cellResults[id]).length
  return {
    correct: Object.values(cellResults).every(Boolean),
    earnedRatio: counted.length ? right / counted.length : 0,
    cellResults,
  }
}
