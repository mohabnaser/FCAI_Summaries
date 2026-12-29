import type { Lesson } from '../../../types'

export const lessonC402: Lesson = {
  id: 'c4-02-single-cycle-datapath',
  chapter: 4,
  order: 2,
  title: 'Single-Cycle Datapath (Black Data Lines Only)',
  titleEn: 'Single-Cycle Datapath (Black Data Lines Only)',
  summary:
    'نبني هنا Single-Cycle Datapath بالخطوط السوداء فقط خطوة بخطوة من Fetch لحد دمج كل العائلات بـ 4 Black Data Muxes (بوضوح بين Fig. 4.11 و Fig. 4.15). بعدها بنحلل قرارات التصميم الهندسية ونحسب Critical Path وزمن الدورة لكل فئة تعليمات.',
  minutes: 25,
  difficulty: 'exam',
  topic: 'ch4-datapath',
  sections: [
    {
      section: '§4.3 (and §4.4 Fig. 4.15 Black Data Lines)',
      pages: 'pp. 251–258, 263',
      note: 'Step-by-step single-cycle datapath (Fig. 4.11 has 3 data muxes; Fig. 4.15 adds the 4th Write Register Mux & bit-slices — CS331 keeps all 4 black data muxes, excludes blue control wires)',
    },
  ],
  examBadges: ['Final 2017 Q1', 'Final 2009 Q3 (Partial)', 'P&H 5e Ex 4.4 (4e Ex 4.7)'],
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
      body: 'في الدرس ده نبني Single-Cycle Datapath بالخطوط السوداء فقط بدون إشارات التحكم الزرقاء، وبعده هتقدر:',
      items: [
        'تبني Datapath خطوة بخطوة لكل عائلة تعليمات وتتابع كل سلك و Bit-Slice ثابت في الرسمة.',
        'تسمّي الـ 4 Black Data Muxes بوظيفتها، وتفرّق بين Fig. 4.11 (3 muxes) و Fig. 4.15 (إضافة Write Register Mux)، وتفسّر سبب فصل الذاكرتين ووجود 3 وحدات جمع.',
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
            sublabel: 'Fig. 4.11 (3) + Fig. 4.15 Write Reg Mux',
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
        'القاعدة الحاكمة في Single-Cycle إن كل تعليمة لازم تخلص في 1 clock cycle، وممنوع أي وحدة هاردوير تشتغل مرتين في نفس الدورة. عشان الـ ALU الرئيسي مشغول بتنفيذ التعليمة، بنضطر نضيف `+4 Adder` مستقل لحساب `PC + 4`.',
      points: [
        '**PC** سجل بعرض `32 bits` يحفظ عنوان التعليمة الحالية ويتحدّث في نهاية كل Clock Cycle.',
        '**Instruction Memory** تستقبل عنوان PC وتخرج التعليمة الكاملة `Instruction[31:0]` للقراءة فقط.',
        'نضيف **Dedicated +4 Adder** لحساب `PC + 4` لأن طول كل تعليمة MIPS يساوي `4 bytes` والـ ALU مشغول بحسابات التعليمة.',
      ],
    },
    {
      kind: 'concept',
      id: 'c402-rtype',
      badge: '§4.3 · Step 2: R-Type (Fig 4.7)',
      title: 'Step 2: R-Type Hardware — Register File & Main ALU',
      titleEn: 'Step 2: R-Type Hardware — Register File & Main ALU',
      intuition:
        'تعليمة زي `add $t1, $t2, $t3` بتقرأ قيمتين في نفس الوقت، تحسب الناتج، وتخزّنه في سجل تالت في نفس الدورة. عشان كده Register File له بوابتين قراءة (`5-bit` address لكل بوابة) وبوابة كتابة واحدة، ومخارج القراءة متوصلة مباشرة بالـ ALU.',
      points: [
        '**Register File** بيضم 32 سجل بعرض `32 bits` وله بوابتين قراءة (Read register 1 و Read register 2) وبوابة كتابة واحدة.',
        'مداخل أرقام السجلات عرضها `5 bits` لاختيار `1` من `32` سجل (`2^5 = 32`)، بينما خطوط البيانات عرضها `32 bits`.',
        'التوصيل ثابت بدون فك تشفير إضافي: `[25:21]` (`rs`) يغذي Read register 1 و `[20:16]` (`rt`) يغذي Read register 2 مباشرة.',
        'الـ **ALU** يأخذ القيمتين ويخرج ناتج بعرض `32 bits` مع مخرج `Zero` بعرض `1 bit` يصبح `1` لما الناتج يساوي صفر.',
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
        'تعليمة `lw` أو `sw` لازم تقرأ التعليمة من الذاكرة وتقرأ/تكتب البيانات في الذاكرة خلال **نفس الـ clock cycle**. ذاكرة واحدة ببوابة واحدة ما تقدرش تنفذ عمليتين في نفس الدورة، ففصل `Instruction Memory` عن `Data Memory` إجباري في Single-Cycle.',
      points: [
        '**Sign-Extend** يأخذ `Instruction[15:0]` بعرض `16 bits` ويكرر بت الإشارة (bit 15) في الخانات العليا ليخرج رقم `32-bit` صحيح الإشارة.',
        'في `lw` و `sw` يجمع ALU قيمة سجل الأساس `rs` مع الإزاحة الموسّعة لحساب عنوان الذاكرة الفعلي.',
        '**Data Memory** تستقبل العنوان من ALU، وفي `sw` تأخذ بيانات الكتابة من Read data 2، وفي `lw` تخرج الكلمة المقروءة على Read data.',
        '**فصل Instruction Memory عن Data Memory إجباري** لأن `lw` و `sw` تحتاج جلب التعليمة والوصول للبيانات في نفس الدورة.',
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
        'في تعليمة `beq` بيشتغل المعالج على مسارين متوازيين في نفس الدورة: الـ ALU بيطرح `rs - rt` لاختبار التساوي، بينما جامع تالت مخصص (Branch Adder) بيجمع `PC + 4` مع الإزاحة المزاحة عشان عنوان القفز يكون جاهز قبل نهاية الدورة.',
      points: [
        'الـ ALU يطرح `rs - rt`، وإذا كان الناتج صفر يصبح مخرج `Zero = 1` ويكون التفرّع **Taken**.',
        'الأساس لحساب Branch Target Address في MIPS هو `PC + 4` الجاهز أصلًا من جامع الخطوة الأولى.',
        'وحدة **Shift Left 2** في الهاردوير الحقيقي توصيل أسلاك فقط يضيف `00` يمينًا (`0` بوابات وتأخير فعلي) لتحويل word offset إلى byte offset ومضاعفة مدى التفرّع `4×`.',
        '**Branch Adder** جامع تالت مخصص يجمع `PC + 4` مع الإزاحة المزاحة، لأن الـ ALU مشغول بالمقارنة و `+4 Adder` مشغول بـ `PC + 4`.',
      ],
      keyTerms: [
        {
          term: 'Shift Left 2',
          meaning: 'توصيل أسلاك ثابت يزيح الإشارة خانتين لليسار ويضيف `00` بدون بوابات منطقية، فيضرب الإزاحة في `4` ويزيد مدى التفرّع `4×`.',
          example: '±32 KB without shift -> ±128 KB with Shift Left 2',
        },
      ],
    },
    {
      kind: 'check',
      question: 'Why does the single-cycle MIPS datapath need THREE separate addition units (+4 Adder, Branch Adder, and main ALU)?',
      answer: 'لأن تعليمة `beq` تستخدم الـ 3 وحدات بالتوازي في نفس الدورة: `+4 Adder` لحساب `PC + 4`، و Branch Adder لحساب Branch Target، والـ ALU لطرح `rs - rt` ومقارنتهما.',
      hint: 'عدّ عمليات الجمع والطرح اللي بتحصل معًا أثناء تنفيذ `beq` في دورة واحدة.',
    },
    {
      kind: 'concept',
      id: 'c402-combined',
      badge: '§4.3 Fig. 4.11 + §4.4 Fig. 4.15 (Black Data Lines)',
      title: 'Step 5: Merging All Classes — Fig. 4.11 (3 Muxes) vs. Fig. 4.15 (4th Mux)',
      titleEn: 'Step 5: Merging All Classes — Fig. 4.11 (3 Muxes) vs. Fig. 4.15 (4th Mux)',
      intuition:
        'انتبه لفرق مهم في الكتاب: رسمة **§4.3 Fig. 4.11 (p. 258)** بيدمج العائلات بـ **3 Data Muxes** فقط (`ALU 2nd Input`, `Write Data`, `Next-PC`). الـ **4th Mux (`Write Register Mux`)** وحقول البتات التفصيلية (`[20:16]` مقابل `[15:11]`) بيتضافوا في **§4.4 Fig. 4.15 (p. 263)** — ومنهج CS331 بيضم الـ **4 Black Data Muxes** كلهم جوه النطاق بينما بيستبعد أسلاك التحكم الزرقاء.',
      points: [
        '**1. Write Register Mux (`5-bit`, added in §4.4 Fig. 4.15, p. 263)**: يختار رقم سجل الكتابة بين `[20:16]` (`rt` لتعليمة `lw`) و `[15:11]` (`rd` لـ R-type).',
        '**2. ALU 2nd Input Mux (`32-bit`, §4.3 Fig. 4.11)**: يختار المدخل التاني للـ ALU بين Read data 2 ومخرج Sign-Extend.',
        '**3. Write Data Mux (`32-bit`, §4.3 Fig. 4.11)**: يختار القيمة الراجعة لـ Register File بين ناتج ALU و Read data من Data Memory.',
        '**4. Next-PC Mux (`32-bit`, §4.3 Fig. 4.11)**: يختار العنوان القادم للـ PC بين `PC + 4` و Branch Target Address.',
      ],
    },
    {
      kind: 'diagram',
      variant: 'datapath-single-cycle',
      title: 'Combined Single-Cycle Datapath — 4 Black Data Muxes (Fig. 4.11 + Fig. 4.15 Black Lines)',
      caption: 'لاحظ إن Fig. 4.11 (p. 258) فيها 3 Data Muxes (ALU 2nd Input, Write Data, Next-PC)، و Fig. 4.15 (p. 263) بتضيف الـ Write Register Mux الرابع وتوصيل الـ Bit-Slices — كل الخطوط السوداء هنا في نطاق CS331 بدون خطوط التحكم الزرقاء.',
    },
    {
      kind: 'table',
      title: 'All 4 Black Data Multiplexors Named Strictly by Data-Path Function',
      headers: ['Data Mux (Width)', 'Introduced In', 'Source A', 'Source B', 'Which Class Picks Which'],
      ltrColumns: [0, 1, 2, 3, 4],
      rows: [
        ['1. Write Register Mux (5-bit)', '§4.4 Fig. 4.15 (p. 263)', '`[20:16]` (`rt`)', '`[15:11]` (`rd`)', '`lw` picks `rt`; R-type picks `rd`'],
        ['2. ALU 2nd Input Mux (32-bit)', '§4.3 Fig. 4.11 (p. 258)', 'Read data 2 (`rt`)', 'Sign-Extend(`Imm16`)', 'R-type & `beq` pick Read data 2; `lw`/`sw` pick Sign-Extend'],
        ['3. Write Data Mux (32-bit)', '§4.3 Fig. 4.11 (p. 258)', 'ALU Result', 'D-Mem Read data', 'R-type picks ALU Result; `lw` picks D-Mem Read data'],
        ['4. Next-PC Mux (32-bit)', '§4.3 Fig. 4.11 (p. 258)', '`PC + 4`', 'Branch Target Address', 'Taken `beq` picks Branch Target; others pick `PC + 4`'],
      ],
      note: 'لو أضفنا تعليمة القفز `j` بنضيف مصدرًا ثالثًا للـ PC إما عبر Mux خامس أو بدمج الاتنين في `3-to-1` Mux واحد.',
    },
    {
      kind: 'table',
      title: 'Fixed Instruction Bit-Slice Wiring Reference (§4.4 Fig. 4.15 Black Lines)',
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
      question: 'How does the Write Register Mux (added in Fig. 4.15) differ from the Write Data Mux (Fig. 4.11) in both bit width and function?',
      answer: 'الـ Write Register Mux عرضه `5 bits` ويختار رقم سجل الكتابة بين `rt` (`[20:16]`) و `rd` (`[15:11]`). أما Write Data Mux فعرضه `32 bits` ويختار القيمة نفسها بين ناتج ALU ومخرج Data Memory.',
      hint: 'فرّق بين عنوان السجل من أصل 32 سجل وبين الكلمة اللي هتتكتب جواه.',
    },
    {
      kind: 'callout',
      id: 'c402-recipe',
      tone: 'rule',
      title: 'Exam Recipe: Block Critique (Final 2017 Q1, Final 2009 Q3) & Critical Path (P&H 5e Ex 4.4 / 4e Ex 4.7)',
      body: 'استخدم الخطوات المنظمة دي لحل أي سؤال نقد تصميم أو حساب زمن على Single-Cycle Datapath:',
      items: [
        'في أسئلة حذف أو تعديل بلوك: تحقق أولًا هل حذفه يسبب Electrical Conflict أو يقلّص مدى التفرّع أو يفسد تعليمة تانية.',
        'لما يُطلب بدائل تصميم: اذكر بديلين واضحين وحدد الـ Trade-off الهندسي لكل بديل صراحةً.',
        'في حساب زمن أي تعليمة: تتبّع كل المسارات المتوازية من PC لحد آخر وحدة على المسار الفعلي للتعليمة.',
        'عند التقاء مسارين متوازيين عند ALU أو Next-PC Mux، خد الأكبر باستخدام `max` ولا تجمع المسارين أبدًا.',
        'انتبه إن Read data 1 يدخل ALU مباشرة بدون Mux في `lw` و `sw`، بينما Read data 2 يمر عبر ALU 2nd Input Mux في R-type و `beq`.',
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
            'كل تعليمة في MIPS طولها `4 bytes` فآخر بتّين في أي عنوان تعليمة دائمًا `00`. تخزين word offset في `16 bits` ثم إضافة `00` بتوصيل أسلاك بدون بوابات أو تأخير فعلي يضاعف مدى التفرّع `4×`:',
          latex: '\\text{Byte Range} = [-2^{15},\\; 2^{15}-1]\\text{ words} \\times 4\\text{ bytes} = [-2^{17},\\; 2^{17}-4]\\text{ bytes} \\approx \\pm 128\\text{ KB}',
        },
        {
          title: 'Part (b) Verdict: Not Strictly Necessary',
          detail:
            'لا، الوحدة ليست إجبارية كبلوك منفصل، لأننا نقدر نلغيها أو نغيّر مكانها — لكن كل بديل له Trade-off هندسي واضح.',
        },
        {
          title: 'Alternative 1: Store Byte Offset Directly in Instruction[15:0]',
          detail:
            'لو حذفنا Shift Left 2 وخلّينا الـ Assembler يخزن byte offset مباشرة في `16 bits` فالميزة إلغاء البلوك، لكن العيب إن آخر خانتين دايمًا `00` مهدرين فمدى التفرّع يقل للربع (`±128 KB` → `±32 KB`):',
          latex: '\\text{Reduced Range} = [-2^{15},\\; 2^{15}-1]\\text{ bytes} \\approx \\pm 32\\text{ KB}\\; (\\pm 8\\text{K instructions})',
        },
        {
          title: 'Alternative 2: Fold Shift into Sign-Extend (or Widen Immediate to 18 Bits)',
          detail:
            'دمج الإزاحة داخل Sign-Extend يفسد `lw` و `sw` لأنها تحتاج byte offset غير مزاح، فيجبرنا نبني وحدتين Sign-Extend منفصلتين. وتوسيع الحقل إلى `18 bits` يكسر الطول الثابت للتعليمة بعرض `32 bits`.',
        },
      ],
      final:
        'في (a): Shift Left 2 يحوّل word offset إلى byte offset بتوصيل أسلاك بدون تأخير ويوسّع المدى `4×` إلى `±128 KB`. في (b): غير إجباري؛ البديل الأول تخزين byte offset مباشرة مقابل خسارة `4×` من المدى، والبديل التاني دمجه في Sign-Extend أو توسيع الحقل مقابل إفساد `lw/sw` أو كسر طول التعليمة الثابت.',
      verify:
        'راجع الرقمين: مدى 16-bit signed هو `±32K` كلمة؛ اضرب في `4 bytes` للكلمة يطلع `±128 KB`.',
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
            'لا يمكن حذف الاتنين لأن PC يستقبل 3 مصادر عناوين متعارضة هي `PC + 4` و Branch Target و Jump Target. توصيل الـ 3 مصادر مباشرة على مدخل PC يعمل Electrical Conflict فورًا.',
        },
        {
          title: 'Part (b): Yes — Merge Both 2-to-1 Muxes into One 3-to-1 Mux',
          detail:
            'نعم يمكن حذف واحد بدمج الاتنين المتتاليين في `3-to-1` Multiplexor واحد يستقبل الـ 3 عناوين معًا ويختار واحدًا منها مباشرة للـ PC.',
        },
        {
          title: 'Timing Advantage of Merging',
          detail:
            'الدمج يختصر التأخير المتسلسل على مسار Next-PC من تأخير `2` Mux إلى تأخير `1` Mux فقط:',
          latex: 't_{\\text{Next-PC Mux}}: \\quad 2 \\times t_{\\text{Mux}} \\longrightarrow 1 \\times t_{\\text{Mux}}',
        },
      ],
      final:
        'في (a): مستحيل حذف الاتنين بسبب 3 مصادر متعارضة للـ PC تسبب Electrical Conflict. في (b): نعم نحذف واحد بدمجهما في `3-to-1` Mux واحد لتقليل التأخير على مسار PC بمقدار تأخير Mux كامل.',
      shortcut: 'أي اتنين `2-to-1` Mux متتاليين على نفس الخط يمكن دمجهما في `3-to-1` Mux واحد لتقليل التأخير المتسلسل.',
    },
    {
      kind: 'example',
      id: 'c402-ex47',
      title: 'Per-Class Latency & Single-Cycle Critical Path Analysis',
      source: 'P&H 5e Ex 4.4 (4e Ex 4.7)',
      prompt:
        'Assume the black-datapath units have these latencies (from P&H 5e Ex 4.4 / 4e Ex 4.7): I-Mem = `200 ps`, Add = `70 ps`, Mux = `20 ps`, ALU = `90 ps`, Regs = `90 ps`, D-Mem = `250 ps`, Sign-Extend = `15 ps`, and a hypothetical Shift-Left-2 = `10 ps`.\nCompute the critical path latency (excluding edge-triggered Register File write setup) for: (a) Fetch, (b) R-type, (c) `beq`, (d) `sw`, and (e) `lw` (which sets the minimum single-cycle clock period).',
      steps: [
        {
          title: '(a) Instruction Fetch Latency & Note on Hypothetical Shift-Left-2 Delay',
          detail:
            'بعد PC تعمل Instruction Memory بالتوازي مع `+4 Adder` لحساب `PC + 4`، فناخد الأكبر كزمن Fetch. (ملاحظة: في الهاردوير الفعلي `Shift-Left-2` توصيل أسلاك بتأخير `0 ps`، لكن تمرين P&H 5e Ex 4.4 بيديله `10 ps` افتراضية لاختبار جمع المسار الموازي — ومع ذلك مش واقع على Critical Path بتاع `beq`.)',
          latex: 't_{\\text{Fetch}} = \\max(200,\\; 70) = 200\\text{ ps}',
        },
        {
          title: '(b) R-Type Critical Path',
          detail:
            'في R-type، مخرج Read data 2 يمر عبر ALU 2nd Input Mux ثم ALU ثم Write Data Mux نحو Register File:',
          latex: 't_{\\text{R-type}} = 200 + 90 + 20 + 90 + 20 = 420\\text{ ps}',
        },
        {
          title: '(c) Branch (beq) Critical Path — Compare Two Parallel Legs',
          detail:
            'مسار Branch Target عبر Sign-Extend و Shift Left 2 و Branch Adder يستغرق `295 ps` قبل Next-PC Mux، بينما مسار المقارنة عبر Register File و ALU 2nd Input Mux و ALU يستغرق `400 ps` بالتوازي. نأخذ الأكبر ثم نضيف Next-PC Mux:',
          latex: 't_{\\text{beq}} = \\max(200 + 15 + 10 + 70,\\; 200 + 90 + 20 + 90) + 20 = \\max(295,\\; 400) + 20 = 420\\text{ ps}',
        },
        {
          title: '(d) Store Word (sw) Critical Path',
          detail:
            'في `sw` يدخل Read data 1 إلى ALU مباشرة بدون Mux بعد `290 ps` بالتوازي مع Sign-Extend و ALU 2nd Input Mux (`235 ps`). نأخذ الأكبر ثم نضيف ALU و Data Memory:',
          latex: 't_{\\text{sw}} = 200 + \\max(90,\\; 15 + 20) + 90 + 250 = 200 + 90 + 90 + 250 = 630\\text{ ps}',
        },
        {
          title: '(e) Load Word (lw) Critical Path — Excluding Edge-Triggered RF Write Setup (650 ps vs. Fig. 4.26 800 ps)',
          detail:
            'في `lw` نتبع نفس مسار `sw` حتى مخرج Data Memory ثم نضيف Write Data Mux فيطلع **`650 ps` (excluding edge-triggered Register File write setup)**. قارن ده بـ `c4-03` Fig. 4.26 اللي بيطلع `lw = 800 ps` لأن Fig. 4.26 بيستخدم أزمنة مراحل مقربة (`200+100+200+200+100`) شاملة `WB = 100 ps` لكتابة Register File.',
          latex: 't_{\\text{lw}} = 200 + \\max(90,\\; 15 + 20) + 90 + 250 + 20 = 650\\text{ ps}',
          table: {
            headers: ['Instruction Class', 'Critical Path Sequence (Excl. RF Write Setup)', 'Total Latency'],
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
        'Fetch = `200 ps`، و R-type = `420 ps`، و `beq` = `420 ps`، و `sw` = `630 ps`، وأطول مسار هو `lw = 650 ps` (excluding edge-triggered Register File write setup) وهو اللي يحدد أقل زمن دورة في هذا النموذج (بينما نموذج المراحل في §4.5 Fig. 4.26 بيدي `lw = 800 ps` شاملاً `WB = 100 ps`).',
      verify:
        'تحقق من المسارات المتوازية: قبل ALU في `lw` يكون Regs (`90 ps`) أطول من Sign-Extend + Mux (`35 ps`). وقبل Next-PC Mux في `beq` يكون مسار المقارنة (`400 ps`) أطول من مسار الهدف (`295 ps`).',
      trap: 'أشهر غلطتين: جمع المسارات المتوازية بدل أخذ `max`، أو إضافة ALU 2nd Input Mux بعد Register File في `lw`/`sw` رغم إن Read data 1 يدخل ALU مباشرة بدون Mux.',
    },
    {
      kind: 'callout',
      tone: 'trap',
      title: 'Common Mistakes',
      body: 'تجنّب الـ 4 أخطاء دول أثناء الرسم أو الحساب على Single-Cycle Datapath:',
      items: [
        'الخلط بين Write Register Mux بعرض `5 bits` (أُضيف في Fig. 4.15 لاختيار رقم السجل) وبين Write Data Mux بعرض `32 bits` (في Fig. 4.11 لاختيار القيمة).',
        'الظن إن Shift Left 2 يضيف تأخير بوابات حقيقي أو إنه إجباري: في الهاردوير الفعلي تأخيره `0 ps` (أسلاك بس) وإزالته تقلل مدى التفرّع `4×`، بينما `10 ps` في P&H 5e Ex 4.4 رقم افتراضي للتمرين فقط.',
        'جمع المسارات المتوازية في `beq` بدل أخذ الأكبر بين مسار Branch Adder ومسار مقارنة ALU قبل Next-PC Mux.',
        'الاعتقاد إن تسريع وحدة خارج Critical Path مثل Sign-Extend يقلل زمن الدورة: التحسّن الفعلي يساوي `0 ps`.',
      ],
    },
  ],
  keyTakeaways: [
    'قانون Single-Cycle يمنع استخدام أي مورد هاردوير مرتين في نفس الدورة، لذلك نحتاج ذاكرتين منفصلتين و `3` وحدات جمع.',
    'الـ Bit-Slices الثابتة توصل `[25:21]` إلى Read register 1 و `[20:16]` إلى Read register 2 و `[15:0]` إلى Sign-Extend مباشرة.',
    'رسمة §4.3 Fig. 4.11 فيها 3 Data Muxes (`ALU 2nd Input`, `Write Data`, `Next-PC`)، و §4.4 Fig. 4.15 تضيف الـ 4th Mux (`Write Register Mux`) — و CS331 يشمل الـ 4 Black Data Muxes بدون أسلاك التحكم الزرقاء.',
    'وحدة Shift Left 2 توصيل أسلاك (`0` gate delay حقيقي) تضرب word offset في `4` فتوسع مدى التفرّع من `±32 KB` إلى `±128 KB`.',
    'دمج اتنين `2-to-1` Next-PC Muxes متتاليين في `3-to-1` Mux واحد يوفر تأخير Mux كامل على مسار تحديث PC.',
    'في حساب Critical Path (P&H 5e Ex 4.4 / 4e Ex 4.7) نأخذ `max` للمسارات المتوازية، وتحدد `lw` زمن الدورة (`650 ps` بدون RF write setup مقابل `800 ps` في Fig. 4.26 شاملة `WB = 100 ps`).',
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
        '[31:26] to Read register 1, [25:21] to Read register 2, and [15:11] to Sign-Extend',
        '[20:16] to Read register 1, [15:11] to Read register 2, and [25:0] to Sign-Extend',
        '[25:21] to Read register 1, [20:16] to Read register 2, and [15:0] to Sign-Extend',
        '[25:21] to Read register 1, [15:11] to Read register 2, and [15:0] to Sign-Extend',
      ],
      answer: '[25:21] to Read register 1, [20:16] to Read register 2, and [15:0] to Sign-Extend',
      explanation:
        'في تشفير MIPS يقع حقل `[25:21]` (`rs`) لمدخل Read register 1 و `[20:16]` (`rt`) لمدخل Read register 2، بينما الإزاحة `[15:0]` تذهب إلى Sign-Extend مباشرة.',
      source: 'P&H §4.3 & §4.4 Fig. 4.15 (pp. 252–263)',
    },
    {
      id: 'c4-02-q2',
      topic: 'ch4-datapath',
      difficulty: 'medium',
      type: 'mcq',
      prompt:
        'Among the 4 black data multiplexors in the single-cycle datapath (Fig. 4.11 + Fig. 4.15), which multiplexor exists specifically because `lw` writes into `rt` (`[20:16]`) while R-type writes into `rd` (`[15:11]`)?',
      options: [
        'The 32-bit Write Data Mux after Data Memory',
        'The 5-bit Write Register Mux at the Register File Write register input',
        'The 32-bit ALU 2nd Input Mux before the ALU',
        'The 32-bit Next-PC Mux feeding the PC',
      ],
      answer: 'The 5-bit Write Register Mux at the Register File Write register input',
      explanation:
        'الـ Write Register Mux (أُضيف في Fig. 4.15) عرضه `5 bits` لاختيار رقم سجل الكتابة بين `rt` و `rd`، بينما Write Data Mux عرضه `32 bits` لاختيار القيمة المكتوبة.',
      pitfall: 'لا تخلط بين رقم السجل بعرض `5 bits` وبين البيانات المكتوبة فيه بعرض `32 bits`.',
      source: 'P&H §4.4 Fig. 4.15 (p. 263)',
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
        'إزاحة بتّين لليسار مجرد توصيل أسلاك تضيف `00` في أقل خانتين بصفر بوابات وتأخير، فتحوّل word offset إلى byte offset وتضاعف مدى التفرّع `4×`.',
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
        'مسار Sign-Extend مع ALU 2nd Input Mux يستغرق `35 ps` بالتوازي مع Register File (`90 ps`). لذلك Sign-Extend خارج Critical Path وتسريعه لا يحسّن زمن الدورة.',
      source: 'P&H 5e Ex 4.4 (4e Ex 4.7)',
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
        'بدل مرور العنوان عبر اتنين `2-to-1` Mux على التوالي، يمكن دمجهما في `3-to-1` Mux واحد يختار بين `PC + 4` و Branch Target و Jump Target بتأخير Mux واحد فقط.',
      source: 'Final 2009 Q3 (Partial)',
    },
    {
      id: 'c4-02-q7',
      topic: 'ch4-datapath',
      difficulty: 'exam',
      type: 'numeric',
      prompt:
        'Given latencies I-Mem = `200 ps`, Add = `70 ps`, Mux = `20 ps`, ALU = `90 ps`, Regs = `90 ps`, D-Mem = `250 ps`, Sign-Extend = `15 ps`, and hypothetical Shift-Left-2 = `10 ps`, compute the critical path latency of `beq` (in ps).',
      answer: 420,
      tolerance: 0.5,
      unit: 'ps',
      expectFormat: 'decimal',
      diagnoseWrong: [
        {
          value: 315,
          tolerance: 1,
          message: 'قيمة `315 ps` تخص مسار Branch Adder فقط، لكن مسار المقارنة عبر Register File و ALU 2nd Input Mux و ALU مع Next-PC Mux أطول ويساوي `420 ps`.',
        },
        {
          value: 400,
          tolerance: 1,
          message: 'قيمة `400 ps` وصلت لمخرج ALU فقط ونسيت إضافة Next-PC Mux (`20 ps`) لتصبح `420 ps`.',
        },
        {
          value: 295,
          tolerance: 1,
          message: 'قيمة `295 ps` هي مسار عنوان التفرّع قبل Next-PC Mux، والمسار الموازي لمقارنة ALU أطول ويصل مع Next-PC Mux إلى `420 ps`.',
        },
      ],
      explanation:
        'نقارن المسارين المتوازيين قبل Next-PC Mux: مسار عنوان التفرّع يساوي `295 ps` ومسار مقارنة ALU يساوي `400 ps`. نأخذ الأكبر ونضيف `20 ps` فيطلع `420 ps`.',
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
      source: 'P&H 5e Ex 4.4 (4e Ex 4.7)',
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
          message: 'قيمة `630 ps` هي زمن `sw` بدون Write Data Mux. في `lw` نضيف `20 ps` الخاصة بـ Write Data Mux لتصل إلى `650 ps`.',
        },
        {
          value: 670,
          tolerance: 1,
          message: 'أضفت ALU 2nd Input Mux بعد Register File رغم إن Read data 1 يدخل ALU مباشرة بدون Mux، بينما Sign-Extend + Mux يخلصان في `35 ps` بالتوازي؛ الناتج الصحيح `650 ps`.',
        },
        {
          value: 740,
          tolerance: 1,
          message: 'أضفت `90 ps` لزمن كتابة Register File، والسؤال استبعد edge-triggered Register File write setup فيكون الناتج `650 ps`.',
        },
      ],
      explanation:
        'في `lw` يدخل Read data 1 مباشرة للـ ALU بعد `290 ps` متفوقًا على مسار Sign-Extend + Mux (`235 ps`). بعدها نضيف ALU و Data Memory و Write Data Mux فيصل المجموع إلى `650 ps` (بدون edge-triggered RF write setup).',
      steps: [
        {
          title: 'Compare Both Parallel Inputs Entering the ALU',
          detail: 'مخرج Read data 1 يصل للـ ALU مباشرة بدون Mux بعد `290 ps` بالتوازي مع Sign-Extend و ALU 2nd Input Mux (`235 ps`):',
          latex: '\\max(200 + 90,\\; 200 + 15 + 20) = \\max(290,\\; 235) = 290\\text{ ps}',
        },
        {
          title: 'Add ALU, Data Memory, and Write Data Mux',
          detail: 'نكمل المسار المتسلسل عبر ALU ثم Data Memory ثم Write Data Mux نحو Register File:',
          latex: 't_{\\text{lw}} = 290 + 90 + 250 + 20 = 650\\text{ ps}',
        },
      ],
      source: 'P&H 5e Ex 4.4 (4e Ex 4.7)',
    },
  ],
}
