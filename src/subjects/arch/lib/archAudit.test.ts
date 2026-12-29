import { describe, expect, it } from 'vitest'
import type { MachineCodeExpectation } from '../types'
import { ALL_LESSONS } from '../data/chapters'
import { gradeMachineCodeFields, gradeNumeric } from './grade'
import { assemble, encodeInstruction, encodeProgram } from './mips'

describe('ARCH content & pedagogy integrity', () => {
  it('contains all 28 lessons across Chapters 1, 2, 4, and 5 with unique IDs and zero broken anchors', () => {
    expect(ALL_LESSONS.length).toBe(28)
    const chaptersPresent = new Set(ALL_LESSONS.map((l) => l.chapter))
    expect([...chaptersPresent].sort((a, b) => a - b)).toEqual([1, 2, 4, 5])
    const lessonIds = new Set<string>()
    const quizIds = new Set<string>()

    for (const lesson of ALL_LESSONS) {
      expect(lessonIds.has(lesson.id)).toBe(false)
      lessonIds.add(lesson.id)

      const blockIds = new Set(lesson.blocks.map((b) => b.id).filter(Boolean))
      for (const anchor of lesson.anchors) {
        expect(blockIds.has(anchor.id), `Broken anchor ${anchor.id} in ${lesson.id}`).toBe(true)
      }

      for (const q of lesson.quiz) {
        expect(quizIds.has(q.id), `Duplicate quiz ID ${q.id}`).toBe(false)
        quizIds.add(q.id)
      }
    }
  })

  it('has zero "المعنى بالبلدي" boilerplate across all lessons', () => {
    for (const lesson of ALL_LESSONS) {
      const serialized = JSON.stringify(lesson)
      expect(serialized, `Boilerplate found in ${lesson.id}`).not.toContain('بالبلدي')
    }
  })

  it('has valid MCQ answers with balanced option-index distribution across A/B/C/D', () => {
    const counts = [0, 0, 0, 0]
    for (const lesson of ALL_LESSONS) {
      for (const q of lesson.quiz) {
        if (q.type !== 'mcq') continue
        expect(q.options && q.options.length === 4, `MCQ ${q.id} should have 4 options`).toBe(true)
        const idx =
          typeof q.answer === 'number'
            ? q.answer
            : q.options!.indexOf(String(q.answer))
        expect(idx, `Invalid MCQ answer in ${q.id}`).toBeGreaterThanOrEqual(0)
        expect(idx, `Out-of-range MCQ answer in ${q.id}`).toBeLessThan(4)
        counts[idx]++
      }
    }
    for (let i = 0; i < 4; i++) {
      expect(counts[i], `Option index ${i} should be well represented`).toBeGreaterThanOrEqual(6)
    }
  })
})

describe('ARCH grading & MIPS engine regression fixes', () => {
  it('converts SI units properly in gradeNumeric (rejects 8 MHz for 8 GHz, accepts 8000 MHz)', () => {
    const wrongScale = gradeNumeric('8 MHz', 8, { unit: 'GHz', tolerance: 0.05 })
    expect(wrongScale.ok).toBe(false)

    const converted = gradeNumeric('8000 MHz', 8, { unit: 'GHz', tolerance: 0.05 })
    expect(converted.ok).toBe(true)

    const msToSec = gradeNumeric('314.6 ms', 0.315, { unit: 's', tolerance: 0.01 })
    expect(msToSec.ok).toBe(true)
  })

  it('penalizes wrong final 32-bit hex and rejects out-of-range field hex values', () => {
    const spec: MachineCodeExpectation = {
      format: 'I',
      instruction: 'beq $t0, $zero, -4',
      fields: [
        { name: 'op', bits: 6, expectedDecimal: 4 },
        { name: 'rs', bits: 5, expectedDecimal: 8 },
        { name: 'rt', bits: 5, expectedDecimal: 0 },
        { name: 'imm', bits: 16, expectedDecimal: -4, signed: true },
      ],
      expectedHex: '0x1100FFFC',
    }

    const badHex = gradeMachineCodeFields({ op: '4', rs: '8', rt: '0', imm: '-4' }, spec, '0xDEADBEEF')
    expect(badHex.ok).toBe(false)
    expect(badHex.earnedRatio).toBeLessThan(1)

    const overflowField = gradeMachineCodeFields({ op: '0xFF04', rs: '8', rt: '0', imm: '-4' }, spec, '0x1100FFFC')
    expect(overflowField.ok).toBe(false)
    expect(overflowField.fields[0].ok).toBe(false)
  })

  it('encodes J-format word index 0x00100004 without double-dividing and allows andi with -1', () => {
    const jWord = encodeInstruction('j 0x00100004')
    expect(jWord.ok).toBe(true)
    if (jWord.ok) {
      expect(jWord.hex).toBe('0x08100004')
    }

    const jByte = encodeInstruction('j 0x00400034')
    expect(jByte.ok).toBe(true)
    if (jByte.ok) {
      expect(jByte.hex).toBe('0x0810000D')
    }

    const andiNeg = encodeInstruction('andi $t2, $t2, -1')
    expect(andiNeg.ok).toBe(true)
    if (andiNeg.ok) {
      expect(andiNeg.hex).toBe('0x314AFFFF')
    }

    const asmAndi = assemble('andi $t2, $t2, -1')
    expect(asmAndi.ok).toBe(true)

    const badProg = encodeProgram('foo $t0, $t1, $t2')
    expect(badProg.length).toBeGreaterThan(0)
    expect(badProg.some((row) => Boolean(row.error))).toBe(true)
  })
})
