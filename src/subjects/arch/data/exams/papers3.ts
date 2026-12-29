import type { PastExam } from '../../types'

export const exam2016: PastExam = {
  id: 'final-2016',
  year: 2016,
  kind: 'final',
  title: 'Fall 2016 Final (Dec 12, 2016) — CS322 Computer Architecture',
  courseCode: 'CS322',
  date: 'December 12th, 2016',
  duration: '2 hours',
  totalMarks: 60,
  instructor: 'Dr. Ahmed Shawky Moussa',
  file: '2016.pdf',
  highlight: '50/70 marks in scope: Ch 4 All 3 Pipeline Hazard Types + HW/SW Solutions (Q1 — 30m) + Locality→MIPS→Machine Code chain (Q3 — 20m)',
  notes: [
    'Handwritten scan header reads "تنظيم الحاسبات — الثالثة والرابعة" (Computer Organization — 3rd & 4th Year).',
    'Printed total is 60 marks while visible question weights sum to 30 + 20 + 20 = 70 (as printed on the original sheet).',
    '50 of 70 marks are 100% IN Final Exam scope: Q1 (30m: Chapter 4 Pipeline Structural, Data & Control Hazards + HW/SW Solutions §§4.5–4.8) and Q3 (20m: Ch 5 §5.1 Locality → MIPS → Machine Code). ONLY Q2 (20m: pending Ch 5 §5.3 Direct-Mapped Cache Size) is currently out of scope.',
  ],
  questions: [
    {
      id: '2016-q1',
      year: 2016,
      examTag: 'Final 2016',
      label: 'Q1',
      marks: 30,
      scope: 'in',
      topic: 'ch4-data-hazards',
      prompt:
        '(a) Write a program in the R2000 Assembly Language which includes 3 different types of pipeline hazards. [10 marks]\n(b) Identify all the hazards in the code with their types. [10 marks]\n(c) Select one hazard of each type and define software and hardware solutions. [10 marks]',
      questionType: 'rubric',
      rubric: [
        {
          id: '2016-q1-r1',
          label: 'Part (a) [10m]: Valid MIPS R2000 snippet intentionally exhibiting all 3 hazard types (Data, Control, and Structural — explicitly stating the unified single-port memory assumption for Structural)',
          marks: 10,
        },
        {
          id: '2016-q1-r2',
          label: 'Part (b) [10m]: Exhaustive list of EVERY hazard in the snippet — Structural (I1 MEM vs I4 IF in CC4), ALL RAW Data hazards (Load-Use I1→I2, EX-EX I2→I3, I3→I4, and secondary I3→I6), and Control (I4 beq)',
          marks: 10,
        },
        {
          id: '2016-q1-r3',
          label: 'Part (c) [10m]: Select ONE hazard of each type (Structural, Data, Control) and clearly specify BOTH a Hardware solution AND a Software solution for all three',
          marks: 10,
        },
      ],
      modelAnswer:
        '(a) Concise 6-instruction MIPS R2000 program containing ALL 3 pipeline hazard types [10 marks]:\n  I1:       lw   $t0, 0($s0)       # Memory load -> writes $t0\n  I2:       add  $t1, $t0, $s1     # Load-Use RAW on $t0 (I1 -> I2)\n  I3:       sub  $t2, $t1, $s2     # ALU-to-ALU RAW on $t1 (I2 -> I3)\n  I4:       beq  $t2, $0, Done     # RAW on $t2 (I3 -> I4) + Control Hazard\n  I5:       addi $s3, $s3, 1       # Fall-through (flushed if Taken)\n  I6: Done: sw   $t2, 4($s0)       # Secondary RAW on $t2 (I3 -> I6 if Taken)\n  *Explicit assumption for Structural Hazard:* Assume a classic single unified memory (shared Instruction + Data port), as illustrated in P&H §4.5.\n\n(b) Complete Catalog of ALL Hazards in the Code [10 marks]:\n1. Structural Hazard (under unified memory):\n   • In an unstalled fetch stream, `I1 (lw)` in **MEM** stage vs `I4 (beq)` in **IF** stage during **CC4** compete for the single memory port (and `I6 (sw)` MEM vs a later `IF`).\n2. Data Hazards — RAW (4 total — do not miss the secondary I3→I6 hazard):\n   • H-D1 (`I1 → I2`, `$t0`, dist=1): **Load-Use RAW Data Hazard** (`lw` loads `$t0` at end of MEM; `add` needs `$t0` at start of EX).\n   • H-D2 (`I2 → I3`, `$t1`, dist=1): **EX-to-EX RAW Data Hazard** (`add` writes `$t1`, `sub` reads `$t1`).\n   • H-D3 (`I3 → I4`, `$t2`, dist=1): **ALU-to-Branch RAW Data Hazard** (`sub` writes `$t2`, `beq` reads `$t2`).\n   • H-D4 (`I3 → I6`, `$t2`, dist=2 if Taken / dist=3 if Not Taken): **Secondary RAW Data Hazard** (`sub` writes `$t2`, `Done: sw` reads `$t2` — distance 2 on the Taken path).\n3. Control Hazard (1):\n   • H-C1 (`I4: beq $t2, $0, Done`): Branch outcome is unknown when `I5` is fetched, risking wrong-path execution if Taken.\n\n(c) Hardware & Software Solutions for ONE Hazard of EACH Type [10 marks]:\n1. Structural Hazard (`I1 MEM` vs `I4 IF`):\n   • Hardware: Split Instruction Memory and Data Memory (Harvard architecture / separate L1 I-Cache and D-Cache) so `IF` and `MEM` run in parallel with 0 stalls (or stall `IF` 1 cycle).\n   • Software: Minimize memory traffic (keep variables in registers instead of `lw`/`sw` spills) or insert `nop`s / space memory instructions apart (note: since `IF` runs every cycle, pure software cannot completely eliminate unified-memory conflicts without removing loads/stores).\n2. Data Hazard (Load-Use `I1 lw $t0` → `I2 add $t1, $t0, $s1`):\n   • Hardware: **Hazard Detection Unit** stalls `I2` 1 cycle (inserting a bubble into EX) + **Forwarding Unit** (`MEM/WB → EX`) delivers `$t0` directly to `I2`’s ALU input.\n   • Software: **Code Scheduling** — move an independent instruction between `lw` and `add` to fill the load-use delay slot (or insert 1 `nop` with forwarding / 2 `nop`s without forwarding).\n3. Control Hazard (`I4 beq $t2, $0, Done` — §4.5):\n   • Hardware: Resolve branch earlier in **ID** (reduces stall to 1 cycle) + **Branch Prediction** (Predict-Not-Taken, flushing wrong-path fetch if taken, or §4.5 dynamic history-based prediction).\n   • Software: **Delayed Branch (Branch Delay Slot)** — compiler moves a safe independent instruction into the slot immediately after `beq` (or inserts `nop`s).',
      modelCode: `# 6-Instruction MIPS R2000 Snippet with All 3 Pipeline Hazard Types
# (Assume unified single-port memory for Structural Hazard: lw MEM vs IF)
I1:       lw   $t0, 0($s0)       # Load $t0 from memory
I2:       add  $t1, $t0, $s1     # Load-Use RAW on $t0 (I1 -> I2)
I3:       sub  $t2, $t1, $s2     # EX-EX RAW on $t1 (I2 -> I3)
I4:       beq  $t2, $0, Done     # RAW on $t2 (I3 -> I4) + Control Hazard
I5:       addi $s3, $s3, 1       # Fall-through (flushed if branch Taken)
I6: Done: sw   $t2, 4($s0)       # Secondary RAW on $t2 (I3 -> I6 if Taken)`,
      modelLanguage: 'mips',
      answerAr:
        'في السؤال ده اكتب كود قصير من 6 تعليمات وصرح بفرض Unified Memory عشان تثبت الـ Structural Hazard، وبعدها اجرد كل الـ Hazards بالكامل.\n• **الجزء (a) الكود**: بنكتب سلسلة من 6 أوامر بتبدأ بـ `lw` وتنتهي بـ `sw` ومعاها فرع `beq` تحت فرض ذاكرة موحدة بمدخل واحد.\n• **الجزء (b) جرد الـ Hazards**: عندنا Structural Hazard بين MEM و IF على الذاكرة الموحدة و 4 RAW Data Hazards أهمهم الـ Load-Use على `$t0` والـ Secondary RAW على `$t2`. وكمان فيه Control Hazard عند `beq`.\n• **الجزء (c) حل Hardware و Software لكل نوع**: للـ Structural نفصل Instruction Memory عن Data Memory أو نقلل أوامر الذاكرة. وللـ Load-Use نستخدم Hazard Detection Unit مع Forwarding أو Code Scheduling. وللـ Control نستخدم Predict-Not-Taken من §4.5 أو Delayed Branch بالـ Software.',
      steps: [
        {
          title: 'Parts (a) and (b) — Exhaustive Hazard Table for All 6 Instructions',
          detail: 'لازم في الجزء (b) تسجل كل Hazard موجود في كودك بما فيهم الـ Secondary RAW بين `I3` و `I6` في الجدول التالي.',
          table: {
            headers: ['ID', 'Instruction Pair', 'Resource / Reg', 'Hazard Type', 'Timing Detail'],
            rows: [
              ['H-S1', 'I1 (lw) vs I4 (beq)', 'Unified Memory Port', 'Structural Hazard', 'I1 in MEM vs I4 in IF at CC4 (unstalled)'],
              ['H-D1', 'I1 (lw) → I2 (add)', '$t0 (dist = 1)', 'Data Hazard (Load-Use RAW)', 'lw ready end of MEM; add needs in EX'],
              ['H-D2', 'I2 (add) → I3 (sub)', '$t1 (dist = 1)', 'Data Hazard (EX-EX RAW)', 'Forwardable EX/MEM → EX (0 stalls)'],
              ['H-D3', 'I3 (sub) → I4 (beq)', '$t2 (dist = 1)', 'Data Hazard (ALU→Branch RAW)', 'Forwardable EX/MEM → EX (0 stalls)'],
              ['H-D4', 'I3 (sub) → I6 (sw)', '$t2 (dist = 2 if T)', 'Data Hazard (Secondary RAW)', 'MEM/WB→EX if 0-flush delay slot; RF if Predict-NT flushes ≥1 cycle'],
              ['H-C1', 'I4 (beq) → I5 / I6', 'Next PC', 'Control Hazard', 'I5 fetched before branch outcome known'],
            ],
          },
        },
        {
          title: 'Part (c) — Hardware vs Software Solutions for All 3 Hazard Types',
          detail: 'السؤال بيطلب تحديد حل Hardware وحل Software مع بعض لواحد من كل نوع كما في الجدول.',
          table: {
            headers: ['Hazard Type & Selected Pair', 'Hardware Solution', 'Software Solution'],
            rows: [
              ['Structural (I1 MEM vs I4 IF)', 'Split Instruction & Data Memories (separate I-Cache & D-Cache) or HW stall on IF', 'Keep operands in registers (avoid lw/sw spills) or space memory ops / insert nop'],
              ['Data — Load-Use (I1 lw → I2 add)', 'Hazard Detection Unit (1 stall bubble) + MEM/WB → EX Forwarding', 'Compiler Code Scheduling (insert independent instruction between lw & add) or nop'],
              ['Control (I4 beq, §4.5)', 'Resolve branch earlier in ID (1 stall) + Predict-Not-Taken (flush if taken) or §4.5 dynamic prediction', 'Branch Delay Slot (fill slot after beq with safe independent instruction) or nop'],
            ],
          },
        },
        {
          title: 'Pipeline Diagram with Hardware Solutions Active (11 Cycles, Not Taken)',
          detail: 'بعد فصل Instruction Memory عن Data Memory وتفعيل Forwarding و Predict-Not-Taken، بيتبقى `1 stall` بس للـ Load-Use عند `CC4`. باقي التبعيات بتتحل بالـ Forwarding والـ Split-Cycle Register File فيخلص الكود في `11 cycles`.',
          pipeline: {
            cycles: 11,
            highlightCycles: [4, 5],
            forwards: [
              { fromRow: 0, fromCycle: 4, toRow: 1, toCycle: 5, label: '$t0' },
              { fromRow: 1, fromCycle: 5, toRow: 2, toCycle: 6, label: '$t1' },
              { fromRow: 2, fromCycle: 6, toRow: 3, toCycle: 7, label: '$t2' },
            ],
            rows: [
              { instr: 'lw   $t0, 0($s0)', cells: ['IF', 'ID', 'EX', 'MEM', 'WB', '', '', '', '', '', ''] },
              { instr: 'add  $t1, $t0, $s1', cells: ['', 'IF', 'ID', 'stall', 'EX', 'MEM', 'WB', '', '', '', ''], note: '1 load-use stall' },
              { instr: 'sub  $t2, $t1, $s2', cells: ['', '', 'IF', 'stall', 'ID', 'EX', 'MEM', 'WB', '', '', ''], note: 'IF/ID held' },
              { instr: 'beq  $t2, $0, Done', cells: ['', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB', '', ''], note: 'Predict-NT' },
              { instr: 'addi $s3, $s3, 1', cells: ['', '', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB', ''] },
              { instr: 'sw   $t2, 4($s0)', cells: ['', '', '', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB'], note: 'RF 2nd half ($t2)' },
            ],
          },
        },
      ],
      pitfalls:
        'متكتبش كود طويل عشان متنساش نص الـ Data Hazards في الجزء (b) وخليك في 6 تعليمات محكمة. ومتنساش تصرح بفرض Unified Memory للـ Structural Hazard وتكتب حل Hardware وحل Software في (c).',
      sourceNote: 'Fall 2016 Final (Dec 12, 2016) — Q1(a,b,c) [30 marks] · P&H 5th Ed §§4.5, 4.7.',
    },
    {
      id: '2016-q2',
      year: 2016,
      examTag: 'Final 2016',
      label: 'Q2',
      marks: 20,
      scope: 'out',
      scopeReason: 'Pending next lecture: Chapter 5 §5.3 Direct-Mapped Cache sizing (Dr. Moussa’s Ch 5 lecture covered §§5.1, 5.2 & 5.14 so far)',
      topic: 'ch5-hierarchy-locality',
      prompt:
        '(a) Your computer has 2 MB of cache memory. What is the actual cache size if you have a 64-bit system using a direct-mapped cache with 4-words block size? [10 marks]\n(b) What if the same cache was on a 32-bit addressing system? [10 marks]',
      questionType: 'rubric',
      modelAnswer:
        'Out of scope (Chapter 5 — Cache Organization). Enrichment (MIPS convention: 1 word = 4 bytes → 4 words = 16 B block): blocks = 2 MiB / 16 B = 2^17; offset=4, index=17. (a) 64-bit: tag=43, overhead = 2^17 × 44 bits = 704 KiB → 2.6875 MiB. (b) 32-bit: tag=11, overhead = 2^17 × 12 bits = 192 KiB → 2.1875 MiB.',
      answerAr:
        'السؤال ده Out of Scope (Chapter 5 — حساب الـ Actual Cache Size بإضافة الـ Tag والـ Valid Bit على 64-bit ثم 32-bit Address System).',
      steps: [{ title: 'Syllabus Scope Classification', detail: 'مادة Chapter 5 (Cache Design).' }],
      sourceNote: 'Fall 2016 Final (Dec 12, 2016) — Q2(a,b) [20 marks] · Out of scope (Ch 5).',
    },
    {
      id: '2016-q3',
      year: 2016,
      examTag: 'Final 2016',
      label: 'Q3',
      marks: 20,
      scope: 'in',
      topic: 'ch2-encoding',
      prompt:
        '(a) Write and explain a C or C++ program that demonstrates the concept of locality. [10 marks]\n(b) Translate the program to Assembly Language for the R2000 processor. [5 marks]\n(c) Translate the program to machine code separating the fields of every instruction. [5 marks]',
      questionType: 'rubric',
      rubric: [
        { id: '2016-q3-r1', label: 'Part (a): concise, valid C program (e.g., 1D array sum) clearly explaining Spatial & Temporal Locality', marks: 10 },
        { id: '2016-q3-r2', label: 'Part (b): accurate MIPS R2000 translation with proper byte scaling (sll ×4) and loop termination', marks: 5 },
        { id: '2016-q3-r3', label: 'Part (c): accurate field-separated machine code for all instructions (including beq offset +6 and j Loop target)', marks: 5 },
      ],
      modelAnswer:
        'Exam strategy: Because Q3(b) & Q3(c) require translating YOUR OWN C program into MIPS and machine code, keep the C program concise (a 1D sequential array sum of N=100 ints) so your encoding table stays short and error-free!\n\n(a) C Program:\n  int a[100], sum = 0;\n  for (int i = 0; i < 100; i++) sum += a[i];\n  • Spatial locality: sequential words a[0], a[1], ... share cache blocks.\n  • Temporal locality: sum, i, and loop instructions are reused every iteration.\n\n(b) MIPS R2000 ($s0=sum, $s1=i, $s2=100, $s3=base 0x10010000):\n  0: add  $s0, $zero, $zero\n  1: add  $s1, $zero, $zero\n  2: addi $s2, $zero, 100\n  3: lui  $s3, 0x1001\n  4: Loop: slt  $t0, $s1, $s2\n  5:       beq  $t0, $zero, Exit\n  6:       sll  $t1, $s1, 2\n  7:       add  $t1, $t1, $s3\n  8:       lw   $t2, 0($t1)\n  9:       add  $s0, $s0, $t2\n 10:       addi $s1, $s1, 1\n 11:       j    Loop\n 12: Exit:\n\n(c) Machine Code (base 0x00400000, Loop = 0x00400010, Exit = 0x00400030): see full verified table in Steps.',
      modelCode: `# $s0 = sum, $s1 = i, $s2 = N (100), $s3 = &a[0] (0x10010000)
        add  $s0, $zero, $zero   # sum = 0
        add  $s1, $zero, $zero   # i = 0
        addi $s2, $zero, 100     # N = 100
        lui  $s3, 0x1001         # base of a = 0x10010000
Loop:   slt  $t0, $s1, $s2       # $t0 = (i < 100)
        beq  $t0, $zero, Exit    # exit if i >= 100
        sll  $t1, $s1, 2         # $t1 = 4 * i
        add  $t1, $t1, $s3       # $t1 = &a[i]
        lw   $t2, 0($t1)         # $t2 = a[i]
        add  $s0, $s0, $t2       # sum += a[i]
        addi $s1, $s1, 1         # i++
        j    Loop                # repeat
Exit:`,
      modelLanguage: 'mips',
      answerAr:
        'حركة ذكية جداً في الامتحان ده: بما إن (b) و (c) هيطلبوا تترجم نفس البرنامج اللي كتبته في (a) لـ MIPS وبعدها لـ Machine Code، اكتب برنامج C مختصر وذكي (جمع 1D Array فيها 100 عنصر `for (i=0; i<100; i++) sum += a[i];`) بدل Nested 2D Loop، عشان يطلع 12 Instruction بس وتشفّرهم في دقيقتين من غير غلط! واشرح بوضوح Spatial Locality (العناصر المتجاورة `a[0], a[1], ...` في نفس الـ Cache Block) و Temporal Locality (إعادة استخدام `sum` و `i` والـ Loop Instructions في كل Iteration).',
      steps: [
        {
          title: '1. Part (a): Concise C Program Demonstrating Locality',
          detail: 'جمع عناصر 1D Array متتالية بيحقق Spatial Locality (وصول متجاور بـ Word Stride = 4 bytes) و Temporal Locality (تكرار `sum` و `i` والـ Loop Instructions).',
          code: 'int a[100];\nint sum = 0;\nfor (int i = 0; i < 100; i++)\n    sum += a[i];',
          language: 'c',
        },
        {
          title: '2. Parts (b) & (c): MIPS Assembly & Field-Separated Encoding (12 Instructions)',
          detail: 'بفرض إن الـ Base Address للكود `0x00400000` (فيكون `Loop` عند `0x00400010` و `Exit` عند `0x00400030`):',
          table: {
            headers: ['#', 'Instruction', 'Format', 'Separated Fields (Decimal)', 'Hex'],
            rows: [
              ['0', 'add $s0, $0, $0', 'R', '0 | 0 | 0 | 16 | 0 | 32', '0x00008020'],
              ['1', 'add $s1, $0, $0', 'R', '0 | 0 | 0 | 17 | 0 | 32', '0x00008820'],
              ['2', 'addi $s2, $0, 100', 'I', '8 | 0 | 18 | 100', '0x20120064'],
              ['3', 'lui $s3, 0x1001', 'I', '15 | 0 | 19 | 4097', '0x3C131001'],
              ['4', 'slt $t0, $s1, $s2', 'R', '0 | 17 | 18 | 8 | 0 | 42', '0x0232402A'],
              ['5', 'beq $t0, $0, Exit', 'I', '4 | 8 | 0 | 6', '0x11000006'],
              ['6', 'sll $t1, $s1, 2', 'R', '0 | 0 | 17 | 9 | 2 | 0', '0x00114880'],
              ['7', 'add $t1, $t1, $s3', 'R', '0 | 9 | 19 | 9 | 0 | 32', '0x01334820'],
              ['8', 'lw $t2, 0($t1)', 'I', '35 | 9 | 10 | 0', '0x8D2A0000'],
              ['9', 'add $s0, $s0, $t2', 'R', '0 | 16 | 10 | 16 | 0 | 32', '0x020A8020'],
              ['10', 'addi $s1, $s1, 1', 'I', '8 | 17 | 17 | 1', '0x22310001'],
              ['11', 'j Loop', 'J', '2 | 0x00100004 (1,048,580)', '0x08100004'],
            ],
          },
        },
        {
          title: '3. Verify beq Offset (+6) and j Loop Pseudodirect Target',
          detail: 'التعليمة `beq` عند Index 5 ← يبقى `PC + 4` عند Index 6، والـ Target `Exit` عند Index 12 ← إذن `imm = 12 − 6 = +6 words`. والـ Label `Loop` عند `0x00400010` ← `0x00400010 >> 2 = 0x00100004`.',
        },
      ],
      pitfalls:
        'أوعى تكتب Nested 2D Array في سؤال هيطلب منك بعده تشفّر برنامجك لـ Machine Code — هتضيّع وقت الامتحان كله في الـ Encoding! الـ 1D Array بتحقق المطلوب بالكامل في 12 Instruction بس.',
      sourceNote: 'Fall 2016 Final (Dec 12, 2016) — Q3(a,b,c) [20 marks] · P&H 5th Ed §§1.2, 2.3, 2.5, 2.7.',
    },
  ],
}

export const exam2017: PastExam = {
  id: 'final-2017',
  year: 2017,
  kind: 'final',
  title: 'January 2017 Final — CS322 Computer Architecture and Organization',
  courseCode: 'CS322',
  date: 'January 11th, 2017',
  duration: '2 hours',
  totalMarks: 60,
  instructor: 'Dr. Ahmed Shawky Moussa',
  file: '2017.jpg',
  highlight: '100% in Final scope (Ch 1, Ch 2, Ch 4 §4.3 & Ch 5 §5.1): Shift Left 2 Datapath + Arrays vs Pointers + P1/P2/P3 Performance + Locality',
  notes: [
    'All four questions (Q1–Q4) are 100% in Final Exam scope (Chapters 1, 2, 4 §4.3 & Chapter 5 §5.1 Locality).',
    'Printed Total Marks: 60, while question weights sum to 16 + 24 + 24 + 8 = 72 (as printed on the original exam sheet).',
    'Question Q3 is identical to Exercise 1.5 in Patterson & Hennessy 5th Edition.',
    'Verified machine code for j Loop2 in Q2(b): Loop2 is at 0x00400034, so (0x00400034 >> 2) = 0x0010000D → j Loop2 = 0x0810000D.',
  ],
  questions: [
    {
      id: '2017-q1',
      year: 2017,
      examTag: 'Final 2017',
      label: 'Q1',
      marks: 16,
      scope: 'in',
      topic: 'ch4-datapath',
      prompt:
        '(a) Why does the processor have a shift left 2 between the sign extended 32 bits and the adder connected to the PC? [8 marks]\n(b) Is this component necessary? If Yes, can you suggest another solution? If No, how can we remove it? [8 marks]',
      questionType: 'rubric',
      rubric: [
        { id: '2017-q1-r1', label: 'Part (a): explain that MIPS memory is Byte-Addressed with 4-byte Word-Aligned instructions, while branch immediate stores a Word Offset', marks: 4 },
        { id: '2017-q1-r2', label: 'Part (a): explain that Shift Left 2 multiplies by 4 (word → byte offset) and expands branch range 4× (to ±128 KB instead of ±32 KB)', marks: 4 },
        { id: '2017-q1-r3', label: 'Part (b): state clearly NO (not strictly necessary — it is a design optimization) and present concrete alternatives', marks: 4 },
        { id: '2017-q1-r4', label: 'Part (b): explain two removal alternatives & trade-offs: (1) store byte offset directly (4× smaller range ±32 KB) or (2) word-addressed PC/Instruction Memory', marks: 4 },
      ],
      modelAnswer:
        '(a) Why Shift Left 2 exists (§4.3 black datapath Figs. 4.9/4.11 & §2.10 PC-Relative Addressing):\nIn the MIPS single-cycle black datapath (P&H 5th Ed Figs. 4.9 & 4.11), the 16-bit branch immediate feeds `Sign-Extend` (16 → 32 bits) → `Shift Left 2` → `Branch Adder` (adding to `PC + 4`). MIPS memory is byte-addressed, and every instruction is exactly 4 bytes (word-aligned, so its address always ends in `00` in binary). Instead of wasting the 2 least-significant bits of the 16-bit branch immediate on always-zero bits, MIPS stores a signed WORD offset in the instruction. Shifting the sign-extended 32-bit offset left by 2 multiplies it by 4, converting the word offset to a byte offset before adding to PC+4: Target = (PC + 4) + (sext(imm) << 2). This expands the conditional branch range by 4× — from ±32 KB to ±128 KB (±2¹⁵ instructions).\n\n(b) Is it necessary? NO — it is a design optimization, not strictly mandatory.\nHow to remove it (alternatives & trade-offs):\n1. Store a byte offset directly in the 16-bit immediate field: removes the shifter, but shrinks branch range by 4× (to ±32 KB) and wastes 2 bits that are always 0.\n2. Make instruction memory and PC word-addressed internally (incrementing PC by 1 instead of 4): removes the shifter for instruction fetches, though byte addressing must be reconciled for data/PC visibility.\n3. Note: In hardware, a fixed shift-left-2 is just wire routing (zero logic gates, zero delay), so keeping it gives 4× branch range essentially for free!',
      answerAr:
        'السؤال ده بيربط بين Black Datapath في §4.3 وبين PC-Relative Branch Addressing في §2.10.\n• **الجزء (a) سبب وجود Shift-Left-2**: ذاكرة MIPS شغالة Byte-Addressed وكل تعليمة طولها `4 bytes` فآخر 2 bits في أي عنوان تعليمة دايماً أصفار. عشان كده MIPS بتخزن Word Offset جوه الـ 16 bits و Shift-Left-2 بتضرب في 4 لتحويله لـ Byte Offset، فمدى الفرع بيكبر أربع مرات من `±32 KB` لـ `±128 KB`.\n• **الجزء (b) هل هو ضروري؟ لأ**: نقدر نشيله لو خزنا Byte Offset مباشرة لكن المدى هيقل لـ `±32 KB` بس أو نخلّي PC و Instruction Memory يشتغلوا Word-Addressed بزيادة `PC + 1`. وفي الـ Hardware الإزاحة الثابتة مجرد توصيل أسلاك من غير Logic Gates ولا Delay.',
      steps: [
        {
          title: 'PC-Relative Branch Target Path in the Black Datapath (§4.3)',
          detail: 'في Black Datapath الـ 16-bit Word Offset بتعدي على Sign-Extend ثم Shift-Left-2 للضرب في 4 قبل جمعها على `PC + 4` في Branch Adder.',
          latex: '\\text{Target} = (PC + 4) + (\\text{sext}(\\text{imm}) \\ll 2)',
        },
        {
          title: 'The 4× Branch Range Gain at Zero Hardware Delay',
          detail: 'بنفس الـ 16 bits بناخد مدى `±128 KB` بدل `±32 KB` بالكامل. والإزاحة الثابتة بمقدار 2 في الـ Hardware مجرد أسلاك بدون Logic Gates.',
        },
        {
          title: 'Part (b) — Necessity, Removal Alternatives, and Trade-Offs',
          detail:
            'الإجابة No لأنه تحسين تصميمي مش شرط إجباري. البديل الأول تخزين Byte Offset مباشرة مقابل تقلص المدى أربع مرات، والتاني جعل PC و Instruction Memory شغالين Word-Addressed بـ `PC + 1`.',
        },
      ],
      pitfalls:
        'في الجزء (b) متكتبش No وبس من غير ما تشرح بديل الإزالة وتذكر المقابل وهو تقلص مدى الفرع أربع مرات لو خزنا Byte Offset مباشرة.',
      sourceNote: 'Fall 2016 / Jan 2017 Final (CS322) — Q1(a,b) [16 marks] · P&H 5th Ed §4.3 Black Datapath (Figs. 4.9/4.11) & §2.10.',
    },
    {
      id: '2017-q2',
      year: 2017,
      examTag: 'Final 2017',
      label: 'Q2',
      marks: 24,
      scope: 'in',
      topic: 'ch2-pointers-systems',
      prompt:
        'Below are 2 versions of a procedure to increment the contents of an array:\n\nincrement1(int array[], int size) {\n    int i;\n    for (i = 0; i < size; i++)\n        array[i] = array[i] + 1;\n}\n\nincrement2(int *array, int size) {\n    int *i;\n    for (i = &array[0]; i < &array[size]; i++)\n        *i = *i + 1;\n}\n\n(a) Translate both into assembly code for the MIPS R2000. [8 marks]\n(b) Translate both into machine code for the same processor. [8 marks]\n(c) Should we expect different performance? Explain your answer. [8 marks]\n\n(Scope note: focus on the two §2.14 loop bodies without §2.8 procedure prologue/epilogue or jr $ra.)',
      code: `void increment1(int array[], int size) {
    for (int i = 0; i < size; i++)
        array[i] = array[i] + 1;
}

void increment2(int *array, int size) {
    for (int *p = &array[0]; p < &array[size]; p++)
        *p = *p + 1;
}`,
      language: 'c',
      questionType: 'rubric',
      rubric: [
        { id: '2017-q2-r1', label: 'Part (a): increment1 (Array Indexing) computes sll ×4 + add inside the loop', marks: 4 },
        { id: '2017-q2-r2', label: 'Part (a): increment2 (Pointer Walk) computes end address once outside the loop, advances pointer by +4, and compares with sltu', marks: 4 },
        { id: '2017-q2-r3', label: 'Part (b): accurate machine code encoding including beq offsets (+7 and +5) and j Loop2 = 0x0810000D', marks: 8 },
        { id: '2017-q2-r4', label: 'Part (c): compare per-iteration instruction count (2 fewer instructions for pointer: 7 vs 9, or 6 vs 8 bottom-tested) + Optimizing Compiler role', marks: 8 },
      ],
      modelAnswer:
        '(a) MIPS R2000 loops ($a0 = array, $a1 = size):\n\n# increment1 (Array Indexing — 9 instructions/iteration in top-tested loop, 8 if bottom-tested):\n  0: add  $t0, $zero, $zero    # i = 0\n  1: Loop1: slt  $t1, $t0, $a1\n  2:        beq  $t1, $zero, Done1\n  3:        sll  $t2, $t0, 2   # 4*i (inside loop!)\n  4:        add  $t2, $a0, $t2 # &array[i] (inside loop!)\n  5:        lw   $t3, 0($t2)\n  6:        addi $t3, $t3, 1\n  7:        sw   $t3, 0($t2)\n  8:        addi $t0, $t0, 1\n  9:        j    Loop1\n 10: Done1:\n\n# increment2 (Pointer Walk — 7 instructions/iteration in top-tested loop, 6 if bottom-tested):\n 10: sll  $t1, $a1, 2          # size * 4 (moved OUTSIDE loop!)\n 11: add  $t1, $a0, $t1        # end = &array[size]\n 12: add  $t0, $a0, $zero      # p = &array[0]\n 13: Loop2: sltu $t2, $t0, $t1 # unsigned address compare\n 14:        beq  $t2, $zero, Done2\n 15:        lw   $t3, 0($t0)\n 16:        addi $t3, $t3, 1\n 17:        sw   $t3, 0($t0)\n 18:        addi $t0, $t0, 4   # p++ advances by 4 bytes\n 19:        j    Loop2\n 20: Done2:\n\n(b) Machine Code (base 0x00400000; Loop1 = 0x00400004 → 0x08100001; Loop2 = 0x00400034 → 0x0810000D): see verified table in Steps.\n\n(c) Performance comparison (§2.14):\n- Without compiler optimization, increment2 eliminates the per-iteration index scaling (`sll` + `add`), reducing the loop body by 2 instructions per iteration (from 8 to 6 instr/iter in P&H’s bottom-tested layout, or 9 to 7 in the top-tested layout above).\n- With modern optimizing compilers (Strength Reduction & Induction Variable Elimination), the compiler automatically converts increment1 into pointer code, so both achieve virtually identical performance and identical sequential cache behavior!',
      modelCode: `# === increment1 (Array Index) ===
        add  $t0, $zero, $zero   # i = 0
Loop1:  slt  $t1, $t0, $a1       # i < size?
        beq  $t1, $zero, Done1
        sll  $t2, $t0, 2         # 4 * i  (repeated every iteration!)
        add  $t2, $a0, $t2       # &array[i]
        lw   $t3, 0($t2)
        addi $t3, $t3, 1
        sw   $t3, 0($t2)
        addi $t0, $t0, 1         # i++
        j    Loop1
Done1:

# === increment2 (Pointer) ===
        sll  $t1, $a1, 2         # size * 4 (once outside loop!)
        add  $t1, $a0, $t1       # end = &array[size]
        add  $t0, $a0, $zero     # p = &array[0]
Loop2:  sltu $t2, $t0, $t1       # p < end? (unsigned addresses)
        beq  $t2, $zero, Done2
        lw   $t3, 0($t0)
        addi $t3, $t3, 1
        sw   $t3, 0($t0)
        addi $t0, $t0, 4         # p++ (4 bytes!)
        j    Loop2
Done2:`,
      modelLanguage: 'mips',
      answerAr:
        '(a) في `increment1` (Array Indexing) بنضطر ننفّذ `sll` و `add` جوه الـ Loop في كل Iteration عشان نحسب `&array[i]`. أما في `increment2` (Pointer Walk) فبنطلع حساب `size * 4` برا الـ Loop مرة واحدة، وجوه الـ Loop بنزود الـ Pointer `p` بـ `+4 bytes` مباشرةً ونقارن الـ Addresses بـ `sltu` (Unsigned Compare).\n(b) أهم التشفير (عند Base Address `0x00400000`): في `increment1`: `slt = 0x0105482A`، `beq Done1 (+7) = 0x11200007`، `j Loop1 = 0x08100001`. وفي `increment2` (تبدأ عند `0x00400028` و `Loop2` عند `0x00400034`): `sltu = 0x0109502B`، `beq Done2 (+5) = 0x11400005`، `addi $t0,$t0,4 = 0x21080004`، و **`j Loop2 = 0x0810000D`**!\n(c) مقارنة الـ Performance (§2.14): من غير Compiler Optimization، `increment2` بتوفر 2 instructions في كل Iteration (`sll` + `add`: يعني 6 مقابل 8 في صيغة الكتاب المختصرة، أو 7 مقابل 9 فوق) فبتكون أسرع؛ أما مع Modern Optimizing Compilers (اللي بتعمل Strength Reduction و Induction Variable Elimination) فالـ Compiler بيحوّل `increment1` تلقائياً لكود Pointers فالأداء والـ Cache Locality بيتساووا تماماً!',
      steps: [
        {
          title: '1. Machine Code Table for increment1 (0x00400000 – 0x00400024)',
          detail: 'كل Instruction بالـ Hex الدقيق:',
          table: {
            headers: ['Address', 'Instruction', 'Hex'],
            rows: [
              ['0x00400000', 'add $t0, $zero, $zero', '0x00004020'],
              ['0x00400004', 'Loop1: slt $t1, $t0, $a1', '0x0105482A'],
              ['0x00400008', 'beq $t1, $zero, Done1 (+7)', '0x11200007'],
              ['0x0040000C', 'sll $t2, $t0, 2', '0x00085080'],
              ['0x00400010', 'add $t2, $a0, $t2', '0x008A5020'],
              ['0x00400014', 'lw $t3, 0($t2)', '0x8D4B0000'],
              ['0x00400018', 'addi $t3, $t3, 1', '0x216B0001'],
              ['0x0040001C', 'sw $t3, 0($t2)', '0xAD4B0000'],
              ['0x00400020', 'addi $t0, $t0, 1', '0x21080001'],
              ['0x00400024', 'j Loop1 (0x00100001)', '0x08100001'],
            ],
          },
        },
        {
          title: '2. Machine Code Table for increment2 (0x00400028 – 0x0040004C)',
          detail: 'لاحظ إن `Loop2` عند `0x00400034`، وبقسمتها على 4 (`>> 2`) بتطلع `0x0010000D` ← يبقى `j Loop2 = 0x0810000D`:',
          table: {
            headers: ['Address', 'Instruction', 'Hex'],
            rows: [
              ['0x00400028', 'sll $t1, $a1, 2', '0x00054880'],
              ['0x0040002C', 'add $t1, $a0, $t1', '0x00894820'],
              ['0x00400030', 'add $t0, $a0, $zero', '0x00804020'],
              ['0x00400034', 'Loop2: sltu $t2, $t0, $t1', '0x0109502B'],
              ['0x00400038', 'beq $t2, $zero, Done2 (+5)', '0x11400005'],
              ['0x0040003C', 'lw $t3, 0($t0)', '0x8D0B0000'],
              ['0x00400040', 'addi $t3, $t3, 1', '0x216B0001'],
              ['0x00400044', 'sw $t3, 0($t0)', '0xAD0B0000'],
              ['0x00400048', 'addi $t0, $t0, 4', '0x21080004'],
              ['0x0040004C', 'j Loop2 (0x0010000D)', '0x0810000D'],
            ],
          },
        },
        {
          title: '3. Part (c) Performance Analysis: 8 vs 6 (or 9 vs 7) + Compiler Optimization',
          detail:
            'في كل Iteration، نسخة الـ Pointer بتشيل `sll` و `add` (توفير 22.2% في الكود فوق: 7 مقابل 9 تعليمات/دورة، أو 25% في صيغة الكتاب §2.14 بالـ bottom-tested loop: 6 مقابل 8). لكن الـ Modern Optimizing Compiler بيعمل Strength Reduction وبيطلع نفس الكود السريع للاتنين!',
        },
      ],
      pitfalls:
        'فخّين مشهورين: (1) زيادة الـ Pointer بـ `+1` بدل `+4` في `increment2`، (2) إنك تقول في (c) "الـ Pointers أسرع دايماً" من غير ما تذكر إن الـ Optimizing Compiler بيحوّل الـ Array Indexing لـ Pointer Walk تلقائياً!',
      sourceNote: 'Fall 2016 / Jan 2017 Final (CS322) — Q2(a,b,c) [24 marks] · P&H 5th Ed §2.14 (Arrays vs Pointers).',
    },
    {
      id: '2017-q3a',
      year: 2017,
      examTag: 'Final 2017',
      label: 'Q3(a)',
      marks: 8,
      scope: 'in',
      topic: 'ch1-performance',
      groupId: '2017-q3-chain',
      prompt:
        'Consider 3 different implementations of the same ISA: P1 (clock rate = 3 GHz, CPI = 1.5), P2 (clock rate = 2.5 GHz, CPI = 1.0), and P3 (clock rate = 4.0 GHz, CPI = 2.2).\n(a) In terms of instructions per second (IPS), which processor is the fastest and which is the slowest? [8 marks]',
      questionType: 'mcq',
      options: [
        'P2 is fastest (2.5 × 10⁹ IPS) and P3 is slowest (1.818 × 10⁹ IPS)',
        'P3 is fastest (4.0 × 10⁹ IPS) and P2 is slowest (2.5 × 10⁹ IPS)',
        'P1 is fastest (2.0 × 10⁹ IPS) and P3 is slowest (1.818 × 10⁹ IPS)',
        'P2 is fastest (2.5 × 10⁹ IPS) and P1 is slowest (2.0 × 10⁹ IPS)',
      ],
      answer: 0,
      modelAnswer:
        'IPS = Clock Rate / CPI:\n• P1 = 3.0 × 10⁹ / 1.5 = 2.000 × 10⁹ IPS\n• P2 = 2.5 × 10⁹ / 1.0 = 2.500 × 10⁹ IPS  ← Fastest!\n• P3 = 4.0 × 10⁹ / 2.2 = 1.818 × 10⁹ IPS  ← Slowest!\n\nEven though P3 has the highest clock rate (4 GHz), its high CPI (2.2) makes it the slowest processor. P2 wins because its low CPI (1.0) outweighs its lower frequency.',
      answerAr:
        'المقياس هنا هو `IPS = Clock Rate / CPI` (Instructions Per Second):\n• `P1 = 3×10⁹ / 1.5 = 2.0 × 10⁹ IPS`\n• `P2 = 2.5×10⁹ / 1.0 = 2.5 × 10⁹ IPS` (الأسرع — Fastest!)\n• `P3 = 4.0×10⁹ / 2.2 = 1.818 × 10⁹ IPS` (الأبطأ — Slowest!)\nالمفارقة الشهيرة: `P3` عنده أعلى Clock Rate (`4 GHz`) ومع ذلك طلع أبطأ واحد بسبب الـ CPI العالي (`2.2`)!',
      steps: [
        {
          title: '1. Instructions Per Second (IPS) Formula',
          detail: 'بنقسم الـ Clock Rate (`f`) على الـ Average CPI:',
          latex: '\\text{IPS} = \\frac{f}{CPI}',
        },
        {
          title: '2. Side-by-Side Comparison of P1, P2, and P3',
          detail: 'جدول المقارنة المباشر بين التلاتة:',
          table: {
            headers: ['Processor', 'Clock Rate f', 'CPI', 'IPS = f / CPI', 'Rank'],
            rows: [
              ['P1', '3.0 GHz', '1.5', '2.000 × 10⁹ IPS', '2nd'],
              ['P2', '2.5 GHz', '1.0', '2.500 × 10⁹ IPS', 'Fastest'],
              ['P3', '4.0 GHz', '2.2', '1.818 × 10⁹ IPS', 'Slowest'],
            ],
          },
        },
      ],
      pitfalls:
        'أوعى ترتب الـ Processors حسب الـ Clock Rate لوحده! أعلى Clock Rate (`4 GHz` في P3) ضاع تماماً بسبب الـ CPI العالي (`2.2`).',
      sourceNote: 'Fall 2016 / Jan 2017 Final — Q3(a) [8 marks] · Identical to P&H 5th Ed Exercise 1.5(a).',
    },
    {
      id: '2017-q3b',
      year: 2017,
      examTag: 'Final 2017',
      label: 'Q3(b)',
      marks: 8,
      scope: 'in',
      topic: 'ch1-performance',
      groupId: '2017-q3-chain',
      dependsOnId: '2017-q3a',
      parentContext: 'Same three processors: P1 (3 GHz, CPI 1.5), P2 (2.5 GHz, CPI 1.0), and P3 (4.0 GHz, CPI 2.2).',
      prompt:
        '(b) If all 3 processors each execute a program in 10 seconds, find the number of clock cycles and the number of instructions for each processor. [8 marks]\n\n(Enter the number of instructions executed by P2 in billions ×10⁹ over 10 seconds; the full table for all 3 processors is in the solution.)',
      questionType: 'numeric',
      answer: 25,
      tolerance: 0.1,
      unit: '×10⁹ instructions (P2)',
      expectFormat: 'decimal',
      diagnoseWrong: [
        {
          value: 20,
          tolerance: 0.1,
          message: '`20 × 10⁹` ده الـ Instruction Count بتاع P1 (مش P2)! لـ P2: `2.5 GHz × 10 s / 1.0 = 25 × 10⁹`.',
        },
        {
          value: 18.18,
          tolerance: 0.2,
          message: '`18.18 × 10⁹` ده الـ Instruction Count بتاع P3! المطلوب هنا P2 وهو `25 × 10⁹`.',
        },
      ],
      modelAnswer:
        'Cycles = f × T (with T = 10 s), and Instructions (IC) = Cycles / CPI = IPS × T:\n• P1: Cycles = 30 × 10⁹,   IC = 30 × 10⁹ / 1.5 = 20.00 × 10⁹ instructions\n• P2: Cycles = 25 × 10⁹,   IC = 25 × 10⁹ / 1.0 = 25.00 × 10⁹ instructions\n• P3: Cycles = 40 × 10⁹,   IC = 40 × 10⁹ / 2.2 = 18.18 × 10⁹ instructions',
      answerAr:
        'الـ Clock Cycles = `f × 10 s`، والـ Instruction Count (`IC`) = `Cycles / CPI` (أو `IPS × 10`):\n• `P1`: 30 مليار Clock Cycles، و 20 مليار Instructions.\n• `P2`: 25 مليار Clock Cycles، و 25 مليار Instructions.\n• `P3`: 40 مليار Clock Cycles، و 18.18 مليار Instructions.\nلاحظ إن P3 استهلك أكبر عدد Clock Cycles (40 مليار) ومع ذلك نفّذ أقل Instruction Count (18.18 مليار)!',
      steps: [
        {
          title: '1. Clock Cycles and Instruction Count Formulas',
          detail: 'من الـ CPU Performance Equation بنحسب الـ Clock Cycles والـ Instruction Count (`IC`) مباشرة:',
          latex: '\\text{Cycles} = f \\times T, \\qquad IC = \\frac{\\text{Cycles}}{CPI}',
        },
        {
          title: '2. Complete Results Table for All 3 Processors (T = 10 s)',
          detail: 'دايماً اتأكد إن `IC × CPI = Cycles` في كل صف:',
          table: {
            headers: ['Processor', 'Clock Cycles', 'Instructions (IC)', 'Check (IC × CPI)'],
            rows: [
              ['P1 (3 GHz, CPI 1.5)', '30 × 10⁹', '20.00 × 10⁹', '20 × 1.5 = 30 ✓'],
              ['P2 (2.5 GHz, CPI 1.0)', '25 × 10⁹', '25.00 × 10⁹', '25 × 1.0 = 25 ✓'],
              ['P3 (4.0 GHz, CPI 2.2)', '40 × 10⁹', '18.18 × 10⁹', '18.18 × 2.2 = 40 ✓'],
            ],
          },
        },
      ],
      pitfalls:
        'أوعى تضرب الـ Clock Cycles في CPI بدل ما تقسمها عليه! الـ Instruction Count لازم يكون أقل من أو يساوي الـ Cycles طالما `CPI ≥ 1`.',
      sourceNote: 'Fall 2016 / Jan 2017 Final — Q3(b) [8 marks] · Identical to P&H 5th Ed Exercise 1.5(b).',
    },
    {
      id: '2017-q3c',
      year: 2017,
      examTag: 'Final 2017',
      label: 'Q3(c)',
      marks: 8,
      scope: 'in',
      topic: 'ch1-performance',
      groupId: '2017-q3-chain',
      dependsOnId: '2017-q3a',
      parentContext: 'Three processors: P1 = 3 GHz, P2 = 2.5 GHz, and P3 = 4.0 GHz (same Instruction Count IC).',
      prompt:
        '(c) If we try to reduce the execution time by 30%, which leads to an increase of 20% in the CPI, what clock rate should we have? [8 marks]\n\n(Enter the required new clock rate for P1 in GHz; the full solution lists P1, P2, and P3.)',
      questionType: 'numeric',
      answer: 5.143,
      tolerance: 0.05,
      unit: 'GHz (P1)',
      expectFormat: 'decimal',
      diagnoseWrong: [
        {
          value: 1.714,
          tolerance: 0.02,
          message: '`1.7143` ده معامل الضرب (`1.20 / 0.70`)! اضربه في Clock Rate بتاع P1 (`3 GHz`) يطلع `5.143 GHz`.',
        },
        {
          value: 12,
          tolerance: 0.2,
          message: 'فخ 30%! تقليل الـ Execution Time بـ 30% معناه `T_new = 0.70 T_old` (مش `0.30`)! فـ `f_new = (1.20 / 0.70) × 3 = 5.143 GHz`.',
        },
        {
          value: 4.286,
          tolerance: 0.05,
          message: '`4.286 GHz` ده الحل الصح لـ P2! ولـ P1 الناتج = `3 × 1.7143 = 5.143 GHz`.',
        },
        {
          value: 6.857,
          tolerance: 0.05,
          message: '`6.857 GHz` ده الحل الصح لـ P3! ولـ P1 الناتج = `3 × 1.7143 = 5.143 GHz`.',
        },
      ],
      modelAnswer:
        'With unchanged IC, T = IC × CPI / f gives:\n  T_new / T_old = (CPI_new / CPI_old) × (f_old / f_new)\n\nSubstitute T_new = 0.70 T_old (30% reduction) and CPI_new = 1.20 CPI_old (20% increase):\n  0.70 = 1.20 × (f_old / f_new)\n  f_new = (1.20 / 0.70) × f_old = 1.7143 × f_old\n\nApplying to all three processors:\n• P1: 3.0 × 1.7143 = 5.143 GHz\n• P2: 2.5 × 1.7143 = 4.286 GHz\n• P3: 4.0 × 1.7143 = 6.857 GHz',
      answerAr:
        'الـ Instruction Count (`IC`) ثابت؛ تقليل الـ Execution Time بنسبة 30% معناه `T_new = 0.70 T_old`، وزيادة الـ CPI بنسبة 20% معناها `CPI_new = 1.20 CPI_old`.\nبالتعويض في الـ Performance Ratio Equation: `0.70 = 1.20 × (f_old / f_new)` ⇒ `f_new = (1.20 / 0.70) × f_old = 1.7143 × f_old`.\nنطبّق على التلاتة:\n• `P1 = 3.0 × 1.7143 = 5.143 GHz`\n• `P2 = 2.5 × 1.7143 = 4.286 GHz`\n• `P3 = 4.0 × 1.7143 = 6.857 GHz`.',
      steps: [
        {
          title: '1. Set Up the Performance Ratio Equation (Constant IC)',
          detail: 'بنقسم معادلة الـ Execution Time الجديد على القديم فـ `IC` بيتختصر:',
          latex: '\\frac{T_{\\text{new}}}{T_{\\text{old}}} = \\frac{CPI_{\\text{new}}}{CPI_{\\text{old}}} \\cdot \\frac{f_{\\text{old}}}{f_{\\text{new}}}',
        },
        {
          title: '2. Substitute Ratios and Solve for f_new',
          detail: 'تقليل 30% يعني `0.70`، وزيادة 20% يعني `1.20`:',
          latex: '0.70 = 1.20 \\cdot \\frac{f_{\\text{old}}}{f_{\\text{new}}} \\implies f_{\\text{new}} = \\frac{1.20}{0.70} f_{\\text{old}} = 1.7143\\, f_{\\text{old}}',
        },
        {
          title: '3. Required Clock Rate for All 3 Processors',
          detail: 'بنضرب كل Clock Rate أصلي في `1.7143`:',
          table: {
            headers: ['Processor', 'Original Clock Rate f_old', 'Multiplier (1.2 / 0.7)', 'Required Clock Rate f_new'],
            rows: [
              ['P1', '3.0 GHz', '× 1.7143', '5.143 GHz'],
              ['P2', '2.5 GHz', '× 1.7143', '4.286 GHz'],
              ['P3', '4.0 GHz', '× 1.7143', '6.857 GHz'],
            ],
          },
        },
      ],
      pitfalls:
        'فخّين كلاسيكيين: (1) كتابة `0.30` بدل `0.70` (تقليل 30% يعني بيتبقى 70%)، (2) جمع `+0.20` على CPI بدل الضرب في `1.20` (الزيادة نسبية 20%!).',
      sourceNote: 'Fall 2016 / Jan 2017 Final — Q3(c) [8 marks] · Identical to P&H 5th Ed Exercise 1.5(c).',
    },
    {
      id: '2017-q4',
      year: 2017,
      examTag: 'Final 2017',
      label: 'Q4',
      marks: 8,
      scope: 'in',
      topic: 'ch5-hierarchy-locality',
      prompt:
        'Write 2 versions of a small C or C++ program to demonstrate how you may use concept(s) you learned in the course to enhance your programming. Explain the concept(s) and how it or they affect the program. [8 marks]',
      questionType: 'rubric',
      rubric: [
        { id: '2017-q4-r1', label: 'Write two functionally equivalent C/C++ versions (unoptimized vs enhanced)', marks: 4 },
        { id: '2017-q4-r2', label: 'Accurately name the architectural concept(s) (Spatial/Temporal Locality, Pointer Induction, Strength Reduction, or Make the Common Case Fast)', marks: 2 },
        { id: '2017-q4-r3', label: 'Connect directly to the CPU Performance Equation (lowering CPI via fewer Cache Misses, or reducing dynamic IC inside the loop)', marks: 2 },
      ],
      modelAnswer:
        'Example comparing Version 1 (slow) vs Version 2 (enhanced) using Spatial Locality on a 2D array (row-major vs column-major):\n\n// Version 1 (Poor Spatial Locality — Column-Major):\nfor (int j = 0; j < 1024; j++)\n    for (int i = 0; i < 1024; i++)\n        sum += A[i][j];\n\n// Version 2 (Exploits Spatial + Temporal Locality — Row-Major):\nfor (int i = 0; i < 1024; i++)\n    for (int j = 0; j < 1024; j++)\n        sum += A[i][j];\n\nArchitectural Explanation:\n• In C, 2D arrays are stored row-major. Version 2 walks adjacent words (+4 bytes), so each cache block fetched from DRAM serves multiple consecutive elements (Spatial Locality), while `sum`, `i`, `j` remain in registers/L1 (Temporal Locality).\n• Effect on CPU Performance Equation (T = IC × CPI × Tc): dramatically lowers average CPI by eliminating memory stall cycles from cache misses!\n• Bonus second concept: Replacing `array[i]` indexing with pointer increment (`*p++`) or replacing `x * 4` with `x << 2` (Strength Reduction) reduces dynamic IC inside tight loops.',
      modelCode: `/* Version 1: Slow (Column-Major -> poor spatial locality, high cache miss rate) */
long long sum_slow(int A[1024][1024]) {
    long long s = 0;
    for (int j = 0; j < 1024; j++)
        for (int i = 0; i < 1024; i++)
            s += A[i][j];      /* stride = 4096 bytes -> frequent cache misses */
    return s;
}

/* Version 2: Fast (Row-Major -> contiguous access, exploits spatial & temporal locality) */
long long sum_fast(int A[1024][1024]) {
    long long s = 0;
    for (int i = 0; i < 1024; i++)
        for (int j = 0; j < 1024; j++)
            s += A[i][j];      /* stride = 4 bytes -> high cache hit rate */
    return s;
}`,
      modelLanguage: 'c',
      answerAr:
        'أقوى إجابة وأضمنها للـ 8 درجات: بنكتب نسختين لجمع 2D Array بلغة C — النسخة الأولى Column-Major (بطيئة، بتنط `4096 bytes` في كل خطوة فبتضرب Cache Misses كتير) والنسخة التانية Row-Major (سريعة، بتمشي متجاور `+4 bytes` في كل خطوة فبتستغل Spatial Locality و Temporal Locality). وبعدين نربطها بالـ CPU Performance Equation (`T = IC × CPI / f`): تقليل الـ Cache Misses بيقلل الـ Memory Stall Cycles فينزّل الـ Average CPI ويسرّع البرنامج عدة أضعاف بنفس الـ IC!',
      steps: [
        {
          title: '1. Present Two Functionally Equivalent Versions',
          detail: 'Version 1: Column-Major (الـ Inner Loop على `i`). Version 2: Row-Major (الـ Inner Loop على `j`). نفس الناتج الرياضي ونفس الـ Instruction Count تقريباً، لكن فرق سرعة ضخم!',
        },
        {
          title: '2. Connect to Course Concepts & CPU Performance Equation',
          detail:
            'Version 2 بتستغل Spatial Locality و Temporal Locality فبتقلل الـ Cache Misses وتنزّل Average CPI. وممكن تضيف مفهوم تاني زي Pointer Walk أو Strength Reduction (`x << 2` بدل `x * 4`) لتقليل Dynamic IC و CPI.',
        },
      ],
      pitfalls:
        'أوعى تكتب حيلة برمجية عادية من غير ما تربطها بمفاهيم الكورس (Spatial/Temporal Locality، Cache Misses، Dynamic IC، Average CPI، أو Strength Reduction)!',
      sourceNote: 'Fall 2016 / Jan 2017 Final (CS322) — Q4 [8 marks] · P&H 5th Ed §§1.2, 1.6, 2.14.',
    },
  ],
}
