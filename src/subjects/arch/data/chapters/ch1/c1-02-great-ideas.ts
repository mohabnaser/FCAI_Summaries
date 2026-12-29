import type { Lesson } from '../../../types'

export const lessonC102: Lesson = {
  id: 'c1-02-great-ideas',
  chapter: 1,
  order: 2,
  title: '8 Great Ideas in Computer Architecture & Silicon Yield',
  titleEn: '8 Great Ideas in Computer Architecture & Silicon Yield',
  summary:
    'الأفكار الثمانية العظمى (`Eight Great Ideas`) التي تحكم تصميم الحاسبات الحديثة بتشبيهاتها البصرية ومطابقتها في `Ex 1.2`، مبدأ الـ `Temporal Locality` و `Spatial Locality` بمثال عملي في لغة `C`، ثم خطوات تصنيع الشرائح من السيليكون (`Silicon Wafer` → `Wafer Tester` → `Dicer`) وحسابات `Wafer Yield` و `Cost per Die`.',
  minutes: 28,
  difficulty: 'medium',
  topic: 'ch1-ideas-chips',
  sections: [
    { section: '§1.2 Eight Great Ideas in Computer Architecture', pages: '11–13', note: 'Core design principles, visual icons & analogies' },
    { section: '§1.5 Technologies for Building Processors and Memory', pages: '24–28', note: 'Transistors, IC vs VLSI, Fig. 1.12 pipeline, Yield & Cost equations' },
    { section: '§1.13 Exercises', pages: '54–55, 57', note: 'Ex 1.2 & Ex 1.10 (Wafer Yield & Cost)' },
  ],
  examBadges: ['P&H Ex 1.2', 'P&H Ex 1.10', 'Prep for Final 2014 Q1'],
  anchors: [
    { id: 'c102-map', label: 'Lesson Map' },
    { id: 'c102-ideas', label: 'Eight Great Ideas' },
    { id: 'c102-locality', label: 'Temporal & Spatial Locality' },
    { id: 'c102-wafer', label: 'Silicon Manufacturing & Wafer Yield' },
    { id: 'c102-formulas', label: 'Yield & Cost per Die Formulas' },
    { id: 'c102-ex110', label: 'Worked Example: Ex 1.10' },
  ],
  blocks: [
    {
      kind: 'mindmap',
      id: 'c102-map',
      title: 'Lesson Map: Design Philosophy & Silicon Economics',
      subtitle: 'How computer architects think and how fabs price every silicon die',
      root: {
        id: 'c102-root',
        label: 'Eight Great Ideas & Silicon Yield (§1.2, §1.5)',
        tone: 'violet',
        children: [
          {
            id: 'c102-m1',
            label: 'Eight Great Ideas (§1.2)',
            sublabel: "Moore's Law · Abstraction · Common Case · Parallelism · Pipelining · Prediction · Hierarchy · Redundancy",
            tone: 'blue',
          },
          {
            id: 'c102-m2',
            label: 'Principle of Locality',
            sublabel: 'Temporal Locality + Spatial Locality (Row-Major C Loop)',
            tone: 'emerald',
          },
          {
            id: 'c102-m3',
            label: 'Silicon Manufacturing (§1.5)',
            sublabel: 'Ingot → Wafer → Patterning → Wafer Tester (Yield) → Dicer → Package',
            tone: 'amber',
          },
          {
            id: 'c102-m4',
            label: 'Cost & Yield Equations',
            sublabel: 'Dies/Wafer · Wafer Yield · Cost/Die (cm² vs mm²)',
            tone: 'rose',
          },
        ],
      },
    },
    {
      kind: 'concept',
      id: 'c102-ideas',
      badge: '§1.2 · Ex 1.2',
      title: 'Eight Great Ideas in Computer Architecture',
      titleEn: 'Eight Great Ideas in Computer Architecture',
      intuition:
        'فصول المنهج كلها بتدور حوالين 8 مبادئ تصميمية أساسية (`Eight Great Ideas`). الكتاب بيربط كل فكرة بصورة بصرية واضحة في `§1.2` عشان تفتكر وظيفتها فورًا، ثم بيختبر فهمك ليها بتشبيهات هندسية من مجالات تانية في `Ex 1.2`.',
      points: [
        'لاحظ إن 3 أفكار منها مخصصة مباشرة لرفع السرعة (`Performance via ...`): التوازي (`Parallelism`)، خط التجميع (`Pipelining`)، والتنبؤ (`Prediction`).',
        'الفكرتان الأكثر حضورًا طوال مقرر CS331 هما `Abstraction` (تصميم الـ `ISA` في الفصل 2) و `Make the Common Case Fast` (الأساس المنطقي لـ `MIPS` و `Amdahl\'s Law`).',
        'الجدول التالي يفصل بين التشبيه البصري الأصلي في `§1.2` وبين مطابقة التمرين `Ex 1.2` عشان ميتداخلوش في المذاكرة.',
      ],
    },
    {
      kind: 'table',
      title: 'Eight Great Ideas — §1.2 Visual Analogies, Ex 1.2 Mappings & Course Map',
      headers: ['Great Idea', '§1.2 Visual Analogy & Core Purpose', 'Ex 1.2 Mapping', 'CS331 Map'],
      rows: [
        [
          "1. `Design for Moore's Law`",
          '**منحنى نمو أُسّي (`Upward Curve`)**: عدد الترانزستورات يتضاعف كل 18–24 شهرًا، فالمصمم يبني على قدرات السيليكون وقت إطلاق المنتج لا وقت بدايته.',
          'إضافة منجنيق كهربائي لحاملات الطائرات اعتمادًا على زيادة قدرة المفاعل المستقبلي `(g)`',
          'Ch 1 (§1.5)',
        ],
        [
          '2. `Use Abstraction to Simplify Design`',
          '**لوحة فنية مجردة (`Abstract Painting`)**: إخفاء التفاصيل الدقيقة تحت واجهة أبسط لرفع الإنتاجية وتقليل الأخطاء.',
          'بناء السيارات ذاتية القيادة فوق حساسات موجودة بالفعل مثل مثبت السرعة `(h)`',
          'Ch 1 & Ch 2 (`ISA`)',
        ],
        [
          '3. `Make the Common Case Fast`',
          '**سيارة رياضية سريعة (`Sports Car`)**: توجيه الترانزستورات والجهد لتسريع العمليات الأكثر تكرارًا بدل النادرة.',
          'الأسانسير السريع (`Express Elevator`) للأدوار المزدحمة مباشرة `(d)`',
          "Ch 1 (`Amdahl's Law`) & Ch 2 (`MIPS`)",
        ],
        [
          '4. `Performance via Parallelism`',
          '**طائرة متعددة المحركات (`Multi-Engine Jet`)**: تنفيذ عدة مهام أو حسابات في نفس اللحظة لرفع الإنتاجية والسرعة.',
          'زيادة عرض بوابة الترانزستور (`CMOS gate area`) ليمر التيار في مسارات متوازية أسرع `(f)`',
          'Ch 1 (`Multicore`) & Ch 6',
        ],
        [
          '5. `Performance via Pipelining`',
          '**سلسلة دلاء إطفاء الحريق (`Bucket Brigade`)**: تقسيم المهمة لمراحل متداخلة بحيث تبدأ مهمة جديدة قبل انتهاء السابقة.',
          'خطوط تجميع السيارات في المصانع (`Assembly lines`) `(a)`',
          'Ch 4 (`Pipelined CPU`)',
        ],
        [
          '6. `Performance via Prediction`',
          '**الكرة البلورية (`Crystal Ball`)**: توقّع المسار القادم والبدء مبكرًا، مع التراجع بتكلفة محدودة عند الخطأ.',
          'أنظمة ملاحة الطائرات والسفن التي تتنبأ باتجاه الرياح مسبقًا `(c)`',
          'Ch 4 (`Branch Prediction`)',
        ],
        [
          '7. `Hierarchy of Memories`',
          '**مكتب المكتبة (`Library Desk`)**: وضع البيانات الأكثر استخدامًا في ذاكرة صغيرة سريعة قريبة (`Cache`)، والباقي في `DRAM` ثم `Disk`.',
          'رف الكتب المحجوزة في المكتبة (`Library reserve desk`) قريبًا من القارئ `(e)`',
          'Ch 5 (`Cache` & `Locality`)',
        ],
        [
          '8. `Dependability via Redundancy`',
          '**إطارات الشاحنة المزدوجة (`Dual Truck Tires`)**: توفير عناصر احتياطية حتى يستمر النظام في العمل عند تعطل أحدها.',
          'كابلات الجسر المعلّق (`Suspension bridge cables`) التي تتحمل الحمل لو انقطع كابل `(b)`',
          'Ch 5 (`RAID` / `ECC`)',
        ],
      ],
      ltrColumns: [0, 3],
    },
    {
      kind: 'concept',
      id: 'c102-locality',
      badge: 'Prep for Final 2014 Q1',
      title: 'Why Memory Hierarchy Works: Temporal & Spatial Locality',
      titleEn: 'Temporal Locality vs Spatial Locality',
      intuition:
        'الـ `Cache` مساحته صغيرة جدًا مقارنة بالـ `DRAM`، ومع ذلك يخدم أغلب طلبات المعالج لأن وصول البرامج للذاكرة ليس عشوائيًا بل يتبع نمطين واضحين يُعرفان بمبدأ القرب (`Principle of Locality`).',
      points: [
        '**Temporal Locality (القرب الزمني)**: إذا استُخدم عنصر بيانات أو تعليمة الآن، فمن المرجح إعادة استخدامه **قريبًا** (مثل المتغير `sum` وعداد اللوب `i` وتعليمات جسم الـ `for loop`).',
        '**Spatial Locality (القرب المكاني)**: إذا قرأ المعالج عنوانًا معينًا، فمن المرجح أن يقرأ **العناوين المجاورة له** فورًا (مثل المشي بالترتيب على عناصر مصفوفة `a[i][0], a[i][1], a[i][2]`).',
        'في سؤال `Final 2014 Q1` طلب كتابة برنامج `C` يوضح أثر الـ `Locality`: بما أن لغة `C` تخزّن المصفوفات صفًا تلو الآخر (`Row-major`)، فإن المرور على الصفوف (`a[i][j]`) يستفيد من الـ `Spatial Locality` ويكون أسرع كثيرًا من المرور على الأعمدة (`a[j][i]`).',
      ],
    },
    {
      kind: 'code',
      language: 'c',
      title: 'Row-Major vs Column-Major Memory Access (4-Byte int Elements)',
      code: `/* Row-major (Spatial Locality — contiguous addresses: 0, 4, 8, 12 ...) */
for (i = 0; i < N; i++)
    for (j = 0; j < N; j++) sum += a[i][j];

/* Column-major (Poor Spatial Locality — stride 4N: 0, 4N, 8N, 12N ...) */
for (i = 0; i < N; i++)
    for (j = 0; j < N; j++) sum += a[j][i];`,
      caption: 'في الحلقتين يستفيد `sum` و `i` من الـ `Temporal Locality`، لكن الحلقة الأولى تقرأ عناوين متلاصقة (`0, 4, 8, 12`) فيستفيد بلوك الـ `Cache` الواحد من عدة عناصر متتالية (`Spatial Locality`)، بينما الثانية تقفز بمسافة `4N` بايت في كل خطوة.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam Alert: Final 2014 Q1 (Row-Major Locality)',
      body: 'في لغة `C` تُخزَّن المصفوفات ثنائية الأبعاد `a[N][N]` بترتيب `Row-major` (عناصر الصف الواحد متجاورة في الذاكرة). لذلك اجعل اللوب الداخلي يتحرك على مؤشر العمود `j` (`a[i][j]`) لتحقيق `Spatial Locality` إلى جانب الـ `Temporal Locality` لمتغيرات اللوب و `sum`.',
    },
    {
      kind: 'concept',
      id: 'c102-wafer',
      badge: '§1.5 · Silicon Manufacturing',
      title: 'From Sand to Chips: Silicon Wafer Manufacturing & Yield',
      titleEn: 'Fig. 1.12 Pipeline: Ingot → Patterning → Wafer Tester (Yield) → Dicer → Package',
      intuition:
        'سعر المعالج يتحدد أساسًا بكفاءة استغلال قرص السيليكون الدائري (`Wafer`) وعدد الشرائح السليمة التي تنجو من العيوب الميكروسكوبية (`Defects`) أثناء التصنيع.',
      body: [
        'تبدأ العملية من السيليكون المستخرج من الرمل بعد تنقيته وصهره لتشكيل أسطوانة بلورية نقية (`Silicon Ingot`)، ثم يقوم الـ **`Slicer`** بتقطيعها إلى أقراص دائرية رفيعة (`Blank Wafers`). بعد ذلك يمر كل `Wafer` بـ **`20–40` خطوة تصنيع وطباعة ضوئية (`Patterning`)** لبناء الدوائر الإلكترونية المتكاملة؛ فالـ **`IC (Integrated Circuit)`** يدمج عشرات إلى آلاف الترانزستورات على قطعة واحدة، أما الـ **`VLSI (Very Large-Scale Integrated Circuit)`** فيدمج مئات الآلاف إلى مليارات الترانزستورات على شريحة واحدة كما في المعالجات الحديثة.',
        'النقطة الحاسمة في ترتيب **`Figure 1.12`** هي أن **`Wafer Tester`** يأتي **قبل** التقطيع (`Dicing`): يُفحص كل `Die` وهو ما يزال على الـ `Wafer` وتُحدد نسبة الشرائح السليمة (**`Wafer Yield`**) حتى لا نُهدر تكلفة التغليف على شرائح تالفة. بعدها يقوم **`Dicer`** بتقطيع القرص إلى شرائح مفردة (`Tested Dies`)، ثم تُثبّت السليمة داخل أغلفتها وتُوصّل أطرافها (**`Bonding / Packaging`**)، وتخضع لاختبار نهائي (**`Part Tester`**) قبل الشحن (**`Ship`**).',
        'لماذا ترتفع تكلفة الشريحة أسرع كثيرًا من زيادة مساحتها؟ تخيّل أنك ضاعفت مساحة الشريحة (`Die Area`) من `1 cm²` إلى `2 cm²` على نفس الـ `Wafer`: أولًا سينخفض عدد الـ `Dies` الكلي على القرص إلى النصف، وثانيًا سيتضاعف احتمال سقوط عيب ميكروسكوبي (`Defect`) داخل كل شريحة فينخفض الـ `Yield` أيضًا؛ اجتماع الأثرين معًا يجعل **`Cost per Good Die`** تقفز بأكثر من الضعف (بمعدل غير خطي يقارب $\\text{Area}^3$ إلى $\\text{Area}^4$ في الشرائح الكبيرة).',
      ],
      keyTerms: [
        {
          term: 'IC vs VLSI',
          meaning: 'الـ `IC` (دائرة متكاملة) يجمع عشرات إلى آلاف الترانزستورات على شريحة واحدة، بينما الـ `VLSI` يدمج مئات الآلاف إلى مليارات الترانزستورات في شريحة معالج واحدة.',
        },
        {
          term: 'Defect',
          meaning: 'عيب ميكروسكوبي في السيليكون أو الطباعة يُتلف الـ `Die` الذي يقع داخله فقط، ويُقاس بكثافة `Defects per Area` (مثل `defects/cm²`).',
        },
        {
          term: 'Wafer Yield',
          meaning: 'نسبة الشرائح السليمة إلى إجمالي الشرائح على الـ `Wafer`؛ يُقاس في مرحلة `Wafer Tester` قبل التقطيع (`Dicing`) والتغليف.',
        },
        {
          term: 'Feature Size (e.g., 32 nm)',
          meaning: 'أصغر بُعد للـ `Transistor` أو السلك على الشريحة؛ تصغيره يقلّص `Die Area` فيزيد `Dies per Wafer` ويرفع الـ `Yield` معًا.',
        },
      ],
    },
    {
      kind: 'diagram',
      variant: 'chip-yield',
      title: 'Silicon Chip Manufacturing & Effect of Defects on Yield (Fig. 1.12 & 1.13)',
      caption: 'زيادة `Die Area` تخفّض `Dies per Wafer` وتخفّض `Wafer Yield` في آن واحد، فترتفع `Cost per Die` للشريحة السليمة بصورة غير خطية.',
    },
    {
      kind: 'formula',
      id: 'c102-formulas',
      title: 'Wafer Yield, Dies per Wafer & Cost per Die (§1.5 p. 28)',
      latex: '\\text{Cost per die} = \\frac{\\text{Cost per wafer}}{\\text{Dies per wafer} \\times \\text{Yield}}, \\qquad \\text{Dies per wafer} \\approx \\frac{\\text{Wafer area}}{\\text{Die area}}, \\qquad \\text{Yield} = \\frac{1}{\\left(1 + \\text{Defects per area} \\times \\frac{\\text{Die area}}{2}\\right)^2}',
      meaning:
        'تبدأ الحسابات بمساحة القرص الدائري (`Wafer Area = π r²`) باستخدام نصف القطر، ثم تقسمها على `Dies per Wafer` لإيجاد `Die Area` (أو العكس). بعدها تعوّض في معادلة `Wafer Yield` (مع القسمة على `2` والتربيع `^2`)، وأخيرًا تقسم `Cost per Wafer` على عدد الشرائح السليمة (`Dies per Wafer × Yield`) للحصول على `Cost per Die`.',
      variables: [
        { sym: '\\text{Wafer area}', desc: 'مساحة القرص الدائري = π × r² = π × (d/2)² (بوحدة cm²)' },
        { sym: '\\text{Die area}', desc: 'مساحة الشريحة الواحدة (يجب أن تطابق وحدة Defects per Area، عادةً cm²)' },
        { sym: '\\text{Defects per area}', desc: 'كثافة العيوب لكل سنتيمتر مربع (defects/cm²)' },
        { sym: '\\text{Yield}', desc: 'Wafer Yield — كسر بين 0 و 1 (أو نسبة مئوية %)' },
      ],
      trap: 'أكثر خطأين تكرارًا في مسائل `Wafer Yield`: (1) استخدام القطر (`Diameter`) بدل نصف القطر `r = d/2`، مما يضاعف المساحة 4 مرات؛ (2) التحويل الخاطئ من `mm²` إلى `cm²`: تذكّر أن `1 cm² = 100 mm²` وليس `10 mm²`.',
    },
    {
      kind: 'example',
      id: 'c102-ex110',
      title: 'Comparing 15 cm vs 20 cm Wafers & Unit Conversion (mm² → cm²)',
      source: 'P&H 5th Ed — Exercise 1.10 (1.10.1, 1.10.2, 1.10.4)',
      prompt:
        'Consider two silicon wafers:\n• **Wafer 1**: diameter `15 cm`, cost `12`, `84 dies`, defect rate `0.020 defects/cm²`.\n• **Wafer 2**: diameter `20 cm`, cost `15`, `100 dies`, defect rate `0.031 defects/cm²`.\n(a) Find the `Wafer Yield` and `Cost per Die` for both wafers.\n(b) If a manufacturing process improves `Yield` from `0.92` to `0.95` for a chip with `Die Area = 200 mm²`, find `Defects per Area` (in `defects/cm²`) in both cases.',
      steps: [
        {
          title: 'Wafer Area & Die Area for Wafer 1 (15 cm Diameter)',
          detail: 'نصف القطر $r_1 = 15/2 = 7.5\\text{ cm}$. نحسب `Wafer Area` ثم نقسم على `84 dies` لإيجاد `Die Area`:',
          latex: 'A_{\\text{wafer},1} = \\pi (7.5)^2 = 176.71\\text{ cm}^2 \\implies A_{\\text{die},1} = \\frac{176.71}{84} = 2.104\\text{ cm}^2',
        },
        {
          title: 'Wafer Yield for Wafer 1',
          detail: 'نعوض في معادلة `Wafer Yield` (مع القسمة على 2 والتربيع):',
          latex: '\\text{Yield}_1 = \\frac{1}{\\left(1 + 0.020 \\times \\frac{2.104}{2}\\right)^2} = \\frac{1}{(1.02104)^2} = 0.9592 \\;(95.9\\%)',
        },
        {
          title: 'Cost per Good Die for Wafer 1',
          detail: 'نقسم `Cost per Wafer` (`12`) على عدد الـ `Dies` السليمة (`84 × 0.9592`):',
          latex: '\\text{Cost/die}_1 = \\frac{12}{84 \\times 0.9592} = \\frac{12}{80.57} \\approx 0.149',
        },
        {
          title: 'Repeat for Wafer 2 (20 cm Diameter → r = 10 cm)',
          detail: '`Wafer Area` = $\\pi (10)^2 = 314.16\\text{ cm}^2$، و `Die Area` $= 314.16 / 100 = 3.142\\text{ cm}^2$:',
          latex: '\\text{Yield}_2 = \\frac{1}{\\left(1 + 0.031 \\times \\frac{3.142}{2}\\right)^2} = \\frac{1}{(1.0487)^2} = 0.9093, \\quad \\text{Cost/die}_2 = \\frac{15}{100 \\times 0.9093} \\approx 0.165',
        },
        {
          title: 'Part (b) — Convert 200 mm² to cm² & Solve for Defects per Area',
          detail: 'بالتحويل $1\\text{ cm}^2 = 100\\text{ mm}^2$ نجد أن $200\\text{ mm}^2 = 2.0\\text{ cm}^2$، وبالتالي $\\frac{\\text{Die area}}{2} = 1.0\\text{ cm}^2$. نعكس معادلة الـ `Yield`:',
          latex: 'D = \\frac{1/\\sqrt{\\text{Yield}} - 1}{A_{\\text{die}}/2} \\implies D_{0.92} = \\frac{1}{\\sqrt{0.92}} - 1 = 0.0426\\text{ /cm}^2, \\quad D_{0.95} = \\frac{1}{\\sqrt{0.95}} - 1 = 0.0260\\text{ /cm}^2',
        },
      ],
      final: '(a) `Wafer 1`: `Yield = 95.9%`, `Cost/die = 0.149` (الأرخص) · `Wafer 2`: `Yield = 90.9%`, `Cost/die = 0.165`. (b) عند `Yield = 0.92`: `0.0426 defects/cm²`، وعند `0.95`: `0.0260 defects/cm²`.',
      verify: 'لاحظ الحساسية العالية للعيوب: رفع الـ `Wafer Yield` بمقدار 3 نقاط مئوية فقط (من `92%` إلى `95%`) تطلب خفض `Defects per Area` بنحو `39%` (من `0.0426` إلى `0.0260`).',
      shortcut: 'لعكس معادلة الـ `Yield` بسرعة: احسب `1 / sqrt(Yield)`، اطرح `1`، ثم اقسم الناتج على `(Die area / 2)`.',
      trap: 'التعويض بالقطر (`15`) بدل نصف القطر (`7.5`) يضرب المساحة في 4؛ وقسمة `200 mm²` على `10` بدل `100` يعطي `20 cm²` بدل `2.0 cm²`.',
    },
    {
      kind: 'check',
      question:
        'Why does manufacturing a processor in `High Volume` significantly reduce the `Cost per Die`? (Give all three reasons from P&H §1.5.)',
      answer:
        '1) **تحسين الـ `Yield` عبر ضبط خط الإنتاج (`Process Tuning / Learning Curve`)**: مع تصنيع كميات كبيرة يتقن المصنع ضبط خطوات التصنيع فينخفض معدل العيوب ويرتفع الـ `Wafer Yield`.\n2) **توزيع تكلفة الأقنعة الثابتة (`Fixed Mask Cost`)**: أقنعة الطباعة الضوئية باهظة الثمن وتُصنع مرة واحدة، فتقسيمها على ملايين الشرائح يقلّص نصيب كل `Die`.\n3) **توزيع تكلفة البحث والتطوير الثابتة (`Fixed R&D / Engineering Cost`)**: تكاليف تصميم المعالج واختباره ثابتة، وبيع كميات ضخمة يخفض نصيب الشريحة الواحدة من هذه التكاليف.',
      hint: 'فكّر في ثلاثة عوامل: تحسّن الـ `Yield` مع الخبرة، والتكلفتان الثابتتان اللتان تُقسّمان على عدد الشرائح (`Masks` و `R&D`).',
    },
  ],
  keyTakeaways: [
    'اربط كل فكرة من `Eight Great Ideas` بتشبيهها البصري في `§1.2` (مثل `Sports Car` لـ `Common Case`، و `Bucket Brigade` لـ `Pipelining`، و `Crystal Ball` لـ `Prediction`، و `Dual Truck Tires` لـ `Redundancy`) ومطابقتها في `Ex 1.2`.',
    'الـ `Locality` نوعان: `Temporal Locality` (إعادة استخدام نفس المتغير قريبًا) و `Spatial Locality` (الوصول لعناوين متجاورة في الذاكرة مثل `a[i][j]` في مصفوفة `Row-major`).',
    'ترتيب تصنيع السيليكون (`Fig. 1.12`): `Ingot → Slicer → Blank Wafer → Patterning (20–40 steps) → Wafer Tester (Yield) → Dicer → Tested Dies → Bonding/Packaging → Part Tester → Ship` — اختبار الـ `Wafer` يسبق التقطيع لتجنب تغليف الشرائح التالفة.',
    'في مسائل الـ `Wafer`: $r = d/2$، و $1\\text{ cm}^2 = 100\\text{ mm}^2$، و `Cost per Die` تزيد أسرع من خطيًا مع زيادة `Die Area` لأنها تقلل `Dies per Wafer` و `Yield` معًا.',
  ],
  quiz: [
    {
      id: 'c1-02-q1',
      topic: 'ch1-ideas-chips',
      difficulty: 'easy',
      type: 'mcq',
      prompt: 'In `P&H Exercise 1.2`, which of the Eight Great Ideas corresponds to the analogy of "Express Elevators in tall buildings"?',
      options: [
        'Performance via Pipelining',
        'Hierarchy of Memories',
        'Dependability via Redundancy',
        'Make the Common Case Fast',
      ],
      answer: 'Make the Common Case Fast',
      explanation:
        'الأسانسير السريع (`Express Elevator`) يتجاوز الأدوار قليلة الاستخدام ليوصل الركاب إلى الأدوار الأكثر ازدحامًا بأسرع وقت — وهو تطبيق مباشر لمبدأ `Make the Common Case Fast`.',
      source: 'P&H Ex 1.2(d)',
    },
    {
      id: 'c1-02-q2',
      topic: 'ch1-ideas-chips',
      difficulty: 'easy',
      type: 'mcq',
      prompt: 'Summing a 2D array in `C` by traversing it **row-by-row (`a[i][j]`, `a[i][j+1]`)** primarily exploits which principle?',
      options: [
        'Spatial Locality',
        'Dependability via Redundancy',
        "Design for Moore's Law",
        'Performance via Prediction',
      ],
      answer: 'Spatial Locality',
      explanation:
        'في لغة `C` تُخزَّن عناصر الصف الواحد في عناوين ذاكرة متجاورة (`Row-major`: `0, 4, 8, 12...`). قراءتها بالترتيب تستغل الـ `Spatial Locality` فيخدم بلوك الـ `Cache` الواحد عدة عناصر متتالية.',
      pitfall: 'أما إعادة استخدام المتغير `sum` أو عداد اللوب `i` في كل لفة فتمثل `Temporal Locality`.',
      source: 'P&H §1.2 & Final 2014 Q1',
    },
    {
      id: 'c1-02-q3',
      topic: 'ch1-ideas-chips',
      difficulty: 'medium',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'False',
      prompt:
        'If we double the `Die Area` on the same `Wafer` with the same `Defects per Area`, the `Cost per Die` of a working chip increases by exactly `2×`.',
      explanation:
        'خطأ. الـ `Cost per Die` تزيد بأكثر من الضعف (علاقة غير خطية)، لأن مضاعفة الـ `Die Area` لا تقتصر على خفض `Dies per Wafer` للنصف، بل تخفّض الـ `Wafer Yield` أيضًا بسبب زيادة احتمال وقوع عيوب (`Defects`) داخل الشريحة الأكبر.',
      pitfall: 'تذكر قاعدة `§1.5`: `Cost per Die` لا تتناسب خطيًا مع `Die Area`.',
      source: 'P&H §1.5 p. 27–28',
    },
    {
      id: 'c1-02-q4',
      topic: 'ch1-ideas-chips',
      difficulty: 'easy',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'True',
      prompt:
        'In the Eight Great Ideas analogies (`Ex 1.2`), "Automobile Assembly Lines" illustrates `Performance via Pipelining`, while a "Library Reserve Desk" illustrates `Hierarchy of Memories`.',
      explanation:
        'صحيح. خط التجميع (`Assembly Line`) يقسّم العمل إلى مراحل متداخلة (`Pipelining`)، ورف الكتب المحجوزة (`Library Reserve Desk`) يضع الكتب الأكثر طلبًا قريبة وسريعة الوصول مثل الـ `Cache` (`Hierarchy of Memories`).',
      source: 'P&H Ex 1.2(a, e)',
    },
    {
      id: 'c1-02-q5',
      topic: 'ch1-ideas-chips',
      difficulty: 'medium',
      type: 'numeric',
      prompt:
        'A chip with `Die Area = 150 mm²` is fabricated in a process with `Defects per Area = 0.04 defects/cm²`. Calculate the `Wafer Yield` as a **percentage `%`** (round to 2 decimal places, e.g. `94.26`).',
      answer: 94.26,
      tolerance: 0.15,
      unit: '%',
      expectFormat: 'percent',
      diagnoseWrong: [
        {
          value: 59.17,
          tolerance: 0.5,
          message: 'قسمت `150 mm²` على `10` بدل `100` فطلعت الـ `Die Area` = `15 cm²` بدل `1.5 cm²`. تذكر: `1 cm² = 100 mm²`.',
        },
        {
          value: 89.0,
          tolerance: 0.5,
          message: 'نسيت قسمة `Die Area` على `2` داخل قوس معادلة `Wafer Yield`.',
        },
        {
          value: 97.09,
          tolerance: 0.3,
          message: 'نسيت التربيع `^2` في مقام معادلة `Wafer Yield`.',
        },
      ],
      explanation:
        'أولًا نحوّل `Die Area`: `150 mm² = 1.5 cm²`. ثم نعوض في معادلة `Wafer Yield`: `Yield = 1 / (1 + 0.04 × 1.5 / 2)² = 1 / (1.03)² = 1 / 1.0609 = 0.9426 = 94.26%`.',
      steps: [
        { title: 'Convert Die Area to cm²', detail: '150 mm² ÷ 100 = 1.5 cm².', latex: 'A_{\\text{die}} = \\frac{150}{100} = 1.5\\text{ cm}^2' },
        { title: 'Apply the Wafer Yield Formula', detail: 'نعوض بـ D = 0.04 و A/2 = 0.75:', latex: '\\text{Yield} = \\frac{1}{(1 + 0.04 \\times 0.75)^2} = \\frac{1}{(1.03)^2} = 0.9426 = 94.26\\%' },
      ],
      pitfall: 'تحقق من 3 نقاط قبل الحساب النهائي: تحويل `mm² → cm²` بالقسمة على `100`، القسمة على `2`، والتربيع `^2`.',
      source: 'P&H Ex 1.10 Pattern',
    },
    {
      id: 'c1-02-q6',
      topic: 'ch1-ideas-chips',
      difficulty: 'medium',
      type: 'numeric',
      prompt:
        'A silicon `Wafer` costs `$2000`, contains `250 dies`, and has a `Wafer Yield` of `80%` (`0.80`). What is the `Cost per Die` (in dollars) for each working chip?',
      answer: 10,
      tolerance: 0.05,
      unit: '$',
      expectFormat: 'decimal',
      diagnoseWrong: [
        {
          value: 8,
          tolerance: 0.1,
          message: 'قسمت `2000 / 250 = 8` ونسيت ضرب المقام في `Wafer Yield (0.80)`؛ تكلفة الـ `Wafer` تتوزع على الشرائح السليمة فقط.',
        },
        {
          value: 6.4,
          tolerance: 0.1,
          message: 'ضربت في `0.80` بدل القسمة عليها؛ انخفاض الـ `Yield` يرفع `Cost per Die` لا يخفضها.',
        },
      ],
      explanation:
        'عدد الشرائح السليمة = `250 × 0.80 = 200 dies`. إذًا `Cost per Die` = `2000 / 200 = $10`.',
      steps: [
        { title: 'Compute Working Dies per Wafer', detail: '250 × 0.80 = 200 good dies.', latex: '\\text{Good dies} = 250 \\times 0.80 = 200' },
        { title: 'Compute Cost per Die', detail: 'Cost/die = 2000 / 200 = $10.', latex: '\\text{Cost/die} = \\frac{2000}{250 \\times 0.80} = \\$10' },
      ],
      source: 'P&H §1.5',
    },
  ],
}
