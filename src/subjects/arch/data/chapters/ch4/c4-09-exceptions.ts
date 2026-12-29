import type { Lesson } from '../../../types'

export const lessonC409: Lesson = {
  id: 'c4-09-exceptions',
  chapter: 4,
  order: 10,
  title: 'Exceptions & Interrupts in a Pipelined Processor (§4.9)',
  titleEn: 'Exceptions & Interrupts in a Pipelined Processor (§4.9)',
  summary:
    'كيف يتعامل معالج MIPS الـ Pipelined مع الأحداث غير المتوقعة (§4.9): الفرق بين Exception و Interrupt (جدول صـ 326)، سجلات **`EPC`** و **`Cause`** مقابل **Vectored Interrupts** وعنوان نظام التشغيل **`0x80000180`**، التعامل مع الـ Exception كـ Control Hazard بـ **`IF.Flush`, `ID.Flush`, `EX.Flush`** (Fig. 4.66–4.67)، أولوية الاستثناءات المتزامنة، و Precise vs. Imprecise Exceptions.',
  minutes: 20,
  difficulty: 'medium',
  topic: 'ch4-exceptions',
  sections: [
    { section: '§4.9', pages: 'pp. 325–331', note: 'Exceptions vs Interrupts, EPC & Cause Registers, Vectored Interrupts, Pipelined Flushing (Fig. 4.66–4.67) & Precise/Imprecise Exceptions' },
  ],
  examBadges: ['P&H §4.9 Table p. 326', 'P&H Fig. 4.66–4.67', '0x80000180 & EPC'],
  anchors: [
    { id: 'c409-map', label: 'Lesson Map' },
    { id: 'c409-terminology', label: 'Exceptions vs. Interrupts' },
    { id: 'c409-mips-hw', label: 'EPC, Cause & Vectored Interrupts' },
    { id: 'c409-pipe-flush', label: 'Flushing in a Pipeline (Fig. 4.66)' },
    { id: 'c409-multi-precise', label: 'Simultaneous & Precise Exceptions' },
    { id: 'c409-example', label: 'Worked Overflow Trace (Fig. 4.67)' },
  ],
  blocks: [
    {
      kind: 'mindmap',
      id: 'c409-map',
      title: 'Lesson Map: Exceptions & Interrupts in Pipelining (§4.9)',
      subtitle: 'Stopping an offending instruction midstream while preserving sequential program semantics',
      root: {
        id: 'c409-root',
        label: 'Exceptions (§4.9)',
        sublabel: 'Another Form of Control Hazard',
        tone: 'rose',
        children: [
          { id: 'c409-m1', label: '1. Exception vs Interrupt', sublabel: 'Internal vs External (p. 326)', tone: 'blue' },
          { id: 'c409-m2', label: '2. MIPS HW Support', sublabel: 'EPC · Cause · 0x80000180', tone: 'violet' },
          { id: 'c409-m3', label: '3. Pipelined Flushing', sublabel: 'IF/ID/EX.Flush · Complete MEM/WB', tone: 'rose' },
          { id: 'c409-m4', label: '4. Precise vs Imprecise', sublabel: 'Earliest Instruction Wins', tone: 'emerald' },
        ],
      },
    },

    /* ==================== PART 1: EXCEPTIONS VS INTERRUPTS ==================== */
    {
      kind: 'concept',
      id: 'c409-terminology',
      badge: '§4.9 · pp. 325–326',
      title: 'Exceptions vs. Interrupts (MIPS Terminology)',
      titleEn: 'Exceptions vs. Interrupts (MIPS Terminology)',
      intuition:
        'الـ Branch و Jump تغييرات **مقصودة ومخططة** في مسار البرنامج. أما الـ **Exceptions** و **Interrupts** فهي أحداث **غير مخططة (Unscheduled)** توقف التدفق الطبيعي وتنقل التحكم لنظام التشغيل (OS). في MIPS التمييز بسيط وواضح حسب مصدر الحدث:',
      points: [
        '**Exception (استثناء — داخلي Internal):** حدث ينشأ **داخل المعالج** بسبب تنفيذ تعليمة معينة، مثل **Arithmetic Overflow** (في `EX`)، **Undefined Opcode** (في `ID`)، أو **System Call** لطلب خدمة من الـ OS.',
        '**Interrupt (مقاطعة — خارجي External):** إشارة تأتي من **خارج المعالج** (من أجهزة الـ I/O زي الكيبورد أو الشبكة أو التايمر). *(ملاحظة: بعض المعماريات زي Intel x86 بتسمّي الكل Interrupt).*',
        '**Hardware Malfunction:** قد يُصنف Exception أو Interrupt حسب مكان العطل (داخلي أم خارجي).',
      ],
      keyTerms: [
        { term: 'Exception', meaning: 'تغيير غير مجدول في مسار التنفيذ ينشأ داخل الـ CPU (مثل Overflow أو Undefined Instruction).' },
        { term: 'Interrupt', meaning: 'استثناء ينشأ من **خارج المعالج** (مثل طلب جهاز I/O).' },
      ],
    },
    {
      kind: 'table',
      title: 'Official MIPS Exception vs. Interrupt Classification (P&H §4.9, p. 326)',
      headers: ['Type of Event', 'Origin (From Where?)', 'MIPS Terminology', 'Typical Detection Stage'],
      ltrColumns: [0, 1, 2, 3],
      rows: [
        ['I/O device request', 'External', '**Interrupt**', 'Asynchronous (between instructions)'],
        ['Invoke OS from user program (`syscall`)', 'Internal', '**Exception**', 'ID / EX stage'],
        ['Arithmetic overflow (`add`, `sub`, `addi`)', 'Internal', '**Exception**', '**EX stage** (ALU Overflow)'],
        ['Using an undefined instruction', 'Internal', '**Exception**', '**ID stage** (Control Decode)'],
        ['Hardware malfunctions', 'Either', '**Exception or Interrupt**', 'Any stage'],
      ],
    },

    /* ==================== PART 2: EPC, CAUSE & VECTORED INTERRUPTS ==================== */
    {
      kind: 'concept',
      id: 'c409-mips-hw',
      badge: '§4.9 · pp. 326–327',
      title: 'How MIPS Handles Exceptions: EPC, Cause Register & Vectored Interrupts',
      titleEn: 'EPC, Cause Register & Vectored Interrupts',
      intuition:
        'عشان نظام التشغيل يعرف يعالج المشكلة (ويعرف يكمّل البرنامج أو ينهيه)، محتاج من الهاردوير إجابة سؤالين: **«أنهي تعليمة عملت المشكلة؟»** و **«إيه سبب المشكلة؟»**.',
      points: [
        '**سجل `EPC` (Exception Program Counter — 32-bit):** يحفظ عنوان التعليمة المسببة للـ Exception. *(ملاحظة هامة صـ 328: في الهاردوير الفعلي لـ MIPS بيتحفظ `PC + 4`، فأول حاجة يعملها كود نظام التشغيل إنه يطرح `4` من `EPC` عشان يجيب عنوان التعليمة بالضبط!)*',
        '**الطريقة 1 — سجل `Cause` + عنوان ثابت (المستخدمة في MIPS):** كل الاستثناءات بتقفز لنقطة دخول واحدة ثابتة في نظام التشغيل هي **`0x80000180`**، والهاردوير يكتب كود السبب داخل حقل 5-bit في سجل **`Cause`** (مثلًا **`10`** لتعليمة غير معرفة Undefined، و **`12`** لـ Arithmetic Overflow) عشان الـ OS يقرأه ويتصرف.',
        '**الطريقة 2 — Vectored Interrupts:** بدل ما الـ OS يقرأ سجل `Cause`، عنوان القفز نفسه بيتحدد تلقائيًا حسب نوع الاستثناء (مثلًا `0x80000000` لـ Undefined Instruction و `0x80000180` لـ Arithmetic Overflow — مفصولين بـ `32 bytes` = 8 تعليمات).',
      ],
    },

    /* ==================== PART 3: PIPELINED EXCEPTION FLUSHING ==================== */
    {
      kind: 'concept',
      id: 'c409-pipe-flush',
      badge: '§4.9 · pp. 327–330 (Fig. 4.66)',
      title: 'Exceptions in a Pipelined Datapath: Treating Exceptions as Control Hazards',
      titleEn: 'Handling Exceptions in a 5-Stage Pipeline',
      intuition:
        'في الـ Pipeline في 5 تعليمات شغالة مع بعض؛ لو حصل Overflow في تعليمة `add $1, $2, $1` في مرحلة `EX`، لازم نوقفها فورًا قبل ما تبوّظ `$1`، نسيب التعليمات **الأقدم** منها تخلص بأمان، ونمسح التعليمات **الأحدث** اللي دخلت بعدها!',
      points: [
        '**1. إكمال التعليمات الأقدم (`MEM` و `WB`):** التعليمات اللي قبل `add` (الموجودة في `MEM` و `WB`) تكمّل وتكتب نواتجها طبيعيًا كأن البرنامج ماشي بالتسلسل.',
        '**2. إيقاف التعليمة المسببة في `EX` (`EX.Flush`):** نضيف Mux يصفر خطوط التحكم الخارجة من `EX` لـ `EX/MEM` (`RegWrite = 0`, `MemWrite = 0`) عشان `add` **ماتكتبش في `$1`** وتسيب قيمته الأصلية سليمة للـ Debugger/OS!',
        '**3. مسح التعليمات الأحدث (`ID.Flush` و `IF.Flush`):** نعمل OR لإشارة **`ID.Flush`** مع إشارة الـ Stall في `ID` لتصفير `ID/EX`، ونفعّل **`IF.Flush`** لتصفير `IF/ID` (تحويلهم لـ bubbles/nops).',
        '**4. التحويل لنظام التشغيل:** نضيف مدخل جديد على الـ PC Mux بقيمة **`0x80000180`**، ونحفظ `PC + 4` في `EPC` ونكتب كود السبب (`12`) في `Cause` — ففي الدورة التالية مباشرة يبدأ جلب أول تعليمة من الـ OS Handler!',
      ],
    },
    {
      kind: 'diagram',
      variant: 'exception-pipeline',
      title: 'Pipelined Exception Snapshot: Overflow in EX (Clock 6 → Clock 7, P&H Fig. 4.66–4.67)',
      caption: 'في `Clock 6`: `and` و `or` (الأقدم) يكملون، `add` تُمنع من الكتابة بـ `EX.Flush`، و `slt` و `lw` (الأحدث) يُمسحون بـ `ID.Flush` و `IF.Flush`، ويُحفظ `0x50` في `EPC` و `12` في `Cause` ويقفز `PC` إلى `0x80000180`.',
    },

    /* ==================== PART 4: MULTIPLE & PRECISE EXCEPTIONS ==================== */
    {
      kind: 'concept',
      id: 'c409-multi-precise',
      badge: '§4.9 · p. 331',
      title: 'Multiple Simultaneous Exceptions & Precise vs. Imprecise Exceptions',
      titleEn: 'Multiple Simultaneous Exceptions & Precise vs. Imprecise Exceptions',
      intuition:
        'ماذا لو حصل استثناءان في **نفس دورة الساعة بالضبط** (مثلاً تعليمة أقدم في `EX` عملت Arithmetic Overflow، وفي نفس الدورة تعليمة أحدث منها في `ID` طلعت Undefined Opcode)؟',
      points: [
        '**قاعدة الأولوية (Program Order):** الهاردوير يرتب الاستثناءات المتزامنة ويخدم **التعليمة الأقدم في ترتيب البرنامج أولًا** (المرحلة الأبعد يمينًا في الـ Pipeline: `MEM` قبل `EX` قبل `ID` قبل `IF`)، لأن مسح التعليمات الأحدث قد يلغي الاستثناء الأحدث أصلًا (أو يُعاد تنفيذها بعدين).',
        '**Precise Exceptions (الاستثناءات الدقيقة):** كل التعليمات قبل التعليمة المسببة تكتمل 100%، والتعليمة المسببة وكل ما بعدها لم تغيّر حالة المعالج، و `EPC` يشير بدقة للتعليمة المسببة — وده ضروري جدًا لإعادة التشغيل في **Page Faults (Chapter 5)**!',
        '**Imprecise Exceptions (الاستثناءات غير الدقيقة):** في بعض المعالجات السريعة جدًا (Superscalar / Out-of-Order)، ربط الاستثناء بالتعليمة الدقيقة مكلف، فيُسمح أحيانًا بحفظ `PC` تقريبي (لا يساوي التعليمة المسببة بالضبط) — لكن ده بيصعّب استكمال البرنامج ويخلي الـ OS ينهيه فقط.',
      ],
    },

    /* ==================== WORKED EXAMPLE: FIG. 4.67 ==================== */
    {
      kind: 'example',
      id: 'c409-example',
      title: 'Worked Example: Arithmetic Overflow in Pipelined Execution (P&H Fig. 4.67)',
      source: 'P&H 5th Ed §4.9 Example (pp. 328–330)',
      prompt:
        'Given the instruction sequence below, assume an **arithmetic overflow** occurs during `add $1, $2, $1` at address `0x4C`, and the OS exception handler starts at `0x80000180` (`sw $26, 1000($0)`). Trace what happens in Clock 6 and Clock 7, including exact values of `EPC`, `Cause`, and `PC`.',
      code: `0x40: sub $11, $2, $4
0x44: and $12, $2, $5
0x48: or  $13, $2, $6
0x4C: add $1,  $2, $1   # <-- Arithmetic Overflow in EX (Clock 6)!
0x50: slt $15, $6, $7
0x54: lw  $16, 50($7)`,
      language: 'mips',
      steps: [
        {
          title: 'Clock 6 (Detection in EX): Pipeline State & Hardware Actions',
          detail:
            'في `Clock 6`: `and` في `WB` و `or` في `MEM` (يكملان بأمان). تعليمة `add` في `EX` تكتشف Overflow! فورًا يفعّل الـ Control ثلاث إشارات مسح (`EX.Flush`, `ID.Flush`, `IF.Flush`)، يكتب **`Cause = 12`**، يحفظ **`EPC = 0x4C + 4 = 0x50`**، ويجبر `PC` على **`0x80000180`**.',
        },
        {
          title: 'Clock 7 (Handler Fetch): Bubbles Enter Pipeline & OS Starts',
          detail:
            'في `Clock 7`: تتحول `add` و `slt` و `lw` إلى **3 bubbles (`nop`)** داخل `EX/MEM` و `ID/EX` و `IF/ID` (فـ `$1` لا يتغير أبدًا!)، وتكمّل `or` كتابتها في `WB`، بينما مرحلة `IF` تجلب `sw $26, 1000($0)` من `0x80000180`!',
          pipeline: {
            cycles: 8,
            highlightCycles: [6, 7],
            rows: [
              { instr: '0x44 and $12,$2,$5', cells: ['', 'IF', 'ID', 'EX', 'MEM', 'WB', '', ''], note: 'Completes CC6' },
              { instr: '0x48 or  $13,$2,$6', cells: ['', '', 'IF', 'ID', 'EX', 'MEM', 'WB', ''], note: 'Completes CC7' },
              { instr: '0x4C add $1,$2,$1', cells: ['', '', '', 'IF', 'ID', 'EX', 'flush', ''], note: 'Overflow → EX.Flush' },
              { instr: '0x50 slt $15,$6,$7', cells: ['', '', '', '', 'IF', 'ID', 'flush', ''], note: 'ID.Flush' },
              { instr: '0x54 lw  $16,50($7)', cells: ['', '', '', '', '', 'IF', 'flush', ''], note: 'IF.Flush' },
              { instr: '80000180 sw $26,...', cells: ['', '', '', '', '', '', 'IF', 'ID'], note: 'OS Handler CC7!' },
            ],
          },
        },
      ],
      final: '`EPC = 0x50` (OS يطرح 4 ليحصل على `0x4C`) · `Cause = 12` · `PC ← 0x80000180` · `and`/`or` يكتملان · `add`/`slt`/`lw` تُمسح بـ `EX/ID/IF.Flush`.',
      trap: 'انتبه: لما الـ OS يقرأ `EPC` هيلاقي `0x50` (`0x4C + 4`)، فلو نسيت طرح 4 هتشاور على `slt` بدل `add`!',
    },
    {
      kind: 'check',
      question: 'Suppose in the same clock cycle, an older instruction in EX triggers Arithmetic Overflow while a younger instruction in ID triggers Undefined Opcode. Which exception must MIPS service first, and why?',
      answer: 'يخدم **Arithmetic Overflow (في EX)** أولًا! لأن في الـ Pipeline نرتب الاستثناءات حسب ترتيب البرنامج ونخدم **التعليمة الأقدم** أولًا (للحفاظ على **Precise Exceptions**، حيث قد لا تُنفذ التعليمة الأحدث أصلًا بعد معالجة الأولى).',
      hint: 'أيهما أقدم في ترتيب البرنامج: التعليمة اللي وصلت `EX` أم التعليمة اللي لسه في `ID`؟',
    },
  ],
  keyTakeaways: [
    'في MIPS: الـ **Exception** داخلي (Overflow, Undefined Opcode, Syscall)، والـ **Interrupt** خارجي (I/O Device Request).',
    'عند حدوث Exception في MIPS: يُحفظ `PC + 4` في **`EPC`**، ويُسجَّل كود السبب في **`Cause`** (`10` Undefined، `12` Overflow)، ويقفز المعالج إلى **`0x80000180`** (أو عنوان مخصص في **Vectored Interrupts**).',
    'في الـ Pipeline نعامل الـ Exception كـ Control Hazard: نكمل التعليمات الأقدم (`MEM`, `WB`) ونمسح المسببة وما بعدها بـ **`EX.Flush`, `ID.Flush`, `IF.Flush`** لمنع تعديل السجلات.',
    'عند تزامن عدة استثناءات في نفس الدورة نخدم **الأقدم في ترتيب البرنامج** أولًا لتحقيق **Precise Exceptions**.',
  ],
  quiz: [
    {
      id: 'c4-09-q1',
      topic: 'ch4-exceptions',
      difficulty: 'easy',
      type: 'mcq',
      prompt: 'According to MIPS terminology (P&H §4.9, p. 326), which of the following events is classified specifically as an **Interrupt** rather than an internal Exception?',
      options: [
        'Arithmetic overflow during `add`',
        'Executing an undefined instruction opcode',
        'An external I/O device request',
        'Invoking the operating system via a system call',
      ],
      answer: 'An external I/O device request',
      explanation: 'في مصطلحات MIPS، الـ **Interrupt** يُطلق خصيصًا على الحدث القادم من **خارج المعالج** (مثل طلب جهاز I/O)، بينما Overflow و Undefined Opcode و Syscall كلها Exceptions داخلية.',
      source: 'P&H §4.9 Table p. 326',
    },
    {
      id: 'c4-09-q2',
      topic: 'ch4-exceptions',
      difficulty: 'medium',
      type: 'mcq',
      prompt: 'In P&H Fig. 4.67, when `add $1, $2, $1` at address `0x4C` causes an arithmetic overflow in the EX stage, what exact hex value does the MIPS hardware store in `EPC`, and what value is forced into `PC`?',
      options: [
        'EPC = 0x50 (0x4C + 4; OS subtracts 4), PC = 0x80000180',
        'EPC = 0x48 (0x4C − 4), PC = 0x00400000',
        'EPC = 0x54 (0x4C + 8), PC = 0x80000000',
        'EPC = 0x80000180, PC = 0x4C',
      ],
      answer: 'EPC = 0x50 (0x4C + 4; OS subtracts 4), PC = 0x80000180',
      explanation: 'يحفظ الهاردوير `0x4C + 4 = 0x50` في `EPC` (فيطرح منها الـ OS قيمة 4 لمعرفة التعليمة `0x4C`)، ويحمل الـ PC بعنوان معالج الاستثناءات `0x80000180`.',
      source: 'P&H §4.9 Fig. 4.67 (pp. 328–330)',
    },
    {
      id: 'c4-09-q3',
      topic: 'ch4-exceptions',
      difficulty: 'medium',
      type: 'mcq',
      prompt: 'Why does the pipelined exception datapath (Fig. 4.66) assert `EX.Flush` when an `add` instruction overflows in the EX stage?',
      options: [
        'To prevent older instructions in MEM and WB from finishing',
        'To force the `add` instruction to write its overflowed result into `$1` faster',
        'To deassert `add`’s control signals (`RegWrite = 0`) so it does NOT clobber its destination register before the OS handles the exception',
        'To clear the `Cause` register to zero',
      ],
      answer: 'To deassert `add`’s control signals (`RegWrite = 0`) so it does NOT clobber its destination register before the OS handles the exception',
      explanation: 'تصفير خطوط التحكم بـ `EX.Flush` يمنع `add $1, $2, $1` من الكتابة فوق القيمة الأصلية في `$1` في `WB`، عشان يفضل المعالج في حالة دقيقة (Precise) ويمكن إعادة تشغيل التعليمة أو فحص `$1`.',
      source: 'P&H §4.9 p. 328',
    },
    {
      id: 'c4-09-q4',
      topic: 'ch4-exceptions',
      difficulty: 'medium',
      type: 'mcq',
      prompt: 'How do **Vectored Interrupts** differ from MIPS’s `Cause`-register exception mechanism?',
      options: [
        'Vectored interrupts do not need an EPC register',
        'Vectored interrupts cannot handle external I/O requests',
        'Vectored interrupts disable pipelining permanently',
        'In vectored interrupts, the exception cause directly selects a distinct handler entry address instead of jumping to one fixed address and decoding a Cause register',
      ],
      answer: 'In vectored interrupts, the exception cause directly selects a distinct handler entry address instead of jumping to one fixed address and decoding a Cause register',
      explanation: 'في Vectored Interrupts لكل سبب عنوان قفز مستقل (مثل `0x80000000` و `0x80000180`)، أما في MIPS فالعنوان ثابت (`0x80000180`) والـ OS يقرأ السبب من سجل `Cause` — والاثنان يحتاجان `EPC`!',
      source: 'P&H §4.9 p. 327',
    },
    {
      id: 'c4-09-q5',
      topic: 'ch4-exceptions',
      difficulty: 'easy',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'True',
      prompt: 'When two exceptions occur simultaneously in different stages of a pipelined processor, MIPS hardware prioritizes the exception belonging to the **earliest instruction in program order**.',
      explanation: 'صحيح! لكي يبدو التنفيذ متسلسلًا ودقيقًا (Precise)، نخدم دائمًا التعليمة الأقدم في ترتيب البرنامج أولًا.',
      source: 'P&H §4.9 p. 331',
    },
    {
      id: 'c4-09-q6',
      topic: 'ch4-exceptions',
      difficulty: 'easy',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'False',
      prompt: 'When an overflow exception occurs in the EX stage of Clock 6, instructions that were already ahead of the offending instruction in the MEM and WB stages are also flushed.',
      explanation: 'خطأ! التعليمات الأقدم الموجودة في `MEM` و `WB` (مثل `and` و `or` في Fig. 4.67) **تكتمل وتكتب نواتجها بأمان**؛ الذي يُمسح هو التعليمة المسببة (`EX`) والأحدث منها (`ID`, `IF`) فقط.',
      source: 'P&H §4.9 Fig. 4.67',
    },
  ],
}
