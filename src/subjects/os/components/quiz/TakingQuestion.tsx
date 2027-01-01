import { useId, useState } from 'react'
import { ArrowDown, ArrowUp, CircleHelp, ListOrdered, PenLine, Plus, RotateCcw, Table2, Trash2, X } from 'lucide-react'
import type { GanttBuildQuestion, MatrixQuestion, OrderQuestion, Question } from '../../types'
import type { AnswerValue, GanttUserSlice } from '../../lib/grading'
import { FeedbackText } from '../ui/Text'
import { LessonLinkButton, QuestionBadges, QuestionBookmarkButton, QuestionSources } from './QuestionMeta'
import { QuestionPrompt } from './QuestionPrompt'
import { FrameTableInput } from './FrameTable'
import { blankLabel } from '../../lib/quiz'
import { cn } from '../../lib/cn'

interface TakingQuestionProps {
  question: Question
  index: number
  total: number
  /** Printed number on the exam paper, e.g. `Q2.3a`. */
  label?: string
  /** Past exams only: a button to the lesson part that explains the question. */
  showLessonLink?: boolean
  answer: AnswerValue | undefined
  onAnswer: (value: AnswerValue) => void
}

function OptionKey({ children }: { children: React.ReactNode }) {
  return (
    <span className="option-key" aria-hidden="true">
      {children}
    </span>
  )
}

function OrderInput({
  question,
  answer,
  onAnswer,
}: {
  question: OrderQuestion
  answer: AnswerValue | undefined
  onAnswer: (value: AnswerValue) => void
}) {
  const ranked: string[] = Array.isArray(answer) ? answer : []
  const byId = new Map(question.items.map((item) => [item.id, item]))
  const remaining = question.items.filter((item) => !ranked.includes(item.id))

  const add = (id: string) => onAnswer([...ranked, id])
  const remove = (id: string) => onAnswer(ranked.filter((entry) => entry !== id))
  const move = (idx: number, delta: -1 | 1) => {
    const target = idx + delta
    if (target < 0 || target >= ranked.length) return
    const next = [...ranked]
    const [picked] = next.splice(idx, 1)
    next.splice(target, 0, picked!)
    onAnswer(next)
  }

  return (
    <fieldset className="space-y-4">
      <legend className="flex flex-wrap items-center justify-between gap-2 text-[0.82rem] font-medium text-mist-300">
        <span className="flex items-center gap-1.5">
          <ListOrdered className="h-4 w-4 text-cyan-neon" aria-hidden="true" />
          Click items in order
          {question.directionLabel ? (
            <span className="badge badge-cyan ms-1">{question.directionLabel.en}</span>
          ) : null}
        </span>
        {ranked.length > 0 ? (
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => onAnswer([])}
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Clear order
          </button>
        ) : null}
      </legend>

      {/* Placed sequence */}
      <div className="rounded-xl border border-line bg-ink-950/45 p-3.5">
        <p className="mb-2 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-mist-400">
          Your ranked order ({ranked.length}/{question.items.length})
        </p>
        {ranked.length === 0 ? (
          <p className="py-3 text-center text-[0.88rem] italic text-mist-500">
            Click an item below to place it in slot #1.
          </p>
        ) : (
          <ol className="space-y-2">
            {ranked.map((id, idx) => {
              const item = byId.get(id)
              if (!item) return null
              return (
                <li
                  key={id}
                  className="flex items-center justify-between gap-2 rounded-lg border border-cyan-neon/35 bg-cyan-neon/[0.06] px-3 py-2"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="flex h-6 w-6 flex-none items-center justify-center rounded-md bg-cyan-neon font-mono text-[0.75rem] font-bold text-ink-950">
                      {idx + 1}
                    </span>
                    <span className="text-[0.94rem] font-medium text-mist-50">{item.label}</span>
                  </div>
                  <div className="flex flex-none items-center gap-1">
                    <button
                      type="button"
                      className="icon-btn h-7 w-7"
                      onClick={() => move(idx, -1)}
                      disabled={idx === 0}
                      aria-label={`Move ${item.label} up`}
                      title="Move up"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      className="icon-btn h-7 w-7"
                      onClick={() => move(idx, 1)}
                      disabled={idx === ranked.length - 1}
                      aria-label={`Move ${item.label} down`}
                      title="Move down"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      className="icon-btn h-7 w-7 text-rose-neon/80 hover:text-rose-neon"
                      onClick={() => remove(id)}
                      aria-label={`Remove ${item.label}`}
                      title="Remove"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </li>
              )
            })}
          </ol>
        )}
      </div>

      {/* Remaining pool */}
      {remaining.length > 0 ? (
        <div>
          <p className="mb-2 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-mist-400">
            Click to place next (#{ranked.length + 1})
          </p>
          <div className="flex flex-wrap gap-2">
            {remaining.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => add(item.id)}
                className="btn btn-secondary btn-sm border-line hover:border-cyan-neon/50"
              >
                <Plus className="h-3.5 w-3.5 text-cyan-neon" aria-hidden="true" />
                {item.label}
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </fieldset>
  )
}

function MatrixInput({
  question,
  groupId,
  answer,
  onAnswer,
}: {
  question: MatrixQuestion
  groupId: string
  answer: AnswerValue | undefined
  onAnswer: (value: AnswerValue) => void
}) {
  const values: Record<string, string> =
    typeof answer === 'object' && answer !== null && !Array.isArray(answer)
      ? (answer as Record<string, string>)
      : {}

  const updateCell = (cellId: string, nextValue: string) => {
    onAnswer({ ...values, [cellId]: nextValue })
  }

  return (
    <fieldset className="min-w-0 w-full space-y-2.5">
      <legend className="flex items-center gap-1.5 text-[0.82rem] font-medium text-mist-400">
        <Table2 className="h-4 w-4 text-cyan-neon" aria-hidden="true" />
        Fill each cell in the table (each cell is checked individually)
      </legend>
      <div className="overflow-x-auto rounded-xl border border-line bg-ink-950/40">
        <table className="w-full min-w-[26rem] border-collapse text-left text-[0.88rem]">
          <thead>
            <tr className="border-b border-line bg-ink-800/90">
              {question.columns.map((col, idx) => (
                <th
                  key={idx}
                  scope="col"
                  className={cn(
                    'px-3 py-2.5 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.09em] text-mist-200',
                    idx === 0 && 'sticky left-0 z-10 bg-ink-800',
                  )}
                >
                  {typeof col === 'string' ? col : col.en}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {question.rows.map((row, rowIdx) => (
              <tr key={rowIdx} className="border-b border-line-soft/60 last:border-b-0">
                <th scope="row" className="sticky left-0 z-10 whitespace-nowrap bg-ink-900/95 px-3 py-2.5 font-mono text-[0.84rem] font-semibold text-mist-100">
                  {row.label}
                </th>
                {row.cells.map((cell) => (
                  <td key={cell.id} className="px-2 py-2">
                    {cell.kind === 'toggle' && cell.toggleOptions?.length ? (
                      <div className="flex flex-wrap gap-1">
                        {cell.toggleOptions.map((opt) => {
                          const selected = (values[cell.id] ?? '').toLowerCase() === opt.toLowerCase()
                          return (
                            <button
                              key={opt}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => updateCell(cell.id, opt)}
                              className={cn(
                                'rounded-md border px-2 py-1 text-[0.76rem] font-medium transition-colors',
                                selected
                                  ? 'border-cyan-neon bg-cyan-neon/15 text-cyan-neon'
                                  : 'border-line bg-ink-900/60 text-mist-400 hover:text-mist-100',
                              )}
                            >
                              {opt}
                            </button>
                          )
                        })}
                      </div>
                    ) : (
                      <input
                        id={`${groupId}-${cell.id}`}
                        type="text"
                        inputMode={cell.kind === 'number' ? 'decimal' : 'text'}
                        className={cn(
                          'field !py-1.5 !text-[0.86rem] font-mono',
                          cell.kind === 'number' ? 'min-w-[4.25rem]' : 'min-w-[6rem]',
                        )}
                        value={values[cell.id] ?? ''}
                        onChange={(e) => updateCell(cell.id, e.target.value)}
                        placeholder={cell.kind === 'number' ? '0' : '…'}
                        autoComplete="off"
                        spellCheck={false}
                      />
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </fieldset>
  )
}

function GanttBuildInput({
  question,
  answer,
  onAnswer,
}: {
  question: GanttBuildQuestion
  answer: AnswerValue | undefined
  onAnswer: (value: AnswerValue) => void
}) {
  const map: Record<string, GanttUserSlice[]> =
    typeof answer === 'object' && answer !== null && !Array.isArray(answer)
      ? (answer as Record<string, GanttUserSlice[]>)
      : {}

  const [selectedPid, setSelectedPid] = useState<Record<string, string>>({})
  const [endInput, setEndInput] = useState<Record<string, string>>({})

  const addSlice = (chartId: string, defaultPid: string) => {
    const existing = map[chartId] ?? []
    const lastEnd = existing.length > 0 ? existing[existing.length - 1]!.end : 0
    const endVal = Number(endInput[chartId] ?? '')
    if (!Number.isFinite(endVal) || endVal <= lastEnd) return
    const pid = selectedPid[chartId] ?? defaultPid
    onAnswer({ ...map, [chartId]: [...existing, { id: pid, start: lastEnd, end: endVal }] })
    setEndInput((prev) => ({ ...prev, [chartId]: '' }))
  }

  const undoSlice = (chartId: string) => {
    const existing = map[chartId] ?? []
    onAnswer({ ...map, [chartId]: existing.slice(0, -1) })
  }

  const clearSlices = (chartId: string) => {
    onAnswer({ ...map, [chartId]: [] })
  }

  return (
    <div className="space-y-4">
      {question.charts.map((chart) => {
        const slices = map[chart.id] ?? []
        const currentTime = slices.length > 0 ? slices[slices.length - 1]!.end : 0
        const pidOptions = [
          ...chart.processes.map((p) => p.id),
          ...(chart.contextSwitchOverhead ? ['CS'] : []),
          'IDLE',
        ]
        const activePid = selectedPid[chart.id] ?? pidOptions[0]!
        return (
          <div key={chart.id} className="rounded-xl border border-line bg-ink-950/45 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-display text-[0.98rem] font-semibold text-mist-100">{chart.label}</p>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => undoSlice(chart.id)}
                  disabled={slices.length === 0}
                >
                  Undo
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm text-rose-neon/80"
                  onClick={() => clearSlices(chart.id)}
                  disabled={slices.length === 0}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Clear
                </button>
              </div>
            </div>

            {/* Live Gantt strip */}
            <div dir="ltr" className="mt-3 overflow-x-auto pb-1">
              {slices.length === 0 ? (
                <p className="rounded-lg border border-dashed border-line-soft py-3 text-center text-[0.82rem] text-mist-500">
                  No slices added yet (starting at t = 0).
                </p>
              ) : (
                <div className="flex min-w-max items-stretch">
                  {slices.map((slice, idx) => (
                    <div
                      key={idx}
                      className="flex flex-col items-center border border-cyan-neon/40 bg-cyan-neon/10 px-3 py-1.5 first:rounded-s-lg last:rounded-e-lg"
                    >
                      <span className="font-mono text-[0.82rem] font-bold text-mist-50">{slice.id}</span>
                      <span className="font-mono text-[0.68rem] text-mist-400">
                        {slice.start}–{slice.end}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Add slice row */}
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <div className="flex flex-wrap gap-1">
                {pidOptions.map((pid) => (
                  <button
                    key={pid}
                    type="button"
                    onClick={() => setSelectedPid((prev) => ({ ...prev, [chart.id]: pid }))}
                    className={cn(
                      'rounded-md border px-2.5 py-1 font-mono text-[0.76rem] font-semibold transition-colors',
                      activePid === pid
                        ? 'border-cyan-neon bg-cyan-neon/15 text-cyan-neon'
                        : 'border-line bg-ink-900/60 text-mist-400 hover:text-mist-100',
                    )}
                  >
                    {pid}
                  </button>
                ))}
              </div>
              <span className="font-mono text-[0.76rem] text-mist-400" dir="ltr">
                from t={currentTime} to
              </span>
              <input
                type="number"
                min={currentTime + 1}
                className="field !w-20 !py-1.5 font-mono text-[0.84rem]"
                value={endInput[chart.id] ?? ''}
                onChange={(e) => setEndInput((prev) => ({ ...prev, [chart.id]: e.target.value }))}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    addSlice(chart.id, activePid)
                  }
                }}
                placeholder="end"
              />
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => addSlice(chart.id, activePid)}
              >
                <Plus className="h-3.5 w-3.5" />
                Add slice
              </button>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export function TakingQuestion({
  question,
  index,
  total,
  label,
  showLessonLink = false,
  answer,
  onAnswer,
}: TakingQuestionProps) {
  const groupId = useId()
  const hintId = `${groupId}-hint`

  return (
    <section className="panel min-w-0 overflow-hidden" aria-labelledby={`${groupId}-prompt`}>
      <div className="border-b border-line-soft bg-ink-900/35 px-5 py-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-cyan-neon">
            {label ? `${label} · ` : ''}Question {index + 1} of {total}
          </span>
          <div className="flex items-center gap-1.5">
            <QuestionBookmarkButton questionId={question.id} />
          </div>
        </div>
        <div className="mt-2">
          <QuestionBadges question={question} />
        </div>
      </div>

      <div className="p-5 sm:p-6 lg:p-7">
        <h2 id={`${groupId}-prompt`} className="sr-only">
          Question {index + 1} prompt
        </h2>
        <div className="text-mist-100">
          <QuestionPrompt prompt={question.prompt} />
        </div>

        <div className="mt-5">
          {question.type === 'mcq' ? (
            <fieldset>
              <legend className="sr-only">Choose one answer</legend>
              <div className="space-y-2.5">
                {question.options.map((option) => {
                  const selected = answer === option.id
                  return (
                    <label
                      key={option.id}
                      className="quiz-option"
                      data-selected={selected}
                    >
                      <input
                        type="radio"
                        name={groupId}
                        value={option.id}
                        checked={selected}
                        onChange={() => onAnswer(option.id)}
                        className="sr-only"
                      />
                      <OptionKey>{option.id.toUpperCase()}</OptionKey>
                      <span className="min-w-0 flex-1">{option.text}</span>
                    </label>
                  )
                })}
              </div>
            </fieldset>
          ) : null}

          {question.type === 'tf' ? (
            <fieldset>
              <legend className="sr-only">Choose True or False</legend>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {(
                  [
                    { value: true, label: 'True', key: 'T' },
                    { value: false, label: 'False', key: 'F' },
                  ] as const
                ).map((option) => {
                  const selected = answer === option.value
                  return (
                    <label
                      key={option.label}
                      className="quiz-option items-center"
                      data-selected={selected}
                    >
                      <input
                        type="radio"
                        name={groupId}
                        checked={selected}
                        onChange={() => onAnswer(option.value)}
                        className="sr-only"
                      />
                      <OptionKey>{option.key}</OptionKey>
                      <span className="font-medium">{option.label}</span>
                    </label>
                  )
                })}
              </div>
            </fieldset>
          ) : null}

          {question.type === 'fill' ? (
            <fieldset>
              <legend className="mb-2 flex items-center gap-1.5 text-[0.8rem] font-medium text-mist-400">
                <PenLine className="h-4 w-4 text-cyan-neon" aria-hidden="true" />
                Complete {question.blanks.length > 1 ? 'each blank' : 'the blank'} (spelling is
                checked leniently)
              </legend>
              <div
                className={
                  question.blanks.length > 4
                    ? question.blanks.length % 6 === 0
                      ? 'grid grid-cols-2 gap-x-3 gap-y-2.5 sm:grid-cols-3 lg:grid-cols-6'
                      : 'grid grid-cols-2 gap-x-3 gap-y-2.5 sm:grid-cols-3 lg:grid-cols-5'
                    : 'space-y-3'
                }
              >
                {question.blanks.map((blank, blankIndex) => {
                  const values =
                    typeof answer === 'object' && answer !== null && !Array.isArray(answer)
                      ? (answer as Record<string, string>)
                      : {}
                  return (
                    <div key={blank.id}>
                      <label
                        htmlFor={`${groupId}-${blank.id}`}
                        className="mb-1.5 block text-[0.76rem] font-medium text-mist-400"
                      >
                        {blankLabel(blank, blankIndex, question.blanks.length)}
                      </label>
                      <input
                        id={`${groupId}-${blank.id}`}
                        type="text"
                        className="field"
                        value={values[blank.id] ?? ''}
                        onChange={(event) =>
                          onAnswer({ ...values, [blank.id]: event.target.value })
                        }
                        placeholder={question.blanks.length > 4 ? 'value' : 'Type the missing term…'}
                        autoComplete="off"
                        spellCheck={false}
                      />
                    </div>
                  )
                })}
              </div>
              {question.blanks.length > 1 ? (
                <p className="mt-2 text-[0.76rem] text-mist-500">
                  Every blank must be correct for this question to score.
                </p>
              ) : null}
            </fieldset>
          ) : null}

          {question.type === 'short' ? (
            question.parts && question.parts.length > 0 ? (
              <fieldset className="space-y-3.5">
                <legend className="flex items-center gap-1.5 text-[0.82rem] font-medium text-mist-400">
                  <PenLine className="h-4 w-4 text-cyan-neon" aria-hidden="true" />
                  Answer each part concisely — you will compare it with the model answer
                </legend>
                {question.parts.map((part, partIdx) => {
                  const values =
                    typeof answer === 'object' && answer !== null && !Array.isArray(answer)
                      ? (answer as Record<string, string>)
                      : {}
                  return (
                    <div
                      key={part.id}
                      className="rounded-xl border border-line-soft bg-ink-950/35 p-3.5"
                    >
                      <label
                        htmlFor={`${groupId}-part-${part.id}`}
                        className="mb-2 flex items-start gap-2 text-[0.88rem] font-medium text-mist-200"
                      >
                        <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded bg-cyan-neon/15 font-mono text-[0.7rem] font-bold text-cyan-neon">
                          {partIdx + 1}
                        </span>
                        <span className="min-w-0 flex-1">{part.label.en}</span>
                      </label>
                      <textarea
                        id={`${groupId}-part-${part.id}`}
                        dir={part.code ? 'ltr' : undefined}
                        className={cn(
                          'field min-h-[4.5rem] resize-y text-[0.95rem] leading-relaxed',
                          part.code && 'min-h-[8rem] font-mono text-[0.85rem]',
                        )}
                        value={values[part.id] ?? ''}
                        onChange={(event) =>
                          onAnswer({ ...values, [part.id]: event.target.value })
                        }
                        placeholder={
                          part.code ? 'Write your code or pseudocode here…' : 'Write your answer here…'
                        }
                        spellCheck={!part.code}
                      />
                    </div>
                  )
                })}
              </fieldset>
            ) : (
              <div>
                <label
                  htmlFor={`${groupId}-short`}
                  className="mb-1.5 flex items-center gap-1.5 text-[0.8rem] font-medium text-mist-400"
                >
                  <PenLine className="h-4 w-4 text-cyan-neon" aria-hidden="true" />
                  Write a concise answer
                </label>
                <textarea
                  id={`${groupId}-short`}
                  className="field min-h-[8.5rem] resize-y text-[1rem] leading-relaxed"
                  value={typeof answer === 'string' ? answer : ''}
                  onChange={(event) => onAnswer(event.target.value)}
                  placeholder="Write crisp bullet points or 2–4 direct sentences using the key technical terms."
                  spellCheck
                />
                <p className="mt-2 text-[0.76rem] text-mist-500">
                  Not scored. After you submit, compare your answer with the model answer using a checklist.
                </p>
              </div>
            )
          ) : null}

          {question.type === 'order' ? (
            <OrderInput question={question} answer={answer} onAnswer={onAnswer} />
          ) : null}

          {question.type === 'matrix' ? (
            <MatrixInput
              question={question}
              groupId={groupId}
              answer={answer}
              onAnswer={onAnswer}
            />
          ) : null}

          {question.type === 'frame-table' ? (
            <FrameTableInput question={question} groupId={groupId} answer={answer} onAnswer={onAnswer} />
          ) : null}

          {question.type === 'gantt-build' ? (
            <GanttBuildInput question={question} answer={answer} onAnswer={onAnswer} />
          ) : null}
        </div>

        {question.hint ? (
          <details className="group mt-4 rounded-lg border border-line-soft bg-ink-950/40 px-3.5 py-2.5">
            <summary className="flex cursor-pointer select-none items-center gap-1.5 text-[0.8rem] font-medium text-mist-400 hover:text-mist-200">
              <CircleHelp className="h-4 w-4 text-violet-neon" aria-hidden="true" />
              Need a nudge?
            </summary>
            <div id={hintId} className="mt-2 text-[0.95rem]">
              <FeedbackText text={question.hint} compact />
            </div>
          </details>
        ) : null}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line-soft pt-4">
          <QuestionSources question={question} />
          {showLessonLink ? <LessonLinkButton question={question} /> : null}
        </div>
      </div>
    </section>
  )
}
