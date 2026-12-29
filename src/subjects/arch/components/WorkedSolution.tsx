import { useState } from 'react'
import {
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  Eye,
  EyeOff,
  ListOrdered,
  Zap,
} from 'lucide-react'
import type { SolutionStep } from '../types'
import { BiDiText, hasArabic } from './BiDiText'
import { CodeBlock } from './CodeBlock'
import { TeX } from './Math'
import { PipelineDiagram } from './PipelineDiagram'

export function WorkedSolution({
  steps,
  final,
  verify,
  shortcut,
  trap,
  defaultExpanded = false,
  title,
}: {
  steps: SolutionStep[]
  final?: string
  verify?: string
  shortcut?: string
  trap?: string
  defaultExpanded?: boolean
  title?: string
}) {
  const total = steps.length
  const [shown, setShown] = useState<number>(defaultExpanded ? total : 0)
  const [forceShowFinal, setForceShowFinal] = useState<boolean>(defaultExpanded && total === 0)

  const allRevealed = total > 0 ? shown >= total : forceShowFinal
  const pct = total > 0 ? Math.round((shown / total) * 100) : allRevealed ? 100 : 0

  function handleNext() {
    if (total === 0) {
      setForceShowFinal(true)
      return
    }
    setShown((prev) => Math.min(total, prev + 1))
  }

  function handleShowAll() {
    setShown(total)
    setForceShowFinal(true)
  }

  function handleHideAll() {
    setShown(0)
    setForceShowFinal(false)
  }

  return (
    <div className="stack-sm" style={{ gap: 14 }}>
      <div className="row between wrap" style={{ gap: 10 }}>
        <div className="row" style={{ gap: 8 }}>
          <ListOrdered size={17} style={{ color: 'var(--accent)' }} aria-hidden />
          <strong style={{ fontSize: 15.5, color: 'var(--ink)' }}>
            {title ? <BiDiText text={title} /> : 'Step-by-Step Worked Solution'}
          </strong>
        </div>
        {total > 0 && (
          <span className="badge blue">
            Step {shown} of {total}
          </span>
        )}
      </div>

      {total > 0 && (
        <div className="progress-track light" aria-hidden>
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>
      )}

      <div className="row wrap" style={{ gap: 8 }}>
        {!allRevealed && (
          <button
            type="button"
            className="btn btn-sm btn-primary"
            onClick={handleNext}
          >
            <span>Next Step</span>
            <ChevronRight size={15} aria-hidden />
          </button>
        )}

        {!allRevealed && (
          <button
            type="button"
            className="btn btn-sm"
            onClick={handleShowAll}
          >
            <Eye size={15} aria-hidden />
            Show All Steps
          </button>
        )}

        {(shown > 0 || forceShowFinal) && (
          <button
            type="button"
            className="btn btn-sm btn-ghost"
            onClick={handleHideAll}
          >
            <EyeOff size={15} aria-hidden />
            Hide Steps
          </button>
        )}
      </div>

      {shown === 0 && total > 0 && (
        <div
          className="card-pad-sm"
          style={{
            background: 'var(--surface-2)',
            border: '1px dashed var(--border-strong)',
            borderRadius: 12,
            fontSize: 15,
            color: 'var(--muted)',
          }}
        >
          Try solving this on paper first, then click{' '}
          <strong style={{ color: 'var(--ink)' }}>Next Step</strong> or{' '}
          <strong style={{ color: 'var(--ink)' }}>Show All Steps</strong> to check each step.
        </div>
      )}

      {shown > 0 && (
        <div className="stack-sm" style={{ gap: 12 }}>
          {steps.slice(0, shown).map((step, idx) => (
            <div className="step-card" key={idx}>
              <div className="step-badge">
                <span className="step-num">{idx + 1}</span>
                <span>
                  <BiDiText text={step.title} />
                </span>
              </div>

              {step.detail && (
                <div className="step-detail">
                  <BiDiText text={step.detail} block />
                </div>
              )}

              {step.latex && (
                <div
                  className="formula-math-area"
                  style={{
                    borderRadius: 10,
                    border: '1px solid var(--border)',
                    padding: '12px 16px',
                  }}
                >
                  <TeX display>{step.latex}</TeX>
                </div>
              )}

              {step.code && (
                <CodeBlock
                  code={step.code}
                  language={step.language ?? 'mips'}
                  compact
                />
              )}

              {step.table && (
                <div className="table-wrap">
                  <div className="table-scroll">
                    <table className="data-table">
                      <thead>
                        <tr>
                          {step.table.headers.map((header, hi) => (
                            <th
                              key={hi}
                              dir={hasArabic(header) ? 'rtl' : 'ltr'}
                              style={hasArabic(header) ? { textAlign: 'right' } : undefined}
                            >
                              <BiDiText text={header} />
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {step.table.rows.map((row, ri) => (
                          <tr key={ri}>
                            {row.map((cell, ci) => (
                              <td
                                key={ci}
                                dir={hasArabic(cell) ? 'rtl' : 'ltr'}
                                style={hasArabic(cell) ? { textAlign: 'right' } : undefined}
                              >
                                <BiDiText text={cell} />
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {step.pipeline && (
                <PipelineDiagram
                  spec={step.pipeline}
                  compact
                />
              )}
            </div>
          ))}
        </div>
      )}

      {allRevealed && (final || verify || shortcut || trap) && (
        <div className="stack-sm" style={{ gap: 12, marginTop: 4 }}>
          {final && (
            <div className="final-answer-box">
              <div className="row" style={{ gap: 8, marginBottom: 4, color: 'var(--emerald)' }}>
                <CheckCircle2 size={18} aria-hidden />
                <span>Final Answer</span>
              </div>
              <BiDiText text={final} block />
            </div>
          )}

          {verify && (
            <div className="callout principle">
              <div className="callout-title">
                <CheckCircle2 size={17} aria-hidden />
                <span>Verification</span>
              </div>
              <BiDiText text={verify} block />
            </div>
          )}

          {shortcut && (
            <div className="callout tip">
              <div className="callout-title">
                <Zap size={17} aria-hidden />
                <span>Exam Shortcut</span>
              </div>
              <BiDiText text={shortcut} block />
            </div>
          )}

          {trap && (
            <div className="callout trap">
              <div className="callout-title">
                <AlertTriangle size={17} aria-hidden />
                <span>Exam Trap</span>
              </div>
              <BiDiText text={trap} block />
            </div>
          )}
        </div>
      )}
    </div>
  )
}
