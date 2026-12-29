import { Fragment, type ReactNode } from 'react'
import { TeX } from './Math'

const ARABIC_CHAR_RE = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/
const NON_ARABIC_RUN = /[^\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+/g
const LTR_CORE_RE = /[A-Za-z0-9\u0391-\u03C9∞]/
const MATH_OP_RE = /[\\=^_/+*<>≈≤≥×÷±∞∑∏√-]/
const SINGLE_LATIN_RE = /^[a-zA-Z]$/
const ASCII_ALNUM_RE = /^[a-zA-Z0-9]$/

const REG_EXACT_RE =
  /(\$(?:zero|at|v[01]|a[0-3]|t[0-9]|s[0-7]|k[01]|gp|sp|fp|ra|3[01]|[12][0-9]|[0-9])\b)|(-?\d+\(\$(?:zero|at|v[01]|a[0-3]|t[0-9]|s[0-7]|k[01]|gp|sp|fp|ra|3[01]|[12][0-9]|[0-9])\))|(\b0[xX][0-9a-fA-F_]+\b|\b0[bB][01_]+\b)/g

const DELIMITER_PAIRS: ReadonlyArray<[string, string]> = [
  ['(', ')'],
  ['[', ']'],
  ['{', '}'],
]

export function hasArabic(text: string): boolean {
  return ARABIC_CHAR_RE.test(text)
}

function countChar(str: string, target: string): number {
  let count = 0
  for (let i = 0; i < str.length; i++) {
    if (str[i] === target) count++
  }
  return count
}

function trimLtrSlice(raw: string): { start: number; end: number } {
  let start = 0
  let end = raw.length
  let changed = true

  while (changed && start < end) {
    changed = false
    const slice = raw.slice(start, end)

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
    if (/[\s.,;:!?'"«»“”‘’•·—–|/=<>→⇒↔←(\[{]$/.test(slice)) {
      end--
      changed = true
      continue
    }
    if (/[^-−][-−]$/.test(slice) || slice === '-' || slice === '−') {
      end--
      changed = true
      continue
    }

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

function isValidInlineMath(inner: string, charAfterClose: string): boolean {
  if (!inner) return false
  if (/^\s|\s$/.test(inner)) return false
  if (ARABIC_CHAR_RE.test(inner)) return false
  if (charAfterClose && ASCII_ALNUM_RE.test(charAfterClose)) return false
  return MATH_OP_RE.test(inner) || SINGLE_LATIN_RE.test(inner)
}

function renderLtrCore(core: string, keyPrefix: string, rtlContext: boolean): ReactNode {
  REG_EXACT_RE.lastIndex = 0
  if (!REG_EXACT_RE.test(core)) {
    return core
  }
  REG_EXACT_RE.lastIndex = 0
  const nodes: ReactNode[] = []
  let last = 0
  let idx = 0
  let m: RegExpExecArray | null

  while ((m = REG_EXACT_RE.exec(core)) !== null) {
    if (m.index > last) {
      nodes.push(core.slice(last, m.index))
    }
    const [full, regTok, baseOff, hexBin] = m
    if (regTok) {
      nodes.push(
        <span
          key={`${keyPrefix}-r${idx++}`}
          className={rtlContext ? 'reg-token reg-token--rtl' : 'reg-token'}
          dir="ltr"
        >
          {regTok}
        </span>,
      )
    } else if (baseOff || hexBin) {
      nodes.push(
        <code
          key={`${keyPrefix}-c${idx++}`}
          className={rtlContext ? 'code-inline code-inline--rtl' : 'code-inline'}
          dir="ltr"
        >
          {full}
        </code>,
      )
    } else {
      nodes.push(full)
    }
    last = m.index + full.length
  }

  if (last < core.length) {
    nodes.push(core.slice(last))
  }
  return nodes
}

function renderPlainSegment(segment: string, keyPrefix: string, rtlContext: boolean): ReactNode[] {
  if (!segment) return []

  if (!rtlContext) {
    // Pure English LTR context: highlight ONLY explicit MIPS registers & hex/binary literals
    return [<Fragment key={`${keyPrefix}-en`}>{renderLtrCore(segment, `${keyPrefix}-e`, false)}</Fragment>]
  }

  if (!LTR_CORE_RE.test(segment)) {
    return [segment]
  }

  if (!ARABIC_CHAR_RE.test(segment)) {
    const { start, end } = trimLtrSlice(segment)
    const core = segment.slice(start, end)
    if (start < end && LTR_CORE_RE.test(core)) {
      return [
        <Fragment key={`${keyPrefix}-pure`}>
          {start > 0 ? segment.slice(0, start) : null}
          <bdi dir="ltr" className="bidi-ltr">
            {renderLtrCore(core, `${keyPrefix}-lc`, true)}
          </bdi>
          {end < segment.length ? segment.slice(end) : null}
        </Fragment>,
      ]
    }
    return [segment]
  }

  const out: ReactNode[] = []
  let lastIndex = 0
  let partIdx = 0
  NON_ARABIC_RUN.lastIndex = 0

  let match: RegExpExecArray | null
  while ((match = NON_ARABIC_RUN.exec(segment)) !== null) {
    const matchStart = match.index
    const raw = match[0]
    if (matchStart > lastIndex) {
      out.push(
        <Fragment key={`${keyPrefix}-a${partIdx++}`}>
          {segment.slice(lastIndex, matchStart)}
        </Fragment>,
      )
    }

    if (LTR_CORE_RE.test(raw)) {
      const { start, end } = trimLtrSlice(raw)
      const core = raw.slice(start, end)
      if (start < end && LTR_CORE_RE.test(core)) {
        if (start > 0) {
          out.push(<Fragment key={`${keyPrefix}-p${partIdx++}`}>{raw.slice(0, start)}</Fragment>)
        }
        out.push(
          <bdi key={`${keyPrefix}-b${partIdx++}`} dir="ltr" className="bidi-ltr">
            {renderLtrCore(core, `${keyPrefix}-c${partIdx}`, true)}
          </bdi>,
        )
        if (end < raw.length) {
          out.push(<Fragment key={`${keyPrefix}-s${partIdx++}`}>{raw.slice(end)}</Fragment>)
        }
      } else {
        out.push(<Fragment key={`${keyPrefix}-r${partIdx++}`}>{raw}</Fragment>)
      }
    } else {
      out.push(<Fragment key={`${keyPrefix}-r${partIdx++}`}>{raw}</Fragment>)
    }

    lastIndex = matchStart + raw.length
  }

  if (lastIndex < segment.length) {
    out.push(<Fragment key={`${keyPrefix}-e${partIdx++}`}>{segment.slice(lastIndex)}</Fragment>)
  }
  return out
}

function parseLine(line: string, keyPrefix: string, rtlContext: boolean): ReactNode[] {
  const nodes: ReactNode[] = []
  let plainBuf = ''
  let i = 0
  let partIdx = 0

  const flushPlain = () => {
    if (!plainBuf) return
    nodes.push(...renderPlainSegment(plainBuf, `${keyPrefix}-s${partIdx++}`, rtlContext))
    plainBuf = ''
  }

  while (i < line.length) {
    const ch = line[i]

    // Priority 1: Inline code `...`
    if (ch === '`') {
      const close = line.indexOf('`', i + 1)
      if (close > i + 1) {
        flushPlain()
        const codeText = line.slice(i + 1, close)
        if (/^[+-]?\d+(?:\.\d+)?%?$/.test(codeText.trim())) {
          nodes.push(
            <bdi
              key={`${keyPrefix}-n${partIdx++}`}
              dir="ltr"
              className="bidi-ltr"
              style={{ fontFamily: 'var(--font-mono)', fontWeight: 650, color: 'var(--ink)' }}
            >
              {codeText}
            </bdi>,
          )
        } else {
          nodes.push(
            <code
              key={`${keyPrefix}-c${partIdx++}`}
              className={rtlContext ? 'code-inline code-inline--rtl' : 'code-inline'}
              dir="ltr"
            >
              {codeText}
            </code>,
          )
        }
        i = close + 1
        continue
      }
    }

    // Priority 2a: Display/inline $$...$$ math
    if (ch === '$' && line[i + 1] === '$') {
      const close = line.indexOf('$$', i + 2)
      if (close > i + 2) {
        const inner = line.slice(i + 2, close).trim()
        if (inner && !ARABIC_CHAR_RE.test(inner)) {
          flushPlain()
          nodes.push(
            <TeX key={`${keyPrefix}-dm${partIdx++}`} display>
              {inner}
            </TeX>,
          )
          i = close + 2
          continue
        }
      }
    }

    // Priority 2b: Inline $...$ math
    if (ch === '$' && line[i + 1] !== '$') {
      const close = line.indexOf('$', i + 1)
      if (close > i + 1) {
        const inner = line.slice(i + 1, close)
        const charAfter = line[close + 1] ?? ''
        if (isValidInlineMath(inner, charAfter)) {
          flushPlain()
          nodes.push(
            <TeX key={`${keyPrefix}-m${partIdx++}`} className="math-inline">
              {inner}
            </TeX>,
          )
          i = close + 1
          continue
        }
      }
    }

    // Priority 3: Highlight ==...==
    if (ch === '=' && line[i + 1] === '=') {
      const close = line.indexOf('==', i + 2)
      if (close > i + 2) {
        const inner = line.slice(i + 2, close)
        if (!/^\s|\s$/.test(inner)) {
          flushPlain()
          nodes.push(
            <mark key={`${keyPrefix}-h${partIdx++}`} className="rich-mark">
              {parseLine(inner, `${keyPrefix}-hi${partIdx}`, rtlContext)}
            </mark>,
          )
          i = close + 2
          continue
        }
      }
    }

    // Priority 4: Bold **...**
    if (ch === '*' && line[i + 1] === '*') {
      const close = line.indexOf('**', i + 2)
      if (close > i + 2) {
        const inner = line.slice(i + 2, close)
        if (!/^\s|\s$/.test(inner)) {
          flushPlain()
          const isPureLatin = /[A-Za-z]/.test(inner) && !ARABIC_CHAR_RE.test(inner)
          nodes.push(
            <strong
              key={`${keyPrefix}-b${partIdx++}`}
              dir={isPureLatin ? 'ltr' : undefined}
              className={isPureLatin ? 'bidi-ltr' : undefined}
            >
              {parseLine(inner, `${keyPrefix}-bi${partIdx}`, rtlContext && !isPureLatin)}
            </strong>,
          )
          i = close + 2
          continue
        }
      }
    }

    // Priority 5: Italic *...* (avoiding C pointers like *i or *array)
    if (ch === '*' && line[i + 1] !== '*') {
      const prev = i > 0 ? line[i - 1] : ''
      if (!/[A-Za-z0-9]/.test(prev)) {
        const close = line.indexOf('*', i + 1)
        if (close > i + 1 && line[close + 1] !== '*') {
          const inner = line.slice(i + 1, close)
          const charAfter = line[close + 1] ?? ''
          if (
            inner.length >= 2 &&
            !/^\s|\s$/.test(inner) &&
            !/[A-Za-z0-9]/.test(charAfter)
          ) {
            flushPlain()
            const isPureLatin = /[A-Za-z]/.test(inner) && !ARABIC_CHAR_RE.test(inner)
            nodes.push(
              <em
                key={`${keyPrefix}-em${partIdx++}`}
                dir={isPureLatin ? 'ltr' : undefined}
                className={isPureLatin ? 'bidi-ltr' : undefined}
              >
                {parseLine(inner, `${keyPrefix}-emi${partIdx}`, rtlContext && !isPureLatin)}
              </em>,
            )
            i = close + 1
            continue
          }
        }
      }
    }

    plainBuf += ch
    i += 1
  }

  flushPlain()
  return nodes
}

/**
 * Smart bilingual text renderer for English-First LTR + Arabic Explanations:
 * - Pure English strings render naturally LTR (`dir="ltr"`).
 * - Arabic explanation strings automatically switch to RTL (`dir="rtl"`, Arabic font)
 *   while isolating every English syllabus term, register, formula, and code inside `<bdi dir="ltr">`.
 * - Pass `block` for standalone explanation paragraphs so Arabic aligns cleanly to the right.
 */
export function BiDiText({
  text,
  className,
  block = false,
}: {
  text: string
  className?: string
  block?: boolean
}) {
  if (!text) return null
  const isAr = ARABIC_CHAR_RE.test(text)
  const lines = text.split('\n')

  const cls = [
    isAr ? (block ? 'ar-block' : 'ar-inline') : undefined,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  if (block) {
    return (
      <div
        dir={isAr ? 'rtl' : 'ltr'}
        lang={isAr ? 'ar' : 'en'}
        className={cls || undefined}
      >
        {lines.map((line, li) => (
          <Fragment key={li}>
            {parseLine(line, `l${li}`, isAr)}
            {li < lines.length - 1 && <br />}
          </Fragment>
        ))}
      </div>
    )
  }

  return (
    <span
      dir={isAr ? 'rtl' : 'ltr'}
      lang={isAr ? 'ar' : 'en'}
      className={cls || undefined}
    >
      {lines.map((line, li) => (
        <Fragment key={li}>
          {parseLine(line, `l${li}`, isAr)}
          {li < lines.length - 1 && <br />}
        </Fragment>
      ))}
    </span>
  )
}
