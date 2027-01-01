import type { KeyboardEvent } from 'react'
import { Table2 } from 'lucide-react'
import type { FrameTableQuestion } from '../../types'
import type { AnswerValue } from '../../lib/grading'
import { frameCellId, frameFaultId, frameTableSolution } from '../../lib/frameTable'
import { cn } from '../../lib/cn'

function toValues(answer: AnswerValue | undefined): Record<string, string> {
  return typeof answer === 'object' && answer !== null && !Array.isArray(answer) ? (answer as Record<string, string>) : {}
}

const headCell = 'sticky left-0 z-10 whitespace-nowrap px-2.5 py-1.5 text-left font-mono text-[0.76rem] font-semibold'

/**
 * The printed page-replacement table: one column per reference; for each algorithm, one row
 * per frame, a “Fault?” row and a total. Without `onChange` it is read-only, and `results`
 * colours each cell as right or wrong.
 */
function FrameTable({
  question,
  values,
  results,
  idPrefix,
  onChange,
}: {
  question: FrameTableQuestion
  values: Record<string, string>
  results?: Record<string, boolean>
  idPrefix?: string
  onChange?: (cellId: string, value: string) => void
}) {
  const { reference, frameCount, tables } = question
  const frameRows = Array.from({ length: frameCount }, (_, row) => row)
  const tint = (id: string) =>
    results ? (results[id] ? (values[id]?.trim() ? 'bg-teal-neon/10 text-teal-200' : '') : 'bg-rose-neon/15 text-rose-200') : 'text-mist-100'

  /** Arrow keys move between cells like a spreadsheet; the table is filled column by column. */
  const move = (event: KeyboardEvent, tableId: string, row: number, step: number) => {
    const delta = { ArrowUp: [-1, 0], ArrowDown: [1, 0], Enter: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[event.key]
    // On the “Fault?” button, Enter keeps its normal job: pressing the button.
    if (!delta || (event.key === 'Enter' && row === frameCount)) return
    const nextRow = row + delta[0]!
    const nextStep = step + delta[1]!
    const id = nextRow === frameCount ? frameFaultId(tableId, nextStep) : frameCellId(tableId, nextRow, nextStep)
    const target = document.getElementById(`${idPrefix}-${id}`)
    if (!target) return
    event.preventDefault()
    target.focus()
  }

  return (
    <div className="space-y-4">
      {tables.map((table) => (
        <div key={table.id}>
          {/* Outside the scrolling box, so the title stays visible when the table is scrolled sideways. */}
          <p className="mb-1.5 font-mono text-[0.82rem] font-semibold text-mist-100">{table.label} Frames</p>
          <div dir="ltr" className="overflow-x-auto rounded-xl border border-line bg-ink-950/40">
            <table aria-label={`${table.label} Frames`} className="w-full border-collapse text-center font-mono text-[0.84rem]">
              <thead>
                <tr className="border-b border-line bg-ink-800/90">
                  <th scope="col" className={cn(headCell, 'bg-ink-800 text-mist-200')}>Reference</th>
                  {reference.map((page, step) => (
                    <th key={step} scope="col" className="min-w-[2.35rem] border-l border-line-soft py-1.5 font-bold text-cyan-neon">{page}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {frameRows.map((row) => (
                  <tr key={row} className="border-b border-line-soft">
                    <th scope="row" className={cn(headCell, 'bg-ink-900 text-mist-200')}>Frame {row + 1}</th>
                    {reference.map((page, step) => {
                      const id = frameCellId(table.id, row, step)
                      return (
                        <td key={step} className={cn('h-9 border-l border-line-soft p-0.5', tint(id))}>
                          {onChange ? (
                            <input
                              id={`${idPrefix}-${id}`}
                              type="text"
                              inputMode="numeric"
                              maxLength={2}
                              className="h-8 w-8 rounded border border-line bg-ink-900/60 text-center text-mist-50 outline-none focus:border-cyan-neon"
                              value={values[id] ?? ''}
                              onChange={(event) => onChange(id, event.target.value)}
                              onKeyDown={(event) => move(event, table.id, row, step)}
                              aria-label={`${table.label}, reference ${step + 1} (page ${page}), frame ${row + 1}`}
                              autoComplete="off"
                            />
                          ) : (
                            values[id]?.trim() || (results && !results[id] ? '–' : '')
                          )}
                        </td>
                      )
                    })}
                  </tr>
                ))}
                <tr>
                  <th scope="row" className={cn(headCell, 'bg-ink-900 text-amber-neon')}>Fault?</th>
                  {reference.map((page, step) => {
                    const id = frameFaultId(table.id, step)
                    const marked = Boolean(values[id])
                    return (
                      <td key={step} className={cn('h-9 border-l border-line-soft p-0.5', tint(id))}>
                        {onChange ? (
                          <button
                            id={`${idPrefix}-${id}`}
                            type="button"
                            aria-pressed={marked}
                            aria-label={`${table.label}, reference ${step + 1} (page ${page}), page fault`}
                            onClick={() => onChange(id, marked ? '' : 'F')}
                            onKeyDown={(event) => move(event, table.id, frameCount, step)}
                            className={cn(
                              'h-8 w-8 rounded border font-bold',
                              marked ? 'border-amber-neon bg-amber-neon/15 text-amber-neon' : 'border-line bg-ink-900/60 text-transparent hover:border-mist-500',
                            )}
                          >
                            F
                          </button>
                        ) : (
                          values[id] || (results && !results[id] ? '–' : '')
                        )}
                      </td>
                    )
                  })}
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-[0.88rem] text-mist-200">
            {onChange ? (
              <>
                <label htmlFor={`${idPrefix}-${table.id}`}>Total {table.label} Page Faults:</label>
                <input
                  id={`${idPrefix}-${table.id}`}
                  type="text"
                  inputMode="numeric"
                  className="field !w-20 !py-1.5 font-mono"
                  value={values[table.id] ?? ''}
                  onChange={(event) => onChange(table.id, event.target.value)}
                  autoComplete="off"
                />
              </>
            ) : (
              <p>
                Total {table.label} Page Faults:{' '}
                <span className={cn('rounded px-1.5 py-0.5 font-mono font-bold', tint(table.id))}>{values[table.id]?.trim() || '–'}</span>
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

export function FrameTableInput({
  question,
  groupId,
  answer,
  onAnswer,
}: {
  question: FrameTableQuestion
  groupId: string
  answer: AnswerValue | undefined
  onAnswer: (value: AnswerValue) => void
}) {
  const values = toValues(answer)
  return (
    <fieldset className="min-w-0 w-full space-y-2.5">
      <legend className="flex items-start gap-1.5 text-[0.82rem] font-medium text-mist-400">
        <Table2 className="mt-0.5 h-4 w-4 flex-none text-cyan-neon" aria-hidden="true" />
        Fill the frames after each reference and press the Fault? box (F) for every page fault
      </legend>
      <p className="text-[0.78rem] text-mist-500">
        Pages may be in any frame row. On a hit, you can leave the column empty.
      </p>
      <FrameTable question={question} values={values} idPrefix={groupId} onChange={(id, value) => onAnswer({ ...values, [id]: value })} />
    </fieldset>
  )
}

export function FrameTableReview({
  question,
  answer,
  results,
}: {
  question: FrameTableQuestion
  answer: AnswerValue | undefined
  results?: Record<string, boolean>
}) {
  const values = toValues(answer)
  if (!Object.values(values).some((value) => value.trim())) {
    return <p className="text-[0.95rem] italic text-mist-500">Not answered</p>
  }
  return <FrameTable question={question} values={values} results={results} />
}

export function FrameTableCorrect({ question }: { question: FrameTableQuestion }) {
  return <FrameTable question={question} values={frameTableSolution(question)} />
}
