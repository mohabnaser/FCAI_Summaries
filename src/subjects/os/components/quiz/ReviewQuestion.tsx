import { useState } from 'react'
import { AlertTriangle, Check, CheckCircle2, Flag, ListChecks, XCircle } from 'lucide-react'
import type { LText } from '../../types'
import type { GradedQuestion } from '../../lib/quiz'
import type { AnswerValue, GanttUserSlice } from '../../lib/grading'
import { FeedbackText, ModelAnswerView, RichText, hasDistinctArabic } from '../ui/Text'
import { useLanguage } from '../../context/LanguageContext'
import { LessonLinkButton, QuestionBadges, QuestionBookmarkButton, QuestionSources } from './QuestionMeta'
import { QuestionPrompt } from './QuestionPrompt'
import { FrameTableCorrect, FrameTableReview } from './FrameTable'
import { blankLabel, isSelfChecked } from '../../lib/quiz'
import { cn } from '../../lib/cn'

function filledAnswer(answer: AnswerValue | undefined): string | null {
  if (answer === undefined) return null
  if (typeof answer === 'string') return answer.trim() || null
  if (typeof answer === 'boolean') return answer ? 'True' : 'False'
  return null
}

function YourAnswer({ entry }: { entry: GradedQuestion }) {
  const { question, answer, detail } = entry

  if (question.type === 'mcq') {
    const chosen = question.options.find((option) => option.id === answer)
    return chosen ? (
      <p className="text-[0.95rem] text-mist-200">
        <span className="font-mono text-[0.72rem] text-mist-500">{chosen.id.toUpperCase()} · </span>
        {chosen.text}
      </p>
    ) : (
      <p className="text-[0.95rem] italic text-mist-500">Not answered</p>
    )
  }

  if (question.type === 'tf') {
    return typeof answer === 'boolean' ? (
      <p className="text-[0.95rem] text-mist-200">{answer ? 'True' : 'False'}</p>
    ) : (
      <p className="text-[0.95rem] italic text-mist-500">Not answered</p>
    )
  }

  if (question.type === 'fill') {
    const values =
      typeof answer === 'object' && answer !== null && !Array.isArray(answer)
        ? (answer as Record<string, string>)
        : {}
    return (
      <div className="space-y-1">
        {question.blanks.map((blank, index) => (
          <p key={blank.id} className="text-[0.95rem] text-mist-200">
            <span className="text-mist-500">
              {question.blanks.length > 1
                ? `${blankLabel(blank, index, question.blanks.length)}: `
                : 'Answer: '}
            </span>
            {values[blank.id]?.trim() ? (
              values[blank.id]
            ) : (
              <span className="italic text-mist-500">Not answered</span>
            )}
          </p>
        ))}
      </div>
    )
  }

  if (question.type === 'order') {
    const ranked = Array.isArray(answer) ? answer : []
    if (ranked.length === 0) {
      return <p className="text-[0.95rem] italic text-mist-500">Not answered</p>
    }
    const byId = new Map(question.items.map((item) => [item.id, item.label]))
    return (
      <ol className="space-y-1">
        {ranked.map((id, idx) => {
          const ok = detail.positionResults?.[idx]
          return (
            <li key={`${id}-${idx}`} className="flex items-center gap-2 text-[0.9rem]">
              <span
                className={cn(
                  'flex h-5 w-5 flex-none items-center justify-center rounded font-mono text-[0.7rem] font-bold',
                  ok
                    ? 'bg-teal-neon/20 text-teal-neon'
                    : 'bg-rose-neon/20 text-rose-neon',
                )}
              >
                {idx + 1}
              </span>
              <span className="text-mist-200">{byId.get(id) ?? id}</span>
            </li>
          )
        })}
      </ol>
    )
  }

  if (question.type === 'matrix') {
    const values =
      typeof answer === 'object' && answer !== null && !Array.isArray(answer)
        ? (answer as Record<string, string>)
        : {}
    const anyFilled = Object.values(values).some((v) => v.trim().length > 0)
    if (!anyFilled) return <p className="text-[0.95rem] italic text-mist-500">Not answered</p>
    return (
      <div className="space-y-1.5 text-[0.86rem]">
        {question.rows.map((row, rowIdx) => (
          <div key={rowIdx} className="flex flex-wrap items-center gap-1.5">
            <span className="font-mono font-semibold text-mist-300">{row.label}:</span>
            {row.cells.map((cell) => {
              const ok = detail.cellResults?.[cell.id]
              const val = values[cell.id]?.trim() || '—'
              return (
                <span
                  key={cell.id}
                  className={cn(
                    'rounded border px-1.5 py-0.5 font-mono text-[0.78rem]',
                    ok
                      ? 'border-teal-neon/40 bg-teal-neon/10 text-teal-200'
                      : 'border-rose-neon/40 bg-rose-neon/10 text-rose-200',
                  )}
                >
                  {val}
                </span>
              )
            })}
          </div>
        ))}
      </div>
    )
  }

  if (question.type === 'frame-table') {
    return <FrameTableReview question={question} answer={answer} results={detail.cellResults} />
  }

  if (question.type === 'gantt-build') {
    const map =
      typeof answer === 'object' && answer !== null && !Array.isArray(answer)
        ? (answer as Record<string, GanttUserSlice[]>)
        : {}
    const anySlices = Object.values(map).some((s) => Array.isArray(s) && s.length > 0)
    if (!anySlices) return <p className="text-[0.95rem] italic text-mist-500">Not answered</p>
    return (
      <div className="space-y-2 text-[0.85rem]">
        {question.charts.map((chart) => {
          const slices = map[chart.id] ?? []
          const ok = detail.chartResults?.[chart.id]
          return (
            <div key={chart.id}>
              <span
                className={cn(
                  'font-mono text-[0.74rem] font-semibold',
                  ok ? 'text-teal-neon' : 'text-rose-neon',
                )}
              >
                {chart.label}:{' '}
              </span>
              <span className="font-mono text-mist-200" dir="ltr">
                {slices.length > 0
                  ? slices.map((s) => `${s.id}[${s.start}–${s.end}]`).join(' · ')
                  : 'Empty'}
              </span>
            </div>
          )
        })}
      </div>
    )
  }

  if (
    question.type === 'short' &&
    question.parts &&
    typeof answer === 'object' &&
    answer !== null &&
    !Array.isArray(answer)
  ) {
    const map = answer as Record<string, string>
    const anyFilled = Object.values(map).some((v) => v.trim().length > 0)
    if (!anyFilled) return <p className="text-[0.95rem] italic text-mist-500">Not answered</p>
    return (
      <div className="space-y-2">
        {question.parts.map((part, idx) => (
          <div key={part.id} className="text-[0.9rem]">
            <p className="font-mono text-[0.72rem] text-mist-400">
              {idx + 1}. {part.label.en}
            </p>
            <p className="mt-0.5 whitespace-pre-wrap text-mist-200">
              {map[part.id]?.trim() || <span className="italic text-mist-500">Not answered</span>}
            </p>
          </div>
        ))}
      </div>
    )
  }

  const text = filledAnswer(answer)
  return text ? (
    <p className="whitespace-pre-wrap text-[0.95rem] leading-relaxed text-mist-200">{text}</p>
  ) : (
    <p className="text-[0.95rem] italic text-mist-500">Not answered</p>
  )
}

function OptionBreakdown({ entry }: { entry: GradedQuestion }) {
  const { question, answer } = entry
  if (question.type !== 'mcq' && question.type !== 'tf') return null

  const options =
    question.type === 'mcq'
      ? question.options.map((option) => ({
          key: option.id,
          label: option.id.toUpperCase(),
          text: option.text,
          note: question.optionNotes?.[option.id],
          correct: option.id === question.correct,
          selected: answer === option.id,
        }))
      : (['true', 'false'] as const).map((key) => ({
          key,
          label: key === 'true' ? 'T' : 'F',
          text: key === 'true' ? 'True' : 'False',
          note: question.optionNotes?.[key],
          correct: question.correct === (key === 'true'),
          selected: answer === (key === 'true'),
        }))

  return (
    <div className="mt-3 space-y-1.5">
      <p className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-mist-500">
        Option review
      </p>
      {options.map((option) => (
        <div
          key={option.key}
          className={cn(
            'rounded-lg border p-2.5',
            option.correct
              ? 'border-teal-neon/35 bg-teal-neon/[0.055]'
              : option.selected
                ? 'border-rose-neon/35 bg-rose-neon/[0.045]'
                : 'border-line-soft bg-ink-950/30',
          )}
        >
          <div className="flex items-start gap-2">
            <span
              className={cn(
                'mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded border font-mono text-[0.7rem]',
                option.correct
                  ? 'border-teal-neon/45 text-teal-neon'
                  : option.selected
                    ? 'border-rose-neon/45 text-rose-neon'
                    : 'border-line text-mist-500',
              )}
            >
              {option.label}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[0.9rem] leading-snug text-mist-200">{option.text}</p>
              <div className="mt-1 flex flex-wrap items-center gap-1.5">
                {option.correct ? (
                  <span className="badge badge-teal">
                    <Check className="h-2.5 w-2.5" aria-hidden="true" />
                    Correct answer
                  </span>
                ) : null}
                {option.selected ? (
                  <span className={cn('badge', option.correct ? 'badge-teal' : 'badge-rose')}>
                    Your answer
                  </span>
                ) : null}
              </div>
              {option.note ? (
                <div className="mt-1.5 text-[0.85rem]">
                  <FeedbackText text={option.note} compact />
                </div>
              ) : null}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

function SelfCheckList({ entry }: { entry: GradedQuestion }) {
  const { isArabic } = useLanguage()
  const [ticked, setTicked] = useState<ReadonlySet<string>>(new Set())
  const { question } = entry
  if (question.type !== 'short') return null

  const points: Array<{ id: string; label: LText }> = question.rubric?.length
    ? question.rubric.map((item) => ({ id: item.id, label: item.label }))
    : question.keywordGroups.map((group) => ({ id: group.label, label: { en: group.label } }))

  const toggle = (id: string) =>
    setTicked((previous) => {
      const next = new Set(previous)
      if (!next.delete(id)) next.add(id)
      return next
    })

  return (
    <fieldset className="mt-3 rounded-lg border border-line-soft bg-ink-950/35 p-3.5">
      <legend className="px-1 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-mist-400">
        Check your answer ({ticked.size}/{points.length})
      </legend>
      <p className="text-[0.84rem] leading-relaxed text-mist-300">
        Read the model answer, then tick each point your answer explains correctly. Using the right words is not
        enough: check that each idea is attached to the right term.
      </p>
      {isArabic ? (
        <p className="mt-1 text-[0.84rem] leading-relaxed text-mist-400" lang="ar" dir="rtl">
          اقرا الـ model answer، وعلّم على كل نقطة إجابتك شرحتها صح. وجود الكلمة لوحده مش كفاية: اتأكد إن كل فكرة
          مكتوبة مع المصطلح بتاعها.
        </p>
      ) : null}
      <ul className="mt-2.5 space-y-1.5">
        {points.map((point) => (
          <li key={point.id}>
            <label
              className={cn(
                'flex cursor-pointer items-start gap-2.5 rounded-lg border px-2.5 py-2 text-[0.86rem]',
                ticked.has(point.id)
                  ? 'border-teal-neon/35 bg-teal-neon/[0.06] text-mist-100'
                  : 'border-line-soft bg-ink-900/30 text-mist-200',
              )}
            >
              <input
                type="checkbox"
                className="mt-1 h-4 w-4 flex-none accent-teal-neon"
                checked={ticked.has(point.id)}
                onChange={() => toggle(point.id)}
              />
              <span className="min-w-0 flex-1">
                <RichText text={point.label.en} />
                {isArabic && hasDistinctArabic(point.label) ? (
                  <span className="ar-inline !mt-0.5 !text-[0.82rem]" lang="ar" dir="rtl">
                    <RichText text={point.label.ar!} rtl />
                  </span>
                ) : null}
              </span>
            </label>
          </li>
        ))}
      </ul>
    </fieldset>
  )
}

export function ReviewQuestion({
  entry,
  index,
  total,
  label,
  showLessonLink = false,
}: {
  entry: GradedQuestion
  index: number
  total: number
  /** Printed number on the exam paper, e.g. `Q2.3a`. */
  label?: string
  /** Past exams only: a button to the lesson part that explains the question. */
  showLessonLink?: boolean
}) {
  const { question, detail, correctAnswer } = entry
  const selfChecked = isSelfChecked(question)
  const scored = !question.unscored && !selfChecked
  const status = scored ? (detail.correct ? 'correct' : 'incorrect') : selfChecked ? 'self-check' : 'flagged'

  return (
    <article
      id={`review-${question.id}`}
      className={cn(
        'panel overflow-hidden border',
        status === 'correct'
          ? 'border-teal-neon/20'
          : status === 'incorrect'
            ? 'border-rose-neon/20'
            : 'border-amber-neon/25',
      )}
    >
      <div className="border-b border-line-soft bg-ink-900/40 px-4 py-3 sm:px-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-mist-500">
              {label ? `${label} · ` : ''}{index + 1} / {total}
            </span>
            <span
              className={cn(
                'badge',
                status === 'correct'
                  ? 'badge-teal'
                  : status === 'incorrect'
                    ? 'badge-rose'
                    : 'badge-amber',
              )}
            >
              {status === 'correct' ? (
                <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
              ) : status === 'incorrect' ? (
                <XCircle className="h-3 w-3" aria-hidden="true" />
              ) : status === 'self-check' ? (
                <ListChecks className="h-3 w-3" aria-hidden="true" />
              ) : (
                <Flag className="h-3 w-3" aria-hidden="true" />
              )}
              {status === 'correct'
                ? 'Correct'
                : status === 'incorrect'
                  ? 'Incorrect'
                  : status === 'self-check'
                    ? 'Self-check'
                    : 'Review only'}
            </span>
            {detail.earnedRatio !== undefined &&
            !detail.correct &&
            detail.earnedRatio > 0 &&
            scored ? (
              <span className="badge badge-amber">
                {Math.round(detail.earnedRatio * 100)}% criteria matched
              </span>
            ) : null}
          </div>
          <div className="flex items-center gap-1">
            <QuestionBookmarkButton questionId={question.id} />
          </div>
        </div>
        <div className="mt-2">
          <QuestionBadges question={question} />
        </div>
      </div>

      <div className="p-4 sm:p-5">
        <div className="text-[1.04rem] leading-relaxed text-mist-100">
          <QuestionPrompt prompt={question.prompt} />
        </div>

        {question.unscored ? (
          <div className="mt-3 flex items-start gap-2 rounded-lg border border-amber-neon/25 bg-amber-neon/[0.05] p-2.5">
            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 flex-none text-amber-neon" aria-hidden="true" />
            <p className="text-[0.8rem] leading-relaxed text-mist-300">
              This source item has ambiguous or incomplete wording. It is shown with the best
              supported reading but is excluded from your score.
            </p>
          </div>
        ) : null}

        <div className={cn('mt-4 grid grid-cols-1 gap-2.5', question.type !== 'frame-table' && 'sm:grid-cols-2')}>
          <div className="rounded-lg border border-line-soft bg-ink-950/35 p-3">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-mist-500">
              Your answer
            </p>
            <div className="mt-1.5">
              <YourAnswer entry={entry} />
            </div>
          </div>
          <div
            className={cn(
              'rounded-lg border p-3',
              status === 'correct'
                ? 'border-teal-neon/25 bg-teal-neon/[0.045]'
                : 'border-line-soft bg-ink-950/35',
            )}
          >
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-teal-200">
              {question.type === 'short' ? 'Model answer (full marks)' : 'Correct answer'}
            </p>
            <div className="mt-1.5">
              {question.type === 'short' ? (
                <ModelAnswerView text={correctAnswer} />
              ) : question.type === 'frame-table' ? (
                <FrameTableCorrect question={question} />
              ) : (
                <p className="whitespace-pre-wrap text-[0.95rem] leading-relaxed text-mist-100">
                  {correctAnswer}
                </p>
              )}
            </div>
          </div>
        </div>

        <OptionBreakdown entry={entry} />
        <SelfCheckList entry={entry} />

        <div className="mt-4 rounded-lg border border-line-soft bg-ink-900/40 p-3.5">
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.13em] text-cyan-neon">
            Explanation
          </p>
          <div className="mt-1.5">
            <FeedbackText text={question.explanation} />
          </div>
          {showLessonLink ? (
            <div className="mt-3">
              <LessonLinkButton question={question} showPart />
            </div>
          ) : null}
        </div>

        <div className="mt-2.5 rounded-lg border border-amber-neon/20 bg-amber-neon/[0.045] p-3">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-amber-neon">
            Key takeaway
          </p>
          <div className="mt-1">
            <FeedbackText text={question.takeaway} />
          </div>
        </div>

        <div className="mt-3 border-t border-line-soft pt-2.5">
          <QuestionSources question={question} />
        </div>
      </div>
    </article>
  )
}
