import type { SimInstruction } from '../types'

/* ==========================================================================
   CS331 MIPS-32 Core Engine
   - Full 2-Pass Assembler (Pseudo-Instruction Expansion BEFORE Label Resolution)
   - Trailing Labels Support (Clean Halt at End of Program)
   - True Atomic ll / sc Reservation Semantics + Contention Injection
   - Exact R / I / J Instruction Encoder, Full-Program Encoder & 32-bit Decoder
   ========================================================================== */

export const REG_NAMES: readonly string[] = [
  '$zero',
  '$at',
  '$v0',
  '$v1',
  '$a0',
  '$a1',
  '$a2',
  '$a3',
  '$t0',
  '$t1',
  '$t2',
  '$t3',
  '$t4',
  '$t5',
  '$t6',
  '$t7',
  '$s0',
  '$s1',
  '$s2',
  '$s3',
  '$s4',
  '$s5',
  '$s6',
  '$s7',
  '$t8',
  '$t9',
  '$k0',
  '$k1',
  '$gp',
  '$sp',
  '$fp',
  '$ra',
] as const

export const REGISTERS: Record<string, number> = Object.fromEntries(
  REG_NAMES.map((name, index) => [name, index]),
)

export const REGISTER_NAMES: Record<number, string> = Object.fromEntries(
  REG_NAMES.map((name, index) => [index, name]),
)

export const REG_ROLES: Record<string, string> = {
  $zero: 'Constant 0',
  $at: 'Assembler Temporary',
  $v0: 'Return Value 0',
  $v1: 'Return Value 1',
  $a0: 'Argument 0',
  $a1: 'Argument 1',
  $a2: 'Argument 2',
  $a3: 'Argument 3',
  $t0: 'Temporary 0',
  $t1: 'Temporary 1',
  $t2: 'Temporary 2',
  $t3: 'Temporary 3',
  $t4: 'Temporary 4',
  $t5: 'Temporary 5',
  $t6: 'Temporary 6',
  $t7: 'Temporary 7',
  $s0: 'Saved 0',
  $s1: 'Saved 1',
  $s2: 'Saved 2',
  $s3: 'Saved 3',
  $s4: 'Saved 4',
  $s5: 'Saved 5',
  $s6: 'Saved 6',
  $s7: 'Saved 7',
  $t8: 'Temporary 8',
  $t9: 'Temporary 9',
  $k0: 'Kernel 0',
  $k1: 'Kernel 1',
  $gp: 'Global Pointer',
  $sp: 'Stack Pointer',
  $fp: 'Frame Pointer',
  $ra: 'Return Address',
}

export const REG_USAGE: Record<string, string> = {
  $zero: 'القيمة الثابتة 0 دائماً — أي محاولة كتابة فيه تُهمل بواسطة الهاردوير.',
  $at: 'محجوز للـ Assembler لتفكيك الـ Pseudo-Instructions مثل blt و li الكبيرة.',
  $v0: 'قيمة الإرجاع الأولى من الدالة (أو رقم الـ syscall).',
  $v1: 'قيمة الإرجاع الثانية من الدالة.',
  $a0: 'المعامل الأول (Argument 0) الممرر للدالة.',
  $a1: 'المعامل الثاني (Argument 1) الممرر للدالة.',
  $a2: 'المعامل الثالث (Argument 2) الممرر للدالة.',
  $a3: 'المعامل الرابع (Argument 3) الممرر للدالة.',
  $t0: 'متغير مؤقت (Caller-saved) — لا يُضمن بقاؤه بعد استدعاء دالة.',
  $t1: 'متغير مؤقت (Caller-saved) — مناسب لعناوين المصفوفات والحسابات الوسيطة.',
  $t2: 'متغير مؤقت (Caller-saved) — للحسابات الوسيطة والنتائج المؤقتة.',
  $t3: 'متغير مؤقت (Caller-saved) — للحسابات الوسيطة.',
  $t4: 'متغير مؤقت (Caller-saved) — للحسابات الوسيطة.',
  $t5: 'متغير مؤقت (Caller-saved) — للحسابات الوسيطة.',
  $t6: 'متغير مؤقت (Caller-saved) — للحسابات الوسيطة.',
  $t7: 'متغير مؤقت (Caller-saved) — للحسابات الوسيطة.',
  $s0: 'متغير محفوظ (Callee-saved) — يجب حفظه في الـ Stack قبل تعديله داخل دالة.',
  $s1: 'متغير محفوظ (Callee-saved) — يُستخدم عادة للمتغيرات الأساسية في C.',
  $s2: 'متغير محفوظ (Callee-saved) — يُستخدم للمتغيرات المستمرة عبر الـ Loops.',
  $s3: 'متغير محفوظ (Callee-saved) — يُستخدم غالباً كـ Base Address لمصفوفة.',
  $s4: 'متغير محفوظ (Callee-saved).',
  $s5: 'متغير محفوظ (Callee-saved).',
  $s6: 'متغير محفوظ (Callee-saved).',
  $s7: 'متغير محفوظ (Callee-saved).',
  $t8: 'متغير مؤقت إضافي (Caller-saved).',
  $t9: 'متغير مؤقت إضافي (Caller-saved).',
  $k0: 'محجوز لنظام التشغيل (OS Kernel / Exception Handler).',
  $k1: 'محجوز لنظام التشغيل (OS Kernel / Exception Handler).',
  $gp: 'مؤشر البيانات العامة (Global Pointer) للوصول السريع للمتغيرات Static.',
  $sp: 'مؤشر المكدس (Stack Pointer) — ينمو للأسفل (نطرح منه عند الحجز).',
  $fp: 'مؤشر إطار الدالة (Frame Pointer).',
  $ra: 'عنوان العودة (Return Address) — يُكتب تلقائياً عند تنفيذ jal.',
}

export function parseReg(token: string): number | null {
  const cleaned = token.trim().toLowerCase()
  if (!cleaned.startsWith('$')) return null
  if (cleaned === '$s8') return 30
  if (cleaned in REGISTERS) return REGISTERS[cleaned]
  const body = cleaned.startsWith('$r') ? cleaned.slice(2) : cleaned.slice(1)
  if (!/^\d+$/.test(body)) return null
  const num = Number.parseInt(body, 10)
  return num >= 0 && num <= 31 ? num : null
}

export function toBin(value: number, bits = 32): string {
  const width = Math.max(1, Math.min(32, Math.floor(bits)))
  if (width === 32) {
    return (value >>> 0).toString(2).padStart(32, '0')
  }
  const mask = (1 << width) - 1
  return ((value >>> 0) & mask).toString(2).padStart(width, '0')
}

export function toHex32(value: number): string {
  return '0x' + (value >>> 0).toString(16).toUpperCase().padStart(8, '0')
}

export function signExtend16(value: number): number {
  return ((value & 0xffff) << 16) >> 16
}

export function groupBits(binary: string): string {
  return binary.replace(/(.{4})(?=.)/g, '$1 ')
}

export function formatRegValue(value: number): string {
  const signed = value | 0
  return `${signed} (${toHex32(signed)})`
}

function parseIntegerLiteral(raw: string): number | null {
  const s = raw.trim().replace(/_/g, '')
  if (!s) return null
  if (/^[+-]?0x[0-9a-f]+$/i.test(s)) {
    const neg = s.startsWith('-')
    const digits = s.replace(/^[+-]?0x/i, '')
    const val = Number.parseInt(digits, 16)
    return Number.isFinite(val) ? (neg ? -val : val) : null
  }
  if (/^[+-]?0b[01]+$/i.test(s)) {
    const neg = s.startsWith('-')
    const digits = s.replace(/^[+-]?0b/i, '')
    const val = Number.parseInt(digits, 2)
    return Number.isFinite(val) ? (neg ? -val : val) : null
  }
  if (/^[+-]?\d+$/.test(s)) {
    const val = Number.parseInt(s, 10)
    return Number.isFinite(val) ? val : null
  }
  return null
}

function parseMemOperand(token: string): { offset: number; base: string; baseNum: number } | null {
  const m = token.trim().match(/^([+-]?(?:0x[0-9a-fA-F_]+|0b[01_]+|\d+))?\s*\(\s*([^)]+?)\s*\)$/)
  if (!m) return null
  const offset = m[1] ? parseIntegerLiteral(m[1]) : 0
  const base = m[2].trim()
  const baseNum = parseReg(base)
  if (offset === null || baseNum === null) return null
  return { offset, base, baseNum }
}

function splitOperands(rest: string): string[] {
  if (!rest.trim()) return []
  return rest
    .split(',')
    .map((p) => p.trim())
    .filter((p) => p.length > 0)
}

function stripLeadingLabels(line: string): { labels: string[]; rest: string } {
  const found: string[] = []
  let current = line.trim()
  while (true) {
    const m = current.match(/^([A-Za-z_][A-Za-z0-9_]*):\s*(.*)$/)
    if (!m) break
    found.push(m[1])
    current = m[2].trim()
  }
  return { labels: found, rest: current }
}

/* ==========================================================================
   Instruction Specification Table (R / I / J)
   ========================================================================== */

interface InstructionSpec {
  format: 'R' | 'I' | 'J'
  op: number
  funct?: number
  kind:
    | 'r3'
    | 'shift'
    | 'jr'
    | 'syscall'
    | 'imm-signed'
    | 'imm-unsigned'
    | 'lui'
    | 'load'
    | 'store'
    | 'branch'
    | 'jump'
}

const SPECS: Record<string, InstructionSpec> = {
  // R-format arithmetic & logical
  add: { format: 'R', op: 0, funct: 32, kind: 'r3' },
  addu: { format: 'R', op: 0, funct: 33, kind: 'r3' },
  sub: { format: 'R', op: 0, funct: 34, kind: 'r3' },
  subu: { format: 'R', op: 0, funct: 35, kind: 'r3' },
  and: { format: 'R', op: 0, funct: 36, kind: 'r3' },
  or: { format: 'R', op: 0, funct: 37, kind: 'r3' },
  xor: { format: 'R', op: 0, funct: 38, kind: 'r3' },
  nor: { format: 'R', op: 0, funct: 39, kind: 'r3' },
  slt: { format: 'R', op: 0, funct: 42, kind: 'r3' },
  sltu: { format: 'R', op: 0, funct: 43, kind: 'r3' },
  // R-format shifts & control
  sll: { format: 'R', op: 0, funct: 0, kind: 'shift' },
  srl: { format: 'R', op: 0, funct: 2, kind: 'shift' },
  sra: { format: 'R', op: 0, funct: 3, kind: 'shift' },
  jr: { format: 'R', op: 0, funct: 8, kind: 'jr' },
  syscall: { format: 'R', op: 0, funct: 12, kind: 'syscall' },
  // MIPS32 SPECIAL2 mul (op=28, funct=2)
  mul: { format: 'R', op: 28, funct: 2, kind: 'r3' },
  // I-format immediate arithmetic & logical
  addi: { format: 'I', op: 8, kind: 'imm-signed' },
  addiu: { format: 'I', op: 9, kind: 'imm-signed' },
  slti: { format: 'I', op: 10, kind: 'imm-signed' },
  sltiu: { format: 'I', op: 11, kind: 'imm-signed' },
  andi: { format: 'I', op: 12, kind: 'imm-unsigned' },
  ori: { format: 'I', op: 13, kind: 'imm-unsigned' },
  xori: { format: 'I', op: 14, kind: 'imm-unsigned' },
  lui: { format: 'I', op: 15, kind: 'lui' },
  // I-format memory loads & atomic ll
  lb: { format: 'I', op: 32, kind: 'load' },
  lh: { format: 'I', op: 33, kind: 'load' },
  lw: { format: 'I', op: 35, kind: 'load' },
  lbu: { format: 'I', op: 36, kind: 'load' },
  lhu: { format: 'I', op: 37, kind: 'load' },
  ll: { format: 'I', op: 48, kind: 'load' },
  // I-format memory stores & atomic sc
  sb: { format: 'I', op: 40, kind: 'store' },
  sh: { format: 'I', op: 41, kind: 'store' },
  sw: { format: 'I', op: 43, kind: 'store' },
  sc: { format: 'I', op: 56, kind: 'store' },
  // I-format branches
  beq: { format: 'I', op: 4, kind: 'branch' },
  bne: { format: 'I', op: 5, kind: 'branch' },
  // J-format jumps
  j: { format: 'J', op: 2, kind: 'jump' },
  jal: { format: 'J', op: 3, kind: 'jump' },
}

const FUNCT_TO_MNEMONIC: Record<number, string> = {
  0: 'sll',
  2: 'srl',
  3: 'sra',
  8: 'jr',
  12: 'syscall',
  32: 'add',
  33: 'addu',
  34: 'sub',
  35: 'subu',
  36: 'and',
  37: 'or',
  38: 'xor',
  39: 'nor',
  42: 'slt',
  43: 'sltu',
}

const OP_TO_MNEMONIC: Record<number, string> = {
  2: 'j',
  3: 'jal',
  4: 'beq',
  5: 'bne',
  8: 'addi',
  9: 'addiu',
  10: 'slti',
  11: 'sltiu',
  12: 'andi',
  13: 'ori',
  14: 'xori',
  15: 'lui',
  32: 'lb',
  33: 'lh',
  35: 'lw',
  36: 'lbu',
  37: 'lhu',
  40: 'sb',
  41: 'sh',
  43: 'sw',
  48: 'll',
  56: 'sc',
}

/* ==========================================================================
   2-Pass Assembler (Pseudo Expansion BEFORE Label Resolution + Trailing Labels)
   ========================================================================== */

export interface AssembledInstruction extends SimInstruction {
  index: number
  hexAddress: string
  originalLine: number
  isPseudoExpansion?: boolean
  deferredLabel?: { label: string; part: 'upper' | 'lower' }
}

export interface AssembledProgram {
  ok: boolean
  errors: string[]
  instructions: AssembledInstruction[]
  labels: Record<string, number>
  baseAddress: number
  endAddress: number
}

interface ExpandedOp {
  op: string
  args: string[]
  text: string
  target?: string
  isPseudoExpansion?: boolean
  deferredLabel?: { label: string; part: 'upper' | 'lower' }
}

function expandLine(
  lineText: string,
  lineNumber: number,
): { ops: ExpandedOp[]; error?: string } {
  const spaceIdx = lineText.search(/\s/)
  const op = (spaceIdx === -1 ? lineText : lineText.slice(0, spaceIdx)).toLowerCase()
  const rest = spaceIdx === -1 ? '' : lineText.slice(spaceIdx).trim()
  const parts = splitOperands(rest)

  // Pseudo-instructions expanded in Pass 1 BEFORE address/label assignment
  if (op === 'nop') {
    return {
      ops: [
        {
          op: 'sll',
          args: ['$zero', '$zero', '0'],
          text: 'sll $zero, $zero, 0',
          isPseudoExpansion: true,
        },
      ],
    }
  }

  if (op === 'move') {
    if (parts.length !== 2) {
      return { ops: [], error: `سطر ${lineNumber}: التعليمة move تحتاج معاملين: move $rd, $rs` }
    }
    if (parseReg(parts[0]) === null || parseReg(parts[1]) === null) {
      return { ops: [], error: `سطر ${lineNumber}: اسم Register غير صالح في move` }
    }
    return {
      ops: [
        {
          op: 'add',
          args: [parts[0], parts[1], '$zero'],
          text: `add ${parts[0]}, ${parts[1]}, $zero`,
          isPseudoExpansion: true,
        },
      ],
    }
  }

  if (op === 'li' || op === 'la') {
    if (parts.length !== 2) {
      return { ops: [], error: `سطر ${lineNumber}: التعليمة ${op} تحتاج معاملين: ${op} $rd, imm` }
    }
    if (parseReg(parts[0]) === null) {
      return { ops: [], error: `سطر ${lineNumber}: اسم Register غير صالح: ${parts[0]}` }
    }
    const val = parseIntegerLiteral(parts[1])
    if (val === null) {
      if (op === 'la' && /^[A-Za-z_][A-Za-z0-9_]*$/.test(parts[1])) {
        // Reserve 2 instructions for label address load; resolved in Pass 2
        return {
          ops: [
            {
              op: 'lui',
              args: [parts[0], '0'],
              text: `lui ${parts[0]}, 0`,
              isPseudoExpansion: true,
              deferredLabel: { label: parts[1], part: 'upper' },
            },
            {
              op: 'ori',
              args: [parts[0], parts[0], '0'],
              text: `ori ${parts[0]}, ${parts[0]}, 0`,
              isPseudoExpansion: true,
              deferredLabel: { label: parts[1], part: 'lower' },
            },
          ],
        }
      }
      return { ops: [], error: `سطر ${lineNumber}: قيمة غير صالحة في ${op}: ${parts[1]}` }
    }
    if (val >= -32768 && val <= 32767) {
      return {
        ops: [
          {
            op: 'addi',
            args: [parts[0], '$zero', String(val)],
            text: `addi ${parts[0]}, $zero, ${val}`,
            isPseudoExpansion: true,
          },
        ],
      }
    }
    const upper = (val >>> 16) & 0xffff
    const lower = val & 0xffff
    return {
      ops: [
        {
          op: 'lui',
          args: [parts[0], String(upper)],
          text: `lui ${parts[0]}, ${upper}`,
          isPseudoExpansion: true,
        },
        {
          op: 'ori',
          args: [parts[0], parts[0], String(lower)],
          text: `ori ${parts[0]}, ${parts[0]}, ${lower}`,
          isPseudoExpansion: true,
        },
      ],
    }
  }

  if (op === 'blt' || op === 'ble' || op === 'bgt' || op === 'bge') {
    if (parts.length !== 3) {
      return { ops: [], error: `سطر ${lineNumber}: التعليمة ${op} تحتاج 3 معاملات: ${op} $rs, $rt, label` }
    }
    if (parseReg(parts[0]) === null || parseReg(parts[1]) === null) {
      return { ops: [], error: `سطر ${lineNumber}: اسم Register غير صالح في ${op}` }
    }
    const [rs, rt, label] = parts
    if (op === 'blt') {
      return {
        ops: [
          { op: 'slt', args: ['$at', rs, rt], text: `slt $at, ${rs}, ${rt}`, isPseudoExpansion: true },
          { op: 'bne', args: ['$at', '$zero', label], text: `bne $at, $zero, ${label}`, target: label, isPseudoExpansion: true },
        ],
      }
    }
    if (op === 'bgt') {
      return {
        ops: [
          { op: 'slt', args: ['$at', rt, rs], text: `slt $at, ${rt}, ${rs}`, isPseudoExpansion: true },
          { op: 'bne', args: ['$at', '$zero', label], text: `bne $at, $zero, ${label}`, target: label, isPseudoExpansion: true },
        ],
      }
    }
    if (op === 'ble') {
      return {
        ops: [
          { op: 'slt', args: ['$at', rt, rs], text: `slt $at, ${rt}, ${rs}`, isPseudoExpansion: true },
          { op: 'beq', args: ['$at', '$zero', label], text: `beq $at, $zero, ${label}`, target: label, isPseudoExpansion: true },
        ],
      }
    }
    // bge: !(rs < rt)
    return {
      ops: [
        { op: 'slt', args: ['$at', rs, rt], text: `slt $at, ${rs}, ${rt}`, isPseudoExpansion: true },
        { op: 'beq', args: ['$at', '$zero', label], text: `beq $at, $zero, ${label}`, target: label, isPseudoExpansion: true },
      ],
    }
  }

  if (op === 'beqz' || op === 'bnez') {
    if (parts.length !== 2 || parseReg(parts[0]) === null) {
      return { ops: [], error: `سطر ${lineNumber}: صيغة ${op} غير صحيحة.` }
    }
    const realOp = op === 'beqz' ? 'beq' : 'bne'
    return {
      ops: [
        {
          op: realOp,
          args: [parts[0], '$zero', parts[1]],
          text: `${realOp} ${parts[0]}, $zero, ${parts[1]}`,
          target: parts[1],
          isPseudoExpansion: true,
        },
      ],
    }
  }

  if (op === 'b') {
    if (parts.length !== 1) {
      return { ops: [], error: `سطر ${lineNumber}: التعليمة b تحتاج label واحد.` }
    }
    return {
      ops: [
        {
          op: 'beq',
          args: ['$zero', '$zero', parts[0]],
          text: `beq $zero, $zero, ${parts[0]}`,
          target: parts[0],
          isPseudoExpansion: true,
        },
      ],
    }
  }

  if (op === 'subi') {
    if (parts.length !== 3 || parseReg(parts[0]) === null || parseReg(parts[1]) === null) {
      return { ops: [], error: `سطر ${lineNumber}: صيغة subi غير صحيحة.` }
    }
    const val = parseIntegerLiteral(parts[2])
    if (val === null) return { ops: [], error: `سطر ${lineNumber}: قيمة غير صالحة في subi.` }
    const negVal = -val
    if (negVal < -32768 || negVal > 32767) {
      return { ops: [], error: `سطر ${lineNumber}: قيمة subi (-${val} = ${negVal}) خارج نطاق 16-bit الموقّع [-32768, 32767].` }
    }
    return {
      ops: [
        {
          op: 'addi',
          args: [parts[0], parts[1], String(negVal)],
          text: `addi ${parts[0]}, ${parts[1]}, ${negVal}`,
          isPseudoExpansion: true,
        },
      ],
    }
  }

  if (op === 'not') {
    if (parts.length !== 2 || parseReg(parts[0]) === null || parseReg(parts[1]) === null) {
      return { ops: [], error: `سطر ${lineNumber}: صيغة not غير صحيحة.` }
    }
    return {
      ops: [
        {
          op: 'nor',
          args: [parts[0], parts[1], '$zero'],
          text: `nor ${parts[0]}, ${parts[1]}, $zero`,
          isPseudoExpansion: true,
        },
      ],
    }
  }

  const spec = SPECS[op]
  if (!spec) {
    return { ops: [], error: `سطر ${lineNumber}: تعليمة غير مدعومة "${op}".` }
  }

  // Validate native instruction operands
  if (spec.kind === 'syscall') {
    return { ops: [{ op: 'syscall', args: [], text: 'syscall' }] }
  }

  if (spec.kind === 'jr') {
    if (parts.length !== 1 || parseReg(parts[0]) === null) {
      return { ops: [], error: `سطر ${lineNumber}: التعليمة jr تحتاج Register صالح (مثل jr $ra).` }
    }
    return { ops: [{ op: 'jr', args: [parts[0]], text: `jr ${parts[0]}` }] }
  }

  if (spec.kind === 'r3') {
    if (parts.length !== 3) {
      return { ops: [], error: `سطر ${lineNumber}: التعليمة ${op} تحتاج 3 معاملات: ${op} $rd, $rs, $rt` }
    }
    if (parseReg(parts[0]) === null || parseReg(parts[1]) === null || parseReg(parts[2]) === null) {
      return { ops: [], error: `سطر ${lineNumber}: اسم Register غير صالح في ${op}.` }
    }
    return { ops: [{ op, args: parts, text: `${op} ${parts[0]}, ${parts[1]}, ${parts[2]}` }] }
  }

  if (spec.kind === 'shift') {
    if (parts.length !== 3) {
      return { ops: [], error: `سطر ${lineNumber}: التعليمة ${op} تحتاج 3 معاملات: ${op} $rd, $rt, shamt` }
    }
    const sh = parseIntegerLiteral(parts[2])
    if (parseReg(parts[0]) === null || parseReg(parts[1]) === null || sh === null || sh < 0 || sh > 31) {
      return { ops: [], error: `سطر ${lineNumber}: معاملات غير صالحة في ${op} (قيمة shamt بين 0 و 31).` }
    }
    return { ops: [{ op, args: [parts[0], parts[1], String(sh)], text: `${op} ${parts[0]}, ${parts[1]}, ${sh}` }] }
  }

  if (spec.kind === 'lui') {
    if (parts.length !== 2) {
      return { ops: [], error: `سطر ${lineNumber}: التعليمة lui تحتاج معاملين: lui $rt, imm` }
    }
    const immVal = parseIntegerLiteral(parts[1])
    if (parseReg(parts[0]) === null || immVal === null || immVal < 0 || immVal > 65535) {
      return { ops: [], error: `سطر ${lineNumber}: قيمة lui immediate يجب أن تكون بين 0 و 65535.` }
    }
    return { ops: [{ op, args: [parts[0], String(immVal)], text: `lui ${parts[0]}, ${immVal}` }] }
  }

  if (spec.kind === 'imm-signed' || spec.kind === 'imm-unsigned') {
    if (parts.length !== 3) {
      return { ops: [], error: `سطر ${lineNumber}: التعليمة ${op} تحتاج 3 معاملات: ${op} $rt, $rs, imm` }
    }
    const immVal = parseIntegerLiteral(parts[2])
    if (parseReg(parts[0]) === null || parseReg(parts[1]) === null || immVal === null) {
      return { ops: [], error: `سطر ${lineNumber}: معامل غير صالح في ${op}.` }
    }
    if (spec.kind === 'imm-unsigned' && (immVal < -32768 || immVal > 65535)) {
      return { ops: [], error: `سطر ${lineNumber}: قيمة immediate في ${op} خارج نطاق 16-bit.` }
    }
    if (spec.kind === 'imm-signed' && (immVal < -32768 || immVal > 65535)) {
      return { ops: [], error: `سطر ${lineNumber}: قيمة immediate في ${op} خارج نطاق 16-bit.` }
    }
    const normalizedImm = spec.kind === 'imm-unsigned' ? immVal & 0xffff : immVal
    return { ops: [{ op, args: [parts[0], parts[1], String(normalizedImm)], text: `${op} ${parts[0]}, ${parts[1]}, ${normalizedImm}` }] }
  }

  if (spec.kind === 'load' || spec.kind === 'store') {
    if (parts.length !== 2) {
      return { ops: [], error: `سطر ${lineNumber}: التعليمة ${op} تحتاج: ${op} $rt, offset($rs)` }
    }
    if (parseReg(parts[0]) === null) {
      return { ops: [], error: `سطر ${lineNumber}: اسم Register غير صالح: ${parts[0]}` }
    }
    const mem = parseMemOperand(parts[1])
    if (!mem) {
      return { ops: [], error: `سطر ${lineNumber}: صيغة عنوان الذاكرة غير صحيحة: ${parts[1]} (مثال: 8($9) أو ($10))` }
    }
    if (mem.offset < -32768 || mem.offset > 32767) {
      return { ops: [], error: `سطر ${lineNumber}: الإزاحة (offset) خارج نطاق 16-bit signed.` }
    }
    return {
      ops: [
        {
          op,
          args: [parts[0], String(mem.offset), mem.base],
          text: `${op} ${parts[0]}, ${mem.offset}(${mem.base})`,
        },
      ],
    }
  }

  if (spec.kind === 'branch') {
    if (parts.length !== 3) {
      return { ops: [], error: `سطر ${lineNumber}: التعليمة ${op} تحتاج: ${op} $rs, $rt, target` }
    }
    if (parseReg(parts[0]) === null || parseReg(parts[1]) === null) {
      return { ops: [], error: `سطر ${lineNumber}: اسم Register غير صالح في ${op}.` }
    }
    return {
      ops: [
        {
          op,
          args: [parts[0], parts[1], parts[2]],
          text: `${op} ${parts[0]}, ${parts[1]}, ${parts[2]}`,
          target: parts[2],
        },
      ],
    }
  }

  // jump: j / jal
  if (parts.length !== 1) {
    return { ops: [], error: `سطر ${lineNumber}: التعليمة ${op} تحتاج هدفاً واحداً (Label أو عنوان).` }
  }
  return {
    ops: [
      {
        op,
        args: [parts[0]],
        text: `${op} ${parts[0]}`,
        target: parts[0],
      },
    ],
  }
}

export function assemble(source: string, baseAddress = 0x00400000): AssembledProgram {
  const rawLines = source.split(/\r?\n/)
  const labels: Record<string, number> = {}
  const instructions: AssembledInstruction[] = []
  const errors: string[] = []

  let pc = baseAddress >>> 0
  let pendingLabels: string[] = []

  // PASS 1: Expand all pseudo-instructions & assign exact PC addresses to labels
  for (let i = 0; i < rawLines.length; i++) {
    const lineNumber = i + 1
    const noComment = rawLines[i].split('#')[0].trim()
    if (!noComment) continue

    // Ignore harmless assembler section directives if pasted
    if (/^\.(text|globl|global|align)\b/i.test(noComment)) continue

    const { labels: lineLabels, rest } = stripLeadingLabels(noComment)
    for (const lbl of lineLabels) {
      if (lbl in labels || pendingLabels.includes(lbl)) {
        errors.push(`سطر ${lineNumber}: التسمية (Label) "${lbl}" مكررة أكثر من مرة.`)
      } else {
        pendingLabels.push(lbl)
      }
    }

    if (!rest) continue

    const expanded = expandLine(rest, lineNumber)
    if (expanded.error) {
      errors.push(expanded.error)
      continue
    }

    // Bind any pending labels to the PC of the FIRST expanded real instruction
    if (pendingLabels.length > 0) {
      for (const lbl of pendingLabels) {
        labels[lbl] = pc
      }
      pendingLabels = []
    }

    for (const item of expanded.ops) {
      instructions.push({
        index: instructions.length,
        address: pc,
        hexAddress: toHex32(pc),
        text: item.text,
        originalLine: lineNumber,
        op: item.op,
        args: item.args,
        target: item.target,
        isPseudoExpansion: item.isPseudoExpansion,
        deferredLabel: item.deferredLabel,
      })
      pc = (pc + 4) >>> 0
    }
  }

  // Trailing labels (e.g. "Exit:" at end of file) map to endAddress so jumps/branches halt cleanly!
  const endAddress = (baseAddress + instructions.length * 4) >>> 0
  for (const lbl of pendingLabels) {
    labels[lbl] = endAddress
  }

  // PASS 2: Verify all branch/jump/la labels exist & resolve deferred la targets
  for (const inst of instructions) {
    if (inst.deferredLabel) {
      const addr = labels[inst.deferredLabel.label]
      if (addr === undefined) {
        errors.push(`سطر ${inst.originalLine}: التسمية (Label) "${inst.deferredLabel.label}" غير معرّفة.`)
      } else {
        const partVal =
          inst.deferredLabel.part === 'upper' ? (addr >>> 16) & 0xffff : addr & 0xffff
        if (inst.op === 'lui') {
          inst.args[1] = String(partVal)
          inst.text = `lui ${inst.args[0]}, ${partVal}`
        } else {
          inst.args[2] = String(partVal)
          inst.text = `ori ${inst.args[0]}, ${inst.args[1]}, ${partVal}`
        }
      }
    }

    if (inst.target !== undefined) {
      const numeric = parseIntegerLiteral(inst.target)
      if (numeric === null && !(inst.target in labels)) {
        errors.push(`سطر ${inst.originalLine}: التسمية (Label) "${inst.target}" غير معرّفة.`)
      }
    }
  }

  return {
    ok: errors.length === 0,
    errors,
    instructions,
    labels,
    baseAddress: baseAddress >>> 0,
    endAddress,
  }
}

/* ==========================================================================
   MIPS-32 Execution Simulator (with Real Atomic ll/sc & Contention Support)
   ========================================================================== */

export interface SimChange {
  regs: number[]
  mem: number[]
}

export interface SimHistoryEntry {
  step: number
  pc: number
  address: number
  text: string
  changes: SimChange
  note: string
  llReserved: boolean
  llAddress: number | null
  scResult?: 0 | 1
}

export interface SimState {
  regs: number[]
  memory: Record<number, number>
  pc: number
  pcAddress: number
  stepCount: number
  halted: boolean
  error?: string
  llReserved: boolean
  llAddress: number | null
  contentionEvents: number
  lastScResult?: 0 | 1
  lastChanges: SimChange
  history: SimHistoryEntry[]
}

export interface SimInitOptions {
  initialRegisters?: Record<string, number>
  memory?: Record<number, number>
  initialMemory?: Record<number, number>
  baseAddress?: number
}

export function createInitialState(options: SimInitOptions = {}): SimState {
  const regs = new Array<number>(32).fill(0)
  if (options.initialRegisters) {
    for (const [key, value] of Object.entries(options.initialRegisters)) {
      const idx = parseReg(key)
      if (idx !== null && idx !== 0) {
        regs[idx] = value | 0
      }
    }
  }

  const memory: Record<number, number> = {}
  const srcMem = options.memory ?? options.initialMemory
  if (srcMem) {
    for (const [addrKey, value] of Object.entries(srcMem)) {
      const addr = Number(addrKey) >>> 0
      if (Number.isFinite(addr)) {
        memory[addr] = value | 0
      }
    }
  }

  const base = (options.baseAddress ?? 0x00400000) >>> 0

  return {
    regs,
    memory,
    pc: 0,
    pcAddress: base,
    stepCount: 0,
    halted: false,
    llReserved: false,
    llAddress: null,
    contentionEvents: 0,
    lastScResult: undefined,
    lastChanges: { regs: [], mem: [] },
    history: [],
  }
}

export function breakReservation(state: SimState): SimState {
  return {
    ...state,
    llReserved: false,
    llAddress: null,
    contentionEvents: state.contentionEvents + 1,
  }
}

function resolveAddressToPc(program: AssembledProgram, address: number): number {
  const addr = address >>> 0
  if (addr === program.endAddress) return program.instructions.length
  const found = program.instructions.findIndex((inst) => inst.address === addr)
  return found
}

function resolveBranchTargetPc(
  program: AssembledProgram,
  inst: AssembledInstruction,
  target: string,
): number {
  if (target in program.labels) {
    return resolveAddressToPc(program, program.labels[target])
  }
  const offset = parseIntegerLiteral(target)
  if (offset !== null) {
    const targetAddr = (inst.address + 4 + offset * 4) >>> 0
    return resolveAddressToPc(program, targetAddr)
  }
  return -1
}

function resolveJumpTargetPc(
  program: AssembledProgram,
  inst: AssembledInstruction,
  target: string,
): number {
  if (target in program.labels) {
    return resolveAddressToPc(program, program.labels[target])
  }
  const num = parseIntegerLiteral(target)
  if (num !== null) {
    const isByteAddr = num >= 0x00400000
    const byteAddr = isByteAddr
      ? num >>> 0
      : (((inst.address + 4) & 0xf0000000) | ((num & 0x3ffffff) << 2)) >>> 0
    return resolveAddressToPc(program, byteAddr)
  }
  return -1
}

export function step(program: AssembledProgram, state: SimState): SimState {
  if (state.halted || state.pc < 0 || state.pc >= program.instructions.length) {
    return { ...state, halted: true }
  }

  const inst = program.instructions[state.pc]
  const regs = [...state.regs]
  const memory: Record<number, number> = { ...state.memory }
  const beforeRegs = [...state.regs]

  const getR = (tok: string): number => {
    const idx = parseReg(tok)
    return idx === null ? 0 : regs[idx] | 0
  }
  const setR = (tok: string, val: number): void => {
    const idx = parseReg(tok)
    if (idx !== null && idx !== 0) {
      regs[idx] = val | 0
    }
  }
  const getImm = (tok: string | undefined): number => {
    if (!tok) return 0
    return parseIntegerLiteral(tok) ?? 0
  }

  let nextPc = state.pc + 1
  let halted = false
  let llReserved = state.llReserved
  let llAddress = state.llAddress
  let stepScResult: 0 | 1 | undefined = undefined
  let lastScResult: 0 | 1 | undefined = state.lastScResult
  let note = ''
  const changedMem: number[] = []

  const a = inst.args
  const op = inst.op

  const writeWord = (addr: number, val: number) => {
    const uAddr = addr >>> 0
    const prev = memory[uAddr] ?? 0
    const next = val | 0
    memory[uAddr] = next
    if (prev !== next) changedMem.push(uAddr)
    if (llReserved && llAddress !== null && (llAddress & ~3) === (uAddr & ~3)) {
      llReserved = false
      llAddress = null
    }
  }

  switch (op) {
    case 'add':
    case 'addu': {
      const res = (getR(a[1]) + getR(a[2])) | 0
      setR(a[0], res)
      note = `${a[0]} ← ${a[1]} + ${a[2]} = ${res}`
      break
    }
    case 'sub':
    case 'subu': {
      const res = (getR(a[1]) - getR(a[2])) | 0
      setR(a[0], res)
      note = `${a[0]} ← ${a[1]} − ${a[2]} = ${res}`
      break
    }
    case 'mul': {
      const res = Math.imul(getR(a[1]), getR(a[2])) | 0
      setR(a[0], res)
      note = `${a[0]} ← ${a[1]} × ${a[2]} = ${res}`
      break
    }
    case 'addi':
    case 'addiu': {
      const immVal = signExtend16(getImm(a[2]))
      const res = (getR(a[1]) + immVal) | 0
      setR(a[0], res)
      note = `${a[0]} ← ${a[1]} + ${immVal} = ${res}`
      break
    }
    case 'and': {
      const res = (getR(a[1]) & getR(a[2])) | 0
      setR(a[0], res)
      note = `${a[0]} ← ${a[1]} AND ${a[2]} = ${toHex32(res)}`
      break
    }
    case 'andi': {
      const immVal = getImm(a[2]) & 0xffff
      const res = (getR(a[1]) & immVal) | 0
      setR(a[0], res)
      note = `${a[0]} ← ${a[1]} AND 0x${immVal.toString(16).toUpperCase()} = ${toHex32(res)}`
      break
    }
    case 'or': {
      const res = (getR(a[1]) | getR(a[2])) | 0
      setR(a[0], res)
      note = `${a[0]} ← ${a[1]} OR ${a[2]} = ${toHex32(res)}`
      break
    }
    case 'ori': {
      const immVal = getImm(a[2]) & 0xffff
      const res = (getR(a[1]) | immVal) | 0
      setR(a[0], res)
      note = `${a[0]} ← ${a[1]} OR 0x${immVal.toString(16).toUpperCase()} = ${toHex32(res)}`
      break
    }
    case 'nor': {
      const res = ~(getR(a[1]) | getR(a[2])) | 0
      setR(a[0], res)
      note = `${a[0]} ← NOT(${a[1]} OR ${a[2]}) = ${toHex32(res)}`
      break
    }
    case 'xor': {
      const res = (getR(a[1]) ^ getR(a[2])) | 0
      setR(a[0], res)
      note = `${a[0]} ← ${a[1]} XOR ${a[2]} = ${toHex32(res)}`
      break
    }
    case 'xori': {
      const immVal = getImm(a[2]) & 0xffff
      const res = (getR(a[1]) ^ immVal) | 0
      setR(a[0], res)
      note = `${a[0]} ← ${a[1]} XOR 0x${immVal.toString(16).toUpperCase()} = ${toHex32(res)}`
      break
    }
    case 'sll': {
      const sh = getImm(a[2]) & 31
      const res = (getR(a[1]) << sh) | 0
      setR(a[0], res)
      note =
        parseReg(a[0]) === 0 && parseReg(a[1]) === 0 && sh === 0
          ? 'nop (لا عملية)'
          : `${a[0]} ← ${a[1]} << ${sh} = ${res}`
      break
    }
    case 'srl': {
      const sh = getImm(a[2]) & 31
      const res = (getR(a[1]) >>> sh) | 0
      setR(a[0], res)
      note = `${a[0]} ← ${a[1]} >>> ${sh} = ${res}`
      break
    }
    case 'sra': {
      const sh = getImm(a[2]) & 31
      const res = (getR(a[1]) >> sh) | 0
      setR(a[0], res)
      note = `${a[0]} ← ${a[1]} >> ${sh} (حسابي) = ${res}`
      break
    }
    case 'slt': {
      const res = getR(a[1]) < getR(a[2]) ? 1 : 0
      setR(a[0], res)
      note = `${a[1]} < ${a[2]} (signed)? → ${res}`
      break
    }
    case 'slti': {
      const immVal = signExtend16(getImm(a[2]))
      const res = getR(a[1]) < immVal ? 1 : 0
      setR(a[0], res)
      note = `${a[1]} < ${immVal} (signed)? → ${res}`
      break
    }
    case 'sltu': {
      const res = (getR(a[1]) >>> 0) < (getR(a[2]) >>> 0) ? 1 : 0
      setR(a[0], res)
      note = `${a[1]} < ${a[2]} (unsigned)? → ${res}`
      break
    }
    case 'sltiu': {
      const immVal = signExtend16(getImm(a[2])) >>> 0
      const res = (getR(a[1]) >>> 0) < immVal ? 1 : 0
      setR(a[0], res)
      note = `${a[1]} < ${immVal} (unsigned)? → ${res}`
      break
    }
    case 'lui': {
      const immVal = getImm(a[1]) & 0xffff
      const res = (immVal << 16) | 0
      setR(a[0], res)
      note = `${a[0]} ← 0x${immVal.toString(16).toUpperCase().padStart(4, '0')} << 16 = ${toHex32(res)}`
      break
    }
    case 'lw': {
      const addr = (getR(a[2]) + signExtend16(getImm(a[1]))) >>> 0
      const val = (memory[addr] ?? 0) | 0
      setR(a[0], val)
      note = `قراءة Word من ${toHex32(addr)} → ${a[0]} = ${val}`
      break
    }
    case 'sw': {
      const addr = (getR(a[2]) + signExtend16(getImm(a[1]))) >>> 0
      const val = getR(a[0])
      writeWord(addr, val)
      note = `كتابة ${val} في الذاكرة ${toHex32(addr)}`
      break
    }
    case 'll': {
      const addr = (getR(a[2]) + signExtend16(getImm(a[1]))) >>> 0
      const val = (memory[addr] ?? 0) | 0
      setR(a[0], val)
      llReserved = true
      llAddress = addr
      note = `Load Linked من ${toHex32(addr)} → ${a[0]} = ${val} (تم حجز العنوان LL=1)`
      break
    }
    case 'sc': {
      const addr = (getR(a[2]) + signExtend16(getImm(a[1]))) >>> 0
      const val = getR(a[0])
      if (llReserved && llAddress === addr) {
        memory[addr] = val
        changedMem.push(addr)
        setR(a[0], 1)
        llReserved = false
        llAddress = null
        stepScResult = 1
        lastScResult = 1
        note = `Store Conditional نجح! كُتبت ${val} في ${toHex32(addr)} و ${a[0]} ← 1`
      } else {
        setR(a[0], 0)
        llReserved = false
        llAddress = null
        stepScResult = 0
        lastScResult = 0
        note = `Store Conditional فشل (انكسر الحجز)! لم تُعدل الذاكرة و ${a[0]} ← 0`
      }
      break
    }
    case 'lb':
    case 'lbu': {
      const addr = (getR(a[2]) + signExtend16(getImm(a[1]))) >>> 0
      const wordAddr = (addr & ~3) >>> 0
      const byteOffset = addr & 3
      const word = memory[wordAddr] ?? 0
      const shift = (3 - byteOffset) * 8
      const byteVal = (word >>> shift) & 0xff
      const res = op === 'lb' ? (byteVal << 24) >> 24 : byteVal
      setR(a[0], res)
      note = `${op} من ${toHex32(addr)} → ${a[0]} = ${res}`
      break
    }
    case 'lh':
    case 'lhu': {
      const addr = (getR(a[2]) + signExtend16(getImm(a[1]))) >>> 0
      const wordAddr = (addr & ~3) >>> 0
      const halfOffset = addr & 2
      const word = memory[wordAddr] ?? 0
      const shift = (2 - halfOffset) * 8
      const halfVal = (word >>> shift) & 0xffff
      const res = op === 'lh' ? signExtend16(halfVal) : halfVal
      setR(a[0], res)
      note = `${op} من ${toHex32(addr)} → ${a[0]} = ${res}`
      break
    }
    case 'sb': {
      const addr = (getR(a[2]) + signExtend16(getImm(a[1]))) >>> 0
      const wordAddr = (addr & ~3) >>> 0
      const byteOffset = addr & 3
      const shift = (3 - byteOffset) * 8
      const prevWord = memory[wordAddr] ?? 0
      const byteVal = getR(a[0]) & 0xff
      const nextWord = ((prevWord & ~(0xff << shift)) | (byteVal << shift)) | 0
      writeWord(wordAddr, nextWord)
      note = `sb: كتابة البايت 0x${byteVal.toString(16).toUpperCase().padStart(2, '0')} في ${toHex32(addr)}`
      break
    }
    case 'sh': {
      const addr = (getR(a[2]) + signExtend16(getImm(a[1]))) >>> 0
      const wordAddr = (addr & ~3) >>> 0
      const halfOffset = addr & 2
      const shift = (2 - halfOffset) * 8
      const prevWord = memory[wordAddr] ?? 0
      const halfVal = getR(a[0]) & 0xffff
      const nextWord = ((prevWord & ~(0xffff << shift)) | (halfVal << shift)) | 0
      writeWord(wordAddr, nextWord)
      note = `sh: كتابة Halfword 0x${halfVal.toString(16).toUpperCase().padStart(4, '0')} في ${toHex32(addr)}`
      break
    }
    case 'beq': {
      const taken = getR(a[0]) === getR(a[1])
      if (taken && inst.target !== undefined) {
        const targetPc = resolveBranchTargetPc(program, inst, inst.target)
        if (targetPc >= 0) nextPc = targetPc
      }
      note = `${a[0]} == ${a[1]}؟ ${taken ? `نعم ← قفز إلى ${inst.target}` : 'لا ← متابعة للسطر التالي'}`
      break
    }
    case 'bne': {
      const taken = getR(a[0]) !== getR(a[1])
      if (taken && inst.target !== undefined) {
        const targetPc = resolveBranchTargetPc(program, inst, inst.target)
        if (targetPc >= 0) nextPc = targetPc
      }
      note = `${a[0]} != ${a[1]}؟ ${taken ? `نعم ← قفز إلى ${inst.target}` : 'لا ← متابعة للسطر التالي'}`
      break
    }
    case 'j': {
      if (inst.target !== undefined) {
        const targetPc = resolveJumpTargetPc(program, inst, inst.target)
        if (targetPc >= 0) nextPc = targetPc
      }
      note = `قفز غير مشروط إلى ${inst.target}`
      break
    }
    case 'jal': {
      regs[31] = (inst.address + 4) | 0
      if (inst.target !== undefined) {
        const targetPc = resolveJumpTargetPc(program, inst, inst.target)
        if (targetPc >= 0) nextPc = targetPc
      }
      note = `استدعاء ${inst.target} وحفظ $ra ← ${toHex32(inst.address + 4)}`
      break
    }
    case 'jr': {
      const targetAddr = getR(a[0]) >>> 0
      const targetPc = resolveAddressToPc(program, targetAddr)
      if (targetPc >= 0 && targetPc < program.instructions.length) {
        nextPc = targetPc
        note = `قفز إلى العنوان في ${a[0]} (${toHex32(targetAddr)})`
      } else {
        nextPc = program.instructions.length
        halted = true
        note = `jr ${a[0]} → إنهاء البرنامج والعودة (${toHex32(targetAddr)})`
      }
      break
    }
    case 'nop': {
      note = 'nop (لا عملية)'
      break
    }
    case 'syscall': {
      halted = true
      nextPc = program.instructions.length
      note = 'syscall — تم إيقاف البرنامج بنجاح.'
      break
    }
    default: {
      note = `تعليمة غير محاكاة: ${op}`
    }
  }

  // Hardware invariant: $zero is ALWAYS 0
  regs[0] = 0

  const changedRegs: number[] = []
  for (let i = 0; i < 32; i++) {
    if (regs[i] !== beforeRegs[i]) changedRegs.push(i)
  }

  if (nextPc < 0 || nextPc >= program.instructions.length) {
    halted = true
  }

  const nextAddress =
    nextPc >= 0 && nextPc < program.instructions.length
      ? program.instructions[nextPc].address
      : program.endAddress

  const entry: SimHistoryEntry = {
    step: state.stepCount + 1,
    pc: state.pc,
    address: inst.address,
    text: inst.text,
    changes: { regs: changedRegs, mem: changedMem },
    note,
    llReserved,
    llAddress,
    scResult: stepScResult,
  }

  return {
    regs,
    memory,
    pc: nextPc,
    pcAddress: nextAddress,
    stepCount: state.stepCount + 1,
    halted,
    llReserved,
    llAddress,
    contentionEvents: state.contentionEvents,
    lastScResult,
    lastChanges: { regs: changedRegs, mem: changedMem },
    history: [...state.history, entry],
  }
}

export function runAll(
  program: AssembledProgram,
  initial: SimState,
  maxSteps = 500,
): SimState {
  let current = initial
  let steps = 0
  while (!current.halted && steps < maxSteps) {
    current = step(program, current)
    steps += 1
  }
  return current
}

/* ==========================================================================
   Exact R / I / J Instruction Encoder, Full-Program Encoder & 32-bit Decoder
   ========================================================================== */

export interface EncodedField {
  name: 'op' | 'rs' | 'rt' | 'rd' | 'shamt' | 'funct' | 'imm' | 'address'
  width: number
  value: number
  unsignedValue: number
  bits: string
  hex: string
  role: string
}

export interface EncodeResult {
  ok: boolean
  error?: string
  source?: string
  mnemonic?: string
  format?: 'R' | 'I' | 'J'
  fields?: EncodedField[]
  binary?: string
  groupedBinary?: string
  hex?: string
  decimal?: number
  explanation?: string
  notes?: string[]
}

function makeField(
  name: EncodedField['name'],
  width: number,
  value: number,
  role: string,
): EncodedField {
  const mask = width === 32 ? 0xffffffff : (1 << width) - 1
  const unsignedValue = (value >>> 0) & mask
  const bits = toBin(unsignedValue, width)
  const hex = '0x' + unsignedValue.toString(16).toUpperCase().padStart(Math.ceil(width / 4), '0')
  return { name, width, value, unsignedValue, bits, hex, role }
}

export function encodeInstruction(
  line: string,
  pc?: number,
  labels?: Record<string, number>,
): EncodeResult {
  const noComment = line.split('#')[0].trim()
  const { rest: cleaned } = stripLeadingLabels(noComment)
  const normalized = cleaned.replace(/\s+/g, ' ').trim()
  if (!normalized) {
    return { ok: false, error: 'أدخل تعليمة MIPS للتشفير، مثل: ll $t0, 8($9)' }
  }

  const spaceIdx = normalized.search(/\s/)
  const mnemonic = (spaceIdx === -1 ? normalized : normalized.slice(0, spaceIdx)).toLowerCase()
  const rest = spaceIdx === -1 ? '' : normalized.slice(spaceIdx).trim()

  // Handle single-word pseudo-instructions in encoder
  if (mnemonic === 'nop') {
    return encodeInstruction('sll $zero, $zero, 0', pc, labels)
  }
  if (mnemonic === 'move') {
    const parts = splitOperands(rest)
    if (parts.length !== 2) return { ok: false, error: 'صيغة move: move $rd, $rs' }
    return encodeInstruction(`add ${parts[0]}, ${parts[1]}, $zero`, pc, labels)
  }
  if (mnemonic === 'li') {
    const parts = splitOperands(rest)
    if (parts.length !== 2) return { ok: false, error: 'صيغة li: li $rd, imm' }
    const val = parseIntegerLiteral(parts[1])
    if (val === null) return { ok: false, error: `قيمة غير صالحة: ${parts[1]}` }
    if (val >= -32768 && val <= 32767) {
      return encodeInstruction(`addi ${parts[0]}, $zero, ${val}`, pc, labels)
    }
    return {
      ok: false,
      error: 'قيمة li أكبر من 16-bit وتتحول إلى تعليمتين (lui + ori) — استخدم مشفّر البرنامج الكامل.',
    }
  }

  const spec = SPECS[mnemonic]
  if (!spec) {
    return {
      ok: false,
      error: `التعليمة "${mnemonic}" غير مدعومة في المشفّر. جرّب add, sub, addi, lw, sw, ll, sc, beq, bne, sll, j, jal, lui.`,
    }
  }

  const notes: string[] = []
  const parts = splitOperands(rest)

  if (spec.format === 'R') {
    let rs = 0
    let rt = 0
    let rd = 0
    let shamt = 0
    const funct = spec.funct ?? 0

    if (spec.kind === 'shift') {
      if (parts.length !== 3) return { ok: false, error: `صيغة ${mnemonic}: ${mnemonic} $rd, $rt, shamt` }
      const d = parseReg(parts[0])
      const t = parseReg(parts[1])
      const sh = parseIntegerLiteral(parts[2])
      if (d === null) return { ok: false, error: `Register غير صالح: ${parts[0]}` }
      if (t === null) return { ok: false, error: `Register غير صالح: ${parts[1]}` }
      if (sh === null || sh < 0 || sh > 31) return { ok: false, error: `قيمة shamt يجب أن تكون بين 0 و 31.` }
      rd = d
      rt = t
      shamt = sh
      notes.push('في تعليمات الإزاحة (sll/srl/sra): الحقل rs=0 غير مستخدم، و rt هو المصدر، و rd هو الوجهة.')
    } else if (spec.kind === 'jr') {
      if (parts.length !== 1) return { ok: false, error: 'صيغة jr: jr $rs' }
      const s = parseReg(parts[0])
      if (s === null) return { ok: false, error: `Register غير صالح: ${parts[0]}` }
      rs = s
    } else if (spec.kind === 'syscall') {
      // all register fields remain 0
    } else {
      if (parts.length !== 3) return { ok: false, error: `صيغة ${mnemonic}: ${mnemonic} $rd, $rs, $rt` }
      const d = parseReg(parts[0])
      const s = parseReg(parts[1])
      const t = parseReg(parts[2])
      if (d === null) return { ok: false, error: `Register الوجهة غير صالح: ${parts[0]}` }
      if (s === null) return { ok: false, error: `Register المصدر الأول غير صالح: ${parts[1]}` }
      if (t === null) return { ok: false, error: `Register المصدر الثاني غير صالح: ${parts[2]}` }
      rd = d
      rs = s
      rt = t
    }

    const rsRole =
      spec.kind === 'shift' || spec.kind === 'syscall'
        ? 'unused (0)'
        : spec.kind === 'jr'
          ? 'jump target register'
          : 'first source register'
    const rtRole =
      spec.kind === 'shift'
        ? 'source register'
        : spec.kind === 'jr' || spec.kind === 'syscall'
          ? 'unused (0)'
          : 'second source register'
    const rdRole =
      spec.kind === 'jr' || spec.kind === 'syscall'
        ? 'unused (0)'
        : 'destination register'
    const shamtRole = spec.kind === 'shift' ? 'shift amount' : 'unused (0)'

    const fields: EncodedField[] = [
      makeField('op', 6, spec.op, spec.op === 0 ? 'opcode = 0 (R-format)' : `opcode = ${spec.op} (${mnemonic})`),
      makeField('rs', 5, rs, rsRole),
      makeField('rt', 5, rt, rtRole),
      makeField('rd', 5, rd, rdRole),
      makeField('shamt', 5, shamt, shamtRole),
      makeField('funct', 6, funct, `function code (${mnemonic})`),
    ]

    const binary = fields.map((f) => f.bits).join('')
    const decimal = Number.parseInt(binary, 2) >>> 0
    const hex = toHex32(decimal)
    return {
      ok: true,
      source: normalized,
      mnemonic,
      format: 'R',
      fields,
      binary,
      groupedBinary: groupBits(binary),
      hex,
      decimal,
      explanation: `${normalized} → R-format: ${fields.map((f) => `${f.name}=${f.value}`).join(', ')}`,
      notes,
    }
  }

  if (spec.format === 'I') {
    let rs = 0
    let rt = 0
    let displayImm = 0
    let rawImm16 = 0
    let rsRole = 'first source register'
    let rtRole = 'destination register'
    let immRole = '16-bit immediate'

    if (spec.kind === 'load' || spec.kind === 'store') {
      if (parts.length !== 2) {
        return { ok: false, error: `صيغة ${mnemonic}: ${mnemonic} $rt, offset($rs)` }
      }
      const t = parseReg(parts[0])
      if (t === null) return { ok: false, error: `Register غير صالح: ${parts[0]}` }
      const mem = parseMemOperand(parts[1])
      if (!mem) {
        return { ok: false, error: `صيغة الذاكرة غير صالحة: ${parts[1]} (مثال: 8($9) أو ($10))` }
      }
      if (mem.offset < -32768 || mem.offset > 32767) {
        return { ok: false, error: `قيمة offset (${mem.offset}) خارج نطاق 16-bit signed [-32768, 32767].` }
      }
      rs = mem.baseNum
      rt = t
      displayImm = mem.offset
      rawImm16 = mem.offset & 0xffff
      rsRole = 'base register'
      rtRole = spec.kind === 'load' ? 'destination register' : 'source register'
      immRole = 'signed byte offset (Two’s Complement)'
      if (mnemonic === 'll') notes.push('ll (opcode = 48) تبدأ عملية ذرية وتحجز العنوان للمقارنة عند sc.')
      if (mnemonic === 'sc') notes.push('sc (opcode = 56) تكتب فقط إذا بقي الحجز سليماً وتُرجع 1 أو 0 في rt.')
    } else if (spec.kind === 'branch') {
      if (parts.length !== 3) {
        return { ok: false, error: `صيغة ${mnemonic}: ${mnemonic} $rs, $rt, offset/label` }
      }
      const s = parseReg(parts[0])
      const t = parseReg(parts[1])
      if (s === null) return { ok: false, error: `Register غير صالح: ${parts[0]}` }
      if (t === null) return { ok: false, error: `Register غير صالح: ${parts[1]}` }

      let wordOffset: number | null = null
      if (labels && parts[2] in labels) {
        if (pc === undefined) {
          return { ok: false, error: `لحساب إزاحة التسمية "${parts[2]}" يجب تمرير عنوان PC الحالي.` }
        }
        const targetAddr = labels[parts[2]]
        const byteDiff = targetAddr - (pc + 4)
        if (byteDiff % 4 !== 0) {
          return { ok: false, error: `فرق العنوان للتسمية "${parts[2]}" لا يقبل القسمة على 4.` }
        }
        wordOffset = byteDiff / 4
        notes.push(
          `Offset = (Target − (PC + 4)) / 4 = (${toHex32(targetAddr)} − ${toHex32(pc + 4)}) / 4 = ${wordOffset}`,
        )
      } else {
        wordOffset = parseIntegerLiteral(parts[2])
        if (wordOffset === null) {
          return {
            ok: false,
            error: `الهدف "${parts[2]}" غير معرّف — أدخل إزاحة عددية بالـ words (مثل -4) أو استخدم مشفّر البرنامج الكامل.`,
          }
        }
      }

      if (wordOffset < -32768 || wordOffset > 32767) {
        return { ok: false, error: `إزاحة القفز (${wordOffset}) خارج نطاق 16-bit signed.` }
      }

      rs = s
      rt = t
      displayImm = wordOffset
      rawImm16 = wordOffset & 0xffff
      rsRole = 'first register'
      rtRole = 'second register'
      immRole = 'PC-relative signed word offset'
      if (wordOffset < 0) {
        notes.push(
          `الإزاحة السالبة (${wordOffset}) تُخزّن بنظام Two’s Complement (16-bit): ${toBin(rawImm16, 16)} = 0x${rawImm16.toString(16).toUpperCase().padStart(4, '0')}`,
        )
      }
    } else if (spec.kind === 'lui') {
      if (parts.length !== 2) return { ok: false, error: 'صيغة lui: lui $rt, imm' }
      const t = parseReg(parts[0])
      const val = parseIntegerLiteral(parts[1])
      if (t === null) return { ok: false, error: `Register غير صالح: ${parts[0]}` }
      if (val === null || val < 0 || val > 65535) {
        return { ok: false, error: 'قيمة lui immediate يجب أن تكون بين 0 و 65535.' }
      }
      rs = 0
      rt = t
      displayImm = val
      rawImm16 = val & 0xffff
      rsRole = 'unused (0)'
      rtRole = 'destination register'
      immRole = 'upper 16-bit constant'
    } else {
      if (parts.length !== 3) {
        return { ok: false, error: `صيغة ${mnemonic}: ${mnemonic} $rt, $rs, imm` }
      }
      const t = parseReg(parts[0])
      const s = parseReg(parts[1])
      const val = parseIntegerLiteral(parts[2])
      if (t === null) return { ok: false, error: `Register غير صالح: ${parts[0]}` }
      if (s === null) return { ok: false, error: `Register غير صالح: ${parts[1]}` }
      if (val === null) return { ok: false, error: `قيمة immediate غير صالحة: ${parts[2]}` }

      const isUnsigned = spec.kind === 'imm-unsigned'
      if (isUnsigned) {
        if (val < -32768 || val > 65535) {
          return { ok: false, error: `قيمة ${mnemonic} immediate خارج نطاق 16-bit.` }
        }
        rawImm16 = val & 0xffff
        displayImm = rawImm16
        immRole = '16-bit zero-extended immediate'
        notes.push('التعليمات المنطقية (andi/ori/xori) تقوم بعمل Zero-Extension للـ 16-bit immediate.')
      } else {
        if (val < -32768 || val > 65535) {
          return { ok: false, error: `قيمة ${mnemonic} immediate يجب أن تكون بين -32768 و 32767 (أو 16-bit hex).` }
        }
        rawImm16 = val & 0xffff
        displayImm = rawImm16 & 0x8000 ? rawImm16 - 0x10000 : rawImm16
        immRole = '16-bit sign-extended immediate'
        if (displayImm < 0) {
          notes.push(
            `القيمة السالبة (${displayImm}) في 16-bit Two’s Complement = ${toBin(rawImm16, 16)} (0x${rawImm16.toString(16).toUpperCase().padStart(4, '0')})`,
          )
        }
      }
      rs = s
      rt = t
      rsRole = 'source register'
      rtRole = 'destination register'
    }

    const fields: EncodedField[] = [
      makeField('op', 6, spec.op, `opcode (${mnemonic})`),
      makeField('rs', 5, rs, rsRole),
      makeField('rt', 5, rt, rtRole),
      {
        name: 'imm',
        width: 16,
        value: displayImm,
        unsignedValue: rawImm16,
        bits: toBin(rawImm16, 16),
        hex: '0x' + rawImm16.toString(16).toUpperCase().padStart(4, '0'),
        role: immRole,
      },
    ]

    const binary = fields.map((f) => f.bits).join('')
    const decimal = Number.parseInt(binary, 2) >>> 0
    const hex = toHex32(decimal)
    return {
      ok: true,
      source: normalized,
      mnemonic,
      format: 'I',
      fields,
      binary,
      groupedBinary: groupBits(binary),
      hex,
      decimal,
      explanation: `${normalized} → I-format: op=${spec.op}, rs=${rs}, rt=${rt}, imm=${displayImm} (${fields[3].hex})`,
      notes,
    }
  }

  // J-format (j / jal)
  if (parts.length !== 1) {
    return { ok: false, error: `صيغة ${mnemonic}: ${mnemonic} target` }
  }
  const targetToken = parts[0]
  let wordIndex26: number

  if (labels && targetToken in labels) {
    const byteAddr = labels[targetToken] >>> 0
    wordIndex26 = (byteAddr >>> 2) & 0x3ffffff
    notes.push(
      `عنوان التسمية "${targetToken}" = ${toHex32(byteAddr)} ← نحذف آخر 2 bits (÷4) = 0x${wordIndex26.toString(16).toUpperCase().padStart(7, '0')}`,
    )
  } else {
    const val = parseIntegerLiteral(targetToken)
    if (val === null || val < 0) {
      return {
        ok: false,
        error: `هدف القفز "${targetToken}" غير صالح — أدخل عنواناً مثل 0x00400010 أو Label معرّف.`,
      }
    }
    const isByteAddress = val >= 0x00400000

    if (isByteAddress) {
      wordIndex26 = (val >>> 2) & 0x3ffffff
      notes.push(
        `العنوان البايتي ${toHex32(val)} ÷ 4 (إزاحة يمين بمقدار 2) = 26-bit word address: 0x${wordIndex26.toString(16).toUpperCase().padStart(7, '0')}`,
      )
    } else {
      if (val > 0x3ffffff) {
        return { ok: false, error: 'عنوان 26-bit يتجاوز الحد الأقصى 0x03FFFFFF.' }
      }
      wordIndex26 = val & 0x3ffffff
      notes.push('تم التعامل مع القيمة كـ 26-bit word index مباشرة (target = (PC+4)[31:28] : addr : 00).')
    }
  }

  const fields: EncodedField[] = [
    makeField('op', 6, spec.op, `opcode (${mnemonic})`),
    makeField('address', 26, wordIndex26, '26-bit word address (byteAddr >>> 2)'),
  ]
  const binary = fields.map((f) => f.bits).join('')
  const decimal = Number.parseInt(binary, 2) >>> 0
  const hex = toHex32(decimal)
  return {
    ok: true,
    source: normalized,
    mnemonic,
    format: 'J',
    fields,
    binary,
    groupedBinary: groupBits(binary),
    hex,
    decimal,
    explanation: `${normalized} → J-format: op=${spec.op}, address=0x${wordIndex26.toString(16).toUpperCase().padStart(7, '0')} (${wordIndex26})`,
    notes,
  }
}

export interface EncodedProgramRow {
  index: number
  address: number
  hexAddress: string
  source: string
  format?: 'R' | 'I' | 'J'
  fields?: EncodedField[]
  binary?: string
  hex?: string
  error?: string
}

export function encodeProgram(
  source: string,
  baseAddress = 0x00400000,
): EncodedProgramRow[] {
  const assembled = assemble(source, baseAddress)
  if (!assembled.ok) {
    return [
      {
        index: 0,
        address: baseAddress >>> 0,
        hexAddress: toHex32(baseAddress),
        source: source.trim(),
        error: assembled.errors.join(' | ') || 'فشل تجميع البرنامج.',
      },
    ]
  }

  return assembled.instructions.map((inst) => {
    const enc = encodeInstruction(inst.text, inst.address, assembled.labels)
    if (!enc.ok) {
      return {
        index: inst.index,
        address: inst.address,
        hexAddress: inst.hexAddress,
        source: inst.text,
        error: enc.error,
      }
    }
    return {
      index: inst.index,
      address: inst.address,
      hexAddress: inst.hexAddress,
      source: inst.text,
      format: enc.format,
      fields: enc.fields,
      binary: enc.binary,
      hex: enc.hex,
    }
  })
}

export interface DecodeResult {
  ok: boolean
  error?: string
  format?: 'R' | 'I' | 'J'
  mnemonic?: string
  assembly?: string
  binary?: string
  groupedBinary?: string
  hex?: string
  fields?: EncodedField[]
  note?: string
}

export function decodeMachineWord(input: string): DecodeResult {
  const cleaned = input.trim().replace(/[\s_-]+/g, '')
  if (!cleaned) {
    return { ok: false, error: 'أدخل كلمة 32-bit بصيغة Binary (32 بت) أو Hex (8 خانات مثل 0xC1280008).' }
  }

  let word: number
  if (/^0b[01]{32}$/i.test(cleaned)) {
    word = Number.parseInt(cleaned.slice(2), 2) >>> 0
  } else if (/^[01]{32}$/.test(cleaned)) {
    word = Number.parseInt(cleaned, 2) >>> 0
  } else if (/^0x[0-9a-f]{1,8}$/i.test(cleaned)) {
    word = Number.parseInt(cleaned.slice(2), 16) >>> 0
  } else if (/^[0-9a-f]{8}$/i.test(cleaned)) {
    word = Number.parseInt(cleaned, 16) >>> 0
  } else {
    return {
      ok: false,
      error: 'الصيغة غير صالحة — أدخل 32 بت بالثنائي أو 8 خانات سداسي عشري (مثال: 0xC1280008 أو 0x1100FFFC).',
    }
  }

  const binary = toBin(word, 32)
  const hex = toHex32(word)
  const op = (word >>> 26) & 0x3f

  // R-format (op = 0 or SPECIAL2 mul op = 28)
  if (op === 0 || (op === 28 && (word & 0x3f) === 2)) {
    const rs = (word >>> 21) & 0x1f
    const rt = (word >>> 16) & 0x1f
    const rd = (word >>> 11) & 0x1f
    const shamt = (word >>> 6) & 0x1f
    const funct = word & 0x3f

    const mnemonic = op === 28 ? 'mul' : FUNCT_TO_MNEMONIC[funct]
    if (!mnemonic) {
      return {
        ok: false,
        binary,
        groupedBinary: groupBits(binary),
        hex,
        error: `كود funct = ${funct} غير معروف في R-format.`,
      }
    }

    const isShift = mnemonic === 'sll' || mnemonic === 'srl' || mnemonic === 'sra'
    const isJr = mnemonic === 'jr'
    const isSys = mnemonic === 'syscall'

    let assembly: string
    if (word === 0) {
      assembly = 'nop  # sll $zero, $zero, 0'
    } else if (isShift) {
      assembly = `${mnemonic} ${REG_NAMES[rd]}, ${REG_NAMES[rt]}, ${shamt}`
    } else if (isJr) {
      assembly = `jr ${REG_NAMES[rs]}`
    } else if (isSys) {
      assembly = 'syscall'
    } else {
      assembly = `${mnemonic} ${REG_NAMES[rd]}, ${REG_NAMES[rs]}, ${REG_NAMES[rt]}`
    }

    const fields: EncodedField[] = [
      makeField('op', 6, op, op === 0 ? 'R-format (op=0)' : 'SPECIAL2 (op=28)'),
      makeField('rs', 5, rs, isShift || isSys ? 'unused (0)' : isJr ? 'target register' : `source 1 (${REG_NAMES[rs]})`),
      makeField('rt', 5, rt, isShift ? `source (${REG_NAMES[rt]})` : isJr || isSys ? 'unused (0)' : `source 2 (${REG_NAMES[rt]})`),
      makeField('rd', 5, rd, isJr || isSys ? 'unused (0)' : `destination (${REG_NAMES[rd]})`),
      makeField('shamt', 5, shamt, isShift ? 'shift amount' : 'unused (0)'),
      makeField('funct', 6, funct, `function code (${mnemonic})`),
    ]

    return {
      ok: true,
      format: 'R',
      mnemonic,
      assembly,
      binary,
      groupedBinary: groupBits(binary),
      hex,
      fields,
      note: 'R-Format: op(6) | rs(5) | rt(5) | rd(5) | shamt(5) | funct(6)',
    }
  }

  // J-format (op = 2 or 3)
  if (op === 2 || op === 3) {
    const mnemonic = OP_TO_MNEMONIC[op]
    const addr26 = word & 0x3ffffff
    const byteAddr = (addr26 << 2) >>> 0
    const assembly = `${mnemonic} ${toHex32(byteAddr)}`
    const fields: EncodedField[] = [
      makeField('op', 6, op, `opcode (${mnemonic})`),
      makeField('address', 26, addr26, `26-bit word address → ${toHex32(byteAddr)}`),
    ]
    return {
      ok: true,
      format: 'J',
      mnemonic,
      assembly,
      binary,
      groupedBinary: groupBits(binary),
      hex,
      fields,
      note: 'J-Format: العنوان الفعلي = (PC+4)[31:28] : address(26) : 00 (بافتراض (PC+4)[31:28]=0000).',
    }
  }

  // I-format
  const mnemonic = OP_TO_MNEMONIC[op]
  if (!mnemonic) {
    return {
      ok: false,
      binary,
      groupedBinary: groupBits(binary),
      hex,
      error: `كود opcode = ${op} غير معروف في MIPS-32.`,
    }
  }

  const rs = (word >>> 21) & 0x1f
  const rt = (word >>> 16) & 0x1f
  const rawImm = word & 0xffff
  const signedImm = signExtend16(rawImm)
  const spec = SPECS[mnemonic]

  let assembly: string
  let displayImm = signedImm
  if (spec.kind === 'load' || spec.kind === 'store') {
    assembly = `${mnemonic} ${REG_NAMES[rt]}, ${signedImm}(${REG_NAMES[rs]})`
  } else if (spec.kind === 'branch') {
    assembly = `${mnemonic} ${REG_NAMES[rs]}, ${REG_NAMES[rt]}, ${signedImm}`
  } else if (spec.kind === 'lui') {
    displayImm = rawImm
    assembly = `lui ${REG_NAMES[rt]}, ${rawImm}`
  } else if (spec.kind === 'imm-unsigned') {
    displayImm = rawImm
    assembly = `${mnemonic} ${REG_NAMES[rt]}, ${REG_NAMES[rs]}, ${rawImm}`
  } else {
    assembly = `${mnemonic} ${REG_NAMES[rt]}, ${REG_NAMES[rs]}, ${signedImm}`
  }

  const fields: EncodedField[] = [
    makeField('op', 6, op, `opcode (${mnemonic})`),
    makeField('rs', 5, rs, spec.kind === 'load' || spec.kind === 'store' ? `base (${REG_NAMES[rs]})` : `rs (${REG_NAMES[rs]})`),
    makeField(
      'rt',
      5,
      rt,
      spec.kind === 'store'
        ? `source (${REG_NAMES[rt]})`
        : spec.kind === 'branch'
          ? `second reg (${REG_NAMES[rt]})`
          : `destination (${REG_NAMES[rt]})`,
    ),
    {
      name: 'imm',
      width: 16,
      value: displayImm,
      unsignedValue: rawImm,
      bits: toBin(rawImm, 16),
      hex: '0x' + rawImm.toString(16).toUpperCase().padStart(4, '0'),
      role: spec.kind === 'branch' ? 'signed word offset' : spec.kind === 'load' || spec.kind === 'store' ? 'signed byte offset' : '16-bit immediate',
    },
  ]

  return {
    ok: true,
    format: 'I',
    mnemonic,
    assembly,
    binary,
    groupedBinary: groupBits(binary),
    hex,
    fields,
    note:
      spec.kind === 'branch'
        ? `I-Format (Branch): الهدف = PC + 4 + (${signedImm} × 4) = PC + ${4 + signedImm * 4}`
        : 'I-Format: op(6) | rs(5) | rt(5) | immediate/offset(16)',
  }
}
