import type { Lesson } from '../../../types'

export const lessonC406: Lesson = {
  id: 'c4-06-stalls-hazard-detection',
  chapter: 4,
  order: 6,
  title: 'Load-Use Stalls, Hazard Detection & Cycle Counting (§4.7)',
  titleEn: 'Load-Use Stalls, Hazard Detection & Cycle Counting (§4.7)',
  summary:
    'في الدرس ده هتفهم حالة Load-Use Data Hazard اللي ما بيكفيش فيها Forwarding لوحده، وإزاي Hazard Detection Unit بتوقف التنفيذ دورة واحدة. وكمان هتتقن قواعد عد الدورات بالظبط من غير ومع Forwarding وتطبقها على مسائل كاملة.',
  minutes: 22,
  difficulty: 'exam',
  topic: 'ch4-data-hazards',
  sections: [
    {
      section: '§4.7',
      pages: 'pp. 313–316',
      note: 'Load-Use Data Hazards, Hazard Detection Unit in ID, three hardware stall actions, and pipeline cycle-counting',
    },
  ],
  examBadges: ['Final 2009 Q4 (15 Marks)', 'Final 2011 Q6 & Q7 (20 Marks)', 'P&H 4e Ex 4.12 & 5e Ex 4.9'],
  anchors: [
    { id: 'c406-goals', label: 'Learning Goals' },
    { id: 'c406-map', label: 'Lesson Map' },
    { id: 'c406-load-use', label: 'Why Load-Use Must Stall' },
    { id: 'c406-hdu', label: 'Hazard Detection Unit' },
    { id: 'c406-three-actions', label: 'The 3 Stall Actions' },
    { id: 'c406-lab', label: 'Interactive Timing Lab' },
    { id: 'c406-recipe', label: 'Cycle-Counting Exam Recipe' },
    { id: 'c406-ex-2009', label: 'Worked Example 1: Final 2009 Q4' },
    { id: 'c406-ex-2011', label: 'Worked Example 2: Final 2011 Q6 & Q7' },
    { id: 'c406-ex-ph', label: 'Worked Example 3: 4e Ex 4.12 & 5e Ex 4.9' },
    { id: 'c406-mistakes', label: 'Common Mistakes' },
  ],
  blocks: [
    {
      kind: 'callout',
      id: 'c406-goals',
      tone: 'principle',
      title: "What you'll be able to do",
      body: 'بنهاية الدرس ده هتقدر تحلل أي كود MIPS وتعد دوراته وتوقفاته بثقة كاملة.',
      items: [
        'تشرح ليه Load-Use Hazard محتاج دورة Stall واحدة حتى لو عندك Forwarding كامل.',
        'تكتب شرط Hazard Detection Unit وتنفذ التلات إجراءات عشان ندخل Bubble بأمان.',
        'تحسب إجمالي الدورات لأي برنامج من غير Forwarding أو معاه وتشيل التوقف بـ Code Scheduling.',
      ],
    },
    {
      kind: 'mindmap',
      id: 'c406-map',
      title: 'Lesson Map: Stalls, Hazard Detection & Cycle Counting (§4.7)',
      subtitle: 'When forwarding is not enough and how to count exact cycles',
      root: {
        id: 'c406-root',
        label: 'Stalls & Cycle Counting (§4.7)',
        sublabel: 'Load-Use & Hazard Detection',
        note: 'إمتى بندخل Bubble وإزاي بنعد الدورات بالظبط.',
        tone: 'blue',
        children: [
          {
            id: 'c406-m1',
            label: '1. Load-Use Data Hazard',
            sublabel: 'Cannot Forward Backward',
            note: 'نتيجة التحميل بتجهز نهاية MEM بعد بداية EX.',
            tone: 'rose',
          },
          {
            id: 'c406-m2',
            label: '2. Hazard Detection Unit',
            sublabel: 'Runs in ID Stage',
            note: 'بتفحص القراءة من الذاكرة وتطابق السجل الهدف.',
            tone: 'violet',
          },
          {
            id: 'c406-m3',
            label: '3. Three Stall Actions',
            sublabel: 'Zero ID/EX · Freeze IF/ID & PC',
            note: 'بتدخل فقاعة آمنة وتعيد تنفيذ الأمر اللي بعده.',
            tone: 'amber',
          },
          {
            id: 'c406-m4',
            label: '4. Cycle-Counting Rules',
            sublabel: 'No-Fwd vs. Full Fwd',
            note: 'قواعد ثابتة لعد التوقفات وحساب سرعة التنفيذ.',
            tone: 'emerald',
          },
        ],
      },
    },
    {
      kind: 'concept',
      id: 'c406-load-use',
      badge: '§4.7 · Fig. 4.58',
      title: 'Why Forwarding Alone Fails on a Load-Use Hazard',
      titleEn: 'Why Forwarding Alone Fails on a Load-Use Hazard',
      intuition:
        'في تعليمة `lw`، القيمة بتخرج من الذاكرة في **نهاية `MEM` (`CC4`)** بينما التعليمة اللي بعدها مباشرة محتاجاها في **بداية `EX` (`CC4`)**. مهما كان الـ Forwarding سريع، مستحيل يبعت بيانات قبل ما تتقرأ — فلازم نأخر التعليمة الثانية `1 cycle`.',
      points: [
        'لما ييجي `lw $2, 20($1)` وبعده مباشرة `and $4, $2, $5` بيحصل **Load-Use Data Hazard** على السجل `$2` فوراً.',
        'بيانات `lw` مش بتطلع من Data Memory غير في **نهاية مرحلة MEM** عند `CC4` بس.',
        'أمر `and` محتاج القيمة في **بداية مرحلة EX** عند `CC4` بالظبط، و Forwarding ما يقدرش يرجع بالزمن لورا.',
      ],
      keyTerms: [
        {
          term: 'Load-Use Data Hazard',
          meaning: 'أمر `lw` وراه مباشرة أمر بيقرأ نفس السجل، ومش بيكفي معاه Forwarding لوحده فلازم دورة Stall واحدة.',
          example: 'lw $2, 20($1)  ->  and $4, $2, $5',
        },
        {
          term: 'Bubble (nop)',
          meaning: 'دورة فاضية بندخلها جوه الـ Pipeline بتصفير إشارات التحكم عشان ما تغيرش أي سجل ولا ذاكرة.',
          example: 'RegWrite = 0, MemWrite = 0',
        },
      ],
    },
    {
      kind: 'diagram',
      variant: 'load-use-stall',
      title: 'Load-Use Hazard: Backward Failure vs. 1-Cycle Bubble (P&H Fig. 4.58–4.60)',
      caption:
        'السهم من نهاية MEM لبداية EX بيرجع لورا في الزمن وده مستحيل. إدخال Bubble واحدة بيخلي التمرير يمشي لقدام من `MEM/WB` إلى EX بنجاح.',
    },
    {
      kind: 'concept',
      id: 'c406-hdu',
      badge: '§4.7 · p. 314',
      title: 'The Hazard Detection Unit Condition (Runs in ID)',
      titleEn: 'The Hazard Detection Unit Condition (Runs in ID)',
      intuition:
        'عشان نوقف التعليمة المستهلكة قبل ما تدخل `EX` ببيانات غلط، لازم نكتشف الـ Load-Use بدري في مرحلة **`ID`** — وده بالظبط دور الـ **Hazard Detection Unit**.',
      points: [
        'الـ Hazard Detection Unit بتشتغل في **مرحلة ID** وقت ما تكون `lw` في EX والأمر اللي معتمد عليها في ID.',
        'بتفحص الأول إشارة `ID/EX.MemRead` لأن `lw` هو الأمر الوحيد في MIPS الأساسي اللي بيقرأ Data Memory.',
        'بتقارن **`ID/EX.RegisterRt` مش `Rd`** مع `IF/ID.RegisterRs` أو مصدر Rt لأن أمر التحميل I-format دايماً.',
      ],
    },
    {
      kind: 'formula',
      title: 'Hazard Detection Unit Condition (Runs in ID Stage — P&H p. 314)',
      latex:
        '\\text{if }\\Big(\\text{ID/EX.MemRead} \\;\\land\\; \\big((\\text{ID/EX.RegisterRt} == \\text{IF/ID.RegisterRs}) \\;\\lor\\; (\\text{ID/EX.RegisterRt} == \\text{IF/ID.RegisterRt})\\big)\\Big) \\implies \\text{Stall (1 Bubble)}',
      meaning:
        'لو الأمر اللي في EX هو تحميل من الذاكرة والسجل الهدف بتاعه طابق واحد من سجلين المصدر بتوع الأمر اللي في ID، الوحدة بتعمل توقف لدورة واحدة.',
      variables: [
        { sym: '\\text{ID/EX.MemRead}', desc: 'بتكون 1 بس لما يكون الأمر اللي قبله lw' },
        { sym: '\\text{ID/EX.RegisterRt}', desc: 'سجل الوجهة لأمر lw لأنه I-format مش Rd' },
        { sym: '\\text{IF/ID.RegisterRs/Rt}', desc: 'سجلين المصدر للأمر اللي بعده في مرحلة ID' },
      ],
      trap: 'أوعى تكتب `ID/EX.RegisterRd` في معادلة Load-Use لأن وجهة `lw` هي `RegisterRt` عشان تنسيقها I-format دايماً.',
    },
    {
      kind: 'check',
      question:
        'Why does the Hazard Detection Unit compare `ID/EX.RegisterRt` instead of `ID/EX.RegisterRd` against the `IF/ID` source register fields?',
      answer:
        'عشان أمر `lw` بيتبع تنسيق I-format اللي بيحط رقم سجل الوجهة في حقل `Rt` مش في حقل `Rd` اللي موجود في R-format بس.',
      hint: 'افتكر مكان Destination Register جوه حقول I-format في MIPS.',
    },
    {
      kind: 'concept',
      id: 'c406-three-actions',
      badge: '§4.7 · Fig. 4.59–4.60',
      title: 'The 3 Hardware Actions That Create a 1-Cycle Stall',
      titleEn: 'The 3 Hardware Actions That Create a 1-Cycle Stall',
      intuition:
        'لإدخال **1-Cycle Bubble (`nop`)** بين `lw` (الداخلة لـ `MEM`) والتعليمة المعتمدة عليها (اللي هتعيد `ID`)، الـ Hazard Detection Unit بتنفذ 3 إجراءات متزامنة قبل حافة الساعة `CC3 → CC4`.',
      points: [
        '**تصفير خطوط تحكم** `ID/EX` عشان ندخل bubble آمنة، وأهم حاجة تصفير `RegWrite` و `MemWrite` لمنع أي كتابة.',
        '**تجميد سجل** `IF/ID` بضبط `IF/IDWrite = 0` عشان الأمر المعتمد يعيد مرحلة ID في الدورة الجاية.',
        '**تجميد العداد** `PC` بضبط `PCWrite = 0` عشان نعيد جلب الأمر اللي بعده من غير ما يضيع.',
        'في `CC5` بتتدخل Forwarding Unit تلقائياً وتبعت القيمة من `MEM/WB` إلى EX عبر `ForwardA = 01` بنجاح.',
      ],
    },
    {
      kind: 'pipeline',
      id: 'c406-fig459',
      title: 'Hardware Load-Use Stall Insertion Followed by MEM/WB Forwarding (P&H Fig. 4.59)',
      spec: {
        cycles: 9,
        rows: [
          {
            instr: 'lw  $2, 20($1)',
            cells: ['IF', 'ID', 'EX', 'MEM', 'WB', '', '', '', ''],
            note: 'Ready end CC4',
          },
          {
            instr: 'and $4, $2, $5',
            cells: ['', 'IF', 'ID', 'stall', 'EX', 'MEM', 'WB', '', ''],
            note: 'Bubble CC4 + Fwd CC5',
          },
          {
            instr: 'or  $8, $2, $6',
            cells: ['', '', 'IF', 'stall', 'ID', 'EX', 'MEM', 'WB', ''],
            note: 'Held CC4, Split RF CC5',
          },
          {
            instr: 'add $9, $4, $2',
            cells: ['', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB'],
            note: 'Fetch delayed to CC5',
          },
        ],
        forwards: [
          { fromRow: 0, fromCycle: 4, toRow: 1, toCycle: 5, label: 'MEM/WB $2 (01)' },
          { fromRow: 1, fromCycle: 6, toRow: 3, toCycle: 7, label: 'MEM/WB $4 (01)' },
        ],
        highlightCycles: [4, 5],
      },
      caption:
        'في `CC3` بتكتشف الوحدة الخطر وتفعّل إشارات التوقف قبل حافة الساعة `CC3 → CC4`، ففي `CC4` تدخل Bubble لـ `EX` مع تجميد `PC` و `IF/ID`. وفي `CC5` بيكمل Forwarding تمرير `$2` من `MEM/WB` إلى `EX`.',
    },
    {
      kind: 'check',
      question:
        'When a load-use hazard is detected in CC3, what exact values must the Hazard Detection Unit drive (before the CC3 → CC4 clock edge) for `PCWrite`, `IF/IDWrite`, and the `ID/EX` control-mux outputs so CC4 executes a safe bubble?',
      answer:
        'الوحدة بتثبّت `PCWrite = 0` لتجميد العداد و `IF/IDWrite = 0` لتثبيت الأمر في `ID`، وبتصفّر مخرجات الـ control mux الداخلة لـ `ID/EX` (خصوصًا `RegWrite = 0` و `MemWrite = 0`) قبل حافة `CC3 → CC4` عشان `CC4` تنفّذ bubble آمنة بدون أي تعديل في السجلات أو الذاكرة.',
      hint: 'افتكر التلات إجراءات الهاردويرية عشان نأخر الجلب وفك الشفرة ونمرر nop في EX.',
    },
    {
      kind: 'interactive',
      id: 'c406-lab',
      variant: 'pipeline-timing-lab',
      defaultPreset: 'exam-2009-q4',
      title: 'Interactive Pipeline Timing Lab: Load-Use, Forwarding & Full Hazard Trace',
      subtitle:
        'Switch between No Solutions and Hardware Forwarding modes, step cycle by cycle, and inspect live mux and hazard signals.',
    },
    {
      kind: 'callout',
      id: 'c406-recipe',
      tone: 'rule',
      title: 'Exam Recipe: Counting Pipeline Cycles & Stalls (No-Fwd vs. Full Fwd)',
      body: 'امشي على الخطوات الستة دول لحساب إجمالي الدورات في أي مسألة امتحان مع افتراض Split-Cycle Register File القياسي.',
      items: [
        'طلع كل RAW dependencies في الكود، وتجاهل WAR و WAW في عد التوقفات لكن افتكرهم وقت إعادة الترتيب.',
        '**من غير Forwarding**: مسافة 1 بتساوي `2 stalls` ومسافة 2 بتساوي `1 stall` ومسافة 3 أو أكتر بتساوي `0 stalls` بفضل Split-Cycle Register File.',
        '**مع Forwarding كامل**: كل أزواج ALU بتحتاج `0 stalls` وبس Load-Use بمسافة 1 بيحتاج `1 stall` واحد.',
        'لو فيه `beq` من غير Branch Prediction زود `3 control stalls` لحد مرحلة MEM، ومع Predict-Not-Taken بيتشالوا على المسار غير المأخوذ.',
        'احسب الإجمالي بالمعادلة `Total Cycles = N + 4 + Total Stalls` عشان تزود دورات ملء وتفريغ المراحل الخمسة.',
        'عشان تشيل Load-Use Stall بالبرمجة عبر Code Scheduling، انقل أمر مستقل بعد `lw` مباشرة بشرط ما تكسرش RAW ولا WAR ولا Control Dependence.',
      ],
    },
    {
      kind: 'example',
      id: 'c406-ex-2009',
      title: 'Worked Example 1: Hardware vs. Software Hazard Solutions',
      source: 'Fall 2009 Final (CS322) — Q4 [15 Marks]',
      prompt:
        'Consider the following MIPS code segment:\n(a) Assuming no hazard solutions (no forwarding, no branch prediction; split-cycle RF, branch resolved in MEM), find the stalled cycles and total cycles for both Not Taken and Taken paths.\n(b) How much better can hardware solutions alone (Forwarding + Hazard Detection Unit + Predict-Not-Taken) improve performance?\n(c) How much better can software reordering alone improve performance?',
      code: `lw    $3, 10($4)
beq   $3, $5, loop
sw    $9, 0($7)
addiu $9, $5, 9
loop: slt $1, $3, $5`,
      language: 'mips',
      steps: [
        {
          title: 'Step 1: Classify All True & Name Dependencies',
          detail:
            'فيه RAW Load-Use على `$3` بين `lw` و `beq` مباشرة، وكمان التفرع بيعمل Control Hazard لحد مرحلة MEM. العلاقة بين `sw` و `addiu` هي WAR على `$9` ومش بتعمل Stall لكنها بتمنع تبديل ترتيبهم.',
        },
        {
          title: 'Step 2: Part (a) — No Hazard Solutions (14 Cycles NT / 12 Cycles T)',
          detail:
            'من غير Forwarding أمر `beq` بيستنى دورتين data stall عشان يقرأ `$3` في `CC5` عبر Split-Cycle Register File. بعدها الجلب بيستنى 3 control stalls لحد ما قرار التفرع يخلص في MEM عند CC7.',
          pipeline: {
            cycles: 14,
            rows: [
              { instr: 'lw    $3, 10($4)', cells: ['IF', 'ID', 'EX', 'MEM', 'WB', '', '', '', '', '', '', '', '', ''] },
              {
                instr: 'beq   $3, $5, loop',
                cells: ['', 'IF', 'stall', 'stall', 'ID', 'EX', 'MEM', 'WB', '', '', '', '', '', ''],
                note: '2 data stalls',
              },
              {
                instr: 'sw    $9, 0($7)',
                cells: ['', '', '', '', 'stall', 'stall', 'stall', 'IF', 'ID', 'EX', 'MEM', 'WB', '', ''],
                note: '3 ctrl stalls',
              },
              { instr: 'addiu $9, $5, 9', cells: ['', '', '', '', '', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB', ''] },
              { instr: 'slt   $1, $3, $5', cells: ['', '', '', '', '', '', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB'] },
            ],
            highlightCycles: [3, 4, 5, 6, 7],
          },
          latex:
            '\\text{Cycles}_{\\text{NT}} = 5 + 4 + 2_{\\text{data}} + 3_{\\text{ctrl}} = 14\\text{ cycles}, \\qquad \\text{Cycles}_{\\text{T}} = 3 + 4 + 2 + 3 = 12\\text{ cycles}',
        },
        {
          title: 'Step 3: Part (b) — Hardware Forwarding + Predict-Not-Taken (10 Cycles, 1.40x Speedup)',
          detail:
            'مع Forwarding مشكلة Load-Use بتنزل لتوقف واحد في `CC4` بس، وبعدها `$3` بيتمرر من `MEM/WB` إلى EX في الدورة الخامسة. ومع Predict-Not-Taken توقفات التفرع بتتشال على المسار غير المأخوذ فيوصل الإجمالي لـ 10 دورات.',
          pipeline: {
            cycles: 10,
            rows: [
              { instr: 'lw    $3, 10($4)', cells: ['IF', 'ID', 'EX', 'MEM', 'WB', '', '', '', '', ''] },
              {
                instr: 'beq   $3, $5, loop',
                cells: ['', 'IF', 'ID', 'stall', 'EX', 'MEM', 'WB', '', '', ''],
                note: '1 load-use stall',
              },
              {
                instr: 'sw    $9, 0($7)',
                cells: ['', '', 'IF', 'stall', 'ID', 'EX', 'MEM', 'WB', '', ''],
                note: 'Predict-NT',
              },
              { instr: 'addiu $9, $5, 9', cells: ['', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB', ''] },
              { instr: 'slt   $1, $3, $5', cells: ['', '', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB'] },
            ],
            forwards: [{ fromRow: 0, fromCycle: 4, toRow: 1, toCycle: 5, label: 'MEM/WB $3 (01)' }],
            highlightCycles: [4, 5],
          },
          latex: '\\text{Cycles}_{\\text{HW}} = 5 + 4 + 1 = 10\\text{ cycles} \\implies \\text{Speedup} = \\frac{14}{10} = 1.40\\times \\; (+40\\%)',
        },
        {
          title: 'Step 4: Part (c) — Software Reordering Alone Gives 0% Speedup (1.00x)',
          detail:
            'ما ينفعش ننقل `sw` أو `addiu` قبل `beq` بسبب Control Dependence، وكمان WAR على `$9` بيمنع `addiu` تسبق `sw`. وأمر `slt` نفسه ما ينفعش يملى الفجوة لأنه بيعتمد على `$3` بنفس RAW مع `lw`.',
        },
      ],
      final:
        'من غير حلول: `14 cycles` للمسار غير المأخوذ و `12 cycles` للمأخوذ. بالهاردوير بس: `10 cycles` بتسريع `1.40×` وبإعادة الترتيب البرمجي بس: `0%` تحسن.',
      verify: 'التأكد بالمعادلة: `9 + 2 + 3 = 14` قصاد `9 + 1 + 0 = 10` والنسبة `14 / 10 = 1.40×` مطابقة بالظبط.',
      shortcut:
        'في أي سؤال إعادة ترتيب برمجي افحص 3 حواجز: RAW مع التحميل، و WAR مع اللي قبلها، و Control Dependence مع التفرع.',
      trap: 'نقل `addiu $9, $5, 9` قبل `beq` غلط مزدوج لأنه بيكسر WAR على `$9` مع التخزين وبيكسر Control Dependence لو التفرع اتحقق.',
    },
    {
      kind: 'example',
      id: 'c406-ex-2011',
      title: 'Worked Example 2: Full Loop Audit & Optimization (8n+3 vs. 20n+11 vs. Scheduled)',
      source: 'Fall 2011 Final (CS322) — Q4, Q6 & Q7 [30 Marks]',
      prompt:
        'Using the MIPS loop for `for (i = 0; i < n; i++) z[i] = z[i + 1];` ($s0 = i, $s1 = n, $s2 = &z[0]):\nCompare the Single-Cycle cycle count (Q4), the unoptimized 5-stage pipeline cycle count without forwarding or prediction (Q6), and the optimized loop using Forwarding, Predict-Not-Taken, and Software Scheduling (Q7).',
      code: `      add  $s0, $zero, $zero   # I0: i = 0
Loop: slt  $t0, $s0, $s1       # I1: $t0 = (i < n)
      beq  $t0, $zero, Exit    # I2: if (i >= n) goto Exit
      sll  $t1, $s0, 2         # I3: $t1 = 4 * i
      add  $t1, $t1, $s2       # I4: $t1 = &z[i]
      lw   $t2, 4($t1)         # I5: $t2 = z[i + 1]
      sw   $t2, 0($t1)         # I6: z[i] = $t2
      addi $s0, $s0, 1         # I7: i++
      j    Loop                # I8: goto Loop
Exit:`,
      language: 'mips',
      steps: [
        {
          title: 'Step 1 (Q4 & Q7): Single-Cycle Count (8n + 3) & Complete Hazard Table',
          detail:
            'في Single-Cycle بننفذ التهيئة وبعدها 8 أوامر لكل لفة وبعدها أمرين الخروج بمجموع `8n + 3` دورات طويلة. في الـ Pipeline فيه 6 روابط RAW منهم Load-Use بين `lw` و `sw` مباشرة، ومفيش Structural Hazard بفضل فصل الذاكرتين و Split-Cycle Register File.',
          table: {
            headers: ['Instruction Pair', 'Reg / Cause', 'Hazard Type', 'No-Opt Stalls', 'With Fwd + Sched'],
            rows: [
              ['`I0 (add) -> I1 (slt)`', '`$s0`', 'RAW Data', '2 (once)', '0 (`EX/MEM -> EX`)'],
              ['`I1 (slt) -> I2 (beq)`', '`$t0`', 'RAW Data', '2 / iter', '0 (`EX/MEM -> EX`)'],
              ['`I2 (beq) -> I3 (sll)`', 'Branch (MEM)', 'Control (§4.5)', '3 / iter', '0 (Predict-NT)'],
              ['`I3 (sll) -> I4 (add)`', '`$t1`', 'RAW Data', '2 / iter', '0 (`EX/MEM -> EX`)'],
              ['`I4 (add) -> I5 (lw)`', '`$t1`', 'RAW Data', '2 / iter', '0 (`EX/MEM -> EX`)'],
              ['`I5 (lw) -> I6 (sw)`', '`$t2`', 'Load-Use RAW', '2 / iter', '0 (move `addi` between; or `MEM→MEM` bypass p. 312)'],
              ['`I7 (addi) -> next I1 (slt)`', '`$s0` (across loop)', 'RAW Data (Dist 2)', '0 extra (hidden by `j`)', '0 (`MEM/WB -> EX` / Split RF)'],
              ['`I8 (j) -> next I1`', 'Jump (ID)', 'Control (§4.5)', '1 / iter', '1 (hides `addi -> slt`)'],
            ],
          },
          latex: '\\text{Cycles}_{\\text{single}} = 1_{\\text{init}} + 8n_{\\text{body}} + 2_{\\text{exit}} = 8n + 3\\text{ long cycles}',
        },
        {
          title: 'Step 2 (Q6): Unoptimized Pipelined Formula (20n + 11 Short Cycles)',
          detail:
            'من غير تحسينات كل لفة بتاخد 8 أوامر زائد 8 data stalls زائد 4 control stalls بمجموع 20 دورة لكل لفة. ومع التهيئة وفحص الخروج وتفريغ المراحل بتطلع الصيغة `20n + 11` دورة قصيرة.',
          latex:
            '\\text{Per iter} = 8 + (2+2+2+2)_{\\text{data}} + (3+1)_{\\text{ctrl}} = 20 \\implies \\text{Cycles}_{\\text{unopt}}(n) = 20n + 11',
        },
        {
          title: 'Step 3 (Q7): Software Scheduling Hoists addi Between lw and sw (~9n Cycles)',
          detail:
            'في الهاردوير القياسي (P&H Fig. 4.60 بدون مسار `MEM → MEM` مخصص لـ `sw`) بيفضل `1-cycle` Load-Use stall بين `lw` و `sw` على `$t2`، بس أمر `addi $s0, $s0, 1` مستقل عنهم تمامًا. لما ننقله بينهم التوقف بيختفي ويوصل `$t2` عبر `MEM/WB → EX` في `CC9` بدون أي Bubble (وملاحظة p. 312: لو أضفنا مسار `MEM → MEM` مخصص لبيانات التخزين فقط، حتى من غير النقل مش هيكون فيه stall).',
          code: `Loop: slt  $t0, $s0, $s1       # EX/MEM -> EX to beq
      beq  $t0, $zero, Exit    # Predict-Not-Taken
      sll  $t1, $s0, 2
      add  $t1, $t1, $s2       # EX/MEM -> EX ($t1)
      lw   $t2, 4($t1)         # EX/MEM -> EX ($t1)
      addi $s0, $s0, 1         # SCHEDULED HERE! Fills Load-Use slot
      sw   $t2, 0($t1)         # MEM/WB -> EX ($t2), 0 stalls
      j    Loop`,
          language: 'mips',
          pipeline: {
            cycles: 12,
            rows: [
              { instr: 'slt  $t0, $s0, $s1', cells: ['IF', 'ID', 'EX', 'MEM', 'WB', '', '', '', '', '', '', ''] },
              {
                instr: 'beq  $t0, $0, Exit',
                cells: ['', 'IF', 'ID', 'EX', 'MEM', 'WB', '', '', '', '', '', ''],
                note: 'Predict-NT',
              },
              { instr: 'sll  $t1, $s0, 2', cells: ['', '', 'IF', 'ID', 'EX', 'MEM', 'WB', '', '', '', '', ''] },
              { instr: 'add  $t1, $t1, $s2', cells: ['', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB', '', '', '', ''] },
              { instr: 'lw   $t2, 4($t1)', cells: ['', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB', '', '', ''] },
              {
                instr: 'addi $s0, $s0, 1',
                cells: ['', '', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB', '', ''],
                note: 'Moved up',
              },
              {
                instr: 'sw   $t2, 0($t1)',
                cells: ['', '', '', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB', ''],
                note: '0 stalls',
              },
              { instr: 'j    Loop', cells: ['', '', '', '', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB'] },
            ],
            forwards: [
              { fromRow: 0, fromCycle: 3, toRow: 1, toCycle: 4, label: 'EX/MEM $t0' },
              { fromRow: 2, fromCycle: 5, toRow: 3, toCycle: 6, label: 'EX/MEM $t1' },
              { fromRow: 3, fromCycle: 6, toRow: 4, toCycle: 7, label: 'EX/MEM $t1' },
              { fromRow: 4, fromCycle: 8, toRow: 6, toCycle: 9, label: 'MEM/WB $t2' },
            ],
            highlightCycles: [8, 9],
          },
          latex: '\\text{Cycles}_{\\text{opt}} \\approx 9n \\text{ (1 jump stall)} \\implies \\text{Speedup}_{n \\gg 1} \\approx \\frac{20n}{9n} = 2.22\\times',
        },
      ],
      final:
        'في Single-Cycle المجموع `8n + 3` دورات طويلة، وفي الـ Pipeline من غير تحسينات `20n + 11` دورة قصيرة. بعد Forwarding و Predict-Not-Taken ونقل `addi` بين التحميل والتخزين المعدل بينزل لحوالي `9n` دورة بتسريع أكتر من الضعف.',
      verify: 'التأكد عند `n = 0` بيدي `11 cycles` وده بيطابق `20(0) + 11` بالظبط. وعند قيمة 1 بيطلع 31 دورة مطابقة للصيغة.',
      trap: 'أوعى تنقل `addi $s0, $s0, 1` قبل `sll $t1, $s0, 2` وإلا قيمة العداد هتتغير قبل ما نحسب عنوان العنصر.',
    },
    {
      kind: 'example',
      id: 'c406-ex-ph',
      title: 'Worked Example 3: Dual Forwarding & Back-to-Back RAW Chains',
      source: 'P&H 4e Ex 4.12 & 5e Ex 4.9 (4e Ex 4.13, p. 361)',
      prompt:
        'Compare total clock cycles WITHOUT forwarding vs. WITH full forwarding (split-cycle Register File) for both 3-instruction sequences:\n• Sequence A (4e Ex 4.12): `lw $1, 40($6); add $6, $2, $2; sw $6, 50($1)`\n• Sequence B (5e Ex 4.9 / 4e Ex 4.13): `or $1, $2, $3; or $2, $1, $4; or $1, $1, $2`',
      steps: [
        {
          title: 'Step 1: Sequence A (lw -> add -> sw) — Hidden Distance 2 & Dual Forwarding',
          detail:
            'أمر `add` بيفصل بين `lw` و `sw` بمسافة 2، فمفيش Load-Use Stall وكمان WAR على `$6` مش بيوقف التنفيذ. مع Forwarding أمر `sw` بيستلم `$1` و `$6` سوا في `CC5` فيخلص في `7 cycles` بدل `9 cycles` من غير Forwarding.',
          pipeline: {
            cycles: 7,
            rows: [
              { instr: 'lw  $1, 40($6)', cells: ['IF', 'ID', 'EX', 'MEM', 'WB', '', ''] },
              { instr: 'add $6, $2, $2', cells: ['', 'IF', 'ID', 'EX', 'MEM', 'WB', ''], note: 'WAR $6 (safe)' },
              { instr: 'sw  $6, 50($1)', cells: ['', '', 'IF', 'ID', 'EX', 'MEM', 'WB'], note: 'Dual fwd CC5' },
            ],
            forwards: [
              { fromRow: 0, fromCycle: 4, toRow: 2, toCycle: 5, label: 'MEM/WB $1 (01)' },
              { fromRow: 1, fromCycle: 4, toRow: 2, toCycle: 5, label: 'EX/MEM $6 (10)' },
            ],
            highlightCycles: [5],
          },
          latex:
            '\\text{Seq A: No-Fwd} = 3 + 4 + 2 = 9\\text{ cycles}, \\qquad \\text{With Fwd} = 3 + 4 + 0 = 7\\text{ cycles} \\; (1.29\\times)',
        },
        {
          title: 'Step 2: Sequence B (5e Ex 4.9 / 4e Ex 4.13 OR Chain) — 11 Cycles Without Forwarding vs. 7 With Forwarding',
          detail:
            'هنا فيه روابط WAR على `$2` و WAW على `$1` وكلهم أمان، بس رابطين RAW ورا بعض بيعملوا `4 stalls` من غير Forwarding بمجموع `11 cycles`. مع Forwarding التوقفات بتتشال خالص وتخلص الـ 3 أوامر في `7 cycles`.',
          pipeline: {
            cycles: 11,
            rows: [
              { instr: 'or $1, $2, $3', cells: ['IF', 'ID', 'EX', 'MEM', 'WB', '', '', '', '', '', ''] },
              {
                instr: 'or $2, $1, $4',
                cells: ['', 'IF', 'stall', 'stall', 'ID', 'EX', 'MEM', 'WB', '', '', ''],
                note: '2 stalls ($1)',
              },
              {
                instr: 'or $1, $1, $2',
                cells: ['', '', '', '', 'IF', 'stall', 'stall', 'ID', 'EX', 'MEM', 'WB'],
                note: '2 stalls ($2)',
              },
            ],
            highlightCycles: [3, 4, 6, 7],
          },
          latex:
            '\\text{Seq B: No-Fwd} = 3 + 4 + (2 + 2) = 11\\text{ cycles}, \\qquad \\text{With Fwd} = 3 + 4 + 0 = 7\\text{ cycles} \\; (1.57\\times)',
        },
      ],
      final:
        'التسلسل الأول بينزل من `9 cycles` إلى `7 cycles` من غير Load-Use Stall. والتسلسل التاني بينزل من `11 cycles` إلى `7 cycles` بتسريع `1.57×` بالكامل.',
      verify: 'أي 3 أوامر شغالين من غير توقف في Pipeline خماسي بيخلصوا دايماً عند `3 + 4 = 7 cycles` بالظبط.',
      trap: 'ما تفترضش وجود Load-Use Stall أول ما تشوف `lw` قبل `sw` في الكود. اتأكد الأول هل المسافة 1 ولا فيه أمر فاصل بينهم.',
    },
    {
      kind: 'callout',
      id: 'c406-mistakes',
      tone: 'trap',
      title: 'Common Mistakes',
      body: 'خلي بالك من الأربع غلطات دول لما تحل مسائل التوقف وعد الدورات.',
      items: [
        'كتابة `ID/EX.RegisterRd` بدل `ID/EX.RegisterRt` في شرط Hazard Detection Unit مع أمر التحميل.',
        'نسيان تجميد `PC` أو تجميد `IF/ID` وقت إدخال Bubble، وده بيضيع أمر من البرنامج.',
        'حساب 3 توقفات بدل توقفين عند مسافة 1 من غير Forwarding بسبب نسيان Split-Cycle Register File.',
        'افتراض إن كل `lw` بيعمل توقف حتى لو فيه أمر مستقل فاصل بينه وبين المستهلك بمسافة 2 أو أكتر.',
      ],
    },
  ],
  keyTakeaways: [
    'الـ Forwarding لوحده مش بيحل Load-Use Data Hazard لأن بيانات `lw` مش بتجهز غير نهاية مرحلة MEM.',
    'الـ Hazard Detection Unit في مرحلة ID بتفحص `ID/EX.MemRead` وتقارن `ID/EX.RegisterRt` مع سجلين المصدر للأمر اللي بعده.',
    'التوقف بيتعمل بـ 3 خطوات سوا: تصفير تحكم `ID/EX` مع `IF/IDWrite = 0` وتثبيت `PCWrite = 0` لدورة واحدة.',
    'بعد ما ندخل Bubble واحدة، الـ Forwarding Unit بتكمل الدور في الدورة اللي بعدها وتمرر البيانات من `MEM/WB` إلى EX.',
    'من غير Forwarding ومع Split-Cycle Register File: مسافة 1 بتدي `2 stalls` ومسافة 2 بتدي `1 stall` ومسافة 3 بتدي `0 stalls` بالترتيب.',
    'الـ Code Scheduling بيشيل توقف Load-Use ببلاش بنقل أمر مستقل بعد `lw` من غير ما نكسر RAW ولا WAR ولا Control Dependence.',
  ],
  quiz: [
    {
      id: 'c4-06-q1',
      topic: 'ch4-data-hazards',
      difficulty: 'medium',
      type: 'mcq',
      prompt:
        'In which pipeline stage does the Hazard Detection Unit operate, and which destination register field of `ID/EX` does it compare against `IF/ID.RegisterRs` and `IF/ID.RegisterRt`?',
      options: [
        'EX stage; compares `ID/EX.RegisterRd` when `ID/EX.MemRead == 1`',
        'ID stage; compares `ID/EX.RegisterRd` when `ID/EX.RegWrite == 1`',
        'ID stage; compares `ID/EX.RegisterRt` (because `lw` is I-format) when `ID/EX.MemRead == 1`',
        'MEM stage; compares `EX/MEM.RegisterRt` when `EX/MEM.MemRead == 1`',
      ],
      answer: 'ID stage; compares `ID/EX.RegisterRt` (because `lw` is I-format) when `ID/EX.MemRead == 1`',
      explanation:
        'الـ Hazard Detection Unit بتشتغل في مرحلة ID عشان تكشف الخطر بدري، وبتفحص `ID/EX.MemRead` مع `ID/EX.RegisterRt` لأن وجهة `lw` موجودة في حقل Rt جوه I-format دايماً.',
      pitfall: 'ما تختارش `RegisterRd` لأن أمر `lw` مش R-format بل I-format ووجهة التحميل هي `Rt` دايماً.',
      source: 'P&H §4.7 (p. 314)',
    },
    {
      id: 'c4-06-q2',
      topic: 'ch4-data-hazards',
      difficulty: 'medium',
      type: 'mcq',
      prompt:
        'Which combination lists ALL THREE hardware actions executed by the Hazard Detection Unit to insert a safe 1-cycle stall bubble?',
      options: [
        'Zero `EX/MEM` control lines, set `PCWrite = 1`, and flush Data Memory',
        'Zero `ID/EX` control lines (RegWrite = 0, MemWrite = 0), set `IF/IDWrite = 0`, and set `PCWrite = 0`',
        'Set `ForwardA = 10`, set `ForwardB = 10`, and advance `PC` by 4',
        'Zero `ID/EX` control lines only, while allowing `PC` and `IF/ID` to update normally',
      ],
      answer:
        'Zero `ID/EX` control lines (RegWrite = 0, MemWrite = 0), set `IF/IDWrite = 0`, and set `PCWrite = 0`',
      explanation:
        'تصفير تحكم `ID/EX` بيمنع الفقاعة تغير أي سجل أو ذاكرة، وكمان `IF/IDWrite = 0` و `PCWrite = 0` بيمنعوا ضياع الأمرين اللي في ID و IF.',
      source: 'P&H §4.7 (pp. 314–316)',
    },
    {
      id: 'c4-06-q3',
      topic: 'ch4-data-hazards',
      difficulty: 'easy',
      type: 'numeric',
      prompt:
        'In a 5-stage MIPS pipeline WITH full hardware forwarding and a Hazard Detection Unit, how many stall cycles must be inserted between `lw $2, 20($1)` and an immediately following `and $4, $2, $5`?',
      answer: 1,
      tolerance: 0,
      unit: 'cycles',
      expectFormat: 'decimal',
      diagnoseWrong: [
        {
          value: 0,
          tolerance: 0,
          message: 'الـ Forwarding ما يقدرش يرجع لورا من نهاية MEM لبداية EX، فعشان كده لازم دورة Stall واحدة.',
        },
        {
          value: 2,
          tolerance: 0,
          message: 'الرقم `2 cycles` ده حالة عدم وجود Forwarding، ومع التمرير الكامل بتكفي دورة واحدة وبعدها التمرير من `MEM/WB` إلى EX.',
        },
      ],
      explanation:
        'بيانات `lw` بتجهز في نهاية الدورة الرابعة بينما `and` محتاجاها في بداية نفس الدورة. إدخال دورة توقف واحدة بيأخر التنفيذ لحد `CC5` فتستلم القيمة عبر `MEM/WB` مباشرة.',
      source: 'P&H §4.7 (Fig. 4.58–4.59)',
    },
    {
      id: 'c4-06-q4',
      topic: 'ch4-data-hazards',
      difficulty: 'exam',
      type: 'numeric',
      prompt:
        'In the 5-instruction sequence `lw $3,10($4); beq $3,$5,loop; sw $9,0($7); addiu $9,$5,9; loop: slt $1,$3,$5`, the Not-Taken path takes 14 cycles with no hazard solutions and 10 cycles with hardware Forwarding + Predict-Not-Taken (branch resolved in EX/MEM). What is the speedup factor? (Round to 2 decimal places)',
      answer: 1.4,
      tolerance: 0.02,
      unit: '×',
      expectFormat: 'decimal',
      diagnoseWrong: [
        {
          value: 40,
          tolerance: 1,
          message: 'القيمة `40%` دي النسبة المئوية للزيادة، والمطلوب هنا معامل التسريع `14 / 10 = 1.40×` بس.',
        },
        {
          value: 0.71,
          tolerance: 0.03,
          message: 'أنت قلبت الكسر، ومعامل التسريع بيساوي دايماً الزمن القديم على الجديد `14 / 10 = 1.40×` مباشرة.',
        },
      ],
      explanation:
        'بنقسم زمن التنفيذ من غير حلول وهو `14 cycles` على الزمن بعد الهاردوير وهو `10 cycles` فيطلع معامل التسريع `1.40×` بالظبط.',
      steps: [
        {
          title: 'Compute Hardware Speedup Ratio',
          detail: 'بنقسم عدد الدورات قبل التحسين على عدد الدورات بعده مباشرة:',
          latex: '\\text{Speedup} = \\frac{14}{10} = 1.40\\times',
        },
      ],
      source: 'Final 2009 Q4(b)',
    },
    {
      id: 'c4-06-q5',
      topic: 'ch4-data-hazards',
      difficulty: 'medium',
      type: 'numeric',
      prompt:
        'How many total clock cycles does the 3-instruction sequence `or $1, $2, $3; or $2, $1, $4; or $1, $1, $2` take on a 5-stage MIPS pipeline WITHOUT forwarding (assuming a split-cycle Register File)?',
      answer: 11,
      tolerance: 0,
      unit: 'cycles',
      expectFormat: 'decimal',
      diagnoseWrong: [
        {
          value: 7,
          tolerance: 0,
          message: 'الرقم `7 cycles` ده الناتج مع Forwarding كامل، ومن غير تمرير بنزود 4 دورات توقف فيبقى الناتج `11 cycles` بالكامل.',
        },
        {
          value: 9,
          tolerance: 0,
          message: 'أنت زودت `2 stalls` بس بين الأول والتاني ونسيت الـ `2 stalls` بين التاني والتالت على `$2`.',
        },
      ],
      explanation:
        'الأمر التاني بيستنى `2 cycles` عشان `$1` والأمر التالت بيستنى `2 cycles` عشان `$2` بالتتابع. فالإجمالي كله بيساوي `3 + 4 + 2 + 2 = 11 cycles` بالكامل.',
      source: 'P&H 5e Ex 4.9 (4e Ex 4.13)',
    },
    {
      id: 'c4-06-q6',
      topic: 'ch4-data-hazards',
      difficulty: 'easy',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'True',
      prompt:
        'After the Hazard Detection Unit inserts 1 bubble cycle between `lw $2, 20($1)` and `and $4, $2, $5`, the Forwarding Unit automatically supplies $2 from `MEM/WB` to EX on the next clock cycle.',
      explanation:
        'صح لأن تأخير `and` دورة واحدة بيخليها تدخل مرحلة EX في `CC5` نفس اللحظة اللي البيانات بتكون جاهزة فيها جوه `MEM/WB` فتتمرر مباشرة.',
      source: 'P&H §4.7 (Fig. 4.59)',
    },
    {
      id: 'c4-06-q7',
      topic: 'ch4-data-hazards',
      difficulty: 'easy',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'False',
      prompt:
        'Hardware forwarding alone can completely eliminate the 1-cycle stall between `lw $2, 20($1)` and an immediately following `and $4, $2, $5` without inserting a bubble or reordering instructions.',
      explanation:
        'غلط لأن `lw` مش بتطلع البيانات غير نهاية MEM في `CC4` بينما `and` محتاجاها بداية EX في نفس الدورة، فلازم Bubble أو Code Scheduling.',
      source: 'P&H §4.7 (pp. 313–315)',
    },
  ],
}
