import type { SimProgram } from '../types'

const BASE = 0x10010000

export const SIM_PROGRAMS: SimProgram[] = [
  {
    id: 'midterm-2026-llsc',
    title: 'Midterm Nov 2026 Q1(a) — Atomic Update with ll/sc',
    badge: 'Midterm 2026 · 18 Marks',
    description:
      'الكود الفعلي لسؤال Midterm November 2026: بيعمل Atomic Read-Modify-Write على العنصر الثالث A[2] (عند Byte Offset 8 من Base Register $9) ويجمع عليه $12 باستخدام Load Linked (ll) و Store Conditional (sc). جرّب تشغّل زرار الـ Contention وشوف إزاي sc بتفشل أول مرة وترجّع 0 في $t0 فـ beq يعيد الـ Retry Loop لحد ما تنجح!',
    dataDescription:
      '$9 = 0x10010000 (base address of array A), $12 = 7. Memory: [10, 20, 30, 40]. Expected: A[2] becomes 37.',
    baseAddress: 0x00400000,
    supportsContention: true,
    initialRegisters: {
      $9: BASE,
      $12: 7,
    },
    memory: {
      [BASE]: 10,
      [BASE + 4]: 20,
      [BASE + 8]: 30,
      [BASE + 12]: 40,
    },
    code: `# CS331 Midterm Nov 14, 2026 — Q1(a): Atomic A[2] = A[2] + $12
# $9 = &A[0], $12 = 7, offset of 3rd element A[2] = 8 bytes
again:  ll   $t0, 8($9)        # Load linked A[2] into $t0 ($8)
        add  $t0, $t0, $12     # $t0 = A[2] + $12
        sc   $t0, 8($9)        # Store conditional; $t0 = 1 (ok) or 0 (fail)
        beq  $t0, $zero, again # Retry loop if contention invalidated reservation`,
  },
  {
    id: 'final-2011-shift',
    title: 'Final 2011 Q1 — Array Shift Loop z[i] = z[i+1]',
    badge: 'Final 2011 · 30 Marks',
    description:
      'نمط Final 2011 الكامل: بيحسب عنوان `&z[i]` مرة واحدة بـ `sll` (ضرب في 4) + `add`، وبعدها بيقرأ `z[i+1]` من Byte Offset `4($t1)` ويكتبها في `0($t1)` ويزوّد الـ Loop Counter `i`.',
    dataDescription:
      '$s1 = 4 (n), $s2 = 0x10010000. Memory: [10, 20, 30, 40, 50] → becomes [20, 30, 40, 50, 50].',
    baseAddress: 0x00400000,
    initialRegisters: {
      $s0: 0,
      $s1: 4,
      $s2: BASE,
    },
    memory: {
      [BASE]: 10,
      [BASE + 4]: 20,
      [BASE + 8]: 30,
      [BASE + 12]: 40,
      [BASE + 16]: 50,
    },
    code: `# Final 2011 Q1: for (i = 0; i < n; i++) z[i] = z[i + 1];
        add  $s0, $zero, $zero # i = 0
Loop:   slt  $t0, $s0, $s1     # $t0 = (i < n)
        beq  $t0, $zero, Exit  # exit when i >= n
        sll  $t1, $s0, 2       # $t1 = 4 * i
        add  $t1, $t1, $s2     # $t1 = &z[i]
        lw   $t2, 4($t1)       # $t2 = z[i + 1]
        sw   $t2, 0($t1)       # z[i] = $t2
        addi $s0, $s0, 1       # i++
        j    Loop
Exit:   add  $t3, $zero, $zero`,
  },
  {
    id: 'final-2017-inc1',
    title: 'Final 2017 Q2 — increment1 (Array Indexing)',
    badge: 'Final 2017 · Index',
    description:
      'النسخة الأولى باستخدام Array Indexing (`array[i]`): بتنفّذ `sll` + `add` جوه الـ Loop في كل Iteration عشان تحسب الـ Byte Address. راقب الـ Dynamic Instruction Count وقارنه مع نسخة الـ Pointer (`increment2`)!',
    dataDescription:
      '$a0 = 0x10010000, $a1 = 4 (size). Memory: [1, 2, 3, 4] → becomes [2, 3, 4, 5]. Dynamic instructions executed: 40.',
    baseAddress: 0x00400000,
    initialRegisters: {
      $a0: BASE,
      $a1: 4,
    },
    memory: {
      [BASE]: 1,
      [BASE + 4]: 2,
      [BASE + 8]: 3,
      [BASE + 12]: 4,
    },
    code: `# Final 2017 Q2 — increment1 (Array Indexing)
        add  $t0, $zero, $zero # i = 0
Loop1:  slt  $t1, $t0, $a1     # i < size?
        beq  $t1, $zero, Done1
        sll  $t2, $t0, 2       # 4 * i (recomputed every iteration!)
        add  $t2, $a0, $t2     # &array[i]
        lw   $t3, 0($t2)
        addi $t3, $t3, 1
        sw   $t3, 0($t2)
        addi $t0, $t0, 1       # i++
        j    Loop1
Done1:  add  $t4, $zero, $zero`,
  },
  {
    id: 'final-2017-inc2',
    title: 'Final 2017 Q2 — increment2 (Pointer Walk)',
    badge: 'Final 2017 · Pointer',
    description:
      'النسخة الثانية باستخدام Pointer Walk (`*p`): بتحسب الـ End Address مرة واحدة برا الـ Loop وبتزوّد الـ Pointer بـ +4 bytes وتقارن الـ Addresses بـ `sltu` — لاحظ إنها بتخلّص بـ Dynamic Instruction Count أقل من `increment1`!',
    dataDescription:
      '$a0 = 0x10010000, $a1 = 4 (size). Memory: [1, 2, 3, 4] → becomes [2, 3, 4, 5]. Dynamic instructions executed: 34.',
    baseAddress: 0x00400000,
    initialRegisters: {
      $a0: BASE,
      $a1: 4,
    },
    memory: {
      [BASE]: 1,
      [BASE + 4]: 2,
      [BASE + 8]: 3,
      [BASE + 12]: 4,
    },
    code: `# Final 2017 Q2 — increment2 (Pointer Walk — fewer loop instructions!)
        sll  $t1, $a1, 2       # size * 4 (computed ONCE outside loop)
        add  $t1, $a0, $t1     # end = &array[size]
        add  $t0, $a0, $zero   # p = &array[0]
Loop2:  sltu $t2, $t0, $t1     # p < end? (unsigned address compare)
        beq  $t2, $zero, Done2
        lw   $t3, 0($t0)
        addi $t3, $t3, 1
        sw   $t3, 0($t0)
        addi $t0, $t0, 4       # p++ (+4 bytes)
        j    Loop2
Done2:  add  $t4, $zero, $zero`,
  },
  {
    id: 'array-sum',
    title: 'Array Sum Loop (Final 2016 Q3 Locality Pattern)',
    badge: 'Final 2016 · Locality',
    description:
      'بيجمع 5 عناصر متتالية من Memory في Register $s0 وبيستغل Spatial Locality و Temporal Locality. تابع إزاي Register $t1 بيتحرك على Byte Address كل عنصر و $s0 بيزيد لحد ما يوصل 150.',
    dataDescription:
      '$s2 = 5 (N), $s3 = 0x10010000. Memory: [10, 20, 30, 40, 50]. Expected: $s0 = 150.',
    baseAddress: 0x00400000,
    initialRegisters: {
      $s0: 0,
      $s1: 0,
      $s2: 5,
      $s3: BASE,
    },
    memory: {
      [BASE]: 10,
      [BASE + 4]: 20,
      [BASE + 8]: 30,
      [BASE + 12]: 40,
      [BASE + 16]: 50,
    },
    code: `# sum = 0; for (i = 0; i < 5; i++) sum += A[i];
        add  $s0, $zero, $zero # sum = 0
        add  $s1, $zero, $zero # i = 0
Loop:   slt  $t0, $s1, $s2     # i < 5?
        beq  $t0, $zero, Exit
        sll  $t1, $s1, 2       # 4 * i
        add  $t1, $t1, $s3     # &A[i]
        lw   $t2, 0($t1)       # A[i]
        add  $s0, $s0, $t2     # sum += A[i]
        addi $s1, $s1, 1       # i++
        j    Loop
Exit:   add  $t3, $s0, $zero   # final sum in $s0 & $t3 = 150`,
  },
  {
    id: 'bitfield-mask',
    title: 'Bitfield Extract & Merge (srl / andi / ori)',
    badge: 'Ch 2 §2.6 · Bitwise',
    description:
      'بيستخرج الـ Byte التاني [15:8] من الـ 32-bit Word اللي قيمتها 0x1234AB78 باستخدام Shift Right Logical (`srl`) و Bit Mask (`andi 0xFF` مع Zero Extension)، وبعدها يدمجه مع الـ Upper Byte `0x5500` بـ `ori` عشان يطلّع `0x55AB`.',
    dataDescription:
      '$t0 = 0x1234AB78. Expected: $t1 = 0xAB (171), $t2 = 0x55AB (21931).',
    baseAddress: 0x00400000,
    initialRegisters: {
      $t0: 0x1234ab78,
    },
    memory: {},
    code: `# Extract bits [15:8] from $t0 (0x1234AB78) and combine with 0x5500
        srl  $t1, $t0, 8       # shift right 8 -> 0x001234AB
        andi $t1, $t1, 0xFF    # mask lower 8 bits -> $t1 = 0x000000AB (171)
        ori  $t2, $t1, 0x5500  # insert upper byte 0x55 -> $t2 = 0x000055AB (21931)`,
  },
]
