import type { Lesson } from '../../../types'

export const lessonC402: Lesson = {
  id: 'c4-02-single-cycle-datapath',
  chapter: 4,
  order: 2,
  title: 'Single-Cycle Datapath (Black Data Lines Only)',
  titleEn: 'Single-Cycle Datapath (Black Data Lines Only)',
  summary:
    'نبني هنا Single-Cycle Datapath بالخطوط السوداء فقط خطوة بخطوة من جلب التعليمة لحد دمج كل العائلات بأربع Data Muxes. بعدها نحلل قرارات التصميم الهندسية ونحسب Critical Path وزمن الدورة لكل نوع تعليمة.',
  minutes: 25,
  difficulty: 'exam',
  topic: 'ch4-datapath',
  sections: [
    {
      section: '§4.3',
      pages: 'pp. 251–258',
      note: 'Step-by-step single-cycle datapath construction (black data lines only), 4 data muxes & timing',
    },
  ],
  examBadges: ['Final 2017 Q1', 'Final 2009 Q3 (Partial)', 'P&H Ex 4.7'],
  anchors: [
    { id: 'c402-goals', label: 'Learning Goals' },
    { id: 'c402-map', label: 'Lesson Map' },
    { id: 'c402-fetch', label: 'Step 1: Fetch' },
    { id: 'c402-rtype', label: 'Step 2: R-Type' },
    { id: 'c402-mem', label: 'Step 3: Load & Store' },
    { id: 'c402-branch', label: 'Step 4: Branch (beq)' },
    { id: 'c402-combined', label: 'Step 5: Combined Datapath' },
    { id: 'c402-interactive', label: 'Interactive Datapath Tracer' },
    { id: 'c402-recipe', label: 'Exam Recipe' },
    { id: 'c402-2017-q1', label: 'Example 1: Shift Left 2' },
    { id: 'c402-2009-q3', label: 'Example 2: Next-PC Muxes' },
    { id: 'c402-ex47', label: 'Example 3: Critical Path' },
  ],
  blocks: [
    {
      kind: 'callout',
      id: 'c402-goals',
      tone: 'principle',
      title: "What you'll be able to do",
      body: 'في الدرس ده نبني Single-Cycle Datapath بالخطوط السوداء فقط بدون أي إشارات تحكم زرقاء، وبعده هتقدر:',
      items: [
        'تبني Datapath خطوة بخطوة لكل عائلة تعليمات وتتابع كل سلك و Bit-Slice ثابت في الرسمة.',
        'تسمّي الـ 4 Black Data Muxes بوظيفتها وتفسّر سبب فصل الذاكرتين ووجود تلات وحدات جمع.',
        'تحل أسئلة النقد الهندسي للبلوكات وتحسب Critical Path لأي تعليمة بدقة كاملة.',
      ],
    },
    {
      kind: 'mindmap',
      id: 'c402-map',
      title: 'Lesson Map: Single-Cycle Datapath (§4.3 Black Lines Only)',
      subtitle: 'Build each instruction class, merge with 4 data muxes, then analyze timing',
      root: {
        id: 'c402-root',
        label: 'Single-Cycle Datapath',
        tone: 'blue',
        children: [
          {
            id: 'c402-m1',
            label: 'Fetch & R-Format',
            sublabel: 'PC, I-Mem, +4 Adder, Reg File, ALU',
            tone: 'emerald',
          },
          {
            id: 'c402-m2',
            label: 'Load, Store & Branch',
            sublabel: 'Sign-Extend, D-Mem, Shift Left 2, Branch Adder',
            tone: 'amber',
          },
          {
            id: 'c402-m3',
            label: '4 Black Data Muxes',
            sublabel: 'Write Reg · ALU In2 · Write Data · Next PC',
            tone: 'violet',
          },
          {
            id: 'c402-m4',
            label: 'Critique & Critical Path',
            sublabel: 'Block trade-offs · Parallel latency sums',
            tone: 'rose',
          },
        ],
      },
    },
    {
      kind: 'concept',
      id: 'c402-fetch',
      badge: '§4.3 · Step 1: Fetch (Figs 4.5–4.6)',
      title: 'Step 1: Instruction Fetch & the Dedicated +4 Adder',
      titleEn: 'Step 1: Instruction Fetch & the Dedicated +4 Adder',
      intuition:
        'تخيّل ورشة فيها عامل واحد لازم يخلّص طلب كامل في دقيقة، وممنوع يستخدم نفس الآلة مرتين في نفس الدقيقة. ده قانون Single-Cycle الأساسي: أي وحدة مطلوبة مرتين في نفس الدورة لازم تتكرر.',
      points: [
        '**PC** هو سجل بعرض `32 bits` يحفظ عنوان التعليمة الحالية ويتحدّث في نهاية كل Clock Cycle.',
        '**Instruction Memory** تستقبل عنوان PC وتخرج التعليمة الكاملة `Instruction[31:0]` للقراءة فقط.',
        'نضيف **Dedicated +4 Adder** لحساب `PC + 4` لأن كل تعليمة طولها `4 bytes` والـ ALU مشغول بحسابات التعليمة.',
      ],
    },
    {
      kind: 'concept',
      id: 'c402-rtype',
      badge: '§4.3 · Step 2: R-Type (Fig 4.7)',
      title: 'Step 2: R-Type Hardware — Register File & Main ALU',
      titleEn: 'Step 2: R-Type Hardware — Register File & Main ALU',
      intuition:
        'تعليمة مثل `add $t1, $t2, $t3` تحتاج تقرأ قيمتين في وقت واحد وتجمعهم وتخزّن الناتج في سجل تالت. علشان كده نبني Register File ببوابتين قراءة وبوابة كتابة، ونوصّله مباشرة بالـ ALU.',
      points: [
        '**Register File** يضم 32 سجل بعرض `32 bits` وله بوابتين قراءة Read register 1 و Read register 2 وبوابة كتابة واحدة.',
        'مداخل أرقام السجلات عرضها `5 bits` لاختيار واحد من 32 سجل، بينما خطوط البيانات عرضها `32 bits` دائمًا.',
        'التوصيل ثابت بدون فك تشفير إضافي: `[25:21]` يغذي Read register 1 و `[20:16]` يغذي Read register 2 مباشرة.',
        'الـ **ALU** يأخذ القيمتين ويخرج ناتج بعرض `32 bits` مع مخرج `Zero` بعرض `1 bit` يصبح 1 لما الناتج يكون صفر.',
      ],
    },
    {
      kind: 'check',
      question: 'Why does the single-cycle MIPS datapath include a dedicated +4 Adder instead of using the main ALU to compute PC + 4?',
      answer: 'لأن قاعدة Single-Cycle تمنع استخدام أي وحدة هاردوير مرتين في نفس الدورة، والـ ALU الرئيسي مشغول أصلًا بتنفيذ التعليمة الحالية.',
      hint: 'افتكر ماذا يفعل الـ ALU أثناء تنفيذ تعليمة حسابية أو تعليمة ذاكرة في نفس الدورة.',
    },
    {
      kind: 'concept',
      id: 'c402-mem',
      badge: '§4.3 · Step 3: Load & Store (Fig 4.8)',
      title: 'Step 3: Load & Store — Sign-Extend & Separate Data Memory',
      titleEn: 'Step 3: Load & Store — Sign-Extend & Separate Data Memory',
      intuition:
        'تعليمة `lw` بتحتاج تقرأ أمر الشغل من رف التعليمات وكمان تجيب الكرتونة من مخزن البيانات في نفس اللحظة. علشان كده لازم يكون عندنا مخزنين منفصلين تمامًا.',
      points: [
        '**Sign-Extend** يأخذ `Instruction[15:0]` بعرض `16 bits` ويكرر بت الإشارة في الخانات العليا ليخرج رقم `32-bit` صحيح الإشارة.',
        'في `lw` و `sw` يجمع ALU قيمة سجل الأساس `rs` مع الإزاحة الموسّعة لحساب عنوان الذاكرة الفعلي.',
        '**Data Memory** تستقبل العنوان من ALU، وفي `sw` تأخذ بيانات الكتابة من Read data 2، وفي `lw` تخرج الكلمة المقروءة.',
        '**فصل Instruction Memory عن Data Memory إجباري** لأن `lw` و `sw` تحتاج قراءة التعليمة والوصول للبيانات في نفس الدورة.',
      ],
      keyTerms: [
        {
          term: 'Sign-Extend Unit',
          meaning: 'وحدة Combinational توسّع الإزاحة من `16 bits` إلى `32 bits` بتكرار بت الإشارة رقم 15 لحفظ الأعداد السالبة.',
          example: '0xFFFC (-4 in 16-bit) -> 0xFFFFFFFC (-4 in 32-bit)',
        },
        {
          term: 'Separate I-Mem & D-Mem',
          meaning: 'فصل ذاكرة التعليمات عن ذاكرة البيانات لمنع تعارض الاستخدام المزدوج في دورة Single-Cycle واحدة.',
          example: 'lw reads Instruction Memory AND Data Memory in the same cycle',
        },
      ],
    },
    {
      kind: 'concept',
      id: 'c402-branch',
      badge: '§4.3 · Step 4: Branch (Fig 4.9)',
      title: 'Step 4: Branch (beq) — Shift Left 2 & Dedicated Branch Adder',
      titleEn: 'Step 4: Branch (beq) — Shift Left 2 & Dedicated Branch Adder',
      intuition:
        'في تعليمة `beq` يعمل المعالج على خطّين متوازيين في نفس اللحظة: الـ ALU يختبر التساوي، بينما جامع تالت يحسب عنوان القفز عشان القرار يكون جاهز قبل نهاية الدورة.',
      points: [
        'الـ ALU يطرح `rs - rt` وإذا كان الناتج صفر يصبح مخرج `Zero` مساويًا 1 ويكون التفرّع **Taken** الآن.',
        'الأساس لحساب Branch Target Address في MIPS هو `PC + 4` الجاهز أصلًا من جامع الخطوة الأولى.',
        'وحدة **Shift Left 2** توصيل أسلاك فقط تضيف `00` يمينًا بصفر بوابات وتأخير لتحويل word offset إلى byte offset.',
        '**Branch Adder** جامع تالت مخصص يجمع `PC + 4` مع الإزاحة المزاحة، لأن الـ ALU مشغول بالمقارنة والجامع الأول مشغول بـ `PC + 4` بالفعل.',
      ],
      keyTerms: [
        {
          term: 'Shift Left 2',
          meaning: 'توصيل أسلاك ثابت يزيح الإشارة خانتين لليسار ويضيف `00` بدون بوابات منطقية، فيضرب الإزاحة في 4 ويزيد مدى التفرّع `4×` بسهولة.',
          example: '±32 KB without shift -> ±128 KB with Shift Left 2',
        },
      ],
    },
    {
      kind: 'check',
      question: 'Why does the single-cycle MIPS datapath need THREE separate addition units (+4 Adder, Branch Adder, and main ALU)?',
      answer: 'لأن تعليمة `beq` تستخدم الوحدات التلاتة بالتوازي في نفس الدورة: الأول لحساب `PC + 4` والتاني لحساب Branch Target والـ ALU لطرح السجلين ومقارنتهما.',
      hint: 'عدّ عمليات الجمع والطرح اللي بتحصل معًا أثناء تنفيذ `beq` في دورة واحدة.',
    },
    {
      kind: 'concept',
      id: 'c402-combined',
      badge: '§4.3 · Step 5: Combined Datapath (Fig 4.11)',
      title: 'Step 5: Merging All Classes with the 4 Black Data Multiplexors',
      titleEn: 'Step 5: Merging All Classes with the 4 Black Data Multiplexors',
      intuition:
        'لما ندمج مسارات كل العائلات في رسمة واحدة، بنلاقي أربع نقط يدخل عليها مصدرين بيانات مختلفين. كل نقطة تاخد Data Mux واحد نسمّيه بوظيفته على خطوط البيانات السوداء فقط.',
      points: [
        '**Write Register Mux** بعرض `5 bits` يختار رقم سجل الكتابة بين `[20:16]` للتحميل وبين `[15:11]` للعمليات الحسابية.',
        '**ALU 2nd Input Mux** بعرض `32 bits` يختار المدخل التاني للـ ALU بين Read data 2 وبين مخرج Sign-Extend.',
        '**Write Data Mux** بعرض `32 bits` يختار القيمة الراجعة لـ Register File بين ناتج ALU وبين Read data من Data Memory.',
        '**Next-PC Mux** بعرض `32 bits` يختار العنوان القادم للـ PC بين `PC + 4` وبين Branch Target Address.',
      ],
    },
    {
      kind: 'diagram',
      variant: 'datapath-single-cycle',
      title: 'Combined Single-Cycle Datapath — Black Data Lines & 4 Data Muxes (Fig 4.11 + Bit-Slices)',
      caption: 'تتبع كل سلك أسود من `Instruction[31:0]` ولاحظ مواقع الـ 4 Black Data Muxes التي تدمج R-type و `lw/sw` و `beq` في معالج واحد.',
    },
    {
      kind: 'table',
      title: 'All 4 Black Data Multiplexors Named Strictly by Data-Path Function',
      headers: ['Data Mux (Width)', 'Location', 'Source A', 'Source B', 'Which Class Picks Which'],
      ltrColumns: [0, 1, 2, 3, 4],
      rows: [
        ['1. Write Register Mux (5-bit)', 'Before Register File Write reg', '`[20:16]` (`rt`)', '`[15:11]` (`rd`)', '`lw` picks `rt`; R-type picks `rd`'],
        ['2. ALU 2nd Input Mux (32-bit)', 'Before ALU bottom input', 'Read data 2 (`rt`)', 'Sign-Extend(`Imm16`)', 'R-type & `beq` pick Read data 2; `lw`/`sw` pick Sign-Extend'],
        ['3. Write Data Mux (32-bit)', 'After D-Mem -> Register File', 'ALU Result', 'D-Mem Read data', 'R-type picks ALU Result; `lw` picks D-Mem Read data'],
        ['4. Next-PC Mux (32-bit)', 'Feeding PC input', '`PC + 4`', 'Branch Target Address', 'Taken `beq` picks Branch Target; others pick `PC + 4`'],
      ],
      note: 'لو أضفنا تعليمة القفز `j` نضيف مصدرًا ثالثًا للـ PC إما عبر Mux خامس أو بدمج الاتنين في 3-to-1 Mux واحد.',
    },
    {
      kind: 'table',
      title: 'Fixed Instruction Bit-Slice Wiring Reference',
      headers: ['Bit-Slice', 'Width', 'Field', 'Wired Directly To'],
      ltrColumns: [0, 1, 2, 3],
      rows: [
        ['`Instruction[25:21]`', '5 bits', '`rs`', 'Register File -> Read register 1 (always)'],
        ['`Instruction[20:16]`', '5 bits', '`rt`', 'Register File -> Read register 2 AND Write Register Mux Source A'],
        ['`Instruction[15:11]`', '5 bits', '`rd`', 'Write Register Mux Source B (R-type destination)'],
        ['`Instruction[15:0]`', '16 bits', 'immediate', 'Sign-Extend unit input (`lw`, `sw`, `beq`)'],
        ['`Instruction[25:0]`', '26 bits', 'target', 'Jump Shift Left 2 -> concatenated with `(PC+4)[31:28]`'],
      ],
      note: 'ثبات أماكن `rs` و `rt` في تشفير MIPS يسمح للهاردوير بقراءة السجلين فورًا بدون انتظار.',
    },
    {
      kind: 'interactive',
      id: 'c402-interactive',
      variant: 'interactive-datapath',
      title: 'Interactive Single-Cycle Datapath Tracer (Black Data Lines Only)',
      subtitle: 'Switch between R-type, lw, sw, and beq to watch every active block, bit-slice, and black data multiplexor',
    },
    {
      kind: 'check',
      question: 'How does the Write Register Mux differ from the Write Data Mux in both bit width and function?',
      answer: 'الـ Write Register Mux عرضه `5 bits` ويختار رقم سجل الكتابة بين `rt` و `rd` حسب التعليمة. أما Write Data Mux فعرضه `32 bits` ويختار القيمة نفسها بين ناتج ALU و Data Memory.',
      hint: 'فرّق بين عنوان السجل من أصل 32 سجل وبين الكلمة اللي هتتكتب جواه.',
    },
    {
      kind: 'callout',
      id: 'c402-recipe',
      tone: 'rule',
      title: 'Exam Recipe: Block Critique (Final 2017 Q1, Final 2009 Q3) & Critical Path (P&H Ex 4.7)',
      body: 'استخدم الخطوات المنظمة دي لحل أي سؤال نقد تصميم أو حساب زمن على Single-Cycle Datapath:',
      items: [
        'في أسئلة حذف أو تعديل بلوك: تحقق أولًا هل حذفه يسبب Electrical Conflict أو يقلّص مدى التفرّع أو يفسد تعليمة تانية.',
        'لما يُطلب بدائل تصميم: اذكر بديلين واضحين وحدد الـ Trade-off الهندسي لكل بديل صراحةً.',
        'في حساب زمن أي تعليمة: تتبّع كل المسارات المتوازية من PC لحد آخر وحدة على المسار الفعلي للتعليمة.',
        'عند التقاء مسارين متوازيين عند ALU أو Next-PC Mux، خد الأكبر باستخدام max ولا تجمع المسارين أبدًا.',
        'انتبه إن Read data 1 يدخل ALU مباشرة بدون Mux في `lw` و `sw` بينما Read data 2 يمر عبر ALU 2nd Input Mux في R-type و `beq` دائمًا.',
      ],
    },
    {
      kind: 'example',
      id: 'c402-2017-q1',
      title: 'Why Shift Left 2 Sits Before the Branch Adder — and Whether It Is Necessary',
      source: 'Final 2017 Q1',
      prompt:
        '(a) Why does the processor have a Shift Left 2 unit between the Sign-Extend unit and the Branch Adder connected to the PC?\n(b) Is this component strictly necessary? If not, suggest two alternative designs and state the trade-off of each.',
      steps: [
        {
          title: 'Part (a): Word Alignment Expands Branch Reach 4× at Zero Gate Delay',
          detail:
            'كل تعليمة في MIPS طولها `4 bytes` فآخر بتّين في أي عنوان تعليمة دائمًا `00` ثابتين. تخزين word offset في `16 bits` ثم إضافة `00` بتوصيل أسلاك بدون بوابات أو تأخير يضاعف مدى التفرّع `4×` كما في المعادلة:',
          latex: '\\text{Byte Range} = [-2^{15},\\; 2^{15}-1]\\text{ words} \\times 4\\text{ bytes} = [-2^{17},\\; 2^{17}-4]\\text{ bytes} \\approx \\pm 128\\text{ KB}',
        },
        {
          title: 'Part (b) Verdict: Not Strictly Necessary',
          detail:
            'لا، الوحدة ليست إجبارية تمامًا كبلوك منفصل، لأننا نقدر نلغيها أو نغيّر مكانها. لكن كل بديل له Trade-off هندسي مهم لازم نذكره.',
        },
        {
          title: 'Alternative 1: Store Byte Offset Directly in Instruction[15:0]',
          detail:
            'لو حذفنا Shift Left 2 وخلّينا الـ Assembler يخزن byte offset مباشرة في `16 bits` فالميزة هي إلغاء البلوك. لكن العيب إن آخر خانتين دايمًا `00` مهدرين، فمدى التفرّع يقل للربع من `±128 KB` إلى `±32 KB` فقط:',
          latex: '\\text{Reduced Range} = [-2^{15},\\; 2^{15}-1]\\text{ bytes} \\approx \\pm 32\\text{ KB}\\; (\\pm 8\\text{K instructions})',
        },
        {
          title: 'Alternative 2: Fold Shift into Sign-Extend (or Widen Immediate to 18 Bits)',
          detail:
            'دمج الإزاحة داخل Sign-Extend يفسد `lw` و `sw` لأنها تحتاج byte offset غير مزاح، فيجبرنا نبني وحدتين Sign-Extend منفصلتين. وتوسيع الحقل إلى `18 bits` يكسر الطول الثابت للتعليمة بعرض `32 bits` تمامًا.',
        },
      ],
      final:
        'في (a): Shift Left 2 يحوّل word offset إلى byte offset بتوصيل أسلاك بدون تأخير ويوسّع المدى `4×` إلى `±128 KB` تقريبًا. في (b): غير إجباري؛ البديل الأول تخزين byte offset مباشرة مقابل خسارة `4×` من المدى، والبديل التاني دمجه في Sign-Extend أو توسيع الحقل مقابل إفساد `lw/sw` أو كسر طول التعليمة الثابت.',
      verify:
        'راجع الرقمين: مدى 16-bit signed هو `±32K` كلمة؛ اضرب في `4 bytes` للكلمة يطلع `±128 KB` بالضبط.',
      trap: 'لا تكتفِ بكتابة "نعم" أو "لا" في الجزء التاني؛ الدرجة الكاملة تعتمد على ذكر بديلين واضحين مع الـ Trade-off الهندسي لكل بديل.',
    },
    {
      kind: 'example',
      id: 'c402-2009-q3',
      title: 'Can We Remove One or Both Adjacent Next-PC Multiplexors?',
      source: 'Final 2009 Q3 (Partial)',
      prompt:
        'In the single-cycle MIPS datapath supporting both `beq` and `j`, two adjacent 2-to-1 multiplexors sit before the PC (Mux 1 chooses between `PC + 4` and Branch Target; Mux 2 chooses between Mux 1 output and Jump Target).\n(a) Can we remove BOTH multiplexors? Justify.\n(b) Can we remove ONE of them? Explain how and state the timing benefit.',
      steps: [
        {
          title: 'Part (a): Removing Both Multiplexors Is Impossible',
          detail:
            'لا يمكن حذف الاتنين لأن PC يستقبل تلات مصادر عناوين متعارضة هي `PC + 4` و Branch Target و Jump Target. توصيل التلات مصادر مباشرة على مدخل PC يسبب Electrical Conflict فورًا.',
        },
        {
          title: 'Part (b): Yes — Merge Both 2-to-1 Muxes into One 3-to-1 Mux',
          detail:
            'نعم يمكن حذف واحد منهما بدمج الاتنين المتتاليين في Single 3-to-1 Multiplexor واحد فقط. هذا الـ Mux يستقبل التلات عناوين معًا ويختار واحدًا منها مباشرة للـ PC.',
        },
        {
          title: 'Timing Advantage of Merging',
          detail:
            'الدمج يختصر التأخير المتسلسل على مسار Next-PC من تأخير اتنين Mux إلى تأخير Mux واحد فقط:',
          latex: 't_{\\text{Next-PC Mux}}: \\quad 2 \\times t_{\\text{Mux}} \\longrightarrow 1 \\times t_{\\text{Mux}}',
        },
      ],
      final:
        'في (a): مستحيل حذف الاتنين بسبب تلات مصادر متعارضة للـ PC تسبب Electrical Conflict. في (b): نعم نحذف واحد بدمجهما في 3-to-1 Mux واحد لتقليل التأخير على مسار PC بمقدار تأخير Mux كامل.',
      shortcut: 'أي اتنين 2-to-1 Mux متتاليين على نفس الخط يمكن دمجهما في 3-to-1 Mux واحد لتقليل التأخير المتسلسل.',
    },
    {
      kind: 'example',
      id: 'c402-ex47',
      title: 'Per-Class Latency & Single-Cycle Critical Path Analysis',
      source: 'P&H Ex 4.7',
      prompt:
        'Assume the black-datapath units have these latencies: I-Mem = `200 ps`, Add = `70 ps`, Mux = `20 ps`, ALU = `90 ps`, Regs = `90 ps`, D-Mem = `250 ps`, Sign-Extend = `15 ps`, Shift-Left-2 = `10 ps`.\nCompute the critical path latency for: (a) Fetch, (b) R-type, (c) `beq`, (d) `sw`, and (e) `lw` (which sets the minimum single-cycle clock period).',
      steps: [
        {
          title: '(a) Instruction Fetch Latency',
          detail:
            'بعد PC تعمل Instruction Memory بالتوازي مع +4 Adder لحساب `PC + 4` معًا. نأخذ الأكبر بينهما كزمن مرحلة Fetch:',
          latex: 't_{\\text{Fetch}} = \\max(200,\\; 70) = 200\\text{ ps}',
        },
        {
          title: '(b) R-Type Critical Path',
          detail:
            'في R-type، مخرج Read data 2 يمر عبر ALU 2nd Input Mux ثم يدخل ALU ويخرج الناتج عبر Write Data Mux نحو Register File:',
          latex: 't_{\\text{R-type}} = 200 + 90 + 20 + 90 + 20 = 420\\text{ ps}',
        },
        {
          title: '(c) Branch (beq) Critical Path — Compare Two Parallel Legs',
          detail:
            'مسار Branch Target عبر Sign-Extend و Shift Left 2 و Branch Adder يستغرق `295 ps` قبل Next-PC Mux، بينما مسار المقارنة عبر Register File و ALU 2nd Input Mux و ALU يستغرق `400 ps` بالتوازي. نأخذ الأكبر ثم نضيف Next-PC Mux في النهاية:',
          latex: 't_{\\text{beq}} = \\max(200 + 15 + 10 + 70,\\; 200 + 90 + 20 + 90) + 20 = \\max(295,\\; 400) + 20 = 420\\text{ ps}',
        },
        {
          title: '(d) Store Word (sw) Critical Path',
          detail:
            'في `sw` يدخل Read data 1 إلى ALU مباشرة بدون Mux بعد `290 ps` بالتوازي مع Sign-Extend و ALU 2nd Input Mux اللذين ينتهيان عند `235 ps` أسرع. نأخذ الأكبر ثم نضيف ALU و Data Memory فقط:',
          latex: 't_{\\text{sw}} = 200 + \\max(90,\\; 15 + 20) + 90 + 250 = 200 + 90 + 90 + 250 = 630\\text{ ps}',
        },
        {
          title: '(e) Load Word (lw) Critical Path — Sets Single-Cycle Clock Period',
          detail:
            'في `lw` نتبع نفس مسار `sw` حتى مخرج Data Memory ثم نضيف Write Data Mux ليعود الناتج لـ Register File. بذلك تكون `lw` أطول تعليمة وتحدد أقل Clock Cycle Time للمعالج:',
          latex: 't_{\\text{lw}} = 200 + \\max(90,\\; 15 + 20) + 90 + 250 + 20 = 650\\text{ ps}',
          table: {
            headers: ['Instruction Class', 'Critical Path Sequence', 'Total Latency'],
            rows: [
              ['Fetch', 'max(I-Mem, +4 Adder)', '200 ps'],
              ['R-type', 'I-Mem -> Regs -> ALU Mux -> ALU -> Write Data Mux', '420 ps'],
              ['beq', 'max(Branch Target 295, ALU Compare 400) + Next-PC Mux', '420 ps'],
              ['sw', 'I-Mem -> Regs (RD1) -> ALU -> D-Mem', '630 ps'],
              ['lw (Critical Path)', 'I-Mem -> Regs (RD1) -> ALU -> D-Mem -> Write Data Mux', '650 ps'],
            ],
          },
        },
      ],
      final:
        'الأزمنة الناتجة هي Fetch عند `200 ps` بينما R-type و `beq` عند `420 ps` لكل منهما. تستغرق `sw` زمن `630 ps` بالضبط. أما `lw` فتستغرق `650 ps` وهي الأطول فتحدد أقل زمن دورة للمعالج.',
      verify:
        'تحقق من المسارات المتوازية: قبل ALU في `lw` يكون Regs بقيمة `90 ps` أطول من Sign-Extend مع Mux بقيمة `35 ps` بفارق واضح. وقبل Next-PC Mux في `beq` يكون مسار المقارنة `400 ps` أطول من مسار الهدف `295 ps` بوضوح.',
      trap: 'أشهر غلطتين: جمع المسارات المتوازية بدل أخذ الأكبر، أو إضافة ALU 2nd Input Mux بعد Register File في `lw` و `sw` رغم إن Read data 1 يدخل ALU مباشرة بدون Mux.',
    },
    {
      kind: 'callout',
      tone: 'trap',
      title: 'Common Mistakes',
      body: 'تجنّب الأربع أخطاء دول أثناء الرسم أو الحساب على Single-Cycle Datapath:',
      items: [
        'الخلط بين Write Register Mux بعرض `5 bits` لاختيار رقم السجل وبين Write Data Mux بعرض `32 bits` لاختيار القيمة.',
        'الظن إن Shift Left 2 يضيف تأخير بوابات أو إنه إجباري: هو توصيل أسلاك فقط وإزالته تقلل مدى التفرّع `4×` مباشرة.',
        'جمع المسارات المتوازية في `beq` بدل أخذ الأكبر بين مسار Branch Adder ومسار مقارنة ALU قبل Next-PC Mux.',
        'الاعتقاد إن تسريع وحدة خارج Critical Path مثل Sign-Extend يقلل زمن الدورة: التحسّن الفعلي يساوي `0 ps` تمامًا.',
      ],
    },
  ],
  keyTakeaways: [
    'قانون Single-Cycle يمنع استخدام أي مورد هاردوير مرتين في نفس الدورة، لذلك نحتاج ذاكرتين منفصلتين وتلات وحدات جمع.',
    'الـ Bit-Slices الثابتة توصل `[25:21]` إلى Read register 1 و `[20:16]` إلى Read register 2 و `[15:0]` إلى Sign-Extend مباشرة.',
    'الـ 4 Black Data Muxes هي Write Register Mux و ALU 2nd Input Mux و Write Data Mux و Next-PC Mux بالترتيب.',
    'وحدة Shift Left 2 توصيل أسلاك بصفر تأخير بوابات تضرب word offset في 4 فتوسع مدى التفرّع من `±32 KB` إلى `±128 KB` تقريبًا.',
    'دمج اتنين 2-to-1 Next-PC Muxes متتاليين في 3-to-1 Mux واحد يوفر تأخير Mux كامل على مسار تحديث PC.',
    'في حساب Critical Path نأخذ الأكبر للمسارات المتوازية، وتحدد تعليمة `lw` دائمًا أطول زمن دورة في المعالج.',
  ],
  quiz: [
    {
      id: 'c4-02-q1',
      topic: 'ch4-datapath',
      difficulty: 'easy',
      type: 'mcq',
      prompt:
        'In the MIPS single-cycle datapath, which exact instruction bit-slices are wired directly to Read register 1, Read register 2, and the Sign-Extend input?',
      options: [
        '[25:21] to Read register 1, [20:16] to Read register 2, and [15:0] to Sign-Extend',
        '[31:26] to Read register 1, [25:21] to Read register 2, and [15:11] to Sign-Extend',
        '[20:16] to Read register 1, [15:11] to Read register 2, and [25:0] to Sign-Extend',
        '[25:21] to Read register 1, [15:11] to Read register 2, and [15:0] to Sign-Extend',
      ],
      answer: '[25:21] to Read register 1, [20:16] to Read register 2, and [15:0] to Sign-Extend',
      explanation:
        'في تشفير MIPS يقع حقل `[25:21]` لمدخل Read register 1 ويقع حقل `[20:16]` لمدخل Read register 2. أما الإزاحة `[15:0]` فتذهب إلى Sign-Extend مباشرة.',
      source: 'P&H §4.3 (pp. 252–258)',
    },
    {
      id: 'c4-02-q2',
      topic: 'ch4-datapath',
      difficulty: 'medium',
      type: 'mcq',
      prompt:
        'Among the 4 black data multiplexors in the single-cycle datapath, which multiplexor exists specifically because `lw` writes into `rt` (`[20:16]`) while R-type writes into `rd` (`[15:11]`)?',
      options: [
        'The 5-bit Write Register Mux at the Register File Write register input',
        'The 32-bit Write Data Mux after Data Memory',
        'The 32-bit ALU 2nd Input Mux before the ALU',
        'The 32-bit Next-PC Mux feeding the PC',
      ],
      answer: 'The 5-bit Write Register Mux at the Register File Write register input',
      explanation:
        'الـ Write Register Mux عرضه `5 bits` فقط لاختيار رقم سجل الكتابة بين `rt` و `rd` حسب التعليمة. أما Write Data Mux فعرضه `32 bits` لاختيار القيمة المكتوبة.',
      pitfall: 'لا تخلط بين رقم السجل بعرض `5 bits` وبين البيانات المكتوبة فيه بعرض `32 bits` أبدًا.',
      source: 'P&H §4.3',
    },
    {
      id: 'c4-02-q3',
      topic: 'ch4-datapath',
      difficulty: 'easy',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'False',
      prompt:
        'In a single-cycle MIPS processor, Instruction Memory and Data Memory can be combined into one single-ported memory without breaking single-cycle execution.',
      explanation:
        'تعليمات `lw` و `sw` تحتاج قراءة التعليمة من الذاكرة والوصول لبيانات الذاكرة في نفس الدورة، وذاكرة واحدة ببوابة واحدة لا تستطيع تنفيذ عمليتين معًا.',
      source: 'P&H §4.3 (p. 256)',
    },
    {
      id: 'c4-02-q4',
      topic: 'ch4-datapath',
      difficulty: 'medium',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'True',
      prompt:
        'Placing Shift Left 2 between Sign-Extend and the Branch Adder expands the `beq` branch range by 4× (from ±32 KB to ±128 KB) using wire routing with zero logic-gate delay.',
      explanation:
        'إزاحة بتّين لليسار مجرد توصيل أسلاك تضيف `00` في أقل خانتين بصفر بوابات وتأخير، فتحوّل word offset إلى byte offset وتضاعف مدى التفرّع `4×` بالكامل.',
      source: 'Final 2017 Q1(a)',
    },
    {
      id: 'c4-02-q5',
      topic: 'ch4-datapath',
      difficulty: 'medium',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'False',
      prompt:
        'If I-Mem = 200 ps, Regs = 90 ps, Mux = 20 ps, ALU = 90 ps, D-Mem = 250 ps, and Sign-Extend = 15 ps, upgrading Sign-Extend to 5 ps reduces the single-cycle clock period by 10 ps.',
      explanation:
        'مسار Sign-Extend مع ALU 2nd Input Mux يستغرق `35 ps` بالتوازي مع Register File الذي يستغرق `90 ps` في نفس الوقت. لذلك Sign-Extend خارج Critical Path وتسريعه لا يحسّن زمن الدورة أبدًا.',
      source: 'P&H Ex 4.7',
    },
    {
      id: 'c4-02-q6',
      topic: 'ch4-datapath',
      difficulty: 'medium',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'True',
      prompt:
        'In a single-cycle datapath supporting `beq` and `j`, two cascaded 2-to-1 Next-PC multiplexors can be replaced by a single 3-to-1 multiplexor to save one multiplexor delay on the Next-PC path.',
      explanation:
        'بدل مرور العنوان عبر اتنين 2-to-1 Mux على التوالي، يمكن دمجهما في 3-to-1 Mux واحد يختار بين `PC + 4` و Branch Target و Jump Target بتأخير Mux واحد فقط.',
      source: 'Final 2009 Q3 (Partial)',
    },
    {
      id: 'c4-02-q7',
      topic: 'ch4-datapath',
      difficulty: 'exam',
      type: 'numeric',
      prompt:
        'Given latencies I-Mem = `200 ps`, Add = `70 ps`, Mux = `20 ps`, ALU = `90 ps`, Regs = `90 ps`, D-Mem = `250 ps`, Sign-Extend = `15 ps`, and Shift-Left-2 = `10 ps`, compute the critical path latency of `beq` (in ps).',
      answer: 420,
      tolerance: 0.5,
      unit: 'ps',
      expectFormat: 'decimal',
      diagnoseWrong: [
        {
          value: 315,
          tolerance: 1,
          message: 'قيمة `315 ps` تخص مسار Branch Adder فقط، لكن مسار المقارنة عبر Register File و ALU 2nd Input Mux و ALU مع Next-PC Mux أطول ويساوي `420 ps` في النهاية.',
        },
        {
          value: 400,
          tolerance: 1,
          message: 'قيمة `400 ps` وصلت لمخرج ALU فقط ونسيت إضافة Next-PC Mux بقيمة `20 ps` في الآخر لتصبح `420 ps` كاملة.',
        },
        {
          value: 295,
          tolerance: 1,
          message: 'قيمة `295 ps` هي مسار عنوان التفرّع قبل Next-PC Mux، والمسار الموازي لمقارنة ALU أطول ويصل مع Next-PC Mux إلى `420 ps` في المجموع.',
        },
      ],
      explanation:
        'نقارن المسارين المتوازيين قبل Next-PC Mux: مسار عنوان التفرّع يساوي `295 ps` ومسار مقارنة ALU يساوي `400 ps` بالتوازي. نأخذ الأكبر ونضيف `20 ps` ليصبح الناتج `420 ps` بالكامل.',
      steps: [
        {
          title: 'Branch Target Leg (Before Next-PC Mux)',
          detail: 'نجمع I-Mem ثم Sign-Extend ثم Shift Left 2 ثم Branch Adder:',
          latex: '200 + 15 + 10 + 70 = 295\\text{ ps}',
        },
        {
          title: 'ALU Comparison Leg + Next-PC Mux',
          detail: 'مسار المقارنة عبر Register File و ALU 2nd Input Mux و ALU أطول، ثم نضيف Next-PC Mux:',
          latex: '\\max(295,\\; 200 + 90 + 20 + 90) + 20 = 400 + 20 = 420\\text{ ps}',
        },
      ],
      source: 'P&H Ex 4.7',
    },
    {
      id: 'c4-02-q8',
      topic: 'ch4-datapath',
      difficulty: 'exam',
      type: 'numeric',
      prompt:
        'Using the same latencies (I-Mem = `200 ps`, Add = `70 ps`, Mux = `20 ps`, ALU = `90 ps`, Regs = `90 ps`, D-Mem = `250 ps`, Sign-Extend = `15 ps`, Shift-Left-2 = `10 ps`), compute the critical path latency of `lw` (excluding edge-triggered Register File write setup) in ps.',
      answer: 650,
      tolerance: 0.5,
      unit: 'ps',
      expectFormat: 'decimal',
      diagnoseWrong: [
        {
          value: 630,
          tolerance: 1,
          message: 'قيمة `630 ps` هي زمن `sw` بدون Write Data Mux في النهاية. في `lw` نضيف `20 ps` الخاصة بـ Write Data Mux لتصل إلى `650 ps` بالضبط.',
        },
        {
          value: 670,
          tolerance: 1,
          message: 'أضفت ALU 2nd Input Mux بعد Register File رغم إن Read data 1 يدخل ALU مباشرة بدون Mux، بينما Sign-Extend مع Mux يخلصان في `35 ps` بالتوازي؛ الناتج الصحيح `650 ps` فقط.',
        },
        {
          value: 740,
          tolerance: 1,
          message: 'أضفت `90 ps` لزمن كتابة Register File، والسؤال استبعد زمن الكتابة عند الحافة الصاعدة فيكون الناتج `650 ps` بالضبط.',
        },
      ],
      explanation:
        'في `lw` يدخل Read data 1 مباشرة للـ ALU بعد `290 ps` متفوقًا على مسار Sign-Extend مع Mux عند `235 ps` بالتوازي. بعدها نضيف ALU و Data Memory و Write Data Mux فيصل المجموع إلى `650 ps` بالضبط.',
      steps: [
        {
          title: 'Compare Both Parallel Inputs Entering the ALU',
          detail: 'مخرج Read data 1 يصل للـ ALU مباشرة بدون Mux بعد `290 ps` بالتوازي مع Sign-Extend و ALU 2nd Input Mux اللذين يصلان أسرع عند `235 ps` فقط:',
          latex: '\\max(200 + 90,\\; 200 + 15 + 20) = \\max(290,\\; 235) = 290\\text{ ps}',
        },
        {
          title: 'Add ALU, Data Memory, and Write Data Mux',
          detail: 'نكمل المسار المتسلسل عبر ALU ثم Data Memory ثم Write Data Mux نحو Register File:',
          latex: 't_{\\text{lw}} = 290 + 90 + 250 + 20 = 650\\text{ ps}',
        },
      ],
      source: 'P&H Ex 4.7',
    },
  ],
}
