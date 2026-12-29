import { useEffect, useMemo, useState } from 'react'
import {
  AlertTriangle,
  CheckCircle2,
  Code2,
  Cpu,
  Eye,
  Play,
  RotateCcw,
  ShieldAlert,
  Trophy,
  XCircle,
} from 'lucide-react'
import type { Difficulty, Question, QuestionType } from '../types'
import { gradeQuestion, type UnifiedGradeResult } from '../lib/grade'
import { useProgress, type QuizAnswerMeta } from '../lib/progress'
import { BiDiText } from './BiDiText'
import { CodeBlock } from './CodeBlock'
import { WorkedSolution } from './WorkedSolution'

const OPTION_KEYS = ['A', 'B', 'C', 'D', 'E', 'F']

const TYPE_LABEL: Record<QuestionType, { label: string; tone: string }> = {
  mcq: { label: 'Multiple Choice', tone: 'blue' },
  truefalse: { label: 'True / False', tone: 'blue' },
  numeric: { label: 'Numeric', tone: 'amber' },
  machinecode: { label: 'Machine Code', tone: 'violet' },
  mips: { label: 'MIPS Assembly', tone: 'emerald' },
  rubric: { label: 'Written Rubric', tone: 'rose' },
}

const DIFF_LABEL: Record<Difficulty, { label: string; tone: string }> = {
  easy: { label: 'Basic', tone: 'emerald' },
  medium: { label: 'Medium', tone: 'blue' },
  hard: { label: 'Advanced', tone: 'amber' },
  exam: { label: 'Exam Question', tone: 'violet' },
}

function numericPlaceholder(fmt?: Question['expectFormat']): string {
  switch (fmt) {
    case 'percent':
      return 'Enter value... (e.g. 66.56 or 66.56%)'
    case 'hex':
      return 'Enter value... (e.g. 0x08100004)'
    case 'binary':
      return 'Enter value... (e.g. 110000 or 0b110000)'
    default:
      return 'Enter value... (e.g. 2.5, 5/2, or 2.5e9)'
  }
}

function expectedMcqIndex(q: Question): number {
  if (!q.options) return -1
  if (typeof q.answer === 'number') return q.answer
  const target = String(q.answer).trim()
  return q.options.findIndex((o) => o.trim() === target)
}

function expectedTrueFalseBool(q: Question): boolean {
  if (typeof q.answer === 'boolean') return q.answer
  const s = String(q.answer).trim().toLowerCase()
  return s === 'true' || s === 'صح' || s === '1'
}

export interface QuestionGraderProps {
  question: Question
  index?: number
  total?: number
  showMeta?: boolean
  submitLabel?: string
  onGraded?: (result: UnifiedGradeResult) => void
}

export function QuestionGrader({
  question,
  index,
  total,
  showMeta = true,
  submitLabel,
  onGraded,
}: QuestionGraderProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [tfChoice, setTfChoice] = useState<'True' | 'False' | null>(null)
  const [numericInput, setNumericInput] = useState('')
  const [mcFields, setMcFields] = useState<Record<string, string>>({})
  const [mcHex, setMcHex] = useState('')
  const [mipsCode, setMipsCode] = useState(question.mipsSpec?.starterCode ?? '')
  const [writtenAnswer, setWrittenAnswer] = useState('')
  const [rubricRevealed, setRubricRevealed] = useState(false)
  const [checkedRubricIds, setCheckedRubricIds] = useState<string[]>([])
  const [result, setResult] = useState<UnifiedGradeResult | null>(null)

  // Reset internal state cleanly whenever question changes
  useEffect(() => {
    setSelectedIndex(null)
    setTfChoice(null)
    setNumericInput('')
    setMcFields({})
    setMcHex('')
    setMipsCode(question.mipsSpec?.starterCode ?? '')
    setWrittenAnswer('')
    setRubricRevealed(false)
    setCheckedRubricIds([])
    setResult(null)
  }, [question.id, question.mipsSpec?.starterCode])

  const typeMeta = TYPE_LABEL[question.type]
  const diffMeta = DIFF_LABEL[question.difficulty]

  function handleCheck() {
    let graded: UnifiedGradeResult
    if (question.type === 'mcq') {
      if (selectedIndex === null) return
      graded = gradeQuestion(question, { selectedIndex })
    } else if (question.type === 'truefalse') {
      if (tfChoice === null) return
      graded = gradeQuestion(question, tfChoice)
    } else if (question.type === 'numeric') {
      if (!numericInput.trim()) return
      graded = gradeQuestion(question, { text: numericInput })
    } else if (question.type === 'machinecode') {
      graded = gradeQuestion(question, { fields: mcFields, hex: mcHex })
    } else if (question.type === 'mips') {
      graded = gradeQuestion(question, { code: mipsCode })
    } else {
      graded = gradeQuestion(question, {
        text: writtenAnswer,
        checkedIds: checkedRubricIds,
      })
    }
    setResult(graded)
    onGraded?.(graded)
  }

  function handleRetry() {
    setResult(null)
    if (question.type === 'mcq') setSelectedIndex(null)
    if (question.type === 'truefalse') setTfChoice(null)
    if (question.type === 'rubric') {
      setRubricRevealed(false)
      setCheckedRubricIds([])
    }
  }

  function toggleRubricPoint(id: string) {
    setCheckedRubricIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  const canSubmit = useMemo(() => {
    if (question.type === 'mcq') return selectedIndex !== null
    if (question.type === 'truefalse') return tfChoice !== null
    if (question.type === 'numeric') return numericInput.trim().length > 0
    if (question.type === 'machinecode') {
      return (
        Object.values(mcFields).some((v) => v.trim().length > 0) ||
        mcHex.trim().length > 0
      )
    }
    if (question.type === 'mips') return mipsCode.trim().length > 0
    return rubricRevealed
  }, [
    question.type,
    selectedIndex,
    tfChoice,
    numericInput,
    mcFields,
    mcHex,
    mipsCode,
    rubricRevealed,
  ])

  const rubricTotals = useMemo(() => {
    const pts = question.rubric ?? []
    const total = pts.reduce((s, r) => s + r.marks, 0)
    const earned = pts
      .filter((r) => checkedRubricIds.includes(r.id))
      .reduce((s, r) => s + r.marks, 0)
    return { earned, total, pct: total > 0 ? Math.round((earned / total) * 100) : 0 }
  }, [question.rubric, checkedRubricIds])

  const feedbackTone = !result
    ? ''
    : result.ok
      ? 'ok'
      : result.scoreRatio > 0
        ? 'partial'
        : 'bad'

  const rightMcqIdx = expectedMcqIndex(question)
  const rightTf = expectedTrueFalseBool(question)

  return (
    <article className="quiz-card stack-sm" data-question-id={question.id}>
      {question.parentContext && (
        <div className="pinned-context">
          <div className="eyebrow" style={{ marginBottom: 6 }}>
            Shared Question Context
          </div>
          <BiDiText text={question.parentContext} block />
        </div>
      )}

      {showMeta && (
        <div className="row between wrap">
          <div className="row wrap" style={{ gap: 8 }}>
            {index !== undefined && (
              <span className="badge blue" dir="ltr">
                {total !== undefined ? `Question ${index + 1} of ${total}` : `Q${index + 1}`}
              </span>
            )}
            <span className={`badge ${typeMeta.tone}`}>{typeMeta.label}</span>
            <span className={`badge ${diffMeta.tone}`}>{diffMeta.label}</span>
            {question.marks !== undefined && (
              <span className="badge amber">
                {question.marks} {question.marks === 1 ? 'mark' : 'marks'}
              </span>
            )}
          </div>
          {question.source && <span className="badge">{question.source}</span>}
        </div>
      )}

      <div style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--ink)' }}>
        <BiDiText text={question.prompt} block />
      </div>

      {question.code && (
        <CodeBlock
          code={question.code}
          language={question.language ?? 'mips'}
          compact
        />
      )}

      {/* 1. MCQ */}
      {question.type === 'mcq' && question.options && (
        <div className="option-list">
          {question.options.map((opt, oi) => {
            const isSelected = selectedIndex === oi
            const isRight = oi === rightMcqIdx
            let cls = 'option-btn'
            if (result) {
              if (isRight) cls += ' correct'
              else if (isSelected && !isRight) cls += ' wrong'
            } else if (isSelected) {
              cls += ' selected'
            }
            return (
              <button
                type="button"
                key={`${question.id}-opt-${oi}`}
                className={cls}
                disabled={Boolean(result)}
                onClick={() => setSelectedIndex(oi)}
              >
                <span className="option-key">{OPTION_KEYS[oi] ?? oi + 1}</span>
                <span style={{ flex: 1 }}>
                  <BiDiText text={opt} />
                </span>
              </button>
            )
          })}
        </div>
      )}

      {/* 2. True / False */}
      {question.type === 'truefalse' && (
        <div className="grid-2" style={{ marginTop: 8 }}>
          {(
            [
              { val: 'True', label: 'True', key: '✓', bool: true },
              { val: 'False', label: 'False', key: '✗', bool: false },
            ] as const
          ).map((item) => {
            const isSelected = tfChoice === item.val
            const isRight = rightTf === item.bool
            let cls = 'option-btn'
            if (result) {
              if (isRight) cls += ' correct'
              else if (isSelected && !isRight) cls += ' wrong'
            } else if (isSelected) {
              cls += ' selected'
            }
            return (
              <button
                type="button"
                key={item.val}
                className={cls}
                disabled={Boolean(result)}
                onClick={() => setTfChoice(item.val)}
              >
                <span className="option-key">{item.key}</span>
                <span>{item.label}</span>
              </button>
            )
          })}
        </div>
      )}

      {/* 3. Numeric */}
      {question.type === 'numeric' && (
        <div className="stack-sm" style={{ marginTop: 8 }}>
          <div className="row" style={{ alignItems: 'stretch' }}>
            <input
              type="text"
              className="input-field"
              dir="ltr"
              style={{ fontFamily: 'var(--font-mono)', textAlign: 'left' }}
              value={numericInput}
              disabled={Boolean(result)}
              placeholder={numericPlaceholder(question.expectFormat)}
              aria-label="Numeric answer"
              onChange={(e) => setNumericInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !result && numericInput.trim()) {
                  handleCheck()
                }
              }}
            />
            {question.unit && (
              <span
                className="badge blue"
                dir="ltr"
                style={{ paddingInline: 14, fontSize: 14, fontFamily: 'var(--font-mono)' }}
              >
                {question.unit}
              </span>
            )}
          </div>
          <div className="row wrap" style={{ gap: 8, fontSize: 'var(--text-xs)' }}>
            <span className="muted">
              Expected format:{' '}
              <strong style={{ color: 'var(--ink)' }}>
                {question.expectFormat === 'percent'
                  ? 'Percentage (%)'
                  : question.expectFormat === 'hex'
                    ? 'Hexadecimal (Hex)'
                    : question.expectFormat === 'binary'
                      ? 'Binary'
                      : 'Decimal or fraction'}
              </strong>
            </span>
            {question.tolerance !== undefined && question.tolerance > 0 && (
              <span className="muted" dir="ltr">
                (±{question.tolerance})
              </span>
            )}
          </div>
        </div>
      )}

      {/* 4. Machine Code Field-by-Field Builder */}
      {question.type === 'machinecode' && question.machineCode && (
        <div className="stack-sm" style={{ marginTop: 6 }}>
          <div className="row between wrap" style={{ gap: 8 }}>
            <span className="badge violet" dir="ltr">
              {question.machineCode.format}-Format (32 bits)
            </span>
            <code className="code-inline" dir="ltr">
              {question.machineCode.instruction}
            </code>
          </div>
          <div className="muted" style={{ fontSize: 'var(--text-xs)' }}>
            Enter decimal, binary, or 0x hex for each field (e.g. 48, -4, 110000, or 0xFFFC).
          </div>

          <div className="mc-field-grid">
            {question.machineCode.fields.map((field) => {
              const fieldRes = result?.machineCodeDetail?.fields.find(
                (f) => f.name === field.name,
              )
              const boxCls = fieldRes
                ? fieldRes.ok
                  ? 'mc-field-box ok'
                  : 'mc-field-box bad'
                : 'mc-field-box'
              return (
                <div className={boxCls} key={field.name}>
                  <div className="mc-field-label">
                    <span>{field.name}</span>
                    <span className="muted" style={{ fontWeight: 500 }}>
                      {field.bits}b
                    </span>
                  </div>
                  <input
                    type="text"
                    className="mc-field-input"
                    dir="ltr"
                    value={mcFields[field.name] ?? ''}
                    disabled={Boolean(result)}
                    placeholder={field.hint ?? (field.signed ? '-4 / hex' : '0')}
                    aria-label={`${field.name} (${field.bits} bits)`}
                    onChange={(e) =>
                      setMcFields((prev) => ({ ...prev, [field.name]: e.target.value }))
                    }
                  />
                  {fieldRes && (
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 12,
                        textAlign: 'center',
                        color: fieldRes.ok ? 'var(--emerald)' : 'var(--rose)',
                        wordBreak: 'break-all',
                      }}
                    >
                      <div>dec: {fieldRes.expectedDecimal}</div>
                      <div>{fieldRes.expectedBinary}</div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          <div className="row wrap" style={{ gap: 10, marginTop: 4 }}>
            <label
              className="muted"
              htmlFor={`mc-hex-${question.id}`}
              style={{ fontSize: 'var(--text-sm)' }}
            >
              Full 32-bit Hex word (optional):
            </label>
            <input
              id={`mc-hex-${question.id}`}
              type="text"
              className="input-field"
              dir="ltr"
              style={{
                maxWidth: 210,
                fontFamily: 'var(--font-mono)',
                padding: '7px 12px',
              }}
              value={mcHex}
              disabled={Boolean(result)}
              placeholder="0x........"
              onChange={(e) => setMcHex(e.target.value)}
            />
            {result?.machineCodeDetail && (
              <span className="badge emerald" dir="ltr">
                Hex: {result.machineCodeDetail.expectedHex}
              </span>
            )}
          </div>
        </div>
      )}

      {/* 5. Semantic MIPS Assembly Editor & Auto-Grader */}
      {question.type === 'mips' && (
        <div className="stack-sm" style={{ marginTop: 6 }}>
          {question.mipsSpec && (
            <div className="row wrap" style={{ gap: 8 }}>
              {question.mipsSpec.requiredOpcodes && question.mipsSpec.requiredOpcodes.length > 0 && (
                <span className="badge emerald">
                  <Code2 size={14} aria-hidden /> Required opcodes:{' '}
                  <span dir="ltr">{question.mipsSpec.requiredOpcodes.join(', ')}</span>
                </span>
              )}
              {question.mipsSpec.forbiddenOpcodes &&
                question.mipsSpec.forbiddenOpcodes.length > 0 && (
                  <span className="badge rose">
                    <ShieldAlert size={14} aria-hidden /> Forbidden opcodes:{' '}
                    <span dir="ltr">{question.mipsSpec.forbiddenOpcodes.join(', ')}</span>
                  </span>
                )}
              {question.mipsSpec.testCases.some((tc) => tc.simulateContention) && (
                <span className="badge violet">
                  <Cpu size={14} aria-hidden /> Includes Contention Retry Test
                </span>
              )}
            </div>
          )}

          <textarea
            className="code-textarea code-editor-area"
            dir="ltr"
            spellCheck={false}
            value={mipsCode}
            onChange={(e) => {
              setMipsCode(e.target.value)
              if (result) setResult(null)
            }}
            placeholder="# Write MIPS assembly instructions here..."
            aria-label="MIPS code editor"
          />

          <div className="row wrap" style={{ gap: 10 }}>
            <button
              type="button"
              className="btn btn-primary"
              disabled={!mipsCode.trim()}
              onClick={handleCheck}
            >
              <Play size={16} aria-hidden /> Auto-Grade Code
            </button>
            {question.mipsSpec?.starterCode && (
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => {
                  setMipsCode(question.mipsSpec?.starterCode ?? '')
                  setResult(null)
                }}
              >
                <RotateCcw size={14} aria-hidden /> Reset Starter Code
              </button>
            )}
          </div>

          {result?.mipsDetail && (
            <div className="stack-sm" style={{ marginTop: 4 }}>
              {result.mipsDetail.assemblyError && (
                <div className="callout trap">
                  <div className="callout-title">
                    <XCircle size={17} aria-hidden /> Assembly Error
                  </div>
                  <BiDiText text={result.mipsDetail.assemblyError} block />
                </div>
              )}

              {result.mipsDetail.opcodeIssues.length > 0 && (
                <div className="callout tip">
                  <div className="callout-title">
                    <AlertTriangle size={17} aria-hidden /> Instruction Constraints
                  </div>
                  <ul>
                    {result.mipsDetail.opcodeIssues.map((issue, idx) => (
                      <li key={idx}>
                        <BiDiText text={issue} block />
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {result.mipsDetail.cases.length > 0 && (
                <div className="stack-sm">
                  {result.mipsDetail.cases.map((tc, idx) => (
                    <div
                      key={`${tc.name}-${idx}`}
                      className="card-pad-sm"
                      style={{
                        borderRadius: 12,
                        border: `1.5px solid ${tc.passed ? 'var(--emerald-border)' : 'var(--rose-border)'}`,
                        background: tc.passed ? 'var(--emerald-soft)' : 'var(--rose-soft)',
                      }}
                    >
                      <div className="row between wrap" style={{ gap: 8 }}>
                        <div className="row" style={{ gap: 8 }}>
                          {tc.passed ? (
                            <CheckCircle2 size={18} color="var(--emerald)" aria-hidden />
                          ) : (
                            <XCircle size={18} color="var(--rose)" aria-hidden />
                          )}
                          <strong>{tc.name}</strong>
                          {tc.contentionSimulated && (
                            <span className="badge violet">Contention Retry Test</span>
                          )}
                        </div>
                        <span className="badge" dir="ltr">
                          {tc.stepsExecuted} steps
                        </span>
                      </div>
                      <div style={{ marginTop: 6, fontSize: 'var(--text-sm)' }}>
                        <BiDiText text={tc.noteAr} block />
                      </div>
                      {tc.mismatches.length > 0 && (
                        <div
                          className="ltr-block"
                          style={{
                            marginTop: 8,
                            fontFamily: 'var(--font-mono)',
                            fontSize: 13,
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 4,
                          }}
                        >
                          {tc.mismatches.map((mm, mIdx) => (
                            <div key={mIdx}>
                              {mm.target}: expected {mm.expected}, got {mm.actual}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* 6. Written / Rubric Self-Grading */}
      {question.type === 'rubric' && (
        <div className="stack-sm" style={{ marginTop: 6 }}>
          <textarea
            className="textarea-field"
            rows={4}
            value={writtenAnswer}
            onChange={(e) => setWrittenAnswer(e.target.value)}
            placeholder="Write your brief answer here before comparing with the model answer..."
            aria-label="Written answer"
          />

          {!rubricRevealed ? (
            <div>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setRubricRevealed(true)}
              >
                <Eye size={16} aria-hidden /> Show Model Answer &amp; Self-Grade
              </button>
            </div>
          ) : (
            <div className="stack-sm">
              {question.modelAnswer && (
                <div className="callout rule">
                  <div className="callout-title">Model Answer</div>
                  <BiDiText text={question.modelAnswer} block />
                </div>
              )}

              {question.rubric && question.rubric.length > 0 && (
                <div>
                  <div className="row between wrap" style={{ marginBottom: 6 }}>
                    <strong>Self-Grading Rubric (check every point you covered):</strong>
                    <span className="badge blue" dir="ltr">
                      {rubricTotals.earned} / {rubricTotals.total} ({rubricTotals.pct}%)
                    </span>
                  </div>
                  <div className="rubric-list">
                    {question.rubric.map((pt) => {
                      const checked = checkedRubricIds.includes(pt.id)
                      return (
                        <label className="rubric-item" key={pt.id}>
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => {
                              toggleRubricPoint(pt.id)
                              if (result) setResult(null)
                            }}
                          />
                          <span style={{ flex: 1 }}>
                            <BiDiText text={pt.label} />
                          </span>
                          <span className="badge amber">
                            {pt.marks} {pt.marks === 1 ? 'mark' : 'marks'}
                          </span>
                        </label>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Action buttons for non-MIPS types */}
      {question.type !== 'mips' && (
        <div className="row wrap" style={{ gap: 10, marginTop: 6 }}>
          {!result && (question.type !== 'rubric' || rubricRevealed) && (
            <button
              type="button"
              className="btn btn-primary"
              disabled={!canSubmit}
              onClick={handleCheck}
            >
              {submitLabel ??
                (question.type === 'rubric' ? 'Confirm Self-Grade' : 'Check Answer')}
            </button>
          )}
          {result && (
            <button type="button" className="btn btn-ghost btn-sm" onClick={handleRetry}>
              <RotateCcw size={15} aria-hidden /> Reset
            </button>
          )}
        </div>
      )}

      {/* Feedback + Explanation + Worked Solution + Exam Pitfall */}
      {result && (
        <div className={`feedback-box ${feedbackTone} stack-sm`}>
          <div className="row between wrap" style={{ gap: 8 }}>
            <div className="row" style={{ gap: 8 }}>
              {result.ok ? (
                <CheckCircle2 size={20} color="var(--emerald)" aria-hidden />
              ) : result.scoreRatio > 0 ? (
                <AlertTriangle size={20} color="var(--amber)" aria-hidden />
              ) : (
                <XCircle size={20} color="var(--rose)" aria-hidden />
              )}
              <strong style={{ fontSize: 16 }}>
                {result.ok
                  ? 'Correct!'
                  : result.scoreRatio > 0
                    ? `Partial Credit (${Math.round(result.scoreRatio * 100)}%)`
                    : 'Not quite'}
              </strong>
            </div>
            <span
              className={`badge ${result.ok ? 'emerald' : result.scoreRatio > 0 ? 'amber' : 'rose'}`}
              dir="ltr"
            >
              {Math.round(result.scoreRatio * 100)}%
            </span>
          </div>

          <div
            style={{
              fontWeight: result.numericDetail?.diagnosed ? 700 : 500,
              color: 'var(--ink)',
            }}
          >
            <BiDiText text={result.feedbackAr} block />
          </div>

          {!result.ok && question.type !== 'rubric' && question.type !== 'mips' && (
            <div style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-2)' }}>
              <strong>Correct Answer: </strong>
              <BiDiText text={result.correctDisplay} />
            </div>
          )}

          {question.explanation && (
            <div
              style={{
                paddingTop: 8,
                borderTop: '1px dashed var(--border-strong)',
                color: 'var(--ink-2)',
              }}
            >
              <strong
                style={{
                  display: 'block',
                  marginBottom: 4,
                  fontSize: 'var(--text-xs)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em',
                  color: 'var(--muted)',
                }}
              >
                Explanation
              </strong>
              <BiDiText text={question.explanation} block />
            </div>
          )}

          {question.steps && question.steps.length > 0 && (
            <WorkedSolution
              steps={question.steps}
              final={result.correctDisplay}
              trap={question.pitfall}
              defaultExpanded={!result.ok}
              title="Step-by-Step Worked Solution"
            />
          )}

          {question.pitfall && (!question.steps || question.steps.length === 0) && (
            <div className="callout trap" style={{ marginTop: 4 }}>
              <div className="callout-title">
                <AlertTriangle size={16} aria-hidden /> Exam Pitfall
              </div>
              <BiDiText text={question.pitfall} block />
            </div>
          )}
        </div>
      )}
    </article>
  )
}

/* ==========================================================================
   Multi-Question Lesson Quiz Wrapper
   ========================================================================== */

export interface QuizProps {
  lessonId: string
  questions: Question[]
  title?: string
}

export function Quiz({ lessonId, questions, title = 'Interactive Lesson Quiz' }: QuizProps) {
  const { state, recordQuiz } = useProgress()
  const [results, setResults] = useState<Record<string, UnifiedGradeResult>>({})
  const [resetNonce, setResetNonce] = useState(0)

  // Reset cleanly whenever lessonId changes
  useEffect(() => {
    setResults({})
    setResetNonce((n) => n + 1)
  }, [lessonId])

  const previous = state.quizResults[lessonId]
  const totalQuestions = questions.length
  const answeredCount = Object.keys(results).length
  const allGraded = totalQuestions > 0 && answeredCount === totalQuestions

  const scoreSum = useMemo(() => {
    let sum = 0
    for (const q of questions) {
      const r = results[q.id]
      if (r) sum += r.scoreRatio
    }
    return Number(sum.toFixed(2))
  }, [questions, results])

  const pct = totalQuestions > 0 ? Math.round((scoreSum / totalQuestions) * 100) : 0
  const passed = totalQuestions > 0 && scoreSum / totalQuestions >= 0.7

  function handleQuestionGraded(q: Question, res: UnifiedGradeResult) {
    const nextResults = { ...results, [q.id]: res }
    setResults(nextResults)

    // Save quiz progress once all questions are answered (or when updating an already-completed quiz)
    const nextAnsweredCount = Object.keys(nextResults).length
    if (totalQuestions > 0 && nextAnsweredCount === totalQuestions) {
      let nextScore = 0
      const answeredMap: Record<string, boolean> = {}
      const items: QuizAnswerMeta[] = []

      for (const item of questions) {
        const r = nextResults[item.id]
        if (!r) continue
        nextScore += r.scoreRatio
        answeredMap[item.id] = r.ok
        items.push({
          questionId: item.id,
          topic: item.topic,
          prompt: item.prompt,
          given: r.givenDisplay,
          correct: r.correctDisplay,
          explanation: item.explanation,
          source: item.source,
          ok: r.ok,
        })
      }

      recordQuiz(lessonId, {
        score: Number(nextScore.toFixed(2)),
        total: totalQuestions,
        answered: answeredMap,
        items,
      })
    }
  }

  function handleResetQuiz() {
    setResults({})
    setResetNonce((n) => n + 1)
  }

  return (
    <section className="stack" id="quiz">
      <div className="card card-pad">
        <div className="row between wrap" style={{ gap: 12 }}>
          <div className="row" style={{ gap: 10 }}>
            <Trophy size={22} color="var(--amber)" aria-hidden />
            <div>
              <h3>{title}</h3>
              <p className="muted" style={{ fontSize: 'var(--text-sm)' }}>
                {totalQuestions} {totalQuestions === 1 ? 'question' : 'questions'} · Score 70% or
                higher to complete this lesson · Mistakes are saved automatically to your Mistake
                Notebook
              </p>
            </div>
          </div>

          <div className="row wrap" style={{ gap: 8 }}>
            <span className="badge blue" dir="ltr">
              {answeredCount} / {totalQuestions}
            </span>
            {previous && (
              <span className="badge emerald">
                Last Score:{' '}
                {Math.round((previous.total > 0 ? previous.score / previous.total : 0) * 100)}%
              </span>
            )}
          </div>
        </div>

        <div className="progress-track light" style={{ marginTop: 14 }}>
          <div
            className="progress-fill"
            style={{
              width: `${totalQuestions > 0 ? Math.round((answeredCount / totalQuestions) * 100) : 0}%`,
            }}
          />
        </div>
      </div>

      <div className="stack">
        {questions.map((q, idx) => (
          <QuestionGrader
            key={`${lessonId}-${q.id}-${resetNonce}`}
            question={q}
            index={idx}
            total={totalQuestions}
            onGraded={(res) => handleQuestionGraded(q, res)}
          />
        ))}
      </div>

      {allGraded && (
        <div className={`feedback-box ${passed ? 'ok' : 'partial'} stack-sm`}>
          <div className="row between wrap" style={{ gap: 12 }}>
            <div>
              <h4 style={{ marginBottom: 4 }}>
                {passed
                  ? 'Quiz Complete — Lesson marked as complete!'
                  : 'Quiz Complete — Score at least 70% to pass'}
              </h4>
              <p className="muted" style={{ fontSize: 'var(--text-sm)' }}>
                Score: {scoreSum} / {totalQuestions} ({pct}%) — Any question answered correctly is
                automatically cleared from active mistakes.
              </p>
            </div>
            <button type="button" className="btn btn-primary" onClick={handleResetQuiz}>
              <RotateCcw size={16} aria-hidden /> Retry Quiz
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
