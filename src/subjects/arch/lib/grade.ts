import type {
  MachineCodeExpectation,
  MachineCodeFieldSpec,
  NumericDiagnosis,
  PastExamQuestion,
  Question,
  RubricPoint,
  TextbookExercise,
} from '../types'
import { toBin } from './mips'
import { gradeMipsAssembly, type MipsGradeResult } from './mipsGrader'

/* ==========================================================================
   Smart Multi-Format Numeric Parser & Grader
   ========================================================================== */

const ARABIC_INDIC_MAP: Record<string, string> = {
  '٠': '0',
  '١': '1',
  '٢': '2',
  '٣': '3',
  '٤': '4',
  '٥': '5',
  '٦': '6',
  '٧': '7',
  '٨': '8',
  '٩': '9',
  '۰': '0',
  '۱': '1',
  '۲': '2',
  '۳': '3',
  '۴': '4',
  '۵': '5',
  '۶': '6',
  '۷': '7',
  '۸': '8',
  '۹': '9',
  '٫': '.',
  '٬': '',
  '٪': '%',
  '−': '-',
  '–': '-',
  '—': '-',
}

export function normalizeDigits(raw: string): string {
  return raw.replace(/[٠-٩۰-۹٫٬٪−–—]/g, (ch) => ARABIC_INDIC_MAP[ch] ?? ch)
}

const SUPERSCRIPT_MAP: Record<string, string> = {
  '⁰': '0',
  '¹': '1',
  '²': '2',
  '³': '3',
  '⁴': '4',
  '⁵': '5',
  '⁶': '6',
  '⁷': '7',
  '⁸': '8',
  '⁹': '9',
  '⁻': '-',
  '⁺': '+',
}

const TRAILING_MULTI_UNIT_RE =
  /\s*(?:seconds?|secs?|ms|ns|ps|us|µs|ghz|mhz|khz|hz|gcycles?|mcycles?|cycles?\/instr(?:uction)?|instructions?|instrs?|mips|ips|cpi|cycles?|bytes?|bits?|words?|kb|mb|gb|watts?|ssj_ops\/watt|specratio|mm2|mm²|cm2|cm²|dies?|%|×|ثانية|ثواني|ثانيتين|ث|جيجاهرتز|ميجاهرتز|كيلوهرتز|هرتز|دورات|دورة|بايت|بت|وات|مرة|أضعاف|ضعف)\s*$/i

const TRAILING_SINGLE_UNIT_RE = /(?<=[\d.\s])\s*[swx]\s*$/i

const UNIT_SCALES: Record<string, { family: string; scale: number }> = {
  s: { family: 'time', scale: 1 },
  sec: { family: 'time', scale: 1 },
  secs: { family: 'time', scale: 1 },
  second: { family: 'time', scale: 1 },
  seconds: { family: 'time', scale: 1 },
  'ث': { family: 'time', scale: 1 },
  'ثانية': { family: 'time', scale: 1 },
  ms: { family: 'time', scale: 1e-3 },
  us: { family: 'time', scale: 1e-6 },
  'µs': { family: 'time', scale: 1e-6 },
  ns: { family: 'time', scale: 1e-9 },
  ps: { family: 'time', scale: 1e-12 },
  hz: { family: 'freq', scale: 1 },
  'هرتز': { family: 'freq', scale: 1 },
  khz: { family: 'freq', scale: 1e3 },
  'كيلوهرتز': { family: 'freq', scale: 1e3 },
  mhz: { family: 'freq', scale: 1e6 },
  'ميجاهرتز': { family: 'freq', scale: 1e6 },
  ghz: { family: 'freq', scale: 1e9 },
  'جيجاهرتز': { family: 'freq', scale: 1e9 },
  b: { family: 'bytes', scale: 1 },
  byte: { family: 'bytes', scale: 1 },
  bytes: { family: 'bytes', scale: 1 },
  kb: { family: 'bytes', scale: 1e3 },
  mb: { family: 'bytes', scale: 1e6 },
  gb: { family: 'bytes', scale: 1e9 },
}

function extractTrailingUnitToken(raw: string): string | null {
  const s = normalizeDigits(raw).trim()
  const m = s.match(
    /(?:(?<=[\d.\s])(?:seconds?|secs?|ms|ns|ps|us|µs|ghz|mhz|khz|hz|kb|mb|gb|bytes?|byte|ثانية|ث|جيجاهرتز|ميجاهرتز|كيلوهرتز|هرتز|s))\s*$/i,
  )
  return m ? m[0].trim().toLowerCase() : null
}

function normalizeUnicodeExponents(s: string): string {
  return s.replace(/10([⁺⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (_, sup: string) => {
    const exp = [...sup].map((c) => SUPERSCRIPT_MAP[c] ?? c).join('')
    return `10^${exp}`
  })
}

export function parseSmartNumber(
  raw: string,
  expectFormat?: 'decimal' | 'percent' | 'hex' | 'binary',
  expectedUnit?: string,
): number | null {
  if (!raw || !raw.trim()) return null

  const rawUnitToken = expectedUnit ? extractTrailingUnitToken(raw) : null
  const expUnitToken = expectedUnit ? extractTrailingUnitToken(`1 ${expectedUnit}`) : null
  let unitFactor = 1
  if (rawUnitToken && expUnitToken) {
    const givenMeta = UNIT_SCALES[rawUnitToken]
    const expMeta = UNIT_SCALES[expUnitToken]
    if (givenMeta && expMeta && givenMeta.family === expMeta.family) {
      unitFactor = givenMeta.scale / expMeta.scale
    }
  }

  let s = normalizeUnicodeExponents(normalizeDigits(raw)).trim()
  // Strip leading currency sign and thousands commas
  s = s.replace(/^\$\s*/, '').replace(/,/g, '').trim()
  if (!s) return null

  // 1. Explicit hex (0x...) — handle BEFORE any unit stripping so 'x' is never touched
  const hexCompact = s.replace(/[\s_]+/g, '')
  if (/^[+-]?0x[0-9a-f]+$/i.test(hexCompact)) {
    const neg = hexCompact.startsWith('-')
    const digits = hexCompact.replace(/^[+-]?0x/i, '')
    const val = Number.parseInt(digits, 16)
    return Number.isFinite(val) ? (neg ? -val : val) : null
  }

  // 2. Explicit binary (0b...)
  if (/^[+-]?0b[01]+$/i.test(hexCompact)) {
    const neg = hexCompact.startsWith('-')
    const digits = hexCompact.replace(/^[+-]?0b/i, '')
    const val = Number.parseInt(digits, 2)
    return Number.isFinite(val) ? (neg ? -val : val) : null
  }

  // 3. Expected format bare hex or bare binary
  if (expectFormat === 'hex' && /^[+-]?[0-9a-f]+$/i.test(hexCompact)) {
    const neg = hexCompact.startsWith('-')
    const digits = hexCompact.replace(/^[+-]/, '')
    const val = Number.parseInt(digits, 16)
    return Number.isFinite(val) ? (neg ? -val : val) : null
  }
  if (expectFormat === 'binary' && /^[+-]?[01]+$/.test(hexCompact)) {
    const neg = hexCompact.startsWith('-')
    const digits = hexCompact.replace(/^[+-]/, '')
    const val = Number.parseInt(digits, 2)
    return Number.isFinite(val) ? (neg ? -val : val) : null
  }

  // 4. Strip trailing units cleanly (loop up to 3 times for compound endings like "% ×" or "sec")
  for (let i = 0; i < 3; i++) {
    const before = s
    s = s.replace(TRAILING_MULTI_UNIT_RE, '').trim()
    s = s.replace(TRAILING_SINGLE_UNIT_RE, '').trim()
    if (s === before) break
  }

  // Remove digit underscores
  s = s.replace(/_/g, '').trim()
  if (!s) return null

  // 5. Explicit power-of-10 scientific notation: 2.5 * 10^9, 2.5 × 10^9, 2.5 x 10^9, 10^6
  const sciMatch = s.match(/^([+-]?(?:\d+\.?\d*|\.\d+))\s*(?:[*×xX])\s*10\s*\^\s*([+-]?\d+)$/)
  if (sciMatch) {
    const mantissa = Number.parseFloat(sciMatch[1])
    const exp = Number.parseInt(sciMatch[2], 10)
    const val = mantissa * Math.pow(10, exp) * unitFactor
    return Number.isFinite(val) ? val : null
  }

  const pow10Match = s.match(/^([+-])?\s*10\s*\^\s*([+-]?\d+)$/)
  if (pow10Match) {
    const sign = pow10Match[1] === '-' ? -1 : 1
    const exp = Number.parseInt(pow10Match[2], 10)
    const val = sign * Math.pow(10, exp) * unitFactor
    return Number.isFinite(val) ? val : null
  }

  // 6. Fractions: 5/2, -16 / 4, 10/6
  const fracMatch = s.match(/^([+-]?(?:\d+\.?\d*|\.\d+))\s*\/\s*([+-]?(?:\d+\.?\d*|\.\d+))$/)
  if (fracMatch) {
    const num = Number.parseFloat(fracMatch[1])
    const den = Number.parseFloat(fracMatch[2])
    if (den === 0 || !Number.isFinite(num) || !Number.isFinite(den)) return null
    return (num / den) * unitFactor
  }

  // 7. Standard decimal / JS scientific notation (2.5e9, -4, 66.56)
  const compactDec = s.replace(/\s+/g, '')
  if (/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(compactDec)) {
    const val = Number(compactDec) * unitFactor
    return Number.isFinite(val) ? val : null
  }

  return null
}

export interface NumericGradeOptions {
  tolerance?: number
  accept?: string[]
  expectFormat?: 'decimal' | 'percent' | 'hex' | 'binary'
  diagnoseWrong?: NumericDiagnosis[]
  unit?: string
}

export interface NumericGradeResult {
  ok: boolean
  parsedValue: number | null
  expectedValue: number | null
  feedbackAr: string
  diagnosed?: boolean
}

function normalizeTextToken(s: string): string {
  return normalizeDigits(s)
    .trim()
    .toLowerCase()
    .replace(/[\s,_]+/g, '')
}

export function gradeNumeric(
  raw: string,
  expected: number | string,
  options: NumericGradeOptions = {},
): NumericGradeResult {
  const { tolerance = 0, accept = [], expectFormat, diagnoseWrong = [], unit } = options

  const expectedValue =
    typeof expected === 'number'
      ? expected
      : parseSmartNumber(String(expected), expectFormat, unit)

  if (!raw || !raw.trim()) {
    return {
      ok: false,
      parsedValue: null,
      expectedValue,
      feedbackAr: 'Enter a numeric value first.',
    }
  }

  // Check exact alias match against accept list (handles hex/binary/fraction strings directly)
  const normGiven = normalizeTextToken(raw)
  const normAccepted = [String(expected), ...accept].map(normalizeTextToken)
  if (normAccepted.includes(normGiven)) {
    const parsed = parseSmartNumber(raw, expectFormat, unit) ?? expectedValue
    return {
      ok: true,
      parsedValue: parsed,
      expectedValue,
      feedbackAr: 'Correct!',
    }
  }

  const parsed = parseSmartNumber(raw, expectFormat, unit)
  if (parsed === null) {
    return {
      ok: false,
      parsedValue: null,
      expectedValue,
      feedbackAr:
        expectFormat === 'hex'
          ? 'Invalid format — enter a Hex value such as 0x08100004.'
          : expectFormat === 'binary'
            ? 'Invalid format — enter binary bits (0 and 1) such as 110000.'
            : 'Enter a valid numeric value (decimal like 66.56, fraction like 5/2, or scientific notation like 2.5e9).',
    }
  }

  if (expectedValue !== null && Math.abs(parsed - expectedValue) <= tolerance + 1e-9) {
    return {
      ok: true,
      parsedValue: parsed,
      expectedValue,
      feedbackAr: 'Correct!',
    }
  }

  // Check numeric equivalents of accept aliases
  for (const alias of accept) {
    const aliasNum = parseSmartNumber(alias, expectFormat)
    if (aliasNum !== null && Math.abs(parsed - aliasNum) <= tolerance + 1e-9) {
      return {
        ok: true,
        parsedValue: parsed,
        expectedValue,
        feedbackAr: 'Correct!',
      }
    }
  }

  // Check tailored wrong-answer diagnostics (preserve custom coaching message)
  for (const diag of diagnoseWrong) {
    const diagTol = diag.tolerance ?? Math.max(tolerance, Math.abs(diag.value) * 0.015, 0.01)
    if (Math.abs(parsed - diag.value) <= diagTol + 1e-9) {
      return {
        ok: false,
        parsedValue: parsed,
        expectedValue,
        feedbackAr: diag.message,
        diagnosed: true,
      }
    }
  }

  // Built-in smart diagnostics for percent vs decimal/factor traps
  if (expectFormat === 'percent' && expectedValue !== null && expectedValue > 1) {
    const asRatio = expectedValue / 100
    const asFactor = 1 + asRatio
    if (Math.abs(parsed - asFactor) <= Math.max(0.02, tolerance / 100 + 0.01)) {
      return {
        ok: false,
        parsedValue: parsed,
        expectedValue,
        diagnosed: true,
        feedbackAr: `You entered the multiplier (${parsed}×), but the question asks for the percentage = ${expectedValue}%.`,
      }
    }
    if (Math.abs(parsed - asRatio) <= Math.max(0.01, tolerance / 100 + 0.005)) {
      return {
        ok: false,
        parsedValue: parsed,
        expectedValue,
        diagnosed: true,
        feedbackAr: `You entered the decimal ratio (${parsed}) without multiplying by 100 — the percentage is ${expectedValue}%.`,
      }
    }
  }

  return {
    ok: false,
    parsedValue: parsed,
    expectedValue,
    feedbackAr: 'Not quite — review the formula, units, and rounding in the step-by-step solution.',
  }
}

/* ==========================================================================
   Machine Code Field-by-Field Grader
   ========================================================================== */

export interface MachineCodeFieldResult {
  name: MachineCodeFieldSpec['name']
  bits: number
  given: string
  ok: boolean
  expectedDecimal: number
  expectedUnsigned: number
  expectedBinary: string
  expectedHex: string
}

export interface MachineCodeGradeResult {
  ok: boolean
  earnedRatio: number
  correctCount: number
  totalCount: number
  fields: MachineCodeFieldResult[]
  hexChecked: boolean
  hexOk?: boolean
  expectedHex: string
  feedbackAr: string
}

function gradeSingleMachineField(givenRaw: string, field: MachineCodeFieldSpec): boolean {
  const cleaned = normalizeDigits(givenRaw ?? '')
    .trim()
    .replace(/[\s_]+/g, '')
  if (!cleaned) return false

  const mask = field.bits === 32 ? 0xffffffff : (1 << field.bits) - 1
  const expectedUnsigned = (field.expectedDecimal >>> 0) & mask
  const expectedSigned = field.expectedDecimal

  // 1. Explicit hex (0x...) — reject out-of-range values rather than masking extra high bits
  if (/^[+-]?0x[0-9a-f]+$/i.test(cleaned)) {
    const neg = cleaned.startsWith('-')
    const val = Number.parseInt(cleaned.replace(/^[+-]?0x/i, ''), 16)
    const signedVal = neg ? -val : val
    const minSigned = -(2 ** (field.bits - 1))
    const maxUnsigned = field.bits === 32 ? 0xffffffff : 2 ** field.bits - 1
    if (signedVal < minSigned || signedVal > maxUnsigned) return false
    return ((signedVal >>> 0) & mask) === expectedUnsigned
  }

  // 2. Explicit binary (0b...)
  if (/^0b[01]+$/i.test(cleaned)) {
    const val = Number.parseInt(cleaned.slice(2), 2) >>> 0
    return val === expectedUnsigned
  }

  // 3. Full-width or leading-zero binary (e.g., 110000 for 6 bits, 1111111111111100 for 16 bits, 01000 for 5 bits)
  if (/^[01]+$/.test(cleaned) && (cleaned.length === field.bits || (cleaned.length > 1 && cleaned.startsWith('0')))) {
    const binVal = Number.parseInt(cleaned, 2) >>> 0
    if (binVal === expectedUnsigned) return true
  }

  // 4. Signed or unsigned decimal (e.g. 48, -4, 65532)
  if (/^[+-]?\d+$/.test(cleaned)) {
    const decVal = Number.parseInt(cleaned, 10)
    if (decVal === expectedSigned || decVal === expectedUnsigned) return true
  }

  return false
}

export function gradeMachineCodeFields(
  userFields: Record<string, string>,
  spec: MachineCodeExpectation,
  userHex?: string,
): MachineCodeGradeResult {
  const fields: MachineCodeFieldResult[] = spec.fields.map((field) => {
    const mask = field.bits === 32 ? 0xffffffff : (1 << field.bits) - 1
    const expectedUnsigned = (field.expectedDecimal >>> 0) & mask
    const expectedBinary = toBin(expectedUnsigned, field.bits)
    const expectedHex =
      '0x' + expectedUnsigned.toString(16).toUpperCase().padStart(Math.ceil(field.bits / 4), '0')
    const given = userFields[field.name] ?? ''
    const ok = gradeSingleMachineField(given, field)
    return {
      name: field.name,
      bits: field.bits,
      given,
      ok,
      expectedDecimal: field.expectedDecimal,
      expectedUnsigned,
      expectedBinary,
      expectedHex,
    }
  })

  const correctCount = fields.filter((f) => f.ok).length
  const totalCount = fields.length

  const cleanedUserHex = normalizeDigits(userHex ?? '')
    .trim()
    .replace(/[\s_]+/g, '')
    .replace(/^0x/i, '')
    .toUpperCase()
  const cleanedExpectedHex = spec.expectedHex
    .trim()
    .replace(/[\s_]+/g, '')
    .replace(/^0x/i, '')
    .toUpperCase()
    .padStart(8, '0')

  const hexChecked = cleanedUserHex.length > 0
  const hexOk = hexChecked
    ? cleanedUserHex.padStart(8, '0') === cleanedExpectedHex
    : undefined

  const totalParts = totalCount + (hexChecked ? 1 : 0)
  const correctParts = correctCount + (hexChecked && hexOk ? 1 : 0)
  const earnedRatio = totalParts > 0 ? correctParts / totalParts : 0

  const ok = correctCount === totalCount && (hexOk !== false)

  let feedbackAr: string
  if (ok) {
    feedbackAr = `Correct! All ${correctCount}/${totalCount} fields match (${spec.expectedHex}).`
  } else if (correctCount === totalCount && hexOk === false) {
    feedbackAr = `Field-by-field breakdown: all ${correctCount}/${totalCount} fields are correct, but check the 32-bit Hex conversion (expected ${spec.expectedHex}).`
  } else if (correctCount > 0) {
    const wrongNames = fields
      .filter((f) => !f.ok)
      .map((f) => f.name)
      .join(', ')
    feedbackAr = `Field-by-field breakdown: ${correctCount} of ${totalCount} fields correct. Check: ${wrongNames} (verify rs/rt/rd order and signed offsets).`
  } else {
    feedbackAr = `Field-by-field breakdown: review the ${spec.format}-Format field widths, register numbers, and opcode.`
  }

  return {
    ok,
    earnedRatio,
    correctCount,
    totalCount,
    fields,
    hexChecked,
    hexOk,
    expectedHex: spec.expectedHex,
    feedbackAr,
  }
}

/* ==========================================================================
   Rubric Self-Grading Helper
   ========================================================================== */

export interface RubricGradeResult {
  earnedMarks: number
  totalMarks: number
  ratio: number
  isPass: boolean
  checkedCount: number
  totalPoints: number
  feedbackAr: string
}

export function gradeRubric(
  checkedIds: string[],
  rubric: RubricPoint[],
): RubricGradeResult {
  const checkedSet = new Set(checkedIds)
  let earnedMarks = 0
  let totalMarks = 0
  let checkedCount = 0

  for (const point of rubric) {
    totalMarks += point.marks
    if (checkedSet.has(point.id)) {
      earnedMarks += point.marks
      checkedCount += 1
    }
  }

  const ratio = totalMarks > 0 ? earnedMarks / totalMarks : 0
  const isPass = ratio >= 0.7

  const feedbackAr = isPass
    ? `Great self-assessment: earned ${earnedMarks} / ${totalMarks} marks (${Math.round(ratio * 100)}%).`
    : `Earned ${earnedMarks} / ${totalMarks} marks (${Math.round(ratio * 100)}%) — review the missing points in the model answer.`

  return {
    earnedMarks,
    totalMarks,
    ratio,
    isPass,
    checkedCount,
    totalPoints: rubric.length,
    feedbackAr,
  }
}

/* ==========================================================================
   Unified Question Dispatcher (All 6 QuestionTypes)
   ========================================================================== */

export type GradePayload =
  | string
  | number
  | boolean
  | {
      text?: string
      selectedIndex?: number
      fields?: Record<string, string>
      hex?: string
      code?: string
      checkedIds?: string[]
    }

export interface UnifiedGradeResult {
  ok: boolean
  scoreRatio: number
  earnedMarks: number
  totalMarks: number
  feedbackAr: string
  givenDisplay: string
  correctDisplay: string
  numericDetail?: NumericGradeResult
  machineCodeDetail?: MachineCodeGradeResult
  mipsDetail?: MipsGradeResult
  rubricDetail?: RubricGradeResult
}

function parseBoolToken(value: unknown): boolean | null {
  if (typeof value === 'boolean') return value
  const s = String(value ?? '').trim().toLowerCase()
  if (['true', 't', '1', 'yes', 'صح', 'صحيح'].includes(s)) return true
  if (['false', 'f', '0', 'no', 'خطأ', 'خطا', 'غلط'].includes(s)) return false
  return null
}

function getExpectedMcqDisplay(q: Question): { index: number; text: string } {
  if (typeof q.answer === 'number' && q.options && q.options[q.answer] !== undefined) {
    return { index: q.answer, text: q.options[q.answer] }
  }
  const ansStr = String(q.answer).trim()
  if (q.options) {
    const idx = q.options.findIndex((o) => o.trim() === ansStr)
    if (idx >= 0) return { index: idx, text: q.options[idx] }
  }
  return { index: -1, text: ansStr }
}

export function gradeQuestion(question: Question, payload: GradePayload): UnifiedGradeResult {
  const totalMarks = question.marks ?? 1

  // 1. MCQ
  if (question.type === 'mcq') {
    const expected = getExpectedMcqDisplay(question)
    let ok = false
    let givenDisplay = ''

    if (typeof payload === 'number') {
      givenDisplay = question.options?.[payload] ?? String(payload)
      ok = expected.index >= 0 ? payload === expected.index : givenDisplay.trim() === expected.text.trim()
    } else if (typeof payload === 'object' && payload !== null) {
      if (typeof payload.selectedIndex === 'number') {
        givenDisplay = question.options?.[payload.selectedIndex] ?? String(payload.selectedIndex)
        ok =
          expected.index >= 0
            ? payload.selectedIndex === expected.index
            : givenDisplay.trim() === expected.text.trim()
      } else {
        givenDisplay = payload.text ?? ''
        ok = givenDisplay.trim() === expected.text.trim()
      }
    } else {
      givenDisplay = String(payload ?? '')
      ok = givenDisplay.trim() === expected.text.trim()
    }

    return {
      ok,
      scoreRatio: ok ? 1 : 0,
      earnedMarks: ok ? totalMarks : 0,
      totalMarks,
      feedbackAr: ok ? 'Correct!' : `Not quite — correct answer: ${expected.text}`,
      givenDisplay: givenDisplay || '(No answer)',
      correctDisplay: expected.text,
    }
  }

  // 2. True / False
  if (question.type === 'truefalse') {
    const expectedBool = parseBoolToken(question.answer)
    const rawGiven =
      typeof payload === 'object' && payload !== null ? payload.text : payload
    const givenBool = parseBoolToken(rawGiven)
    const ok = expectedBool !== null && givenBool !== null && expectedBool === givenBool
    const correctDisplay = expectedBool ? 'True' : 'False'
    const givenDisplay =
      givenBool === null ? '(No answer)' : givenBool ? 'True' : 'False'

    return {
      ok,
      scoreRatio: ok ? 1 : 0,
      earnedMarks: ok ? totalMarks : 0,
      totalMarks,
      feedbackAr: ok ? 'Correct!' : `Not quite — correct answer: ${correctDisplay}`,
      givenDisplay,
      correctDisplay,
    }
  }

  // 3. Numeric
  if (question.type === 'numeric') {
    const rawText =
      typeof payload === 'object' && payload !== null
        ? (payload.text ?? '')
        : String(payload ?? '')
    const expectedVal =
      typeof question.answer === 'boolean' ? String(question.answer) : question.answer
    const detail = gradeNumeric(rawText, expectedVal, {
      tolerance: question.tolerance,
      accept: question.accept,
      expectFormat: question.expectFormat,
      diagnoseWrong: question.diagnoseWrong,
      unit: question.unit,
    })
    const correctDisplay = `${question.answer}${question.unit ? ' ' + question.unit : ''}`
    return {
      ok: detail.ok,
      scoreRatio: detail.ok ? 1 : 0,
      earnedMarks: detail.ok ? totalMarks : 0,
      totalMarks,
      feedbackAr: detail.feedbackAr,
      givenDisplay: rawText.trim() || '(No answer)',
      correctDisplay,
      numericDetail: detail,
    }
  }

  // 4. Machine Code (field-by-field + optional hex)
  if (question.type === 'machinecode') {
    if (question.machineCode) {
      const fieldsObj =
        typeof payload === 'object' && payload !== null && payload.fields
          ? payload.fields
          : {}
      const userHex =
        typeof payload === 'object' && payload !== null ? payload.hex : typeof payload === 'string' ? payload : undefined
      const detail = gradeMachineCodeFields(fieldsObj, question.machineCode, userHex)
      const givenSummary =
        Object.entries(fieldsObj)
          .filter(([, v]) => v.trim().length > 0)
          .map(([k, v]) => `${k}=${v}`)
          .join(', ') || (userHex ?? '(No answer)')
      return {
        ok: detail.ok,
        scoreRatio: detail.earnedRatio,
        earnedMarks: Number((detail.earnedRatio * totalMarks).toFixed(2)),
        totalMarks,
        feedbackAr: detail.feedbackAr,
        givenDisplay: givenSummary,
        correctDisplay: question.machineCode.expectedHex,
        machineCodeDetail: detail,
      }
    }
    const rawHex =
      typeof payload === 'object' && payload !== null ? (payload.hex ?? payload.text ?? '') : String(payload ?? '')
    const ok = normalizeTextToken(rawHex) === normalizeTextToken(String(question.answer))
    return {
      ok,
      scoreRatio: ok ? 1 : 0,
      earnedMarks: ok ? totalMarks : 0,
      totalMarks,
      feedbackAr: ok ? 'Correct!' : `Expected: ${question.answer}`,
      givenDisplay: rawHex || '(No answer)',
      correctDisplay: String(question.answer),
    }
  }

  // 5. Semantic MIPS Auto-Grader
  if (question.type === 'mips') {
    const code =
      typeof payload === 'object' && payload !== null
        ? (payload.code ?? payload.text ?? '')
        : String(payload ?? '')
    if (question.mipsSpec) {
      const detail = gradeMipsAssembly(code, question.mipsSpec)
      return {
        ok: detail.passed,
        scoreRatio: detail.scoreRatio,
        earnedMarks: Number((detail.scoreRatio * totalMarks).toFixed(2)),
        totalMarks,
        feedbackAr: detail.summaryAr,
        givenDisplay: code.trim() ? code.trim().split('\n')[0] + ' ...' : '(No code)',
        correctDisplay: question.modelAnswer ?? String(question.answer),
        mipsDetail: detail,
      }
    }
    const ok = code.trim().length > 0
    return {
      ok,
      scoreRatio: ok ? 1 : 0,
      earnedMarks: ok ? totalMarks : 0,
      totalMarks,
      feedbackAr: ok
        ? 'Code submitted — compare your solution with the model answer.'
        : 'Enter MIPS assembly code first.',
      givenDisplay: code.trim() || '(No code)',
      correctDisplay: question.modelAnswer ?? String(question.answer),
    }
  }

  // 6. Rubric Self-Grading
  const checkedIds =
    typeof payload === 'object' && payload !== null && Array.isArray(payload.checkedIds)
      ? payload.checkedIds
      : []
  const rubricList = question.rubric ?? []
  if (rubricList.length > 0) {
    const detail = gradeRubric(checkedIds, rubricList)
    const rubricTotal = detail.totalMarks > 0 ? detail.totalMarks : totalMarks
    const earned =
      detail.totalMarks > 0
        ? Number(((detail.earnedMarks / detail.totalMarks) * totalMarks).toFixed(2))
        : 0
    return {
      ok: detail.isPass,
      scoreRatio: detail.ratio,
      earnedMarks: earned,
      totalMarks: question.marks ?? rubricTotal,
      feedbackAr: detail.feedbackAr,
      givenDisplay: `Rubric: ${detail.earnedMarks}/${detail.totalMarks}`,
      correctDisplay: question.modelAnswer ?? String(question.answer),
      rubricDetail: detail,
    }
  }

  const text =
    typeof payload === 'object' && payload !== null ? (payload.text ?? '') : String(payload ?? '')
  const ok = text.trim().length > 0
  return {
    ok,
    scoreRatio: ok ? 1 : 0,
    earnedMarks: ok ? totalMarks : 0,
    totalMarks,
    feedbackAr: ok ? 'Compare your answer with the model answer below.' : 'Enter your answer first.',
    givenDisplay: text.trim() || '(No answer)',
    correctDisplay: question.modelAnswer ?? String(question.answer),
  }
}

/* ==========================================================================
   Adapters: Convert PastExamQuestion / TextbookExercise -> Question
   ========================================================================== */

export function examQuestionToQuestion(q: PastExamQuestion): Question {
  return {
    id: q.id,
    topic: q.topic,
    difficulty: 'exam',
    type: q.questionType,
    prompt: q.prompt,
    code: q.code,
    language: q.language,
    marks: q.marks,
    options: q.options,
    answer: q.answer ?? q.modelAnswer,
    accept: q.accept,
    tolerance: q.tolerance,
    unit: q.unit,
    expectFormat: q.expectFormat,
    diagnoseWrong: q.diagnoseWrong,
    machineCode: q.machineCode,
    mipsSpec: q.mipsSpec,
    rubric: q.rubric,
    modelAnswer: q.modelAnswer,
    explanation: q.answerAr,
    steps: q.steps,
    pitfall: q.pitfalls,
    source: `${q.examTag} · ${q.label}`,
    groupId: q.groupId,
    parentContext: q.parentContext,
    dependsOnId: q.dependsOnId,
  }
}

export function exerciseToQuestion(ex: TextbookExercise): Question {
  return {
    id: ex.id,
    topic: ex.topic,
    difficulty: ex.difficulty,
    type: ex.questionType,
    prompt: ex.prompt,
    code: ex.code,
    language: ex.language,
    options: ex.options,
    answer: ex.answer ?? ex.modelAnswer,
    accept: ex.accept,
    tolerance: ex.tolerance,
    unit: ex.unit,
    expectFormat: ex.expectFormat,
    diagnoseWrong: ex.diagnoseWrong,
    machineCode: ex.machineCode,
    mipsSpec: ex.mipsSpec,
    rubric: ex.rubric,
    modelAnswer: ex.modelAnswer,
    explanation: ex.whyImportant,
    steps: ex.steps,
    pitfall: ex.trap,
    source: `Textbook ${ex.ref} (${ex.section})`,
  }
}
