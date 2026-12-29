import type { PastExam } from '../../types'

export const exam2009: PastExam = {
  id: 'final-2009',
  year: 2009,
  kind: 'final',
  title: 'Fall 2009 Final — CS322 Computer Architecture and Organization',
  courseCode: 'CS322',
  date: 'Saturday, January 16, 2010',
  duration: '2 hours',
  totalMarks: 65,
  instructor: 'Dr. Ahmed Shawky Moussa',
  file: '2009.pdf',
  highlight: 'Amdahl Blue Gene (66.56%) + Ch 4 Pipeline Hazards & HW/SW Speedup (Q4, 15m) + reverse C & 5-instruction encoding (Q5)',
  notes: [
    'All 65 marks are 100% IN Final Exam scope: Q1 (Amdahl’s Law, 10m), Q2 (Single-Cycle vs Multi-Cycle, 10m), Q3 (§4.4 Fig. 4.24 Next-PC MUX merging, 10m), Q4 (Ch 4 Pipeline Stalls & HW/SW Speedup, 15m), Q5 (reverse MIPS → C & Encoding, 15m), and Q6 (CPU Execution Time, 5m).',
    'Original paper errata: Q5 writes "Consider the code segment above in Question 5" while referring to the code in Q4; also offset=10 in lw $3, 10($4) is not word-aligned (a typo on the original exam sheet).',
  ],
  questions: [
    {
      id: '2009-q1',
      year: 2009,
      examTag: 'Final 2009',
      label: 'Q1',
      marks: 10,
      scope: 'in',
      topic: 'ch1-amdahl',
      prompt:
        'A program takes 5 hours to run on a regular computer. 40% of the program code is parallelizable. What is the maximum percentage of speedup possible if the program runs on an IBM Blue Gene computer with 1024 processors? Justify your answer. [10 marks]\n\n(Enter the maximum percentage of speedup %.)',
      questionType: 'numeric',
      answer: 66.56,
      tolerance: 0.12,
      unit: '%',
      expectFormat: 'percent',
      accept: ['66.56', '66.6', '66.56%', '66.6%'],
      diagnoseWrong: [
        {
          value: 1.6656,
          tolerance: 0.02,
          message:
            'شاطر إنك حسبت الـ Speedup Factor (`1.6656×`)، بس السؤال طالب Percentage of Speedup: `(1.6656 − 1) × 100 = 66.56%`!',
        },
        {
          value: 166.56,
          tolerance: 1,
          message:
            'نسيت تطرح 1! الـ Speedup Factor `1.6656×` معناه زيادة في السرعة بنسبة `(1.6656 − 1) × 100 = 66.56%` مش `166.56%`!',
        },
        {
          value: 40,
          tolerance: 0.5,
          message:
            '40% دي الـ `% Time Saved = (1 − 1/S) × 100%`، لكن الـ `% Speedup` هي `(S − 1) × 100 = 66.56%`!',
        },
      ],
      modelAnswer:
        'Using Amdahl’s Law with enhanced (parallel) fraction f = 0.40, sequential fraction (1 − f) = 0.60, and n = 1024 processors:\n\n  S = 1 / ((1 − f) + f / n) = 1 / (0.60 + 0.40 / 1024) = 1 / 0.600390625 = 1.66558× ≈ 1.6656×\n\nPercentage of speedup = (S − 1) × 100% = (1.66558 − 1) × 100% = 66.56% (theoretical ceiling as n → ∞ is 1/0.60 = 1.6667×, i.e., 66.67%).\nNew execution time = 5 hours / 1.66558 ≈ 3.002 hours (time saved ≈ 39.96%).\nJustification: The 60% sequential portion cannot be parallelized and dominates execution time, creating an absolute speedup ceiling of 1/0.60 = 1.667×.',
      answerAr:
        'الـ Parallelizable Fraction هي `f = 0.40`، يعني الـ Sequential Fraction غير القابل للـ Parallelization هو `1 − f = 0.60` وعدد الـ Processors `n = 1024`. بتطبيق Amdahl’s Law (قانون أمدال): `S = 1 / (0.60 + 0.40/1024) = 1.66558×`. وبما إن السؤال طالب "percentage of speedup" بنحسب `(S − 1) × 100% = 66.56%` (والـ Speedup Ceiling عند ∞ معالج هو `1/0.60 = 1.6667×` يعني `66.67%`). الـ Execution Time بينزل من 5 ساعات لـ 3.002 ساعة بس لأن الـ 60% Sequential هي عنق الزجاجة.',
      steps: [
        {
          title: '1. Extract the Given Parameters',
          detail: 'الـ Parallelizable Fraction هو `f = 0.40`، والـ Sequential Fraction هو `1 − f = 0.60`، وعدد الـ Processors `n = 1024`، والـ Execution Time الأصلي `T_old = 5 hours`.',
        },
        {
          title: '2. Apply Amdahl’s Law for Speedup Factor S',
          detail: 'بنعوّض في معادلة Amdahl’s Law:',
          latex: 'S = \\frac{1}{(1 - f) + \\frac{f}{n}} = \\frac{1}{0.60 + \\frac{0.40}{1024}} = \\frac{1}{0.600390625} \\approx 1.6656\\times',
        },
        {
          title: '3. Convert Speedup Factor S to % Speedup',
          detail: 'بنطرح 1 ونضرب في 100% (وللتأكد: الـ Speedup Ceiling عند `n → ∞` هو `1/0.60 = 1.6667×` يعني `66.67%`):',
          latex: '\\%\\text{Speedup} = (S - 1) \\times 100\\% = (1.6656 - 1) \\times 100\\% = 66.56\\%',
        },
        {
          title: '4. Sanity Check with New Execution Time',
          detail:
            'الـ Execution Time الجديد `T_new = 5 × 0.60 + (5 × 0.40)/1024 = 3 + 0.00195 = 3.002 hours`. لاحظ إن `% Time Saved = (5 − 3.002)/5 = 39.96% ≈ 40%`، بينما `% Speedup = 66.56%`!',
        },
      ],
      pitfalls:
        'أكبر فخ في السؤال هو اللخبطة بين 3 أرقام: الـ Speedup Factor (`1.6656×`)، الـ `% Speedup = (S−1)×100%` (`66.56%`)، والـ `% Time Saved = (1−1/S)×100%` (`39.96%`). أوعى تكتب `166.6%`!',
      sourceNote: 'Fall 2009 Final (CS322) — Q1 [10 marks] · P&H 5th Ed §1.10.',
    },
    {
      id: '2009-q2',
      year: 2009,
      examTag: 'Final 2009',
      label: 'Q2',
      marks: 10,
      scope: 'in',
      topic: 'ch4-control',
      prompt:
        'Give three reasons for why computer industry preferred multi-cycle processor implementation over single-cycle designs. [10 marks]',
      questionType: 'rubric',
      rubric: [
        {
          id: '2009-q2-r1',
          label: 'Reason 1 (Clock Cycle Bottleneck): Single-cycle clock period is forced by the slowest instruction (lw: IF+ID+EX+MEM+WB), violating "Make the Common Case Fast"',
          marks: 3.5,
        },
        {
          id: '2009-q2-r2',
          label: 'Reason 2 (Hardware Duplication & Cost): Single-cycle cannot reuse functional units within one cycle, requiring separate IM/DM and extra PC+4 and Branch adders alongside the main ALU',
          marks: 3.5,
        },
        {
          id: '2009-q2-r3',
          label: 'Reason 3 (Variable Execution / Path to Pipelining): Faster instructions (R-type, beq) waste time waiting for lw’s cycle time; splitting into shorter stages unlocks variable cycles and pipelined throughput',
          marks: 3,
        },
      ],
      modelAnswer:
        'Three fundamental reasons the industry moved away from single-cycle designs (in-scope Single-Cycle weaknesses from §§4.1, 4.3, 4.5):\n\n1. Worst-Case Clock Cycle Bottleneck (Violates "Make the Common Case Fast"):\n   In a single-cycle processor, every instruction must finish in one clock cycle, so the clock period Tc is fixed by the longest critical path — `lw` (Instruction Memory + Register File + ALU + Data Memory + Register Write ≈ 800 ps). Even fast instructions like `beq` or R-type ALU ops are forced to wait for `lw`’s full cycle time.\n\n2. Hardware Duplication & Silicon Cost:\n   Because no functional unit can be used twice in the same clock cycle, a single-cycle datapath must duplicate hardware: separate Instruction Memory and Data Memory, plus two dedicated adders (`PC+4` and Branch Target) in addition to the main ALU. Multi-cycle designs reuse a single ALU and unified memory across consecutive cycles, shrinking area and cost.\n\n3. Shorter Cycles, Variable CPI & Foundation for Pipelining:\n   Breaking instruction execution into shorter, balanced steps allows simpler instructions (`beq`, R-type, `sw`) to finish in fewer cycles than `lw`, and directly lays the architectural foundation for 5-stage pipelining (overlapping stages at ~1/4 to 1/5 the single-cycle clock period).\n\n(Midterm 2 note: Single-cycle bottlenecks & why pipelining beats single-cycle in §§4.1/4.3/4.5 are IN scope; the 3rd-Edition non-pipelined Multi-Cycle FSM itself is excluded from 5th Ed.)',
      answerAr:
        'الـ Single-Cycle Datapath عنده تلات عيوب أساسية مقررة في §§4.1 و 4.3 و 4.5، بينما تفاصيل Multi-Cycle FSM من الطبعة التالتة مش مقررة.\n1. **زمن Clock Cycle محكوم بأبطأ تعليمة**: كل تعليمة بتستنى وقت `lw` اللي بتمر بالخمس وحدات كلهم، وده بيخالف قاعدة Make the Common Case Fast.\n2. **تكرار Hardware وزيادة التكلفة**: مينفعش وحدة تشتغل مرتين في نفس الدورة، فبنحتاج Instruction Memory منفصلة عن Data Memory مع 2 Adders إضافيين غير الـ ALU.\n3. **فتح الطريق للـ Pipelining**: تقسيم التنفيذ لخطوات قصيرة متوازنة بيسمح للأوامر الأسرع تخلص بدري وبيجهّز لـ 5-Stage Pipelining بمعدل Throughput أعلى.',
      steps: [
        {
          title: 'Clock Period Bottleneck in Single-Cycle',
          detail:
            'في Single-Cycle كل التعليمات بتاخد نفس زمن الدورة الطويل اللي بتحدده `lw` زي `800 ps` في §4.5. حتى التعليمات الأسرع زي `beq` بتستنى نفس الزمن الكامل.',
          latex: 'T_{\\text{single}} = \\max_{\\text{all instrs}}(T_{\\text{path}}) = T_{lw}',
        },
        {
          title: 'Single-Cycle vs Multi-Cycle and Pipelined Comparison',
          detail: 'الجدول بيلخص التلات أسباب ويقارن بين Single-Cycle والتصميمات متعددة المراحل بوضوح.',
          table: {
            headers: ['Design Aspect', 'Single-Cycle (§4.3)', 'Multi-Cycle (3rd Ed) / Pipelined (§4.5)'],
            rows: [
              ['Clock Cycle Time (Tc)', 'Long — bounded by slowest instr (lw)', 'Short — bounded by slowest single stage'],
              ['Hardware Reuse', 'Duplicated (IM + DM + ALU + 2 Adders)', 'Multi-cycle reuses ALU/Mem; Pipelined overlaps stages'],
              ['Fast Instructions (R/beq)', 'Waste idle time waiting for lw period', 'Finish in fewer cycles (Multi-cycle) or 1/cycle throughput (Pipelined)'],
              ['Design Principle', 'Violates "Make the Common Case Fast"', 'Respects common-case efficiency & higher throughput'],
            ],
          },
        },
      ],
      pitfalls:
        'متقولش إن Single-Cycle أسرع لمجرد إن `CPI = 1` بس. دايماً بص على المعادلة الكاملة لأن طول Clock Cycle بسبب `lw` بيضعّف الأداء الكلي.',
      sourceNote: 'Fall 2009 Final (CS322) — Q2 [10 marks] · Partial Midterm 2 Scope (P&H 5th Ed §§4.1, 4.3, 4.5).',
    },
    {
      id: '2009-q3',
      year: 2009,
      examTag: 'Final 2009',
      label: 'Q3',
      marks: 10,
      scope: 'in',
      topic: 'ch4-control',
      prompt:
        'Check Figure 5.24 on page 314. There are two adjacent MUXs on the upper right corner. Are they both needed or can we get rid of one or both of them? Justify your answer. [10 marks]',
      questionType: 'rubric',
      rubric: [
        {
          id: '2009-q3-r1',
          label: 'Identify the 3 mutually exclusive next-PC sources feeding the two upper-right MUXes: (1) PC+4, (2) Branch target, (3) Jump target',
          marks: 3,
        },
        {
          id: '2009-q3-r2',
          label: 'State clearly that we CANNOT remove both MUXes (3 distinct sources cannot directly drive one PC input port without bus contention)',
          marks: 3,
        },
        {
          id: '2009-q3-r3',
          label: 'Explain that we CAN eliminate one MUX by merging the two cascaded 2-to-1 MUXes into a single 3-to-1 MUX, saving 1 MUX propagation delay on the next-PC path',
          marks: 4,
        },
      ],
      modelAnswer:
        'Context: Figure 5.24 in P&H 3rd Ed (equivalent to Fig. 4.24 in 5th Ed) shows two cascaded 2-to-1 multiplexers in the upper-right corner selecting the next value of the PC:\n  • MUX 1 selects between `PC + 4` and the `Branch Target Address` ((PC+4) + (sext(imm) << 2)).\n  • MUX 2 selects between the output of MUX 1 and the `Jump Target Address` ((PC+4)[31:28] || (addr << 2)).\n\nAnswer & Justification:\n1. Can we get rid of BOTH MUXes? NO.\n   The PC register has only ONE 32-bit write input, yet three mutually exclusive next-PC candidates exist (`PC + 4`, `Branch target`, `Jump target`). Removing both MUXes would short-circuit all three sources together.\n\n2. Can we get rid of ONE of them? YES — by merging the two cascaded 2-to-1 MUXes into ONE 3-to-1 MUX.\n   • Because sequential execution, conditional branch, and unconditional jump are mutually exclusive for any single instruction, a single 3-to-1 MUX with inputs (`PC + 4`, `Branch target`, `Jump target`) replaces both 2-to-1 MUXes.\n   • Hardware benefit: Cuts the next-PC multiplexer delay from TWO serial MUX delays down to ONE MUX delay.\n   • Note: You CANNOT just delete one 2-to-1 MUX and keep a plain 2-to-1 MUX without dropping either `beq` or `j`, since a 2-to-1 MUX only accepts 2 inputs.\n\n(Midterm 2 scope note: Black-datapath PC sources & MUX consolidation are IN scope per §§4.1, 4.3; §4.4 blue control lines are excluded.)',
      answerAr:
        'في الزاوية العلوية اليمين من Single-Cycle Datapath فيه 2 MUXes من نوع 2-to-1 ورا بعض للاختيار بين تلات مصادر متعارضة لقيمة PC الجديدة وهي `PC + 4` و Branch Target و Jump Target.\n• **هل نقدر نشيل الاتنين؟ لأ**: مسجل PC ليه مدخل واحد بعرض 32-bit، فإزالة كل الـ MUXes هتعمل تصادم مباشر بين التلات مصادر.\n• **هل نقدر نشيل واحد؟ أيوه بدمجهم في 3-to-1 MUX واحد**: كل تعليمة بتختار مصدر واحد بس، فالدمج بيوفر تأخير MUX كامل على مسار PC.\nملحوظة المنهج: تحليل الخطوط السوداء للـ PC ودمج الـ MUXes مقرر في §§4.1 و 4.3، بينما الخطوط الزرقاء في §4.4 مستبعدة.',
      steps: [
        {
          title: 'Identify the Three Mutually Exclusive Next-PC Sources',
          detail: 'الجدول بيلخص التلات مسارات السوداء اللي داخلة على الزاوية العلوية اليمين لتحديث PC في §4.3.',
          table: {
            headers: ['Next-PC Candidate', 'Datapath Computation (Black Lines)', 'When Used'],
            rows: [
              ['Sequential Next PC', 'PC + 4 (dedicated +4 adder)', 'R-type, lw, sw, untaken beq'],
              ['Branch Target', '(PC + 4) + (sext(imm16) << 2)', 'Taken conditional branch (beq)'],
              ['Jump Target', '(PC + 4)[31:28] || (addr26 << 2)', 'Unconditional jump (j)'],
            ],
          },
        },
        {
          title: 'Why Both Cannot Be Removed — and How One MUX Is Saved',
          detail:
            'وجود تلات مصادر يمنع إزالة الـ MUXes بالكامل، لكن نقدر ندمج الاتنين في **3-to-1 MUX واحد** يختار بينهم مباشرة. الدمج ده بيقلل التأخير على مسار PC بمقدار تأخير MUX واحد.',
        },
      ],
      pitfalls:
        'متقولش نقدر نشيل واحد ونسيب 2-to-1 MUX عادي لأننا وقتها هنخسر مسار `beq` أو مسار `j` تماماً. لازم توضح إنه بيتحول لـ 3-to-1 MUX عشان يستوعب التلات مصادر.',
      sourceNote: 'Fall 2009 Final (CS322) — Q3 [10 marks] · Partial Midterm 2 Scope (P&H 5th Ed §§4.1, 4.3; Fig. 5.24 3rd Ed = Fig. 4.24 5th Ed).',
    },
    {
      id: '2009-q4',
      year: 2009,
      examTag: 'Final 2009',
      label: 'Q4',
      marks: 15,
      scope: 'in',
      topic: 'ch4-data-hazards',
      prompt:
        'Consider the following code segment:\n  lw    $3, 10($4)\n  beq   $3, $5, loop\n  sw    $9, 0($7)\n  addiu $9, $5, 9\nloop: slt $1, $3, $5\n\n(a) Assuming no hazard solutions, which cycles must be stalled? Complete the pipeline table. [6 marks]\n(b) How much better can hardware solutions alone improve performance? [6 marks]\n(c) How much better can software solutions alone improve performance? [3 marks]',
      code: `lw    $3, 10($4)
beq   $3, $5, loop
sw    $9, 0($7)
addiu $9, $5, 9
loop: slt $1, $3, $5`,
      language: 'mips',
      questionType: 'rubric',
      rubric: [
        {
          id: '2009-q4-r1',
          label: 'Part (a) [6m]: Identify lw→beq RAW on $3 (2 data stalls: CC3–4) + beq control hazard (3 stalls in MEM-resolved pipeline) → 14 cycles (Not Taken) / 12 cycles (Taken) with complete pipeline diagram',
          marks: 6,
        },
        {
          id: '2009-q4-r2',
          label: 'Part (b) [6m]: Apply HW Forwarding + Hazard Detection Unit (1 load-use stall) + Predict-Not-Taken (0 control stalls) → 10 cycles (14/10 = 1.40× speedup, +40%)',
          marks: 6,
        },
        {
          id: '2009-q4-r3',
          label: 'Part (c) [3m]: Prove pure SW scheduling alone gives 0% speedup (1.00×) due to control dependence on beq + WAR anti-dependence on $9 + RAW on $3 for slt (plus §4.5 Branch Delay Slot slt bonus)',
          marks: 3,
        },
      ],
      modelAnswer:
        '(a) No Hazard Solutions (5-stage pipeline, split-cycle RF write-1st-half/read-2nd-half, MEM-resolved beq, stall on hazards) [6 marks]:\n• RAW Data Hazard on $3 (`lw $3` → `beq $3`): `lw` writes `$3` in WB (CC5), so `beq` must stall **2 cycles** (CC3, CC4) before entering ID in CC5.\n• Control Hazard on `beq`: Branch outcome is resolved in MEM (CC7), stalling the next fetch for **3 control cycles** (CC5, CC6, CC7) until CC8.\n• Note on `sw $9` → `addiu $9`: This is a **WAR** (Write-After-Read) anti-dependence, NOT a RAW hazard — causes 0 pipeline stalls in-order.\n• Total Cycles:\n  – **Branch Not Taken (all 5 instructions):** `I5 (slt)` finishes WB in **CC14** → **14 cycles** (`9 ideal + 2 data + 3 control`).\n  – **Branch Taken (`lw, beq, slt` only):** `I5 (slt)` fetches in CC8 and finishes WB in **CC12** → **12 cycles**.\n\n(b) Hardware Solutions Alone (Forwarding + Hazard Detection Unit + §4.5 Predict-Not-Taken) [6 marks]:\n• With EX-stage comparison + MEM/WB→EX forwarding + Predict-Not-Taken:\n  – `lw $3` → `beq $3` drops from 2 stalls to **1 mandatory load-use stall** (CC4 bubble; `$3` forwarded from MEM/WB into `beq`’s EX in CC5).\n  – Predict-Not-Taken fetches `sw` immediately (0 control stalls when Not Taken): `I3` ID=CC5, `I4` ID=CC6, `I5` ID=CC7 → `I5` finishes WB in **CC10** (**10 cycles**).\n  – **Speedup (Not Taken) = 14 / 10 = 1.40× (+40% faster, 28.6% time saved).**\n\n(c) Software Solutions Alone (Instruction Scheduling without HW changes) [3 marks]:\n• **0% improvement (Speedup = 1.00×).** Why ZERO instructions can legally fill the `lw → beq` stall slots:\n  1. `sw $9, 0($7)` is **control-dependent** on `beq` (moving it above `beq` illegally overwrites memory when the branch is taken).\n  2. `addiu $9, $5, 9` is BOTH **control-dependent** on `beq` AND has a **WAR anti-dependence on `$9`** with `sw $9, 0($7)` (cannot pass `sw` or `beq`).\n  3. `loop: slt $1, $3, $5` depends on `$3` (same RAW hazard with `lw $3`), so placing it after `lw` still stalls on `$3`.\n• Bonus (§4.5 Delayed Branch): If the architecture provides a 1-cycle branch delay slot, `slt $1, $3, $5` executes on BOTH paths and writes `$1` (unused by `sw`/`addiu`), so the compiler could place `slt` in the delay slot to hide 1 control bubble (still 0% for pure SW scheduling alone).',
      answerAr:
        'في الجزء (a) بدون أي حلول: تعليمة `beq` بتستنى `2 stalls` لحد ما `lw` تكتب في WB. بعدها جلب التعليمة الجاية بيقف `3 stalls` لحد ما قرار الفرع يتحسم في MEM.\nالإجمالي بدون حلول هو **`14 cycles`** في حالة Not Taken أو **`12 cycles`** في حالة Taken. والعلاقة بين `sw` و `addiu` على `$9` هي WAR ومبتعملش أي Stall في In-Order Pipeline.\nفي الجزء (b) بحلول Hardware فقط: الـ Forwarding و Hazard Detection Unit بينزلوا الـ Load-Use لـ `1 stall` بس، و Predict-Not-Taken بتشيل الـ Control Stalls لما الفرع يطلع Not Taken.\nبكده الكود بيخلص في **`10 cycles`** بس بـ Speedup يساوي `1.40×` يعني تحسن `40%` عن الوضع الأساسي.\nفي الجزء (c) بالـ Software وحده: التحسن يساوي **`0%`** لأن الأوامر اللي بعد الفرع مرتبطة بشرطه، وتكملة `slt` نفسها محتاجة `$3` من Load فمفيش تعليمة آمنة تملأ الفراغ.',
      steps: [
        {
          title: 'Part (a) — Unoptimized Pipeline Timeline (14 Cycles NT / 12 Cycles T)',
          detail:
            'بدون Forwarding أو Prediction عندنا `2 data stalls` لانتظار `$3` في WB، وبعدهم `3 control stalls` لانتظار قرار الفرع في MEM. لو الفرع Taken تبدأ `slt` عند `CC8` وتخلص في `CC12` بإجمالي 12 دورة.',
          pipeline: {
            cycles: 14,
            highlightCycles: [3, 4, 5, 6, 7],
            rows: [
              { instr: 'lw    $3, 10($4)', cells: ['IF', 'ID', 'EX', 'MEM', 'WB', '', '', '', '', '', '', '', '', ''] },
              { instr: 'beq   $3, $5, loop', cells: ['', 'IF', 'stall', 'stall', 'ID', 'EX', 'MEM', 'WB', '', '', '', '', '', ''], note: '2 data stalls ($3)' },
              { instr: 'sw    $9, 0($7)', cells: ['', '', '', '', 'stall', 'stall', 'stall', 'IF', 'ID', 'EX', 'MEM', 'WB', '', ''], note: '3 ctrl stalls (NT)' },
              { instr: 'addiu $9, $5, 9', cells: ['', '', '', '', '', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB', ''], note: 'WAR on $9 (0 stalls)' },
              { instr: 'loop: slt $1,$3,$5', cells: ['', '', '', '', '', '', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB'], note: 'Done CC14' },
            ],
          },
        },
        {
          title: 'Part (b) — Hardware Forwarding and Predict-Not-Taken (10 Cycles)',
          detail:
            'الـ Hazard Detection Unit بيحط `1 stall` عند `CC4` وبعدها `MEM/WB` بيبعت النتيجة للـ EX مباشرة. وتوقع Predict-Not-Taken بيشيل الـ Control Stalls فتخلص الأوامر في `10 cycles` بنسبة Speedup `1.40×`.',
          pipeline: {
            cycles: 10,
            highlightCycles: [4, 5],
            forwards: [{ fromRow: 0, fromCycle: 4, toRow: 1, toCycle: 5, label: 'MEM/WB→EX ($3)' }],
            rows: [
              { instr: 'lw    $3, 10($4)', cells: ['IF', 'ID', 'EX', 'MEM', 'WB', '', '', '', '', ''] },
              { instr: 'beq   $3, $5, loop', cells: ['', 'IF', 'ID', 'stall', 'EX', 'MEM', 'WB', '', '', ''], note: '1 load-use stall' },
              { instr: 'sw    $9, 0($7)', cells: ['', '', 'IF', 'stall', 'ID', 'EX', 'MEM', 'WB', '', ''], note: 'Predict-NT (held)' },
              { instr: 'addiu $9, $5, 9', cells: ['', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB', ''] },
              { instr: 'loop: slt $1,$3,$5', cells: ['', '', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB'], note: 'Done CC10' },
            ],
          },
          latex: 'S_{\\text{HW}} = \\frac{14}{10} = 1.40\\times \\quad (+40\\%\\text{ speedup})',
        },
        {
          title: 'Part (c) — Why Pure Software Scheduling Yields 0% Speedup',
          detail:
            'أمر Store وأمر `addiu` معتمدين على شرط الفرع وبينهم WAR على `$9` فممنوع نقلهم فوق `beq`. وأمر `slt` نفسه بيقرأ `$3` من Load فالتحسن بالـ Software وحده يساوي `0%` إلا لو فيه Branch Delay Slot من §4.5.',
        },
      ],
      pitfalls:
        'متحسبش العلاقة بين `sw` و `addiu` إنها RAW لأنها WAR ومبتعملش Stall لكنها بتمنع التبديل بالـ Software. ومتنساش الـ `1 stall` الإجباري للـ Load-Use في الجزء (b) وإلا هيطلع الناتج 9 دورات بدل `10 cycles`.',
      sourceNote: 'Fall 2009 Final (CS322) — Q4(a,b,c) [15 marks] · P&H 5th Ed §§4.5, 4.7.',
    },
    {
      id: '2009-q5',
      year: 2009,
      examTag: 'Final 2009',
      label: 'Q5',
      marks: 15,
      scope: 'in',
      topic: 'ch2-encoding',
      prompt:
        'Consider the code segment in Question 4:\n  lw    $3, 10($4)\n  beq   $3, $5, loop\n  sw    $9, 0($7)\n  addiu $9, $5, 9\nloop: slt $1, $3, $5\n\n(a) Translate the code into C.\n(b) Translate the code into binary machine code for the MIPS R2000.\n(c) Translate the code into decimal machine code, splitting the fields of each instruction. [15 marks]\n\n(The interactive widget below checks encoding `beq $3, $5, loop`; the model answer covers parts (a), (b), and (c) in full.)',
      code: `lw    $3, 10($4)
beq   $3, $5, loop
sw    $9, 0($7)
addiu $9, $5, 9
loop: slt $1, $3, $5`,
      language: 'mips',
      questionType: 'machinecode',
      machineCode: {
        format: 'I',
        instruction: 'beq $3, $5, loop   (loop is 2 instructions after PC+4)',
        fields: [
          { name: 'op', bits: 6, expectedDecimal: 4, hint: 'beq opcode' },
          { name: 'rs', bits: 5, expectedDecimal: 3, hint: '1st reg ($3)' },
          { name: 'rt', bits: 5, expectedDecimal: 5, hint: '2nd reg ($5)' },
          {
            name: 'imm',
            bits: 16,
            expectedDecimal: 2,
            signed: true,
            hint: 'word offset from PC+4',
          },
        ],
        expectedHex: '0x10650002',
      },
      modelAnswer:
        '(a) C Translation (let r1=$1, r3=$3, r5=$5, r9=$9, p4=(int*)$4, p7=(int*)$7):\n  r3 = *(int *)((char *)p4 + 10);   // Note: byte offset 10 is not word-aligned (typo in original exam)\n  if (r3 != r5) {\n      *p7 = r9;\n      r9 = r5 + 9;\n  }\n  r1 = (r3 < r5) ? 1 : 0;\n\n(b) 32-bit Binary Machine Code:\n  1. lw    $3, 10($4)    : 100011 00100 00011 0000000000001010  (0x8C83000A)\n  2. beq   $3, $5, loop  : 000100 00011 00101 0000000000000010  (0x10650002)\n  3. sw    $9, 0($7)     : 101011 00111 01001 0000000000000000  (0xACE90000)\n  4. addiu $9, $5, 9     : 001001 00101 01001 0000000000001001  (0x24A90009)\n  5. slt   $1, $3, $5    : 000000 00011 00101 00001 00000 101010 (0x0065082A)\n\n(c) Decimal Fields (and 32-bit unsigned decimal):\n  1. lw    : op=35, rs=4, rt=3, imm=10                 → 2,357,395,466\n  2. beq   : op=4,  rs=3, rt=5, imm=2                  → 275,054,594\n  3. sw    : op=43, rs=7, rt=9, imm=0                  → 2,900,951,040\n  4. addiu : op=9,  rs=5, rt=9, imm=9                  → 615,055,369\n  5. slt   : op=0,  rs=3, rt=5, rd=1, shamt=0, funct=42 → 6,621,226',
      modelCode: `/* (a) Equivalent C code */
r3 = *(int *)((char *)r4 + 10); /* offset 10 bytes (unaligned in original paper) */
if (r3 != r5) {
    *p7 = r9;
    r9 = r5 + 9;
}
r1 = (r3 < r5);`,
      modelLanguage: 'c',
      answerAr:
        '(a) الـ Reverse Translation لـ C: بنعمل Load لقيمة من Address (`$4 + 10`) في `r3`؛ خلي بالك إن `beq` بتعمل Branch لو `r3 == r5`، يعني جسم الـ `if` بيتنفّذ لما الشرط العكسي (`r3 != r5`) يتحقق فينفذ `*p7 = r9` وبعدها `r9 = r5 + 9`؛ وفي كل الأحوال في الآخر بيتنفّذ `slt` يعني `r1 = (r3 < r5)`.\n(b) و (c): خلي بالك إن PC-Relative Offset بتاع `beq` = `+2` (لأن بين `PC+4` اللي هي `sw` وبين `loop` في 2 instructions: `sw` و `addiu`)، وإن Opcode بتاع `addiu` = `9` (مش `8` بتاعة `addi`!)، وإن `rs` في `lw`/`sw` هو الـ Base Register اللي جوه القوسين.',
      steps: [
        {
          title: '1. Part (a): Reverse Translation to C',
          detail:
            'الـ Conditional Branch `beq $3, $5, loop` بيتخطى `sw` و `addiu` لما يكون `$3 == $5`؛ ففي C بنكتب الشرط المعكوس: `if (r3 != r5) { *p7 = r9; r9 = r5 + 9; }` وبعدها `r1 = (r3 < r5)`. ملاحظة مهمة: الـ Byte Offset = 10 مش Word-Aligned (غلط مطبعي في ورقة الامتحان لكن بنشفّره زي ما هو `imm = 10`).',
        },
        {
          title: '2. Parts (b) & (c): Complete Binary & Decimal Encoding Table',
          detail: 'راجع كل Field في الـ 5 Instructions بدقة:',
          table: {
            headers: ['Instruction', 'Format', 'Decimal Fields', 'Binary (32-bit)', 'Hex'],
            rows: [
              ['lw $3, 10($4)', 'I', '35 | 4 | 3 | 10', '100011 00100 00011 0000000000001010', '0x8C83000A'],
              ['beq $3, $5, loop', 'I', '4 | 3 | 5 | 2', '000100 00011 00101 0000000000000010', '0x10650002'],
              ['sw $9, 0($7)', 'I', '43 | 7 | 9 | 0', '101011 00111 01001 0000000000000000', '0xACE90000'],
              ['addiu $9, $5, 9', 'I', '9 | 5 | 9 | 9', '001001 00101 01001 0000000000001001', '0x24A90009'],
              ['slt $1, $3, $5', 'R', '0 | 3 | 5 | 1 | 0 | 42', '000000 00011 00101 00001 00000 101010', '0x0065082A'],
            ],
          },
        },
        {
          title: '3. Verify beq Offset (+2) and addiu Opcode (9)',
          detail:
            'التعليمة `beq` عند Index 1 ← يبقى `PC + 4` عند Index 2 (`sw`). والـ Target `loop` عند Index 4 (`slt`). إذن `imm = 4 − 2 = +2 words`. وافتكر من الـ Green Sheet إن Opcode بتاع `addiu` = 9 (بينما `addi` = 8).',
        },
      ],
      pitfalls:
        '3 أفخاخ كلاسيكية: (1) كتابة `imm = 3` بدل `2` في `beq` (نسيت تعد من `PC+4`)، (2) كتابة `op = 8` بدل `9` لـ `addiu`، (3) عكس `rs` و `rt` في `lw` و `sw`.',
      sourceNote: 'Fall 2009 Final (CS322) — Q5 [15 marks] · P&H 5th Ed §2.5, §2.7, §2.10.',
    },
    {
      id: '2009-q6',
      year: 2009,
      examTag: 'Final 2009',
      label: 'Q6',
      marks: 5,
      scope: 'in',
      topic: 'ch1-performance',
      prompt:
        'How much time does it take to run the above code on your own computer? [5 marks]',
      questionType: 'rubric',
      rubric: [
        {
          id: '2009-q6-r1',
          label: 'State the CPU Execution Time equation correctly: T = (IC × CPI) / f',
          marks: 2,
        },
        {
          id: '2009-q6-r2',
          label: 'Identify the Dynamic Instruction Count (IC) for both paths: IC = 3 if branch taken, IC = 5 if branch not taken',
          marks: 1.5,
        },
        {
          id: '2009-q6-r3',
          label: 'State realistic machine assumptions (Clock Rate f ≈ 3 GHz, average CPI, ISA mismatch x86/ARM vs MIPS, cache hits) and compute CPU time in nanoseconds',
          marks: 1.5,
        },
      ],
      modelAnswer:
        'Use the CPU Performance Equation: T = (IC × CPI) / f.\n\n1. Dynamic Instruction Count (IC): If the branch `beq` is taken, IC = 3 (lw, beq, slt). If the branch is not taken, IC = 5 (all 5 instructions).\n2. Machine Assumptions (example personal laptop): Clock rate f = 3.0 GHz (Tc = 0.333 ns), average CPI ≈ 1.5 (assuming cache hits; a cache miss would add tens of nanoseconds).\n3. Estimated CPU Time:\n   - Branch taken (IC = 3): T = (3 × 1.5) / (3 × 10⁹) = 1.5 ns.\n   - Branch not taken (IC = 5): T = (5 × 1.5) / (3 × 10⁹) = 2.5 ns.\n4. Architectural Caveat: A typical personal computer uses x86-64 or ARM64 rather than MIPS R2000, so running MIPS directly requires recompilation (changing IC and CPI) or an emulator (much higher overhead).',
      answerAr:
        'سؤال تطبيقي ذكي على الـ CPU Performance Equation (`T = (IC × CPI) / f`)! الدكتور عايز يشوفك بتطبّق المعادلة وبتكتب الـ Assumptions اللي ناقصة بوضوح: (1) الـ Dynamic Instruction Count (`IC`) = 3 لو الـ Branch اتحقق (`taken`)، أو 5 لو متحققش (`not taken`). (2) تذكر مواصفات جهازك: Clock Rate `f` (مثلاً 3 GHz يعني `Tc = 0.333 ns`) و Average CPI (مثلاً 1.5 بفرض Cache Hit). (3) تحسب الـ Execution Time: لو 5 instructions يبقى `T = (5 × 1.5) / (3×10⁹) = 2.5 ns`. (4) وتضيف ملاحظة ذكية إن جهازك x86-64 أو ARM64 مش MIPS R2000 فمحتاج Recompilation أو Emulator، ولو حصل Cache Miss الزمن هيزيد عشرات النانوثواني.',
      steps: [
        {
          title: '1. Write the CPU Execution Time Equation',
          detail: 'محتاجين 3 متغيرات: `IC` (Dynamic Instruction Count)، `CPI` (Cycles Per Instruction)، و `f` (Clock Rate):',
          latex: 'T_{CPU} = \\frac{IC \\times CPI}{f}',
        },
        {
          title: '2. Determine Dynamic Instruction Count (IC) for Both Branch Outcomes',
          detail: 'لو الـ Branch اتحقق (`$3 == $5`): بننفّذ `lw, beq, slt` ← `IC = 3`. ولو متحققش: بننفّذ الـ 5 Instructions كلهم ← `IC = 5`.',
        },
        {
          title: '3. Substitute Your Personal Computer Specs (e.g., 3 GHz, CPI = 1.5)',
          detail: 'في حالة Branch Not Taken (الـ Worst Case بـ `IC = 5`):',
          latex: 'T = \\frac{5 \\times 1.5}{3 \\times 10^9\\text{ Hz}} = 2.5 \\times 10^{-9}\\text{ s} = 2.5\\text{ ns}',
        },
      ],
      pitfalls:
        'أوعى تقول بس "مش ممكن نحسبها عشان جهازي مش MIPS" وتسكت! اكتب المعادلة `T = IC × CPI / f`، وحدد `IC = 3` أو `5`، وافترض Clock Rate و CPI واقعيين واحسب رقم واضح مع ذكر ملاحظة اختلاف الـ ISA والـ Cache!',
      sourceNote: 'Fall 2009 Final (CS322) — Q6 [5 marks] · P&H 5th Ed §1.6.',
    },
  ],
}

export const exam2011: PastExam = {
  id: 'final-2011',
  year: 2011,
  kind: 'final',
  title: 'Fall 2011 Final (Jan 10, 2012) — CS322 Computer Architecture',
  courseCode: 'CS322',
  date: '10 January 2012',
  duration: '2 hours',
  totalMarks: 70,
  instructor: 'Dr. Ahmed Shawky Moussa',
  file: '2011.jpg (identical to 2012.pdf)',
  highlight: '70/70 marks in Final scope: z[i]=z[i+1] loop chain — C→MIPS→Machine Code (Q1–Q3) + Single-Cycle (Q4), Multi-Cycle (Q5) & Pipelined Hazards (Q6–Q7)',
  notes: [
    'File 2012.pdf is identical to 2011.jpg (same exam paper: Fall 2011 — 10 January 2012).',
    'All 70 of 70 marks are 100% IN Final Exam scope: Q1–Q3 (30m: C → MIPS → Decimal → Binary) + Q4 (10m: Single-Cycle), Q5 (10m: 5-Step Multi-Cycle covered in Dr. Moussa’s lecture & Lesson c4-02b), Q6 (10m: Unoptimized 5-Stage Pipeline), and Q7 (10m: Pipeline Hazards & HW/SW Solutions).',
  ],
  questions: [
    {
      id: '2011-q1',
      year: 2011,
      examTag: 'Final 2011',
      label: 'Q1',
      marks: 10,
      scope: 'in',
      topic: 'ch2-decisions-loops',
      groupId: '2011-chain',
      prompt:
        'Translate the following C code into Assembly Language of the MIPS processor:\n\nfor (i = 0; i < n; i++)\n    z[i] = z[i + 1];\n\n[10 marks]\n(For the auto-grader below: use $s0 = i, $s1 = n, and $s2 = base address of int array z.)',
      code: `for (i = 0; i < n; i++)
    z[i] = z[i + 1];`,
      language: 'c',
      questionType: 'mips',
      mipsSpec: {
        starterCode: `# Convention: $s0 = i, $s1 = n, $s2 = base address of int array z
        add  $s0, $zero, $zero   # i = 0
Loop:
`,
        requiredOpcodes: ['lw', 'sw'],
        testCases: [
          {
            name: 'Shift 3 elements (n = 3): [10, 20, 30, 40] → [20, 30, 40, 40]',
            initialRegisters: { $s1: 3, $s2: 0x10010000 },
            initialMemory: {
              0x10010000: 10,
              0x10010004: 20,
              0x10010008: 30,
              0x1001000c: 40,
            },
            expectedMemory: {
              0x10010000: 20,
              0x10010004: 30,
              0x10010008: 40,
              0x1001000c: 40,
            },
          },
          {
            name: 'Shift 2 elements (n = 2): [5, 9, 14] → [9, 14, 14]',
            initialRegisters: { $s1: 2, $s2: 0x10010000 },
            initialMemory: {
              0x10010000: 5,
              0x10010004: 9,
              0x10010008: 14,
            },
            expectedMemory: {
              0x10010000: 9,
              0x10010004: 14,
              0x10010008: 14,
            },
          },
        ],
      },
      modelAnswer:
        'Register allocation: $s0 = i, $s1 = n, $s2 = &z[0]. Because z is an int array (4 bytes per element), &z[i] = $s2 + 4*i, and z[i+1] is at byte offset +4 from &z[i].',
      modelCode: `        add  $s0, $zero, $zero   # i = 0
Loop:   slt  $t0, $s0, $s1       # $t0 = 1 if (i < n) else 0
        beq  $t0, $zero, Exit    # if (i >= n) exit loop
        sll  $t1, $s0, 2         # $t1 = i * 4 (byte offset)
        add  $t1, $t1, $s2       # $t1 = &z[i]
        lw   $t2, 4($t1)         # $t2 = z[i + 1] (4 bytes after &z[i])
        sw   $t2, 0($t1)         # z[i] = $t2
        addi $s0, $s0, 1         # i++
        j    Loop                # repeat loop
Exit:`,
      modelLanguage: 'mips',
      answerAr:
        'بنعمل Register Allocation كالتالي: `$s0 = i` و `$s1 = n` و `$s2 = &z[0]` (الـ Base Address). الفكرة الذكية هنا إننا نحسب الـ Byte Address بتاع `&z[i]` مرة واحدة بس في `$t1` بـ `sll` (ضرب في 4) ثم `add`، وبعدها نقرأ `z[i+1]` من Byte Offset `4($t1)` ونخزّنه في `0($t1)` — فبنوفر حساب Address تاني جوه كل Iteration! وفي الآخر نزود `i` بـ 1 ونرجع بـ `j Loop`.',
      steps: [
        {
          title: '1. Initialize Loop Counter (i = 0) and Test Condition (i < n)',
          detail: 'بنصفّر `$s0` وبعدين نختبر `slt $t0, $s0, $s1`؛ لو `i >= n` يبقى `$t0 = 0` فنخرج بالـ Conditional Branch `beq` على `Exit`.',
          code: '        add $s0, $zero, $zero\nLoop:   slt $t0, $s0, $s1\n        beq $t0, $zero, Exit',
          language: 'mips',
        },
        {
          title: '2. Compute Element Byte Address &z[i]',
          detail: 'كل `int` (Word) حجمه 4 bytes، فبنضرب الـ Index `i` في 4 عن طريق Shift Left Logical (`sll`) بمقدار 2 ونجمع عليه الـ Base Address `$s2`:',
          code: '        sll $t1, $s0, 2\n        add $t1, $t1, $s2',
          language: 'mips',
        },
        {
          title: '3. Copy z[i] = z[i + 1], Increment i, and Jump Back',
          detail: 'العنصر `z[i+1]` بيبعد +4 bytes عن `&z[i]`، فبنعمل `lw` من `4($t1)` و `sw` في `0($t1)`، وبعدها نعمل `addi` للعداد ونرجع بـ `j Loop`:',
          code: '        lw   $t2, 4($t1)\n        sw   $t2, 0($t1)\n        addi $s0, $s0, 1\n        j    Loop\nExit:',
          language: 'mips',
        },
      ],
      pitfalls:
        'أوعى تكتب `lw $t2, 1($t1)`! العنصر اللي بعده في `int` Array بيبعد 4 bytes (Word Stride = 4) مش 1 byte. وأوعى تنسى تعليمة `j Loop` في آخر الـ Loop.',
      sourceNote: 'Fall 2011 Final (CS322) — Q1 [10 marks] · P&H 5th Ed §§2.3, 2.7.',
    },
    {
      id: '2011-q2',
      year: 2011,
      examTag: 'Final 2011',
      label: 'Q2',
      marks: 10,
      scope: 'in',
      topic: 'ch2-encoding',
      groupId: '2011-chain',
      dependsOnId: '2011-q1',
      parentContext:
        'Q1 MIPS code (assuming base address 0x00400000):\n0: add $s0,$0,$0 | 1: Loop: slt $t0,$s0,$s1 | 2: beq $t0,$0,Exit | 3: sll $t1,$s0,2 | 4: add $t1,$t1,$s2 | 5: lw $t2,4($t1) | 6: sw $t2,0($t1) | 7: addi $s0,$s0,1 | 8: j Loop | 9: Exit:',
      prompt:
        'Translate the code you generated in Question 1 into decimal code showing the fields of each instruction. [10 marks]\n\n(The interactive widget below checks encoding the exit branch `beq $t0, $zero, Exit`; the model answer gives the full decimal fields table for all 9 instructions.)',
      questionType: 'machinecode',
      machineCode: {
        format: 'I',
        instruction: 'beq $t0, $zero, Exit   (Exit is 6 instructions after PC+4)',
        fields: [
          { name: 'op', bits: 6, expectedDecimal: 4, hint: 'beq opcode' },
          { name: 'rs', bits: 5, expectedDecimal: 8, hint: '$t0 reg #' },
          { name: 'rt', bits: 5, expectedDecimal: 0, hint: '$zero reg #' },
          { name: 'imm', bits: 16, expectedDecimal: 6, signed: true, hint: 'word offset from PC+4' },
        ],
        expectedHex: '0x11000006',
      },
      modelAnswer:
        'Assuming base address 0x00400000 (Loop at 0x00400004, Exit at 0x00400024):\n\n1. add  $s0,$0,$0    [R] op=0  rs=0  rt=0  rd=16 sh=0 fn=32  → 32,800\n2. slt  $t0,$s0,$s1  [R] op=0  rs=16 rt=17 rd=8  sh=0 fn=42  → 34,684,970\n3. beq  $t0,$0,Exit  [I] op=4  rs=8  rt=0  imm=6             → 285,212,678\n4. sll  $t1,$s0,2    [R] op=0  rs=0  rt=16 rd=9  sh=2 fn=0   → 1,067,136\n5. add  $t1,$t1,$s2  [R] op=0  rs=9  rt=18 rd=9  sh=0 fn=32  → 20,072,480\n6. lw   $t2,4($t1)   [I] op=35 rs=9  rt=10 imm=4             → 2,368,339,972\n7. sw   $t2,0($t1)   [I] op=43 rs=9  rt=10 imm=0             → 2,905,210,880\n8. addi $s0,$s0,1    [I] op=8  rs=16 rt=16 imm=1             → 571,473,921\n9. j    Loop         [J] op=2  address=1048577 (0x00100001)  → 135,266,305',
      answerAr:
        'في سؤال "decimal code showing the fields" بتقسّم كل Instruction للـ Decimal Fields بتاعتها حسب الـ Format (R-format: 6 fields، I-format: 4 fields، J-format: 2 fields). ركّز جداً على 3 حاجات: (1) في `sll $t1, $s0, 2` الـ Source Register `$s0` بيتحط في `rt` مش `rs` (ودايماً `rs = 0`)! (2) الـ PC-Relative Offset بتاع `beq` = `9 − 3 = 6 words`. (3) الـ Pseudodirect Jump Address بتاع `j Loop` = `0x00400004 ÷ 4 = 0x00100001 = 1,048,577`.',
      steps: [
        {
          title: '1. Complete Decimal Fields Table for All 9 Instructions',
          detail: 'بفرض إن أول Instruction عند Base Address `0x00400000`:',
          table: {
            headers: ['#', 'Instruction', 'Format', 'Decimal Fields', '32-bit Hex'],
            rows: [
              ['0', 'add $s0, $0, $0', 'R', '0 | 0 | 0 | 16 | 0 | 32', '0x00008020'],
              ['1', 'slt $t0, $s0, $s1', 'R', '0 | 16 | 17 | 8 | 0 | 42', '0x0211402A'],
              ['2', 'beq $t0, $0, Exit', 'I', '4 | 8 | 0 | 6', '0x11000006'],
              ['3', 'sll $t1, $s0, 2', 'R', '0 | 0 | 16 | 9 | 2 | 0', '0x00104880'],
              ['4', 'add $t1, $t1, $s2', 'R', '0 | 9 | 18 | 9 | 0 | 32', '0x01324820'],
              ['5', 'lw $t2, 4($t1)', 'I', '35 | 9 | 10 | 4', '0x8D2A0004'],
              ['6', 'sw $t2, 0($t1)', 'I', '43 | 9 | 10 | 0', '0xAD2A0000'],
              ['7', 'addi $s0, $s0, 1', 'I', '8 | 16 | 16 | 1', '0x22100001'],
              ['8', 'j Loop', 'J', '2 | 1048577 (0x00100001)', '0x08100001'],
            ],
          },
        },
        {
          title: '2. Verify sll Field Layout and j Loop Pseudodirect Address',
          detail:
            'في Shift Instructions (`sll`/`srl`) دايماً `rs = 0`، و `rt` هو الـ Source Register (`$s0 = 16`)، و `rd` هو الـ Destination (`$t1 = 9`)، و `shamt = 2`، و `funct = 0`. وفي `j Loop` بنشيل آخر 2 bits (`÷4`) وأعلى 4 bits (`0x0`) من `0x00400004` فتطلع `0x00100001`.',
        },
      ],
      pitfalls:
        'فخ مشهور جداً في `sll`: تحط `$s0` في `rs` بدل `rt`! افتكر قاعدة MIPS دايماً: في `sll` و `srl` الـ Source Register هو `rt` و `rs = 0`.',
      sourceNote: 'Fall 2011 Final (CS322) — Q2 [10 marks] · P&H 5th Ed §2.5, §2.10.',
    },
    {
      id: '2011-q3',
      year: 2011,
      examTag: 'Final 2011',
      label: 'Q3',
      marks: 10,
      scope: 'in',
      topic: 'ch2-encoding',
      groupId: '2011-chain',
      dependsOnId: '2011-q1',
      parentContext:
        'Convert all 9 decimal instruction field rows from Q2 into continuous 32-bit binary strings without field divisions.',
      prompt:
        'Translate the code you generated in Question 2 into Binary Machine Language without field divisions. [10 marks]',
      questionType: 'rubric',
      rubric: [
        { id: '2011-q3-r1', label: 'Accurate binary encoding of all R-format instructions (6+5+5+5+5+6 = 32 bits)', marks: 4 },
        { id: '2011-q3-r2', label: 'Accurate binary encoding of all I-format instructions (6+5+5+16 = 32 bits)', marks: 4 },
        { id: '2011-q3-r3', label: 'Accurate continuous binary encoding of j Loop (6+26 = 32 bits) with no field dividers as requested', marks: 2 },
      ],
      modelAnswer:
        'Continuous 32-bit binary strings (no field divisions) matching Q2:\n\n0. add  $s0,$0,$0   : 00000000000000001000000000100000\n1. slt  $t0,$s0,$s1 : 00000010000100010100000000101010\n2. beq  $t0,$0,Exit : 00010001000000000000000000000110\n3. sll  $t1,$s0,2   : 00000000000100000100100010000000\n4. add  $t1,$t1,$s2 : 00000001001100100100100000100000\n5. lw   $t2,4($t1)  : 10001101001010100000000000000100\n6. sw   $t2,0($t1)  : 10101101001010100000000000000000\n7. addi $s0,$s0,1   : 00100010000100000000000000000001\n8. j    Loop        : 00001000000100000000000000000001',
      modelCode: `00000000000000001000000000100000
00000010000100010100000000101010
00010001000000000000000000000110
00000000000100000100100010000000
00000001001100100100100000100000
10001101001010100000000000000100
10101101001010100000000000000000
00100010000100000000000000000001
00001000000100000000000000000001`,
      modelLanguage: 'mips',
      answerAr:
        'حوّل كل Decimal Field في جدول Q2 لـ Binary مع الالتزام الدقيق بعرض كل حقل (`op` و `funct`: 6 bits، كل Register و `shamt`: 5 bits، `imm`: 16 bits، `address`: 26 bits) وبعدها لزّقهم في سطر واحد متصل من 32 bits من غير فواصل. وعدّ الـ Bits في كل سطر عشان تتأكد إنهم 32 bits بالظبط!',
      steps: [
        {
          title: '1. Verify Field Bit Widths Before Concatenation',
          detail: 'اتأكد من عرض كل Field قبل ما تلزّقهم: R-format = `6 + 5 + 5 + 5 + 5 + 6 = 32 bits` | I-format = `6 + 5 + 5 + 16 = 32 bits` | J-format = `6 + 26 = 32 bits`.',
        },
        {
          title: '2. Complete Continuous 32-bit Binary Strings',
          detail: 'كل صف في الجدول يمثل 32-bit Machine Code متصلة مطابقة لجدول Q2:',
          table: {
            headers: ['Instruction', 'Continuous 32-bit Binary'],
            rows: [
              ['add $s0, $0, $0', '00000000000000001000000000100000'],
              ['slt $t0, $s0, $s1', '00000010000100010100000000101010'],
              ['beq $t0, $0, Exit', '00010001000000000000000000000110'],
              ['sll $t1, $s0, 2', '00000000000100000100100010000000'],
              ['add $t1, $t1, $s2', '00000001001100100100100000100000'],
              ['lw $t2, 4($t1)', '10001101001010100000000000000100'],
              ['sw $t2, 0($t1)', '10101101001010100000000000000000'],
              ['addi $s0, $s0, 1', '00100010000100000000000000000001'],
              ['j Loop', '00001000000100000000000000000001'],
            ],
          },
        },
      ],
      pitfalls:
        'ركّز في صيغة السؤال: "without field divisions" — متحطش شرطات ولا مسافات بين الـ Fields في الإجابة النهائية، وأوعى تنسى الـ Leading Zeros في كل Field!',
      sourceNote: 'Fall 2011 Final (CS322) — Q3 [10 marks] · P&H 5th Ed §2.5.',
    },
    {
      id: '2011-q4',
      year: 2011,
      examTag: 'Final 2011',
      label: 'Q4',
      marks: 10,
      scope: 'in',
      topic: 'ch4-datapath',
      groupId: '2011-chain',
      dependsOnId: '2011-q1',
      parentContext:
        'Q1 MIPS loop (z[i] = z[i+1]):\n0: add $s0,$0,$0 | 1: Loop: slt $t0,$s0,$s1 | 2: beq $t0,$0,Exit | 3: sll $t1,$s0,2 | 4: add $t1,$t1,$s2 | 5: lw $t2,4($t1) | 6: sw $t2,0($t1) | 7: addi $s0,$s0,1 | 8: j Loop | 9: Exit:',
      prompt:
        'Extend the following timeline to show how the program will execute and the number of cycles it takes in a Single-Cycle Implementation of the processor. [10 marks]',
      questionType: 'rubric',
      rubric: [
        {
          id: '2011-q4-r1',
          label: 'State Single-Cycle rule: CPI = 1 (every instruction takes exactly 1 long clock cycle bounded by lw’s critical path, no overlap)',
          marks: 3,
        },
        {
          id: '2011-q4-r2',
          label: 'Draw an accurate non-overlapping timeline showing init (1) + loop body (8 per iteration) + final exit check (2: slt, beq)',
          marks: 4,
        },
        {
          id: '2011-q4-r3',
          label: 'Derive the exact total cycle count formula: 1 + 8n + 2 = 8n + 3 long clock cycles',
          marks: 3,
        },
      ],
      modelAnswer:
        'In a Single-Cycle MIPS implementation (§4.3), every instruction completes all its work (IF → ID → EX → MEM → WB) within ONE long clock cycle whose period Tc is fixed by the slowest instruction (`lw`, e.g., 800 ps in P&H §4.5). Hence CPI = 1 and total clock cycles = Dynamic Instruction Count (IC).\n\nDynamic instruction breakdown for Q1’s `z[i] = z[i+1]` loop (n iterations):\n• Loop initialization (`add $s0, $0, $0`): 1 cycle\n• Each of the n full iterations (`slt, beq[NT], sll, add, lw, sw, addi, j`): 8 cycles × n = 8n cycles\n• Final exit iteration when i == n (`slt, beq[T → Exit]`): 2 cycles\n\nTotal Single-Cycle Clock Cycles = 1 + 8n + 2 = 8n + 3 long cycles (e.g., 11 cycles for n = 1; 83 cycles for n = 10; total time = (8n + 3) × Tc_single).',
      answerAr:
        'في Single-Cycle Datapath كل تعليمة بتخلص كلها في Clock Cycle واحدة طويلة بتحددها أبطأ تعليمة وهي `lw` يعني `CPI = 1` من غير أي Overlap.\nنعد التعليمات اللي بتتنفذ فعلياً لعدد n من اللفات: تصفير العداد بياخد `1 cycle` وجسم كل لفة بياخد `8 cycles` ولفة الخروج الأخيرة بتاخد `2 cycles`.\nإذن الإجمالي يساوي **`8n + 3` cycles** طويلة، يعني `11 cycles` عند n = 1 أو `83 cycles` عند n = 10.',
      steps: [
        {
          title: 'Count Dynamic Instructions and Single-Cycle Total',
          detail: 'لأن `CPI = 1` في Single-Cycle فعدد الـ Long Clock Cycles بيساوي بالظبط الـ Dynamic Instruction Count.',
          latex: '\\text{Cycles}_{\\text{single}} = 1_{\\text{init}} + 8n_{\\text{body}} + 2_{\\text{exit}} = 8n + 3\\text{ long cycles}',
        },
        {
          title: 'Single-Cycle Execution Timeline (Example: n = 1 → 11 Long Cycles)',
          detail: 'كل تعليمة بتاخد دورة كاملة وتخلص قبل ما اللي بعدها تبدأ في الجدول التالي.',
          table: {
            headers: ['Cycle', 'Instruction Executed', 'Datapath Activity (Within 1 Long Cycle)', 'Phase'],
            rows: [
              ['CC1', 'add $s0, $0, $0', 'IF → ID → EX → WB ($s0 = 0)', 'Init (1)'],
              ['CC2', 'slt $t0, $s0, $s1', 'IF → ID → EX → WB ($t0 = 1)', 'Iter 1 (1/8)'],
              ['CC3', 'beq $t0, $0, Exit', 'IF → ID → EX (Not Taken)', 'Iter 1 (2/8)'],
              ['CC4', 'sll $t1, $s0, 2', 'IF → ID → EX → WB ($t1 = 4i)', 'Iter 1 (3/8)'],
              ['CC5', 'add $t1, $t1, $s2', 'IF → ID → EX → WB ($t1 = &z[i])', 'Iter 1 (4/8)'],
              ['CC6', 'lw $t2, 4($t1)', 'IF → ID → EX → MEM → WB (Critical Path)', 'Iter 1 (5/8)'],
              ['CC7', 'sw $t2, 0($t1)', 'IF → ID → EX → MEM (store z[i])', 'Iter 1 (6/8)'],
              ['CC8', 'addi $s0, $s0, 1', 'IF → ID → EX → WB (i++)', 'Iter 1 (7/8)'],
              ['CC9', 'j Loop', 'IF → ID → PC = Loop', 'Iter 1 (8/8)'],
              ['CC10', 'slt $t0, $s0, $s1', 'IF → ID → EX → WB ($t0 = 0)', 'Exit (1/2)'],
              ['CC11', 'beq $t0, $0, Exit', 'IF → ID → EX (Taken → Exit)', 'Exit (2/2)'],
            ],
          },
        },
      ],
      pitfalls:
        'متنساش تعليمة التهيئة في الأول ولا أمري الخروج `slt` و `beq` في الآخر عشان متكتبش 8n بس بدل `8n + 3`.',
      sourceNote: 'Fall 2011 Final (CS322) — Q4 [10 marks] · P&H 5th Ed §§4.1, 4.3.',
    },
    {
      id: '2011-q5',
      year: 2011,
      examTag: 'Final 2011',
      label: 'Q5',
      marks: 10,
      scope: 'in',
      topic: 'ch4-control',
      groupId: '2011-chain',
      dependsOnId: '2011-q1',
      parentContext:
        'Q1 MIPS loop (z[i] = z[i+1]):\n0: add $s0,$0,$0 | 1: Loop: slt $t0,$s0,$s1 | 2: beq $t0,$0,Exit | 3: sll $t1,$s0,2 | 4: add $t1,$t1,$s2 | 5: lw $t2,4($t1) | 6: sw $t2,0($t1) | 7: addi $s0,$s0,1 | 8: j Loop | 9: Exit:',
      prompt: 'Repeat Question 4 for a Multi-Cycle implementation (lw = 5, R-type/sw/addi = 4, beq/j = 3 cycles). [10 marks]',
      questionType: 'rubric',
      rubric: [
        {
          id: '2011-q5-r1',
          label: 'State exact cycle count per instruction class in Dr. Moussa’s 5-step Multicycle model: lw = 5, R-type / sw / addi = 4, beq / j = 3 cycles',
          marks: 3,
        },
        {
          id: '2011-q5-r2',
          label: 'Count cycles per loop iteration: slt(4) + beq(3) + sll(4) + add(4) + lw(5) + sw(4) + addi(4) + j(3) = 31 shorter cycles/iter',
          marks: 4,
        },
        {
          id: '2011-q5-r3',
          label: 'Include prologue add (4 cycles) and final exit slt+beq (4+3 = 7 cycles) → Total = 31n + 11 shorter cycles (42 cycles for n=1)',
          marks: 3,
        },
      ],
      modelAnswer:
        'In a non-pipelined 5-step Multi-Cycle processor (covered in Dr. Moussa’s lecture & Lesson c4-02b), each instruction takes only the steps it needs with a shorter clock cycle (~1/5 of single-cycle):\n• `lw` = **5 cycles** (IF, ID, EX, MEM, WB)\n• `R-type`, `sw`, `addi` = **4 cycles**\n• `beq`, `j` = **3 cycles**\n\nBreakdown for Q1 (`z[i] = z[i+1]`):\n1. Prologue (`add $s0,$0,$0`): **4 cycles**.\n2. Each of `n` loop iterations (`slt(4) + beq(3) + sll(4) + add(4) + lw(5) + sw(4) + addi(4) + j(3)`): **31 cycles/iter**.\n3. Final loop exit (`slt(4) + beq(3)`): **7 cycles**.\n• **Total = `31n + 11` shorter clock cycles** (e.g., for `n = 1`: `42` shorter cycles vs. `11` long single-cycle periods; average CPI = `31/8 = 3.875`).',
      answerAr:
        'في تصميم **Multi-Cycle** (المشروح في محاضرة د. أحمد موسى ودرس `c4-02b`): كل تعليمة بتاخد عدد دورات قصيرة على قد خطواتها فقط: `lw = 5`، و `R-type / sw / addi = 4`، و `beq / j = 3`.\n• التهيئة (`add`): **4 cycles**.\n• كل لفة (8 تعليمات): `4 + 3 + 4 + 4 + 5 + 4 + 4 + 3 = 31 cycles`.\n• الخروج النهائي (`slt + beq`): `4 + 3 = 7 cycles`.\n• الإجمالي = **`31n + 11` shorter cycles** (ولـ `n = 1` تساوي `42` دورة قصيرة بمتوسط `CPI = 3.875`).',
      steps: [
        {
          title: 'Multi-Cycle Count Per Instruction in Q1',
          detail: 'مجموع دورات كل تعليمة في اللفة الواحدة يساوي 31 دورة قصيرة، ومع التهيئة والخروج يصبح المجموع `31n + 11`:',
          latex: '\\text{Cycles}_{\\text{multi}} = 4 + n(4+3+4+4+5+4+4+3) + (4+3) = 31n + 11',
        },
      ],
      pitfalls:
        'متنساش إن `beq` و `j` بياخدوا `3 cycles` فقط في Multi-Cycle، وإن `sw` بتاخد `4 cycles` (مفيش WB)، وإن `lw` هي الوحيدة اللي بتاخد `5 cycles`.',
      sourceNote: 'Fall 2011 Final (CS322) — Q5 [10 marks] · Dr. Moussa Multicycle Lecture & Lesson c4-02b.',
    },
    {
      id: '2011-q6',
      year: 2011,
      examTag: 'Final 2011',
      label: 'Q6',
      marks: 10,
      scope: 'in',
      topic: 'ch4-pipelining',
      groupId: '2011-chain',
      dependsOnId: '2011-q1',
      parentContext:
        'Q1 MIPS loop (z[i] = z[i+1]):\n0: add $s0,$0,$0 | 1: Loop: slt $t0,$s0,$s1 | 2: beq $t0,$0,Exit | 3: sll $t1,$s0,2 | 4: add $t1,$t1,$s2 | 5: lw $t2,4($t1) | 6: sw $t2,0($t1) | 7: addi $s0,$s0,1 | 8: j Loop | 9: Exit:',
      prompt:
        'Repeat Question 5 for multi-cycle with pipelining assuming no performance optimization solutions but producing correct results. [10 marks]',
      questionType: 'rubric',
      rubric: [
        {
          id: '2011-q6-r1',
          label: 'Insert 2 data-stall cycles for every back-to-back RAW pair (add→slt, slt→beq, sll→add, add→lw, lw→sw) assuming split-cycle RF and no forwarding',
          marks: 4,
        },
        {
          id: '2011-q6-r2',
          label: 'Insert control stalls for beq (3 stalls if MEM-resolved; 1 stall under §4.5 ID-resolved branch) and j Loop (1 stall in ID, which also satisfies addi→slt RAW)',
          marks: 3,
        },
        {
          id: '2011-q6-r3',
          label: 'Draw the pipelined timeline and compute exact total cycles: 20n + 11 (MEM-resolved beq) or 18n + 11 (§4.5 ID-resolved beq)',
          marks: 3,
        },
      ],
      modelAnswer:
        'In an unoptimized 5-stage pipeline (NO forwarding, NO branch prediction, P&H split-cycle Register File where WB writes in 1st half and ID reads in 2nd half), every back-to-back RAW hazard requires **2 stall cycles**, and branches stall until resolved:\n\n1. Prologue & Exit Overhead (`11` cycles total):\n   • `add $s0,$0,$0` (ID=CC2, WB=CC5) → `slt` RAW on `$s0` (+2 data stalls, ID=CC5).\n   • Final exit `slt` (ID = 5+20n, WB = 8+20n) → exit `beq` RAW on `$t0` (+2 data stalls, ID = 8+20n, WB = **11 + 20n**).\n\n2. Per Full Iteration (8 instructions + stalls):\n   • Data stalls (8 cycles/iter): `slt→beq` (+2 on `$t0`), `sll→add` (+2 on `$t1`), `add→lw` (+2 on `$t1`), `lw→sw` (+2 on `$t2`). Note: `addi $s0` has 0 data stalls after `sw`; `j Loop` (1 cycle) + its 1 control stall naturally give `addi` 2 cycles to reach WB before next iteration’s `slt` reads `$s0` (0 extra stalls).\n   • Control stalls:\n     – **Standard MEM-resolved `beq`:** `beq` (+3 stalls) + `j Loop` (+1 stall in ID) = 4 control stalls → `8 + 8 + 4 = 20 cycles/iter` → **Total = `20n + 11` cycles** (e.g., 31 cycles for n = 1).\n     – **§4.5 ID-resolved `beq` variant (no prediction):** `beq` (+1 stall) + `j Loop` (+1 stall) = 2 control stalls → `8 + 8 + 2 = 18 cycles/iter` → **Total = `18n + 11` cycles** (e.g., 29 cycles for n = 1).',
      answerAr:
        'في 5-Stage Pipeline بدون Forwarding وبدون Branch Prediction ومع Split-Cycle Register File، كل زوج RAW متتالي بيحتاج `2 data stalls` وأي فرع بيوقف الجلب لحد ما قراره يتحسم.\nفي كل لفة عندنا 8 دورات أساسية و `8 data stalls` موزعين على أربع أزواج متتالية. أما `addi` فملهاش Stall ورا Store و `j Loop` بتدّيها وقت كافي تخلص WB قبل اللفة الجديدة.\nمع MEM-resolved branch بنزود `4 control stalls` في اللفة فتبقى `20 cycles` لكل لفة بإجمالي **`20n + 11` cycles**. ولو الفرع بيتحسم في ID زي §4.5 فالإجمالي بينزل لـ **`18n + 11` cycles**.',
      steps: [
        {
          title: 'Prologue and Loop Entry Pipeline Diagram (CC1–CC15)',
          detail:
            'الرسم بيوضح أول أربع أوامر بـ `2 data stalls` لكل RAW و `3 control stalls` بعد `beq` في MEM. نفس النمط بيتكرر باقي اللفة فيطلع `20 cycles` لكل Iteration.',
          pipeline: {
            cycles: 15,
            highlightCycles: [3, 4, 6, 7, 8, 9, 10],
            rows: [
              { instr: 'add $s0, $0, $0', cells: ['IF', 'ID', 'EX', 'MEM', 'WB', '', '', '', '', '', '', '', '', '', ''] },
              { instr: 'slt $t0, $s0, $s1', cells: ['', 'IF', 'stall', 'stall', 'ID', 'EX', 'MEM', 'WB', '', '', '', '', '', '', ''], note: '+2 data ($s0)' },
              { instr: 'beq $t0, $0, Exit', cells: ['', '', '', '', 'IF', 'stall', 'stall', 'ID', 'EX', 'MEM', 'WB', '', '', '', ''], note: '+2 data ($t0)' },
              { instr: 'sll $t1, $s0, 2', cells: ['', '', '', '', '', '', '', 'stall', 'stall', 'stall', 'IF', 'ID', 'EX', 'MEM', 'WB'], note: '+3 ctrl (beq)' },
            ],
          },
          latex: '\\text{Cycles}_{\\text{MEM-beq}} = 20n + 11, \\qquad \\text{Cycles}_{\\text{ID-beq}} = 18n + 11',
        },
        {
          title: 'Full Iteration Schedule Through CC31 (n = 1 Verification)',
          detail: 'الجدول بيكمّل اللفة الأولى لحد ما اللفة التانية تبدأ ID عند `CC25` بفرق `20 cycles` عن البداية. وعند n = 1 بيخلص التنفيذ في `CC31`.',
          table: {
            headers: ['Instruction', 'IF', 'Stalls', 'ID', 'EX', 'MEM', 'WB', 'Reason for Stalls'],
            rows: [
              ['add $s0, $0, $0', 'CC1', '0', 'CC2', 'CC3', 'CC4', 'CC5', 'Init'],
              ['slt $t0, $s0, $s1', 'CC2', '2 data', 'CC5', 'CC6', 'CC7', 'CC8', 'RAW on $s0 (add WB=5)'],
              ['beq $t0, $0, Exit (NT)', 'CC5', '2 data', 'CC8', 'CC9', 'CC10', 'CC11', 'RAW on $t0 (slt WB=8)'],
              ['sll $t1, $s0, 2', 'CC11', '3 ctrl', 'CC12', 'CC13', 'CC14', 'CC15', 'Wait for beq MEM=10'],
              ['add $t1, $t1, $s2', 'CC12', '2 data', 'CC15', 'CC16', 'CC17', 'CC18', 'RAW on $t1 (sll WB=15)'],
              ['lw $t2, 4($t1)', 'CC15', '2 data', 'CC18', 'CC19', 'CC20', 'CC21', 'RAW on $t1 (add WB=18)'],
              ['sw $t2, 0($t1)', 'CC18', '2 data', 'CC21', 'CC22', 'CC23', 'CC24', 'RAW on $t2 (lw WB=21)'],
              ['addi $s0, $s0, 1', 'CC21', '0', 'CC22', 'CC23', 'CC24', 'CC25', 'Independent of sw'],
              ['j Loop', 'CC22', '0', 'CC23', 'CC24', 'CC25', 'CC26', 'Target resolved in ID=23'],
              ['slt (Iter 2 / Exit)', 'CC24', '1 ctrl', 'CC25', 'CC26', 'CC27', 'CC28', '1 ctrl stall hides addi WB=25'],
              ['beq (Exit if n=1)', 'CC25', '2 data', 'CC28', 'CC29', 'CC30', 'CC31', 'Total for n=1: 31 = 20(1)+11'],
            ],
          },
        },
      ],
      pitfalls:
        'اكتب فروضك بوضوح في ورقة الامتحان وهي Split-Cycle Register File يعني `2 data stalls` لكل RAW، وحسم الفرع في MEM بـ `3 control stalls` و `j` بـ 1 stall.',
      sourceNote: 'Fall 2011 Final (CS322) — Q6 [10 marks] · P&H 5th Ed §§4.5, 4.7.',
    },
    {
      id: '2011-q7',
      year: 2011,
      examTag: 'Final 2011',
      label: 'Q7',
      marks: 10,
      scope: 'in',
      topic: 'ch4-data-hazards',
      groupId: '2011-chain',
      dependsOnId: '2011-q6',
      parentContext:
        'Q1 MIPS loop (z[i] = z[i+1]):\n0: add $s0,$0,$0 | 1: Loop: slt $t0,$s0,$s1 | 2: beq $t0,$0,Exit | 3: sll $t1,$s0,2 | 4: add $t1,$t1,$s2 | 5: lw $t2,4($t1) | 6: sw $t2,0($t1) | 7: addi $s0,$s0,1 | 8: j Loop | 9: Exit:',
      prompt:
        'Did you encounter any hazards in Question 6? If you did, identify the hazard type in each case and show what hardware or software solutions you can use to provide better performance. If you did not identify any dependencies, explain why they did not pose a hazard. [10 marks]',
      questionType: 'rubric',
      rubric: [
        {
          id: '2011-q7-r1',
          label: 'Catalog ALL hazards accurately: 6 RAW Data hazards (highlighting Load-Use lw $t2 → sw $t2), 2 Control hazards (beq, j), and explain why NO Structural hazards occur (split IM/DM + split-cycle RF)',
          marks: 4,
        },
        {
          id: '2011-q7-r2',
          label: 'Specify Hardware solutions: Forwarding (EX/MEM→EX, MEM/WB→EX), Hazard Detection Unit (for load-use), and §4.5 Predict-Not-Taken',
          marks: 3,
        },
        {
          id: '2011-q7-r3',
          label: 'Specify Software solution: Code Scheduling — move `addi $s0, $s0, 1` between `lw $t2, 4($t1)` and `sw $t2, 0($t1)` to hide the Load-Use stall (dropping ~20n to ~8n–9n cycles)',
          marks: 3,
        },
      ],
      modelAnswer:
        'YES — Question 6 encountered both **Data Hazards** and **Control Hazards**, while **Structural Hazards** were avoided by the standard MIPS 5-stage datapath:\n\n1. Complete Hazard Catalog:\n   • **RAW Data Hazards (6):**\n     (1) `add $s0 → slt $t0, $s0, $s1` (on `$s0`, entry only)\n     (2) `slt $t0 → beq $t0, $0, Exit` (on `$t0`, every iteration)\n     (3) `sll $t1 → add $t1, $t1, $s2` (on `$t1`)\n     (4) `add $t1 → lw $t2, 4($t1)` (on `$t1`)\n     (5) **`lw $t2, 4($t1) → sw $t2, 0($t1)`** (on `$t2` — **Load-Use Data Hazard**)\n     (6) `addi $s0 → next-iter slt $t0, $s0, $s1` (loop-carried RAW on `$s0`, naturally hidden across `j Loop`)\n   • **Control Hazards (2):** `beq $t0, $zero, Exit` and `j Loop`.\n   • **Why NO Structural Hazards:** Separate Instruction Memory (IM) and Data Memory (DM) allow simultaneous `IF` and `MEM`; split-cycle Register File (write 1st half, read 2nd half) allows simultaneous `WB` and `ID`.\n\n2. Hardware Solutions (§§4.5, 4.7):\n   • **Forwarding (Bypassing)** (`EX/MEM → EX` and `MEM/WB → EX`): eliminates stalls on `add→slt`, `slt→beq`, `sll→add`, and `add→lw`.\n   • **Hazard Detection Unit**: stalls 1 cycle for `lw $t2 → sw $t2` (unless software scheduling separates them).\n   • **Branch Prediction (§4.5 Predict-Not-Taken)**: predicts `beq` Not Taken correctly on all n iterations (flushing only once on exit).\n\n3. Software Solution (Code Scheduling):\n   • Move the independent instruction **`addi $s0, $s0, 1`** between `lw $t2, 4($t1)` and `sw $t2, 0($t1)`. Because `addi` modifies `$s0` (unused by `lw` or `sw`), it completely hides the Load-Use stall.\n\n4. Combined Speedup: Drops execution from **`20n + 11`** cycles down to **`~8n–9n`** cycles (~2.22×–2.50× fewer cycles on top of the ~4× faster pipelined clock).',
      modelCode: `# Optimized Loop Body (Software Scheduling: addi hoisted between lw and sw)
Loop:   slt  $t0, $s0, $s1       # forward $t0 -> beq
        beq  $t0, $zero, Exit    # Predict-Not-Taken (correct n times)
        sll  $t1, $s0, 2         # forward $t1 -> add
        add  $t1, $t1, $s2       # forward $t1 -> lw
        lw   $t2, 4($t1)         # loads $t2
        addi $s0, $s0, 1         # SCHEDULED HERE: hides lw->sw Load-Use slot
        sw   $t2, 0($t1)         # $t2 ready via MEM/WB -> EX (0 stalls)
        j    Loop`,
      modelLanguage: 'mips',
      answerAr:
        'في Q6 قابلنا Data Hazards و Control Hazards لكن مفيش Structural Hazards.\n• **جرد الـ Hazards**: عندنا 6 RAW Data Hazards أبرزهم الـ Load-Use بين `lw` و `sw` على `$t2`. وكمان عندنا 2 Control Hazards عند `beq` و `j Loop`.\n• **ليه مفيش Structural Hazards**: لأن الـ 5-Stage Pipeline بتفصل Instruction Memory عن Data Memory وتستخدم Split-Cycle Register File للقراءة والكتابة في نفس الدورة.\n• **حلول Hardware و Software**: الـ Forwarding و Predict-Not-Taken بيشيلوا معظم الـ Stalls، ونقل **`addi $s0, $s0, 1`** بين `lw` و `sw` بيلغي الـ Load-Use Stall تماماً. بكده بتنزل اللفة من `20 cycles` لـ `8–9 cycles` بس.',
      steps: [
        {
          title: 'Complete Hazard Inventory for the Q1 Loop',
          detail: 'الجدول بيصنف كل الـ Hazards في الكود ويوضح سبب غياب Structural Hazards في التصميم القياسي.',
          table: {
            headers: ['Instruction Pair', 'Resource / Reg', 'Hazard Type', 'Best Solution'],
            rows: [
              ['add $s0 → slt', '$s0', 'RAW Data (EX→EX)', 'HW Forwarding (0 stalls)'],
              ['slt $t0 → beq', '$t0', 'RAW Data (EX→EX)', 'HW Forwarding (0 stalls)'],
              ['sll $t1 → add', '$t1', 'RAW Data (EX→EX)', 'HW Forwarding (0 stalls)'],
              ['add $t1 → lw', '$t1', 'RAW Data (EX→EX)', 'HW Forwarding (0 stalls)'],
              ['lw $t2 → sw', '$t2', 'Load-Use RAW Data', 'SW Schedule addi between lw & sw'],
              ['addi $s0 → next slt', '$s0', 'Loop-Carried RAW', 'Hidden by j Loop + Forwarding'],
              ['beq / j', 'PC', 'Control Hazards', 'Predict-Not-Taken (§4.5) / Delay Slot'],
              ['IF vs MEM / ID vs WB', 'Mem / RF', 'NO Structural Hazard', 'Split IM/DM + Split-Cycle RF'],
            ],
          },
        },
        {
          title: 'Optimized Loop Body Pipeline Diagram (0 Data Stalls)',
          detail:
            'بعد نقل `addi $s0, $s0, 1` بين `lw` و `sw` مع Forwarding و Predict-Not-Taken، بتتنفذ اللفة من غير أي Data Stall. بكده بتنزل كل لفة من `20 cycles` لـ `9 cycles` بـ Speedup حوالي `2.22×`.',
          pipeline: {
            cycles: 12,
            highlightCycles: [9],
            forwards: [
              { fromRow: 0, fromCycle: 3, toRow: 1, toCycle: 4, label: '$t0' },
              { fromRow: 2, fromCycle: 5, toRow: 3, toCycle: 6, label: '$t1' },
              { fromRow: 3, fromCycle: 6, toRow: 4, toCycle: 7, label: '$t1' },
              { fromRow: 4, fromCycle: 8, toRow: 6, toCycle: 9, label: '$t2' },
            ],
            rows: [
              { instr: 'slt  $t0, $s0, $s1', cells: ['IF', 'ID', 'EX', 'MEM', 'WB', '', '', '', '', '', '', ''] },
              { instr: 'beq  $t0, $0, Exit', cells: ['', 'IF', 'ID', 'EX', 'MEM', 'WB', '', '', '', '', '', ''], note: 'Predict-NT' },
              { instr: 'sll  $t1, $s0, 2', cells: ['', '', 'IF', 'ID', 'EX', 'MEM', 'WB', '', '', '', '', ''] },
              { instr: 'add  $t1, $t1, $s2', cells: ['', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB', '', '', '', ''] },
              { instr: 'lw   $t2, 4($t1)', cells: ['', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB', '', '', ''] },
              { instr: 'addi $s0, $s0, 1', cells: ['', '', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB', '', ''], note: 'Hoisted (hides lw)' },
              { instr: 'sw   $t2, 0($t1)', cells: ['', '', '', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB', ''], note: '0 stalls' },
              { instr: 'j    Loop', cells: ['', '', '', '', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB'], note: '1 ctrl stall next' },
            ],
          },
          latex: 'S_{\\text{opt}} \\approx \\frac{20n + 11}{9n} \\approx 2.22\\times \\text{ to } \\frac{20n}{8n} = 2.50\\times',
        },
      ],
      pitfalls:
        'متنساش تفسر سبب عدم وجود Structural Hazards بفضل فصل IM و DM و Split-Cycle Register File لأن السؤال بيطلب ده صراحة. وكمان اكتب حركة نقل `addi` بين `lw` و `sw` كأقوى حل Software.',
      sourceNote: 'Fall 2011 Final (CS322) — Q7 [10 marks] · P&H 5th Ed §§4.5, 4.7.',
    },
  ],
}
