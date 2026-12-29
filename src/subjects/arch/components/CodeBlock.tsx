import { Fragment, useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { archPath } from '../paths'
import { ArrowLeftRight, Check, Copy, Play } from 'lucide-react'
import type { BridgeRow } from '../types'
import { BiDiText, hasArabic } from './BiDiText'

const MIPS_OPCODES = new Set([
  'add', 'addu', 'addi', 'addiu', 'sub', 'subu',
  'lw', 'sw', 'll', 'sc', 'lb', 'lbu', 'lh', 'lhu', 'sb', 'sh', 'lui',
  'and', 'andi', 'or', 'ori', 'nor', 'xor', 'xori',
  'sll', 'srl', 'sra', 'sllv', 'srlv', 'srav',
  'slt', 'slti', 'sltu', 'sltiu',
  'beq', 'bne', 'j', 'jal', 'jr', 'jalr',
  'li', 'la', 'move', 'blt', 'ble', 'bgt', 'bge', 'nop',
  'mul', 'mult', 'multu', 'div', 'divu', 'mfhi', 'mflo', 'syscall',
])

const C_KEYWORDS = new Set([
  'for', 'while', 'do', 'if', 'else', 'return', 'switch', 'case', 'default',
  'break', 'continue', 'const', 'volatile', 'static', 'extern', 'struct',
  'typedef', 'sizeof', 'goto', 'atomic_fetch_add',
])

const C_TYPES = new Set([
  'int', 'void', 'char', 'unsigned', 'signed', 'long', 'short',
  'double', 'float', 'bool', 'size_t', '_Atomic', 'uint32_t', 'int32_t', 'int64_t',
])

const BINARY_FIELD_CLASSES = ['tok-op', 'tok-reg', 'tok-imm', 'tok-lbl', 'tok-type', 'tok-kw'] as const

const BINARY_FIELD_NAMES = new Set([
  'op', 'opcode', 'rs', 'rt', 'rd', 'shamt', 'funct', 'imm', 'immediate', 'offset', 'address', 'addr', 'target',
])

const MIPS_TOKEN_RE =
  /(\$(?:zero|at|v[01]|a[0-3]|t[0-9]|s[0-7]|k[01]|gp|sp|fp|ra|3[01]|[12][0-9]|[0-9])\b)|(\.[a-zA-Z_][a-zA-Z0-9_]*)|(\b0[xX][0-9a-fA-F_]+\b|\b0[bB][01_]+\b|(?<![a-zA-Z0-9_$])-?\b\d+\b)|([A-Za-z_][A-Za-z0-9_]*)(:)?|([,():;+\-*[\]])/g

const C_TOKEN_RE =
  /(\/\*[\s\S]*?\*\/|\/\/.*$)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(#[a-zA-Z_]+)|(\b0[xX][0-9a-fA-F_]+\b|\b0[bB][01_]+\b|\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*)|([(){}[\];,.=+\-*/<>!&|^~?:%])/g

const BINARY_TOKEN_RE =
  /(#.*$|\/\/.*$)|(\b0[xX][0-9a-fA-F_]+\b)|(\b[01]{2,}(?:_[01]+)*\b)|([A-Za-z_][A-Za-z0-9_]*)|([=|,:()[\]→\-+/])/g

function highlightMips(line: string): ReactNode {
  const hashIdx = line.indexOf('#')
  const codePart = hashIdx >= 0 ? line.slice(0, hashIdx) : line
  const commentPart = hashIdx >= 0 ? line.slice(hashIdx) : ''

  const out: ReactNode[] = []
  MIPS_TOKEN_RE.lastIndex = 0
  let last = 0
  let m: RegExpExecArray | null
  let seenOp = false
  let k = 0

  while ((m = MIPS_TOKEN_RE.exec(codePart)) !== null) {
    if (m.index > last) {
      out.push(codePart.slice(last, m.index))
    }
    const [full, reg, directive, imm, ident, colon, punc] = m

    if (reg) {
      out.push(
        <span key={k++} className="tok-reg">
          {reg}
        </span>,
      )
    } else if (directive) {
      out.push(
        <span key={k++} className="tok-kw">
          {directive}
        </span>,
      )
    } else if (imm) {
      out.push(
        <span key={k++} className="tok-imm">
          {imm}
        </span>,
      )
    } else if (ident) {
      if (colon) {
        out.push(
          <Fragment key={k++}>
            <span className="tok-lbl">{ident}</span>
            <span className="tok-punc">:</span>
          </Fragment>,
        )
      } else if (!seenOp && MIPS_OPCODES.has(ident.toLowerCase())) {
        seenOp = true
        out.push(
          <span key={k++} className="tok-op">
            {ident}
          </span>,
        )
      } else if (MIPS_OPCODES.has(ident.toLowerCase())) {
        out.push(
          <span key={k++} className="tok-op">
            {ident}
          </span>,
        )
      } else {
        out.push(
          <span key={k++} className="tok-lbl">
            {ident}
          </span>,
        )
      }
    } else if (punc) {
      out.push(
        <span key={k++} className="tok-punc">
          {punc}
        </span>,
      )
    } else {
      out.push(full)
    }

    last = m.index + full.length
  }

  if (last < codePart.length) {
    out.push(codePart.slice(last))
  }
  if (commentPart) {
    out.push(
      <span key={`cmt-${k}`} className="tok-cmt">
        {commentPart}
      </span>,
    )
  }
  return out
}

function highlightC(line: string): ReactNode {
  const out: ReactNode[] = []
  C_TOKEN_RE.lastIndex = 0
  let last = 0
  let m: RegExpExecArray | null
  let k = 0

  while ((m = C_TOKEN_RE.exec(line)) !== null) {
    if (m.index > last) {
      out.push(line.slice(last, m.index))
    }
    const [full, cmt, str, preproc, num, ident, punc] = m

    if (cmt) {
      out.push(
        <span key={k++} className="tok-cmt">
          {cmt}
        </span>,
      )
    } else if (str) {
      out.push(
        <span key={k++} className="tok-str">
          {str}
        </span>,
      )
    } else if (preproc) {
      out.push(
        <span key={k++} className="tok-kw">
          {preproc}
        </span>,
      )
    } else if (num) {
      out.push(
        <span key={k++} className="tok-imm">
          {num}
        </span>,
      )
    } else if (ident) {
      if (C_KEYWORDS.has(ident)) {
        out.push(
          <span key={k++} className="tok-kw">
            {ident}
          </span>,
        )
      } else if (C_TYPES.has(ident)) {
        out.push(
          <span key={k++} className="tok-type">
            {ident}
          </span>,
        )
      } else {
        const nextChar = line[m.index + full.length]
        if (nextChar === '(') {
          out.push(
            <span key={k++} className="tok-op">
              {ident}
            </span>,
          )
        } else {
          out.push(ident)
        }
      }
    } else if (punc) {
      out.push(
        <span key={k++} className="tok-punc">
          {punc}
        </span>,
      )
    } else {
      out.push(full)
    }

    last = m.index + full.length
  }

  if (last < line.length) {
    out.push(line.slice(last))
  }
  return out
}

function highlightBinary(line: string): ReactNode {
  const out: ReactNode[] = []
  BINARY_TOKEN_RE.lastIndex = 0
  let last = 0
  let m: RegExpExecArray | null
  let k = 0
  let bitGroupIdx = 0

  while ((m = BINARY_TOKEN_RE.exec(line)) !== null) {
    if (m.index > last) {
      out.push(line.slice(last, m.index))
    }
    const [full, cmt, hex, bits, ident, punc] = m

    if (cmt) {
      out.push(
        <span key={k++} className="tok-cmt">
          {cmt}
        </span>,
      )
    } else if (hex) {
      out.push(
        <span key={k++} className="tok-imm">
          {hex}
        </span>,
      )
    } else if (bits) {
      const cls = BINARY_FIELD_CLASSES[bitGroupIdx % BINARY_FIELD_CLASSES.length]
      bitGroupIdx += 1
      out.push(
        <span key={k++} className={cls}>
          {bits}
        </span>,
      )
    } else if (ident) {
      if (BINARY_FIELD_NAMES.has(ident.toLowerCase())) {
        out.push(
          <span key={k++} className="tok-op">
            {ident}
          </span>,
        )
      } else {
        out.push(ident)
      }
    } else if (punc) {
      out.push(
        <span key={k++} className="tok-punc">
          {punc}
        </span>,
      )
    } else {
      out.push(full)
    }

    last = m.index + full.length
  }

  if (last < line.length) {
    out.push(line.slice(last))
  }
  return out
}

export function highlightLine(line: string, language: 'mips' | 'c' | 'binary'): ReactNode {
  if (!line) return ' '
  switch (language) {
    case 'mips':
      return highlightMips(line)
    case 'c':
      return highlightC(line)
    case 'binary':
      return highlightBinary(line)
  }
}

const LANG_LABEL: Record<'mips' | 'c' | 'binary', string> = {
  mips: 'MIPS',
  c: 'C',
  binary: 'BINARY',
}

export function CodeBlock({
  code,
  language,
  title,
  caption,
  activeLine,
  tryInLab,
  compact = false,
}: {
  code: string
  language: 'mips' | 'c' | 'binary'
  title?: string
  caption?: string
  activeLine?: number
  tryInLab?: boolean
  compact?: boolean
}) {
  const navigate = useNavigate()
  const [copied, setCopied] = useState(false)
  const lines = code.replace(/\r\n/g, '\n').replace(/\n$/, '').split('\n')

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Fallback for restricted clipboard environments
      const area = document.createElement('textarea')
      area.value = code
      area.style.position = 'fixed'
      area.style.opacity = '0'
      document.body.appendChild(area)
      area.select()
      try {
        document.execCommand('copy')
        setCopied(true)
        window.setTimeout(() => setCopied(false), 1800)
      } finally {
        document.body.removeChild(area)
      }
    }
  }

  function handleTryInLab() {
    navigate(archPath('/labs'), { state: { tab: 'mips', code } })
  }

  const langPillCls =
    language === 'c'
      ? 'code-lang-pill c'
      : language === 'binary'
        ? 'code-lang-pill binary'
        : 'code-lang-pill'

  return (
    <div className="code-studio" dir="ltr">
      <div
        className="code-studio-header"
        style={compact ? { padding: '7px 12px' } : undefined}
      >
        <div className="code-studio-title">
          <span className="code-dots" aria-hidden>
            <i style={{ background: '#ff5f57' }} />
            <i style={{ background: '#febc2e' }} />
            <i style={{ background: '#28c840' }} />
          </span>
          <span className={langPillCls}>{LANG_LABEL[language]}</span>
          {title && <span>{title}</span>}
        </div>
        <div className="code-actions">
          {tryInLab && (
            <button
              type="button"
              className="code-action-btn"
              onClick={handleTryInLab}
            >
              <Play size={13} aria-hidden />
              Try in MIPS Lab
            </button>
          )}
          <button
            type="button"
            className="code-action-btn"
            onClick={handleCopy}
            aria-label="Copy code"
          >
            {copied ? (
              <>
                <Check size={13} aria-hidden />
                Copied
              </>
            ) : (
              <>
                <Copy size={13} aria-hidden />
                Copy
              </>
            )}
          </button>
        </div>
      </div>

      <div
        className="code-body"
        style={compact ? { padding: '10px 0', fontSize: 13.5 } : undefined}
      >
        {lines.map((line, idx) => {
          const lineNum = idx + 1
          const isActive = activeLine !== undefined && activeLine === lineNum
          return (
            <div key={idx} className={`code-line${isActive ? ' active' : ''}`}>
              <span className="code-ln" aria-hidden>
                {lineNum}
              </span>
              <span className="code-content">{highlightLine(line, language)}</span>
            </div>
          )
        })}
      </div>

      {caption && (
        <div className="code-caption">
          <BiDiText text={caption} block />
        </div>
      )}
    </div>
  )
}

export function CodeBridge({
  title,
  subtitle,
  leftLabel = 'C Code',
  rightLabel = 'MIPS Assembly',
  rows,
}: {
  title: string
  subtitle?: string
  leftLabel?: string
  rightLabel?: string
  rows: BridgeRow[]
}) {
  const leftIsAr = hasArabic(leftLabel)
  const rightIsAr = hasArabic(rightLabel)
  return (
    <section className="bridge-card">
      <div className="bridge-head">
        <div className="row between wrap" style={{ gap: 10 }}>
          <div className="row" style={{ gap: 8 }}>
            <ArrowLeftRight size={18} style={{ color: 'var(--accent)' }} aria-hidden />
            <h4>
              <BiDiText text={title} />
            </h4>
          </div>
          <div className="row wrap" style={{ gap: 8 }}>
            <span className="badge violet">{leftLabel}</span>
            <span className="badge blue">{rightLabel}</span>
          </div>
        </div>
        {subtitle && (
          <div className="muted" style={{ marginTop: 6, fontSize: 15 }}>
            <BiDiText text={subtitle} block />
          </div>
        )}
      </div>

      <div>
        {rows.map((row, idx) => {
          const cLines = row.c.replace(/\r\n/g, '\n').split('\n')
          return (
            <div className="bridge-row" key={idx}>
              <div className="bridge-c" dir="ltr">
                <div
                  style={{
                    fontSize: 13,
                    fontFamily: leftIsAr ? 'var(--font-ar)' : 'var(--font-en)',
                    color: '#c084fc',
                    marginBottom: 6,
                    fontWeight: 700,
                    direction: leftIsAr ? 'rtl' : 'ltr',
                    textAlign: leftIsAr ? 'right' : 'left',
                  }}
                >
                  {leftLabel}
                </div>
                {cLines.map((line, li) => (
                  <div key={li}>{highlightLine(line, 'c')}</div>
                ))}
              </div>

              <div className="bridge-mips" dir="ltr">
                <div
                  style={{
                    fontSize: 13,
                    fontFamily: rightIsAr ? 'var(--font-ar)' : 'var(--font-en)',
                    color: '#38bdf8',
                    marginBottom: 6,
                    fontWeight: 700,
                    direction: rightIsAr ? 'rtl' : 'ltr',
                    textAlign: rightIsAr ? 'right' : 'left',
                  }}
                >
                  {rightLabel}
                </div>
                {row.mips.map((line, mi) => (
                  <div key={mi}>{highlightLine(line, 'mips')}</div>
                ))}
              </div>

              {row.note && (
                <div className="bridge-note">
                  <BiDiText text={row.note} block />
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
