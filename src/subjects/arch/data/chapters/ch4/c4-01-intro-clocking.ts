import type { Lesson } from '../../../types'

export const lessonC401: Lesson = {
  id: 'c4-01-intro-clocking',
  chapter: 4,
  order: 1,
  title: 'The Processor: Big Picture',
  titleEn: 'The Processor: Big Picture',
  summary:
    'في الدرس ده بنفهم الصورة الكبيرة لمعالج MIPS قبل ما نبني أسلاكه بالتفصيل: إيه هي التعليمات الأساسية، وإزاي كلها بتبدأ بنفس الخطوتين، وليه الـ Multiplexor إجباري عند التقاء الأسلاك. في الآخر بنقرأ خلفية سريعة عن Combinational و State Elements عشان نعرف نقرأ رسومات الـ Datapath ونصنّف بلوكاتها صح.',
  minutes: 18,
  difficulty: 'easy',
  topic: 'ch4-intro',
  sections: [
    {
      section: '§4.1',
      pages: 'pp. 244–248',
      note: 'Core MIPS subset, common execution steps, abstract datapath & why multiplexors are needed',
    },
    {
      section: '§4.2 (Diagram Background)',
      pages: 'pp. 248–251',
      note: 'Combinational vs. state elements & rising-edge clocking — background to read diagrams only, not examined directly',
    },
  ],
  examBadges: ['P&H Ex 4.1.2 & 4.1.3'],
  anchors: [
    { id: 'c401-goals', label: 'Learning Goals' },
    { id: 'c401-map', label: 'Lesson Map' },
    { id: 'c401-subset', label: 'Core Subset & First Steps' },
    { id: 'c401-flow', label: 'ALU & Class Divergence' },
    { id: 'c401-muxes', label: 'Why Multiplexors Are Needed' },
    { id: 'c401-background', label: 'Background to Read Diagrams' },
    { id: 'c401-recipe', label: 'Exam Recipe' },
    { id: 'c401-ex41', label: 'Worked Example: Block Classification' },
  ],
  blocks: [
    {
      kind: 'callout',
      id: 'c401-goals',
      tone: 'principle',
      title: "What you'll be able to do",
      body: 'بنهاية الدرس ده هتكون فاهم خريطة معالج MIPS من فوق وتقدر تعمل تلات حاجات أساسية:',
      items: [
        'تتبع أي تعليمة من Core MIPS Subset من أول Fetch لحد آخر خطوة تنفيذ.',
        'تفسّر ليه الهاردوير محتاج Multiplexor عند كل نقطة التقاء بين مصدرين بيانات في Datapath.',
        'تفرّق لأي تعليمة بين البلوك المفيد والبلوك صاحب المخرج المهمل والبلوك اللي مش بيطلّع مخرج أصلًا.',
      ],
    },
    {
      kind: 'mindmap',
      id: 'c401-map',
      title: 'Lesson Map: The Processor Big Picture (§4.1)',
      subtitle: 'Four core ideas before wiring the full single-cycle datapath',
      root: {
        id: 'c401-root',
        label: 'The Processor: Big Picture',
        tone: 'blue',
        children: [
          {
            id: 'c401-m1',
            label: 'Core MIPS Subset',
            sublabel: 'lw, sw · R-type · beq, j',
            tone: 'emerald',
          },
          {
            id: 'c401-m2',
            label: 'Two Common First Steps',
            sublabel: 'Fetch via PC · Read 1–2 regs',
            tone: 'amber',
          },
          {
            id: 'c401-m3',
            label: 'Three Data Multiplexors',
            sublabel: 'Next PC · ALU Input · Write Data',
            tone: 'violet',
          },
          {
            id: 'c401-m4',
            label: 'Diagram Reading Background',
            sublabel: 'Combinational vs State · Rising Edge',
            tone: 'rose',
          },
        ],
      },
    },
    {
      kind: 'concept',
      id: 'c401-subset',
      badge: '§4.1 · Core Subset',
      title: 'The Core MIPS Subset & Two Universal First Steps',
      titleEn: 'The Core MIPS Subset & Two Universal First Steps',
      intuition:
        'تخيّل مطبخ مطعم بيقدّم أصناف كتير، لكن كل طلب بيبدأ بنفس الخطوتين: نقرأ الورقة ونجهّز المكونات. في معالج MIPS كمان، كل التعليمات تبدأ بنفس الخطوتين بالضبط قبل ما تتفرّع.',
      points: [
        'بنبني المعالج أولًا على **Core Subset** من تلات عائلات بتمثّل مبادئ كل التعليمات الباقية.',
        'عائلة **Memory-Reference** تضم تعليمتين لنقل البيانات مع الذاكرة هما `lw` و `sw` فقط.',
        'عائلة **R-type** الحسابية والمنطقية تضم `add, sub, AND, OR, slt` بينما التفرّع يضم `beq, j` في نفس المجموعة.',
        '**أول خطوتين ثابتين في كل تعليمة** هما جلب التعليمة عبر PC من Instruction Memory، ثم قراءة register واحد أو اتنين من Register File.',
      ],
      keyTerms: [
        {
          term: 'Program Counter (PC)',
          meaning: 'سجل بعرض `32 bits` يحتفظ بعنوان التعليمة الحالية ويتحدّث مع كل Clock Cycle.',
          example: 'PC -> Instruction Memory -> Instruction[31:0]',
        },
        {
          term: 'Register File',
          meaning: 'وحدة تضم 32 register بتوع MIPS ولها بوابتين قراءة وبوابة كتابة واحدة.',
          example: 'Reads rs and rt; writes destination register at clock edge',
        },
      ],
    },
    {
      kind: 'concept',
      id: 'c401-flow',
      badge: '§4.1 · Execution Flow',
      title: 'How the ALU Unifies Three Classes — Then Actions Diverge',
      titleEn: 'How the ALU Unifies Three Classes — Then Actions Diverge',
      intuition:
        'بعد تجهيز المكونات، كل الأصناف ما عدا القفز غير المشروط تعدّي على نفس الشيف الرئيسي وهو ALU. الاختلاف بس في نوع الشغل اللي كل عائلة بتطلبه منه وبعدها بتقفل الطلب إزاي.',
      points: [
        'في الخطوة التانية، تعليمة `lw` تقرأ **register واحد فقط** هو `rs` كعنوان أساسي، بينما باقي العائلات تقرأ سجلين معًا.',
        '**كل العائلات ما عدا `j` تستخدم ALU**: لحساب عنوان الذاكرة في `lw/sw` أو العملية في R-type أو المقارنة بالطرح في `beq` الآن.',
        'بعد ALU، تعليمات `lw` و `sw` تدخل Data Memory للقراءة أو الكتابة، بينما `lw` و R-type ترجع تكتب الناتج في Register File.',
        'في تعليمة `beq` نستخدم مخرج `Zero` من ALU لتحديث PC إما إلى `PC + 4` أو إلى Branch Target Address.',
      ],
      keyTerms: [
        {
          term: 'ALU Zero Output',
          meaning: 'مخرج بعرض `1 bit` من ALU يساوي 1 فقط لما ناتج الطرح يكون صفر لتحديد تساوي السجلين في `beq` بسهولة.',
          example: 'beq: rs - rt == 0 -> Zero = 1',
        },
      ],
    },
    {
      kind: 'table',
      title: 'Execution Flow Across Core MIPS Instruction Classes (Fig 4.1)',
      headers: ['Instruction Class', 'Step 1: Fetch', 'Step 2: Reg Read', 'Step 3: ALU Role', 'Step 4: Finish & Next PC'],
      ltrColumns: [0, 1, 2, 3, 4],
      rows: [
        ['`lw` (Load)', 'PC -> I-Mem', 'Read 1 reg (`rs`)', 'Address = `rs + offset`', 'Read D-Mem -> Write Reg File; `PC + 4`'],
        ['`sw` (Store)', 'PC -> I-Mem', 'Read 2 regs (`rs`, `rt`)', 'Address = `rs + offset`', 'Write `rt` to D-Mem; `PC + 4`'],
        ['R-type (`add`/`sub`/`AND`/`OR`/`slt`)', 'PC -> I-Mem', 'Read 2 regs (`rs`, `rt`)', 'Compute `rs op rt`', 'Write ALU Result -> Reg File; `PC + 4`'],
        ['`beq` (Branch)', 'PC -> I-Mem', 'Read 2 regs (`rs`, `rt`)', 'Subtract `rs - rt` -> `Zero`', 'Next PC = `PC + 4` or Branch Target'],
      ],
      note: 'أول عمودين متطابقين في كل الصفوف، وده اللي بيخلي تصميم الهاردوير منتظم وبسيط.',
    },
    {
      kind: 'check',
      question: 'Which instruction in the core MIPS subset needs to read only ONE register in Step 2, and which instruction skips the ALU entirely?',
      answer: 'تعليمة `lw` بتحتاج تقرأ register واحد بس هو `rs` لأن التاني هو مكان الكتابة، بينما تعليمة `j` هي الوحيدة اللي مش بتستخدم ALU أصلًا.',
      hint: 'قارن بين عدد السجلات المصدر في `lw` و `sw` وشوف إزاي `j` بتحسب العنوان.',
    },
    {
      kind: 'concept',
      id: 'c401-muxes',
      badge: '§4.1 · Fig 4.1 → Fig 4.2',
      title: 'Why Multiplexors Are Mandatory When Data Wires Meet',
      titleEn: 'Why Multiplexors Are Mandatory When Data Wires Meet',
      intuition:
        'في محطة القطار، لو خطّين داخلين على نفس الرصيف لازم تحط تحويلة تختار قطر واحد بس. في الهاردوير، التحويلة دي اسمها Multiplexor ومن غيرها يحصل تصادم كهربائي.',
      points: [
        'في الرسمة المبسطة Fig 4.1 بتبان أسلاك جاية من مصدرين لمدخل واحد، لكن **لحام مخرجين معًا يسبب Electrical Conflict** في الدائرة.',
        'الـ **Multiplexor** أو Data Selector عنصر يأخذ مصدرين بيانات أو أكثر ويسمح بمرور مصدر واحد فقط للمخرج.',
        'الرسمة العامة Fig 4.2 تضيف **تلات Data Muxes**: واحد عند مدخل PC، وواحد عند مدخل ALU التاني، وواحد عند Write Data في Register File.',
        'مدخل PC يختار بين `PC + 4` وعنوان التفرّع، ومدخل ALU يختار بين السجل والـ Immediate، ومدخل Write Data يختار بين ALU و Data Memory.',
      ],
      keyTerms: [
        {
          term: 'Multiplexor (Mux)',
          meaning: 'عنصر اختيار بيانات يمنع تلامس مصدرين على نفس السلك ويمرّر مصدرًا واحدًا فقط للمخرج.',
          example: '2-to-1 Mux selects ALU Result (R-type) or D-Mem Data (lw)',
        },
      ],
    },
    {
      kind: 'diagram',
      variant: 'datapath-overview',
      title: 'Abstract Single-Cycle Datapath with the 3 Core Data Multiplexors (Fig 4.2)',
      caption: 'بص على التلات Multiplexors اللي بتمنع تلامس الأسلاك: عند مدخل PC، وعند مدخل ALU التاني، وعند مسار Write-Back الراجع لـ Register File.',
    },
    {
      kind: 'check',
      question: 'In the abstract datapath (Fig 4.2), what are the two data inputs to the Write-Back Multiplexor feeding the Register File?',
      answer: 'المدخل الأول هو ناتج ALU وده لـ R-type، والمدخل التاني هو البيانات المقروءة من Data Memory وده لتعليمة `lw` في النهاية.',
      hint: 'اسأل نفسك: إيه التعليمات اللي بتكتب ناتج جديد جوه Register File؟',
    },
    {
      kind: 'concept',
      id: 'c401-background',
      badge: '§4.2 · Diagram Background Only (Not Examined Directly)',
      title: 'Background to Read Diagrams: Combinational vs. State Elements',
      titleEn: 'Background to Read Diagrams: Combinational vs. State Elements',
      intuition:
        'الجزء ده خلفية سريعة لقراءة الرسومات فقط ومش موضوع امتحان مباشر. تخيّل آلة حاسبة بلا ذاكرة جنب دفتر ملاحظات بيتكتب فيه بس لما الجرس يضرب.',
      points: [
        '**Combinational Elements** زي ALU و Adders و Muxes و Sign-Extend مالهاش ذاكرة داخلية، فبتحسب وتطلّع مخرج طول الدورة تلقائيًا.',
        '**State Elements** زي PC و Register File و Instruction Memory و Data Memory فيها ذاكرة تحتفظ بالقيم بين الدورات.',
        'في **Rising-Edge Clocking** تتحدث State Elements فقط لحظة صعود الساعة، فالقراءة تشوف القيمة القديمة والكتابة تُسجّل عند الحافة الجاية.',
        'الفكرة دي تخلّينا نقرأ ونكتب نفس السجل في دورة واحدة بدون تضارب، وتفسّر ليه البلوكات الـ Combinational تطلّع مخرج مهمل حتى لو مش مستخدمة.',
      ],
    },
    {
      kind: 'compare',
      title: 'Quick Diagram-Reading Reference: Combinational vs. State Elements (§4.2 Background)',
      left: {
        title: 'Combinational Elements',
        badge: 'Stateless · Always Drives Output',
        tone: 'blue',
        items: [
          '**لا توجد ذاكرة داخلية**: المخرج يعتمد فقط على المدخلات الحالية.',
          'تعمل باستمرار كل Clock Cycle حتى لو التعليمة لا تحتاج ناتجها.',
          'أمثلة في MIPS: ALU و Adders و Muxes و Sign-Extend و Shift Left 2.',
        ],
      },
      right: {
        title: 'State (Sequential) Elements',
        badge: 'Clocked · Holds Values',
        tone: 'emerald',
        items: [
          '**تحتوي على ذاكرة داخلية** تحفظ حالة المعالج بين الدورات.',
          'الكتابة تحدث فقط عند Rising Clock Edge، ويمكن قراءتها بأمان أثناء الدورة.',
          'أمثلة في MIPS: PC و Instruction Memory و Data Memory و Register File.',
        ],
      },
    },
    {
      kind: 'check',
      question: 'During add $t0, $s1, $s2, why does the Branch Adder still produce a value on its output wire even though no branch happens?',
      answer: 'لأن Branch Adder عنصر Combinational متوصل بأسلاك دائمة فبيحسب ناتج كل دورة تلقائيًا، لكن Next-PC Mux يتجاهل ناتجه ويختار `PC + 4` للمتابعة.',
      hint: 'فرّق بين عنصر Combinational شغّال دائمًا وبين Multiplexor يرمي مخرجه.',
    },
    {
      kind: 'callout',
      id: 'c401-recipe',
      tone: 'rule',
      title: 'Exam Recipe: Classifying Datapath Blocks (P&H Ex 4.1.2 & 4.1.3)',
      body: 'لما يطلب منك تصنيف بلوكات Datapath لأي تعليمة بين مفيد ومهمل ومغلق، امشي بالخطوات دي:',
      items: [
        'حدد عائلة التعليمة أولًا: R-type ولا `lw` ولا `sw` ولا `beq` عشان تعرف مسارها.',
        'اكتب البلوكات المفيدة على المسار الفعلي بدايةً من PC و Instruction Memory و Add +4 ثم باقي وحدات التعليمة.',
        'أي وحدة Combinational خارج المسار زي Sign-Extend أو Shift Left 2 أو Branch Adder صنّفها Produces Unused Output لأنها تحسب دائمًا.',
        'صنّف Data Memory كـ Produces No Output في أي تعليمة لا تقرأ من الذاكرة مثل R-type و `sw` و `beq` في الدورة.',
      ],
    },
    {
      kind: 'example',
      id: 'c401-ex41',
      title: 'Useful vs. Unused vs. No-Output Blocks for AND Rd, Rs, Rt',
      source: 'P&H Ex 4.1.2 & 4.1.3',
      prompt:
        'Consider the R-type instruction `AND Rd, Rs, Rt` executing on the MIPS single-cycle datapath (black data blocks only):\n(a) [Ex 4.1.2] Which hardware blocks perform a useful function for this instruction?\n(b) [Ex 4.1.3] Which blocks produce outputs that are NOT used?\n(c) [Ex 4.1.3] Which block produces NO output at all?',
      steps: [
        {
          title: 'Part (a): Blocks Performing Useful Work',
          detail:
            'تعليمة `AND Rd, Rs, Rt` من عائلة R-type فتحتاج جلب التعليمة وحساب `PC + 4` وقراءة السجلين وتنفيذ العملية وكتابة الناتج في `Rd` بنهاية الدورة. الجدول يوضح دور كل بلوك مفيد:',
          table: {
            headers: ['Hardware Block', 'Useful Function for AND Rd, Rs, Rt'],
            rows: [
              ['PC', 'Supplies current instruction address and updates to PC + 4'],
              ['Instruction Memory', 'Reads and outputs the 32-bit AND instruction'],
              ['Add (+4)', 'Computes the next sequential address PC + 4'],
              ['Register File', 'Reads Rs and Rt; writes the ALU result into Rd'],
              ['ALU', 'Computes bitwise Rs AND Rt'],
              ['Data Multiplexors', 'Select Rd, Read data 2, ALU Result, and PC + 4'],
            ],
          },
        },
        {
          title: 'Part (b): Blocks Producing Unused Outputs',
          detail:
            'كل عنصر Combinational متوصل بأسلاك التعليمة شغّال كل دورة ويخرج رقمًا حقيقيًا على سلكه. الـ Multiplexor بس يتجاهل المخرج لأنه مش مطلوب في R-type:',
          table: {
            headers: ['Block with Unused Output', 'Why Output Exists Yet Is Ignored'],
            rows: [
              ['Sign-Extend', 'Combinational: sign-extends bits [15:0] anyway; ignored by ALU Mux'],
              ['Shift Left 2', 'Combinational: shifts sign-extended [15:0] left by 2; never chosen'],
              ['Branch Adder', 'Combinational: adds PC + 4 and shifted value; Next-PC Mux picks PC + 4'],
              ['ALU Zero output', 'Always computed by ALU alongside result; ignored since AND is not beq'],
            ],
          },
        },
        {
          title: 'Part (c): Block Producing NO Output',
          detail:
            'الوحدة الوحيدة التي لا تنتج مخرجًا أصلًا هنا هي Data Memory. لأن قراءتها مغلقة تمامًا في تعليمات R-type ولا تخرج أي بيانات على خط القراءة.',
        },
      ],
      final:
        'البلوكات المفيدة هي PC و Instruction Memory و Add +4 و Register File و ALU والـ Data Muxes؛ البلوكات ذات المخرج المهمل هي Sign-Extend و Shift Left 2 و Branch Adder ومخرج `Zero` في ALU؛ والبلوك الذي لا ينتج مخرجًا أصلًا هو Data Memory فقط.',
      verify:
        'تحقّق بسرعة: لو الوحدة Combinational متوصلة دائمًا فمخرجها موجود ومهمل، ولو هي Data Memory والتعليمة ليست `lw` فلا يوجد مخرج قراءة.',
      trap: 'أكبر غلطة إنك تقول Sign-Extend أو Branch Adder مش بيطلّعوا مخرج: دول Combinational فبيطلّعوا رقم فعلي كل دورة بس الـ Mux بيتجاهله، أما Data Memory فقط هي اللي بدون مخرج قراءة.',
    },
    {
      kind: 'callout',
      tone: 'trap',
      title: 'Common Mistakes',
      body: 'تجنّب التلات أخطاء دول في أسئلة الصورة الكبيرة للمعالج:',
      items: [
        'الظن إن تعليمة `lw` تقرأ اتنين register: الحقيقة تقرأ `rs` فقط لأن التاني هو مكان الكتابة.',
        'الخلط بين مخرج مهمل وعدم وجود مخرج: عناصر Combinational تخرج قيمة كل دورة لكن تُهمَل، بينما Data Memory تغلق قراءتها في R-type.',
        'الاعتقاد إن ALU يعمل مع R-type فقط: الحقيقة يخدم كمان `lw` و `sw` لحساب العنوان و `beq` للمقارنة.',
      ],
    },
  ],
  keyTakeaways: [
    'الـ Core MIPS Subset يضم `lw, sw` وخمس عمليات R-type هي `add, sub, AND, OR, slt` بالإضافة لتعليمات `beq, j` في النهاية.',
    'كل تعليمة تبدأ بنفس الخطوتين: إرسال PC إلى Instruction Memory لجلب التعليمة، ثم قراءة register واحد أو اتنين من Register File.',
    'كل العائلات ما عدا `j` تستخدم ALU بعد قراءة السجلات لحساب العنوان أو تنفيذ العملية أو المقارنة بالطرح.',
    'توصيل مخرجين على نفس السلك يسبب Electrical Conflict، لذلك نضع Multiplexor عند كل نقطة التقاء بيانات.',
    'الـ Abstract Datapath في Fig 4.2 يحتاج تلات Data Muxes: عند مدخل PC والمدخل التاني للـ ALU ومدخل Write Data.',
    'البلوكات الـ Combinational تخرج قيمة دائمًا حتى لو أهملها Multiplexor، بينما Data Memory لا تخرج بيانات قراءة إلا مع `lw` فقط.',
  ],
  quiz: [
    {
      id: 'c4-01-q1',
      topic: 'ch4-intro',
      difficulty: 'easy',
      type: 'mcq',
      prompt:
        'Across the core MIPS instruction subset (`lw`/`sw`, R-type, and `beq`), how does the ALU serve all three instruction classes?',
      options: [
        'Memory address calculation for lw/sw, arithmetic-logical operation for R-type, and subtraction to check equality (Zero) for beq',
        'Only for R-type instructions, while lw/sw and beq bypass the ALU completely',
        'Computing PC + 4 for lw/sw, shifting for beq, and reading memory for R-type',
        'Fetching instructions from Instruction Memory for all three classes',
      ],
      answer:
        'Memory address calculation for lw/sw, arithmetic-logical operation for R-type, and subtraction to check equality (Zero) for beq',
      explanation:
        'الـ ALU يخدم التلات عائلات: يجمع العنوان في `lw/sw` وينفذ العملية في R-type ويطرح السجلين ليخرج `Zero` للمقارنة في `beq` بسهولة.',
      source: 'P&H §4.1 (p. 245)',
    },
    {
      id: 'c4-01-q2',
      topic: 'ch4-intro',
      difficulty: 'medium',
      type: 'mcq',
      prompt:
        'During Step 2 (Register Read) of the MIPS execution flow, which instruction needs to read only ONE register from the Register File?',
      options: [
        'lw (reads only the base register rs)',
        'sw (reads only the data register rt)',
        'beq (reads only one register and compares with zero)',
        'add (reads one source register twice)',
      ],
      answer: 'lw (reads only the base register rs)',
      explanation:
        'في تعليمة `lw` نقرأ سجل العنوان الأساسي `rs` فقط لأن السجل التاني مخصص للكتابة بعد الذاكرة. أما `sw` و `beq` و R-type فتقرأ سجلين معًا.',
      source: 'P&H §4.1 (p. 245)',
    },
    {
      id: 'c4-01-q3',
      topic: 'ch4-intro',
      difficulty: 'easy',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'False',
      prompt:
        'In hardware, we can wire the outputs of the ALU and Data Memory directly together into the Register File Write Data input without a Multiplexor, as long as one instruction runs at a time.',
      explanation:
        'الربط المباشر بين مخرجين يسبب Electrical Conflict لأن كل وحدة تدفع جهدًا مختلفًا على نفس السلك، ولذلك وجود Multiplexor إجباري.',
      source: 'P&H §4.1 (p. 246)',
    },
    {
      id: 'c4-01-q4',
      topic: 'ch4-intro',
      difficulty: 'easy',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'True',
      prompt:
        'For every instruction in the core MIPS subset, the first two execution steps are identical: fetch the instruction using the PC, then read one or two registers.',
      explanation:
        'كل تعليمات الـ Core Subset تبدأ بنفس الخطوتين الثابتين: جلب التعليمة من Instruction Memory عبر PC ثم قراءة سجل أو سجلين من Register File.',
      source: 'P&H §4.1 (p. 245)',
    },
    {
      id: 'c4-01-q5',
      topic: 'ch4-intro',
      difficulty: 'exam',
      type: 'mcq',
      prompt:
        'For the instruction `AND Rd, Rs, Rt` on the single-cycle datapath, which statement accurately separates blocks with unused outputs from the block with no output?',
      options: [
        'Sign-Extend, Shift Left 2, and Branch Adder produce unused outputs, whereas Data Memory produces no output',
        'Data Memory produces an unused output, whereas Sign-Extend and Branch Adder produce no output',
        'Add (+4) produces an unused output, and Register File produces no output',
        'All unused blocks produce zero output because combinational logic automatically turns off',
      ],
      answer:
        'Sign-Extend, Shift Left 2, and Branch Adder produce unused outputs, whereas Data Memory produces no output',
      explanation:
        'البلوكات الـ Combinational مثل Sign-Extend و Shift Left 2 و Branch Adder تخرج قيمًا كل دورة لكن الـ Mux يتجاهلها، بينما Data Memory لا تخرج أي بيانات قراءة في R-type أصلًا.',
      pitfall: 'لا تخلط بين عنصر Combinational مخرجه مهمل وبين Data Memory المغلقة تمامًا في R-type.',
      source: 'P&H Ex 4.1.3',
    },
    {
      id: 'c4-01-q6',
      topic: 'ch4-intro',
      difficulty: 'medium',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'False',
      prompt:
        'When executing `sw $t0, 8($s3)` on the single-cycle datapath, the Sign-Extend unit produces an unused output that is discarded by the multiplexor.',
      explanation:
        'في تعليمة `sw` يكون Sign-Extend عنصرًا مفيدًا تمامًا لأنه يوسّع الإزاحة ليجمعها ALU مع `rs` ويحسب عنوان التخزين في Data Memory.',
      source: 'P&H Ex 4.1.2 & 4.1.3',
    },
    {
      id: 'c4-01-q7',
      topic: 'ch4-intro',
      difficulty: 'easy',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'True',
      prompt:
        'Among the core MIPS instructions (`lw`, `sw`, R-type, `beq`, and `j`), jump (`j`) is the only class that does not use the ALU.',
      explanation:
        'كل العائلات ما عدا `j` تستخدم ALU بعد قراءة السجلات، بينما `j` تبني عنوان القفز مباشرة من حقل الهدف بدون ALU.',
      source: 'P&H §4.1 (p. 245)',
    },
    {
      id: 'c4-01-q8',
      topic: 'ch4-intro',
      difficulty: 'easy',
      type: 'numeric',
      prompt:
        'In the abstract MIPS datapath (Fig 4.1 to Fig 4.2, before bit-slice destination register selection), how many data multiplexors are added to resolve the points where two data sources feed the same unit?',
      answer: 3,
      tolerance: 0,
      unit: 'muxes',
      expectFormat: 'decimal',
      diagnoseWrong: [
        {
          value: 4,
          tolerance: 0,
          message: 'عدد 4 ده في الرسمة الكاملة بعد توصيل حقول التعليمة لاختيار سجل الكتابة، أما في النظرة العامة Fig 4.2 فالمطلوب 3 فقط.',
        },
        {
          value: 2,
          tolerance: 0,
          message: 'نسيت واحد من التلات نقط: مدخل PC، والمدخل التاني للـ ALU، ومدخل Write Data في Register File، يعني المجموع 3 وحدات.',
        },
      ],
      explanation:
        'في Fig 4.2 توجد 3 نقط التقاء بيانات تحتاج Multiplexor: مدخل PC، ومدخل ALU التاني، ومدخل Write Data في Register File.',
      steps: [
        {
          title: 'Count the Three Convergence Points in Fig 4.2',
          detail: 'نعد النقاط التي يدخلها مصدران بيانات مختلفان في النظرة العامة: Next-PC و ALU Second Input و Register Write Data، والمجموع يساوي 3 وحدات.',
        },
      ],
      source: 'P&H §4.1 (pp. 246–247, Fig 4.2)',
    },
  ],
}
