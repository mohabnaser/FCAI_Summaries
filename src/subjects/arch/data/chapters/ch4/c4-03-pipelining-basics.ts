import type { Lesson } from '../../../types'

export const lessonC403: Lesson = {
  id: 'c4-03-pipelining-basics',
  chapter: 4,
  order: 3,
  title: 'Pipelining Basics, 5 MIPS Stages & Timing (§4.5)',
  titleEn: 'Pipelining Basics, 5 MIPS Stages & Timing (§4.5)',
  summary:
    'الـ Pipelining بيخلي عدة أوامر تتنفذ بالتوازي داخل 5 مراحل منفصلة عشان يرفع الـ Throughput بدون ما يقلل زمن الأمر الواحد. في الدرس ده هتحسب زمن الدورة ووقت التنفيذ الكلي والـ Speedup وتفهم ليه تصميم MIPS مناسب للـ Pipelining.',
  minutes: 20,
  difficulty: 'medium',
  topic: 'ch4-pipelining',
  sections: [
    {
      section: '§4.5 An Overview of Pipelining (Part 1)',
      pages: 'pp. 272–277, 286',
      note: 'Laundry analogy, 5 MIPS stages, Fig 4.26–4.27 timing, Throughput vs. Latency, and ISA design',
    },
  ],
  examBadges: ['P&H Ex 4.8', 'Final 2011 Q4'],
  anchors: [
    { id: 'c403-map', label: 'Lesson Map' },
    { id: 'c403-laundry', label: 'The Laundry Analogy' },
    { id: 'c403-stages', label: '5 MIPS Pipeline Stages' },
    { id: 'c403-timing', label: 'Cycle Time & Timing Formula' },
    { id: 'c403-paradox', label: 'Throughput vs. Latency' },
    { id: 'c403-isa', label: 'MIPS ISA & Pipelining' },
    { id: 'c403-recipe', label: 'Exam Recipe' },
    { id: 'c403-examples', label: 'Worked Examples' },
  ],
  blocks: [
    {
      kind: 'callout',
      tone: 'principle',
      title: "What you'll be able to do",
      body: '',
      items: [
        'تشرح إزاي الـ Pipelining بيرفع الـ Throughput من غير ما يقلل الـ Latency بتاعة الأمر الواحد.',
        'تحسب زمن الدورة والزمن الكلي والـ Speedup المستقر لأي توزيع أزمنة مراحل.',
        'تحدد وظيفة كل مرحلة من مراحل MIPS الـ 5 والسمات الـ 4 اللي سهلت تصميم الـ Pipeline.',
      ],
    },
    {
      kind: 'mindmap',
      id: 'c403-map',
      title: 'Lesson Map — Pipelining Basics (§4.5)',
      subtitle: 'From the laundry analogy to MIPS stage timing and ISA design',
      root: {
        id: 'c403-root',
        label: 'Pipelining Basics (§4.5)',
        tone: 'blue',
        children: [
          {
            id: 'c403-n1',
            label: 'Laundry Analogy',
            note: 'Overlap 4 stages to raise throughput',
            tone: 'blue',
          },
          {
            id: 'c403-n2',
            label: '5 MIPS Stages',
            note: 'IF, ID, EX, MEM, and WB',
            tone: 'violet',
          },
          {
            id: 'c403-n3',
            label: 'Timing & Speedup',
            note: 'Slowest stage sets the clock cycle',
            tone: 'emerald',
          },
          {
            id: 'c403-n4',
            label: 'MIPS ISA Traits',
            note: '4 properties simplify hardware pipelining',
            tone: 'amber',
          },
        ],
      },
    },

    /* ==================== PART 1: LAUNDRY ANALOGY ==================== */
    {
      kind: 'concept',
      id: 'c403-laundry',
      badge: 'Intuition · pp. 272–274',
      title: 'The Laundry Analogy: Overlapping Work',
      titleEn: 'The Laundry Analogy: Overlapping Work',
      intuition:
        'تخيل بتغسل 4 غسلات ورا بعض: بدل ما تستنى الغسلة الأولى تخلص غسيل وتنشيف وتطبيق ورص قبل ما تبدأ التانية، بتشغّل كل مرحلة على غسلة مختلفة بالتوازي فتخلص الشغل كله أسرع بكتير.',
      points: [
        'كل غسلة بتعدي على `4` خطوات متساوية زمن كل خطوة `30 min`، يعني الغسلة الواحدة بتاخد `2 hours`.',
        'لو شغّلت `4` غسلات **بالتوالي بدون Pipelining** هتحتاج `8 hours` عشان تخلصهم كلهم.',
        'مع **تداخل الخطوات (Pipelining)** الـ 4 غسلات بيخلصوا في `3.5 hours` بس، يعني تسريع `2.3×`.',
        'لما عدد الغسلات يكبر جدًا بتخرج غسلة جاهزة كل `30 min`، فيقترب الـ Speedup من `4×` (عدد المراحل).',
      ],
    },
    {
      kind: 'table',
      title: 'Sequential vs. Pipelined Laundry Comparison (Fig 4.25)',
      headers: ['Metric', 'Non-Pipelined', 'Pipelined (4 Stages)', 'Speedup'],
      rows: [
        ['Time for 1 load (Latency)', '2 hours (4 × 30 min)', '2 hours (unchanged)', '1.0×'],
        ['Time for 4 loads', '8 hours', '3.5 hours', '2.3×'],
        ['Steady-state completion rate', '1 load per 2 hours', '1 load per 30 min', '4.0×'],
      ],
      note: 'لاحظ إن زمن الغسلة الواحدة ما قلش إطلاقاً لكن عدد الغسلات اللي بتخلص في الساعة زاد أربع مرات في الحالة المستقرة.',
      ltrColumns: [1, 2, 3],
    },

    /* ==================== PART 2: 5 MIPS STAGES ==================== */
    {
      kind: 'concept',
      id: 'c403-stages',
      badge: 'Architecture · pp. 274–276',
      title: 'The 5 MIPS Pipeline Stages',
      titleEn: 'The 5 MIPS Pipeline Stages',
      intuition:
        'بدل ما أمر واحد يحجز كل وحدات المعالج لحد ما يخلص، بنقسّم التنفيذ لـ 5 مراحل هاردوير مستقلة من الشمال لليمين (`IF → ID → EX → MEM → WB`). كل clock edge الأمر بيتحرك مرحلة واحدة، فبيشتغل لحد 5 أوامر متداخلة مع بعض في نفس الدورة.',
      points: [
        'مرحلة IF بتجيب الأمر من Instruction Memory وتزود العداد `PC` ليصبح `PC + 4`.',
        'مرحلة ID بتفك تشفير الأمر وتقرأ الـ Registers المصدر من Register File في نفس الدورة.',
        'مرحلة EX بتستخدم الـ ALU للحسابات أو لحساب عنوان الذاكرة لأوامر `lw` و `sw`.',
        'مرحلة MEM بتتعامل مع Data Memory، ثم مرحلة WB تكتب النتيجة في Register File في **النصف الأول** من الدورة.',
      ],
    },
    {
      kind: 'diagram',
      variant: 'pipeline-stages',
      title: 'The 5-Stage MIPS Instruction Pipeline (IF → ID → EX → MEM → WB)',
      caption:
        'كل مرحلة بتاخد دورة ساعة واحدة والأوامر بتمشي من اليسار لليمين بالترتيب داخل الهاردوير.',
    },
    {
      kind: 'table',
      title: 'MIPS 5 Stages, Hardware Units & Textbook Delays (Fig 4.26)',
      headers: ['Stage', 'Full Name', 'Hardware Used', 'Delay (Fig 4.26)'],
      rows: [
        ['IF', 'Instruction Fetch', 'Instruction Memory + PC Adder', '200 ps'],
        ['ID', 'Instruction Decode & Reg Read', 'Register File (2nd half of cycle)', '100 ps'],
        ['EX', 'Execute / Address Calc', 'ALU', '200 ps'],
        ['MEM', 'Memory Access', 'Data Memory (lw / sw only)', '200 ps'],
        ['WB', 'Write Back', 'Register File (1st half of cycle)', '100 ps'],
      ],
      note: 'افترض الكتاب إن Register File بيكتب في النصف الأول من الدورة في WB ويقرأ في النصف التاني في ID عشان ما يحصلش تعارض.',
      ltrColumns: [0, 1, 2, 3],
    },
    {
      kind: 'check',
      question:
        'In Fig. 4.26, ID and WB each take only 100 ps inside a 200 ps pipeline clock cycle. How does this timing split let one instruction write in WB and another read in ID within the same 200 ps cycle without adding a stall?',
      answer:
        'لأن Register File بيقسّم دورة الـ `200 ps` لنصفين (`100 ps` + `100 ps`): WB بيكتب القيمة الجديدة في **أول `100 ps` (النصف الأول)**، و ID بيقرأها في **تاني `100 ps` (النصف التاني)** — فبيكفّوا جوه نفس الدورة من غير ما نزوّد زمن الساعة أو نعمل Stall.',
      hint: 'بص على أزمنة ID (`100 ps`) و WB (`100 ps`) مقارنة بدورة الساعة (`200 ps`) في Fig. 4.26.',
    },

    /* ==================== PART 3: TIMING & FORMULA ==================== */
    {
      kind: 'concept',
      id: 'c403-timing',
      badge: 'Timing Math · pp. 275–276',
      title: 'Single-Cycle vs. Pipelined Timing (Fig 4.26 & Fig 4.27)',
      titleEn: 'Single-Cycle vs. Pipelined Timing (Fig 4.26 & Fig 4.27)',
      intuition:
        'في تصميم Single-Cycle أطول أمر يجبر الساعة كلها تطول لمجموع الخمس مراحل. أما في Pipelining فالساعة بتتقصر عشان تساوي زمن أبطأ مرحلة واحدة بس.',
      points: [
        'في Fig 4.26 بيحتاج أمر `lw` إلى `800 ps` وأمر `sw` إلى `700 ps` كأطول أوامر المعالج.',
        'بينما بتحتاج أوامر R-format إلى `600 ps` وأمر branch إلى `500 ps`، بيجبر Single-Cycle كل الأوامر على دورة `800 ps` ثابتة.',
        'تصميم Pipelining بيختار **أبطأ مرحلة واحدة** كزمن للدورة وهي `200 ps` في مثال الكتاب.',
        'تنفيذ `3` أوامر `lw` بينزل من `2400 ps` في Single-Cycle إلى `1400 ps` في الـ Pipeline.',
      ],
    },
    {
      kind: 'pipeline',
      title: 'Fig 4.27: Executing 3 lw Instructions in a 5-Stage Pipeline (200 ps / Cycle)',
      spec: {
        cycles: 7,
        rows: [
          {
            instr: 'lw  $1, 100($0)',
            cells: ['IF', 'ID', 'EX', 'MEM', 'WB', '', ''],
            note: 'Done at 1000 ps',
          },
          {
            instr: 'lw  $2, 200($0)',
            cells: ['', 'IF', 'ID', 'EX', 'MEM', 'WB', ''],
            note: 'Done at 1200 ps',
          },
          {
            instr: 'lw  $3, 300($0)',
            cells: ['', '', 'IF', 'ID', 'EX', 'MEM', 'WB'],
            note: 'Done at 1400 ps',
          },
        ],
        highlightCycles: [5, 6, 7],
      },
      caption:
        'أول أمر يخلص عند نهاية `CC5` بعد `1000 ps` كاملة. بعدها يخرج أمر جديد كل `200 ps` ليصل الزمن الكلي إلى `1400 ps` بدل `2400 ps` في Single-Cycle.',
    },
    {
      kind: 'formula',
      title: 'Ideal Pipeline Execution Time & Steady-State Speedup',
      latex:
        'T_{\\text{pipe}}(n) = (k + n - 1) \\times T_{\\text{stage}}, \\qquad \\text{Speedup}_{\\infty} = \\frac{T_{\\text{single}}}{T_{\\text{stage}}}',
      meaning:
        'أول أمر يحتاج k دورات لملء الـ Pipeline ثم كل أمر إضافي يحتاج دورة واحدة فقط فالمجموع هو k + n - 1 دورة بزمن أبطأ مرحلة.',
      variables: [
        { sym: 'k', desc: 'عدد مراحل الـ Pipeline وفي MIPS يساوي `5`' },
        { sym: 'n', desc: 'عدد الأوامر المنفذة فعلياً في البرنامج' },
        { sym: 'T_{\\text{stage}}', desc: 'زمن أبطأ مرحلة في الـ Pipeline ويحدد زمن الدورة' },
        { sym: 'T_{\\text{single}}', desc: 'زمن دورة Single-Cycle وهو مجموع أزمنة المراحل كلها' },
      ],
      trap: 'لو المراحل مش متوازنة في الزمن فالـ Speedup المستقر يساوي T_single مقسوماً على T_stage مش عدد المراحل k تلقائياً.',
    },
    {
      kind: 'interactive',
      variant: 'single-vs-pipelined',
      title: 'Interactive Lab: Single-Cycle vs. Pipelined Execution',
      subtitle: 'Compare per-instruction latency, total time, and throughput step by step',
    },
    {
      kind: 'check',
      question:
        'Using Fig 4.26 stage delays (200, 100, 200, 200, 100 ps), how many picoseconds does an ideal 5-stage pipeline need to finish 10 independent instructions?',
      answer:
        'عدد الدورات بيساوي `5 + 10 - 1 = 14 cycles`. وبضربها في `200 ps` بيطلع الزمن الكلي `2800 ps` بدل `8000 ps` في Single-Cycle.',
      hint: 'عوض في المعادلة (k + n - 1) × T_stage مع k = 5 و n = 10.',
    },

    /* ==================== PART 4: 4× VS 5× & LATENCY PARADOX ==================== */
    {
      kind: 'concept',
      id: 'c403-paradox',
      badge: 'Core Insight · pp. 273, 276–277, 286',
      title: 'Why Speedup Is 4.0× (Not 5×) & The Latency Paradox',
      titleEn: 'Why Speedup Is 4.0× (Not 5×) & The Latency Paradox',
      intuition:
        'كل الـ 5 مراحل في الـ Pipeline شغالة على نفس الساعة الموحدة، فزمن الدورة لازم يكفي أبطأ مرحلة (`200 ps`). عشان مرحلتي `ID` و `WB` بيخلصوا في `100 ps` ويقعدوا باقي الدورة فاضيين، الـ Speedup المستقر بيقف عند `800 / 200 = 4.0×` مش `5×` — والـ Latency للأمر الواحد بتزيد بدل ما تقل.',
      points: [
        '**عدم توازن المراحل** يوقف الـ Speedup عند `4.0×` بدل `5×` لأن مرحلتي ID و WB بيستنوا `100 ps` فاضية كل دورة.',
        '**زمن الملء والتفريغ** يضيف `k - 1` دورات إضافية، فبيقلل التسريع الفعلي لما عدد الأوامر `n` يكون صغير.',
        'الـ Pipelining بيرفع **الـ Throughput** (عدد الأوامر المنجزة في الثانية) ولا يقلل أبدًا الـ Latency للأمر الواحد.',
        'زمن تنفيذ أمر `lw` واحد بيرتفع من `800 ps` إلى `1000 ps` (`5 × 200 ps`) حتى من غير احتساب تأخير السجلات الوسيطة.',
      ],
    },
    {
      kind: 'compare',
      title: 'Single-Cycle vs. 5-Stage Pipelined MIPS (Fig 4.26)',
      left: {
        title: 'Single-Cycle Processor',
        badge: '800 ps / cycle',
        tone: 'blue',
        items: [
          'زمن الدورة ثابت على مجموع كل المراحل وهو `800 ps` كاملة.',
          'زمن أمر `lw` واحد يساوي `800 ps` فقط بدون إهدار بين المراحل.',
          'تنفيذ ثلاث أوامر `lw` ياخد `2400 ps` ومليون أمر ياخدوا `0.8 ms` بالضبط.',
          'يخرج أمر واحد كل `800 ps` فمعدل الإنتاج محدود جداً.',
        ],
      },
      right: {
        title: '5-Stage Pipelined Processor',
        badge: '200 ps / cycle',
        tone: 'emerald',
        items: [
          'زمن الدورة يساوي أبطأ مرحلة فقط وهو `200 ps` دايماً.',
          'زمن أمر `lw` واحد يرتفع إلى `1000 ps` لأنه يمر بخمس دورات متساوية.',
          'تنفيذ ثلاث أوامر `lw` ينزل إلى `1400 ps` والـ Speedup المستقر يصل إلى `4.0×` بالضبط.',
          'يخرج أمر واحد كل `200 ps` بعد الامتلاء يعني Throughput أعلى أربع مرات.',
        ],
      },
    },

    /* ==================== PART 5: MIPS ISA DESIGN ==================== */
    {
      kind: 'concept',
      id: 'c403-isa',
      badge: 'ISA Design · p. 277',
      title: 'Designing the MIPS ISA for Pipelining',
      titleEn: 'Designing the MIPS ISA for Pipelining',
      intuition:
        'عشان الـ 5 مراحل يتداخلوا بسلاسة من غير تعقيد في فك الشفرة أو تقسيم قراءات الذاكرة على عدة دورات، معمارية MIPS اتصممت بـ 4 خصائص هاردويرية تجعل كل مرحلة تخلص في 1 clock cycle منتظمة.',
      points: [
        '**طول ثابت `32-bit`** يخلي مرحلة IF تجيب أمر جديد كل دورة بسهولة عكس x86 متغير الطول.',
        '**أشكال محدودة ومنتظمة** تثبت مكان `rs` و `rt` فتقدر ID تفك الأمر وتقرأ الـ Registers في نفس الدورة.',
        '**معمارية Load/Store** تحصر الوصول للذاكرة في `lw` و `sw`، فمرحلة EX تحسب العنوان و MEM تقرأ الذاكرة بنظام.',
        '**بيانات مصفوفة (Aligned)** تضمن إن كل كلمة تتحمل في دورة MEM واحدة من غير ما تتقسم على دورتين.',
      ],
    },
    {
      kind: 'check',
      question:
        'Why does keeping source register fields (rs and rt) at fixed bit positions across MIPS formats save an extra pipeline stage?',
      answer:
        'لأن الهاردوير يقدر يقرأ قيم `rs` و `rt` من الـ Register File في نفس لحظة فك الشفرة داخل مرحلة ID بدل ما يستنى مرحلة إضافية لمعرفة أرقام السجلات أولاً.',
      hint: 'قارن بين قراءة الـ Registers أثناء Decode مقابل الانتظار لمرحلة بعد Decode.',
    },

    /* ==================== EXAM RECIPE ==================== */
    {
      kind: 'callout',
      id: 'c403-recipe',
      tone: 'rule',
      title: 'Exam Recipe: Solving Pipeline Timing & Speedup Problems',
      body: '',
      items: [
        'احسب زمن دورة Single-Cycle بجمع أزمنة المراحل الخمسة على أطول مسار وهو أمر `lw` دائماً.',
        'احسب زمن دورة Pipelined بأخذ القيمة العظمى لأبطأ مرحلة واحدة بين المراحل الخمسة.',
        'احسب زمن تنفيذ n أمر بالمعادلة `(k + n - 1) × T_stage` واحسب Latency الأمر الواحد بالمعادلة `k × T_stage` دائماً.',
        'احسب الـ Speedup المستقر بقسمة `T_single / T_stage` ولو قسمت أبطأ مرحلة للنصف راجع باقي المراحل لاكتشاف أبطأ مرحلة جديدة.',
        'في مسائل نسبة استغلال الوحدات مثل P&H Ex 4.8 أو عد دورات الحلقات مثل Final 2011 Q4 اجمع نسب الأوامر المستخدمة للوحدة أو تتبع كل تكرار بدقة.',
      ],
    },

    /* ==================== WORKED EXAMPLES ==================== */
    {
      kind: 'example',
      id: 'c403-examples',
      title: 'Stage Latencies, Stage Splitting & Resource Utilization',
      source: 'P&H Ex 4.8',
      prompt:
        'A processor has stage latencies IF = 250 ps, ID = 350 ps, EX = 150 ps, MEM = 300 ps, WB = 200 ps, and instruction mix ALU = 45%, beq = 20%, lw = 20%, sw = 15%. Find: (a) Single-Cycle vs. Pipelined clock cycle time and steady-state speedup; (b) latency of a single lw instruction; (c) new steady-state speedup if the slowest stage is split in half; (d) utilization of Data Memory and the Register File Write Port.',
      steps: [
        {
          title: 'Part (a): Clock Cycle Time & Steady-State Speedup',
          detail:
            'نجمع المراحل الخمسة لحساب دورة Single-Cycle ونأخذ أبطأ مرحلة لحساب دورة Pipelined. بعدها نقسم الزمنين لنحصل على الـ Speedup المستقر.',
          latex:
            '\\begin{aligned} T_{\\text{single}} &= 250 + 350 + 150 + 300 + 200 = 1250\\text{ ps} \\\\ T_{\\text{pipe}} &= \\max(250, 350, 150, 300, 200) = 350\\text{ ps} \\\\ \\text{Speedup}_{\\infty} &= \\frac{1250}{350} \\approx 3.57\\times \\end{aligned}',
        },
        {
          title: 'Part (b): Total Latency of a Single lw Instruction',
          detail:
            'في Single-Cycle يخلص أمر `lw` في دورة واحدة زمنها `1250 ps` كاملة. أما في الـ Pipeline فيمر بخمس دورات زمن كل منها `350 ps` فتزيد الـ Latency.',
          latex:
            '\\text{Latency}_{\\text{single}} = 1250\\text{ ps}, \\qquad \\text{Latency}_{\\text{pipe}} = 5 \\times 350 = 1750\\text{ ps}',
        },
        {
          title: 'Part (c): Splitting the Slowest Stage (ID) in Half',
          detail:
            'أبطأ مرحلة هي ID بزمن `350 ps` ولما نقسمها تتحول لمرحلتين كل واحدة `175 ps` فقط. نراجع باقي المراحل فنجد أن MEM أصبحت أبطأ مرحلة جديدة بزمن `300 ps` بالضبط.',
          latex:
            '\\begin{aligned} T_{\\text{pipe, new}} &= \\max(250, 175, 175, 150, 300, 200) = 300\\text{ ps} \\\\ \\text{Speedup}_{\\text{new}} &= \\frac{1250}{300} \\approx 4.17\\times \\end{aligned}',
        },
        {
          title: 'Part (d): Data Memory & Register File Write Port Utilization',
          detail:
            'الـ Data Memory تستخدمها أوامر `lw` و `sw` فقط بينما Register File Write Port تستخدمه الأوامر التي تكتب في سجل وهي ALU و `lw` فقط.',
          latex:
            '\\text{Data Memory} = 20\\% + 15\\% = 35\\%, \\qquad \\text{RF Write Port} = 45\\% + 20\\% = 65\\%',
          table: {
            headers: ['Resource', 'Instructions Using It', 'Utilization'],
            rows: [
              ['Data Memory', 'lw (20%) + sw (15%)', '35%'],
              ['Register File Write Port', 'ALU (45%) + lw (20%)', '65%'],
            ],
          },
        },
      ],
      final:
        '(a) 1250 ps vs. 350 ps (3.57×); (b) 1250 ps vs. 1750 ps; (c) 300 ps → 4.17×; (d) Data Memory 35%, RF Write Port 65%.',
      verify:
        'تأكد إن `3.57×` أقل من `5×` بسبب عدم توازن المراحل. وكمان `4.17×` أقل من `6×` لأن MEM أصبحت عنق الزجاجة الجديد.',
      trap: 'أشهر خطأ بعد تقسيم ID هو القسمة على `175 ps` ونسيان إن MEM زمنها `300 ps` وهي الأبطأ الجديدة.',
    },
    {
      kind: 'example',
      title: 'Loop Execution Time: Single-Cycle vs. Ideal 5-Stage Pipeline',
      source: 'Final 2011 Q4',
      prompt:
        'For the C loop for (i = 0; i < n; i++) z[i] = z[i + 1]; with $s0 = i, $s1 = n, and $s2 = &z[0], count the dynamic instructions executed as a function of n and compare execution time on Single-Cycle (800 ps) versus an ideal 5-stage pipeline (200 ps).',
      code: `      add  $s0, $0, $0      # i = 0 (runs once)
Loop: slt  $t0, $s0, $s1    # $t0 = (i < n)
      beq  $t0, $0, Exit    # exit loop if i >= n
      sll  $t1, $s0, 2      # $t1 = 4 * i
      add  $t1, $t1, $s2    # $t1 = &z[i]
      lw   $t2, 4($t1)      # $t2 = z[i + 1]
      sw   $t2, 0($t1)      # z[i] = $t2
      addi $s0, $s0, 1      # i = i + 1
      j    Loop             # repeat
Exit:`,
      language: 'mips',
      steps: [
        {
          title: 'Step 1: Count Dynamic Instructions Executed',
          detail:
            'أمر التهيئة يتنفذ مرة واحدة ثم كل دورة كاملة من الـ n دورات تنفذ 8 أوامر. عند الخروج لما يصبح الشرط خطأ يتنفذ أمران إضافيان هما `slt` و `beq` فقط.',
          latex: 'N(n) = 1 + 8n + 2 = 8n + 3\\text{ instructions}',
        },
        {
          title: 'Step 2: Single-Cycle Cycles & Execution Time',
          detail:
            'في Single-Cycle كل أمر يحتاج دورة واحدة كاملة بزمن `800 ps` فعدد الدورات يساوي عدد الأوامر المنفذة مباشرة.',
          latex:
            '\\text{Cycles}_{\\text{single}} = 8n + 3, \\qquad T_{\\text{single}}(n) = (8n + 3) \\times 800\\text{ ps}',
        },
        {
          title: 'Step 3: Ideal 5-Stage Pipeline Cycles & Execution Time',
          detail:
            'نعوض في معادلة الـ Pipeline المثالي مع خمس مراحل وزمن دورة `200 ps` لكل مرحلة.',
          latex:
            '\\begin{aligned} \\text{Cycles}_{\\text{pipe}} &= 5 + (8n + 3) - 1 = 8n + 7 \\\\ T_{\\text{pipe}}(n) &= (8n + 7) \\times 200\\text{ ps} \\end{aligned}',
        },
        {
          title: 'Step 4: Boundary Check & Steady-State Speedup',
          detail:
            'نجرب `n = 0` فيطلع 3 أوامر ونجرب `n = 1` فيطلع 11 أمراً مطابقاً للتتبع اليدوي. ومع زيادة `n` يقترب التسريع من `4.00×` بالضبط.',
          latex:
            '\\lim_{n \\to \\infty} \\frac{(8n + 3) \\times 800}{(8n + 7) \\times 200} = \\frac{800}{200} = 4.00\\times',
          table: {
            headers: ['Value of n', 'Dynamic Instructions', 'Single-Cycle Time', 'Pipelined Time'],
            rows: [
              ['n = 0', '3', '2400 ps', '1400 ps'],
              ['n = 1', '11', '8800 ps', '3000 ps'],
              ['Large n', '8n + 3', '(8n + 3) × 800 ps', '(8n + 7) × 200 ps'],
            ],
          },
        },
      ],
      final:
        'Dynamic count = 8n + 3; Single-Cycle = (8n + 3) × 800 ps; Ideal Pipeline = (8n + 7) × 200 ps; Steady-state speedup → 4.00×.',
      verify:
        'عند `n = 0` يتنفذ أمر التهيئة ثم `slt` ثم `beq` للخروج مباشرة. المجموع 3 أوامر وهو نفس ناتج `8(0) + 3 = 3` بالضبط.',
      trap: 'لا تنسَ أمري الخروج الأخيرين `slt` و `beq` عند نهاية الحلقة وإلا هيطلع عدد الأوامر ناقص 2.',
    },

    /* ==================== COMMON MISTAKES ==================== */
    {
      kind: 'callout',
      tone: 'trap',
      title: 'Common Mistakes',
      body: '',
      items: [
        'افتراض إن الـ Pipeline ذو 5 مراحل يدي `5×` تسريع دايماً مع إن عدم توازن المراحل يوقف التسريع عند `T_single / T_stage` فقط.',
        'الخلط بين Throughput و Latency والظن إن الـ Pipelining يسرع الأمر الواحد بينما هو يرفع زمن الأمر إلى `k × T_stage` فعلياً.',
        'نسيان إضافة دورات الملء `k - 1` في المعادلة `(k + n - 1) × T_stage` لما يكون عدد الأوامر `n` صغير.',
        'قسمة زمن أبطأ مرحلة على 2 بعد تقسيمها بدون مراجعة باقي المراحل لاكتشاف أبطأ مرحلة جديدة.',
      ],
    },
  ],
  keyTakeaways: [
    'الـ Pipelining يداخل تنفيذ عدة أوامر لرفع الـ Throughput بدون تقليل الـ Latency بتاعة الأمر الواحد.',
    'مراحل MIPS الخمسة هي IF و ID و EX و MEM و WB مع تقسيم دورة Register File للكتابة أولاً ثم القراءة ثانياً.',
    'زمن دورة Single-Cycle هو مجموع المراحل بينما زمن دورة Pipelined هو زمن أبطأ مرحلة واحدة فقط.',
    'الزمن الكلي لتنفيذ n أمر في Pipeline مثالي هو `(k + n - 1) × T_stage` والـ Speedup المستقر هو `T_single / T_stage` دايماً.',
    'عدم توازن المراحل ووقت الملء والتفريغ يمنع الوصول لتسريع `5×` الكامل فيوقف تسريع مثال الكتاب عند `4.0×` بالضبط.',
    'ثبات طول الأمر `32-bit` وانتظام الأشكال ومعمارية Load/Store ومحاذاة الذاكرة تجعل MIPS مثالياً للـ Pipelining.',
  ],
  quiz: [
    {
      id: 'c403-q1',
      topic: 'ch4-pipelining',
      difficulty: 'easy',
      type: 'mcq',
      prompt: 'What determines the minimum clock cycle time of a pipelined processor?',
      options: [
        'The sum of all five pipeline stage latencies',
        'The average latency of the five pipeline stages',
        'The latency of the single slowest pipeline stage',
        'The latency of the instruction fetch (IF) stage only',
      ],
      answer: 2,
      explanation:
        'في الـ Pipeline كل المراحل تشتغل على نفس إشارة الساعة عشان كده زمن الدورة لازم يكفي أبطأ مرحلة واحدة فقط.',
    },
    {
      id: 'c403-q2',
      topic: 'ch4-pipelining',
      difficulty: 'medium',
      type: 'numeric',
      prompt:
        'Using the Fig 4.26 stage latencies (IF = 200, ID = 100, EX = 200, MEM = 200, WB = 100 ps), what is the total execution time (in ps) for 6 independent instructions on an ideal 5-stage pipeline?',
      answer: 2000,
      tolerance: 0,
      unit: 'ps',
      expectFormat: 'decimal',
      diagnoseWrong: [
        {
          value: 1200,
          tolerance: 1,
          message: 'أنت نسيت دورات الملء الأربع (k - 1 = 4). استخدم (5 + 6 - 1) × 200 = 2000 ps.',
        },
        {
          value: 4800,
          tolerance: 1,
          message: 'القيمة 4800 ps هي زمن Single-Cycle (6 × 800) مش زمن الـ Pipeline.',
        },
      ],
      explanation:
        'زمن أبطأ مرحلة هو `200 ps` وعدد الدورات هو `5 + 6 - 1 = 10` دورات فيكون الزمن الكلي `2000 ps` بالضبط.',
    },
    {
      id: 'c403-q3',
      topic: 'ch4-pipelining',
      difficulty: 'easy',
      type: 'truefalse',
      prompt:
        'Pipelining reduces the execution latency of an individual instruction compared to a single-cycle processor.',
      answer: 'False',
      explanation:
        'الـ Pipelining يرفع الـ Throughput فقط بينما Latency الأمر الواحد تزيد من `800 ps` إلى `1000 ps` في مثال الكتاب.',
    },
    {
      id: 'c403-q4',
      topic: 'ch4-pipelining',
      difficulty: 'easy',
      type: 'truefalse',
      prompt:
        'In the 5-stage MIPS pipeline, Register File writes happen in the first half of a clock cycle and reads happen in the second half.',
      answer: 'True',
      explanation:
        'تقسيم دورة الـ Register File للكتابة أولاً في WB ثم القراءة ثانياً في ID يسمح بحدوث العمليتين في نفس الدورة بدون تعارض.',
    },
    {
      id: 'c403-q5',
      topic: 'ch4-pipelining',
      difficulty: 'exam',
      type: 'numeric',
      source: 'P&H Ex 4.8',
      prompt:
        'Given stage latencies IF = 250 ps, ID = 350 ps, EX = 150 ps, MEM = 300 ps, WB = 200 ps (Single-Cycle = 1250 ps), if the slowest stage (ID) is split into two equal 175 ps stages, what is the new steady-state speedup?',
      answer: 4.17,
      tolerance: 0.05,
      unit: '×',
      expectFormat: 'decimal',
      diagnoseWrong: [
        {
          value: 7.14,
          tolerance: 0.1,
          message: 'بعد تقسيم ID إلى 175 ps تصبح MEM (300 ps) هي أبطأ مرحلة جديدة وليس 175 ps.',
        },
        {
          value: 3.57,
          tolerance: 0.05,
          message: 'القيمة 3.57× هي التسريع قبل تقسيم مرحلة ID.',
        },
      ],
      explanation:
        'بعد تقسيم ID إلى مرحلتين كل منهما `175 ps` تصبح MEM أبطأ مرحلة بزمن `300 ps` فيكون التسريع الجديد `1250 / 300 = 4.17×` تقريباً.',
    },
    {
      id: 'c403-q6',
      topic: 'ch4-pipelining',
      difficulty: 'medium',
      type: 'truefalse',
      prompt:
        'An ideal 5-stage pipeline with stage delays of 200, 100, 200, 200, and 100 ps achieves a steady-state speedup of 5.0× over an 800 ps single-cycle processor.',
      answer: 'False',
      explanation:
        'بسبب عدم توازن المراحل يبقى زمن الدورة `200 ps` فيكون الـ Speedup المستقر `800 / 200 = 4.0×` وليس `5.0×` أبداً.',
    },
    {
      id: 'c403-q7',
      topic: 'ch4-pipelining',
      difficulty: 'medium',
      type: 'mcq',
      prompt:
        'Which MIPS ISA design property allows instruction decoding and source register reading to occur simultaneously in the ID stage?',
      options: [
        'Aligned memory operands for lw and sw',
        'Few regular instruction formats with rs and rt in fixed bit positions',
        'Variable-length instructions ranging from 1 to 15 bytes',
        'Allowing arithmetic instructions to operate directly on memory operands',
      ],
      answer: 1,
      explanation:
        'تثبيت مكان حقلي `rs` و `rt` في نفس البتات بكل الأشكال يسمح للهاردوير بقراءة السجلات أثناء فك الشفرة في نفس مرحلة ID مباشرة.',
    },
    {
      id: 'c403-q8',
      topic: 'ch4-pipelining',
      difficulty: 'medium',
      type: 'truefalse',
      prompt:
        'Because MIPS is a load/store architecture, arithmetic instructions such as add and sub do not access Data Memory during the MEM stage.',
      answer: 'True',
      explanation:
        'في معمارية Load/Store أوامر `lw` و `sw` فقط تتعامل مع Data Memory بينما أوامر الحساب تمر عبر MEM بدون قراءة أو كتابة.',
    },
  ],
}
