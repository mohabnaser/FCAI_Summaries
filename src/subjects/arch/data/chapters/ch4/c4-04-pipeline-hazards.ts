import type { Lesson } from '../../../types'

export const lessonC404: Lesson = {
  id: 'c4-04-pipeline-hazards',
  chapter: 4,
  order: 5,
  title: 'Pipeline Hazards: Structural, Data & Control (§4.5)',
  titleEn: 'Pipeline Hazards: Structural, Data & Control (§4.5)',
  summary:
    'الـ Hazards هي العوائق اللي بتمنع الأمر التالي من الدخول في دورته المقررة داخل الـ Pipeline وتنقسم لثلاث فئات أساسية هي Structural و Data و Control. في الدرس ده هتفهم سبب كل فئة وتتعلم الحلول الهاردوير والسوفتوير من §4.5 زي Forwarding و Code Scheduling و Predict-Not-Taken و Delayed Branch.',
  minutes: 22,
  difficulty: 'exam',
  topic: 'ch4-pipelining',
  sections: [
    {
      section: '§4.5 Pipeline Hazards (Part 2)',
      pages: 'pp. 277–286',
      note: 'Structural hazards, Forwarding (Fig 4.29), Load-Use stalls (Fig 4.30), Code Scheduling (13 → 11), and §4.5 Control Hazards',
    },
  ],
  examBadges: ['Final 2016 Q1', 'P&H §4.5 Check Yourself'],
  anchors: [
    { id: 'c404-map', label: 'Lesson Map' },
    { id: 'c404-overview', label: 'The 3 Hazard Classes' },
    { id: 'c404-structural', label: 'Structural Hazards' },
    { id: 'c404-forwarding', label: 'Data Hazards & Forwarding' },
    { id: 'c404-load-use', label: 'Load-Use Hazard & Stalls' },
    { id: 'c404-scheduling', label: 'Code Scheduling (13 → 11)' },
    { id: 'c404-control', label: 'Control Hazards (§4.5)' },
    { id: 'c404-recipe', label: 'Exam Recipe' },
    { id: 'c404-examples', label: 'Worked Examples' },
  ],
  blocks: [
    {
      kind: 'callout',
      tone: 'principle',
      title: "What you'll be able to do",
      body: '',
      items: [
        'تفرق بين Structural و Data و Control Hazards داخل أي كود MIPS وتشرح سبب حدوث كل نوع بوضوح.',
        'تتبع مسارات Forwarding وفقاعة Load-Use وإعادة ترتيب الكود Code Scheduling على مخطط زمني للـ Pipeline بدقة.',
        'تقارن بين أربع طرق لحل Control Hazards وهي Stall on Branch و Predict-Not-Taken و Dynamic Prediction و Delayed Branch بسهولة.',
      ],
    },
    {
      kind: 'mindmap',
      id: 'c404-map',
      title: 'Lesson Map — Pipeline Hazards (§4.5)',
      subtitle: 'Three hazard classes and their hardware and software fixes',
      root: {
        id: 'c404-root',
        label: 'Pipeline Hazards (§4.5)',
        tone: 'blue',
        children: [
          {
            id: 'c404-n1',
            label: 'Structural Hazards',
            note: 'Resource conflict — separate I-Mem and D-Mem',
            tone: 'rose',
          },
          {
            id: 'c404-n2',
            label: 'Data Hazards & Forwarding',
            note: 'Bypass ALU outputs to avoid stalls',
            tone: 'blue',
          },
          {
            id: 'c404-n3',
            label: 'Load-Use & Scheduling',
            note: '1 stall cycle or reorder code',
            tone: 'amber',
          },
          {
            id: 'c404-n4',
            label: 'Control Hazards (§4.5)',
            note: 'Stall, predict, or fill delay slot',
            tone: 'violet',
          },
        ],
      },
    },

    /* ==================== PART 1: OVERVIEW OF 3 HAZARDS ==================== */
    {
      kind: 'concept',
      id: 'c404-overview',
      badge: 'Big Picture · p. 277',
      title: 'What Is a Pipeline Hazard?',
      titleEn: 'What Is a Pipeline Hazard?',
      intuition:
        'الـ Hazard هو أي موقف يمنع الأمر التالي من تنفيذ مرحلته في دورة الساعة التالية مباشرة. زي ما محطة على خط الإنتاج تقف لحظة فتوقف الصناديق اللي وراها.',
      points: [
        '**Structural Hazard** بيحصل لما أمرين يحتاجوا نفس وحدة الهاردوير في نفس دورة الساعة بالضبط.',
        '**Data Hazard** بيحصل لما أمر يحتاج قيمة سجل لسه أمر قبله ما خلصش حسابها أو تحميلها.',
        '**Control Hazard** بيحصل لما المعالج يحتاج يجيب الأمر التالي قبل ما يعرف قرار أمر branch قبله.',
      ],
    },
    {
      kind: 'table',
      title: 'Overview of the Three Pipeline Hazard Classes (§4.5)',
      headers: ['Hazard Class', 'Root Cause', 'Hardware Fix', 'Software Fix'],
      rows: [
        [
          'Structural',
          'Two stages need the same hardware unit in one cycle',
          'Separate I-Mem & D-Mem + split-cycle Register File',
          'Avoid conflicting overlap (normally fixed in HW)',
        ],
        [
          'Data (ALU-to-ALU)',
          'Consumer needs register before producer reaches WB',
          'Forwarding (Bypassing) from EX directly (0 stalls)',
          'Insert independent instructions or NOPs',
        ],
        [
          'Data (Load-Use)',
          'Consumer needs lw result before MEM finishes',
          '1 stall cycle (bubble) + Forwarding from MEM',
          'Code Scheduling: place an independent instruction after lw',
        ],
        [
          'Control (Branch)',
          'Next PC unknown until branch outcome is resolved',
          'Stall on branch, Predict-Not-Taken, or Dynamic Prediction',
          'Delayed Branch: fill branch delay slot with safe instruction',
        ],
      ],
      note: 'الجدول ده يلخص خريطة الدرس كله حيث يركز كل جزء قادم على فئة واحدة برسمة زمنية كاملة.',
      ltrColumns: [0, 1, 2, 3],
    },

    /* ==================== PART 2: STRUCTURAL HAZARDS ==================== */
    {
      kind: 'concept',
      id: 'c404-structural',
      badge: 'Class 1 · pp. 277–278',
      title: 'Structural Hazards: Hardware Resource Conflicts',
      titleEn: 'Structural Hazards: Hardware Resource Conflicts',
      intuition:
        'تخيل غرفة غسيل فيها جهاز واحد بيغسل وينشف مع بعض بدل جهازين منفصلين. مش هتقدر تبدأ غسل الغسلة التانية غير لما الغسلة الأولى تخلص تنشيف وتطلع من الجهاز.',
      points: [
        'لو المعالج فيه **ذاكرة واحدة موحدة** ففي الدورة `CC4` هيحصل تصادم بين أمر `lw` في MEM وأمر رابع في IF مباشرة.',
        'معالج MIPS بيحل تعارض الذاكرة بتوفير **Instruction Memory و Data Memory منفصلتين** في الهاردوير.',
        'تعارض Register File بين WB و ID بيختفي بفضل **تقسيم الدورة** للكتابة في النصف الأول والقراءة في النصف التاني.',
        'من غير فصل الموارد يضطر الـ Pipeline يضيف **دورة انتظار Stall** كل ما مرحلتين يطلبوا نفس الوحدة معاً.',
      ],
    },
    {
      kind: 'pipeline',
      title: 'Structural Hazard on a Single Unified Memory (IF vs. MEM Collision in CC4)',
      spec: {
        cycles: 8,
        rows: [
          {
            instr: 'lw  $t0, 0($s0)',
            cells: ['IF', 'ID', 'EX', 'MEM', 'WB', '', '', ''],
            note: 'Reads memory in CC4',
          },
          {
            instr: 'add $t1, $s1, $s2',
            cells: ['', 'IF', 'ID', 'EX', 'MEM', 'WB', '', ''],
          },
          {
            instr: 'sub $t2, $s3, $s4',
            cells: ['', '', 'IF', 'ID', 'EX', 'MEM', 'WB', ''],
          },
          {
            instr: 'or  $t3, $s5, $s6',
            cells: ['', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB'],
            note: 'IF collides in CC4',
          },
        ],
        highlightCycles: [4],
      },
      caption:
        'في الدورة `CC4` يحتاج الأمر الأول للذاكرة في MEM ويحتاج الأمر الرابع لنفس الذاكرة في IF مباشرة. فصل I-Mem عن D-Mem يمنع هذا التصادم تماماً.',
    },
    {
      kind: 'check',
      question:
        'In a standard 5-stage MIPS pipeline with separate Instruction and Data Memories, why does an instruction in WB never cause a Structural Hazard with an instruction in ID?',
      answer:
        'لأن الـ Register File يكتب النتيجة في **النصف الأول** من الدورة لصالح WB ثم يقرأ القيم في **النصف التاني** من نفس الدورة لصالح ID بدون تصادم.',
      hint: 'راجع كيف يتعامل Register File مع القراءة والكتابة في نفس دورة الساعة.',
    },

    /* ==================== PART 3: DATA HAZARDS & FORWARDING ==================== */
    {
      kind: 'concept',
      id: 'c404-forwarding',
      badge: 'Class 2A · pp. 278–279',
      title: 'Data Hazards & Forwarding (Bypassing)',
      titleEn: 'Data Hazards & Forwarding (Bypassing)',
      intuition:
        'ليه نستنى دورتين عشان ناتج العملية يتكتب في الـ Register File ويرجع يتقرأ تاني، وهو جاهز بالفعل عند مخرج الـ ALU في نهاية `EX`؟ **Forwarding (Bypassing)** بياخد الناتج بسلك داخلي مباشر من مخرج المرحلة المنتجة لمدخل الـ ALU في الدورة اللي بعدها.',
      points: [
        'في `add $s0, $t0, $t1` ثم `sub $t2, $s0, $t3` بتكون قيمة السجل الناتج جاهزة فعلياً عند نهاية EX في الدورة `CC3` مباشرة.',
        'من غير Forwarding كان الأمر الثاني هيضطر يستنى لحد ما الأمر الأول يكتب `$s0` في WB عند `CC5` ويهدر دورتين.',
        '**الـ Forwarding** يضيف أسلاك داخلية تمرر `$s0` من مخرج EX إلى مدخل EX في الأمر التالي بعدد `0 cycles` انتظار.',
        'التمرير ينجح **للأمام في الزمن فقط** يعني لازم المرحلة المستقبلة تبدأ بعد انتهاء المرحلة المنتجة للبيانات.',
      ],
    },
    {
      kind: 'pipeline',
      title: 'Fig 4.29: Forwarding Resolves an ALU-to-ALU Data Hazard with 0 Stalls',
      spec: {
        cycles: 6,
        rows: [
          {
            instr: 'add $s0, $t0, $t1',
            cells: ['IF', 'ID', 'EX', 'MEM', 'WB', ''],
            note: '$s0 ready after EX',
          },
          {
            instr: 'sub $t2, $s0, $t3',
            cells: ['', 'IF', 'ID', 'EX', 'MEM', 'WB'],
            note: 'Receives $s0 in EX',
          },
        ],
        forwards: [{ fromRow: 0, fromCycle: 3, toRow: 1, toCycle: 4, label: '$s0' }],
        highlightCycles: [3, 4],
      },
      caption:
        'السهم يوضح تمرير قيمة `$s0` من نهاية EX في `CC3` إلى بداية EX في `CC4` للأمام في الزمن بدون أي فقاعة Stall.',
    },

    /* ==================== PART 4: LOAD-USE HAZARD & STALLS ==================== */
    {
      kind: 'concept',
      id: 'c404-load-use',
      badge: 'Class 2B · p. 280',
      title: 'The Load-Use Data Hazard & 1-Cycle Stall',
      titleEn: 'The Load-Use Data Hazard & 1-Cycle Stall',
      intuition:
        'في تعليمة `lw`، القيمة مش بتتحسب في الـ ALU؛ دي بتتقرأ من الـ Data Memory ومبتخرجش غير في **نهاية مرحلة `MEM` (`CC4`)**. التعليمة اللي بعدها مباشرة محتاجاها في **بداية `EX` (`CC4`)** — وده مستحيل لأن الـ Forwarding ميرجعش بالزمن لورا!',
      points: [
        'في `lw $s0, 20($t1)` ثم `sub $t2, $s0, $t3` لا تصل البيانات من الذاكرة إلا عند نهاية مرحلة MEM في `CC4` نفسها.',
        'بدون تأخير كان أمر `sub` هيبدأ مرحلة EX في بداية `CC4` يعني قبل ما البيانات تكون موجودة أصلاً.',
        'الهاردوير يضطر يضيف **دورة انتظار واحدة Stall** تسمى Bubble عشان يؤجل EX بتاعة `sub` إلى الدورة `CC5` بأمان.',
        'بعد هذه الفقاعة الواحدة يمرر Forwarding قيمة `$s0` من نهاية MEM في `CC4` للأمام إلى بداية EX في `CC5` بسلاسة.',
      ],
    },
    {
      kind: 'pipeline',
      title: 'Fig 4.30: Load-Use Data Hazard Requires 1 Stall Cycle + Forwarding',
      spec: {
        cycles: 7,
        rows: [
          {
            instr: 'lw  $s0, 20($t1)',
            cells: ['IF', 'ID', 'EX', 'MEM', 'WB', '', ''],
            note: '$s0 ready after MEM',
          },
          {
            instr: 'sub $t2, $s0, $t3',
            cells: ['', 'IF', 'ID', 'stall', 'EX', 'MEM', 'WB'],
            note: '1 bubble, then fwd',
          },
        ],
        forwards: [{ fromRow: 0, fromCycle: 4, toRow: 1, toCycle: 5, label: '$s0' }],
        highlightCycles: [4],
      },
      caption:
        'في `CC4` يدخل أمر `sub` في فقاعة Stall حتى ينهي `lw` قراءة الذاكرة في MEM. بعدها يتمرر `$s0` للأمام في `CC5` مباشرة.',
    },
    {
      kind: 'interactive',
      variant: 'pipeline-timing-lab',
      title: 'Interactive Lab: Forwarding, Load-Use Stalls & Code Scheduling',
      subtitle: 'Inspect the Load-Use preset cycle by cycle and compare Forwarding on vs. off',
      defaultPreset: 'load-use',
    },
    {
      kind: 'check',
      question:
        'Why can Forwarding eliminate stalls for add followed by sub, yet cannot eliminate the 1-cycle stall for lw followed immediately by sub?',
      answer:
        'أمر `add` يجهز نتيجته عند نهاية EX في `CC3` قبل بداية `CC4` مباشرة. أما أمر `lw` فيجهز بياناته عند نهاية MEM في `CC4` والـ Forwarding لا يستطيع إرسال بيانات للخلف في الزمن.',
      hint: 'قارن متى تصبح النتيجة جاهزة في `add` مقابل `lw` بالنسبة لبداية مرحلة EX في الأمر التالي.',
    },

    /* ==================== PART 5: CODE SCHEDULING ==================== */
    {
      kind: 'concept',
      id: 'c404-scheduling',
      badge: 'Software Fix · pp. 280–281',
      title: 'Software Code Scheduling: Cutting 13 Cycles Down to 11',
      titleEn: 'Software Code Scheduling: Cutting 13 Cycles Down to 11',
      intuition:
        'بدل ما الهاردوير يضيع دورة كاملة في **Stall (Bubble)** فاضية مستني `lw` تطلع بياناتها، الـ **Compiler** بيفتّش في الكود على تعليمة مستقلة (مش محتاجة نتيجة الـ `lw`) ويحطها مباشرة بعد `lw` — فالدورة الضايعة تتحول لشغل مفيد.',
      points: [
        'نترجم الجملتين `a = b + e;` و `c = b + f;` لسبعة أوامر MIPS فيها حالتين Load-Use مباشرتين.',
        'قبل الترتيب يتوقف الـ Pipeline مرتين بعد `lw $t2, 4($t0)` وبعد `lw $t4, 8($t0)` فيستغرق `13 cycles` كاملة.',
        'بنقل الأمر المستقل `lw $t4, 8($t0)` قبل `add $t3, $t1, $t2` نبعد كل تحميل عن الأمر اللي بيستخدمه.',
        'بعد **Code Scheduling** تخلص السبعة أوامر في `11 cycles` بعدد `0 cycles` انتظار يعني تسريع `1.18×` بالسوفتوير فقط.',
      ],
    },
    {
      kind: 'pipeline',
      title: 'Before Code Scheduling: 2 Load-Use Stalls (13 Cycles Total)',
      spec: {
        cycles: 13,
        rows: [
          {
            instr: 'lw  $t1, 0($t0)',
            cells: ['IF', 'ID', 'EX', 'MEM', 'WB', '', '', '', '', '', '', '', ''],
            note: 'Load b',
          },
          {
            instr: 'lw  $t2, 4($t0)',
            cells: ['', 'IF', 'ID', 'EX', 'MEM', 'WB', '', '', '', '', '', '', ''],
            note: 'Load e',
          },
          {
            instr: 'add $t3, $t1, $t2',
            cells: ['', '', 'IF', 'ID', 'stall', 'EX', 'MEM', 'WB', '', '', '', '', ''],
            note: 'Stall #1 on $t2',
          },
          {
            instr: 'sw  $t3, 12($t0)',
            cells: ['', '', '', 'IF', 'stall', 'ID', 'EX', 'MEM', 'WB', '', '', '', ''],
            note: 'Store a',
          },
          {
            instr: 'lw  $t4, 8($t0)',
            cells: ['', '', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB', '', '', ''],
            note: 'Load f',
          },
          {
            instr: 'add $t5, $t1, $t4',
            cells: ['', '', '', '', '', '', 'IF', 'ID', 'stall', 'EX', 'MEM', 'WB', ''],
            note: 'Stall #2 on $t4',
          },
          {
            instr: 'sw  $t5, 16($t0)',
            cells: ['', '', '', '', '', '', '', 'IF', 'stall', 'ID', 'EX', 'MEM', 'WB'],
            note: 'Store c',
          },
        ],
        forwards: [
          { fromRow: 1, fromCycle: 5, toRow: 2, toCycle: 6, label: '$t2' },
          { fromRow: 2, fromCycle: 6, toRow: 3, toCycle: 7, label: '$t3' },
          { fromRow: 4, fromCycle: 9, toRow: 5, toCycle: 10, label: '$t4' },
          { fromRow: 5, fromCycle: 10, toRow: 6, toCycle: 11, label: '$t5' },
        ],
        highlightCycles: [5, 9],
      },
      caption:
        'توقفان عند `CC5` و `CC9` بسبب Load-Use يرفعان الزمن الكلي إلى `13 cycles` بدلاً من التنفيذ المستمر.',
    },
    {
      kind: 'pipeline',
      title: 'After Code Scheduling: Move lw $t4 Up → 0 Stalls (11 Cycles Total)',
      spec: {
        cycles: 11,
        rows: [
          {
            instr: 'lw  $t1, 0($t0)',
            cells: ['IF', 'ID', 'EX', 'MEM', 'WB', '', '', '', '', '', ''],
            note: 'Load b',
          },
          {
            instr: 'lw  $t2, 4($t0)',
            cells: ['', 'IF', 'ID', 'EX', 'MEM', 'WB', '', '', '', '', ''],
            note: 'Load e',
          },
          {
            instr: 'lw  $t4, 8($t0)',
            cells: ['', '', 'IF', 'ID', 'EX', 'MEM', 'WB', '', '', '', ''],
            note: 'Moved up (Load f)',
          },
          {
            instr: 'add $t3, $t1, $t2',
            cells: ['', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB', '', '', ''],
            note: '0 stalls ($t2 fwd)',
          },
          {
            instr: 'sw  $t3, 12($t0)',
            cells: ['', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB', '', ''],
            note: 'Store a',
          },
          {
            instr: 'add $t5, $t1, $t4',
            cells: ['', '', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB', ''],
            note: '0 stalls ($t4 RF)',
          },
          {
            instr: 'sw  $t5, 16($t0)',
            cells: ['', '', '', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB'],
            note: 'Store c',
          },
        ],
        forwards: [
          { fromRow: 1, fromCycle: 5, toRow: 3, toCycle: 6, label: '$t2' },
          { fromRow: 3, fromCycle: 6, toRow: 4, toCycle: 7, label: '$t3' },
          { fromRow: 5, fromCycle: 8, toRow: 6, toCycle: 9, label: '$t5' },
        ],
        highlightCycles: [3, 11],
      },
      caption:
        'تحريك `lw $t4, 8($t0)` للأمام يفصل كل تحميل عن الأمر المعتمد عليه فتختفي الفقاعتان. يخلص الكود في `11 cycles` بزيادة سرعة `1.18×` تقريباً.',
    },

    /* ==================== PART 6: CONTROL HAZARDS (§4.5 ONLY) ==================== */
    {
      kind: 'concept',
      id: 'c404-control',
      badge: 'Class 3 · pp. 281–285',
      title: 'Control Hazards: Handling Branches (§4.5)',
      titleEn: 'Control Hazards: Handling Branches (§4.5)',
      intuition:
        'الـ Pipeline بيجلب تعليمة جديدة في كل cycle (`PC + 4`)، لكن عند `beq` المعالج ميعرفش هيكمل تسلسلي ولا هيقفز للـ target إلا لما الشرط يتحسم — وعشان كده في §4.5 عندنا 4 طرق واضحة لإدارة الفجوة دي.',
      points: [
        '**Stall on Branch** يوقف جلب الأوامر لحد ما مرحلة ID تحسم الـ branch بتكلفة `1 cycle` فيرفع CPI إلى `1.17` عند نسبة `17%` للـ branches.',
        '**Predict-Not-Taken** يفترض إن الـ branch مش هيقفز ويجيب `PC + 4` بتكلفة `0 cycles` لو صح أو يمسح Flush دورة واحدة لو قفز.',
        '**Dynamic Branch Prediction** يستخدم جدول تاريخ History Table يسجل سلوك كل branch سابقاً بدقة تفوق `90%` ويمسح فقط عند الخطأ.',
        '**Delayed Branch** ينفذ دايماً الأمر الموجود في Branch Delay Slot بعد الـ branch مباشرة فينقل الـ Compiler أمراً آمناً قبله لملء الخانة.',
      ],
    },
    {
      kind: 'pipeline',
      title: 'Fig 4.32: Predict-Not-Taken When Branch Is Taken (Resolved in ID = 1 Flush)',
      spec: {
        cycles: 7,
        rows: [
          {
            instr: 'beq $1, $3, 28',
            cells: ['IF', 'ID', 'EX', 'MEM', 'WB', '', ''],
            note: 'Taken decided in ID',
          },
          {
            instr: 'and $12, $2, $5',
            cells: ['', 'IF', 'flush', '', '', '', ''],
            note: 'Wrong path flushed',
          },
          {
            instr: 'lw  $4, 50($7)',
            cells: ['', '', 'IF', 'ID', 'EX', 'MEM', 'WB'],
            note: 'Target fetched CC3',
          },
        ],
        highlightCycles: [2, 3],
      },
      caption:
        'لو لم يقفز `beq` يكمل الأمر التالي بدون أي تأخير. ولو قفز كما في الرسمة يتم إلغاؤه بـ Flush في `CC3` وجلب أمر الهدف بتكلفة `1 cycle` فقط.',
    },
    {
      kind: 'check',
      question:
        'A program has 17% branch instructions on a 5-stage pipeline that resolves branches in ID and always stalls 1 cycle per branch. What is the CPI assuming no other hazards?',
      answer:
        'كل أمر branch يضيف `1 cycle` انتظار فيصبح متوسط الدورات لكل أمر `CPI = 1 + 0.17 × 1 = 1.17` بالضبط.',
      hint: 'اجمع الأساس المثالي 1 مع نسبة أوامر الـ branch مضروبة في تكلفة الانتظار للـ branch الواحد.',
    },

    /* ==================== EXAM RECIPE ==================== */
    {
      kind: 'callout',
      id: 'c404-recipe',
      tone: 'rule',
      title: 'Exam Recipe: Spotting & Fixing All 3 Hazard Classes',
      body: '',
      items: [
        'افحص Structural Hazards أولاً بالتأكد هل أمران يحتاجان نفس وحدة الهاردوير في نفس الدورة مثل IF و MEM على ذاكرة موحدة.',
        'قارن سجلي القراءة `rs` و `rt` لكل أمر مع سجل الكتابة في الأوامر السابقة مباشرة لاستخراج كل Data Hazards بالترتيب.',
        'صنف كل Data Hazard فالتبعية بين أمرين حسابيين تحلها Forwarding بدون انتظار بينما `lw` متبوعاً بمستهلك فوري يمثل Load-Use يحتاج فقاعة واحدة.',
        'حاول تطبيق Code Scheduling بنقل أمر مستقل لا يعتمد على `lw` لوضعه بعدها مباشرة وإزالة الفقاعة بدون تغيير معنى البرنامج.',
        'في مسائل Control Hazards مثل Final 2016 Q1 حدد أمر الـ branch والأمر التالي له واذكر حلاً هاردوير وحلاً سوفتوير لكل نوع من الأنواع الثلاثة.',
      ],
    },

    /* ==================== WORKED EXAMPLES ==================== */
    {
      kind: 'example',
      id: 'c404-examples',
      title: 'Writing & Analyzing a MIPS Program with All 3 Hazard Classes',
      source: 'Final 2016 Q1',
      prompt:
        '(a) Write a short MIPS R2000 program that illustrates all three pipeline hazard classes (assuming a single unified memory to demonstrate the Structural Hazard); (b) identify every hazard and its type using a pipeline timing diagram; (c) provide one hardware solution and one software solution for one hazard of each class.',
      code: `lw   $t0, 0($s0)        # I1: MEM in CC4
add  $t1, $t0, $s1      # I2: Load-Use Data Hazard on $t0
sub  $t2, $t1, $s2      # I3: ALU Data Hazard on $t1
beq  $s4, $s5, Done     # I4: Structural (IF in CC4) + Control Hazard
addi $s3, $s3, 1        # I5: Sequentially fetched after beq
Done:
sw   $t2, 4($s0)        # I6: Branch target`,
      language: 'mips',
      steps: [
        {
          title: 'Part (a): Why This 6-Instruction Program Covers All 3 Classes',
          detail:
            'صممنا البرنامج بحيث يتصادم `lw` مع الأمر الرابع `beq` على الذاكرة الموحدة في `CC4` فيظهر Structural Hazard بوضوح. وفي نفس الوقت تظهر تبعية Load-Use على `$t0` وتبعية ALU على `$t1` و Control Hazard بعد `beq` مباشرة.',
        },
        {
          title: 'Part (b): Unresolved Overlap & Complete Hazard Identification',
          detail:
            'في الدورة `CC4` يحدث Structural Hazard بين I1 في MEM و I4 في IF كما يحدث Load-Use على `$t0` بين I1 و I2 مباشرة. وهناك أيضاً ALU Data Hazard على `$t1` بين I2 و I3 بالإضافة لـ Control Hazard بين I4 و I5 عند `CC5` بالضبط.',
          pipeline: {
            cycles: 10,
            rows: [
              {
                instr: 'lw   $t0, 0($s0)',
                cells: ['IF', 'ID', 'EX', 'MEM', 'WB', '', '', '', '', ''],
                note: 'MEM in CC4 (Struct.)',
              },
              {
                instr: 'add  $t1, $t0, $s1',
                cells: ['', 'IF', 'ID', 'EX', 'MEM', 'WB', '', '', '', ''],
                note: 'Load-Use on $t0',
              },
              {
                instr: 'sub  $t2, $t1, $s2',
                cells: ['', '', 'IF', 'ID', 'EX', 'MEM', 'WB', '', '', ''],
                note: 'ALU Data on $t1',
              },
              {
                instr: 'beq  $s4, $s5, Done',
                cells: ['', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB', '', ''],
                note: 'IF in CC4 + Control',
              },
              {
                instr: 'addi $s3, $s3, 1',
                cells: ['', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB', ''],
                note: 'Control (after beq)',
              },
              {
                instr: 'sw   $t2, 4($s0)',
                cells: ['', '', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB'],
                note: 'Target instruction',
              },
            ],
            highlightCycles: [4, 5],
          },
        },
        {
          title: 'Part (c): Hardware & Software Solutions for Each Hazard Class',
          detail:
            'نلخص لكل نوع من الأنواع الثلاثة حلاً هاردوير وحلاً سوفتوير من أدوات §4.5 بدقة ووضوح.',
          table: {
            headers: ['Hazard Class', 'Instance in Code', 'Hardware Solution', 'Software Solution'],
            rows: [
              [
                'Structural',
                'I1 (MEM) vs. I4 (IF) in CC4',
                'Separate Instruction Memory and Data Memory + split-cycle RF',
                'Insert a NOP or avoid scheduling lw 3 cycles before a fetch conflict (rare; fixed in HW)',
              ],
              [
                'Data (Load-Use)',
                'I1 (lw $t0) → I2 (add $t0)',
                '1 stall cycle (bubble) + Forwarding from MEM to EX',
                'Code Scheduling: move an independent instruction between lw and add (or insert 1 NOP)',
              ],
              [
                'Control',
                'I4 (beq) → I5 (addi)',
                'Stall on branch, Predict-Not-Taken (flush if taken), or Dynamic Prediction (history table)',
                'Delayed Branch: move a safe independent instruction before beq into the delay slot',
              ],
            ],
          },
        },
        {
          title: 'Resolved Pipeline Trace (Separate I-Mem/D-Mem, Forwarding & Taken Branch)',
          detail:
            'بعد فصل الذاكرتين نضيف فقاعة واحدة في `CC4` لأجل Load-Use ثم نمرر `$t0` و `$t1` بالـ Forwarding بسلاسة. وعندما يقفز `beq` في `CC6` يتم مسح الأمر التالي بـ Flush في `CC7` وجلب الهدف فوراً.',
          pipeline: {
            cycles: 11,
            rows: [
              {
                instr: 'lw   $t0, 0($s0)',
                cells: ['IF', 'ID', 'EX', 'MEM', 'WB', '', '', '', '', '', ''],
                note: 'Separate D-Mem',
              },
              {
                instr: 'add  $t1, $t0, $s1',
                cells: ['', 'IF', 'ID', 'stall', 'EX', 'MEM', 'WB', '', '', '', ''],
                note: '1 stall + $t0 fwd',
              },
              {
                instr: 'sub  $t2, $t1, $s2',
                cells: ['', '', 'IF', 'stall', 'ID', 'EX', 'MEM', 'WB', '', '', ''],
                note: '$t1 fwd (0 extra)',
              },
              {
                instr: 'beq  $s4, $s5, Done',
                cells: ['', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB', '', ''],
                note: 'Taken in CC6',
              },
              {
                instr: 'addi $s3, $s3, 1',
                cells: ['', '', '', '', '', 'IF', 'flush', '', '', '', ''],
                note: 'Flushed in CC7',
              },
              {
                instr: 'sw   $t2, 4($s0)',
                cells: ['', '', '', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB'],
                note: 'Target executes',
              },
            ],
            forwards: [
              { fromRow: 0, fromCycle: 4, toRow: 1, toCycle: 5, label: '$t0' },
              { fromRow: 1, fromCycle: 5, toRow: 2, toCycle: 6, label: '$t1' },
            ],
            highlightCycles: [4, 7],
          },
        },
      ],
      final:
        'Structural: I1 MEM vs. I4 IF (CC4); Data: I1→I2 Load-Use ($t0) & I2→I3 ALU ($t1); Control: I4 beq → I5 addi. Resolved cleanly in 11 cycles.',
      verify:
        'في الرسمة المحلولة تأكد إن مفيش أي مرحلتين مكررتين في نفس العمود وإن كل سهم Forwarding متجه للأمام في الزمن فقط.',
      trap: 'تذكر ذكر افتراض الذاكرة الموحدة صراحة عند شرح Structural Hazard لأن معالج MIPS القياسي يفصل I-Mem عن D-Mem أصلاً.',
    },
    {
      kind: 'example',
      title: 'Classifying Code Sequences: Stall, Forward, or Neither',
      source: 'P&H §4.5 Check Yourself (p. 285)',
      prompt:
        'Classify each MIPS sequence into: (1) must stall even with Forwarding, (2) solved by Forwarding alone with 0 stalls, or (3) needs neither stalling nor forwarding.',
      code: `# Sequence 1:
lw   $t0, 0($t0)
add  $t1, $t0, $t0

# Sequence 2:
add  $t1, $t0, $t0
addi $t2, $t0, 5
addi $t4, $t1, 5

# Sequence 3:
addi $t1, $t0, 1
addi $t2, $t0, 2
addi $t3, $t0, 2
addi $t3, $t0, 4
addi $t5, $t0, 5`,
      language: 'mips',
      steps: [
        {
          title: 'Sequence 1: Must Stall Even with Forwarding (Load-Use)',
          detail:
            'الأمر الثاني `add` يقرأ `$t0` فوراً بعد تحميله بأمر `lw` مما يسبب Load-Use Data Hazard صريح. نحتاج فقاعة انتظار واحدة في `CC4` ثم نمرر `$t0` من MEM إلى EX في `CC5` مباشرة.',
          pipeline: {
            cycles: 7,
            rows: [
              {
                instr: 'lw  $t0, 0($t0)',
                cells: ['IF', 'ID', 'EX', 'MEM', 'WB', '', ''],
                note: '$t0 ready after MEM',
              },
              {
                instr: 'add $t1, $t0, $t0',
                cells: ['', 'IF', 'ID', 'stall', 'EX', 'MEM', 'WB'],
                note: '1 stall required',
              },
            ],
            forwards: [{ fromRow: 0, fromCycle: 4, toRow: 1, toCycle: 5, label: '$t0' }],
            highlightCycles: [4],
          },
        },
        {
          title: 'Sequence 2: Forwarding Alone Solves It (0 Stalls)',
          detail:
            'الأمر الثالث يقرأ `$t1` الذي حسبه الأمر الأول `add` في EX قبل دورتين كاملتين. يمكن تمرير `$t1` للأمام إلى EX في الأمر الثالث بدون أي دورة انتظار.',
        },
        {
          title: 'Sequence 3: Neither Stalling Nor Forwarding Needed',
          detail:
            'كل الأوامر الخمسة تقرأ `$t0` فقط ولا يوجد أي أمر يغيّر `$t0` إطلاقاً. الكتابة في `$t3` مرتين متتاليتين تتم بالترتيب الطبيعي داخل WB ولا تسبب أي Data Hazard هنا.',
        },
      ],
      final: 'Sequence 1 → Must stall (Load-Use); Sequence 2 → Forwarding only (0 stalls); Sequence 3 → Neither.',
      trap: 'لا تنخدع بتكرار الكتابة في `$t3` في Sequence 3 فطالما لا يوجد أمر لاحق يقرأ القيمة القديمة قبل كتابتها فلا يوجد Data Hazard في MIPS.',
    },

    /* ==================== COMMON MISTAKES ==================== */
    {
      kind: 'callout',
      tone: 'trap',
      title: 'Common Mistakes',
      body: '',
      items: [
        'الظن إن Forwarding يحل كل Data Hazards بدون انتظار بينما حالة Load-Use تحتاج دايماً `1 cycle` فقاعة لأن `lw` تنتج بياناتها بعد MEM فقط.',
        'الخلط بين Structural Hazard و Data Hazard فالأول تصادم على وحدة هاردوير بينما الثاني اعتماد على قيمة سجل لسه ما جهزتش.',
        'افتراض إن Predict-Not-Taken يضيف دورة انتظار مع كل branch بينما تكلفته `0 cycles` لو لم يقفز ويمسح دورة واحدة فقط لو قفز.',
        'إعادة ترتيب أوامر معتمدة على بعضها أثناء Code Scheduling مع إن الأمر المنقول بعد `lw` لازم يكون مستقلاً تماماً.',
      ],
    },
  ],
  keyTakeaways: [
    'تنقسم عوائق الـ Pipeline إلى ثلاث فئات أساسية هي Structural و Data و Control Hazards بوضوح.',
    'الـ Structural Hazards تختفي في MIPS بفصل Instruction Memory عن Data Memory وتقسيم دورة Register File بين WB و ID.',
    'الـ Forwarding يمرر النتائج للأمام في الزمن فقط فيحل تبعيات ALU-to-ALU بعدد `0 cycles` انتظار.',
    'حالة Load-Use تحدث عندما يلي أمر `lw` مستهلك فوري لقيمته وتفرض فقاعة انتظار واحدة `1 cycle` مع Forwarding من MEM.',
    'إعادة ترتيب الكود Code Scheduling تنقل أمراً مستقلاً بعد `lw` فتنزل زمن المثال القياسي من `13 cycles` إلى `11 cycles` بسهولة.',
    'حلول Control Hazards في §4.5 هي Stall on Branch و Predict-Not-Taken و Dynamic Prediction بجدول تاريخ و Delayed Branch بملء خانة التأخير.',
  ],
  quiz: [
    {
      id: 'c404-q1',
      topic: 'ch4-pipelining',
      difficulty: 'easy',
      type: 'mcq',
      prompt:
        'A processor with a single unified memory faces a conflict in CC4 when lw is in MEM while a fourth instruction is in IF. What hazard class is this, and how does MIPS prevent it?',
      options: [
        'Data Hazard — prevented by hardware Forwarding paths',
        'Structural Hazard — prevented by separate Instruction and Data Memories',
        'Control Hazard — prevented by Predict-Not-Taken',
        'Load-Use Hazard — prevented by Software Code Scheduling',
      ],
      answer: 1,
      explanation:
        'التصادم هنا على نفس وحدة الهاردوير وهي الذاكرة في نفس الدورة فده Structural Hazard ويحله MIPS بفصل I-Mem عن D-Mem تماماً.',
    },
    {
      id: 'c404-q2',
      topic: 'ch4-pipelining',
      difficulty: 'easy',
      type: 'truefalse',
      prompt:
        'Hardware Forwarding can completely eliminate the stall cycle needed when an arithmetic instruction immediately uses the register loaded by a preceding lw instruction.',
      answer: 'False',
      explanation:
        'أمر `lw` لا يجهز البيانات إلا بنهاية MEM في `CC4` فلا يمكن تمريرها للخلف زمنياً. لذلك نحتاج فقاعة `1 cycle` مع Forwarding بعدها.',
    },
    {
      id: 'c404-q3',
      topic: 'ch4-pipelining',
      difficulty: 'medium',
      type: 'numeric',
      prompt:
        'In the §4.5 Code Scheduling example (a = b + e; c = b + f;), how many total clock cycles does the scheduled 7-instruction sequence take on a 5-stage pipeline with Forwarding?',
      answer: 11,
      tolerance: 0,
      unit: 'cycles',
      expectFormat: 'decimal',
      diagnoseWrong: [
        {
          value: 13,
          tolerance: 0,
          message: 'القيمة 13 دورة هي الزمن قبل إعادة الترتيب مع فقاعتي Load-Use.',
        },
      ],
      explanation:
        'بعد نقل `lw $t4, 8($t0)` للأمام تختفي الفقاعتان فتعمل السبعة أوامر بدون انتظار في `5 + 7 - 1 = 11` دورة بالضبط.',
    },
    {
      id: 'c404-q4',
      topic: 'ch4-pipelining',
      difficulty: 'easy',
      type: 'truefalse',
      prompt:
        'Forwarding can only pass a computed value strictly forward in time — from the end of a producing stage to the start of a later clock cycle.',
      answer: 'True',
      explanation:
        'الـ Forwarding ينقل الإشارة في نفس اتجاه الزمن فقط من نهاية مرحلة منتجة في دورة إلى بداية مرحلة مستقبلة في دورة لاحقة.',
    },
    {
      id: 'c404-q5',
      topic: 'ch4-pipelining',
      difficulty: 'medium',
      type: 'numeric',
      prompt:
        'A program has 20% branch instructions. On a 5-stage pipeline that resolves branches in ID, always stalls 1 cycle on every branch, and has no other hazards, what is the resulting CPI?',
      answer: 1.2,
      tolerance: 0.01,
      unit: 'CPI',
      expectFormat: 'decimal',
      diagnoseWrong: [
        {
          value: 0.2,
          tolerance: 0.01,
          message: 'القيمة 0.2 هي دورات الانتظار الإضافية فقط — اجمعها على الأساس المثالي 1 ليصبح CPI = 1.2.',
        },
      ],
      explanation:
        'نجمع الـ CPI الأساسي وهو `1` مع متوسط دورات انتظار الـ branch وهو `0.20 × 1` فيطلع `CPI = 1.2` بالضبط.',
    },
    {
      id: 'c404-q6',
      topic: 'ch4-pipelining',
      difficulty: 'medium',
      type: 'mcq',
      prompt:
        'Under Static Predict-Not-Taken (with branches resolved in the ID stage), what happens when a branch turns out to be taken?',
      options: [
        'Execution continues from PC + 4 with zero penalty',
        'Both the branch and the preceding ALU instruction are re-executed',
        'The sequentially fetched instruction at PC + 4 is flushed, costing 1 stall cycle, and the target is fetched next',
        'The processor halts until the compiler inserts a NOP instruction',
      ],
      answer: 2,
      explanation:
        'عندما يقفز الـ branch ويكون التوقع خطأ يتم مسح الأمر التالي الذي جُلب من `PC + 4` بتكلفة `1 cycle` ثم جلب أمر الهدف فوراً.',
    },
    {
      id: 'c404-q7',
      topic: 'ch4-pipelining',
      difficulty: 'medium',
      type: 'truefalse',
      prompt:
        'With Predict-Not-Taken, every branch instruction incurs a 1-cycle stall penalty even when the branch is not taken.',
      answer: 'False',
      explanation:
        'عندما لا يقفز الـ branch يكون التوقع صحيحاً ويكمل الأمر الجاهز عند `PC + 4` بتكلفة `0 cycles` بدون أي فقاعة.',
    },
    {
      id: 'c404-q8',
      topic: 'ch4-pipelining',
      difficulty: 'medium',
      type: 'truefalse',
      prompt:
        'In a Delayed Branch design, the instruction placed in the branch delay slot immediately after the branch always executes regardless of whether the branch is taken.',
      answer: 'True',
      explanation:
        'في Delayed Branch يتنفذ الأمر داخل خانة التأخير دايماً بغض النظر عن قرار الـ branch لذلك يضع الـ Compiler فيها أمراً آمناً ومستقلاً.',
    },
  ],
}
