import type { PastExam } from '../../types'

export const exam2013: PastExam = {
  id: 'final-2013',
  year: 2013,
  kind: 'final',
  title: 'Fall 2012 Final (Dec 30, 2012) — CS322 Computer Architecture',
  courseCode: 'CS322',
  date: 'Sunday, December 30, 2012',
  duration: '2 hours',
  totalMarks: 60,
  instructor: 'Dr. Ahmed Shawky Moussa',
  file: '2013.pdf',
  highlight: 'Heavy Ch 1–2 paper: two Amdahl’s Law problems + CPU performance formula completion + lw $v0, 4($v1) encoding + MIPS bug hunting',
  notes: [
    'Printed Total Marks: 60, while visible question marks sum to 15 + 10 + 15 + 12 + 12 = 64 (as printed on the original paper).',
    'Questions Q1, Q2, Q3, and Q4 are 100% in scope (52 full marks from Chapters 1–2).',
    'Question Q5 is partial scope: analyzing the array loop and spotting the $7 register-clobbering bug are fully in scope (§2.7), while only the jr $31 return instruction belongs to §2.8.',
  ],
  questions: [
    {
      id: '2013-q1',
      year: 2013,
      examTag: 'Final 2013',
      label: 'Q1',
      marks: 15,
      scope: 'in',
      topic: 'ch1-amdahl',
      prompt:
        'A programmer was able to write 40% of his program code in parallel. If the program runs on a Blue Gene with 2048 processors:\n(a) What is the limit of the speedup gained by the parallelization?\n(b) What if we add one rack to the Blue Gene to have 4096 processors?\n(c) What if the processors return to 2048 but the programmer parallelizes 60% of the code? [15 marks]\n\n(Enter the speedup in part (a) — theoretical ceiling 1.6667× or actual at 2048 cores 1.6661× — then review parts (a), (b), and (c) in full.)',
      questionType: 'numeric',
      answer: 1.6667,
      tolerance: 0.02,
      unit: '×',
      expectFormat: 'decimal',
      accept: ['1.6667', '1.67', '1.6661', '1.666'],
      diagnoseWrong: [
        {
          value: 2.5,
          tolerance: 0.05,
          message: 'خلي بالك! `2.5×` ده الـ Speedup Ceiling لما Parallelizable Fraction `f = 60%` (الجزء c)! في (a) الـ `f = 40%` يعني الـ Sequential Fraction `60%` والسقف `1/0.6 = 1.6667×`.',
        },
        {
          value: 66.67,
          tolerance: 0.5,
          message: 'دي الـ `% Speedup`؛ المطلوب هنا الـ Speedup Factor نفسه وهو `1.6667×`.',
        },
      ],
      modelAnswer:
        '(a) With f = 0.40 and n = 2048:\n  Actual speedup S = 1 / (0.60 + 0.40 / 2048) = 1.6661×.\n  Theoretical speedup limit (n → ∞) = 1 / (1 − 0.40) = 1 / 0.60 = 1.6667×.\n\n(b) With f = 0.40 and n = 4096:\n  S = 1 / (0.60 + 0.40 / 4096) = 1.6664×.\n  Doubling the processors adds only ~0.0003× (virtually zero gain) because the 60% sequential fraction dominates.\n\n(c) With f = 0.60 and n = 2048:\n  S = 1 / (0.40 + 0.60 / 2048) = 2.4982× (theoretical ceiling rises to 1 / 0.40 = 2.5×).\n  Conclusion: Improving software parallelism (f: 40% → 60%) yields a far bigger gain than doubling the hardware cores!',
      answerAr:
        '(a) الـ Parallelizable Fraction `f = 0.40`، يعني الـ Sequential Fraction `0.60`: عند `n = 2048` processors بيطلع `S = 1/(0.60 + 0.40/2048) = 1.6661×`، والـ Theoretical Speedup Ceiling هو `1/0.60 = 1.6667×`.\n(b) لما نضاعف الـ Processors لـ `4096`: `S = 1/(0.60 + 0.40/4096) = 1.6664×` — فرق شبه صفر (`~0.0003×`) لأن الـ 60% Sequential خنقت الأداء!\n(c) لما نحسّن الـ Software Parallelism لـ `f = 60%` على `2048` processors بس: `S = 1/(0.40 + 0.60/2048) = 2.498×` (والسقف طلع لـ `2.5×`). الدرس: تحسين الـ Software Parallelism أهم بكتير من مجرد شراء Hardware Cores أكتر!',
      steps: [
        {
          title: '1. Part (a): f = 0.40, n = 2048, and Speedup Ceiling',
          detail: 'الـ Sequential Fraction (`0.60`) بيحكم الـ Speedup Ceiling عند `1.6667×`، وعند `2048` processors بنكون وصلنا للسقف تقريباً:',
          latex: 'S_{2048} = \\frac{1}{0.60 + \\frac{0.40}{2048}} = 1.6661\\times, \\qquad S_{\\infty} = \\frac{1}{0.60} = 1.6667\\times',
        },
        {
          title: '2. Part (b): Doubling Processors to n = 4096',
          detail: 'إضافة Rack كاملة ضاعفت تكلفة الـ Hardware تقريباً من غير أي Speedup يُذكر:',
          latex: 'S_{4096} = \\frac{1}{0.60 + \\frac{0.40}{4096}} = 1.6664\\times',
        },
        {
          title: '3. Part (c): Raising Software Parallelism to f = 0.60 at n = 2048',
          detail: 'مجرد تقليل الـ Sequential Fraction من `60%` لـ `40%` نطّط الـ Speedup بنسبة 50% زيادة:',
          latex: 'S = \\frac{1}{0.40 + \\frac{0.60}{2048}} = 2.498\\times \\quad (S_{\\infty} = 2.5\\times)',
        },
      ],
      pitfalls:
        'أوعى تتلخبط بين `f` و `(1 − f)`: لما `f = 0.40` الـ Speedup Ceiling هو `1/0.60 = 1.6667×` (مش `1/0.40 = 2.5×`)!',
      sourceNote: 'Fall 2012 Final (Dec 30, 2012) — Q1 [15 marks] · P&H 5th Ed §1.10.',
    },
    {
      id: '2013-q2',
      year: 2013,
      examTag: 'Final 2013',
      label: 'Q2',
      marks: 10,
      scope: 'in',
      topic: 'ch1-amdahl',
      prompt:
        'You realized that 90% of your computer work is doing floating point arithmetic. A company proposes to make the floating point operations on your machine 1000 times faster for making your machine 100 times the price of your system. Would you agree? Justify your answer. [10 marks]\n\n(Compute the overall speedup factor S first to justify your decision numerically.)',
      questionType: 'numeric',
      answer: 9.91,
      tolerance: 0.1,
      unit: '×',
      expectFormat: 'decimal',
      diagnoseWrong: [
        {
          value: 1000,
          tolerance: 1,
          message: '`1000×` ده تسريع الـ Floating-Point Unit لوحدها مش الجهاز كله! طبّق Amdahl’s Law مع 10% Unaffected Fraction.',
        },
        {
          value: 10,
          tolerance: 0.05,
          message: '`10×` ده الـ Speedup Ceiling عند `s → ∞`! عند `s = 1000` القيمة الدقيقة هي `1/(0.1 + 0.9/1000) = 9.91×`.',
        },
      ],
      modelAnswer:
        'NO, I would NOT agree.\n\nBy Amdahl’s Law with f = 0.90 and s = 1000:\n  S = 1 / ((1 − 0.90) + 0.90 / 1000) = 1 / (0.10 + 0.0009) = 1 / 0.1009 = 9.91×.\n\nEven with an infinitely fast floating-point unit (s → ∞), the maximum possible speedup is strictly capped at 1 / 0.10 = 10× due to the unenhanced 10%. Paying 100× the price for less than 10× speedup (a 10× worse performance-per-dollar ratio) is a terrible investment.',
      answerAr:
        'لأ (NO)، أرفض العرض تماماً!\nبتطبيق Amdahl’s Law مع `f = 0.90` و `s = 1000`، الـ Unaffected Fraction = `10%` (`0.10`). فالـ Overall Speedup = `1 / (0.10 + 0.90/1000) = 1 / 0.1009 = 9.91×` بس! وحتى لو الـ Floating-Point بقى أسرع ما لا نهاية، الـ Speedup Ceiling المطلق هو `10×`. مستحيل تدفع `100×` السعر عشان تاخد أقل من `10×` Performance (نسبة Performance/Price نزلت للعُشر)!',
      steps: [
        {
          title: '1. Apply Amdahl’s Law',
          detail: 'الـ Enhanced Fraction هو `f = 0.90` بـ `s = 1000`، والـ Unaffected Fraction هو `1 − f = 0.10`:',
          latex: 'S = \\frac{1}{0.10 + \\frac{0.90}{1000}} = \\frac{1}{0.1009} = 9.91\\times',
        },
        {
          title: '2. Speedup Ceiling & Cost-Performance Justification',
          detail:
            'الـ Speedup Ceiling = `1 / 0.10 = 10×`. السعر زاد `100×` بينما الـ Performance زاد `9.91×` بس (الـ Performance-per-Dollar نزل لـ 1/10) ← القرار: NO.',
        },
      ],
      pitfalls:
        'إنك تكتب "No" من غير ما تحسب `9.91×` والسقف `10×` هيضيّع معظم الدرجات؛ والانخداع بإن 90% نسبة كبيرة فـ `1000×` يستاهل `100×` سعر هو فخ Amdahl’s Law الكلاسيكي!',
      sourceNote: 'Fall 2012 Final (Dec 30, 2012) — Q2 [10 marks] · P&H 5th Ed §1.10.',
    },
    {
      id: '2013-q3',
      year: 2013,
      examTag: 'Final 2013',
      label: 'Q3',
      marks: 15,
      scope: 'in',
      topic: 'ch1-performance',
      prompt:
        'Consider the following parameters:\n  Ec = execution time in cycles/program\n  Es = execution time in secs/program\n  Ps = performance rate in instructions/sec\n  CT = cycle time in sec/cycle\n  CR = clock rate in cycle/sec\n  I  = instructions/program\n  CPI = average cycles per instruction\n\nComplete the following formulas with the appropriate parameter (or show that it is not possible):\n  1) Es = _____ × CPI × CT\n  2) _____ = I × CPI\n  3) Ps = _____ × CR   [15 marks]',
      questionType: 'rubric',
      rubric: [
        { id: '2013-q3-r1', label: 'Formula 1: Es = I × CPI × CT (with dimensional analysis confirming secs/program)', marks: 5 },
        { id: '2013-q3-r2', label: 'Formula 2: Ec = I × CPI (with dimensional analysis confirming cycles/program)', marks: 5 },
        { id: '2013-q3-r3', label: 'Formula 3: Ps = (1 / CPI) × CR (i.e., IPC × CR, confirming instructions/sec)', marks: 5 },
      ],
      modelAnswer:
        '1) Es = I × CPI × CT\n   Unit check: (instructions/program) × (cycles/instruction) × (sec/cycle) = secs/program ✓\n\n2) Ec = I × CPI\n   Unit check: (instructions/program) × (cycles/instruction) = cycles/program ✓\n\n3) Ps = (1 / CPI) × CR\n   Unit check: (instructions/cycle) × (cycles/sec) = instructions/sec ✓',
      answerAr:
        'سؤال مضمون بـ 15 درجة لو عملت Dimensional Analysis (فحص الوحدات)!\n(1) `Es = I × CPI × CT` — الوحدات بتختصر لـ `secs/program`.\n(2) `Ec = I × CPI` — إجمالي الـ Clock Cycles للبرنامج (`cycles/program`).\n(3) `Ps = (1/CPI) × CR` — لأن `CR` (Clock Rate) هي `cycles/sec`، فلو ضربناها في `1/CPI` (اللي هي `IPC = instructions/cycle`) بتختصر `cycles` ويتبقى `instructions/sec`!',
      steps: [
        {
          title: '1. Formula 1: Execution Time in Seconds (Es)',
          detail: 'الـ Execution Time بالثواني = Instruction Count (`I`) × `CPI` × Clock Cycle Time (`CT`):',
          latex: 'E_s = I \\times CPI \\times CT',
        },
        {
          title: '2. Formula 2: Execution Time in Clock Cycles (Ec)',
          detail: 'إجمالي الـ Clock Cycles للبرنامج = `I × CPI`:',
          latex: 'E_c = I \\times CPI',
        },
        {
          title: '3. Formula 3: Performance Rate in Instructions/Sec (Ps)',
          detail: 'مقلوب الـ `CPI` هو `IPC` (`instructions/cycle`) ولما نضربه في الـ Clock Rate `CR` (`cycles/sec`) يطلّع `instructions/sec`:',
          latex: 'P_s = \\frac{1}{CPI} \\times CR',
        },
      ],
      pitfalls:
        'أشهر غلطة في المعادلة التالتة إنك تكتب `CPI` بدل `(1 / CPI)`! دايماً اعمل Unit Check: `(cycles/instr) × (cycles/sec)` مبتختصرش، بينما `(instr/cycle) × (cycles/sec) = instr/sec`!',
      sourceNote: 'Fall 2012 Final (Dec 30, 2012) — Q3 [15 marks] · P&H 5th Ed §1.6.',
    },
    {
      id: '2013-q4',
      year: 2013,
      examTag: 'Final 2013',
      label: 'Q4',
      marks: 12,
      scope: 'in',
      topic: 'ch2-encoding',
      prompt:
        'Encode the following instruction in machine code separating the coding of each field:\n\nlw $v0, 4($v1)\n\n[12 marks]',
      code: 'lw $v0, 4($v1)',
      language: 'mips',
      questionType: 'machinecode',
      machineCode: {
        format: 'I',
        instruction: 'lw $v0, 4($v1)',
        fields: [
          { name: 'op', bits: 6, expectedDecimal: 35, hint: 'lw opcode' },
          { name: 'rs', bits: 5, expectedDecimal: 3, hint: 'base reg ($v1)' },
          { name: 'rt', bits: 5, expectedDecimal: 2, hint: 'dest reg ($v0)' },
          { name: 'imm', bits: 16, expectedDecimal: 4, signed: true, hint: 'byte offset' },
        ],
        expectedHex: '0x8C620004',
      },
      modelAnswer:
        'lw is I-format [op (6) | rs (5) | rt (5) | imm (16)]:\n  op  = 35 (0x23) → 100011\n  rs  = $v1 = 3   → 00011  (base register inside parentheses!)\n  rt  = $v0 = 2   → 00010  (destination register)\n  imm = 4         → 0000000000000100\n\nSeparated binary: 100011 | 00011 | 00010 | 0000000000000100\nHexadecimal:      0x8C620004\nUnsigned decimal: 2,355,232,772',
      answerAr:
        'التعليمة `lw` بتتبع I-format: `op = 35` (`100011`)، و `rs = $v1 = 3` (الـ Base Register اللي جوه القوسين: `00011`)، و `rt = $v0 = 2` (الـ Destination Register: `00010`)، و `imm = 4` (`0000000000000100`). بنجمّع كل 4 bits للـ Hex: `1000 1100 0110 0010 0000 0000 0000 0100 = 0x8C620004`.',
      steps: [
        {
          title: '1. Identify Instruction Format and Register Numbers',
          detail: 'التعليمة `lw` هي I-format (`op = 35`). من جدول الـ Registers: `$v0 = 2` و `$v1 = 3`. وفي Memory Instructions: `rs` هو الـ Base Register (`$v1 = 3`) و `rt` هو الـ Destination Register (`$v0 = 2`).',
        },
        {
          title: '2. Convert Each Field to Binary (Separated Fields)',
          detail: 'كل Field بعرضه المحدد (`6, 5, 5, 16`):',
          table: {
            headers: ['Field', 'Width', 'Decimal', 'Binary'],
            rows: [
              ['op', '6 bits', '35', '100011'],
              ['rs ($v1)', '5 bits', '3', '00011'],
              ['rt ($v0)', '5 bits', '2', '00010'],
              ['imm', '16 bits', '4', '0000000000000100'],
            ],
          },
        },
        {
          title: '3. Group Into 4-bit Nibbles for Hex',
          detail: 'بنعيد تقسيم الـ 32 bits لـ 8 مجموعات من 4 bits:',
          latex: '1000\\ 1100\\ 0110\\ 0010\\ 0000\\ 0000\\ 0000\\ 0100_2 = \\text{0x8C620004}',
        },
      ],
      pitfalls:
        'الفخ الوحيد القاتل (12 درجة!): عكس `rs` و `rt` وحط `$v0` في `rs` و `$v1` في `rt` بيطلعلك `0x8C430004` وده غلط! افتكر دايماً: الـ Register اللي جوه القوسين `offset(rs)` هو دايماً `rs`!',
      sourceNote: 'Fall 2012 Final (Dec 30, 2012) — Q4 [12 marks] · P&H 5th Ed §2.5.',
    },
    {
      id: '2013-q5',
      year: 2013,
      examTag: 'Final 2013',
      label: 'Q5',
      marks: 12,
      scope: 'partial',
      scopeReason: 'Partial scope — MIPS loop reverse analysis & debugging (§2.7, in scope) plus jr $31 return (§2.8, out of scope)',
      topic: 'ch2-decisions-loops',
      prompt:
        'Compare the two MIPS code listings (which count how many elements of array z[0..n−1] are less than m and store the count in s). Identify the bugs in Listing 1 and explain how Listing 2 fixes them. [12 marks]',
      code: `# === Listing 1 (Buggy) ===
funct:  addi  $2, $0, 0      # s = 0
        addi  $3, $0, 0      # i = 0
        add   $4, $0, $9     # $4 = &z[0]
again:  slt   $7, $3, $8     # BUG 1: overwrites $7 (which held m!)
        beq   $7, $0, endit
        lw    $5, 0($4)      # $5 = z[i]
        slt   $11, $5, $7    # compares z[i] < $7 (= 1, NOT m!)
        addu  $2, $2, $11    # s += (z[i] < $7)
        addiu $4, $4, 4      # pointer += 4
        addi  $3, $3, 1      # i++
        j     again
endit:  jr    $31            # BUG 2: never stores $2 into memory at ($10)!

# === Listing 2 (Fixed: m in $13, n in $8, &z[0] in $9, &s in $10) ===
funct:  addi  $2, $0, 0
        addi  $3, $0, 0
        add   $4, $0, $9
again:  slt   $7, $3, $8     # $7 is now safely free as loop condition temp
        beq   $7, $0, wha
        lw    $5, 0($4)
        slt   $11, $5, $13   # FIX 1: compares z[i] < m ($13 preserved!)
        addu  $2, $2, $11
        addiu $4, $4, 4
        addi  $3, $3, 1
        j     again
wha:    sw    $2, 0($10)     # FIX 2: write result s to memory address in $10
        jr    $31`,
      language: 'mips',
      questionType: 'rubric',
      rubric: [
        { id: '2013-q5-r1', label: 'Identify the code’s exact purpose: counts elements in array z[0..n−1] less than m and stores the count in s', marks: 4 },
        { id: '2013-q5-r2', label: 'Spot Bug 1 (Register Clobbering): slt $7, $3, $8 overwrites m in $7 with 1, corrupting the comparison z[i] < m', marks: 4 },
        { id: '2013-q5-r3', label: 'Spot Bug 2 & explain Listing 2 fixes: move m to $13 and add sw $2, 0($10) before jr $31', marks: 4 },
      ],
      modelAnswer:
        'Function purpose: Counts how many elements in integer array z[0..n−1] satisfy z[i] < m, and stores the resulting count into s.\n\nTwo critical bugs in Listing 1:\n1. Register clobbering bug: `slt $7, $3, $8` writes the boolean loop test (0 or 1) into `$7`, overwriting `m`! Then `slt $11, $5, $7` erroneously tests `z[i] < 1` instead of `z[i] < m`!\n2. Missing memory store: Listing 1 returns via `jr $31` without ever writing the final count `$2` to the address of `s` in `$10`.\n\nHow Listing 2 fixes both bugs:\n1. Moves input `m` to register `$13` and changes the comparison to `slt $11, $5, $13`, leaving `$7` free as a temporary for `i < n`.\n2. Adds `wha: sw $2, 0($10)` right before `jr $31` to write the result into `s`.',
      answerAr:
        'الكود بيعدّ كام عنصر في Array `z[0..n−1]` أصغر من `m` ويخزّن العدد في المتغير `s`.\nفي Listing 1 في 2 Bugs قاتلين:\n(1) Register Clobbering (تدمير قيمة Register): التعليمة `slt $7, $3, $8` بتكتب نتيجة شرط الـ Loop (`1`) جوه `$7` فبتمسح قيمة `m`! وعشان كده التعليمة اللي بعدها `slt $11, $5, $7` بتقارن `z[i] < 1` بدل `z[i] < m`!\n(2) Missing Store (`sw`): بيرجع على طول بـ `jr $31` من غير ما يكتب الناتج اللي في `$2` جوه Memory عند عنوان `s` اللي في `$10`.\nوفي Listing 2 اتصلحوا الاتنين بنقل `m` لـ `$13` (`slt $11, $5, $13`) وإضافة `sw $2, 0($10)` قبل الـ Return.',
      steps: [
        {
          title: '1. Trace the Loop Variables (§2.7 In-Scope)',
          detail: 'الـ Registers هنا: `$2` = العداد `s`، `$3` = الـ Index `i`، `$4` = Pointer بيتحرك بـ `+4 bytes` على عناصر `z`، و `$8 = n`.',
        },
        {
          title: '2. Spot the $7 Register-Clobbering Bug in Listing 1',
          detail: 'أول ما تتنفّذ `slt $7, $3, $8`، قيمة `$7` بتبقى `1` طول ما `i < n`، فقيمة `m` الأصلية بتتمسح، والاختبار اللي بعده `slt $11, $5, $7` بيعد العناصر اللي `< 1` بس!',
        },
        {
          title: '3. Verify Both Fixes in Listing 2',
          detail: 'نقل `m` لـ `$13` بيحافظ عليها طول الـ Loop، وإضافة `sw $2, 0($10)` عند label `wha:` بتحفظ الناتج في Memory قبل `jr $31`.',
        },
      ],
      pitfalls:
        'طلاب كتير بياخدوا بالهم بس من غياب `sw $2, 0($10)` وبينسوا الـ Bug الأذكى وهو الـ Register Clobbering على `$7` بسبب `slt $7, $3, $8`!',
      sourceNote: 'Fall 2012 Final (Dec 30, 2012) — Q5 [12 marks] · Partial scope (§2.7 loop in scope; jr $31 is §2.8).',
    },
  ],
}

export const exam2014: PastExam = {
  id: 'final-2014',
  year: 2014,
  kind: 'final',
  title: 'Fall 2013 Final (Jan 5, 2014) — CS322 Computer Architecture',
  courseCode: 'CS322',
  date: 'Sunday, 5 January 2014',
  duration: '2 hours',
  totalMarks: 60,
  instructor: 'Dr. Ahmed Shawky Moussa',
  file: '2014.pdf',
  highlight: 'Classic Locality C program (Q1 — 15m) + Ch 4 Single-Cycle vs Pipelined Execution unlocked (Q4 — 15/20m in scope!)',
  notes: [
    'Printed paper total is 60 marks while Q1–Q5 sum to 65 marks (15 + 15 + 10 + 20 + 5 = 65; likely bonus or grading cap on the original sheet).',
    'Question Q1 (15 marks) focuses on Temporal & Spatial Locality (introduced in Ch 1 §1.2 and deepened in Ch 5 §5.1) via a high-level C program.',
    'Question Q4 (20 marks) is Partial Midterm 2 Scope: 15 of 20 marks (Parts a: Single-Cycle §4.3, c: Basic Pipelined §4.5, and d: Best-Performance Pipelined via §§4.5/4.7) are IN scope; Part (b) non-pipelined Multi-Cycle [5 marks] and §4.8 dynamic/early-branch specifics are excluded.',
    'Out-of-scope questions: Q2 (15m, officially excluded §§2.8 & 2.9), Q3 (10m, depends on Q2), and Q5 (5m, Chapter 5 Direct-Mapped Cache).',
  ],
  questions: [
    {
      id: '2014-q1',
      year: 2014,
      examTag: 'Final 2014',
      label: 'Q1',
      marks: 15,
      scope: 'in',
      topic: 'ch1-foundations',
      prompt:
        '(a) Write a program in a high-level language to demonstrate the effect of exploiting the concept of locality on performance. [10 marks]\n(b) Which programming language did you use? What type(s) of locality does it exploit and how? [5 marks]',
      questionType: 'rubric',
      rubric: [
        { id: '2014-q1-r1', label: 'Write a valid C/C++ program (e.g., Row-Major traversal summing a 2D array)', marks: 5 },
        { id: '2014-q1-r2', label: 'Contrast with the slow Column-Major traversal to demonstrate the effect of Locality on Cache Misses and performance', marks: 5 },
        { id: '2014-q1-r3', label: 'Name the language (C) and explain Spatial Locality (adjacent elements a[i][j], a[i][j+1] share the same Cache Block)', marks: 2.5 },
        { id: '2014-q1-r4', label: 'Explain Temporal Locality (repeated reuse of sum, i, j, and loop instructions on every iteration)', marks: 2.5 },
      ],
      modelAnswer:
        '(a) High-level C program comparing row-major (good locality) vs column-major (poor locality) traversal of a 2D array stored in row-major order:\n\n  // Fast version — exploits Spatial + Temporal Locality (row-major):\n  for (int i = 0; i < N; i++)\n      for (int j = 0; j < N; j++)\n          sum += a[i][j];\n\n  // Slow version — destroys Spatial Locality (column-major, stride = N * 4 bytes):\n  for (int j = 0; j < N; j++)\n      for (int i = 0; i < N; i++)\n          sum += a[i][j];\n\n(b) Language: C (arrays are laid out contiguously in row-major order).\n- Spatial Locality: Accessing a[i][0], a[i][1], a[i][2], ... walks sequential addresses 4 bytes apart, so loading one cache block serves multiple consecutive elements (high hit rate).\n- Temporal Locality: The accumulator `sum`, loop counters `i` and `j`, and the loop’s machine instructions are reused on every single iteration, staying hot in registers/L1 cache.',
      modelCode: `#include <stdio.h>
#define N 1024

int a[N][N];

int main(void) {
    long long sum = 0;

    /* GOOD LOCALITY (Row-Major): contiguous memory access -> high cache hit rate */
    for (int i = 0; i < N; i++) {
        for (int j = 0; j < N; j++) {
            sum += a[i][j];  /* a[i][j] & a[i][j+1] are adjacent (4 bytes apart) */
        }
    }

    /* POOR LOCALITY (Column-Major): jumps N*4 = 4096 bytes each step -> cache misses!
    for (int j = 0; j < N; j++)
        for (int i = 0; i < N; i++)
            sum += a[i][j];
    */
    printf("Sum = %lld\\n", sum);
    return 0;
}`,
      modelLanguage: 'c',
      answerAr:
        '(a) أقوى مثال يضمن الدرجة الكاملة هو جمع 2D Array (مثلاً `int a[1024][1024]`) بلغة C بطريقتين: النسخة السريعة بتمشي Row-Major (الـ Inner Loop على `j`) والنسخة البطيئة بتمشي Column-Major (الـ Inner Loop على `i`).\n(b) اللغة هي C (بتخزّن الـ 2D Arrays في Memory بترتيب Row-Major). البرنامج بيستغل نوعين الـ Locality:\n- **Spatial Locality (المحلية المكانية):** العناصر `a[i][j]` و `a[i][j+1]` متجاورين في Memory (فرق 4 bytes بس)، فأول ما الـ Cache يجيب Cache Block واحد بيخدم عدة عناصر ورا بعض بـ Cache Hit Rate عالي.\n- **Temporal Locality (المحلية الزمنية):** المتغيرات `sum` و `i` و `j` وكمان الـ Loop Instructions نفسها بتُستخدم تاني في كل Iteration فتفضل دايماً في الـ Registers والـ L1 Cache.',
      steps: [
        {
          title: '1. C Memory Layout (Row-Major Order)',
          detail: 'الـ Byte Address بتاع `a[i][j]` هو `Base + (i × N + j) × 4`. يعني زيادة `j` بـ +1 بتحرّك العنوان `+4 bytes` بس، أما زيادة `i` بـ +1 فبتنط `4096 bytes` (Stride كبير يبوظ الـ Cache)!',
          latex: '\\&a[i][j] = \\text{Base} + (i \\cdot N + j) \\times 4',
        },
        {
          title: '2. Explain Spatial & Temporal Locality in Part (b)',
          detail:
            'النسخة Row-Major بتستغل Spatial Locality (وصول متجاور) + Temporal Locality (تكرار `sum` و `i` و `j` والـ Loop Instructions)، بينما Column-Major بتدمّر Spatial Locality وتزوّد الـ Cache Misses جداً.',
        },
      ],
      pitfalls:
        'أوعى تنسى تذكر النوعين (`Spatial Locality` و `Temporal Locality`) وتربط كل واحد فيهم بالمتغيرات والعناصر المحددة في كودك مش مجرد تعريف نظري وخلاص!',
      sourceNote: 'Fall 2013 Final (Jan 5, 2014) — Q1(a,b) [15 marks] · P&H 5th Ed §1.2 (Memory Hierarchy / Locality).',
    },
    {
      id: '2014-q2',
      year: 2014,
      examTag: 'Final 2014',
      label: 'Q2',
      marks: 15,
      scope: 'out',
      scopeReason: 'Excluded — relies on §2.8 (Procedures/Stack) & §2.9 (Characters/ASCII)',
      topic: 'ch2-decisions-loops',
      prompt:
        'Write an assembly language program for the MIPS R2000 that defines 2 functions in addition to the main function: (a) is_small (returns 1 if ASCII a–z = 97–122), (b) count_small_letters (counts small letters in a string and MUST call is_small for each letter). [15 marks]',
      questionType: 'rubric',
      modelAnswer:
        'Out of scope: requires nested MIPS procedure calls (`jal`/`jr`, `$sp` stack frame saving `$ra`) from Section 2.8 AND byte/ASCII character string processing (`lbu`, null-terminated strings) from Section 2.9 — both explicitly excluded from our CS331 syllabus.',
      answerAr:
        'السؤال ده Excluded تماماً من المنهج! بيعتمد بشكل مباشر على Nested Procedure Calls والـ Stack (`jal`/`jr`/`$sp`/`$ra` من §2.8) وعلى ASCII Characters و Byte Strings (`lbu` من §2.9)، ودول السكشنين المستبعدين رسمياً من CS331.',
      steps: [
        {
          title: 'Official Syllabus Exclusion',
          detail: 'سكشن §2.8 (Supporting Procedures in Computer Hardware) وسكشن §2.9 (Communicating with People / Characters & ASCII) غير مقررين رسمياً.',
        },
      ],
      sourceNote: 'Fall 2013 Final (Jan 5, 2014) — Q2 [15 marks] · Excluded (§2.8 & §2.9).',
    },
    {
      id: '2014-q3',
      year: 2014,
      examTag: 'Final 2014',
      label: 'Q3',
      marks: 10,
      scope: 'out',
      scopeReason: 'Depends on excluded Q2 (§2.8/§2.9) — practice encoding on 2026 Q3, 2013 Q4 & 2011 Q2 instead',
      topic: 'ch2-encoding',
      prompt: 'Select any sequence of 3–5 instructions in Question 2 and translate them into machine code. [10 marks]',
      questionType: 'rubric',
      modelAnswer: 'Out of scope because it depends directly on Q2 (§2.8/§2.9). Practice machine-code encoding on 2026 Q3, 2013 Q4, 2011 Q2, and 2009 Q5 instead.',
      answerAr: 'السؤال Out of Scope عشان معتمد مباشرة على Q2 المحذوف (§2.8/§2.9). اتدرّب على الـ Machine Code Encoding في Midterm 2026 Q3 و Final 2013 Q4 و Final 2011 Q2.',
      steps: [{ title: 'Syllabus Scope Classification', detail: 'مرتبط مباشرة بسؤال Q2 المستبعد (§2.8/§2.9).' }],
      sourceNote: 'Fall 2013 Final — Q3 [10 marks] · Out of scope (depends on Q2).',
    },
    {
      id: '2014-q4',
      year: 2014,
      examTag: 'Final 2014',
      label: 'Q4',
      marks: 20,
      scope: 'partial',
      scopeReason: '15 of 20 marks IN Midterm 2 Scope: Parts (a) Single-Cycle (§4.3), (c) Basic Pipelined (§4.5), and (d) Best-Performance Pipelined via Forwarding, Predict-Not-Taken & Scheduling (§§4.5, 4.7) are IN scope. EXCLUDED: Part (b) non-pipelined 3rd-Ed Multi-Cycle [5 marks] and any §4.8 dynamic/early-branch specifics.',
      topic: 'ch4-pipelining',
      prompt:
        'Show how the instructions of Question 3 would run on:\n(a) Single-cycle R2000 processor. [5 marks]\n(b) Multi-cycle processor (no pipelining). [5 marks — excluded from Midterm 2]\n(c) Pipelined multi-cycle processor (basic, no hazard optimizations). [5 marks]\n(d) Pipelined processor with best performance (forwarding, branch prediction, and scheduling). [5 marks]\n\n(Note: Because Q2/Q3 rely on excluded §§2.8–2.9, this model answer illustrates all four parts on a clean, in-scope 5-instruction Ch 2 sequence containing RAW data dependencies and two untaken branches.)',
      code: `# Clean 5-instruction Ch 2 sequence (both branches Not Taken):
I1: add $t0, $s0, $s1     # $t0 = $s0 + $s1
I2: beq $t0, $s2, L1      # RAW on $t0 + Control Hazard (Not Taken)
I3: sub $t1, $t0, $s3     # $t1 = $t0 - $s3
I4: bne $t1, $s4, L2      # RAW on $t1 + Control Hazard (Not Taken)
I5: sw  $t1, 0($s0)       # store $t1 into memory`,
      language: 'mips',
      questionType: 'rubric',
      rubric: [
        {
          id: '2014-q4-r1',
          label: 'Part (a) [5m — IN scope]: Single-Cycle R2000 timeline showing 5 non-overlapping long cycles (CPI = 1, 5 × 800 ps = 4000 ps)',
          marks: 5,
        },
        {
          id: '2014-q4-r2',
          label: 'Part (b) [5m — EXCLUDED]: Mark non-pipelined 3rd-Ed Multi-Cycle FSM out of Midterm 2 scope (reference only: 4+3+4+3+4 = 18 shorter cycles)',
          marks: 5,
        },
        {
          id: '2014-q4-r3',
          label: 'Part (c) [5m — IN scope]: Basic 5-stage pipeline (no forwarding/prediction, split-cycle RF, MEM-resolved branches) → 19 cycles (2+3+2+3 = 10 stalls; 3800 ps)',
          marks: 5,
        },
        {
          id: '2014-q4-r4',
          label: 'Part (d) [5m — IN scope via §§4.5/4.7; §4.8 dynamic predictors excluded]: Best-Performance pipeline (EX/MEM→EX & MEM/WB→EX forwarding + Predict-Not-Taken) → 9 cycles (0 stalls, 1800 ps, 2.22× speedup over Single-Cycle)',
          marks: 5,
        },
      ],
      modelAnswer:
        'Using P&H §4.5 standard timings (Single-Cycle Tc = 800 ps; 5-Stage Pipelined Tc = 200 ps) on the clean 5-instruction Ch 2 sequence (`add $t0`, `beq $t0 [NT]`, `sub $t1`, `bne $t1 [NT]`, `sw $t1`):\n\n(a) Single-Cycle R2000 [5 marks — IN SCOPE, §4.3]:\n• Each instruction executes completely in 1 long clock cycle (Tc = 800 ps, bounded by `lw`), with zero overlap.\n• Total = **5 long cycles** = `5 × 800 ps = 4000 ps`.\n\n(b) Multi-Cycle (No Pipelining) [5 marks — EXCLUDED from Midterm 2]:\n• Reference only (3rd-Ed FSM): `add (4) + beq (3) + sub (4) + bne (3) + sw (4) = 18` shorter cycles (`3600 ps` at 200 ps).\n\n(c) Basic Pipelined Multi-Cycle (NO Forwarding, NO Branch Prediction, Split-Cycle RF, MEM-Resolved Branches) [5 marks — IN SCOPE, §4.5]:\n• `I1 (add)`: CC1=IF, CC2=ID, CC3=EX, CC4=MEM, CC5=WB.\n• `I2 (beq)`: RAW on `$t0` (+2 data stalls CC3–4) → ID=CC5, EX=CC6, MEM=CC7, WB=CC8.\n• `I3 (sub)`: Control stall waiting for `I2` MEM (+3 control stalls) → IF=CC8, ID=CC9, EX=CC10, MEM=CC11, WB=CC12.\n• `I4 (bne)`: RAW on `$t1` (+2 data stalls CC10–11) → ID=CC12, EX=CC13, MEM=CC14, WB=CC15.\n• `I5 (sw)`:  Control stall waiting for `I4` MEM (+3 control stalls) → IF=CC15, ID=CC16, EX=CC17, MEM=CC18, **WB=CC19**.\n• Total = `5 + 4 + (2+3+2+3) =` **19 cycles** = `19 × 200 ps = 3800 ps` (only 1.05× faster than Single-Cycle because stalls destroy pipeline overlap).\n\n(d) Best-Performance Pipelined (Full Forwarding + §4.5 Predict-Not-Taken) [5 marks — IN SCOPE via §§4.5, 4.7; §4.8 dynamic/early-branch specifics excluded]:\n• `EX/MEM → EX` forwarding supplies `$t0` to `I2 (beq)` and `$t1` to `I4 (bne)`; `MEM/WB → EX` supplies `$t0` to `I3 (sub)` and `$t1` to `I5 (sw)`.\n• Predict-Not-Taken predicts both `beq` and `bne` correctly → 0 control flushes.\n• `I1` finishes CC5, `I2` CC6, `I3` CC7, `I4` CC8, `I5` **CC9** → **9 cycles** (`0 stalls`) = `9 × 200 ps = 1800 ps`.\n• **Speedup vs Single-Cycle = 4000 / 1800 = 2.22×** (`2.11×` faster than Basic Pipelined).\n• Note: If the sequence also included a back-to-back `lw → use`, software code scheduling would hoist an independent instruction into the load-use slot to keep 0 stalls.',
      answerAr:
        'في السؤال ده 15 درجة من 20 جوه Midterm 2 وهم الأجزاء (a) و (c) و (d) باستخدام §§4.3 و 4.5 و 4.7، بينما الجزء (b) وتفاصيل §4.8 مستبعدين.\nبنطبق الحل على 5 تعليمات من Chapter 2 بأزمنة الكتاب القياسية `800 ps` للـ Single-Cycle و `200 ps` للـ Pipeline.\n• **الجزء (a) Single-Cycle مقرر**: 5 دورات طويلة بإجمالي **`4000 ps`** من غير أي Overlap.\n• **الجزء (b) Multi-Cycle مستبعد**: للمعرفة فقط بياخد 18 دورة أقصر من غير Pipelining.\n• **الجزء (c) Basic Pipelined مقرر**: بنضيف 10 Stalls موزعين بين Data و Control فيطلع **`19 cycles`** بوقت `3800 ps`.\n• **الجزء (d) Optimized Pipelined مقرر**: الـ Forwarding و Predict-Not-Taken بيشيلوا كل الـ Stalls فيخلص الكود في **`9 cycles`** بوقت `1800 ps` وبنسبة Speedup **`2.22×`** مقابل Single-Cycle.',
      steps: [
        {
          title: 'Side-by-Side Comparison of Parts (a), (b), (c), and (d)',
          detail: 'الجدول بيقارن الأربع معماريات على نفس الخمس تعليمات بأزمنة `800 ps` للـ Single-Cycle و `200 ps` للـ Pipeline. النسخة المحسنة بتحقق Speedup يساوي `2.22×` مقارنة بـ Single-Cycle.',
          table: {
            headers: ['Part & Architecture', 'Midterm 2 Scope', 'Cycles', 'Clock Period', 'Total Time', 'Speedup vs (a)'],
            rows: [
              ['(a) Single-Cycle R2000', 'IN SCOPE [5m]', '5 long cycles', '800 ps', '4000 ps', '1.00× (baseline)'],
              ['(b) Multi-Cycle (No Pipe)', 'EXCLUDED [5m]', '18 cycles (ref)', '200 ps', '3600 ps', '1.11× (ref only)'],
              ['(c) Basic Pipelined (No Opt)', 'IN SCOPE [5m]', '19 cycles (10 stalls)', '200 ps', '3800 ps', '1.05×'],
              ['(d) Best-Perf Pipelined (§§4.5/4.7)', 'IN SCOPE [5m]', '9 cycles (0 stalls)', '200 ps', '1800 ps', '2.22×'],
            ],
          },
          latex: 'S_{\\text{best/single}} = \\frac{5 \\times 800\\text{ ps}}{9 \\times 200\\text{ ps}} = \\frac{4000}{1800} = 2.22\\times',
        },
        {
          title: 'Part (c) — Basic Pipelined Without Optimizations (19 Cycles)',
          detail: 'بدون Forwarding أو Prediction بنضيف `2 data stalls` قبل كل فرع و `3 control stalls` بعد كل فرع بإجمالي 10 Stalls. التنفيذ بيخلص في `19 cycles` بوقت `3800 ps` يعني فرق ضعيف عن Single-Cycle.',
          pipeline: {
            cycles: 19,
            highlightCycles: [3, 4, 5, 6, 7, 10, 11, 12, 13, 14],
            rows: [
              { instr: 'add $t0, $s0, $s1', cells: ['IF', 'ID', 'EX', 'MEM', 'WB', '', '', '', '', '', '', '', '', '', '', '', '', '', ''] },
              { instr: 'beq $t0, $s2, L1', cells: ['', 'IF', 'stall', 'stall', 'ID', 'EX', 'MEM', 'WB', '', '', '', '', '', '', '', '', '', '', ''], note: '+2 data ($t0)' },
              { instr: 'sub $t1, $t0, $s3', cells: ['', '', '', '', 'stall', 'stall', 'stall', 'IF', 'ID', 'EX', 'MEM', 'WB', '', '', '', '', '', '', ''], note: '+3 ctrl (beq)' },
              { instr: 'bne $t1, $s4, L2', cells: ['', '', '', '', '', '', '', '', 'IF', 'stall', 'stall', 'ID', 'EX', 'MEM', 'WB', '', '', '', ''], note: '+2 data ($t1)' },
              { instr: 'sw  $t1, 0($s0)', cells: ['', '', '', '', '', '', '', '', '', '', '', 'stall', 'stall', 'stall', 'IF', 'ID', 'EX', 'MEM', 'WB'], note: '+3 ctrl → CC19' },
            ],
          },
        },
        {
          title: 'Part (d) — Optimized Pipeline with Forwarding and Predict-Not-Taken (9 Cycles)',
          detail: 'مسارات `EX/MEM` و `MEM/WB` بتشيل كل الـ Data Stalls، وتوقع Predict-Not-Taken بيشيل كل الـ Control Stalls لأن الفرعين Not Taken. التنفيذ بينزل لـ `9 cycles` بوقت `1800 ps` يعني أسرع `2.22×` من Single-Cycle.',
          pipeline: {
            cycles: 9,
            highlightCycles: [4, 5, 6, 7],
            forwards: [
              { fromRow: 0, fromCycle: 3, toRow: 1, toCycle: 4, label: '$t0' },
              { fromRow: 0, fromCycle: 4, toRow: 2, toCycle: 5, label: '$t0' },
              { fromRow: 2, fromCycle: 5, toRow: 3, toCycle: 6, label: '$t1' },
              { fromRow: 2, fromCycle: 6, toRow: 4, toCycle: 7, label: '$t1' },
            ],
            rows: [
              { instr: 'add $t0, $s0, $s1', cells: ['IF', 'ID', 'EX', 'MEM', 'WB', '', '', '', ''] },
              { instr: 'beq $t0, $s2, L1', cells: ['', 'IF', 'ID', 'EX', 'MEM', 'WB', '', '', ''], note: 'Predict-NT' },
              { instr: 'sub $t1, $t0, $s3', cells: ['', '', 'IF', 'ID', 'EX', 'MEM', 'WB', '', ''] },
              { instr: 'bne $t1, $s4, L2', cells: ['', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB', ''], note: 'Predict-NT' },
              { instr: 'sw  $t1, 0($s0)', cells: ['', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB'], note: 'Done CC9 (0 stalls)' },
            ],
          },
        },
      ],
      pitfalls:
        'متقارنش Single-Cycle بالـ Pipelined بعدد الدورات بس فتقول إن 5 دورات أسرع من 9 دورات. لازم تضرب كل واحد في زمن الدورة بتاعه عشان تقارن `4000 ps` مقابل `1800 ps` وتلاقي الـ Pipeline أسرع بـ `2.22×`.',
      sourceNote: 'Fall 2013 Final (Jan 5, 2014) — Q4(a,b,c,d) [20 marks] · Partial Midterm 2 Scope (Parts a, c, d via §§4.3, 4.5, 4.7 = 15/20m in scope; Part b Multi-Cycle & §4.8 excluded).',
    },
    {
      id: '2014-q5',
      year: 2014,
      examTag: 'Final 2014',
      label: 'Q5',
      marks: 5,
      scope: 'out',
      scopeReason: 'Chapter 5 §5.3 (Direct-Mapped Cache Tag/Index/Offset Actual Size) — out of current Ch 1/2/4 scope',
      topic: 'ch1-foundations',
      prompt:
        'A 64-bit address system uses a direct-mapped cache capable of storing 1 MB of data. If the block size is 4 words, what is the real size of the cache? [5 marks]',
      questionType: 'rubric',
      modelAnswer:
        'Out of scope (Chapter 5 — Cache memory). Enrichment (MIPS convention: 1 word = 4 bytes → 4 words = 16 B block): 1 MiB / 16 B = 2^16 blocks; offset=4, index=16, tag=64−20=44; overhead = 2^16 × (44+1) bits = 360 KiB → total = 1.3516 MiB.',
      answerAr: 'السؤال Out of Scope (Chapter 5 — حساب حجم الـ Direct-Mapped Cache بإضافة الـ Tag والـ Valid Bit).',
      steps: [{ title: 'Syllabus Scope Classification', detail: 'مادة Chapter 5 (Memory Hierarchy / Cache Design).' }],
      sourceNote: 'Fall 2013 Final — Q5 [5 marks] · Out of scope (Ch 5).',
    },
  ],
}
