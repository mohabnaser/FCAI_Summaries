import type { Lesson } from '../../../types'

export const lessonC407: Lesson = {
  id: 'c4-07-exam-playbook',
  chapter: 4,
  order: 7,
  title: 'Chapter 4 Exam Playbook: Every Midterm Question Pattern',
  titleEn: 'Chapter 4 Exam Playbook: Every Midterm Question Pattern',
  summary:
    'دليل عملي يجمع أنماط أسئلة Midterm 2 السبعة في الفصل الرابع من خطوط Single-Cycle السوداء لحد Forwarding و Load-Use Stalls. كل نمط معاه خطوات حل مرتبة ومثال محلول ومراجعة سريعة لآخر عشر دقائق.',
  minutes: 25,
  difficulty: 'exam',
  topic: 'ch4-pipelining',
  sections: [
    {
      section: '§4.1',
      pages: 'pp. 244–247',
      note: 'Core MIPS subset, common first steps & why multiplexors are needed',
    },
    {
      section: '§4.3 (Black Data Lines)',
      pages: 'pp. 251–258',
      note: 'Single-cycle datapath blocks, 4 black data muxes & critical path timing',
    },
    {
      section: '§4.5',
      pages: 'pp. 272–285',
      note: '5-stage pipelining timing, speedup, 3 hazard classes & §4.5 control fixes',
    },
    {
      section: '§4.7',
      pages: 'pp. 303–316',
      note: 'Forwarding Unit, Double Data Hazard (p. 311 erratum), Load-Use stalls & code scheduling',
    },
  ],
  examBadges: [
    'Final 2017 Q1',
    'Final 2009 Q3 & Q4',
    'Final 2011 Q4, Q6 & Q7',
    'Final 2016 Q1',
    'P&H Ex 4.7, 4.8, 4.12 & 4.13',
  ],
  anchors: [
    { id: 'c407-goals', label: 'Playbook Goals' },
    { id: 'c407-map', label: '7-Pattern Map' },
    { id: 'c407-p1', label: '1. Datapath Critique' },
    { id: 'c407-p2', label: '2. Critical Path Latency' },
    { id: 'c407-p3', label: '3. Pipeline Timing & Speedup' },
    { id: 'c407-p4', label: '4. Hazard Audit & Fixes' },
    { id: 'c407-p5', label: '5. Diagrams & Cycle Count' },
    { id: 'c407-p6', label: '6. Load-Use & Scheduling' },
    { id: 'c407-p7', label: '7. Forwarding & Stall Logic' },
    { id: 'c407-review', label: 'Last 10-Min Review' },
    { id: 'c407-traps', label: 'Common Mistakes' },
  ],
  blocks: [
    {
      kind: 'callout',
      id: 'c407-goals',
      tone: 'principle',
      title: "What you'll be able to do",
      body: 'بعد مراجعة الدليل ده هتتعرف على أي سؤال في الفصل الرابع من أول سطر وتبدأ بالطريقة الصح.',
      items: [
        '**تصنف أي سؤال** بسرعة ضمن سبعة أنماط ثابتة وتطبق خطوات الحل المرتبة بتاعته.',
        '**تحسب أزمنة ودورات** Single-Cycle و Pipelined وترسم جدول Pipeline Diagram صح من أول مرة.',
        '**تكتب شروط** Forwarding Unit و Hazard Detection Unit وتتفادى أخطاء الامتحان المتكررة.',
      ],
    },
    {
      kind: 'mindmap',
      id: 'c407-map',
      title: 'Chapter 4 Exam Playbook Map',
      subtitle: 'All 7 Midterm 2 question patterns grouped into 4 pillars (§4.1, §4.3, §4.5, §4.7)',
      root: {
        id: 'c407-root',
        label: 'Ch 4 Exam Playbook',
        sublabel: '7 Midterm 2 Question Patterns',
        tone: 'blue',
        children: [
          {
            id: 'c407-m1',
            label: 'Single-Cycle Critique & Latency',
            sublabel: 'Patterns 1–2 · §4.1 & §4.3',
            tone: 'blue',
          },
          {
            id: 'c407-m2',
            label: 'Pipeline Timing & Speedup',
            sublabel: 'Pattern 3 · §4.5 Math',
            tone: 'amber',
          },
          {
            id: 'c407-m3',
            label: 'Hazards, Diagrams & Scheduling',
            sublabel: 'Patterns 4–6 · §4.5 & §4.7',
            tone: 'emerald',
          },
          {
            id: 'c407-m4',
            label: 'Forwarding & Stall Conditions',
            sublabel: 'Pattern 7 · §4.7 Equations',
            tone: 'rose',
          },
        ],
      },
    },

    /* ==================== PATTERN 1: DATAPATH BLOCK CRITIQUE ==================== */
    {
      kind: 'concept',
      id: 'c407-p1',
      badge: 'Pattern 1 · §4.1 & §4.3',
      title: 'Pattern 1: Datapath Block Critique (Why Is It Here?)',
      titleEn: 'Pattern 1: Datapath Block Critique (Why Is It Here?)',
      intuition:
        'فكر في معالج Single-Cycle زي ورشة فيها مكنة واحدة لكل مهمة في نفس اللحظة. **مفيش وحدة هاردوير تقدر تشتغل مرتين** في نفس الدورة الواحدة.',
      points: [
        '**فصل الذاكرة** بين Instruction Memory و Data Memory بيمنع التصادم لما تعليمة `lw` تقرأ تعليمة وبيانات سوا.',
        '**وحدات الجمع الثلاثة** لازمة عشان تعليمة `beq` بتحسب عنوان التتابع وعنوان الفرع والمقارنة في نفس الدورة.',
        'وحدة Shift-Left-2 بتضرب في أربعة بأسلاك بس لتوسيع مدى الفرع بينما **دمج اتنين PC Mux** في واحد بيوفر تأخير.',
      ],
    },
    {
      kind: 'callout',
      tone: 'rule',
      title: 'Exam Recipe: Datapath Block Critique',
      body: 'امشي على الخطوات دي لما السؤال يسأل عن سبب وجود بلوك أو ينفع نشيله ولا لأ زي Final 2017 Q1 و Final 2009 Q3.',
      items: [
        'حدد نوع التعليمات اللي بتستخدم البلوك في نفس الدورة ووضح **وظيفته على خطوط البيانات السوداء** بس.',
        'لو السؤال عن الحذف اسأل هل البلوك بيمنع استخدام وحدة مرتين ولا مجرد **تحسين تصميم** ينفع نستبدله.',
        'اكتب **الإجابة بوضوح** نعم أو لا مع بديل عملي واحد على الأقل زي تخزين Byte Offset أو دمج Mux.',
        'اختم بذكر **المقابل الهندسي** لكل بديل سواء في مدى القفز أو زمن التأخير أو عدد المداخل.',
      ],
    },
    {
      kind: 'table',
      title: 'Worked Mini-Reference: The 4 Classic Single-Cycle Critique Questions',
      headers: ['Datapath Block', 'Why It Exists', 'Removable / Mergeable?', 'Trade-Off & Exam Verdict'],
      ltrColumns: [0, 2],
      rows: [
        [
          'Shift-Left-2 (branch path)',
          'بيحول Word Offset إلى Byte Offset بالضرب في أربعة بأسلاك بس من غير تأخير بوابات',
          'Yes — optional (not required)',
          'شيله بيقلل مدى الفرع أربع مرات أو بيحتاج PC شغال بنظام Word-Addressed',
        ],
        [
          'Separate I-Mem & D-Mem',
          'بتسمح بقراءة التعليمة والبيانات سوا في نفس الدورة لتعليمات الذاكرة',
          'No (required in single-cycle)',
          'دمجهم مستحيل في دورة واحدة وبيعمل Structural Hazard في الـ Pipeline',
        ],
        [
          '3 Adders (PC+4, Branch, ALU)',
          'تعليمة `beq` بتحتاج التلات وحدات بالتوازي جوه نفس الدورة',
          'No (required in single-cycle)',
          'شيل جامع واحد بيمنع تنفيذ `beq` جوه دورة ساعة واحدة',
        ],
        [
          'Two 2:1 PC Muxes (upper-right)',
          'بتختار Next PC من تلات مصادر متعارضة هي التتابع والفرع والقفز',
          'Merge 2 into one 3:1 Mux',
          'مينفعش نشيل الاتنين سوا بس دمجهم في 3:1 Mux بيوفر تأخير Mux واحد',
        ],
      ],
    },
    {
      kind: 'check',
      question:
        'In the single-cycle black datapath, can we delete BOTH upper-right PC multiplexors, or can we eliminate one of them?',
      answer:
        'مينفعش نشيل الاتنين عشان عندنا تلات مصادر متعارضة لمدخل PC واحد. بس ينفع نستغنى عن واحد بدمج الاتنين 2:1 Mux في **3:1 Mux واحد** عشان نوفر تأخير Mux واحد.',
      hint: 'Count how many mutually exclusive Next-PC sources feed the PC register.',
    },

    /* ==================== PATTERN 2: CRITICAL PATH LATENCY ==================== */
    {
      kind: 'concept',
      id: 'c407-p2',
      badge: 'Pattern 2 · §4.3',
      title: 'Pattern 2: Per-Class Latency & Critical Path',
      titleEn: 'Pattern 2: Per-Class Latency & Critical Path',
      intuition:
        'قافلة عربيات ماشية بسرعة واحدة لازم تلتزم بسرعة أبطأ عربية فيها. في معالج Single-Cycle **أطول مسار لتعليمة `lw` بيحدد زمن الدورة** للكل.',
      points: [
        'البلوكات اللي ورا بعض في نفس المسار **بنجمع أزمنتها** بالترتيب من خروج PC لحد وصول البيانات.',
        'المسارات المتوازية اللي بتتقابل عند Mux أو Adder **بناخد الأكبر فيهم** ومبنجمعهمش أبدا.',
        'زمن الدورة الكلي بيساوي أطول فئة تعليمات وهي عادة `lw` عشان بتعدي على كل الوحدات الخمس.',
      ],
    },
    {
      kind: 'callout',
      tone: 'rule',
      title: 'Exam Recipe: Critical Path Latency',
      body: 'طبق الخطوات دي في أي مسألة حساب أزمنة بلوكات زي P&H Ex 4.7.',
      items: [
        'امشي مع مسار التعليمة على الرسمة السوداء من Instruction Memory وحدد كل بلوك شغال لحد النهاية.',
        'حدد أي مسارين شغالين **بالتوازي** زي قراءة السجلات مع Sign-Extend أو حساب Target مع مقارنة ALU.',
        'احسب كل مسار موازي لوحده وخد القيمة **الأكبر** وبعدها اجمع زمن أي Mux مشترك بعده.',
        'قارن أزمنة الفئات الأربعة واعتمد **أكبر رقم** كزمن دورة Single-Cycle الثابت.',
      ],
    },
    {
      kind: 'example',
      id: 'c407-ex-ex47',
      source: 'P&H Ex 4.7',
      title: 'Worked Mini-Example: Critical Path of beq vs. lw',
      prompt:
        'Assume single-cycle black-datapath latencies: I-Mem = 200 ps, Add = 70 ps, Mux = 20 ps, ALU = 90 ps, Regs = 90 ps, D-Mem = 250 ps, Sign-Extend = 15 ps, Shift-Left-2 = 10 ps. Find the latency of beq and the single-cycle clock period (set by lw).',
      steps: [
        {
          title: 'Compare Both Parallel Legs of beq',
          detail:
            'في تعليمة `beq` مسار حساب عنوان الفرع شغال بالتوازي مع مسار مقارنة السجلات قبل ما يتقابلوا عند Next-PC Mux.',
          latex:
            'T_{\\text{target}} = 200 + 15 + 10 + 70 = 295\\text{ ps}, \\qquad T_{\\text{compare}} = 200 + 90 + 20 + 90 = 400\\text{ ps}',
        },
        {
          title: 'Finish beq and Compute All 4 Instruction Classes',
          detail:
            'بناخد المسار الأطول في `beq` ونزود Next-PC Mux بينما في `lw` و `sw` بيشتغل Sign-Extend مع ALU 2nd Input Mux بالتوازي مع قراءة السجلات.',
          latex:
            'T_{beq} = \\max(295, 400) + 20 = 420\\text{ ps}, \\qquad T_{lw} = 200 + \\max(90, 15 + 20) + 90 + 250 + 20 = 650\\text{ ps}',
          table: {
            headers: ['Instruction Class', 'Serial Critical Path (Black Mux Roles)', 'Total Latency'],
            rows: [
              ['R-type', 'I-Mem (200) + Regs (90) + ALU 2nd Input Mux (20) + ALU (90) + Write Data Mux (20)', '420 ps'],
              ['beq', 'max(Target 295, Compare 400) + Next-PC Mux (20)', '420 ps'],
              ['sw', 'I-Mem (200) + max(Regs 90, Sign-Ext+Mux 35) + ALU (90) + D-Mem (250)', '630 ps'],
              ['lw (Critical Path)', 'I-Mem (200) + max(Regs 90, Sign-Ext+Mux 35) + ALU (90) + D-Mem (250) + Write Data Mux (20)', '650 ps'],
            ],
          },
        },
      ],
      final:
        'زمن تعليمة `beq` بيساوي `420 ps` بس. وزمن دورة معالج Single-Cycle بيساوي `650 ps` بحكم تعليمة `lw` كأطول مسار.',
      verify: 'اتأكد إن تعليمة `sw` بتساوي `630 ps` بس. هي أقصر بـ `20 ps` عشان مش بتعدي على Write Data Mux.',
      trap: 'في `lw` سجل `rs` بيدخل مباشرة على ALU من غير Mux بينما Sign-Extend بيعدي على ALU 2nd Input Mux بالتوازي في `35 ps` بس.',
    },

    /* ==================== PATTERN 3: SINGLE-CYCLE VS PIPELINED TIMING ==================== */
    {
      kind: 'concept',
      id: 'c407-p3',
      badge: 'Pattern 3 · §4.5',
      title: 'Pattern 3: Single-Cycle vs. Pipelined Timing & Speedup',
      titleEn: 'Pattern 3: Single-Cycle vs. Pipelined Timing & Speedup',
      intuition:
        'خط الغسيل السريع بيطلع غسلة كل نص ساعة لكن الغسلة الواحدة مبتبقاش أسرع. **التداخل بيضاعف Throughput ومش بيقلل Latency** لتعليمة واحدة.',
      points: [
        'زمن دورة الـ Pipeline بيساوي **أبطأ مرحلة واحدة** وعشان كده مبنجمعش أزمنة المراحل الخمس.',
        'عدد الدورات المثالي لعدد `n` من التعليمات في `k` مراحل بيساوي مجموعهم ناقص واحد.',
        'في القيم القياسية بيكون التسريع المستقر **`4.0×` مش `5×`** بسبب عدم توازن مرحلتي ID و WB.',
        'زمن تعليمة `lw` الواحدة **بيزيد بعد التداخل** من `800 ps` لـ `1000 ps` عشان كل مرحلة بتستنى الدورة الكاملة.',
      ],
    },
    {
      kind: 'callout',
      tone: 'rule',
      title: 'Exam Recipe: Pipeline Timing & Speedup',
      body: 'امشي بالترتيب ده في مسائل المقارنة والسرعة زي P&H Ex 4.8 و Final 2011 Q4.',
      items: [
        'احسب زمن دورة Single-Cycle كمجموع المراحل واحسب زمن دورة Pipeline كأكبر مرحلة.',
        'احسب زمن Single-Cycle بالضرب في `n` وزمن Pipeline بضرب `(k + n - 1)` في زمن المرحلة.',
        'اقسم **الزمن الكلي** لـ Single-Cycle على الزمن الكلي للـ Pipeline ومتقسمش عدد الدورات بس.',
        'لما تقسم أبطأ مرحلة لنصين دوّر تاني على **أكبر مرحلة موجودة دلوقتي** بين الكل.',
      ],
    },
    {
      kind: 'table',
      title: 'Worked Mini-Examples: Standard Fig. 4.26 Timings & Unbalanced Stages',
      headers: ['Metric / Case', 'Single-Cycle Calculation', 'Pipelined Calculation', 'Speedup / Key Verdict'],
      ltrColumns: [1, 2, 3],
      rows: [
        [
          'Clock Period (200, 100, 200, 200, 100 ps)',
          '200 + 100 + 200 + 200 + 100 = 800 ps',
          'max = 200 ps',
          '4.0× steady ceiling (NOT 5×)',
        ],
        [
          'Single lw Latency (n = 1)',
          '1 × 800 ps = 800 ps',
          '5 × 200 ps = 1000 ps',
          '0.80× (single latency increases)',
        ],
        [
          'Three lw Instructions (n = 3)',
          '3 × 800 ps = 2400 ps',
          '(5 + 3 - 1) × 200 = 1400 ps',
          '2400 / 1400 = 1.71× (fill overhead)',
        ],
        [
          'Unbalanced (250, 350, 150, 300, 200 ps)',
          'Sum = 1250 ps',
          'max(ID) = 350 ps (lw = 1750 ps)',
          '1250 / 350 = 3.57×',
        ],
        [
          'Split Slowest ID (350 → 175 + 175 ps)',
          'Sum = 1250 ps',
          'New max = MEM (300 ps)',
          '1250 / 300 = 4.17× (MEM limits)',
        ],
      ],
      note: 'في أي مسألة مقارنة بين Single-Cycle و Pipelined حول الدورات لـ `ps` الأول عشان زمن الدورة مختلف.',
    },
    {
      kind: 'check',
      question:
        'With stage latencies IF = 200 ps, ID = 100 ps, EX = 200 ps, MEM = 200 ps, WB = 100 ps, why is the steady-state speedup 4.0× instead of 5.0×?',
      answer:
        'المراحل مش متوازنة فالدورة الواحدة بتاخد `200 ps` بحكم أبطأ مرحلة. وبما إن مجموع المراحل `800 ps` يبقى التسريع المستقر `4.0×` مش خمس مرات.',
      hint: 'Divide T_single (sum of stages) by T_stage (slowest stage).',
    },

    /* ==================== PATTERN 4: HAZARD IDENTIFICATION & FIXES ==================== */
    {
      kind: 'concept',
      id: 'c407-p4',
      badge: 'Pattern 4 · §4.5 & §4.7',
      title: 'Pattern 4: Hazard Identification & HW vs. SW Fixes',
      titleEn: 'Pattern 4: Hazard Identification & HW vs. SW Fixes',
      intuition:
        'خط التجميع بيقف لتلات أسباب بس: **زحمة على نفس المكنة** أو استنى نتيجة من اللي قبلك أو حيرة في اتجاه المسار الجاي.',
      points: [
        'بيحصل **Structural Hazard** لما تعليمتين يتنافسوا على نفس الوحدة زي ذاكرة موحدة في IF و MEM سوا.',
        'بيحصل **Data Hazard** في ترتيب MIPS المتسلسل من نوع RAW بس أما WAR و WAW فمبتوقفش التنفيذ.',
        'بيحصل **Control Hazard** عند `beq` عشان التعليمة اللي بعدها بتتجاب قبل معرفة قرار الفرع.',
        'في حدود المنهج بتتحل Control Hazards بطرق Stall أو Predict-Not-Taken أو Delayed Branch بس.',
      ],
    },
    {
      kind: 'callout',
      tone: 'rule',
      title: 'Exam Recipe: Hazard Audit & HW/SW Fixes',
      body: 'نفذ الخطوات دي في أسئلة جرد المخاطر واقتراح الحلول زي Final 2016 Q1 و Final 2011 Q7.',
      items: [
        'لو السؤال طلب كود فيه التلات أنواع اكتب صراحة فرض **Unified Memory** عشان تثبت Structural Hazard.',
        'اجرد كل أزواج RAW في الكود بالترتيب وفرق بين **Load-Use** وباقي أزواج ALU العادية.',
        'لو مفيش Structural Hazard في المعالج القياسي اشرح السبب وهو فصل الذاكرة مع Split-Cycle Register File.',
        'قدّم لكل نوع مختار **حل Hardware وحل Software** واضحين في جدول منظم في ورقة الإجابة.',
      ],
    },
    {
      kind: 'table',
      title: 'Worked Mini-Example: 5-Instruction Audit & HW vs. SW Fix Matrix (Unified Memory)',
      headers: ['Hazard Type', 'Example Pair (Unified Memory)', 'Hardware Solution (§4.5 / §4.7)', 'Software Solution (§4.5 / §4.7)'],
      ltrColumns: [0, 1],
      rows: [
        [
          'Structural Hazard',
          'I1: lw $t0, 0($s0) (MEM) vs I4: beq (IF) at CC4',
          'فصل Instruction Memory عن Data Memory مع Split-Cycle Register File',
          'تقليل تعليمات الذاكرة بإبقاء المتغيرات في السجلات أو وضع `nop`',
        ],
        [
          'Data Hazard (EX-EX RAW)',
          'I2: add $t1, $t0, $s1 → I3: sub $t2, $t1, $s2',
          'تفعيل Forwarding من `EX/MEM` لـ EX من غير أي توقف',
          'نحط تعليمات مستقلة بين التعليمتين أو نحط تعليمات `nop`',
        ],
        [
          'Data Hazard (Load-Use RAW)',
          'I1: lw $t0, 0($s0) → I2: add $t1, $t0, $s1',
          'توقف دورة واحدة من Hazard Detection Unit وبعدها Forwarding من `MEM/WB`',
          'تطبيق Code Scheduling بنقل تعليمة مستقلة بعد `lw` على طول',
        ],
        [
          'Control Hazard (§4.5)',
          'I4: beq $t2, $zero, Done → I5: addi $s3, $s3, 1',
          'توقف لحد حسم الفرع أو Predict-Not-Taken أو Dynamic Prediction بالجدول',
          'استخدام Delayed Branch بوضع تعليمة مستقلة آمنة في Branch Delay Slot',
        ],
      ],
      note: 'في المعالج القياسي لـ MIPS مفيش Structural Hazards خالص عشان Instruction Memory مفصولة عن Data Memory والـ Register File بيشتغل في نصفي الدورة.',
    },
    {
      kind: 'check',
      question:
        'In `sw $9, 0($7)` followed immediately by `addiu $9, $5, 9`, does `$9` create a RAW data hazard stall in an in-order 5-stage pipeline?',
      answer:
        'لأ عشان `sw` بتقرأ `$9` الأول وبعدها `addiu` بتكتب فيه فدي علاقة **WAR** مش RAW. مش بتعمل أي Stall في التنفيذ المتسلسل لكنها بتمنع نقل `addiu` قبل `sw` في الترتيب البرمجي.',
      hint: 'Check which instruction reads $9 and which instruction writes $9.',
    },

    /* ==================== PATTERN 5: PIPELINE DIAGRAMS & CYCLE COUNTING ==================== */
    {
      kind: 'concept',
      id: 'c407-p5',
      badge: 'Pattern 5 · §4.5 & §4.7',
      title: 'Pattern 5: Pipeline Diagrams & Cycle Counting',
      titleEn: 'Pattern 5: Pipeline Diagrams & Cycle Counting',
      intuition:
        'كل مسافة بين التعليمتين بتحدد عدد الدورات الناقصة قبل وصول النتيجة. **قاعدة المسافة 1 و 2 و 3** بتريحك من التخمين في أي جدول.',
      points: [
        'من غير Forwarding مع Split-Cycle Register File بتدي مسافة 1 توقفين ومسافة 2 توقف واحد ومسافة 3 صفر.',
        'مع Full Forwarding بتبقى مسافة 1 للأوامر الحسابية صفر عبر `EX/MEM` ومسافة 2 صفر عبر `MEM/WB` الموصول.',
        'الاستثناء الوحيد مع Forwarding هو تعليمة `lw` على مسافة 1 عشان بتحتاج **توقف واحد** إجباري.',
        'اكتب فروضك بوضوح قبل الجدول خاصة Split-Cycle Register File ومكان حسم `beq` عشان تضمن الدرجة كاملة.',
      ],
    },
    {
      kind: 'callout',
      tone: 'rule',
      title: 'Exam Recipe: Pipeline Diagram & Cycle Count',
      body: 'امشي على الخطوات دي في مسائل رسم الجدول وحساب الدورات زي Final 2009 Q4 و Final 2011 Q6 و P&H Ex 4.12.',
      items: [
        'اكتب في أول سطر فروض المسألة: Split-Cycle Register File وحالة Forwarding ومكان حسم الفرع.',
        'علم على كل سجل بيتكتب وكل سجل بيتقرأ وحدد المسافة بين كل منتج ومستهلك.',
        'ارسم الجدول صف صف بحيث ولا تعليمة تسبق اللي قبلها في نفس المرحلة.',
        'اتأكد من الناتج بالمعادلة السريعة: عدد التعليمات زائد أربعة زائد مجموع دورات التوقف.',
      ],
    },
    {
      kind: 'pipeline',
      id: 'c407-pipe-dist',
      title: 'Distance 1 / 2 / 3 Forwarding & Split-Cycle RF Rule (With Forwarding)',
      spec: {
        cycles: 8,
        highlightCycles: [5],
        rows: [
          { instr: 'sub $2, $1, $3', cells: ['IF', 'ID', 'EX', 'MEM', 'WB', '', '', ''], note: 'Produces $2' },
          { instr: 'and $12, $2, $5', cells: ['', 'IF', 'ID', 'EX', 'MEM', 'WB', '', ''], note: 'Dist 1: EX/MEM' },
          { instr: 'or  $13, $6, $2', cells: ['', '', 'IF', 'ID', 'EX', 'MEM', 'WB', ''], note: 'Dist 2: MEM/WB' },
          { instr: 'add $14, $2, $2', cells: ['', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB'], note: 'Dist 3: Split RF' },
        ],
        forwards: [
          { fromRow: 0, fromCycle: 3, toRow: 1, toCycle: 4, label: 'EX/MEM' },
          { fromRow: 0, fromCycle: 4, toRow: 2, toCycle: 5, label: 'MEM/WB' },
        ],
      },
      caption:
        'المسافة 1 بتاخد من `EX/MEM` والمسافة 2 بتاخد من `MEM/WB` من غير أي توقف. وفي الدورة الخامسة بيكتب WB في النص الأول وبيقرأ ID في النص التاني.',
    },
    {
      kind: 'example',
      id: 'c407-ex-2009q4',
      source: 'Final 2009 Q4',
      title: 'Worked Mini-Example: Cycle Count Without vs. With Hardware Solutions',
      prompt:
        'Trace the 5-instruction sequence below assuming the branch is Not Taken and a Split-Cycle Register File. Compare (a) no hazard solutions (MEM-resolved beq) vs. (b) hardware Forwarding + Hazard Detection Unit + Predict-Not-Taken, and compute the speedup.',
      code: `lw    $3, 10($4)
beq   $3, $5, loop
sw    $9, 0($7)
addiu $9, $5, 9
loop: slt $1, $3, $5`,
      language: 'mips',
      steps: [
        {
          title: 'Without Hazard Solutions (14 Cycles: 2 Data + 3 Control Stalls)',
          detail:
            'تعليمة `beq` بتستنى دورتين لحد ما `lw` تكتب `$3` في WB. بعدها `sw` بتستنى تلات دورات لحد حسم الفرع في MEM أما `addiu` فعلاقتها WAR من غير توقف.',
          pipeline: {
            cycles: 14,
            highlightCycles: [3, 4, 5, 6, 7],
            rows: [
              { instr: 'lw $3, 10($4)', cells: ['IF', 'ID', 'EX', 'MEM', 'WB', '', '', '', '', '', '', '', '', ''], note: 'WB $3 in CC5' },
              { instr: 'beq $3, $5, loop', cells: ['', 'IF', 'stall', 'stall', 'ID', 'EX', 'MEM', 'WB', '', '', '', '', '', ''], note: '+2 data stalls' },
              { instr: 'sw $9, 0($7)', cells: ['', '', '', '', 'stall', 'stall', 'stall', 'IF', 'ID', 'EX', 'MEM', 'WB', '', ''], note: '+3 ctrl stalls' },
              { instr: 'addiu $9, $5, 9', cells: ['', '', '', '', '', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB', ''], note: 'WAR (0 stalls)' },
              { instr: 'slt $1, $3, $5', cells: ['', '', '', '', '', '', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB'], note: 'Done CC14' },
            ],
          },
          latex: '\\text{Cycles}_{\\text{no-opt}} = (5 + 5 - 1) + 2_{\\text{data}} + 3_{\\text{ctrl}} = 14\\text{ cycles}',
        },
        {
          title: 'With Hardware Forwarding + Predict-Not-Taken (10 Cycles → 1.40× Speedup)',
          detail:
            'توقف Load-Use بيقل لدورة واحدة مع تمرير `$3` من `MEM/WB` لـ EX وكمان Predict-Not-Taken بيشيل توقفات الفرع بالكامل.',
          pipeline: {
            cycles: 10,
            highlightCycles: [4],
            rows: [
              { instr: 'lw $3, 10($4)', cells: ['IF', 'ID', 'EX', 'MEM', 'WB', '', '', '', '', ''], note: 'MEM CC4' },
              { instr: 'beq $3, $5, loop', cells: ['', 'IF', 'ID', 'stall', 'EX', 'MEM', 'WB', '', '', ''], note: '1 load-use stall' },
              { instr: 'sw $9, 0($7)', cells: ['', '', 'IF', 'stall', 'ID', 'EX', 'MEM', 'WB', '', ''], note: 'Predict-NT (0 ctrl)' },
              { instr: 'addiu $9, $5, 9', cells: ['', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB', ''], note: 'WAR (0 stalls)' },
              { instr: 'slt $1, $3, $5', cells: ['', '', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB'], note: 'Done CC10' },
            ],
            forwards: [
              { fromRow: 0, fromCycle: 4, toRow: 1, toCycle: 5, label: '$3 (01)' },
            ],
          },
          latex: '\\text{Cycles}_{\\text{HW}} = 9 + 1_{\\text{load-use}} = 10\\text{ cycles}, \\qquad S_{\\text{HW}} = \\frac{14}{10} = 1.40\\times',
        },
      ],
      final:
        'من غير حلول الكود بياخد `14 cycles` ومع حلول الهاردوير بينزل لـ `10 cycles` بتسريع `1.40×` في مسار Not Taken.',
      verify: 'اتأكد إن المسار المثالي لخمس تعليمات هو تسع دورات فمع توقف واحد للـ Load-Use الناتج بيبقى عشر دورات بالظبط.',
      trap: 'متحطش توقف بين `sw` و `addiu` على `$9` عشان العلاقة بينهم WAR مش RAW.',
    },

    /* ==================== PATTERN 6: LOAD-USE & CODE SCHEDULING ==================== */
    {
      kind: 'concept',
      id: 'c407-p6',
      badge: 'Pattern 6 · §4.5 & §4.7',
      title: 'Pattern 6: Load-Use Stall & Software Code Scheduling',
      titleEn: 'Pattern 6: Load-Use Stall & Software Code Scheduling',
      intuition:
        'حتى أسرع توصيلة متقدرش تبعت نتيجة قبل ما تتحسب. **لو حطيت تعليمة مستقلة بعد `lw` على طول** بتستفيد بدورة الانتظار بدل ما تضيع.',
      points: [
        'البيانات من `lw` بتجهز في آخر MEM فبتوصل متأخرة دورة عن بداية EX للتعليمة اللي بعدها مباشرة.',
        '**إعادة الترتيب البرمجي** بتنقل تعليمة مستقلة جوه فتحة Load-Use فالمسافة تتحول من واحد لاتنين.',
        'قبل ما تحرك أي تعليمة اتأكد من **شروط الأمان** وهي مفيش RAW ولا WAR ولا تبعية فرع ولا تداخل عناوين.',
      ],
    },
    {
      kind: 'callout',
      tone: 'rule',
      title: 'Exam Recipe: Load-Use & Code Scheduling',
      body: 'نفذ الخطوات دي في مسائل إعادة ترتيب الكود زي P&H §4.7 (13 → 11) و Final 2011 Q7 و Final 2009 Q4(c).',
      items: [
        'حدد كل زوج `lw` وراه مستهلك مباشر على مسافة واحد واحسب الدورات الأصلية.',
        'دوّر في الكود على تعليمة مش بتعتمد على نتيجة `lw` ومش بتكتب في سجل بيقراه اللي بينهم.',
        'لما تنقل `lw` فوق `sw` اتأكد إن العنوانين مختلفين وإن النقل مش بيعدي أي تعليمة `beq` عشان المعنى ميتغيرش.',
        'اعدّ الدورات تاني بعد الترتيب واحسب التسريع ولو مفيش تعليمة آمنة اكتب التسريع صفر مع السبب.',
      ],
    },
    {
      kind: 'pipeline',
      id: 'c407-pipe-sched',
      title: 'Worked Mini-Example: Scheduled Code for a = b + e; c = b + f (13 → 11 Cycles)',
      spec: {
        cycles: 11,
        highlightCycles: [3],
        rows: [
          { instr: 'lw  $t1, 0($t0)', cells: ['IF', 'ID', 'EX', 'MEM', 'WB', '', '', '', '', '', ''], note: 'load b' },
          { instr: 'lw  $t2, 4($t0)', cells: ['', 'IF', 'ID', 'EX', 'MEM', 'WB', '', '', '', '', ''], note: 'load e' },
          { instr: 'lw  $t4, 8($t0)', cells: ['', '', 'IF', 'ID', 'EX', 'MEM', 'WB', '', '', '', ''], note: 'HOISTED load f' },
          { instr: 'add $t3, $t1, $t2', cells: ['', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB', '', '', ''], note: '0 stalls' },
          { instr: 'sw  $t3, 12($t0)', cells: ['', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB', '', ''], note: 'store a' },
          { instr: 'add $t5, $t1, $t4', cells: ['', '', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB', ''], note: '0 stalls' },
          { instr: 'sw  $t5, 16($t0)', cells: ['', '', '', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB'], note: 'Done CC11' },
        ],
        forwards: [
          { fromRow: 1, fromCycle: 5, toRow: 3, toCycle: 6, label: '$t2 (01)' },
          { fromRow: 3, fromCycle: 6, toRow: 4, toCycle: 7, label: '$t3 (10)' },
          { fromRow: 5, fromCycle: 8, toRow: 6, toCycle: 9, label: '$t5 (10)' },
        ],
      },
      caption:
        'نقل تعليمة `lw $t4, 8($t0)` للسطر التالت فصل كل Load عن مستهلكه وشال دورتين التوقف. فنزل الزمن من `13 cycles` لـ `11 cycles` بتسريع `1.18×` في المجموع.',
    },
    {
      kind: 'table',
      title: 'Before vs. After Scheduling for a = b + e; c = b + f',
      headers: ['Version', 'Instruction Order', 'Load-Use Stalls & Total Cycles'],
      ltrColumns: [1, 2],
      rows: [
        [
          'Original (Unscheduled)',
          'lw $t1 · lw $t2 · add $t3 · sw $t3 · lw $t4 · add $t5 · sw $t5',
          '2 stalls ($t2, $t4) → 7 + 4 + 2 = 13 cycles',
        ],
        [
          'Scheduled (Hoist lw $t4)',
          'lw $t1 · lw $t2 · lw $t4 · add $t3 · sw $t3 · add $t5 · sw $t5',
          '0 stalls → 7 + 4 + 0 = 11 cycles (1.18× speedup)',
        ],
      ],
      note: 'النقل فوق `sw $t3, 12($t0)` آمن عشان العنوان `8($t0)` مختلف عن `12($t0)` فمفيش Memory Aliasing.',
    },
    {
      kind: 'check',
      question:
        'Why does pure software scheduling achieve 0% speedup (1.00×) on `lw $3, 10($4); beq $3, $5, loop; sw $9, 0($7); addiu $9, $5, 9; loop: slt $1, $3, $5`?',
      answer:
        'مفيش ولا تعليمة آمنة تملى فتحة `lw` قبل `beq` هنا. تعليمتين `sw` و `addiu` معتمدين على الفرع وبينهم WAR على `$9` والتعليمة الأخيرة بتقرأ السجل المحمّل فبتقف نفس التوقف.',
      hint: 'Test each instruction after beq against control dependence and RAW on $3.',
    },

    /* ==================== PATTERN 7: FORWARDING & HAZARD UNIT LOGIC ==================== */
    {
      kind: 'concept',
      id: 'c407-p7',
      badge: 'Pattern 7 · §4.7',
      title: 'Pattern 7: Forwarding Unit & Hazard Detection Unit Conditions',
      titleEn: 'Pattern 7: Forwarding Unit & Hazard Detection Unit Conditions',
      intuition:
        'وحدة Forwarding Unit شغالة كحكم بيختار **أحدث نسخة صح** من السجل قبل دخول الـ ALU. أما Hazard Detection Unit فبتقف في ID عشان توقف القطار دورة قبل فوات الأوان.',
      points: [
        'كل شرط في Forwarding Unit بيتأكد من `RegWrite` وإن **`RegisterRd != 0`** عشان نحمي السجل `$zero` الثابت.',
        'في Double Data Hazard بيكسب **`EX/MEM` بقيمة 10** دايما على `MEM/WB` بقيمة 01 عشان شايل القيمة الأحدث.',
        'في طبعة الكتاب الأولى صفحة 311 غلطة مطبعية بتكتب `!=` جوه النفي **والصح نكتب `==`** عشان نمنع تعارض EX.',
        'شرط Hazard Detection Unit بيفحص `ID/EX.MemRead` مع **`ID/EX.RegisterRt`** مش Rd عشان تعليمة `lw` من نوع I-format.',
      ],
    },
    {
      kind: 'callout',
      tone: 'rule',
      title: 'Exam Recipe: Tracing Forwarding & Hazard Unit Logic',
      body: 'طبق القواعد الأربعة دي لما السؤال يطلب كتابة أو تتبع معادلات §4.7 (pp. 308–314) في الامتحان.',
      items: [
        'اكتب شرط EX Hazard بقيمة 10 مع `EX/MEM.RegWrite` و `EX/MEM.RegisterRd != 0` ومقارنته مع `ID/EX.RegisterRs` أو Rt.',
        'في شرط MEM Hazard بقيمة 01 زود نفي EX Hazard واتأكد من علامة `==` الصح بدل غلطة صفحة 311.',
        'لاكتشاف Load-Use في مرحلة ID اكتب `ID/EX.MemRead` وقارن `ID/EX.RegisterRt` مع سجلي `IF/ID` المصدرين.',
        'لما يتحقق Load-Use اكتب التلات إجراءات: تصفير تحكم `ID/EX` وتجميد `IF/ID` وتجميد PC لدورة واحدة.',
      ],
    },
    {
      kind: 'example',
      id: 'c407-ex-units',
      source: 'P&H §4.7 (pp. 311–314)',
      title: 'Worked Mini-Example: Double Data Hazard & Load-Use Stall Trace',
      prompt:
        'Part A: For `add $1, $1, $2; add $1, $1, $3; add $1, $1, $4`, find ForwardA and ForwardB when I3 enters EX (CC5) and verify the p. 311 erratum fix. Part B: For `lw $2, 20($1); and $4, $2, $5`, trace the Hazard Detection Unit in CC3.',
      code: `# Part A (Double Data Hazard):
add $1, $1, $2
add $1, $1, $3
add $1, $1, $4

# Part B (Load-Use Stall):
lw  $2, 20($1)
and $4, $2, $5`,
      language: 'mips',
      steps: [
        {
          title: 'Part A — Double Data Hazard in CC5: EX (10) Beats MEM (01)',
          detail:
            'في الدورة الخامسة التعليمتين الأولى والتانية بيكتبوا في `$1` بس `EX/MEM` شايل الأحدث فبيشتغل **`ForwardA = 10`** لوحده. والنفي الصح بعلامة `==` بيقفل مسار `MEM/WB` القديم.',
          pipeline: {
            cycles: 7,
            highlightCycles: [5],
            rows: [
              { instr: 'add $1, $1, $2', cells: ['IF', 'ID', 'EX', 'MEM', 'WB', '', ''], note: 'Old $1 in MEM/WB' },
              { instr: 'add $1, $1, $3', cells: ['', 'IF', 'ID', 'EX', 'MEM', 'WB', ''], note: 'New $1 in EX/MEM' },
              { instr: 'add $1, $1, $4', cells: ['', '', 'IF', 'ID', 'EX', 'MEM', 'WB'], note: 'Takes EX/MEM (10)' },
            ],
            forwards: [
              { fromRow: 0, fromCycle: 3, toRow: 1, toCycle: 4, label: '$1 (10)' },
              { fromRow: 1, fromCycle: 4, toRow: 2, toCycle: 5, label: '$1 (10)' },
            ],
          },
          latex:
            '\\text{MEM guard (corrected): } \\neg\\big(\\text{EX/MEM.RegWrite} \\land (\\text{EX/MEM.Rd} \\neq 0) \\land (\\text{EX/MEM.Rd} == \\text{ID/EX.Rs})\\big)',
        },
        {
          title: 'Part B — Hazard Detection Unit in CC3 & The 3 Stall Actions',
          detail:
            'في الدورة التالتة بتكون `lw` في EX والتعليمة اللي بعدها في ID. بيتحقق الشرط عشان `ID/EX.MemRead` بيساوي واحد وسجل `ID/EX.RegisterRt` بيطابق `IF/ID.RegisterRs` هنا.',
          latex:
            '\\text{ID/EX.MemRead} \\land \\big((\\text{ID/EX.Rt} == \\text{IF/ID.Rs}) \\lor (\\text{ID/EX.Rt} == \\text{IF/ID.Rt})\\big) \\implies \\text{PCWrite}=0,\\; \\text{IF/IDWrite}=0,\\; \\text{ID/EX ctrl}=0',
          table: {
            headers: ['Unit & Cycle', 'Condition Evaluated', 'Hardware Output'],
            rows: [
              [
                'Forwarding Unit (Part A, CC5)',
                'EX/MEM.Rd = $1 == ID/EX.Rs ($1); MEM/WB blocked by corrected == guard',
                'ForwardA = 10, ForwardB = 00',
              ],
              [
                'Hazard Detection Unit (Part B, CC3)',
                'ID/EX.MemRead = 1 AND ID/EX.RegisterRt ($2) == IF/ID.RegisterRs ($2)',
                'Zero ID/EX (RegWrite=0, MemWrite=0), IF/IDWrite=0, PCWrite=0',
              ],
            ],
          },
        },
      ],
      final:
        'في الجزء الأول بتكون `ForwardA = 10` و `ForwardB = 00` بفوز `EX/MEM` على القديم. وفي الجزء التاني الوحدة بتصفر تحكم `ID/EX` وتجمد `IF/ID` و PC لدورة وبعدها بيتمرر `$2` في الدورة الخامسة.',
      verify: 'جرّب تعوض بـ `!=` المطبوعة غلط في ص 311 هتلاقي النفي بيبقى True وقت التطابق فيشغل `01` مع `10` في نفس اللحظة.',
      trap: 'متكتبش `ID/EX.RegisterRd` في معادلة Load-Use عشان وجهة تعليمة `lw` موجودة في حقل `RegisterRt` دايما.',
    },

    /* ==================== LAST 10-MINUTE REVIEW & COMMON MISTAKES ==================== */
    {
      kind: 'table',
      id: 'c407-review',
      title: 'Last 10-Minute Review: Every Midterm 2 Formula, Rule & Watch-Out',
      headers: ['Formula / Pattern', 'Core Rule', 'Watch Out'],
      ltrColumns: [0],
      rows: [
        [
          'Single-Cycle Tc',
          'أطول مسار تعليمة بيحدد الساعة وهو عادة `lw`',
          'خد الأكبر بين المسارات المتوازية ومتجمعهمش أبدا',
        ],
        [
          'Shift-Left-2 & PC Muxes',
          'أسلاك بس بتضرب في أربعة وتوسع الفرع أربع مرات',
          'دمج اتنين 2:1 PC Mux بيدي 3:1 Mux واحد مش شيلهم سوا',
        ],
        [
          'Time_pipe = (k + n - 1) × T_stage',
          'زمن المرحلة بيساوي أبطأ مرحلة واحدة بين الخمسة',
          'في القيم القياسية التسريع `4.0×` مش `5×` وزمن `lw` بيزيد',
        ],
        [
          'Split Slowest Stage',
          'قسّم أبطأ مرحلة وبعدها دوّر على أبطأ مرحلة جديدة',
          'بعد تقسيم `350 ps` بتبقى `300 ps` هي الحاكمة مش `175 ps` خالص',
        ],
        [
          '3 Hazard Classes (§4.5)',
          'Structural بالذاكرة الموحدة و Data بـ RAW و Control بـ `beq`',
          'علاقات WAR و WAW مبتعملش توقف في التنفيذ المتسلسل',
        ],
        [
          'Distance 1 / 2 / 3 Rule',
          'من غير Forwarding التوقفات 2 و 1 و 0 مع Split-Cycle RF',
          'مع Forwarding التوقف صفر إلا Load-Use على مسافة واحد',
        ],
        [
          'Code Scheduling',
          'انقل تعليمة مستقلة بعد `lw` عشان تشيل دورة التوقف',
          'اتأكد إن مفيش تبعية فرع ولا WAR ولا تداخل عناوين في الذاكرة',
        ],
        [
          'Forwarding & Hazard Units',
          'اتأكد من `RegWrite` و `Rd != 0` و EX قبل MEM و `ID/EX.RegisterRt`',
          'صلّح غلطة الكتاب ص 311 بكتابة `==` جوه `not` بدل `!=` المطبوعة',
        ],
      ],
    },
    {
      kind: 'callout',
      id: 'c407-traps',
      tone: 'trap',
      title: 'Common Mistakes',
      body: 'أربع غلطات متكررة بتضيع درجات سهلة في Midterm 2 راجعها بسرعة قبل ما تسلم الورقة.',
      items: [
        '**مقارنة عدد الدورات من غير ضربها في زمن الدورة** فتفتكر إن Single-Cycle أسرع لمجرد إن دوراته أقل.',
        '**نسيان إن Forwarding ميرجعش بالزمن لورا** فتكتب صفر بدل توقف واحد في حالة Load-Use المباشرة.',
        '**نسخ علامة `!=` من كتاب ص 311** في معادلة MEM Hazard بدل ما تكتب `==` الصح جوه النفي.',
        '**كتابة `ID/EX.RegisterRd` بدل `ID/EX.RegisterRt`** في معادلة Hazard Detection Unit أو عد WAR كـ Stall.',
      ],
    },
  ],
  keyTakeaways: [
    'في معالج Single-Cycle مفيش وحدة بتشتغل مرتين في نفس الدورة وتحدد تعليمة `lw` زمن الساعة الكلي.',
    'حساب Critical Path بيجمع البلوكات اللي ورا بعض وبياخد الأكبر بس بين أي مسارين متوازيين.',
    'التداخل بيرفع Throughput لكنه مش بيقلل زمن التعليمة الواحدة والتسريع المستقر بيساوي قسمة `T_single` على `T_stage` دايما.',
    'بتختفي Structural Hazards بفصل Instruction Memory عن Data Memory وبنظام Split-Cycle Register File وعلاقات WAR و WAW مبتوقفش التنفيذ.',
    'بقاعدة المسافات مع Split-Cycle Register File بتدي مسافة واحد توقفين من غير Forwarding وتوقف واحد بس في Load-Use مع Forwarding.',
    'نقل تعليمة مستقلة آمنة جوه فتحة Load-Use بالـ Code Scheduling بيشيل دورات التوقف من غير تغيير الهاردوير.',
    'بيكسب `EX/MEM` دايما على `MEM/WB` وبتفحص وحدة كشف المخاطر حقل القراءة مع `ID/EX.RegisterRt` في مرحلة ID.',
  ],
  quiz: [
    {
      id: 'c4-07-q1',
      topic: 'ch4-pipelining',
      difficulty: 'easy',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'False',
      prompt:
        'In a 5-stage pipeline with stage delays IF = 200 ps, ID = 100 ps, EX = 200 ps, MEM = 200 ps, and WB = 100 ps, pipelining reduces the latency of a single `lw` instruction from `800 ps` to `200 ps`.',
      explanation:
        'غلط لأن Pipelining بيرفع Throughput بس ومش بيقلل زمن تعليمة `lw` الواحدة. الزمن بيزيد من `800 ps` لخمس مراحل في `200 ps` يعني `1000 ps` في المجموع.',
      source: 'P&H §4.5 (Fig. 4.26–4.27)',
    },
    {
      id: 'c4-07-q2',
      topic: 'ch4-datapath',
      difficulty: 'easy',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'True',
      prompt:
        'In the single-cycle MIPS black datapath, two cascaded 2:1 PC multiplexors selecting among `PC + 4`, the branch target, and the jump target can be merged into a single 3:1 multiplexor.',
      explanation:
        'صح لأن المصادر التلاتة متعارضة فبيشتغل منهم مصدر واحد بس لكل تعليمة ودمج الاتنين في 3:1 Mux واحد بيوفر تأخير Mux كامل.',
      source: 'P&H §4.3 (Black Datapath)',
    },
    {
      id: 'c4-07-q3',
      topic: 'ch4-data-hazards',
      difficulty: 'medium',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'False',
      prompt:
        'With full hardware forwarding enabled, a `lw` instruction followed immediately by an `add` instruction that reads the loaded register executes with 0 stall cycles.',
      explanation:
        'غلط لأن نتيجة `lw` مبتجهزش غير في آخر MEM بينما `add` محتاجاها في أول EX فلازم **توقف دورة واحدة** وبعدها التمرير من `MEM/WB` في الدورة اللي بعدها.',
      source: 'P&H §4.7 (p. 313)',
    },
    {
      id: 'c4-07-q4',
      topic: 'ch4-data-hazards',
      difficulty: 'exam',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'True',
      prompt:
        'In the corrected §4.7 MEM hazard condition for a Double Data Hazard, the guard inside not(...) must use `EX/MEM.RegisterRd == ID/EX.RegisterRs` so that the newer `EX/MEM` result takes priority over `MEM/WB`.',
      explanation:
        'صح لأن علامة `==` بتمنع `MEM/WB` من التمرير لما `EX/MEM` يطابق نفس السجل. والتصحيح ده بيصلح الغلطة المطبعية بعلامة `!=` في صفحة 311.',
      source: 'P&H §4.7 (p. 311 Erratum)',
    },
    {
      id: 'c4-07-q5',
      topic: 'ch4-data-hazards',
      difficulty: 'exam',
      type: 'mcq',
      prompt:
        'Which register field does the §4.7 Hazard Detection Unit compare against `IF/ID.RegisterRs` and `IF/ID.RegisterRt` to detect a Load-Use hazard?',
      options: [
        'ID/EX.RegisterRt (because lw is I-format and writes to rt)',
        'ID/EX.RegisterRd (because all register writes use rd)',
        'EX/MEM.RegisterRd (checked one cycle later in MEM)',
        'MEM/WB.RegisterRt (checked during write-back)',
      ],
      answer: 'ID/EX.RegisterRt (because lw is I-format and writes to rt)',
      explanation:
        'تعليمة `lw` من نوع I-format فوجهتها دايما في حقل `RegisterRt` وعشان كده وحدة كشف المخاطر بتفحص السجل `ID/EX.RegisterRt` جوه مرحلة ID.',
      source: 'P&H §4.7 (p. 314)',
    },
    {
      id: 'c4-07-q6',
      topic: 'ch4-pipelining',
      difficulty: 'medium',
      type: 'mcq',
      prompt:
        'On an in-order 5-stage MIPS pipeline with separate Instruction and Data Memories, a split-cycle Register File, and full forwarding, which sequence still requires a stall?',
      options: [
        'lw $t0, 0($s0) followed immediately by sub $t1, $t0, $s1',
        'add $t0, $s0, $s1 followed immediately by sub $t1, $t0, $s2',
        'sw $t0, 0($s0) followed immediately by addi $t0, $t0, 4',
        'add $t0, $s0, $s1 followed 3 instructions later by or $t2, $t0, $s3',
      ],
      answer: 'lw $t0, 0($s0) followed immediately by sub $t1, $t0, $s1',
      explanation:
        'الزوج الأول هو Load-Use المباشر فبيحتاج دورة توقف واحدة. أما تتابع `add` وبعده `sub` فبيتحل بالـ Forwarding وعلاقة التخزين وبعدها `addi` هي WAR مبتوقفش التنفيذ.',
      source: 'P&H §4.5 & §4.7',
    },
    {
      id: 'c4-07-q7',
      topic: 'ch4-pipelining',
      difficulty: 'exam',
      type: 'numeric',
      prompt:
        'A 5-stage pipeline has stage latencies IF = 250 ps, ID = 350 ps, EX = 150 ps, MEM = 300 ps, and WB = 200 ps. If we split the slowest stage (ID) into two equal 175 ps stages, what is the new steady-state speedup over the 1250 ps non-pipelined single-cycle clock? (Round to 2 decimal places.)',
      answer: 4.17,
      tolerance: 0.03,
      unit: '×',
      expectFormat: 'decimal',
      diagnoseWrong: [
        {
          value: 3.57,
          tolerance: 0.05,
          message: 'ده التسريع قبل تقسيم مرحلة ID أما بعد التقسيم فبتبقى مرحلة MEM هي الأبطأ بزمن `300 ps` فالتسريع بيزيد.',
        },
        {
          value: 7.14,
          tolerance: 0.1,
          message: 'مرحلة ID بقت `175 ps` بس مش هي أبطأ مرحلة دلوقتي لأن MEM لسه بتاخد `300 ps` فبتحكم الساعة.',
        },
      ],
      explanation:
        'بعد تقسيم ID بتبقى مرحلة MEM هي أبطأ مرحلة جديدة بزمن `300 ps` بس. فبيكون التسريع المستقر قسمة `1250 ps` على الزمن ده يعني `4.17×` تقريبا.',
      steps: [
        {
          title: 'Identify the New Bottleneck Stage',
          detail: 'بعد تقسيم ID لنصين بقيمة `175 ps` لكل نص بتبقى مرحلة MEM هي أكبر مرحلة بزمن `300 ps` في المعالج.',
          latex: 'T_{\\text{pipe,new}} = \\max(250, 175, 175, 150, 300, 200) = 300\\text{ ps}',
        },
        {
          title: 'Divide Single-Cycle Clock by New Pipeline Clock',
          detail: 'بنقسم زمن دورة Single-Cycle الثابت على زمن الدورة الجديد عشان نجيب التسريع المستقر.',
          latex: 'S_{\\text{new}} = \\frac{1250\\text{ ps}}{300\\text{ ps}} = 4.17\\times',
        },
      ],
      source: 'P&H §4.5 (Ex 4.8 style)',
    },
    {
      id: 'c4-07-q8',
      topic: 'ch4-data-hazards',
      difficulty: 'exam',
      type: 'numeric',
      prompt:
        'Consider the 4-instruction MIPS sequence running on a 5-stage pipeline WITH full hardware forwarding and a Hazard Detection Unit:\n  lw  $t0, 0($s0)\n  add $t1, $t0, $s1\n  sub $t2, $t1, $s2\n  sw  $t2, 4($s0)\nHow many total clock cycles are required to finish all 4 instructions?',
      code: `lw  $t0, 0($s0)
add $t1, $t0, $s1
sub $t2, $t1, $s2
sw  $t2, 4($s0)`,
      language: 'mips',
      answer: 9,
      tolerance: 0,
      unit: 'cycles',
      expectFormat: 'decimal',
      diagnoseWrong: [
        {
          value: 8,
          tolerance: 0,
          message: 'تمان دورات بتفترض صفر توقف ونسيت دورة التوقف الإجبارية لحالة Load-Use بين `lw` و `add` المباشرة.',
        },
        {
          value: 10,
          tolerance: 0,
          message: 'حسبت توقف زيادة لتعليمات ALU مع إن `EX/MEM` بيمرر النتيجة من غير أي توقف للتعليمة اللي بعدها.',
        },
        {
          value: 11,
          tolerance: 0,
          message: 'مع Full Forwarding بتحتاج حالة Load-Use توقف واحد بس مش توقفين فتبقى النتيجة تسع دورات.',
        },
      ],
      explanation:
        'فيه توقف Load-Use واحد بس بين `lw` و `add` على `$t0` وباقي التبعيات بتتحل بالتمرير المباشر. يبقى الإجمالي تمان دورات مثالية زائد توقف واحد يعني `9 cycles` بالظبط.',
      steps: [
        {
          title: 'Identify Stalls Under Full Hardware Forwarding',
          detail: 'بتحتاج `lw` وبعدها `add` دورة توقف واحدة مع تمرير `MEM/WB` لـ EX. أما تتابع `sub` وبعده `sw` فمش بيحتاج أي توقف عبر `EX/MEM` مباشرة.',
          latex: '\\text{Stalls} = 1\\;(\\text{Load-Use on }\\$t0) + 0 + 0 = 1\\text{ stall}',
        },
        {
          title: 'Compute Total Execution Cycles',
          detail: 'بنجمع الدورات المثالية لأربع تعليمات في خمس مراحل مع دورة التوقف الواحدة.',
          latex: '\\text{Total Cycles} = (5 + 4 - 1) + 1 = 8 + 1 = 9\\text{ cycles}',
        },
      ],
      source: 'P&H §4.7 (Forwarding & Load-Use)',
    },
  ],
}
