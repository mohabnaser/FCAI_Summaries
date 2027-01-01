import { Fragment, type ReactNode } from 'react'
import type { LText } from '../../types'
import { useLanguage } from '../../context/LanguageContext'

const ARABIC_CHAR_PATTERN = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/
const LTR_CORE_PATTERN = /[A-Za-z0-9\u0391-\u03C9∞]/
const NON_ARABIC_RUN = /[^\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+/g
const WORD_OR_CODE_BOUNDARY = /[\p{L}\p{N}_*/]/u
const LTR_ARROW_CONNECTOR = /^[\s→↔⇒·/:-]+$/

function normalizeForDedup(value: string): string {
  return value
    .trim()
    .replace(/(\*\*|==|[`*_~])/g, '')
    .replace(/\s+/g, ' ')
    .toLowerCase()
}

/**
 * Returns true when `text.ar` provides genuine Arabic (or distinct) explanation
 * rather than being empty, a bare dash, or an exact duplicate of `text.en`.
 */
export function hasDistinctArabic(text: LText): boolean {
  const ar = text.ar?.trim()
  if (!ar || ar === '—' || ar === '-' || ar === '–') return false
  return normalizeForDedup(ar) !== normalizeForDedup(text.en)
}

function countChar(str: string, target: string): number {
  let count = 0
  for (let i = 0; i < str.length; i++) {
    if (str[i] === target) count++
  }
  return count
}

const DELIMITER_PAIRS: ReadonlyArray<[string, string]> = [
  ['(', ')'],
  ['[', ']'],
  ['{', '}'],
]

function trimLtrSlice(raw: string): { start: number; end: number } {
  let start = 0
  let end = raw.length

  let changed = true
  while (changed && start < end) {
    changed = false
    const slice = raw.slice(start, end)

    // Trim leading whitespace, sentence punctuation, quotes, closing brackets, or standalone dashes
    if (/^[\s.,;:!?'"«»“”‘’•·—–|→⇒↔←)\]}]/.test(slice)) {
      start++
      changed = true
      continue
    }
    if (/^[-−]\s/.test(slice)) {
      start++
      changed = true
      continue
    }

    // Trim trailing whitespace, sentence punctuation, quotes, opening brackets, or dangling operators
    if (/[\s.,;:!?'"«»“”‘’•·—–|/=<>→⇒↔←(\[{]$/.test(slice)) {
      end--
      changed = true
      continue
    }
    // Trim a single trailing dash/minus, while preserving C++ / A++ / S--
    if (/[^-−][-−]$/.test(slice) || slice === '-' || slice === '−') {
      end--
      changed = true
      continue
    }

    // Keep parentheses/brackets balanced inside the isolated LTR span
    for (const [open, close] of DELIMITER_PAIRS) {
      const opens = countChar(slice, open)
      const closes = countChar(slice, close)
      if (opens > closes && slice.startsWith(open)) {
        start++
        changed = true
        break
      }
      if (closes > opens && slice.endsWith(close)) {
        end--
        changed = true
        break
      }
    }
  }

  return { start, end }
}

/**
 * Inside RTL Arabic text, isolates Latin terms, formulas, arrow chains, and numbers
 * inside `<bdi dir="ltr">` so BiDi reordering never flips arrows, formulas, or parens.
 */
function renderRtlBidi(segment: string, keyPrefix: string): ReactNode {
  if (!LTR_CORE_PATTERN.test(segment)) {
    return segment
  }
  // If there are no Arabic characters at all in this plain segment, isolate the entire trimmed LTR run
  if (!ARABIC_CHAR_PATTERN.test(segment)) {
    const { start, end } = trimLtrSlice(segment)
    if (start < end && LTR_CORE_PATTERN.test(segment.slice(start, end))) {
      const singleWord = !/\s/.test(segment.slice(start, end)) && end - start <= 22
      return (
        <>
          {start > 0 ? segment.slice(0, start) : null}
          <bdi
            dir="ltr"
            lang="en"
            className={singleWord ? 'bidi-ltr code-pill-nowrap' : 'bidi-ltr'}
            style={{ direction: 'ltr', unicodeBidi: 'isolate-override' }}
          >
            {segment.slice(start, end)}
          </bdi>
          {end < segment.length ? segment.slice(end) : null}
        </>
      )
    }
    return segment
  }

  const out: ReactNode[] = []
  let lastIndex = 0
  let partIndex = 0
  NON_ARABIC_RUN.lastIndex = 0

  let match: RegExpExecArray | null
  while ((match = NON_ARABIC_RUN.exec(segment)) !== null) {
    const matchStart = match.index
    const raw = match[0]
    if (matchStart > lastIndex) {
      out.push(
        <Fragment key={`${keyPrefix}-t-${partIndex++}`}>
          {segment.slice(lastIndex, matchStart)}
        </Fragment>,
      )
    }

    if (LTR_CORE_PATTERN.test(raw)) {
      const { start, end } = trimLtrSlice(raw)
      const core = raw.slice(start, end)
      if (start < end && LTR_CORE_PATTERN.test(core)) {
        if (start > 0) {
          out.push(
            <Fragment key={`${keyPrefix}-p-${partIndex++}`}>{raw.slice(0, start)}</Fragment>,
          )
        }
        const singleWord = !/\s/.test(core) && core.length <= 22
        out.push(
          <bdi
            key={`${keyPrefix}-b-${partIndex++}`}
            dir="ltr"
            lang="en"
            className={singleWord ? 'bidi-ltr code-pill-nowrap' : 'bidi-ltr'}
            style={{ direction: 'ltr', unicodeBidi: 'isolate-override' }}
          >
            {core}
          </bdi>,
        )
        if (end < raw.length) {
          out.push(<Fragment key={`${keyPrefix}-s-${partIndex++}`}>{raw.slice(end)}</Fragment>)
        }
      } else {
        out.push(<Fragment key={`${keyPrefix}-r-${partIndex++}`}>{raw}</Fragment>)
      }
    } else {
      out.push(<Fragment key={`${keyPrefix}-r-${partIndex++}`}>{raw}</Fragment>)
    }

    lastIndex = matchStart + raw.length
  }

  if (lastIndex < segment.length) {
    out.push(<Fragment key={`${keyPrefix}-e-${partIndex++}`}>{segment.slice(lastIndex)}</Fragment>)
  }

  return out
}

interface RichToken {
  kind: 'text' | 'bold' | 'code' | 'highlight' | 'italic'
  content: string
}

function findClosingItalic(text: string, from: number): number {
  if (from > 0 && WORD_OR_CODE_BOUNDARY.test(text[from - 1]!)) return -1
  const first = text[from + 1]
  if (!first || /[\s*/\n]/.test(first)) return -1

  for (let i = from + 1; i < text.length; i++) {
    const ch = text[i]!
    if (ch === '\n') return -1
    if (ch === '*') {
      const prev = text[i - 1]!
      const next = text[i + 1]
      if (!/[\s*/]/.test(prev) && (!next || !WORD_OR_CODE_BOUNDARY.test(next))) {
        return i
      }
      return -1
    }
  }
  return -1
}

function tokenizeRich(text: string): RichToken[] {
  const tokens: RichToken[] = []
  let buffer = ''
  let i = 0

  const flush = () => {
    if (buffer.length > 0) {
      tokens.push({ kind: 'text', content: buffer })
      buffer = ''
    }
  }

  while (i < text.length) {
    const ch = text[i]!

    // `code`
    if (ch === '`') {
      const close = text.indexOf('`', i + 1)
      if (close > i + 1) {
        flush()
        tokens.push({ kind: 'code', content: text.slice(i + 1, close) })
        i = close + 1
        continue
      }
    }

    // **bold**
    if (ch === '*' && text[i + 1] === '*') {
      const close = text.indexOf('**', i + 2)
      if (close > i + 2) {
        flush()
        tokens.push({ kind: 'bold', content: text.slice(i + 2, close) })
        i = close + 2
        continue
      }
    }

    // ==highlight==
    if (ch === '=' && text[i + 1] === '=') {
      const close = text.indexOf('==', i + 2)
      if (close > i + 2) {
        flush()
        tokens.push({ kind: 'highlight', content: text.slice(i + 2, close) })
        i = close + 2
        continue
      }
    }

    // *italic* (safe against C pointers `*S`, comments `/* */`, and multiplication `2 * 3`)
    if (ch === '*') {
      const close = findClosingItalic(text, i)
      if (close > i + 1) {
        flush()
        tokens.push({ kind: 'italic', content: text.slice(i + 1, close) })
        i = close + 1
        continue
      }
    }

    buffer += ch
    i++
  }

  flush()
  return tokens
}

function isPureLtrToken(token: RichToken): boolean {
  if (token.kind === 'code') return true
  if (token.kind === 'bold' || token.kind === 'italic' || token.kind === 'highlight') {
    return !ARABIC_CHAR_PATTERN.test(token.content) && LTR_CORE_PATTERN.test(token.content)
  }
  return false
}

function isArrowConnectorToken(token: RichToken): boolean {
  return (
    token.kind === 'text' &&
    /[→←↔⇒]/.test(token.content) &&
    LTR_ARROW_CONNECTOR.test(token.content)
  )
}

function renderSingleToken(token: RichToken, key: string | number, rtl: boolean): ReactNode {
  switch (token.kind) {
    case 'bold':
      return (
        <strong key={key}>
          <RichText text={token.content} rtl={rtl} />
        </strong>
      )
    case 'code':
      return (
        <code
          key={key}
          dir="ltr"
          lang="en"
          className={token.content.length <= 24 ? 'code-pill-nowrap' : undefined}
          style={{ direction: 'ltr', unicodeBidi: 'isolate-override' }}
        >
          {token.content}
        </code>
      )
    case 'highlight':
      return (
        <mark key={key} className="rich-mark">
          <RichText text={token.content} rtl={rtl} />
        </mark>
      )
    case 'italic':
      return (
        <em key={key}>
          <RichText text={token.content} rtl={rtl} />
        </em>
      )
    case 'text':
      return (
        <Fragment key={key}>
          {rtl ? renderRtlBidi(token.content, `${key}`) : token.content}
        </Fragment>
      )
  }
}

/**
 * Renders inline formatting: `**bold**`, `` `code` ``, `==highlight==`, and `*italic*`.
 * When `rtl` is true, Latin/formula/arrow runs — including multi-token `` `A` → `B` → `C` `` chains —
 * are isolated in `<bdi dir="ltr">` so BiDi reordering never reverses technical sequences.
 */
export function RichText({ text, rtl = false }: { text: string; rtl?: boolean }) {
  const tokens = tokenizeRich(text)
  if (!rtl) {
    return <>{tokens.map((token, index) => renderSingleToken(token, index, false))}</>
  }

  const nodes: ReactNode[] = []
  let i = 0
  while (i < tokens.length) {
    const token = tokens[i]!
    // Detect multi-token LTR arrow chain like: `application` → `resident system` → `drivers`
    if (
      isPureLtrToken(token) &&
      i + 2 < tokens.length &&
      isArrowConnectorToken(tokens[i + 1]!) &&
      isPureLtrToken(tokens[i + 2]!)
    ) {
      const chain: RichToken[] = [token]
      let j = i + 1
      while (
        j + 1 < tokens.length &&
        isArrowConnectorToken(tokens[j]!) &&
        isPureLtrToken(tokens[j + 1]!)
      ) {
        chain.push(tokens[j]!, tokens[j + 1]!)
        j += 2
      }
      nodes.push(
        <bdi
          key={`chain-${i}`}
          dir="ltr"
          lang="en"
          className="bidi-ltr"
          style={{ direction: 'ltr', unicodeBidi: 'isolate-override' }}
        >
          {chain.map((part, idx) => renderSingleToken(part, `${i}-${idx}`, false))}
        </bdi>,
      )
      i = j
      continue
    }

    nodes.push(renderSingleToken(token, i, true))
    i++
  }

  return <>{nodes}</>
}

export function ArabicNote({ text, className = '' }: { text: string; className?: string }) {
  return (
    <p className={className ? `arabic-note ${className}` : 'arabic-note'} lang="ar" dir="rtl">
      <RichText text={text} rtl />
    </p>
  )
}

interface BilingualProseProps {
  text: LText
  className?: string
  showArabic?: boolean
}

export function BilingualProse({ text, className = '', showArabic = true }: BilingualProseProps) {
  const { isArabic } = useLanguage()
  const showAr = showArabic && isArabic && hasDistinctArabic(text)
  return (
    <div className={className ? `prose-atlas space-y-2 ${className}` : 'prose-atlas space-y-2'}>
      <p>
        <RichText text={text.en} />
      </p>
      {showAr ? <ArabicNote text={text.ar!} /> : null}
    </div>
  )
}

export function BilingualInline({ text, className = '' }: { text: LText; className?: string }) {
  const { isArabic } = useLanguage()
  const showAr = isArabic && hasDistinctArabic(text)
  return (
    <span className={className ? `rich-inline block ${className}` : 'rich-inline block'}>
      <RichText text={text.en} />
      {showAr ? (
        <span className="ar-inline" lang="ar" dir="rtl">
          <RichText text={text.ar!} rtl />
        </span>
      ) : null}
    </span>
  )
}

/**
 * Clean bilingual cell tailored for comparison tables, traces, and cheat sheets:
 * keeps pure numeric/code cells crisp single-line, and gives bilingual cells a clear
 * hairline separator and soft RTL right-edge anchor so EN and AR layers scan effortlessly.
 */
export function BilingualCell({
  text,
  showArabic,
  className = '',
}: {
  text: LText
  showArabic?: boolean
  className?: string
}) {
  const { isArabic } = useLanguage()
  const renderAr = (showArabic ?? isArabic) && hasDistinctArabic(text)
  return (
    <span className={className ? `bilingual-cell ${className}` : 'bilingual-cell'}>
      <span className="bilingual-cell-en">
        <RichText text={text.en} />
      </span>
      {renderAr ? (
        <span className="bilingual-cell-ar" lang="ar" dir="rtl">
          <RichText text={text.ar!} rtl />
        </span>
      ) : null}
    </span>
  )
}

/**
 * Feedback may change language. Arabic mode leads with the Arabic explanation.
 * In `compact` mode (e.g. per-option review notes), renders clean stacked bilingual lines
 * without nested `<details>` widgets.
 */
export function FeedbackText({
  text,
  className = '',
  compact = false,
}: {
  text: LText
  className?: string
  compact?: boolean
}) {
  const { isArabic } = useLanguage()
  if (!isArabic || !hasDistinctArabic(text)) {
    return (
      <div className={className ? `prose-atlas ${className}` : 'prose-atlas'}>
        <p className="whitespace-pre-line">
          <RichText text={text.en} />
        </p>
      </div>
    )
  }

  if (compact) {
    return (
      <div className={className ? `space-y-1 ${className}` : 'space-y-1'}>
        <p className="ar-inline !mt-0 whitespace-pre-line text-mist-100/95" lang="ar" dir="rtl">
          <RichText text={text.ar!} rtl />
        </p>
        <p className="rich-inline whitespace-pre-line text-[0.8rem] leading-relaxed text-mist-400">
          <RichText text={text.en} />
        </p>
      </div>
    )
  }

  return (
    <div className={className ? `space-y-2 ${className}` : 'space-y-2'}>
      <ArabicNote text={text.ar!} className="whitespace-pre-line border-teal-neon/50" />
      <details className="group text-xs text-mist-500">
        <summary className="cursor-pointer select-none py-1 text-mist-400 hover:text-mist-200">
          English explanation
        </summary>
        <p className="prose-atlas mt-1 whitespace-pre-line text-sm">
          <RichText text={text.en} />
        </p>
      </details>
    </div>
  )
}

type ModelSegment =
  | { kind: 'code'; lang: string; content: string }
  | { kind: 'list'; ordered: boolean; items: string[] }
  | { kind: 'paragraph'; text: string }

function parseModelAnswer(raw: string): ModelSegment[] {
  const segments: ModelSegment[] = []
  const lines = raw.replace(/\r\n/g, '\n').split('\n')
  let i = 0

  while (i < lines.length) {
    const line = lines[i]!
    const trimmed = line.trim()

    if (!trimmed) {
      i++
      continue
    }

    // Fenced code block
    if (trimmed.startsWith('```')) {
      const lang = trimmed.slice(3).trim()
      const codeLines: string[] = []
      i++
      while (i < lines.length && !lines[i]!.trim().startsWith('```')) {
        codeLines.push(lines[i]!)
        i++
      }
      i++ // skip closing fence
      segments.push({ kind: 'code', lang, content: codeLines.join('\n') })
      continue
    }

    // Bullet list (`- ` or `• `)
    if (/^[-•]\s+/.test(trimmed)) {
      const items: string[] = []
      while (i < lines.length && /^[-•]\s+/.test(lines[i]!.trim())) {
        items.push(lines[i]!.trim().replace(/^[-•]\s+/, ''))
        i++
      }
      segments.push({ kind: 'list', ordered: false, items })
      continue
    }

    // Numbered list (`1. ` or `1) `)
    if (/^\d+[.)]\s+/.test(trimmed)) {
      const items: string[] = []
      while (i < lines.length && /^\d+[.)]\s+/.test(lines[i]!.trim())) {
        items.push(lines[i]!.trim().replace(/^\d+[.)]\s+/, ''))
        i++
      }
      segments.push({ kind: 'list', ordered: true, items })
      continue
    }

    // Regular paragraph lines until blank/list/code
    const paraLines: string[] = []
    while (
      i < lines.length &&
      lines[i]!.trim() !== '' &&
      !lines[i]!.trim().startsWith('```') &&
      !/^[-•]\s+/.test(lines[i]!.trim()) &&
      !/^\d+[.)]\s+/.test(lines[i]!.trim())
    ) {
      paraLines.push(lines[i]!.trim())
      i++
    }
    segments.push({ kind: 'paragraph', text: paraLines.join(' ') })
  }

  return segments
}

/** Renders student-friendly model answers with clean bullets, numbered steps, and fenced code blocks. */
export function ModelAnswerView({ text }: { text: string }) {
  const segments = parseModelAnswer(text)
  return (
    <div className="model-answer-view space-y-2.5 text-[0.94rem] leading-relaxed text-mist-100">
      {segments.map((segment, index) => {
        if (segment.kind === 'code') {
          return (
            <pre
              key={index}
              dir="ltr"
              className="overflow-x-auto rounded-lg border border-line-soft bg-ink-950/90 px-3.5 py-2.5 font-mono text-[0.82rem] leading-6 text-mist-100"
            >
              <code>{segment.content}</code>
            </pre>
          )
        }
        if (segment.kind === 'list') {
          const Tag = segment.ordered ? 'ol' : 'ul'
          return (
            <Tag key={index} className="space-y-1.5">
              {segment.items.map((item, itemIndex) => (
                <li key={itemIndex} className="flex items-start gap-2.5">
                  <span className="mt-1 flex h-4.5 w-4.5 flex-none items-center justify-center rounded bg-teal-neon/15 font-mono text-[0.68rem] font-semibold text-teal-neon">
                    {segment.ordered ? itemIndex + 1 : '•'}
                  </span>
                  <span className="min-w-0 flex-1">
                    <RichText text={item} />
                  </span>
                </li>
              ))}
            </Tag>
          )
        }
        return (
          <p key={index}>
            <RichText text={segment.text} />
          </p>
        )
      })}
    </div>
  )
}
