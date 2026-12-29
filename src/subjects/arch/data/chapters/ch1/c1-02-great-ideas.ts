import type { Lesson } from '../../../types'

export const lessonC102: Lesson = {
  id: 'c1-02-great-ideas',
  chapter: 1,
  order: 2,
  title: '8 Great Ideas in Computer Architecture & Silicon Yield',
  titleEn: '8 Great Ideas in Computer Architecture & Silicon Yield',
  summary:
    'الأفكار الثمانية العظمى (`Eight Great Ideas`) اللي بتحكم تصميم كل كمبيوتر حديث (مع مبدأ الـ `Temporal Locality` و `Spatial Locality` اللي بيجي في الامتحان)، وكيفية تصنيع الشرائح من الـ `Silicon Wafer` وحسابات الـ `Wafer Yield` و `Die Area` و `Defects per Area` و `Cost per Die`.',
  minutes: 28,
  difficulty: 'medium',
  topic: 'ch1-ideas-chips',
  sections: [
    { section: '§1.2 Eight Great Ideas in Computer Architecture', pages: '11–13', note: 'Core design principles & analogies' },
    { section: '§1.5 Technologies for Building Processors and Memory', pages: '24–28', note: 'Transistors, Wafers, Dies, Yield & Cost equations' },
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
            sublabel: 'Temporal Locality + Spatial Locality',
            tone: 'emerald',
          },
          {
            id: 'c102-m3',
            label: 'Silicon Manufacturing (§1.5)',
            sublabel: 'Ingot → Wafer → Dicing → Yield → Package',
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
        'المعنى بالبلدي: الكتاب كله مبني على 8 أفكار هندسية عبقرية (`Eight Great Ideas`) بتتكرر في كل فصل. لو فهمت التشبيه بتاع كل فكرة في الحياة اليومية، عمرك ما هتتلخبط فيها في الامتحان!',
      points: [
        'الـ 8 أفكار دول ظهروا في التمرين الكلاسيكي `Ex 1.2` بتشبيهات من مجالات تانية (زي خطوط إنتاج العربيات وكابلات الكباري المعلقة).',
        'لاحظ إن 3 أفكار منهم بيبدأوا بـ `Performance via ...`: التوازي (`Parallelism`)، خط التجميع (`Pipelining`)، والتنبؤ (`Prediction`).',
        'وأهم فكرتين هيتكرروا معاك طول الترم في CS331 هما الـ `Abstraction` (الفصل 2) و `Make the Common Case Fast` (تصميم تعليمات `MIPS` و `Amdahl\'s Law`).',
      ],
    },
    {
      kind: 'table',
      title: 'Eight Great Ideas — Intuition, Ex 1.2 Analogies & Course Map',
      headers: ['Great Idea', 'Plain Intuition', 'Ex 1.2 Real-World Analogy', 'Where in CS331?'],
      rows: [
        [
          "1. `Design for Moore's Law`",
          'عدد الترانزستورات (`Moore\'s Law`) بيتضاعف كل 18–24 شهر؛ صمّم للمستقبل اللي هيوصل وقت ما مشروعك يخلص!',
          'إضافة منجنيق كهربائي لحاملات الطائرات اعتمادًا على زيادة طاقة المفاعل الجديد `(g)`',
          'Ch 1 (§1.5)',
        ],
        [
          '2. `Use Abstraction to Simplify Design`',
          'اخفي التفاصيل المعقدة تحت واجهة بسيطة (`Abstraction`) عشان تشتغل أسرع وتغلط أقل.',
          'عربيات ذاتية القيادة بتبني على حساسات موجودة بالفعل زي مثبت السرعة `(h)`',
          'Ch 1 & Ch 2 (`ISA`)',
        ],
        [
          '3. `Make the Common Case Fast`',
          'اصرف مجهودك والترانزستورات في تسريع الحاجة اللي بتحصل 90% من الوقت مش النادرة.',
          'الأسانسير السريع (`Express Elevator`) اللي بيطلع للأدوار المزدحمة مباشرة `(d)`',
          "Ch 1 (`Amdahl's Law`) & Ch 2 (`MIPS`)",
        ],
        [
          '4. `Performance via Parallelism`',
          'نفّذ كذا شغلانة في نفس اللحظة (`Parallelism`) بدل ما تستنى واحدة تخلص.',
          'زيادة عرض بوابة الترانزستور (`CMOS gate area`) عشان التيار يمشي في مسارات متوازية أسرع `(f)`',
          'Ch 1 (`Multicore`) & Ch 6',
        ],
        [
          '5. `Performance via Pipelining`',
          'قسّم المهمة لمراحل (`Pipelining`) زي خط الإنتاج؛ أول ما مرحلة تخلص تبدأ في المهمة اللي بعدها فورًا.',
          'خطوط تجميع السيارات في المصانع (`Assembly lines`) `(a)`',
          'Ch 4 (`Pipelined CPU`)',
        ],
        [
          '6. `Performance via Prediction`',
          'خمّن النتيجة الجاية (`Prediction`) وابدأ اشتغل؛ لو طلع صح كسبت وقت، ولو غلط تراجع بتكلفة بسيطة.',
          'أنظمة ملاحة الطيارات والسفن اللي بتتوقع اتجاه الرياح مسبقًا `(c)`',
          'Ch 4 (`Branch Prediction`)',
        ],
        [
          '7. `Hierarchy of Memories`',
          'ذاكرة صغيرة وسريعة جدًا فوق (`Cache`)، وتحتها ذاكرة كبيرة ورخيصة (`DRAM` / `Disk`).',
          'رف الكتب المحجوزة في المكتبة (`Library reserve desk`) قريب من إيدك بدل المخزن `(e)`',
          'Ch 5 (`Cache` & `Locality`)',
        ],
        [
          '8. `Dependability via Redundancy`',
          'اعمل نسخ احتياطية (`Redundancy`) عشان لو جزء عطل، السيستم يكمل شغل وميقعش (`Dependability`).',
          'كابلات الكوبري المعلق (`Suspension bridge cables`) — لو كابل اتقطع الباقي يشيل `(b)`',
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
        'المعنى بالبلدي: إزاي ذاكرة `Cache` صغيرة أوي بتخدع المعالج وتخليه يحس إن كل الـ `Memory` سريعة؟ لأن البرامج بطبيعتها مش عشوائية — بتحب ترجع لنفس الحاجة (`Temporal Locality`) وتحب تمشي بالترتيب (`Spatial Locality`)!',
      points: [
        '**Temporal Locality (القرب الزمني)**: لو المعالج استخدم بيانات أو تعليمة دلوقتي، غالبًا هيحتاجها **تاني قريب جدًا** (زي متغير `sum` والعداد `i` وتعليمات جوه `for loop`).',
        '**Spatial Locality (القرب المكاني)**: لو المعالج قرأ عنصر في عنوان معين، غالبًا هيحتاج **العناصر اللي جنبه في الذاكرة** فورًا (زي المشي على `array` بالترتيب `a[i][j]`, `a[i][j+1]`).',
        'في سؤال `Final 2014 Q1` طلب برنامج `C` يثبت أثر الـ `Locality`: جمع `Matrix` صف-بصف (`Row-major`) بيستغل الـ `Spatial Locality` فيكون أسرع بكتير من الجمع عمود-بعمود (`Column-major`)!',
      ],
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam Alert: Final 2014 Q1 (Row-Major Locality)',
      body: 'في لغة `C`، المصفوفات ثنائية الأبعاد `a[N][N]` متخزنة في الذاكرة `Row-major` (صف ورا صف). عشان كده اللوب الداخلي لازم يمشي على الأعمدة `j` (`a[i][j]`) عشان يقرأ عناوين متجاورة ويستفيد من الـ `Spatial Locality`، بينما `sum` و `i` بيستفيدوا من الـ `Temporal Locality`.',
    },
    {
      kind: 'concept',
      id: 'c102-wafer',
      badge: '§1.5 · Silicon Manufacturing',
      title: 'From Sand to Chips: Silicon Wafer Manufacturing & Yield',
      titleEn: 'Ingot → Wafer → Patterning → Dicing → Yield',
      intuition:
        'المعنى بالبلدي: السيليكون أصله رمل عادي! بنسيّحه ونعمل منه أسطوانة نقية (`Silicon Ingot`) ونقطّعها شرايح دائرية رفيعة زي البيتزا (`Wafer`)، نطبع عليها عشرات المعالجات (`Dies`)، ونقطّعها (`Dicing`). أي نقطة تراب ميكروسكوبية (`Defect`) تبوّظ الـ `Die` اللي وقعت عليها بس — مش البيتزا كلها!',
      points: [
        'الـ **Transistor** هو مفتاح إلكتروني بيتحكم فيه الكهربا، والـ `Integrated Circuit (IC / Chip)` بيجمع مليارات الترانزستورات على قطعة سيليكون واحدة.',
        'الـ **Wafer**: قرص سيليكون دائري (قطره مثلاً `15 cm` أو `20 cm` أو `30 cm`) بنطبع عليه الشرائح في خطوات كيميائية متتالية.',
        'الـ **Die (Chip)**: كل مستطيل فردي بنقطّعه (`Dicing`) من الـ `Wafer`. الأطراف الدائرية بتتهدر لأنها مش كاملة.',
        'الـ **Wafer Yield (العائد)**: نسبة الشرائح السليمة من إجمالي الـ `Dies` على الـ `Wafer`. كل ما الـ `Die Area` تكبر، احتمال يقع عليها `Defect` بيزيد، فـ `Cost per Die` بتزيد **بشكل غير خطي (أسرع بكتير من زيادة المساحة)**!',
      ],
      keyTerms: [
        {
          term: 'Defect',
          meaning: 'عيب ميكروسكوبي في السيليكون أو الطباعة بيبوّظ الـ `Die` اللي وقع جواه، ويُقاس بكثافة `Defects per Area`.',
        },
        {
          term: 'Wafer Yield',
          meaning: 'نسبة الشرائح السليمة = عدد الـ `Dies` السليمة ÷ إجمالي `Dies per Wafer`.',
        },
        {
          term: 'Feature Size (e.g., 32 nm)',
          meaning: 'أصغر بُعد للـ `Transistor` على الشريحة؛ تصغيره بيصغّر الـ `Die Area` فيزود `Dies per Wafer` والـ `Wafer Yield` معًا!',
        },
      ],
    },
    {
      kind: 'diagram',
      variant: 'chip-yield',
      title: 'Silicon Chip Manufacturing & Effect of Defects on Yield (Fig. 1.12 & 1.13)',
      caption: 'كل ما الـ `Die Area` تكبر، يقل عدد `Dies per Wafer` وكمان يقل الـ `Wafer Yield`، فـ `Cost per Die` للشريحة السليمة تنط لفوق!',
    },
    {
      kind: 'formula',
      id: 'c102-formulas',
      title: 'Wafer Yield, Dies per Wafer & Cost per Die (§1.5 p. 28)',
      latex: '\\text{Cost per die} = \\frac{\\text{Cost per wafer}}{\\text{Dies per wafer} \\times \\text{Yield}}, \\qquad \\text{Dies per wafer} \\approx \\frac{\\text{Wafer area}}{\\text{Die area}}, \\qquad \\text{Yield} = \\frac{1}{\\left(1 + \\text{Defects per area} \\times \\frac{\\text{Die area}}{2}\\right)^2}',
      meaning:
        'أولاً احسب مساحة القرص (`Wafer Area`) $\\pi r^2$ (نصف القطر مش القطر!). ثانيًا اقسمها على `Dies per Wafer` تجيب `Die Area` (أو العكس). ثالثًا عوض في معادلة `Wafer Yield` (لاحظ القسمة على `2` والتربيع `^2`!). أخيرًا اقسم `Cost per Wafer` على عدد الشرائح السليمة (`Dies per Wafer × Yield`) تجيب `Cost per Die`.',
      variables: [
        { sym: '\\text{Wafer area}', desc: 'مساحة القرص الدائري = π × r² = π × (d/2)² (بوحدة cm²)' },
        { sym: '\\text{Die area}', desc: 'مساحة الشريحة الواحدة (لازم تكون بنفس وحدة Defects per Area، عادةً cm²!)' },
        { sym: '\\text{Defects per area}', desc: 'كثافة العيوب لكل سنتيمتر مربع (defects/cm²)' },
        { sym: '\\text{Yield}', desc: 'Wafer Yield — رقم بين 0 و 1 (أو نسبة مئوية %)' },
      ],
      trap: 'مصيدتان قاتلتان في مسائل `Wafer Yield`: (1) المسألة بتدي **القطر (`Diameter`)** فلازم تقسمه على `2` عشان تجيب نصف القطر `r`! (2) لو `Die Area` بالـ `mm²` و `Defects per Area` بالـ `defects/cm²`، افتكر إن `1 cm² = 100 mm²` مش `10 mm²`!',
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
          detail: 'نعوض في معادلة `Wafer Yield` (متنساش القسمة على 2 والتربيع!):',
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
          detail: 'التحويل الذهبي: $1\\text{ cm}^2 = 100\\text{ mm}^2 \\implies 200\\text{ mm}^2 = 2.0\\text{ cm}^2$. إذًا $\\frac{\\text{Die area}}{2} = 1.0\\text{ cm}^2$! نقلب معادلة الـ `Yield`:',
          latex: 'D = \\frac{1/\\sqrt{\\text{Yield}} - 1}{A_{\\text{die}}/2} \\implies D_{0.92} = \\frac{1}{\\sqrt{0.92}} - 1 = 0.0426\\text{ /cm}^2, \\quad D_{0.95} = \\frac{1}{\\sqrt{0.95}} - 1 = 0.0260\\text{ /cm}^2',
        },
      ],
      final: '(a) `Wafer 1`: `Yield = 95.9%`, `Cost/die = 0.149` (أرخص!) · `Wafer 2`: `Yield = 90.9%`, `Cost/die = 0.165`. (b) عند `Yield = 0.92`: `0.0426 defects/cm²`، وعند `0.95`: `0.0260 defects/cm²`.',
      verify: 'لاحظ إن رفع الـ `Wafer Yield` من `92%` لـ `95%` (مجرد 3% زيادة!) احتاج تقليل `Defects per Area` في المصنع بنسبة تقارب `39%` (من `0.0426` إلى `0.0260`)!',
      shortcut: 'لما تعكس معادلة الـ `Yield`: خُد `1 / sqrt(Yield)`، اطرح `1`، واقسم على `(Die area / 2)`.',
      trap: 'أشهر غلطة في `Ex 1.10`: الطالب بيعوض بالقطر (`Diameter = 15`) مكان نصف القطر (`r = 7.5`) فيطلع المساحة 4 أضعاف الصح! وتاني أشهر غلطة: يقسم `200 mm²` على `10` بدل `100`!',
    },
    {
      kind: 'check',
      question:
        'Why does manufacturing a processor in `High Volume` significantly reduce the `Cost per Die`? (Give two reasons from P&H §1.5 Check Yourself.)',
      answer:
        '1) تكلفة التصميم والأقنعة (`Masks & Engineering costs`) ثابتة وضخمة (`Fixed Cost`)، فلما تتقسم على ملايين الشرائح نصيب كل `Die` بيقل جدًا. 2) الإنتاج بكميات كبيرة بيسمح للمصنع يضبط العملية ويحسّن الـ `Wafer Yield` مع الوقت.',
      hint: 'فكر في التكلفة الثابتة (`Fixed Cost`) اللي بتتقسم على عدد الوحدات، وتحسّن الـ `Wafer Yield` في خط الإنتاج.',
    },
  ],
  keyTakeaways: [
    'احفظ الـ `Eight Great Ideas` بتشبيهاتها: `Pipelining` (خط تجميع سيارات)، `Make the Common Case Fast` (أسانسير سريع)، `Hierarchy of Memories` (رف الكتب المحجوزة)، `Dependability via Redundancy` (كابلات الكوبري المعلق)، و `Moore\'s Law` و `Abstraction` و `Parallelism` و `Prediction`.',
    'الـ `Locality` نوعان: `Temporal Locality` (إعادة استخدام نفس المتغير قريبًا) و `Spatial Locality` (استخدام عناوين متجاورة في الذاكرة زي الـ `Row-major` array).',
    'تكلفة الـ `Die` (`Cost per Die`) تزيد **أسرع من خطيًا** مع زيادة `Die Area` لأن زيادة المساحة تقلل `Dies per Wafer` وتقلل الـ `Wafer Yield` في نفس الوقت!',
    'في مسائل الـ `Wafer`: $r = d/2$ (نصف القطر!)، و $1\\text{ cm}^2 = 100\\text{ mm}^2$، ومعادلة `Wafer Yield` فيها `(Die area / 2)` والكل تربيع `^2` في المقام.',
  ],
  quiz: [
    {
      id: 'c1-02-q1',
      topic: 'ch1-ideas-chips',
      difficulty: 'easy',
      type: 'mcq',
      prompt: 'In `P&H Exercise 1.2`, which of the Eight Great Ideas corresponds to the analogy of "Express Elevators in tall buildings"?',
      options: [
        'Make the Common Case Fast',
        'Performance via Pipelining',
        'Hierarchy of Memories',
        'Dependability via Redundancy',
      ],
      answer: 'Make the Common Case Fast',
      explanation:
        'الأسانسير السريع (`Express Elevator`) بيتجاهل الأدوار قليلة الاستخدام عشان يوصّل الناس للأدوار الأكثر ازدحامًا بأقصى سرعة — وده بالضبط مبدأ `Make the Common Case Fast`.',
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
        'في لغة `C` عناصر الصف الواحد متخزنة جنب بعض في الذاكرة (`Row-major`). قراءتهم بالترتيب بتستغل الـ `Spatial Locality` فبلوك واحد في الـ `Cache` بيخدم عناصر كتير متتالية.',
      pitfall: 'أما إعادة استخدام المتغير `sum` أو عداد اللوب `i` في كل لفة فده `Temporal Locality`.',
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
        'غلط! الـ `Cost per Die` بتزيد **أكتر من الضعف** (علاقة غير خطية)، لأن مضاعفة الـ `Die Area` مش بس بتقلل `Dies per Wafer` للنص، لكن كمان بتقلل الـ `Wafer Yield` لأن الشريحة الأكبر معرضة أكتر للـ `Defects`!',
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
        'صح! خط التجميع (`Assembly Line`) بيقسّم العمل لمراحل متداخلة (`Pipelining`)، ورف الكتب المحجوزة (`Library Reserve Desk`) بيخلي الكتب الأكثر طلبًا قريبة وسريعة الوصول زي الـ `Cache` (`Hierarchy of Memories`).',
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
          message: 'انت قسمت `150 mm²` على `10` بدل `100` فطلعت الـ `Die Area` = `15 cm²` بدل `1.5 cm²`! افتكر: `1 cm² = 100 mm²`.',
        },
        {
          value: 89.0,
          tolerance: 0.5,
          message: 'انت نسيت تقسم `Die Area` على `2` جوه قوس معادلة `Wafer Yield`!',
        },
        {
          value: 97.09,
          tolerance: 0.3,
          message: 'انت نسيت التربيع `^2` في مقام معادلة `Wafer Yield`!',
        },
      ],
      explanation:
        'أولاً نحوّل `Die Area`: `150 mm² = 1.5 cm²`. ثم نعوض في معادلة `Wafer Yield`: `Yield = 1 / (1 + 0.04 × 1.5 / 2)² = 1 / (1.03)² = 1 / 1.0609 = 0.9426 = 94.26%`.',
      steps: [
        { title: 'Convert Die Area to cm²', detail: '150 mm² ÷ 100 = 1.5 cm².', latex: 'A_{\\text{die}} = \\frac{150}{100} = 1.5\\text{ cm}^2' },
        { title: 'Apply the Wafer Yield Formula', detail: 'نعوض بـ D = 0.04 و A/2 = 0.75:', latex: '\\text{Yield} = \\frac{1}{(1 + 0.04 \\times 0.75)^2} = \\frac{1}{(1.03)^2} = 0.9426 = 94.26\\%' },
      ],
      pitfall: 'تأكد من 3 حاجات: تحويل `mm² → cm²` بالقسمة على `100`، القسمة على `2`، والتربيع `^2`!',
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
          message: 'انت قسمت `2000 / 250 = 8` ونسيت تضرب المقام في الـ `Wafer Yield (0.80)`! انت بتدفع ثمن الشرائح البايظة كمان.',
        },
        {
          value: 6.4,
          tolerance: 0.1,
          message: 'انت ضربت في `0.80` بدل ما تقسم عليها! لما الـ `Yield` يقل، الـ `Cost per Die` لازم تزيد مش تقل.',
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
