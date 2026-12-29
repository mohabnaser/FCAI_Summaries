import type { Lesson } from '../../../types'

export const lessonC502: Lesson = {
  id: 'c5-02-memory-technologies',
  chapter: 5,
  order: 2,
  title: 'Memory Technologies: SRAM, DRAM, Flash & Magnetic Disk (§5.2)',
  titleEn: 'Memory Technologies: SRAM, DRAM, Flash & Magnetic Disk (§5.2)',
  summary:
    'التقنيات الأربعة التي تُبنى منها الهرمية الذاكرية (§5.2 ومحاضرة د. أحمد موسى): جداول مقارنة السرعة والسعر (1997 مقابل 2012)، الفارق المعماري بين **SRAM** (6–8 ترانزستور، بلا Refresh) و **DRAM** (1T+1C، Row Buffer، **DDR4-3200 / PC25600**، Banks & Interleaving)، ذاكرة **Flash (EEPROM)** و **Wear Leveling**، وحسابات زمن وصول القرص الصلب **Magnetic Disk** (`Seek + Rotational Latency + Transfer`).',
  minutes: 24,
  difficulty: 'medium',
  topic: 'ch5-memory-tech',
  sections: [
    { section: '§5.2', pages: 'pp. 378–383', note: 'SRAM, DRAM (Row Buffer, SDRAM, DDR4, Interleaving, DIMMs), Flash (Wear Leveling) & Magnetic Disk Access Time' },
    { section: 'Dr. Moussa Lecture', pages: 'Ch 5 Lecture (47:59–49:47)', note: '1997 vs. 2012 Access Time & Cost/GiB Comparison Tables' },
  ],
  examBadges: ['P&H §5.2 2012 Table', 'Dr. Moussa 1997 vs 2012', 'DDR4 PC25600', 'Disk Latency Formula'],
  anchors: [
    { id: 'c502-map', label: 'Lesson Map' },
    { id: 'c502-overview', label: '4 Technologies: 1997 vs 2012' },
    { id: 'c502-sram-dram', label: 'SRAM vs. DRAM & DDR4 Tricks' },
    { id: 'c502-flash', label: 'Flash Memory & Wear Leveling' },
    { id: 'c502-disk', label: 'Magnetic Disk & Access Time' },
    { id: 'c502-examples', label: 'Worked Calculations' },
  ],
  blocks: [
    {
      kind: 'mindmap',
      id: 'c502-map',
      title: 'Lesson Map: Four Primary Memory Technologies (§5.2)',
      subtitle: 'Understanding the 10,000,000× speed gap and 10,000× cost gap across memory layers',
      root: {
        id: 'c502-root',
        label: 'Memory Technologies (§5.2)',
        sublabel: 'SRAM · DRAM · Flash · Disk',
        tone: 'blue',
        children: [
          { id: 'c502-m1', label: '1. SRAM (Caches)', sublabel: '0.5–2.5 ns · 6–8T · On-Chip', tone: 'rose' },
          { id: 'c502-m2', label: '2. DRAM (Main RAM)', sublabel: '50–70 ns · Row Buffer · DDR4', tone: 'blue' },
          { id: 'c502-m3', label: '3. Flash (SSD / PMD)', sublabel: '5–50 µs · Nonvolatile · Wear Leveling', tone: 'amber' },
          { id: 'c502-m4', label: '4. Magnetic Disk (HDD)', sublabel: '5–20 ms · Seek + Rotate + Transfer', tone: 'emerald' },
        ],
      },
    },

    /* ==================== PART 1: 4 TECHNOLOGIES TABLE ==================== */
    {
      kind: 'concept',
      id: 'c502-overview',
      badge: '§5.2 · p. 378 & Dr. Moussa Slides',
      title: 'The Four Primary Memory Technologies (1997 vs. 2012 Evolution)',
      titleEn: 'The Four Primary Memory Technologies',
      intuition:
        'ليه مينفعش نبني الـ RAM كلها من SRAM أو نخلي الكاش من Magnetic Disk؟ بص على الفجوة المهولة في جدول الكتاب (p. 378) وجدول د. موسى: من الـ SRAM للـ Magnetic Disk السرعة بتبطأ **أكتر من 10 مليون مرة**، وفي المقابل سعر الـ GiB بيرخص **10,000 مرة**!',
      points: [
        '**SRAM (Static RAM):** الأسرع والأغلى (`0.5–2.5 ns`, `$500–$1000/GiB`) → تُستخدم في **CPU Caches**.',
        '**DRAM (Dynamic RAM):** أبطأ من SRAM بحوالي `25–100×` وأرخص بحوالي `50×` (`50–70 ns`, `$10–$20/GiB`) → تُستخدم في **Main Memory**.',
        '**Flash Memory (EEPROM / SSD):** غير متطايرة (**Nonvolatile**)، أبطأ من DRAM بـ `100–1,000×` (`5,000–50,000 ns`, `$0.75–$1.00/GiB`) → الذاكرة الثانوية في الموبايلات واللابتوبات.',
        '**Magnetic Disk (HDD):** غير متطايرة وميكانيكية، أبطأ من DRAM بـ **`100,000×`** (`5,000,000–20,000,000 ns`, `$0.05–$0.10/GiB`) → أضخم وأرخص تخزين في السيرفرات.',
      ],
    },
    {
      kind: 'table',
      title: 'Official Memory Technology Comparison: P&H 5e (2012) & Dr. Moussa (1997)',
      headers: ['Technology', 'Access Time (2012)', 'Cost / GiB (2012)', '1997 Baseline (Dr. Moussa)', 'Volatility & Primary Role'],
      ltrColumns: [0, 1, 2, 3],
      rows: [
        ['**SRAM**', '`0.5–2.5 ns`', '`$500–$1000`', '`5–25 ns` · `$100–$250/MB`', 'Volatile — On-Chip L1/L2/L3 Caches'],
        ['**DRAM**', '`50–70 ns`', '`$10–$20`', '`60–120 ns` · `$5–$10/MB`', 'Volatile — Main Memory (RAM)'],
        ['**Flash**', '`5,000–50,000 ns` (`5–50 µs`)', '`$0.75–$1.00`', '— (Post-PC era)', 'Nonvolatile — PMDs & SSDs'],
        ['**Magnetic Disk**', '`5,000,000–20,000,000 ns` (`5–20 ms`)', '`$0.05–$0.10`', '`10–20 ms` · `$0.10–$0.20/MB`', 'Nonvolatile — Server Bulk Storage'],
      ],
      note: 'ملاحظة تطور تاريخي (Fig. 5.5 p. 380): سعة شريحة DRAM تضاعفت `4×` كل 3 سنوات حتى 1996 (سعر الـ GiB نزل من `$1,500,000` سنة 1980 إلى `$1–$20` سنة 2012!)، لكن زمن الوصول تحسن ببطء شديد (`250 ns → 35 ns`)!',
    },
    {
      kind: 'diagram',
      variant: 'memory-tech-pyramid',
      title: 'Log-Scale Latency/Cost Comparison, DRAM Row-Buffer/DDR4 & Magnetic Disk Access (§5.2)',
      caption: 'شاهد كيف تعوّض DRAM بطء فتح الصف (`35 ns`) بقراءة فائقة السرعة من الـ **Row Buffer** (`0.8 ns`) وتقنية **DDR4**.',
    },

    /* ==================== PART 2: SRAM VS DRAM & DDR4 ==================== */
    {
      kind: 'concept',
      id: 'c502-sram-dram',
      badge: '§5.2 · pp. 379–381 (Fig. 5.4)',
      title: 'SRAM vs. DRAM Internals: Refresh, Row Buffer, DDR4 & Interleaving',
      titleEn: 'SRAM vs. DRAM Internals, DDR4 & Interleaving',
      intuition:
        'ليه الـ SRAM أغلى وأسرع بكتير من الـ DRAM رغم إن الاتنين دوائر سيليكون؟ السر في عدد الترانزستورات جوه خلية البت الواحدة!',
      points: [
        '**SRAM (6–8 Transistors/bit):** بتخزن البت في دائرة مستقرة (Flip-Flop) فتحتفظ بالقيمة طالما الكهرباء واصلة، **لا تحتاج Refresh**، والقراءة لا تدمّر القيمة، والـ Access Time قريب جدًا من الـ Cycle Time. بفضل قانون مور، اليوم كل مستويات الكاش مدمجة مباشرة على نفس شريحة الـ CPU.',
        '**DRAM (1 Transistor + 1 Capacitor/bit):** بتخزن البت كشحنة كهربائية على مكثف صغير جدًا → **أعلى كثافة وأرخص بكتير** من SRAM! لكن الشحنة بتتسرب خلال بضعة milliseconds، والقراءة بتفرّغ المكثف (**Destructive Read**)، فلازم **Periodic Refresh** (إعادة قراءة وكتابة **صف كامل** مرة واحدة في خطوتين باستخدام Two-Level Row/Column Decoding).',
        '**حيل تسريع الـ DRAM (pp. 379–381):**\n  • **Row Buffer (يستغل Spatial Locality):** عند فتح صف (`Act`, ~`35 ns`)، يتنسخ الصف كله في Buffer شبيه بالـ SRAM فتصبح قراءة الأعمدة المتتالية منه فائقة السرعة (~`0.8 ns` في 2012!).\n  • **SDRAM & DDR (Double Data Rate):** إضافة ساعة Clock تتيح النقل المتتابع (Burst) بدون إعادة إرسال العنوان، و **DDR** تنقل بيانات على **الحافتين الصاعدة والهابطة** (مثلاً `DDR4-3200` تعمل بتردد `1600 MHz` لتنقل `3200 million transfers/sec`).\n  • **Banks & Address Interleaving:** تقسيم الشريحة لعدة Banks (مثلاً 4 Banks) لكل منها Row Buffer خاص، فندوّر الوصول بينهم لمضاعفة الـ Bandwidth.\n  • **DIMMs & Memory Rank:** لوحة السيرفر (**DIMM**) عرضها `8 bytes` وتحوي `4–16` شريحة DRAM (مجموعة الشرائح التي تشترك في خطوط العناوين اسمها **Memory Rank**). إذن شريحة `DDR4-3200` على DIMM بعرض `8 bytes` تعطي `8 × 3200 = 25,600 MB/s` وتُسمى **`PC25600`**! *(وتُقاس سرعة الذاكرة خلف الكاش بمعيار **STREAM benchmark**).*',
      ],
      keyTerms: [
        { term: 'Row Buffer', meaning: 'ذاكرة سريعة شبيهة بالـ SRAM داخل DRAM تحفظ الصف المفتوح حاليًا لقراءة الأعمدة المتجاورة بسرعة هائلة.' },
        { term: 'DDR (Double Data Rate)', meaning: 'نقل البيانات على الحافتين الصاعدة والهابطة لساعة الـ DRAM (`DDR4-3200` ← ساعة `1600 MHz`).' },
        { term: 'Address Interleaving', meaning: 'توزيع العناوين وتدوير الوصول بين عدة DRAM Banks بالتوازي لمضاعفة الـ Bandwidth.' },
        { term: 'Memory Rank', meaning: 'مجموعة شرائح DRAM داخل الـ DIMM التي تشترك في نفس خطوط العناوين وتعمل معًا لتوفير عرض النقل.' },
      ],
    },

    /* ==================== PART 3: FLASH MEMORY ==================== */
    {
      kind: 'concept',
      id: 'c502-flash',
      badge: '§5.2 · p. 381',
      title: 'Flash Memory (EEPROM) & Wear Leveling',
      titleEn: 'Flash Memory & Wear Leveling',
      intuition:
        'في الموبايلات والـ SSDs محتاجين ذاكرة غير متطايرة (**Nonvolatile**) تتحمل الصدمات (عكس الأقراص الميكانيكية) وأسرع 1000× من الـ HDD — وهي **Flash Memory** (نوع من الـ **EEPROM**). لكن عندها عيب فيزيائي مهم:',
      points: [
        '**تآكل الخلايا بالكتابة (Write Wear-Out):** عكس الـ DRAM والـ Magnetic Disk، تكرار الكتابة على نفس البت في Flash يتلفه بعد عدد محدد من الدورات.',
        '**الحل — Wear Leveling:** متحكم الـ Flash (**Flash Controller**) يوزّع عمليات الكتابة بالتساوي بإعادة توجيه (Remapping) البلوكات اللي اتكتب عليها كتير إلى بلوكات أقل استخدامًا — وده كمان بيزوّد الـ **Yield** في التصنيع لأنه يقدر يعزل الخلايا المعيوبة مصنعيًا!',
        '**المقايضة:** الـ **Wear Leveling** بيقلل الأداء المحتمل للـ Flash شوية لكنه ضروري لإطالة عمر الجهاز، ويجعل Flash أسرع `1000×` من القرص الصلب وأكثر متانة للصدمات.',
      ],
    },

    /* ==================== PART 4: MAGNETIC DISK ==================== */
    {
      kind: 'concept',
      id: 'c502-disk',
      badge: '§5.2 · pp. 381–383 (Fig. 5.6)',
      title: 'Magnetic Hard Disk Structure & 3-Stage Access Time',
      titleEn: 'Magnetic Hard Disk Structure & Access Time',
      intuition:
        'القرص الصلب الميكانيكي (HDD) أرخص 10–100× من Flash وبدون مشكلة تآكل الكتابة، لكنه أبطأ `100,000×` من DRAM لأن فيه أجزاء ميكانيكية بتلف وتتحرك!',
      points: [
        '**الهيكل الميكانيكي (Fig. 5.6):** مجموعة أقراص معدنية (**Platters**) تدور حول محور بسرعة `5,400` إلى `15,000 RPM`؛ كل سطح مقسم لدوائر متحدة المركز اسمها **Tracks**، وكل Track مقسم إلى **Sectors** (`512` إلى `4096 bytes` — أصغر وحدة قراءة/كتابة)، ومجموعة الـ Tracks الموجودة تحت كل الرؤوس في نفس اللحظة اسمها **Cylinder**.',
        '**المراحل الثلاث للوصول للبيانات:** (1) **Seek Time** لتحريك ذراع الرأس فوق الـ Track المطلوب (`3–13 ms` مُعلَنة، وفعليًا `25%–33%` منها بسبب Disk Locality)؛ (2) **Rotational Latency** انتظار دوران الـ Sector ليصل تحت الرأس (**متوسطها نصف لفة كاملة!**)؛ (3) **Transfer Time** نقل البتات (`100–200 MB/s` من السطح، وتصل لـ `750 MB/s` من كاش المتحكم).',
        '**تنظيم Serpentine الحديث:** الأقراص الحديثة ترتب البلوكات المتتالية بنمط متعرج (Serpentine) على سطح واحد للحفاظ على كثافة البتات وتسريع النقل التسلسلي.',
      ],
    },
    {
      kind: 'formula',
      title: 'Magnetic Disk Access Time & Average Rotational Latency (P&H §5.2, p. 383)',
      latex: 'T_{\\text{disk}} = T_{\\text{seek}} + T_{\\text{rot,avg}} + T_{\\text{transfer}}, \\qquad T_{\\text{rot,avg}} = \\frac{0.5\\text{ rotation}}{\\text{RPM} / 60\\text{ s/min}} = \\frac{30}{\\text{RPM}}\\text{ s}',
      meaning:
        'في المتوسط، الـ Sector المطلوب بيكون في منتصف الطريق دورانيًا (**نصف لفة = `0.5 rotation`**)، فنقسم `0.5` على عدد اللفات في الثانية (`RPM / 60`)، أو بالاختصار السريع: **`30,000 / RPM` بوحدة `ms`**!',
      variables: [
        { sym: '\\text{RPM}', desc: 'Revolutions Per Minute (مثل 5400، 7200، 10000، أو 15000 RPM)' },
        { sym: 'T_{\\text{rot,avg}}', desc: 'متوسط زمن الانتظار الدوراني (عند 5400 RPM = `5.56 ms`، وعند 15000 RPM = `2.00 ms`)' },
      ],
      trap: 'تذكر إن المتوسط هو **نصف لفة (`0.5`)** وليس لفة كاملة، واقسم `RPM` على `60` للتحويل من دقيقة إلى ثانية!',
    },

    /* ==================== WORKED EXAMPLES ==================== */
    {
      kind: 'example',
      id: 'c502-examples',
      title: 'Worked Example 1: Magnetic Disk Access Time (P&H §5.2 p. 383)',
      source: 'P&H 5th Ed §5.2 (p. 383)',
      prompt:
        'Calculate the total average time (in `ms`) to read a `4 KB` sector from a **`5400 RPM`** magnetic disk with an average seek time of **`6 ms`** and a sustained transfer rate of **`100 MB/s`** (ignore controller overhead).',
      steps: [
        {
          title: 'Step 1: Compute Average Rotational Latency (0.5 Rotation)',
          detail: 'عند `5400 RPM` يكون عدد اللفات في الثانية `5400 / 60 = 90 rev/s`:',
          latex: 'T_{\\text{rot,avg}} = \\frac{0.5}{5400 / 60} = \\frac{30}{5400}\\text{ s} = 0.00556\\text{ s} \\approx 5.56\\text{ ms}',
        },
        {
          title: 'Step 2: Compute Transfer Time for 4 KB at 100 MB/s',
          detail: 'نحوّل `4 KB = 4,000 B` (أو `4,096 B`) ونقسم على `100 × 10⁶ B/s`:',
          latex: 'T_{\\text{transfer}} = \\frac{4 \\times 10^3}{100 \\times 10^6} = 0.00004\\text{ s} = 0.04\\text{ ms}',
        },
        {
          title: 'Step 3: Sum All 3 Components',
          detail: 'لاحظ إن زمن النقل (`0.04 ms`) ضئيل جدًا مقارنة بالأزمنة الميكانيكية (`Seek + Rotation = 11.56 ms`)!',
          latex: 'T_{\\text{disk}} = 6 + 5.56 + 0.04 = \\mathbf{11.60\\text{ ms}}',
        },
      ],
      final: 'Average disk access time ≈ **`11.60 ms`** (أكثر من 99.6% من الوقت ضاع في الحركة الميكانيكية للذراع والدوران!).',
    },
    {
      kind: 'example',
      title: 'Worked Example 2: DDR4-3200 Clock Frequency & DIMM Bandwidth (P&H p. 380–381)',
      source: 'P&H 5th Ed §5.2 (pp. 380–381)',
      prompt:
        'A server uses a standard **8-byte-wide DIMM** built from **DDR4-3200** SDRAM chips.\n(a) What is the actual clock frequency of the DRAM chips (in `MHz`)?\n(b) What is the peak bandwidth of this DIMM (in `MB/s`), and what PC-name does it receive?',
      steps: [
        {
          title: 'Part (a): Divide Transfer Rate by 2 for Double Data Rate (DDR)',
          detail: 'لأن DDR تنقل على الحافتين الصاعدة والهابطة (نقلتين في كل دورة ساعة):',
          latex: 'f_{\\text{clock}} = \\frac{3200\\text{ MT/s}}{2} = \\mathbf{1600\\text{ MHz}}',
        },
        {
          title: 'Part (b): Multiply Transfers/sec by DIMM Width (8 Bytes)',
          detail: 'عرض الـ DIMM = `8 bytes` × `3200 million transfers/sec`:',
          latex: '\\text{Bandwidth} = 8\\text{ B} \\times 3200\\text{ MT/s} = \\mathbf{25{,}600\\text{ MB/s}} \\implies \\textbf{PC25600}',
        },
      ],
      final: '(a) **`1600 MHz`** clock · (b) **`25,600 MB/s`** peak bandwidth (**`PC25600`**).',
    },
    {
      kind: 'check',
      question: 'Why does DRAM require periodic refresh whereas SRAM does not, and how does DRAM avoid spending all its time refreshing bit-by-bit?',
      answer: 'لأن الـ DRAM تخزن البت كشحنة على **مكثف (Capacitor)** تتسرب خلال بضعة ملي ثانية (عكس الـ SRAM المستقرة بـ 6–8 ترانزستور). وتتجنب DRAM تضييع الوقت بفضل **Two-Level Decoding** الذي يسمح بإعادة تنشيط (Refresh) **صف كامل (Row)** مرة واحدة بدورة قراءة ثم كتابة!',
      hint: 'افتكر الفرق بين خلية 1T+1C وخلية 6–8T، وهيكل الصفوف والأعمدة في Fig. 5.4.',
    },
  ],
  keyTakeaways: [
    'التقنيات الأربعة (2012): **SRAM** (`0.5–2.5 ns`, `$500–$1000/GiB`)، **DRAM** (`50–70 ns`, `$10–$20/GiB`)، **Flash** (`5–50 µs`, `$0.75–$1.00/GiB`)، **Magnetic Disk** (`5–20 ms`, `$0.05–$0.10/GiB`).',
    '**SRAM** (6–8T، بدون Refresh) للكاش؛ **DRAM** (1T+1C، تحتاج Refresh للصفوف) للـ RAM وتُسرَّع بـ **Row Buffer**، **DDR** (حافتين: `DDR4-3200 = 1600 MHz → PC25600`)، و **Address Interleaving** عبر عدة Banks.',
    '**Flash (EEPROM)** غير متطايرة ومتينة للصدمات، وتستخدم **Wear Leveling** لتوزيع الكتابات وإطالة العمر وتحسين الـ Yield.',
    'زمن وصول القرص الصلب = **`Seek Time + Rotational Latency (30,000 / RPM ms) + Transfer Time`** — والأجزاء الميكانيكية تجعله أبطأ `~100,000×` من DRAM.',
  ],
  quiz: [
    {
      id: 'c5-02-q1',
      topic: 'ch5-memory-tech',
      difficulty: 'easy',
      type: 'mcq',
      prompt: 'Why is DRAM significantly denser and cheaper per bit than SRAM, yet slower and in need of periodic refresh?',
      options: [
        'DRAM uses mechanical spinning platters whereas SRAM uses flash cells',
        'DRAM stores each bit as charge on a tiny capacitor with 1 transistor (1T+1C), whereas SRAM uses 6–8 transistors per bit in a static latch',
        'DRAM is nonvolatile whereas SRAM loses data on power-off',
        'DRAM cannot be organized into rows and columns',
      ],
      answer: 'DRAM stores each bit as charge on a tiny capacitor with 1 transistor (1T+1C), whereas SRAM uses 6–8 transistors per bit in a static latch',
      explanation: 'خلية DRAM تحتاج ترانزستور واحد + مكثف فقط (كثافة عالية وسعر رخيص)، لكن الشحنة تتسرب فتحتاج Refresh؛ أما SRAM فـ 6–8 ترانزستورات فتكون أسرع ولا تحتاج Refresh.',
      source: 'P&H §5.2 p. 379',
    },
    {
      id: 'c5-02-q2',
      topic: 'ch5-memory-tech',
      difficulty: 'medium',
      type: 'numeric',
      prompt: 'A server DIMM is **8 bytes wide** and uses **DDR4-3200** SDRAM chips. What is the actual **clock frequency** of the DDR4-3200 chips (in `MHz`)?',
      answer: 1600,
      tolerance: 0,
      unit: 'MHz',
      expectFormat: 'decimal',
      diagnoseWrong: [
        { value: 3200, message: '`3200` هو معدل النقل (`3200 MT/s`)! لأن DDR تنقل على الحافتين الصاعدة والهابطة، اقسم على 2 ← `1600 MHz`!' },
        { value: 25600, message: '`25,600 MB/s` ده الـ Bandwidth بتاع الـ DIMM (`PC25600`)! المطلوب هنا تردد الساعة بالـ `MHz` = `3200 / 2 = 1600 MHz`.' },
      ],
      explanation: 'تقنية Double Data Rate (DDR) تنقل بيانات على الحافتين الصاعدة والهابطة لكل دورة ساعة، لذا `DDR4-3200` تعمل بتردد `3200 / 2 = 1600 MHz`.',
      source: 'P&H §5.2 p. 380',
    },
    {
      id: 'c5-02-q3',
      topic: 'ch5-memory-tech',
      difficulty: 'medium',
      type: 'numeric',
      prompt: 'What is the **average rotational latency** (in milliseconds `ms`) of a **`7200 RPM`** magnetic hard disk? (Round to 2 decimal places)',
      answer: 4.17,
      tolerance: 0.05,
      unit: 'ms',
      expectFormat: 'decimal',
      diagnoseWrong: [
        { value: 8.33, message: '`8.33 ms` ده زمن **لفة كاملة**! المتوسط هو **نصف لفة (`0.5`)** ← `8.33 / 2 = 4.17 ms`.' },
        { value: 5.56, message: '`5.56 ms` ده زمن القرص `5400 RPM`! هنا القرص `7200 RPM` ← `30,000 / 7200 = 4.17 ms`.' },
      ],
      explanation: '`T_rot,avg = 0.5 / (7200 / 60) = 30 / 7200 s = 0.004167 s = 4.17 ms`.',
      source: 'P&H §5.2 p. 383',
    },
    {
      id: 'c5-02-q4',
      topic: 'ch5-memory-tech',
      difficulty: 'easy',
      type: 'mcq',
      prompt: 'What is the purpose of **Wear Leveling** inside a Flash Memory (SSD) controller?',
      options: [
        'To periodically refresh leaking capacitors in DRAM cells',
        'To spin magnetic platters at constant RPM',
        'To spread writes evenly across flash blocks by remapping heavily written blocks to less-used blocks, preventing write wear-out',
        'To double the clock frequency of SRAM caches',
      ],
      answer: 'To spread writes evenly across flash blocks by remapping heavily written blocks to less-used blocks, preventing write wear-out',
      explanation: 'خلايا الـ Flash (EEPROM) تتآكل مع تكرار الكتابة، فيقوم المتحكم بعمل **Wear Leveling** لتوزيع الكتابات على كل البلوكات بالتساوي وعزل الخلايا التالفة.',
      source: 'P&H §5.2 p. 381',
    },
    {
      id: 'c5-02-q5',
      topic: 'ch5-memory-tech',
      difficulty: 'medium',
      type: 'mcq',
      prompt: 'In modern DRAM organization (P&H Fig. 5.4, p. 380–381), what is **Address Interleaving** across multiple DRAM banks?',
      options: [
        'Storing the most significant byte at the lowest address',
        'Rotating memory accesses simultaneously across multiple banks (each with its own row buffer) to multiply memory bandwidth',
        'Converting 2D arrays from row-major to column-major order',
        'Erasing an entire magnetic cylinder before every write',
      ],
      answer: 'Rotating memory accesses simultaneously across multiple banks (each with its own row buffer) to multiply memory bandwidth',
      explanation: 'توزيع وتدوير الوصول على عدة Banks في DRAM (كل Bank له Row Buffer مستقل) يسمح بتوريد البيانات من أكثر من Bank بالتوازي لمضاعفة الـ Bandwidth.',
      source: 'P&H §5.2 p. 381',
    },
    {
      id: 'c5-02-q6',
      topic: 'ch5-memory-tech',
      difficulty: 'easy',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'True',
      prompt: 'Both Flash memory and Magnetic Disk are **nonvolatile**, but Flash is roughly 1,000× faster and more rugged while Magnetic Disk has no write wear-out problem and costs 10–100× less per GiB.',
      explanation: 'صحيح! هذا هو الملخص الختامي المباشر لقسم §5.2 في الكتاب صـ 383.',
      source: 'P&H §5.2 p. 383',
    },
  ],
}
