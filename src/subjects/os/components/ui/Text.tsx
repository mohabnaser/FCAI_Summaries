import { Fragment, type ReactNode } from 'react'
import type { LText } from '../../types'
import { useLanguage } from '../../context/LanguageContext'

const ARABIC_CHAR_PATTERN = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/
const LTR_CORE_PATTERN = /[A-Za-z0-9\u0391-\u03C9∞]/
const NON_ARABIC_RUN = /[^\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+/g
const WORD_OR_CODE_BOUNDARY = /[\p{L}\p{N}_*/]/u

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
      return (
        <>
          {start > 0 ? segment.slice(0, start) : null}
          <bdi dir="ltr" className="bidi-ltr">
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
      out.push(<Fragment key={`${keyPrefix}-t-${partIndex++}`}>{segment.slice(lastIndex, matchStart)}</Fragment>)
    }

    if (LTR_CORE_PATTERN.test(raw)) {
      const { start, end } = trimLtrSlice(raw)
      const core = raw.slice(start, end)
      if (start < end && LTR_CORE_PATTERN.test(core)) {
        if (start > 0) {
          out.push(<Fragment key={`${keyPrefix}-p-${partIndex++}`}>{raw.slice(0, start)}</Fragment>)
        }
        out.push(
          <bdi key={`${keyPrefix}-b-${partIndex++}`} dir="ltr" className="bidi-ltr">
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
  // Opening `*` is at `from`. Ensure preceding char is NOT word/code boundary (`*`, `/`, letter, digit)
  if (from > 0 && WORD_OR_CODE_BOUNDARY.test(text[from - 1]!)) return -1
  // Next char must exist and not be whitespace, `*`, `/`, or newline
  const first = text[from + 1]
  if (!first || /[\s*/\n]/.test(first)) return -1

  for (let i = from + 1; i < text.length; i++) {
    const ch = text[i]!
    if (ch === '\n') return -1
    if (ch === '*') {
      const prev = text[i - 1]!
      const next = text[i + 1]
      // Closing `*` must not be preceded by whitespace/`*`/`/`, and must not be followed by word/`*`/`/`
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

/**
 * Renders inline formatting: `**bold**`, `` `code` ``, `==highlight==`, and `*italic*`.
 * When `rtl` is true, Latin/formula/arrow runs are isolated in `<bdi dir="ltr">`.
 */
export function RichText({ text, rtl = false }: { text: string; rtl?: boolean }) {
  const tokens = tokenizeRich(text)
  return (
    <>
      {tokens.map((token, index) => {
        switch (token.kind) {
          case 'bold':
            return (
              <strong key={index}>
                <RichText text={token.content} rtl={rtl} />
              </strong>
            )
          case 'code':
            return (
              <code key={index} dir="ltr">
                {token.content}
              </code>
            )
          case 'highlight':
            return (
              <mark key={index} className="rich-mark">
                <RichText text={token.content} rtl={rtl} />
              </mark>
            )
          case 'italic':
            return (
              <em key={index}>
                <RichText text={token.content} rtl={rtl} />
              </em>
            )
          case 'text':
            return (
              <Fragment key={index}>
                {rtl ? renderRtlBidi(token.content, `${index}`) : token.content}
              </Fragment>
            )
        }
      })}
    </>
  )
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
        <p>
          <RichText text={text.en} />
        </p>
      </div>
    )
  }

  if (compact) {
    return (
      <div className={className ? `space-y-1 ${className}` : 'space-y-1'}>
        <p className="ar-inline !mt-0 text-mist-100/95" lang="ar" dir="rtl">
          <RichText text={text.ar!} rtl />
        </p>
        <p className="rich-inline text-[0.8rem] leading-relaxed text-mist-400">
          <RichText text={text.en} />
        </p>
      </div>
    )
  }

  return (
    <div className={className ? `space-y-2 ${className}` : 'space-y-2'}>
      <ArabicNote text={text.ar!} className="border-teal-neon/50" />
      <details className="group text-xs text-mist-500">
        <summary className="cursor-pointer select-none py-1 text-mist-400 hover:text-mist-200">
          English explanation
        </summary>
        <p className="prose-atlas mt-1 text-sm">
          <RichText text={text.en} />
        </p>
      </details>
    </div>
  )
}
