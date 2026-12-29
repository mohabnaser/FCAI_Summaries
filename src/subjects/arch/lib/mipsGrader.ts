import type { MipsExpectation } from '../types'
import {
  assemble,
  breakReservation,
  createInitialState,
  parseReg,
  step,
  toHex32,
} from './mips'

export interface MipsCheckMismatch {
  kind: 'register' | 'memory'
  target: string
  expected: number
  actual: number
}

export interface MipsCaseResult {
  name: string
  passed: boolean
  stepsExecuted: number
  timedOut: boolean
  contentionSimulated: boolean
  contentionTriggered: boolean
  mismatches: MipsCheckMismatch[]
  noteAr: string
}

export interface MipsGradeResult {
  passed: boolean
  scoreRatio: number
  assemblyError?: string
  opcodeIssues: string[]
  cases: MipsCaseResult[]
  summaryAr: string
}

const MAX_STEPS = 400
const BASE_ADDRESS = 0x00400000

function collectRawOpcodes(code: string): Set<string> {
  const ops = new Set<string>()
  for (const rawLine of code.split(/\r?\n/)) {
    let line = rawLine.split('#')[0].trim()
    if (!line || line.startsWith('.')) continue
    while (true) {
      const m = line.match(/^[A-Za-z_][A-Za-z0-9_]*:\s*(.*)$/)
      if (!m) break
      line = m[1].trim()
    }
    if (!line) continue
    const op = line.split(/\s+/)[0]?.toLowerCase()
    if (op) ops.add(op)
  }
  return ops
}

export function gradeMipsAssembly(code: string, spec: MipsExpectation): MipsGradeResult {
  const trimmed = code.trim()
  if (!trimmed) {
    return {
      passed: false,
      scoreRatio: 0,
      assemblyError: 'No MIPS code entered yet — write your instructions and click "Auto-Grade Code".',
      opcodeIssues: [],
      cases: [],
      summaryAr: 'No code to grade.',
    }
  }

  const assembled = assemble(code, BASE_ADDRESS)
  if (!assembled.ok || assembled.instructions.length === 0) {
    const errText =
      assembled.errors.length > 0
        ? assembled.errors.join(' | ')
        : 'No valid executable MIPS instructions found.'
    return {
      passed: false,
      scoreRatio: 0,
      assemblyError: errText,
      opcodeIssues: [],
      cases: [],
      summaryAr: `Assembly Error: ${errText}`,
    }
  }

  // Check required and forbidden opcodes across both raw source and assembled instructions
  const usedOps = new Set<string>([
    ...assembled.instructions.map((i) => i.op.toLowerCase()),
    ...collectRawOpcodes(code),
  ])

  const opcodeIssues: string[] = []
  for (const req of spec.requiredOpcodes ?? []) {
    const norm = req.toLowerCase()
    if (!usedOps.has(norm)) {
      opcodeIssues.push(`Missing required opcode: \`${req}\` is required for this question.`)
    }
  }
  for (const forb of spec.forbiddenOpcodes ?? []) {
    const norm = forb.toLowerCase()
    if (usedOps.has(norm)) {
      opcodeIssues.push(
        `Forbidden opcode used: \`${forb}\` is not allowed in this question (e.g., use \`ll\`/\`sc\` instead of \`lw\`/\`sw\` for atomic synchronization).`,
      )
    }
  }

  const cases: MipsCaseResult[] = []

  for (const tc of spec.testCases) {
    let state = createInitialState({
      initialRegisters: tc.initialRegisters,
      memory: tc.initialMemory,
      baseAddress: BASE_ADDRESS,
    })

    let contentionTriggered = false
    let scFailedThenRetried = false
    let sawScFailure = false

    while (!state.halted && state.stepCount < MAX_STEPS) {
      state = step(assembled, state)

      const stepSc = state.history[state.history.length - 1]?.scResult
      if (stepSc === 0) {
        sawScFailure = true
      } else if (sawScFailure && stepSc === 1) {
        scFailedThenRetried = true
      }

      // First time ll sets reservation bit (before next sc executes), break reservation ONCE!
      if (tc.simulateContention && !contentionTriggered && state.llReserved) {
        state = breakReservation(state)
        contentionTriggered = true
      }
    }

    const timedOut = !state.halted && state.stepCount >= MAX_STEPS
    const mismatches: MipsCheckMismatch[] = []

    if (tc.expectedRegisters) {
      for (const [regName, expectedVal] of Object.entries(tc.expectedRegisters)) {
        const regIdx = parseReg(regName)
        const actualVal = regIdx !== null ? state.regs[regIdx] : 0
        if ((actualVal | 0) !== (expectedVal | 0)) {
          mismatches.push({
            kind: 'register',
            target: regName,
            expected: expectedVal | 0,
            actual: actualVal | 0,
          })
        }
      }
    }

    if (tc.expectedMemory) {
      for (const [addrKey, expectedVal] of Object.entries(tc.expectedMemory)) {
        const addr = Number(addrKey) >>> 0
        const actualVal = (state.memory[addr] ?? 0) | 0
        if ((actualVal | 0) !== (expectedVal | 0)) {
          mismatches.push({
            kind: 'memory',
            target: toHex32(addr),
            expected: expectedVal | 0,
            actual: actualVal | 0,
          })
        }
      }
    }

    const contentionOk = !tc.simulateContention || (contentionTriggered && scFailedThenRetried)
    const passed = !timedOut && mismatches.length === 0 && contentionOk

    let noteAr: string
    if (timedOut) {
      noteAr = `Timed out after ${MAX_STEPS} steps — possible infinite loop. Check your loop exit condition or branch target.`
    } else if (tc.simulateContention && !contentionTriggered) {
      noteAr = '`ll` was never executed to reserve the address, so the Contention Retry Test could not run.'
    } else if (tc.simulateContention && !scFailedThenRetried) {
      noteAr =
        'When the reservation was invalidated (contention), the first `sc` failed and returned 0, but your code did not retry successfully. Ensure `beq $t0, $zero, again` loops back to `ll`.'
    } else if (mismatches.length > 0) {
      const first = mismatches[0]
      noteAr = `Mismatch in ${first.kind === 'register' ? `register ${first.target}` : `memory address ${first.target}`}: expected ${first.expected}, got ${first.actual}.`
    } else if (tc.simulateContention) {
      noteAr = `Contention Retry Test passed! Recovered from broken \`ll\` reservation and committed in ${state.stepCount} steps.`
    } else {
      noteAr = `Test case passed in ${state.stepCount} steps.`
    }

    cases.push({
      name: tc.name,
      passed,
      stepsExecuted: state.stepCount,
      timedOut,
      contentionSimulated: Boolean(tc.simulateContention),
      contentionTriggered,
      mismatches,
      noteAr,
    })
  }

  const passedCount = cases.filter((c) => c.passed).length
  const totalCases = cases.length
  const baseRatio = totalCases > 0 ? passedCount / totalCases : 1

  let scoreRatio = baseRatio
  let passed = totalCases > 0 && passedCount === totalCases && opcodeIssues.length === 0

  if (opcodeIssues.length > 0) {
    passed = false
    scoreRatio = Math.min(baseRatio * 0.5, 0.5)
  }

  let summaryAr: string
  if (passed) {
    const hasContention = cases.some((c) => c.contentionSimulated)
    summaryAr = hasContention
      ? `All test cases passed (${passedCount}/${totalCases}), including the Contention Retry Test!`
      : `All test cases passed! (${passedCount}/${totalCases})`
  } else if (opcodeIssues.length > 0) {
    summaryAr = `Instruction constraints violated (${passedCount}/${totalCases} test cases passed).`
  } else {
    summaryAr = `${passedCount} of ${totalCases} test cases passed — check the failed cases below.`
  }

  return {
    passed,
    scoreRatio,
    opcodeIssues,
    cases,
    summaryAr,
  }
}
