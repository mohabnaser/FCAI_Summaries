import type { Lesson } from '../../../types'

export const lessonC101: Lesson = {
  id: 'c1-01-foundations',
  chapter: 1,
  order: 1,
  title: 'Foundations, Layers, Five Components & Memory',
  titleEn: 'Foundations, Layers, Five Components & Memory',
  summary:
    'الخريطة الكبيرة للكمبيوتر: فئات الأجهزة الكلاسيكية وعصر ما بعد الـ PC (`Classes of Computers`)، الفرق بين الوحدات العشرية والثنائية (`KB` vs `KiB`)، رحلة الكود من `C` إلى `Machine Language (Binary)`، المكونات الخمسة الكلاسيكية (`Five Classic Components`)، الـ `ISA` والـ `ABI`، مقارنة `Volatile` و `Non-Volatile Memory`، ثم شاشات العرض (`Frame Buffer`) والشبكات (`LAN`, `WAN`, `Wi-Fi`).',
  minutes: 26,
  difficulty: 'easy',
  topic: 'ch1-foundations',
  sections: [
    { section: '§1.1 Introduction', pages: '3–10', note: '3 classical classes, PostPC shift (PMD/WSC) & Fig. 1.1 units' },
    { section: '§1.3 Below Your Program', pages: '13–16', note: 'Software/Hardware layers & C → Assembly → Machine code (Fig. 1.4)' },
    { section: '§1.4 Under the Covers', pages: '16–24', note: '5 classic components, ISA/ABI, memory technologies, displays & networks' },
    { section: '§1.13 Exercises', pages: '54–55', note: 'Ex 1.1, Ex 1.3, Ex 1.4' },
  ],
  examBadges: ['P&H Ex 1.1', 'P&H Ex 1.3', 'P&H Ex 1.4'],
  anchors: [
    { id: 'c101-map', label: 'Lesson Map' },
    { id: 'c101-classes', label: 'Classes of Computers & Units' },
    { id: 'c101-layers', label: 'Below Your Program' },
    { id: 'c101-five', label: '5 Components, ISA & ABI' },
    { id: 'c101-memory', label: 'Volatile vs Non-Volatile Memory' },
    { id: 'c101-displays', label: 'Displays & Frame Buffer' },
    { id: 'c101-networks', label: 'Networks (LAN, WAN & Wi-Fi)' },
    { id: 'c101-example', label: 'Worked Example: Ex 1.4' },
  ],
  blocks: [
    {
      kind: 'mindmap',
      id: 'c101-map',
      title: 'Lesson Map: From Your C Code Down to Transistors',
      subtitle: 'The big picture of computer abstractions before diving into formulas',
      root: {
        id: 'c101-root',
        label: 'Computer Foundations (§1.1, §1.3, §1.4)',
        tone: 'blue',
        children: [
          {
            id: 'c101-m1',
            label: 'Classes & Units (§1.1)',
            sublabel: '3 Classical (PC · Server · Embedded) + PostPC (PMD · WSC) · Fig. 1.1',
            tone: 'emerald',
          },
          {
            id: 'c101-m2',
            label: 'System Layers (§1.3)',
            sublabel: 'App → Systems SW (OS + Compiler) → Hardware',
            tone: 'violet',
          },
          {
            id: 'c101-m3',
            label: 'Five Classic Components + ISA',
            sublabel: 'Input · Output · Memory · Datapath · Control · ABI',
            tone: 'amber',
          },
          {
            id: 'c101-m4',
            label: 'Memory, Displays & Networks',
            sublabel: 'SRAM/DRAM vs Flash/Disk · Frame Buffer · Ethernet/Wi-Fi/WAN',
            tone: 'rose',
          },
        ],
      },
    },
    {
      kind: 'concept',
      id: 'c101-classes',
      badge: '§1.1 · Ex 1.1 & Fig. 1.1',
      title: 'Classes of Computers & the PostPC Era',
      titleEn: 'Three Classical Classes & the PostPC Shift (PMD / Cloud)',
      intuition:
        'في تصميم الحاسبات مفيش جهاز واحد مثالي لكل الاستخدامات؛ كل فئة بتضحي بحاجة عشان تكسب أولويتها الهندسية بين الأداء (`Performance`) والتكلفة (`Cost`) والطاقة (`Energy`) والاعتمادية (`Dependability`).',
      body: [
        'كتاب Patterson & Hennessy بيقسّم أجهزة الكمبيوتر تاريخيًا إلى **3 فئات كلاسيكية (`Three Classical Classes`)**: الحاسب الشخصي (`PC`)، الخوادم (`Servers`)، والأنظمة المدمجة (`Embedded Computers` — وهي الأكبر عددًا بفارق شاسع لأنها موجودة جوه العربيات والأجهزة المنزلية والراوترات).',
        'مع دخول عصر ما بعد الـ PC (`PostPC Era`)، ظهر بديلان يقودان السوق اليوم: الأجهزة المحمولة الشخصية (`PMD`) التي حلت محل الـ `PC` لدى أغلب المستخدمين، وحواسيب مراكز البيانات الضخمة (`WSC / Cloud`) التي حلت محل السيرفرات التقليدية لتشغيل تطبيقات `SaaS`.',
      ],
      keyTerms: [
        {
          term: 'PostPC Era',
          meaning: 'التحوّل الصناعي الذي أصبحت فيه الأجهزة المحمولة (`PMD`) متصلة بالإنترنت ومرتبطة بخدمات السحابة (`Cloud / WSC`) بدل الاعتماد على الحاسب المكتبي التقليدي.',
          example: 'Smartphones & Tablets backed by Cloud servers',
        },
        {
          term: 'SaaS (Software as a Service)',
          meaning: 'تقديم التطبيقات والبيانات كخدمة عبر الإنترنت، بحيث يعمل جزء من البرنامج على جهازك (`PMD`) والجزء الأثقل على سيرفرات السحابة (`WSC`).',
          example: 'Google Search, Gmail, Web Apps',
        },
        {
          term: 'Embedded Computer',
          meaning: 'حاسب مدمج داخل منتج أكبر لتشغيل تطبيق محدد مسبقًا تحت قيود صارمة في التكلفة والطاقة وأحيانًا زمن الاستجابة اللحظي (`Real-time`).',
          example: 'Car ABS controller, Microwave, Network Router',
        },
        {
          term: 'WSC (Warehouse Scale Computer)',
          meaning: 'مبنى ضخم يضم عشرات الآلاف من الخوادم المترابطة التي تعمل كحاسب عملاق واحد، وتكون أولويته تكلفة التشغيل والكهرباء والتبريد (`TCO`).',
          example: 'AWS, Google & Microsoft Data Centers',
        },
      ],
    },
    {
      kind: 'table',
      title: 'Three Classical Classes + Two PostPC Replacements (P&H §1.1 & Ex 1.1)',
      headers: ['Class (Era)', 'Primary Role', 'Top Engineering Priority', 'Examples'],
      rows: [
        ['`Personal Computer (PC)` · Classical', 'مستخدم واحد يشغّل تطبيقات متنوعة', 'توازن السعر مع الأداء (`Cost / Performance`)', 'Laptop / Desktop'],
        ['`Server` · Classical', 'تشغيل أحمال ضخمة أو خدمة مستخدمين كُثر عبر الشبكة', 'الاعتمادية (`Dependability`) وإنتاجية المهام (`Throughput`)', 'Enterprise Server / `Supercomputer`'],
        ['`Embedded Computer` · Classical', 'مدمج داخل جهاز أكبر لتنفيذ وظيفة محددة', 'أقل تكلفة (`Cost`) وطاقة (`Energy`) + قيود `Real-time`', 'Car `ABS` / Printer / Router'],
        ['`PMD` · PostPC (replaces PC)', 'جهاز شخصي محمول يعمل بالبطارية ومتصل لاسلكيًا', 'عمر البطارية (`Energy`) والحجم والسعر (`Cost`)', 'Smartphone / Tablet'],
        ['`WSC / Cloud` · PostPC (replaces Server)', 'عشرات الآلاف من السيرفرات لتقديم خدمات `SaaS`', 'كفاءة الطاقة والتبريد والتكلفة الكلية (`TCO` & `Energy`)', 'Google / Amazon Data Centers'],
      ],
      ltrColumns: [0, 3],
    },
    {
      kind: 'table',
      title: 'Decimal (Base-10) vs Binary (Base-2) Capacity Prefixes (P&H Fig. 1.1)',
      headers: ['Decimal Prefix (10ⁿ)', 'Exact Value', 'Binary Prefix (2ⁿ)', 'Exact Value', 'Binary % Larger'],
      rows: [
        ['`KB` (Kilobyte)', '$10^3 = 1{,}000$', '`KiB` (Kibibyte)', '$2^{10} = 1{,}024$', '`+2.4%`'],
        ['`MB` (Megabyte)', '$10^6 = 1{,}000^2$', '`MiB` (Mebibyte)', '$2^{20} = 1{,}048{,}576$', '`+4.9%`'],
        ['`GB` (Gigabyte)', '$10^9 = 1{,}000^3$', '`GiB` (Gibibyte)', '$2^{30} = 1{,}073{,}741{,}824$', '`+7.4%`'],
        ['`TB` (Terabyte)', '$10^{12} = 1{,}000^4$', '`TiB` (Tebibyte)', '$2^{40} = 1{,}099{,}511{,}627{,}776$', '`+10.0%`'],
      ],
      ltrColumns: [0, 2, 4],
      note: 'نفس التفرقة تنطبق على الـ `bits` (الحرف الصغير `b`): مثل `Gb` ($10^9\\text{ bits}$) مقابل `Gib` ($2^{30}\\text{ bits}$)، بينما `B` (الكبير) يعني `Byte = 8 bits`. لاحظ أن الفجوة تكبر مع كل مضاعفة، وأن سرعات الشبكات وأقراص التخزين تُقاس عادةً بالبادئات العشرية (`10ⁿ`) بينما سعة الـ `DRAM` تُصنع بقوى الاثنين (`2ⁿ`).',
    },
    {
      kind: 'concept',
      id: 'c101-layers',
      badge: '§1.3 · Ex 1.3 & Fig. 1.4',
      title: 'Below Your Program: From C to Binary',
      titleEn: 'Below Your Program: Hierarchical Abstraction Layers',
      intuition:
        'الـ `Hardware` في النهاية دوائر كهربائية لا تفهم إلا إشارات ثنائية (`0` و `1`). بدل ما يكتب المبرمج سلاسل أصفار ووحايد، نضع فوق الهاردوير طبقات برمجية (`Abstraction Layers`) تترجم الكود تدريجيًا وتدير موارد الجهاز.',
      body: [
        'ينقسم نظام الحاسب إلى ثلاث طبقات متداخلة: في الخارج `Application Software` (البرامج التي يستخدمها الشخص)، تحتها `Systems Software` (التي تقدم خدمات أساسية وعلى رأسها الـ `Operating System` والـ `Compiler`)، وفي المركز الـ `Hardware`.',
      ],
      points: [
        '**Operating System (OS)**: يدير عمليات الـ `I/O` الأساسية، ويوزع الـ `Memory` والتخزين (`Storage`)، ويشارك الـ `Processor` بحماية وعزل بين عدة تطبيقات تعمل في نفس الوقت.',
        '**Compiler**: يترجم برنامجًا مكتوبًا بلغة عالية المستوى (`High-Level Language` مثل `C` أو `Java`) إلى `Assembly Language` مناسبة لمعالج معين.',
        '**Assembler**: يحوّل السطور الرمزية في الـ `Assembly Language` إلى `Machine Language` (تعليمات ثنائية `Binary` ينفذها المعالج مباشرة).',
      ],
      keyTerms: [
        {
          term: 'High-Level Language (HLL)',
          meaning: 'لغة برمجة قريبة من تفكير الإنسان ومستقلة عن نوع المعالج (`Portable`)، ترفع إنتاجية المبرمج وتسمح بإعادة ترجمة الكود على أي جهاز.',
          example: '`C`, `C++`, `Java`, `Python`',
        },
        {
          term: 'Assembly Language',
          meaning: 'تمثيل رمزي مقروء لتعليمات الآلة (`Machine Instructions`)؛ كل تعليمة فيها تقابل عادةً تعليمة واحدة في الـ `Hardware`.',
          example: '`lw $15, 0($2)`',
        },
        {
          term: 'Machine Language',
          meaning: 'التمثيل الثنائي (`Binary`) الفعلي للتعليمات الذي يقرأه المعالج من الذاكرة وينفذه مباشرة.',
          example: '`100011 00010 01111 0000000000000000` (`0x8C4F0000`)',
        },
      ],
    },
    {
      kind: 'code',
      language: 'c',
      title: 'The swap Function Across 3 Abstraction Levels (P&H Fig. 1.4)',
      code: `/* 1) High-Level Language (C) */
void swap(int v[], int k) {
    int temp;
    temp = v[k];
    v[k] = v[k+1];
    v[k+1] = temp;
}

/* ↓ Compiler translates C into MIPS Assembly (with $2 = address of v[k]) ↓ */
/*
    lw   $15, 0($2)    # $15 (temp) = v[k]
    lw   $16, 4($2)    # $16        = v[k+1]
    sw   $16, 0($2)    # v[k]       = $16
    sw   $15, 4($2)    # v[k+1]     = $15 (temp)
*/

/* ↓ Assembler translates each MIPS instruction into 32-bit Binary ↓ */
/*  lw $15, 0($2)  →  op=35(100011) rs=$2(00010) rt=$15(01111) offset=0  */
/*  Binary:  100011 00010 01111 0000000000000000  =  0x8C4F0000          */`,
      caption: 'نفس كود الـ `C` يمكن عمل `Compile` له على `MIPS` أو `x86` أو `ARM` دون تعديل؛ والـ `Assembler` يترجم كل تعليمة بدقة 32-bit مثل `lw $15, 0($2)` → `0x8C4F0000`.',
    },
    {
      kind: 'concept',
      id: 'c101-five',
      badge: '§1.4 · Exam Core',
      title: 'Five Classic Components, ISA & ABI',
      titleEn: 'Five Classic Components, ISA & ABI',
      intuition:
        'رغم التطور الهائل في التكنولوجيا من 1950 وحتى اليوم، أي حاسب — من ساعة ذكية إلى `Supercomputer` — يتكون من نفس المكونات الخمسة الكلاسيكية، ويربط بين السوفتوير والهاردوير عقد ثابت اسمه الـ `ISA`.',
      points: [
        '**Five Classic Components**: وحدات الإدخال (`Input`)، الإخراج (`Output`)، الذاكرة (`Memory`)، وداخل المعالج (`Processor / CPU`) وحدتان: الـ **`Datapath`** (تنفيذ العمليات الحسابية والمنطقية) والـ **`Control`** (إصدار إشارات التحكم التي توجّه الـ `Datapath` والـ `Memory` والـ `I/O` وفقًا للتعليمات).',
        '**ISA (Instruction Set Architecture)**: أهم `Abstraction` في هندسة الحاسبات؛ يحدد الواجهة بين الـ `Hardware` والـ `Low-level Software` (مجموعة التعليمات، الـ `Registers`، طرق عنونة الذاكرة، والـ `I/O`).',
        '**قوة ثبات الـ ISA**: يسمح بتصميم `Implementations` جديدة أسرع أو أرخص أو أقل استهلاكًا للطاقة وتشغيل نفس البرامج القديمة عليها بدون إعادة كتابة. أما قيده فهو أن الحفاظ على التوافق القديم قد يحدّ أحيانًا من تغييرات معمارية جذرية.',
        '**ABI (Application Binary Interface)**: يساوي `ISA` + واجهة نظام التشغيل (`Operating System Interface` مثل `System Calls`)، وهو ما يضمن تشغيل نفس الملف التنفيذي (`Binary`) على أجهزة مختلفة تحمل نفس الـ `ISA` ونفس الـ `OS`.',
      ],
    },
    {
      kind: 'diagram',
      variant: 'cpu',
      title: 'Five Classic Components of a Computer (Figure 1.5)',
      caption: 'المعالج (`Processor`) يتكوّن من `Datapath` + `Control`، ويتبادل البيانات والتعليمات مع الـ `Memory` وأجهزة الـ `Input` و `Output`.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam Distinction: ISA vs Implementation vs ABI',
      body: 'سؤال نظري متكرر: كيف يشغّل معالج `Intel Core i7` ومعالج `AMD Ryzen` نفس البرامج على Windows رغم اختلاف تصميمهما الداخلي بالكامل؟',
      items: [
        'لأن المعالجين ينفذان نفس الـ `ISA` (`x86-64`)، لكن لكل منهما `Implementation` (تصميم هاردوير داخلي) مختلف في الأداء (`Performance`) والتكلفة (`Cost`) والطاقة (`Power`).',
        'وعندما يشترك الجهازان في نفس نظام التشغيل (`OS`) أيضًا، يصبح لهما نفس الـ `ABI` فتعمل البرامج مباشرة (`Binary-compatible`) بدون إعادة ترجمة (`Recompilation`).',
      ],
    },
    {
      kind: 'compare',
      id: 'c101-memory',
      title: 'Volatile (Primary) vs Non-Volatile (Secondary) Memory (§1.4)',
      left: {
        title: 'Volatile Memory (Primary)',
        badge: 'Loses Data Without Power',
        tone: 'blue',
        items: [
          'تفقد محتواها فور انقطاع الكهرباء، وتُستخدم للاحتفاظ بالبرامج والبيانات قيد التشغيل حاليًا.',
          '`Cache Memory (SRAM)`: داخل شريحة المعالج، أسرع ذاكرة (أجزاء من النانوثانية إلى بضع نانوثوانٍ)، وأغلى تكلفة لكل جيجابايت.',
          '`Main Memory (DRAM)`: زمن الوصول تقريبًا **`~50 ns`** (`50–70 ns`)، بتكلفة تقريبية **`$5–$10 / GB`** في أرقام الكتاب.',
          'تُبنى في صورة هرمية (`Cache` فوق `DRAM`) لموازنة السرعة مع السعة.',
        ],
      },
      right: {
        title: 'Non-Volatile Memory (Secondary)',
        badge: 'Retains Data Without Power',
        tone: 'emerald',
        items: [
          'تحتفظ بالملفات والبرامج بين مرات تشغيل الجهاز حتى بعد فصل الكهرباء.',
          '`Flash Memory (SSD)`: زمن الوصول **`5–50 µs`** (أبطأ من `DRAM` بـ `100–1,000×`)، وأرخص بـ `7–10×` (`~$0.75–$1 / GB`)، وتناسب أجهزة الـ `PMD` لعدم وجود أجزاء متحركة.',
          '**قيد تآكل الفلاش (`Flash Wear-Out`)**: خلايا الفلاش تتآكل بعد **`100k–1M` عملية كتابة** على نفس البلوك؛ لذلك تستخدم وحدات التحكم تقنية **`Wear Leveling`** لتوزيع الكتابة وإعادة توجيه البلوكات الأكثر كتابة.',
          '`Magnetic Disk (HDD)`: زمن الوصول **`5–20 ms`** (أبطأ من `DRAM` بـ `100,000–400,000×`)، لكنها أرخص بنحو **`100×`** (`~$0.05–$0.10 / GB`) وتوفر أكبر سعة تخزين.',
        ],
      },
    },
    {
      kind: 'concept',
      id: 'c101-displays',
      badge: '§1.4 · Displays & Graphics',
      title: 'Displays & the Frame Buffer',
      titleEn: 'LCD Displays, Pixels & the Raster Refresh (Frame) Buffer',
      intuition:
        'الشاشة الرقمية (`LCD`) عبارة عن مصفوفة ضخمة من النقاط المضيئة (`Pixels`). لكي تعرض الشاشة صورة ثابتة أو متحركة، يحتفظ الجهاز بمصفوفة مطابقة في الذاكرة تخزّن ألوان كل نقطة وتُسمّى **`Frame Buffer`**.',
      points: [
        'في شاشات `Active Matrix LCD` يتحكم ترانزستور دقيق في شدة الضوء عند كل `Pixel` لتكوين صورة حادة وثابتة.',
        'كل `Pixel` يتكوّن من 3 ألوان أساسية (`Red, Green, Blue` — `RGB`)؛ عند تخصيص `8 bits` لكل لون يحتاج الـ `Pixel` الواحد `24 bits = 3 bytes` في الـ `Frame Buffer` (`Raster Refresh Buffer`).',
        'حجم الـ `Frame Buffer` يساوي ببساطة: عدد الـ `Pixels` (`Width × Height`) × عدد البايتات لكل `Pixel`.',
      ],
    },
    {
      kind: 'concept',
      id: 'c101-networks',
      badge: '§1.4 · Networking',
      title: 'Computer Networks: LAN, WAN & Wireless (Wi-Fi)',
      titleEn: 'Networks: Ethernet LAN, WAN & IEEE 802.11 Wireless',
      intuition:
        'توصيل الحاسبات عبر الشبكات يحوّل الأجهزة المعزولة إلى منظومة متعاونة، ويوفّر 3 مزايا جوهرية: **`Communication`** (تبادل البيانات بسرعة)، **`Resource Sharing`** (مشاركة الملفات والطابعات)، و **`Nonlocal Access`** (الوصول لأجهزة بعيدة).',
      points: [
        '**LAN (Local Area Network)**: شبكة تغطي نطاقًا جغرافيًا محدودًا مثل مبنى واحد؛ أشهر أمثلتها **`Ethernet`** بسرعات تمتد من **`1–40 Gbit/s`**.',
        '**WAN (Wide Area Network)**: شبكة تمتد عبر دول وقارات بالاعتماد على الألياف الضوئية (`Optical Fiber`) وتشكّل العمود الفقري للإنترنت.',
        '**Wireless Networking (`IEEE 802.11` / `Wi-Fi`)**: سرعات ذروة تتراوح بين **`1–100 Mbit/s`**؛ دمج دوائر الراديو اللاسلكية على نفس تكنولوجيا **`CMOS`** الرخيصة كان العامل الحاسم الذي أطلق ثورة أجهزة الـ **`PostPC` (`PMD`)**.',
      ],
    },
    {
      kind: 'formula',
      title: 'Frame Buffer Size & Network Transfer Time',
      latex: '\\text{Size (bytes)} = W \\times H \\times \\frac{\\text{bits/pixel}}{8}, \\qquad t_{\\text{transfer}} = \\frac{\\text{Size (bits)}}{\\text{Bandwidth (bits/s)}}',
      meaning:
        'أولًا نحسب حجم الإطار بالبايت (`W × H × bytes/pixel`). ولحساب أقل زمن لنقل الصورة عبر الشبكة، نحوّل الحجم إلى `bits` (بالضرب في `8`) ثم نقسم على سرعة الشبكة (`Bandwidth`) بوحدة `bits/s` العشرية ($1\\text{ Mbit/s} = 10^6\\text{ bits/s}$).',
      variables: [
        { sym: 'W \\times H', desc: 'إجمالي عدد الـ Pixels في الإطار (العرض × الارتفاع)' },
        { sym: '\\text{bits/pixel}', desc: 'لألوان RGB بـ 8 bits لكل لون = 24 bits = 3 bytes' },
        { sym: '\\text{Bandwidth}', desc: 'سرعة الشبكة بالـ bits/s (مثلاً 100 Mbit/s = 100 × 10⁶ bits/s)' },
      ],
      trap: 'انتبه لاختلاف الوحدات: الـ `Bandwidth` دائمًا بالـ `bits/s` بينما الـ `Frame Buffer` يُطلب عادةً بالـ `Bytes`. نسيان الضرب في `8` يعطي زمنًا أصغر 8 مرات من الصحيح.',
    },
    {
      kind: 'example',
      id: 'c101-example',
      title: 'Frame Buffer Size & Network Transmission Time',
      source: 'P&H 5th Ed — Exercise 1.4',
      prompt:
        'Assume a color display using `8 bits` for each of the primary colors (`Red, Green, Blue`) per pixel and a frame size of `1280 × 1024`.\n(a) What is the minimum size in `bytes` of the `Frame Buffer` to store a frame?\n(b) How long would it take, at a minimum, for the frame to be sent over a `100 Mbit/s` network?',
      steps: [
        {
          title: 'Compute Total Number of Pixels',
          detail: 'نضرب العرض في الارتفاع لإيجاد إجمالي عدد الـ `Pixels` في الشاشة:',
          latex: '\\text{Pixels} = 1280 \\times 1024 = 1{,}310{,}720\\text{ pixels}',
        },
        {
          title: 'Compute Bytes per Pixel & Total Frame Buffer Size',
          detail: 'كل `Pixel` فيه 3 ألوان (`R, G, B`) × `8 bits` = `24 bits` = `3 bytes`:',
          latex: '\\text{Size} = 1{,}310{,}720 \\times 3 = 3{,}932{,}160\\text{ bytes} \\;(= 3.75\\text{ MiB} \\approx 3.93\\text{ MB})',
        },
        {
          title: 'Convert Size from Bytes to Bits',
          detail: 'سرعة الشبكة (`Bandwidth`) بوحدة `Mbit/s` (`1 Mbit = 10⁶ bits`)، فنضرب عدد البايتات في 8:',
          latex: '\\text{Size in bits} = 3{,}932{,}160 \\times 8 = 31{,}457{,}280\\text{ bits}',
        },
        {
          title: 'Divide Bits by Network Bandwidth',
          detail: 'نحسب أقل زمن نقل (`Transfer Time`) بالثواني:',
          latex: 't = \\frac{31{,}457{,}280\\text{ bits}}{100 \\times 10^6\\text{ bits/s}} = 0.31457\\text{ s} \\approx 0.315\\text{ s}\\;(314.6\\text{ ms})',
        },
      ],
      final: '(a) `3,932,160 bytes` (`3.75 MiB`) — (b) `0.315 s` (`314.6 ms`).',
      verify: 'مراجعة سريعة: `100 Mbit/s = 12.5 MB/s`، وحجم الإطار تقريبًا `3.93 MB`، وبقسمة `3.932 / 12.5` نحصل على `0.3146 s` ✓.',
      shortcut: 'للتبسيط في الامتحان: اقسم الـ `Bandwidth` على `8` لتحويلها إلى `MB/s` (`100 Mbit/s = 12.5 MB/s`)، ثم اقسم حجم الصورة بالـ `MB` على `12.5`.',
      trap: 'قسمة `3,932,160` مباشرة على `100 × 10⁶` دون الضرب في `8` تعطي `0.0393 s` وهي إجابة خاطئة بسبب خلط `Bytes` مع `bits`.',
    },
    {
      kind: 'check',
      question:
        'Compare `DRAM`, `Flash Memory`, and `Magnetic Disk (HDD)` across **volatility**, **relative access speed**, and **cost per GB** (P&H §1.4 Check Yourself).',
      answer:
        '• **Volatility**: الـ `DRAM` فقط `Volatile` (تفقد بياناتها بدون كهرباء)، بينما `Flash` و `Magnetic Disk` كلاهما `Non-Volatile`.\n• **Relative Speed**: الـ `DRAM` هي الأسرع (`~50 ns`)؛ الـ `Flash` أبطأ منها بـ `100–1,000×` (`5–50 µs`)؛ والـ `Magnetic Disk` أبطأ من الـ `DRAM` بـ `100,000–400,000×` (`5–20 ms`).\n• **Cost / GB**: الـ `DRAM` هي الأغلى (`~$5–$10/GB`)، والـ `Flash` أرخص منها بـ `7–10×`، والـ `Magnetic Disk` هي الأرخص بحوالي `100×` مقارنة بالـ `DRAM`.',
      hint: 'رتب التقنيات الثلاث من الأسرع والأغلى (`Volatile`) إلى الأبطأ والأرخص (`Non-Volatile`).',
    },
  ],
  keyTakeaways: [
    'التصنيف المعماري (§1.1): 3 فئات كلاسيكية (`PC`, `Server`, `Embedded`) + فئتا عصر الـ `PostPC` (`PMD`, `WSC / Cloud`)؛ وانتبه لفرق البادئات العشرية (`MB = 10⁶`) مقابل الثنائية (`MiB = 2²⁰`).',
    'المكونات الخمسة لأي حاسب (`Five Classic Components`): `Input`, `Output`, `Memory`, `Datapath`, `Control` (والاثنان الأخيران يشكّلان معًا الـ `Processor`).',
    'الـ `ISA` هو العقد (`Abstraction`) بين الهاردوير والسوفتوير ويسمح بتشغيل نفس البرامج على معالجات (`Implementations`) مختلفة، بينما `ABI = ISA + OS interface`.',
    'رحلة الكود: `High-Level Language (C)` → (`Compiler`) → `Assembly Language` → (`Assembler`) → `Machine Language (Binary)`.',
    'الـ `SRAM/DRAM` ذاكرة `Volatile` وسريعة (`~50 ns` للـ `DRAM`)؛ أما الـ `Flash` (`5–50 µs`، تحتاج `Wear Leveling`) والـ `Magnetic Disk` (`5–20 ms`) فهما `Non-Volatile` وأرخص لكل جيجابايت.',
    'في مسائل الشبكة والـ `Frame Buffer`: راعِ تحويل `1 Byte = 8 bits` واستخدام الوحدات العشرية لسرعات الشبكة (`10⁶` / `10⁹`).',
  ],
  quiz: [
    {
      id: 'c1-01-q1',
      topic: 'ch1-foundations',
      difficulty: 'easy',
      type: 'mcq',
      prompt: 'Which pair of the five classic computer components together forms the `Processor (CPU)`?',
      options: [
        'Datapath and Control',
        'Memory and Control',
        'Datapath and Cache Memory',
        'Datapath and Input/Output',
      ],
      answer: 'Datapath and Control',
      explanation:
        'المكونات الخمسة (`Five Classic Components`) هي: `Input`, `Output`, `Memory`, `Datapath`, `Control`. والـ `Processor` يتكوّن من الـ `Datapath` (الذي ينفذ العمليات الحسابية والمنطقية) والـ `Control` (الذي يوجّه باقي الوحدات وفق التعليمات).',
      pitfall: 'لا تخلط بين الـ `Memory` والـ `CPU`؛ الذاكرة مكون مستقل من المكونات الخمسة حتى لو وُجد `Cache` قريب من المعالج.',
      source: 'P&H §1.4 Fig. 1.5',
    },
    {
      id: 'c1-01-q2',
      topic: 'ch1-foundations',
      difficulty: 'easy',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'True',
      prompt:
        'The `ISA (Instruction Set Architecture)` allows multiple hardware `Implementations` differing in cost and performance to run the exact same binary software.',
      explanation:
        'صحيح. هذه هي الفائدة الأساسية للـ `Abstraction` في الـ `ISA`: طالما يلتزم الهاردوير بنفس مجموعة التعليمات والـ `Registers`، يعمل البرنامج نفسه على معالج اقتصادي أو معالج عالي الأداء.',
      source: 'P&H §1.4 & §1.11',
    },
    {
      id: 'c1-01-q3',
      topic: 'ch1-foundations',
      difficulty: 'easy',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'False',
      prompt:
        'The `Assembler` is the program responsible for translating code written in a High-Level Language such as `C` directly into `Assembly Language`.',
      explanation:
        'خطأ. البرنامج الذي يترجم من `C` (`High-Level Language`) إلى `Assembly Language` هو الـ `Compiler`. أما الـ `Assembler` فوظيفته الخطوة التالية: تحويل `Assembly Language` إلى `Machine Language (Binary)`.',
      pitfall: 'الترتيب الصحيح دائمًا: `C` → **Compiler** → `Assembly` → **Assembler** → `Binary`.',
      source: 'P&H §1.3 & Ex 1.3',
    },
    {
      id: 'c1-01-q4',
      topic: 'ch1-foundations',
      difficulty: 'medium',
      type: 'mcq',
      prompt: 'What is the exact relationship between the `ISA` and the `ABI`?',
      options: [
        'The ISA combines the ABI with the hardware microarchitecture and pipeline stages',
        'The ABI defines only CPU registers and instruction encoding, whereas the ISA adds OS system calls',
        'The ABI translates High-Level Language code into Assembly, whereas the ISA translates Assembly into Binary',
        'The ABI combines the ISA with the Operating System (OS) interface provided to applications',
      ],
      answer: 'The ABI combines the ISA with the Operating System (OS) interface provided to applications',
      explanation:
        'الـ `ABI = ISA + Operating System Interface`. الـ `ISA` يحدد واجهة المعالج وتعليماته فقط، بينما يحتاج التطبيق للتعامل مع نظام التشغيل (مثل فتح الملفات عبر `System Calls`)، ودمج الواجهتين معًا هو ما يكوّن الـ `ABI`.',
      source: 'P&H §1.4 p. 22',
    },
    {
      id: 'c1-01-q5',
      topic: 'ch1-foundations',
      difficulty: 'medium',
      type: 'numeric',
      prompt:
        'A `Full HD` color display has a resolution of `1920 × 1080` pixels and uses `8 bits` for each of the three primary colors (`R, G, B`). Calculate the minimum `Frame Buffer` size in **decimal Megabytes (`MB` = $10^6$ bytes)** (round to 2 decimal places).',
      answer: 6.22,
      tolerance: 0.03,
      unit: 'MB',
      expectFormat: 'decimal',
      diagnoseWrong: [
        {
          value: 2.07,
          tolerance: 0.05,
          message: 'انت حسبت عدد الـ `Pixels` بس (`2.07M`) ونسيت تضرب في `3 bytes` لكل `pixel` (`24 bits` للـ `RGB`).',
        },
        {
          value: 49.77,
          tolerance: 0.2,
          message: 'انت حسبت الحجم بالـ `Megabits` مش بالـ `Megabytes`؛ اقسم على `8` للتحويل من `bits` إلى `Bytes`.',
        },
        {
          value: 5.93,
          tolerance: 0.05,
          message: 'قريب جدًا: الرقم `5.93` ده بوحدة `MiB` (القسمة على $2^{20}$)، بينما السؤال طالب `MB` العشرية (القسمة على $10^6$).',
        },
      ],
      explanation:
        'عدد الـ `Pixels` = `1920 × 1080 = 2,073,600`. كل `pixel` يحتاج `3 × 8 = 24 bits = 3 bytes`. إذًا حجم الـ `Frame Buffer` = `2,073,600 × 3 = 6,220,800 bytes = 6.2208 MB`.',
      steps: [
        { title: 'Compute Total Pixels', detail: '1920 × 1080 = 2,073,600 pixels.', latex: '1920 \\times 1080 = 2{,}073{,}600' },
        { title: 'Multiply by 3 Bytes per Pixel', detail: '24 bits/pixel ÷ 8 = 3 bytes/pixel.', latex: '2{,}073{,}600 \\times 3 = 6{,}220{,}800\\text{ bytes} = 6.22\\text{ MB}' },
      ],
      pitfall: 'تحقق دائمًا هل المطلوب `MB` ($10^6$) أم `MiB` ($2^{20}$)، وهل المطلوب `Bytes` أم `Bits`.',
      source: 'P&H Ex 1.4 Pattern',
    },
    {
      id: 'c1-01-q6',
      topic: 'ch1-foundations',
      difficulty: 'medium',
      type: 'numeric',
      prompt:
        'For the same `Full HD` display (`6,220,800 bytes` per frame), what is the minimum time (in seconds) required to send one frame over a `100 Mbit/s` `Ethernet` network? (Round to 2 decimal places)',
      answer: 0.5,
      tolerance: 0.01,
      unit: 's',
      expectFormat: 'decimal',
      diagnoseWrong: [
        {
          value: 0.06,
          tolerance: 0.01,
          message: 'مصيدة الـ `Bits` vs `Bytes`: قسمت البايتات مباشرة على `100 Mbit/s` بدون ضرب البايتات في `8`.',
        },
      ],
      explanation:
        'نحوّل الـ `Bytes` إلى `bits`: `6,220,800 × 8 = 49,766,400 bits`. نقسم على الـ `Bandwidth` (`100 × 10⁶ bits/s`) فنحصل على `0.4977 s ≈ 0.50 s`.',
      steps: [
        { title: 'Convert Bytes to Bits', detail: '6,220,800 × 8 = 49,766,400 bits.', latex: '6{,}220{,}800 \\times 8 = 49{,}766{,}400\\text{ bits}' },
        { title: 'Divide by Network Bandwidth', detail: '49.7664 Mbits ÷ 100 Mbit/s = 0.4977 s.', latex: 't = \\frac{49.7664 \\times 10^6}{100 \\times 10^6} \\approx 0.50\\text{ s}' },
      ],
      source: 'P&H Ex 1.4(b) Pattern',
    },
  ],
}
