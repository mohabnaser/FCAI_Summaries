import { useState, type CSSProperties } from 'react'
import {
  AlertTriangle,
  BookOpen,
  Eye,
  EyeOff,
  GraduationCap,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import type { Block } from '../types'
import { BiDiText, hasArabic } from './BiDiText'
import { Ch4InteractiveVisual } from './Ch4Visuals'
import { CodeBlock, CodeBridge } from './CodeBlock'
import { Diagram } from './Diagram'
import { TeX } from './Math'
import { MindMap } from './MindMap'
import { PipelineDiagram } from './PipelineDiagram'
import { WorkedSolution } from './WorkedSolution'

const CALLOUT_META = {
  rule: { icon: BookOpen, label: 'Golden Rule' },
  exam: { icon: GraduationCap, label: 'Exam Focus' },
  trap: { icon: AlertTriangle, label: 'Exam Trap' },
  principle: { icon: ShieldCheck, label: 'Design Principle' },
  tip: { icon: Lightbulb, label: 'Pro Tip' },
} as const

const CONCEPT_ACCENTS = [
  'var(--accent)',
  'var(--violet)',
  'var(--emerald)',
  'var(--amber)',
  'var(--rose)',
] as const

function KeyTermFlipCard({
  term,
  meaning,
  example,
  index,
  forceFlipped,
}: {
  term: string
  meaning: string
  example?: string
  index: number
  forceFlipped: boolean
}) {
  const [localFlipped, setLocalFlipped] = useState(false)
  const flipped = forceFlipped || localFlipped

  return (
    <button
      type="button"
      className="flip-card"
      data-flipped={flipped ? 'true' : 'false'}
      onClick={() => setLocalFlipped((v) => !v)}
      aria-pressed={flipped}
    >
      <span className="flip-inner">
        <span className="flip-face" aria-hidden={flipped}>
          <span>
            <span className="flip-kicker" dir="ltr">
              TERM {String(index + 1).padStart(2, '0')}
            </span>
            <span className="flip-term" dir="ltr">
              {term}
            </span>
          </span>
          <span className="flip-hint">
            <RotateCcw size={13} style={{ color: 'var(--accent)' }} aria-hidden />
            Read term, recall it, then click to flip
          </span>
        </span>

        <span className="flip-face flip-face-back" aria-hidden={!flipped}>
          <span>
            <span className="row between" style={{ gap: 8, marginBottom: 6 }}>
              <span className="flip-kicker" style={{ color: 'var(--emerald)' }} dir="ltr">
                {term}
              </span>
              <RotateCcw size={13} style={{ color: 'var(--muted)' }} aria-hidden />
            </span>
            <BiDiText text={meaning} block className="flip-meaning" />
          </span>
          {example && <BiDiText text={example} block className="flip-ex" />}
        </span>
      </span>
    </button>
  )
}

function KeyTermsDeck({
  terms,
}: {
  terms: { term: string; meaning: string; example?: string }[]
}) {
  const [revealAll, setRevealAll] = useState(false)

  return (
    <div className="key-terms-section">
      <div className="row between wrap" style={{ gap: 10 }}>
        <div className="row" style={{ gap: 8 }}>
          <span className="eyebrow" style={{ color: 'var(--violet)' }}>
            <Sparkles size={14} aria-hidden />
            Active Recall — Key Terms
          </span>
          <span className="badge violet">
            {terms.length} {terms.length === 1 ? 'term' : 'terms'}
          </span>
        </div>
        <button
          type="button"
          className="btn btn-sm"
          onClick={() => setRevealAll((v) => !v)}
          aria-pressed={revealAll}
        >
          <RotateCcw size={13} aria-hidden />
          {revealAll ? 'Hide All' : 'Flip All'}
        </button>
      </div>

      <div className="key-terms-grid">
        {terms.map((kt, ki) => (
          <KeyTermFlipCard
            key={`${kt.term}-${ki}`}
            term={kt.term}
            meaning={kt.meaning}
            example={kt.example}
            index={ki}
            forceFlipped={revealAll}
          />
        ))}
      </div>
    </div>
  )
}

function CheckBlock({
  question,
  answer,
  hint,
}: {
  question: string
  answer: string
  hint?: string
}) {
  const [showHint, setShowHint] = useState(false)
  const [showAnswer, setShowAnswer] = useState(false)

  return (
    <div className="quick-check stack-sm" style={{ gap: 12 }}>
      <div className="row between wrap" style={{ gap: 8 }}>
        <span className="eyebrow">
          <HelpCircle size={16} aria-hidden />
          Quick Check
        </span>
        <span className="badge blue">Self-Check</span>
      </div>

      <div style={{ fontWeight: 600, fontSize: 16.5, color: 'var(--ink)' }}>
        <BiDiText text={question} block />
      </div>

      <div className="row wrap" style={{ gap: 8 }}>
        <button
          type="button"
          className="btn btn-sm btn-primary"
          onClick={() => setShowAnswer((v) => !v)}
          aria-expanded={showAnswer}
        >
          {showAnswer ? (
            <>
              <EyeOff size={15} aria-hidden />
              Hide Answer
            </>
          ) : (
            <>
              <Eye size={15} aria-hidden />
              Show Answer
            </>
          )}
        </button>

        {hint && (
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => setShowHint((v) => !v)}
            aria-expanded={showHint}
          >
            <Lightbulb size={15} aria-hidden />
            {showHint ? 'Hide Hint' : 'Hint'}
          </button>
        )}
      </div>

      {showHint && hint && (
        <div className="callout tip" style={{ padding: '12px 16px' }}>
          <div className="callout-title" style={{ marginBottom: 4, fontSize: 14.5 }}>
            <Lightbulb size={15} aria-hidden />
            <span>Hint</span>
          </div>
          <div style={{ fontSize: 15 }}>
            <BiDiText text={hint} block />
          </div>
        </div>
      )}

      {showAnswer && (
        <div className="quick-check-answer">
          <strong style={{ display: 'block', marginBottom: 4, color: 'var(--emerald)', fontSize: 15 }}>
            Model Answer:
          </strong>
          <div style={{ color: 'var(--ink)' }}>
            <BiDiText text={answer} block />
          </div>
        </div>
      )}
    </div>
  )
}

function renderBlock(block: Block, blockKey: string, conceptIndex: number) {
  switch (block.kind) {
    case 'mindmap':
      return (
        <MindMap
          key={`${blockKey}-mm`}
          title={block.title}
          subtitle={block.subtitle}
          root={block.root}
        />
      )

    case 'concept': {
      const accent = CONCEPT_ACCENTS[conceptIndex % CONCEPT_ACCENTS.length]
      return (
        <div className="stack-sm" style={{ gap: 14 }}>
          <div
            className="subsection-divider"
            style={{ '--part-accent': accent } as CSSProperties}
          >
            <div className="subsection-eyebrow-row">
              <span className="subsection-part-pill" dir="ltr">
                PART {String(conceptIndex + 1).padStart(2, '0')}
              </span>
              {block.badge && <span className="badge">{block.badge}</span>}
              <span className="subsection-line" aria-hidden />
            </div>
            <div className="row between wrap" style={{ gap: 10, alignItems: 'baseline' }}>
              <h2>
                <BiDiText text={block.titleEn || block.title} />
              </h2>
            </div>
          </div>

          <section
            className="content-card"
            style={{ '--card-accent': accent } as CSSProperties}
          >
            <div className="vb-lead" dir={hasArabic(block.intuition) ? 'rtl' : 'ltr'}>
              <BiDiText text={block.intuition} block />
            </div>

            {block.body && block.body.length > 0 && (
              <div
                className="concept-body stack-sm"
                style={{ gap: 12, marginBottom: block.points?.length ? 18 : 0 }}
              >
                {block.body.map((paragraph, pi) => (
                  <div key={pi} className="concept-body-para">
                    <BiDiText text={paragraph} block />
                  </div>
                ))}
              </div>
            )}

            {block.points && block.points.length > 0 && (
              <ul className="concept-points">
                {block.points.map((pt, pi) => (
                  <li key={pi} dir={hasArabic(pt) ? 'rtl' : 'ltr'}>
                    <div className="concept-point-text">
                      <BiDiText text={pt} block />
                    </div>
                  </li>
                ))}
              </ul>
            )}

            {block.keyTerms && block.keyTerms.length > 0 && (
              <KeyTermsDeck key={`${blockKey}-kt`} terms={block.keyTerms} />
            )}
          </section>
        </div>
      )
    }

    case 'bridge':
      return (
        <CodeBridge
          title={block.title}
          subtitle={block.subtitle}
          leftLabel={block.leftLabel}
          rightLabel={block.rightLabel}
          rows={block.rows}
        />
      )

    case 'code':
      return (
        <CodeBlock
          code={block.code}
          language={block.language}
          title={block.title}
          caption={block.caption}
          tryInLab={block.tryInLab}
        />
      )

    case 'formula':
      return (
        <section className="formula-box">
          <div className="formula-box-head">
            <strong>
              <BiDiText text={block.title} />
            </strong>
            <span className="badge emerald">Core Formula</span>
          </div>

          <div className="formula-math-area">
            <TeX display>{block.latex}</TeX>
          </div>

          <div className="formula-meta">
            <div style={{ color: 'var(--ink)' }}>
              <BiDiText text={block.meaning} block />
            </div>

            {block.variables && block.variables.length > 0 && (
              <div className="formula-vars">
                {block.variables.map((v, vi) => (
                  <span className="formula-var" key={vi}>
                    <span className="badge" style={{ padding: '2px 9px' }}>
                      <TeX>{v.sym}</TeX>
                    </span>
                    <BiDiText text={v.desc} />
                  </span>
                ))}
              </div>
            )}

            {block.trap && (
              <div className="formula-trap">
                <strong style={{ color: 'var(--amber)', display: 'block', marginBottom: 4 }}>
                  Common Trap:
                </strong>
                <BiDiText text={block.trap} block />
              </div>
            )}
          </div>
        </section>
      )

    case 'diagram':
      return (
        <Diagram
          variant={block.variant}
          title={block.title}
          caption={block.caption}
        />
      )

    case 'pipeline':
      return (
        <PipelineDiagram
          title={block.title}
          spec={block.spec}
          caption={block.caption}
        />
      )

    case 'interactive':
      return (
        <Ch4InteractiveVisual
          key={`${blockKey}-iv`}
          variant={block.variant}
          title={block.title}
          subtitle={block.subtitle}
          defaultPreset={block.defaultPreset}
        />
      )

    case 'table': {
      const ltrSet = new Set(block.ltrColumns ?? [])
      return (
        <figure className="table-wrap" style={{ margin: 0 }}>
          {block.title && (
            <div className="table-title">
              <BiDiText text={block.title} />
            </div>
          )}
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  {block.headers.map((header, hi) => {
                    const isLtr = ltrSet.has(hi)
                    const isAr = !isLtr && hasArabic(header)
                    return (
                      <th
                        key={hi}
                        className={isLtr ? 'ltr-cell' : undefined}
                        dir={isAr ? 'rtl' : 'ltr'}
                        style={isLtr ? { textAlign: 'left' } : isAr ? { textAlign: 'right' } : undefined}
                      >
                        <BiDiText text={header} />
                      </th>
                    )
                  })}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, ri) => (
                  <tr key={ri}>
                    {row.map((cell, ci) => {
                      const isLtr = ltrSet.has(ci)
                      const isAr = !isLtr && hasArabic(cell)
                      return (
                        <td
                          key={ci}
                          className={isLtr ? 'ltr-cell' : undefined}
                          dir={isAr ? 'rtl' : 'ltr'}
                          style={
                            isLtr
                              ? {
                                  textAlign: 'left',
                                  fontFamily: 'var(--font-mono)',
                                  unicodeBidi: 'isolate',
                                }
                              : isAr
                                ? { textAlign: 'right' }
                                : undefined
                          }
                        >
                          <BiDiText text={cell} />
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.note && (
            <div className="table-note">
              <BiDiText text={block.note} block />
            </div>
          )}
        </figure>
      )
    }

    case 'compare': {
      const toneVar = (t?: 'blue' | 'emerald' | 'amber' | 'rose') =>
        t === 'emerald'
          ? 'var(--emerald)'
          : t === 'amber'
            ? 'var(--amber)'
            : t === 'rose'
              ? 'var(--rose)'
              : 'var(--accent)'

      return (
        <section className="stack-sm" style={{ gap: 14 }}>
          {block.title && (
            <div className="row" style={{ gap: 8 }}>
              <span className="eyebrow">Side-by-Side Comparison</span>
              <h3 style={{ margin: 0 }}>
                <BiDiText text={block.title} />
              </h3>
            </div>
          )}
          <div className="compare-grid">
            <div
              className="vb-card"
              style={{ '--vb-tone': toneVar(block.left.tone) } as CSSProperties}
            >
              <div className="row between wrap" style={{ gap: 8 }}>
                <h4>
                  <BiDiText text={block.left.title} />
                </h4>
                {block.left.badge && (
                  <span className={`badge ${block.left.tone ?? 'blue'}`}>{block.left.badge}</span>
                )}
              </div>
              <ul className="concept-points" style={{ '--card-accent': toneVar(block.left.tone) } as CSSProperties}>
                {block.left.items.map((item, ii) => (
                  <li key={ii} dir={hasArabic(item) ? 'rtl' : 'ltr'}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <BiDiText text={item} block />
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className="vb-card"
              style={{ '--vb-tone': toneVar(block.right.tone) } as CSSProperties}
            >
              <div className="row between wrap" style={{ gap: 8 }}>
                <h4>
                  <BiDiText text={block.right.title} />
                </h4>
                {block.right.badge && (
                  <span className={`badge ${block.right.tone ?? 'blue'}`}>{block.right.badge}</span>
                )}
              </div>
              <ul className="concept-points" style={{ '--card-accent': toneVar(block.right.tone) } as CSSProperties}>
                {block.right.items.map((item, ii) => (
                  <li key={ii} dir={hasArabic(item) ? 'rtl' : 'ltr'}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <BiDiText text={item} block />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )
    }

    case 'callout': {
      const meta = CALLOUT_META[block.tone]
      const Icon = meta.icon
      const isRecipeRule = block.tone === 'rule'
      const hideLabelPrefix = isRecipeRule && /^Exam Recipe/i.test(block.title.trim())
      return (
        <aside className={`callout ${block.tone}`}>
          <div className="callout-title">
            <Icon size={18} aria-hidden />
            <span>
              {hideLabelPrefix ? (
                <BiDiText text={block.title} />
              ) : (
                <>
                  {meta.label} — <BiDiText text={block.title} />
                </>
              )}
            </span>
          </div>
          {block.body && (
            <div className="callout-body">
              <BiDiText text={block.body} block />
            </div>
          )}
          {block.items && block.items.length > 0 && (
            isRecipeRule ? (
              <ol className="callout-recipe-list">
                {block.items.map((item, ii) => (
                  <li
                    key={ii}
                    className="callout-recipe-item"
                    dir={hasArabic(item) ? 'rtl' : 'ltr'}
                  >
                    <span className="callout-recipe-num" dir="ltr" aria-hidden>
                      {ii + 1}
                    </span>
                    <div className="callout-recipe-text">
                      <BiDiText text={item} block />
                    </div>
                  </li>
                ))}
              </ol>
            ) : (
              <ul className="callout-list">
                {block.items.map((item, ii) => (
                  <li key={ii} dir={hasArabic(item) ? 'rtl' : 'ltr'}>
                    <BiDiText text={item} block />
                  </li>
                ))}
              </ul>
            )
          )}
        </aside>
      )
    }

    case 'example':
      return (
        <section className="worked-card">
          <div className="worked-head">
            <div className="row between wrap" style={{ gap: 10 }}>
              <div className="row" style={{ gap: 8 }}>
                <Sparkles size={18} style={{ color: 'var(--accent)' }} aria-hidden />
                <h4>
                  <BiDiText text={block.title} />
                </h4>
              </div>
              {block.source && <span className="badge violet">{block.source}</span>}
            </div>
          </div>

          <div className="worked-body">
            <div style={{ fontWeight: 500, color: 'var(--ink)', lineHeight: 1.82 }}>
              <BiDiText text={block.prompt} block />
            </div>

            {block.code && (
              <CodeBlock
                code={block.code}
                language={block.language ?? 'mips'}
                compact
              />
            )}

            <WorkedSolution
              key={`${blockKey}-sol`}
              steps={block.steps}
              final={block.final}
              verify={block.verify}
              shortcut={block.shortcut}
              trap={block.trap}
            />
          </div>
        </section>
      )

    case 'check':
      return (
        <CheckBlock
          key={`${blockKey}-chk`}
          question={block.question}
          answer={block.answer}
          hint={block.hint}
        />
      )
  }
}

export function Blocks({ blocks, scopeKey }: { blocks: Block[]; scopeKey: string }) {
  let conceptCounter = 0
  return (
    <div className="stack-lg">
      {blocks.map((block, i) => {
        const blockKey = `${scopeKey}-${i}`
        const currentConceptIndex = block.kind === 'concept' ? conceptCounter++ : 0
        return (
          <div
            key={blockKey}
            id={block.id}
            style={block.id ? { scrollMarginTop: 96 } : undefined}
          >
            {renderBlock(block, blockKey, currentConceptIndex)}
          </div>
        )
      })}
    </div>
  )
}
