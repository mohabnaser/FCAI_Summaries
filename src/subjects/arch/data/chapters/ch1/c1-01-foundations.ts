import type { Lesson } from '../../../types'

export const lessonC101: Lesson = {
  id: 'c1-01-foundations',
  chapter: 1,
  order: 1,
  title: 'Foundations, Layers, Five Components & Memory',
  titleEn: 'Foundations, Layers, Five Components & Memory',
  summary:
    'الخريطة الكبيرة للكمبيوتر: أنواع الأجهزة (`Classes of Computers`)، إزاي كود الـ `C` بيتحول لـ `Machine Language (Binary)`، المكونات الخمسة الكلاسيكية (`Five Classic Components`)، معنى الـ `ISA` والـ `ABI`، الفرق بين `Volatile` و `Non-Volatile Memory`، وحسابات الـ `Frame Buffer` والشبكة (`LAN` / `WAN`).',
  minutes: 25,
  difficulty: 'easy',
  topic: 'ch1-foundations',
  sections: [
    { section: '§1.1 Introduction', pages: '3–10', note: 'Classes of computers & binary vs decimal units (Fig. 1.1)' },
    { section: '§1.3 Below Your Program', pages: '13–16', note: 'Software/Hardware layers & C → Assembly → Machine code' },
    { section: '§1.4 Under the Covers', pages: '16–24', note: '5 classic components, ISA/ABI, memory types & networks' },
    { section: '§1.13 Exercises', pages: '54–55', note: 'Ex 1.1, Ex 1.3, Ex 1.4' },
  ],
  examBadges: ['P&H Ex 1.1', 'P&H Ex 1.3', 'P&H Ex 1.4'],
  anchors: [
    { id: 'c101-map', label: 'Lesson Map' },
    { id: 'c101-classes', label: 'Classes of Computers' },
    { id: 'c101-layers', label: 'Below Your Program' },
    { id: 'c101-five', label: '5 Components, ISA & ABI' },
    { id: 'c101-memory', label: 'Volatile vs Non-Volatile Memory' },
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
            label: 'Classes of Computers',
            sublabel: 'PC · Server · Embedded · PMD / WSC',
            tone: 'emerald',
          },
          {
            id: 'c101-m2',
            label: 'System Layers',
            sublabel: 'App → Systems SW (OS + Compiler) → Hardware',
            tone: 'violet',
          },
          {
            id: 'c101-m3',
            label: 'Five Classic Components + ISA',
            sublabel: 'Input · Output · Memory · Datapath · Control',
            tone: 'amber',
          },
          {
            id: 'c101-m4',
            label: 'Memory & Networks',
            sublabel: 'Volatile vs Non-Volatile · Frame Buffer · LAN / WAN',
            tone: 'rose',
          },
        ],
      },
    },
    {
      kind: 'concept',
      id: 'c101-classes',
      badge: '§1.1 · Ex 1.1',
      title: 'Four Classes of Computers',
      titleEn: 'PC, Server, Embedded & PostPC (PMD / Cloud)',
      intuition:
        'المعنى بالبلدي: مش كل كمبيوتر هدفه نفس الحاجة! الموبايل (`PMD`) همه الـ `Energy` (البطارية) والسعر، الـ `Server` همه يتحمل آلاف المستخدمين (`Throughput`) وميقعش (`Dependability`)، والـ `Embedded Computer` اللي جوه العربية همه ميعطلش ويكون رخيص وصغير.',
      points: [
        'كل فئة ليها أولوية تصميم مختلفة (`Performance` vs `Cost` vs `Energy` vs `Dependability`).',
        'في عصر ما بعد الـ PC (`PostPC Era`)، الموبايلات والتابلت (`PMD`) والسحابة (`Cloud / WSC`) هما المحرك الأساسي للسوق.',
        'خلي بالك من الفرق بين `MB` (عشري = $10^6$ بايت) و `MiB` (ثنائي = $2^{20} = 1{,}048{,}576$ بايت) عشان متغلطش في مسائل الحجم!',
      ],
      keyTerms: [
        {
          term: 'Personal Computer (PC)',
          meaning: 'كمبيوتر شخصي لمستخدم واحد، يوازن بين الأداء (`Performance`) الجيد والسعر (`Cost`) المناسب.',
          example: 'Laptop / Desktop',
        },
        {
          term: 'Server',
          meaning: 'جهاز قوي بيشغّل برامج ضخمة أو يخدم مستخدمين كتير على الشبكة؛ أهم حاجة فيه الـ `Throughput` والـ `Dependability`.',
          example: 'Web Servers أو `Supercomputers`',
        },
        {
          term: 'Embedded Computer',
          meaning: 'أكبر فئة من حيث العدد! كمبيوتر مستخبي جوه جهاز تاني لتشغيل وظيفة محددة بقيود شديدة على السعر (`Cost`) والطاقة (`Energy`) والـ `Real-time`.',
          example: 'كمبيوتر العربية (`ABS`)، الغسالة، الميكروويف، الراوتر',
        },
        {
          term: 'PMD & WSC (Cloud)',
          meaning: '`PMD` (Personal Mobile Devices) هي الأجهزة المحمولة بالبطارية، و `WSC` (Warehouse Scale Computers) هي مراكز بيانات ضخمة فيها 100 ألف سيرفر تخدم الـ `SaaS`.',
          example: 'موبايلك (`PMD`) بيتصل بسيرفرات Google/AWS (`WSC`)',
        },
      ],
    },
    {
      kind: 'table',
      title: 'Classes of Computers Comparison (Ex 1.1)',
      headers: ['Class', 'Primary Use', 'Top Design Priority', 'Examples'],
      rows: [
        ['`Personal Computer (PC)`', 'مستخدم واحد، تطبيقات متنوعة', 'توازن السعر مع الأداء (`Cost / Performance`)', 'Laptop / Desktop'],
        ['`Server`', 'تشغيل أحمال ضخمة لعدة مستخدمين عبر الشبكة', 'الاعتمادية (`Dependability`) والـ `Throughput`', 'Bank Server / `Supercomputer`'],
        ['`Embedded Computer`', 'مدمج جوه منتج أكبر لتنفيذ مهمة محددة', 'أقل تكلفة (`Cost`) وطاقة (`Energy`) + التزام بالوقت (`Real-time`)', 'Car `ABS` / Printer / Router'],
        ['`PMD` (PostPC)', 'جهاز شخصي محمول بالإنترنت اللاسلكي', 'عمر البطارية (`Energy`) والحجم والسعر (`Cost`)', 'Smartphone / Tablet'],
        ['`WSC / Cloud`', 'عشرات الآلاف من السيرفرات ككمبيوتر عملاق واحد', 'تكلفة التشغيل والتبريد والطاقة (`TCO` & `Energy`)', 'Google / Amazon Data Centers'],
      ],
      ltrColumns: [0, 3],
    },
    {
      kind: 'concept',
      id: 'c101-layers',
      badge: '§1.3 · Ex 1.3',
      title: 'Below Your Program: From C to Binary',
      titleEn: 'Below Your Program: Hierarchical Layers',
      intuition:
        'المعنى بالبلدي: الـ `Hardware` مبيفهمش غير `0` و `1` (كهربا مطفية وشغالة). عشان منقعدش نكتب أصفار ووحايد بإيدينا، عملنا طبقات سوفتوير (`Abstraction Layers`) فوق الهاردوير تترجم كلامنا خطوة بخطوة.',
      points: [
        'الكمبيوتر متقسم 3 طبقات زي البصلة: بره خالص `Application Software` (برامجك زي المتصفح)، تحتها `Systems Software` (زي الـ `Operating System (OS)` والـ `Compiler`)، وجوه خالص الـ `Hardware`.',
        'الـ **Operating System (OS)** هو المدير: بيدير الـ `I/O` الأساسية، يوزع الـ `Memory` والتخزين (`Storage`)، ويشارك الـ `Processor` بأمان بين البرامج اللي شغالة سوا.',
        'الـ **Compiler** بيترجم كود لغة عالية المستوى (`High-Level Language` زي `C` أو `Java`) إلى `Assembly Language` (رموز بشرية زي `add A, B`).',
        'الـ **Assembler** بيحوّل الـ `Assembly Language` إلى `Machine Language` (أصفار ووحايد `Binary` يقدر المعالج ينفذها مباشرة).',
      ],
      keyTerms: [
        {
          term: 'High-Level Language (HLL)',
          meaning: 'لغة قريبة من تفكير الإنسان ومستقلة عن نوع المعالج (`Portable`) وتزود إنتاجية المبرمج.',
          example: '`C`, `C++`, `Java`, `Python`',
        },
        {
          term: 'Assembly Language',
          meaning: 'تمثيل رمزي مقروء لتعليمات الآلة (`Machine Instructions`)، كل سطر فيها تقريبًا بيقابل تعليمة واحدة في الـ `Hardware`.',
          example: '`add $t0, $s1, $s2`',
        },
        {
          term: 'Machine Language',
          meaning: 'التعليمات في صورتها الثنائية (`0` و `1` — `Binary`) اللي بيفهمها المعالج مباشرة.',
          example: '`000000 10001 10010 01000 00000 100000`',
        },
      ],
    },
    {
      kind: 'code',
      language: 'c',
      title: 'A Single Function Across 3 Abstraction Levels (Figure 1.4)',
      code: `/* 1) High-Level Language (C) */
swap(int v[], int k) {
    int temp;
    temp = v[k];
    v[k] = v[k+1];
    v[k+1] = temp;
}
/* ↓ Compiler translates C into Assembly Language ↓ */
/* 2) MIPS Assembly: lw $t0, 0($t1) ; lw $t1, 4($t1) ... */
/* ↓ Assembler translates Assembly into Machine Language (Binary) ↓ */
/* 3) Binary: 00000000101000010000000000011000 ... */`,
      caption: 'نفس كود الـ `C` تقدر تعمله `Compile` على `Intel x86` أو `MIPS` أو `ARM` من غير ما تعيد كتابته — دي قوة الـ `Abstraction`!',
    },
    {
      kind: 'concept',
      id: 'c101-five',
      badge: '§1.4 · Exam Core',
      title: 'Five Classic Components, ISA & ABI',
      titleEn: 'Five Classic Components, ISA & ABI',
      intuition:
        'المعنى بالبلدي: مهما الكمبيوتر اتطور من سنة 1950 للنهارده — سواء كان موبايل أو `Supercomputer` — جواه نفس الـ `Five Classic Components` دول مبيتغيروش! والـ `ISA` هو "كتالوج التعليمات" اللي متفق عليه السوفتوير مع الهاردوير.',
      points: [
        'المكونات الخمسة هما: `Input` (إدخال)، `Output` (إخراج)، `Memory` (ذاكرة)، وداخل الـ **Processor (CPU)** حاجتين: `Datapath` (العضلات اللي بتعمل الحسابات) و `Control` (المخ اللي بيدي الأوامر للـ `Datapath` والـ `Memory` والـ `I/O`).',
        'الـ **ISA (Instruction Set Architecture)** هو أهم `Abstraction` في الكمبيوتر كله: الواجهة بين الـ `Hardware` والـ `Low-level Software` (التعليمات، الـ `Registers`، طرق الوصول للـ `Memory`، والـ `I/O`).',
        'ميزة ثبات الـ `ISA`: تقدر تنزل معالج جديد أسرع وأرخص (`Implementation` مختلفة) وتشغّل عليه نفس البرامج القديمة من غير ما تعدل سطر كود! عيبه: أحيانًا بيقيد الابتكار لو فكرة جديدة محتاجة تغيير الواجهة.',
        'الـ **ABI (Application Binary Interface)** = `ISA` + واجهة الـ `Operating System` للتطبيقات (زي الـ `System Calls`). ده اللي بيضمن إن نفس الملف التنفيذي يشتغل على أجهزة مختلفة عليها نفس الـ `OS` والـ `ISA`.',
      ],
    },
    {
      kind: 'diagram',
      variant: 'cpu',
      title: 'Five Classic Components of a Computer (Figure 1.5)',
      caption: 'لاحظ إن الـ `Processor` = `Datapath` + `Control`، وكلهم بيتكلموا مع الـ `Memory` وأجهزة الـ `Input` و `Output`.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam Distinction: ISA vs Implementation vs ABI',
      body: 'في الامتحان ممكن يسألك: إزاي `Intel Core i7` و `AMD Ryzen` الاتنين بيشغّلوا نفس ألعاب Windows رغم إن تصميمهم من جوه مختلف تمامًا؟',
      items: [
        'السبب إن الاتنين بيطبقوا نفس الـ `ISA` (`x86-64`)، بس كل واحد ليه `Implementation` (هاردوير داخلي) مختلف في السرعة (`Performance`) والسعر (`Cost`) والطاقة (`Power`).',
        'ولما كمان نظام التشغيل (`OS`) يكون واحد (Windows)، يبقى عندك نفس الـ `ABI` فالبرامج تشتغل `Binary-compatible` بدون إعادة ترجمة (`Recompilation`)!',
      ],
    },
    {
      kind: 'compare',
      id: 'c101-memory',
      title: 'Volatile vs Non-Volatile Memory (§1.4)',
      left: {
        title: 'Volatile Memory',
        badge: 'Loses Data Without Power',
        tone: 'blue',
        items: [
          'ذاكرة `Volatile` (متطايرة — بتتمسح لما الكهربا تفصل) زي الـ `Cache (SRAM)` والـ `Main Memory (DRAM)`.',
          'سريعة جدًا: الـ `DRAM` زمن الوصول ليها `50–70 ns`، والـ `SRAM` أسرع منها بكتير (جوه الـ `Processor`).',
          'بتحتفظ بالبرامج والبيانات اللي شغالة حاليًا فقط (`Primary Memory`).',
          'أغلى لكل جيجابايت (`$5–$10 / GB` في أرقام الكتاب) من التخزين الثانوي (`Secondary Memory`).',
        ],
      },
      right: {
        title: 'Non-Volatile Memory',
        badge: 'Retains Data Without Power',
        tone: 'emerald',
        items: [
          'ذاكرة `Non-Volatile` (غير متطايرة — بتحفظ البيانات بدون كهربا) زي الـ `Flash Memory (SSD)` والـ `Magnetic Disk (HDD)`.',
          'بتحفظ الملفات والبرامج بين مرات تشغيل الجهاز (`Secondary Memory`).',
          'الـ `Flash` أبطأ من `DRAM` بـ `100–1,000×` وأرخص بـ `7–10×` (ومناسبة للـ `PMD`).',
          'الـ `Magnetic Disk` أبطأ من `DRAM` بـ `100,000–400,000×` لكن أرخص بـ `100×` (مساحة ضخمة).',
        ],
      },
    },
    {
      kind: 'concept',
      badge: '§1.4 · Networks & Displays',
      title: 'Networks (LAN vs WAN) & Frame Buffer',
      titleEn: 'Networks & Raster Refresh Buffer',
      intuition:
        'المعنى بالبلدي: الشاشة عبارة عن شبكة نقط (`Pixels`)، وكل نقطة محتاجة أرقام تحدد لونها (أحمر وأخضر وأزرق `RGB`). المنطقة في الـ `Memory` اللي بتحفظ ألوان كل النقط دي اسمها `Frame Buffer`.',
      points: [
        'الشبكات ليها 3 فوايد أساسية: `Communication` (تبادل بيانات بسرعات عالية)، `Resource Sharing` (مشاركة ملفات وطابعات)، و `Nonlocal Access` (الاتصال بأجهزة بعيدة).',
        '`LAN` (Local Area Network): شبكة محدودة جوه مبنى واحد زي `Ethernet` (`100 Mbit/s` إلى `40 Gbit/s`).',
        '`WAN` (Wide Area Network): شبكة تمتد عبر قارات وبتشكّل العمود الفقري للإنترنت (`Optical Fiber`).',
        'في الشاشات (`LCD` / `Raster Display`)، كل `Pixel` بيتخزن في الـ `Frame Buffer`، ولو الشاشة بتستخدم `8 bits` لكل لون من الـ 3 ألوان (`R, G, B`) يبقى كل بيكسل محتاج `24 bits = 3 bytes`.',
      ],
    },
    {
      kind: 'formula',
      title: 'Frame Buffer Size & Network Transfer Time',
      latex: '\\text{Size (bytes)} = W \\times H \\times \\frac{\\text{bits/pixel}}{8}, \\qquad t_{\\text{transfer}} = \\frac{\\text{Size (bits)}}{\\text{Bandwidth (bits/s)}}',
      meaning: 'اضرب أبعاد الشاشة في عدد الـ `bytes` لكل `pixel` تجيب حجم الـ `Frame Buffer`. وعشان تحسب وقت النقل على الشبكة (`Transfer Time`)، حوّل الحجم لـ `bits` (اضرب البايت × 8) واقسم على سرعة الشبكة (`Bandwidth`) بالـ `bits/s`!',
      variables: [
        { sym: 'W \\times H', desc: 'عدد الـ Pixels في الصورة (العرض × الطول)' },
        { sym: '\\text{bits/pixel}', desc: 'لـ RGB بـ 8 bits لكل لون = 24 bits = 3 bytes' },
        { sym: '\\text{Bandwidth}', desc: 'سرعة الشبكة (مثلاً 100 Mbit/s = 100 × 10⁶ bits/s)' },
      ],
      trap: 'مصيدة قاتلة! سرعات الشبكة (`Bandwidth`) دايمًا بالـ `bits/s` (`Mbit/s`) بينما حجم الـ `Frame Buffer` بيتطلب بالـ `Bytes`. لو نسيت تضرب البايتات في `8` إجابتك هتطلع أصغر 8 مرات!',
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
          detail: 'سرعة الشبكة (`Bandwidth`) بوحدة `Mbit/s` (ميجابت في الثانية، حيث `1 Mbit = 10⁶ bits`). نضرب الـ `Bytes` في 8:',
          latex: '\\text{Size in bits} = 3{,}932{,}160 \\times 8 = 31{,}457{,}280\\text{ bits}',
        },
        {
          title: 'Divide Bits by Network Bandwidth',
          detail: 'نحسب أقل زمن نقل (`Transfer Time`) بالثواني:',
          latex: 't = \\frac{31{,}457{,}280\\text{ bits}}{100 \\times 10^6\\text{ bits/s}} = 0.31457\\text{ s} \\approx 0.315\\text{ s}\\;(314.6\\text{ ms})',
        },
      ],
      final: '(a) `3,932,160 bytes` (`3.75 MiB`) — (b) `0.315 s` (`314.6 ms`).',
      verify: 'شوف المنطق: `100 Mbit/s` = `12.5 MB/s`. وحجم الـ `Frame Buffer` تقريبًا `3.93 MB`. `3.93 / 12.5 = 0.3146 s` ✓!',
      shortcut: 'أسرع طريقة في الامتحان: اقسم الـ `Bandwidth` على `8` تحوّلها لـ `MB/s` (`100 Mbit/s = 12.5 MB/s`)، وبعدين اقسم حجم الصورة بالـ `MB` على `12.5`!',
      trap: 'لو قسمت `3,932,160` مباشرة على `100 × 10⁶` من غير الضرب في `8` هتطلع `0.0393 s` ودي غلط 100%!',
    },
    {
      kind: 'check',
      question:
        'If power is suddenly lost to a computer, which memory loses its contents and which retains them: `DRAM` (Main Memory) or `Flash SSD`?',
      answer:
        'محتوى الـ `DRAM` بيضيع فورًا لأنها `Volatile Memory` (متطايرة)، بينما محتوى الـ `Flash SSD` بيفضل محفوظ لأنها `Non-Volatile Memory` (غير متطايرة).',
      hint: 'افتكر كلمة `Volatile` = متطاير زي البنزين، أول ما تفصل الكهربا يطير!',
    },
  ],
  keyTakeaways: [
    'المكونات الخمسة لأي حاسب (`Five Classic Components`): `Input`, `Output`, `Memory`, `Datapath`, `Control` (والاثنين الآخرين مع بعض هما الـ `Processor`).',
    'الـ `ISA` هو العقد (`Abstraction`) بين الـ `Hardware` والسوفتوير، وثباته بيسمح بتشغيل نفس البرامج على معالجات أحدث (`Implementations`) بدون إعادة كتابة؛ والـ `ABI = ISA + OS interface`.',
    'رحلة الكود: `High-Level Language (C)` → (`Compiler`) → `Assembly Language` → (`Assembler`) → `Machine Language (Binary)`.',
    'الـ `SRAM/DRAM` ذاكرة `Volatile` (متطايرة) وسريعة (`Primary Memory`)؛ أما الـ `Flash` والـ `Magnetic Disk` فهما `Non-Volatile` (`Secondary Memory`) وأبطأ لكن أرخص.',
    'في مسائل الشبكة والـ `Frame Buffer`: حوّل دايمًا الوحدات قبل القسمة (`1 Byte = 8 bits`، والـ `Bandwidth` بالـ `bits/s` العشرية $10^6$).',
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
        'Datapath and Input',
        'Compiler and Assembler',
      ],
      answer: 'Datapath and Control',
      explanation:
        'المكونات الخمسة (`Five Classic Components`) هي: `Input`, `Output`, `Memory`, `Datapath`, `Control`. والـ `Processor` بيتكون من الـ `Datapath` (اللي بينفذ العمليات الحسابية) والـ `Control` (اللي بيوجّه باقي الوحدات حسب التعليمات).',
      pitfall: 'متخلطش بين الـ `Memory` والـ `CPU`؛ الـ `Main Memory` مكون مستقل من المكونات الخمسة.',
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
        'صح! دي بالضبط أهم فائدة للـ `Abstraction` في الـ `ISA`: طالما الـ `Hardware` بيلتزم بنفس التعليمات والـ `Registers`، نفس البرنامج هيشتغل على معالج اقتصادي ومعالج فائق السرعة.',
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
        'غلط! اللي بيترجم من `C` (`High-Level Language`) إلى `Assembly Language` هو الـ `Compiler`. أما الـ `Assembler` فوظيفته الخطوة اللي بعدها: ترجمة الـ `Assembly Language` إلى `Machine Language (Binary)`.',
      pitfall: 'الترتيب الصحيح دايمًا: `C` → **Compiler** → `Assembly` → **Assembler** → `Binary`.',
      source: 'P&H §1.3 & Ex 1.3',
    },
    {
      id: 'c1-01-q4',
      topic: 'ch1-foundations',
      difficulty: 'medium',
      type: 'mcq',
      prompt: 'What is the exact relationship between the `ISA` and the `ABI`?',
      options: [
        'The ABI combines the ISA with the Operating System (OS) interface provided to applications',
        'The ISA is broader than the ABI because it includes the Operating System and Compiler',
        'The ABI applies only to hardware while the ISA applies only to networks',
        'There is no difference; ISA and ABI are synonyms',
      ],
      answer: 'The ABI combines the ISA with the Operating System (OS) interface provided to applications',
      explanation:
        'الـ `ABI = ISA + Operating System Interface`. الـ `ISA` بيحدد تعليمات المعالج بس، لكن البرنامج عشان يفتح ملف أو يطبع على الشاشة محتاج يكلم الـ `OS` (عبر الـ `System Calls`)، وده اللي بيكمّله الـ `ABI`.',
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
          message: 'انت حسبت عدد الـ `Pixels` بس (`2.07M`) ونسيت تضرب في `3 bytes` لكل `pixel` (`24 bits` للـ `RGB`)!',
        },
        {
          value: 49.77,
          tolerance: 0.2,
          message: 'انت حسبت الحجم بالـ `Megabits` مش بالـ `Megabytes`! اقسم على `8` عشان تحول من `bits` لـ `Bytes`.',
        },
        {
          value: 5.93,
          tolerance: 0.05,
          message: 'قريب جدًا! الرقم `5.93` ده بوحدة `MiB` (القسمة على $2^{20}$). السؤال طالب `MB` العشرية (القسمة على $10^6$).',
        },
      ],
      explanation:
        'عدد الـ `Pixels` = `1920 × 1080 = 2,073,600`. كل `pixel` يحتاج `3 × 8 = 24 bits = 3 bytes`. إذًا حجم الـ `Frame Buffer` = `2,073,600 × 3 = 6,220,800 bytes = 6.2208 MB`.',
      steps: [
        { title: 'Compute Total Pixels', detail: '1920 × 1080 = 2,073,600 pixels.', latex: '1920 \\times 1080 = 2{,}073{,}600' },
        { title: 'Multiply by 3 Bytes per Pixel', detail: '24 bits/pixel ÷ 8 = 3 bytes/pixel.', latex: '2{,}073{,}600 \\times 3 = 6{,}220{,}800\\text{ bytes} = 6.22\\text{ MB}' },
      ],
      pitfall: 'تأكد دايمًا السؤال طالب `MB` ($10^6$) ولا `MiB` ($2^{20}$)، وطالب `Bytes` ولا `Bits`!',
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
          message: 'مصيدة الـ `Bits` vs `Bytes`! انت قسمت البايتات مباشرة على `100 Mbit/s` من غير ما تضرب البايتات في `8`!',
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
