import type { Lesson } from '../../../types'

export const lessonC106: Lesson = {
  id: 'c1-06-benchmarks-pitfalls',
  chapter: 1,
  order: 6,
  title: 'SPEC CPU2006, SPECpower, MIPS Pitfall & Fallacies',
  titleEn: 'SPEC CPU2006, SPECpower, MIPS Pitfall & Fallacies',
  summary:
    'إزاي نقارن كمبيوترات حقيقية بطريقة عادلة؟ اختبارات `SPEC CPU2006` وسبب استخدام المتوسط الهندسي (`Geometric Mean`)، معيار `SPECpower` ومفهوم `Energy Proportionality`، والمغالطات الخمسة (`Fallacies & Pitfalls`) والعيوب الثلاثة القاتلة لمقياس `MIPS`.',
  minutes: 28,
  difficulty: 'medium',
  topic: 'ch1-benchmarks-pitfalls',
  sections: [
    { section: '§1.9 Real Stuff: Benchmarking the Intel Core i7', pages: '46–49', note: 'SPEC CPU2006, SPECratio, Geometric Mean & SPECpower' },
    { section: '§1.10 Fallacies and Pitfalls', pages: '49–52', note: 'Low-utilization power, energy/performance, MIPS trap' },
    { section: '§1.11 Concluding Remarks & §1.13 Exercises', pages: '52–58', note: 'Ex 1.11 (SPEC bzip2) & Check Yourself p. 51 (MIPS pitfall)' },
  ],
  examBadges: ['P&H Ex 1.11', 'Check Yourself p. 51', 'SPEC CPU2006 & MIPS'],
  anchors: [
    { id: 'c106-map', label: 'Lesson Map' },
    { id: 'c106-spec', label: 'SPEC CPU2006 & Geometric Mean' },
    { id: 'c106-specpower', label: 'SPECpower & Energy Proportionality' },
    { id: 'c106-fallacies', label: '5 Classic Fallacies & Pitfalls' },
    { id: 'c106-mips', label: 'The MIPS Pitfall' },
    { id: 'c106-examples', label: 'Worked Examples: Ex 1.11 & p. 51' },
  ],
  blocks: [
    {
      kind: 'mindmap',
      id: 'c106-map',
      title: 'Lesson Map: Fair Benchmarking vs Marketing Traps',
      subtitle: 'Execution time on real workloads is the only metric that never lies',
      root: {
        id: 'c106-root',
        label: 'Benchmarks, Fallacies & Pitfalls (§1.9–§1.11)',
        tone: 'emerald',
        children: [
          {
            id: 'c106-m1',
            label: 'SPEC CPU2006',
            sublabel: 'SPECratio = T_ref / T_meas · Geometric Mean',
            tone: 'blue',
          },
          {
            id: 'c106-m2',
            label: 'SPECpower',
            sublabel: 'Σ ssj_ops / Σ power · Energy Proportionality',
            tone: 'amber',
          },
          {
            id: 'c106-m3',
            label: 'The MIPS Pitfall',
            sublabel: 'f / (CPI × 10⁶) — 3 Fatal Flaws',
            tone: 'rose',
          },
          {
            id: 'c106-m4',
            label: '§1.10 Fallacies & Pitfalls',
            sublabel: "Amdahl's Law · Idle Power · Energy/Perf · GHz Trap",
            tone: 'violet',
          },
        ],
      },
    },
    {
      kind: 'concept',
      id: 'c106-spec',
      badge: '§1.9 · Benchmarking',
      title: 'Benchmarks, SPEC CPU2006 & Geometric Mean',
      titleEn: 'Real Workloads, SPECratio & Why Geometric Mean Wins',
      intuition:
        'الحكم العادل على أي معالج بييجي من قياس وقت تنفيذه على مجموعة برامج حقيقية متنوعة (`Benchmark Suite`) مش أرقام إعلانات. أشهر معيار في الكتاب هو **SPEC CPU2006**: 12 برنامج أعداد صحيحة (`CINT2006` زي `gcc` و `bzip2`) و 17 برنامج `Floating-Point` (`CFP2006`).',
      points: [
        'تدرّج مصداقية الاختبارات من الأقوى للأضعف: **Real Programs** (برامج حقيقية زي `gcc`) ← **Kernels** (أجزاء صغيرة متكررة) ← **Synthetic Benchmarks** (برامج مصطنعة يسهل على الـ `Compiler` تحسينها صناعيًا).',
        'لكل برنامج بنحسب `SPECratio = T_ref / T_measured` (زمن جهاز مرجعي ثابت ÷ زمن جهازك)، فكل ما الرقم يكبر الجهاز أسرع.',
        '**مثال سريع ليه `Geometric Mean` يكسب `Arithmetic Mean`**: تخيل جهازين على برنامجين؛ `A` أخذ `(1 s, 100 s)` و `B` أخذ `(10 s, 10 s)`. لو اعتبرت `A` هو المرجع، النسب لـ `B` هي `(0.1, 10)` ← متوسطها الحسابي `5.05` (فـ `B` يكسب). لو عكست المرجع لـ `B`، النسب لـ `A` هي `(10, 0.1)` ← متوسطها الحسابي بردو `5.05` (فـ `A` يكسب — تناقض!). أما بالـ **Geometric Mean**: `√(0.1 × 10) = 1.0` في الحالتين (ترتيب ثابت مهما تغيّر المرجع).',
      ],
      keyTerms: [
        { term: 'Workload / Benchmark', meaning: 'مجموعة برامج حقيقية منتقاة لتمثيل استخدام حقيقي وقياس أداء المعالج بعدالة.' },
        { term: 'SPECratio', meaning: 'نسبة زمن الجهاز المرجعي إلى زمن الجهاز المقاس (`T_ref / T_measured`) — الأكبر أسرع.' },
        { term: 'Geometric Mean', meaning: 'الجذر النوني لحاصل ضرب النسب؛ يحافظ على نفس الترتيب بين الأجهزة مهما تغير المرجع.' },
      ],
    },
    {
      kind: 'formula',
      title: 'SPEC CPU2006 (SPECratio & Geometric Mean) and SPECpower (§1.9 p. 47–49)',
      latex: '\\text{SPECratio}_i = \\frac{T_{\\text{ref},i}}{T_{\\text{measured},i}}, \\qquad \\text{GM} = \\sqrt[n]{\\prod_{i=1}^{n} \\text{SPECratio}_i}, \\qquad \\text{overall ssj\\_ops/watt} = \\frac{\\sum_{i=0}^{10} \\text{ssj\\_ops}_i}{\\sum_{i=0}^{10} \\text{power}_i}',
      meaning:
        'في `SPEC CPU2006` اقسم زمن الـ `Reference Computer` على زمنك لكل برنامج تجيب `SPECratio`، وبعدين خد الجذر النوني لحاصل ضربهم (`Geometric Mean`). وفي `SPECpower` اجمع كل العمليات عبر الـ 11 مستوى تحميل (`0%, 10%, ..., 100%`) واقسمهم على مجموع القدرة بالـ `Watts`!',
      variables: [
        { sym: 'T_{\\text{ref}}', desc: 'Execution Time على Reference Computer (ثابت من منظمة SPEC)' },
        { sym: 'T_{\\text{measured}}', desc: 'Execution Time الفعلي على جهازك (كل ما يقل، SPECratio يزيد!)' },
        { sym: '\\text{ssj\\_ops}_i', desc: 'عدد عمليات السيرفر في الثانية عند مستوى تحميل i (من 0% لـ 100% بخطوة 10%)' },
      ],
      trap: 'في `SPECratio`: لو الـ `Execution Time` زاد مثلاً `15.5%` (`×1.155`)، الـ `SPECratio` **بيقل** (يتقسم على `1.155`) لأنهم متناسبين عكسيًا!',
    },
    {
      kind: 'concept',
      id: 'c106-specpower',
      badge: '§1.9 & §1.10 · Server Power',
      title: 'SPECpower & Energy Proportionality',
      titleEn: 'SPECpower_ssj2008 & Why Idle Servers Still Burn Huge Power',
      intuition:
        'معظم سيرفرات مراكز البيانات شغالة بـ `10%–50%` بس من طاقتها أغلب اليوم ونادرًا ما توصل `100%` (أقل من `1%` من الوقت). المشكلة إن السيرفر وهو خامل (`0% Load`) بيفضل يسحب `30%–50%` من أقصى قدرة كهربائية.',
      body: [
        'عشان نقيس كفاءة السيرفرات عبر كل مستويات التحميل مش عند الذروة بس، `SPECpower_ssj2008` بتقيس الأداء والقدرة عند 11 مستوى من `0%` لحد `100%`، ومنها ظهر هدف **Energy Proportionality**: إن استهلاك السيرفر للكهرباء يتناسب طرديًا مع نسبة شغله الفعلية. (في مثال `Figure 1.19` على Intel Xeon X5650، النتيجة الكلية `4,787,166 / 1,922 ≈ 2,490 ssj_ops/watt`).',
      ],
      keyTerms: [
        { term: 'Energy Proportionality', meaning: 'هدف تصميمي يجعل السيرفر يستهلك طاقة متناسبة مع نسبة تحميله الفعلية بدل ما يحرق 30%–50% وهو خامل.' },
        { term: 'Fallacy vs Pitfall', meaning: 'الـ Fallacy اعتقاد خاطئ شائع يبطله مثال مضاد؛ والـ Pitfall فخ تصميمي أو تعميم متسرع سهل الوقوع فيه (P&H ص49).' },
      ],
    },
    {
      kind: 'table',
      title: 'Real Server Power Curve: Intel Xeon X5650 (P&H Fig. 1.19)',
      headers: ['Target Load', 'Throughput (ssj_ops)', 'Average Power (W)', '% of Peak Power'],
      rows: [
        ['100% (Peak)', '865,618', '258 W', '100%'],
        ['50%', '432,592', '186 W', '72%'],
        ['10%', '86,294', '121 W', '47%'],
        ['0% (Idle)', '0', '80 W', '31%'],
      ],
      ltrColumns: [0, 1, 2, 3],
      note: 'عند حمل `0%` السيرفر لا ينفّذ أي عمل ولكنه ما زال يستهلك `31%` من قدرته القصوى؛ وعند `10%` يستهلك `47%`.',
    },
    {
      kind: 'table',
      id: 'c106-fallacies',
      title: 'Five Classic Fallacies and Pitfalls in Chapter 1 (§1.10)',
      headers: ['Fallacy / Pitfall', 'Engineering Reality (Counter-Proof)'],
      rows: [
        [
          '1. **Pitfall**: Expecting the improvement of one aspect of a computer to increase overall performance proportionally',
          'غلط بسبب **`Amdahl\'s Law`**! التحسن الكلي محبوس بسقف `1 / (1 - f)` بسبب الـ `Unenhanced Fraction`.',
        ],
        [
          '2. **Fallacy**: Computers at low utilization (`0%–10%`) use little power',
          'غلط! السيرفر وهو خامل (`0%–10%`) بيسحب `30%–50%` من أقصى قدرة (`SPECpower`) — لذلك نحتاج **`Energy Proportionality`**.',
        ],
        [
          '3. **Fallacy**: Designing for performance and designing for energy efficiency are unrelated goals',
          'غلط! بما إن `Energy = Power × Time`، التسريع اللي بيخلّص الشغل أسرع بيسمح للنظام كله ينام بدري (**Race-to-Sleep**) فيوفّر `Energy` إجمالية حتى لو سحب `Watts` أكتر لحظيًا!',
        ],
        [
          '4. **Pitfall**: Using `MIPS` as a performance comparison metric',
          'غلط فادح! له **3 عيوب قاتلة** (مشروحة تحت)، وممكن جهاز أسرع في `Execution Time` يكون الـ `MIPS` بتاعه **أقل**!',
        ],
        [
          '5. **Fallacy**: A processor with a higher `Clock Rate (GHz)` is always faster',
          'غلط! أثبتناه في **`Final 2017 Q3`**: معالج `P3` (`4 GHz, CPI 2.2`) كان **أبطأ** من `P2` (`2.5 GHz, CPI 1.0`)! لازم تحسب `T = IC × CPI / f`.',
        ],
      ],
      ltrColumns: [0],
    },
    {
      kind: 'formula',
      id: 'c106-mips',
      title: 'The MIPS Pitfall — Formula & Three Fatal Flaws (§1.10 p. 51)',
      latex: '\\text{MIPS} = \\frac{\\text{IC}}{T \\times 10^6} = \\frac{f}{\\text{CPI} \\times 10^6}',
      meaning:
        '`MIPS` هنا معناها **Millions of Instructions Per Second** (مش معمارية المعالج `MIPS` بتاعة `Chapter 2`!). لاحظ القسمة على **`10⁶`** (مليون) — مش `10⁹`! رغم إنها تبدو جذابة وسهلة، إلا إن الكتاب بيحذّرك من 3 عيوب قاتلة بتخلّيها مضللة جدًا:',
      variables: [
        { sym: '\\text{Flaw 1: ISA}', desc: 'اختلاف الـ ISA: ميتقارنش بين ISA مختلفة (مثلاً CISC تعليمة واحدة فيه بتعمل شغل 5 تعليمات RISC، فـ MIPS بيتجاهل قوة التعليمة!).' },
        { sym: '\\text{Flaw 2: Program}', desc: 'يختلف باختلاف البرنامج: نفس المعالج بيدّي CPI مختلف لكل برنامج (تفاوت 5× في Core i7)، فملوش رقم MIPS واحد ثابت!' },
        { sym: '\\text{Flaw 3: Inverse}', desc: 'قد يتناسب عكسيًا مع السرعة: ممكن برنامج ينفذ Instruction Count كتير أوي بس بـ CPI صغير فيطلع MIPS عالي جدًا، بينما ياخد Execution Time أطول (مثلاً محاكاة الـ FP بالسوفتوير vs هاردوير FP)!' },
      ],
      trap: 'أشهر غلطة حسابية في `MIPS`: الطالب بيشوف الـ `Clock Rate` = `4 GHz` فيقسم `4 / CPI` ويكتب `4 MIPS`! غلط — `4 GHz = 4,000 MHz` يعني تقسم `4 × 10⁹ / (CPI × 10⁶) = 4000 / CPI`! (دايمًا اقسم على `10⁶` مش `10⁹`!).',
    },
    {
      kind: 'example',
      id: 'c106-examples',
      title: 'SPEC CPU2006 (Ex 1.11) & MIPS Inversion Paradox (Check Yourself p. 51)',
      source: 'P&H Ex 1.11 + §1.10 Check Yourself (p. 51)',
      prompt:
        '**(Example A — Ex 1.11 AMD Barcelona `bzip2`)**: `IC = 2.389 × 10¹²`, `T = 750 s`, `T_ref = 9650 s`, `Tc = 0.333 ns`.\n(1) Compute the `CPI` and `SPECratio`.\n(2) If `IC` increases by `10%` and `CPI` increases by `5%`, find the new `Execution Time` and new `SPECratio`.\n\n**(Example B — Check Yourself p. 51 MIPS Inversion)**:\n• **Computer A**: `IC = 10 × 10⁹`, `f = 4 GHz`, `CPI = 1.0`.\n• **Computer B**: `IC = 8 × 10⁹`, `f = 4 GHz`, `CPI = 1.1`.\nWhich computer has the higher `MIPS` rating, and which is actually **faster**? (Note: `MFLOPS` in Ex 1.12 suffers the same pitfalls for floating-point code.)',
      steps: [
        {
          title: '(A-1) Compute CPI & SPECratio for AMD Barcelona',
          detail: 'من $T = IC \\times CPI \\times T_c$ نعزل `CPI`، ثم نقسم `T_ref / T` لإيجاد `SPECratio`:',
          latex: '\\text{CPI} = \\frac{750}{2.389 \\times 10^{12} \\times 0.333 \\times 10^{-9}} = \\frac{750}{795.54} = 0.943, \\qquad \\text{SPECratio} = \\frac{9650}{750} = 12.87',
        },
        {
          title: '(A-2) Compound Increase: +10% IC and +5% CPI',
          detail: 'الـ `Execution Time` بيتضرب في `1.10 × 1.05 = 1.155` (زيادة **`15.5%`** مش `15%`):',
          latex: 'T_{\\text{new}} = 750 \\times 1.10 \\times 1.05 = 866.25\\text{ s}, \\qquad \\text{SPECratio}_{\\text{new}} = \\frac{9650}{866.25} = 11.14',
        },
        {
          title: '(B-1) Compute True Execution Time for A & B',
          detail: 'نستخدم `CPU Performance Equation` ($T = IC \\times CPI / f$) — نجد أن **Computer B أسرع من A**:',
          latex: 'T_A = \\frac{10 \\times 10^9 \\times 1.0}{4 \\times 10^9} = 2.5\\text{ s}, \\qquad T_B = \\frac{8 \\times 10^9 \\times 1.1}{4 \\times 10^9} = 2.2\\text{ s} \\quad (T_B < T_A)',
        },
        {
          title: '(B-2) Compute MIPS for A & B (The Paradox)',
          detail: 'نستخدم $\\text{MIPS} = \\frac{f}{\\text{CPI} \\times 10^6}$:',
          latex: '\\text{MIPS}_A = \\frac{4 \\times 10^9}{1.0 \\times 10^6} = 4000\\text{ MIPS}, \\qquad \\text{MIPS}_B = \\frac{4 \\times 10^9}{1.1 \\times 10^6} = 3636.4\\text{ MIPS}',
        },
      ],
      final: '(A) `CPI = 0.943`, `SPECratio = 12.87`؛ وبعد التعديل `T_new = 866.25 s` (`+15.5%`) و `SPECratio_new = 11.14`. (B) **Computer A أعلى في `MIPS` (`4000 > 3636`)، لكن Computer B أسرع فعليًا (`2.2 s < 2.5 s`).**',
      verify: 'في (B): `B` أسرع من `A` بنسبة `13.6%` (`2.5 / 2.2 = 1.136×`، يعني `A` بياخد وقت أطول بـ `13.6%`) رغم إن `MIPS` بتاع `A` أكبر. المقياس الصادق دايمًا هو **Execution Time**.',
      shortcut: 'بما إن `1 GHz = 1000 MHz`، فـ `MIPS = (f_GHz × 1000) / CPI`. يعني `4 GHz` مع `CPI = 1` يدّي فورًا `4000 MIPS`.',
      trap: 'في (A-2) لما يزيد عامل `10%` وعامل تاني `5%`، الزيادة الكلية `1.10 × 1.05 − 1 = 15.5%` مش `10 + 5 = 15%`.',
    },
    {
      kind: 'check',
      question:
        'A computer achieves `SPECratio` scores of `4` and `9` on two `SPEC CPU2006` benchmarks. What is its summary **`Geometric Mean`**?',
      answer:
        '$\\text{GM} = \\sqrt{4 \\times 9} = \\sqrt{36} = 6$ (لاحظ إن الـ `Arithmetic Mean` كان هيبقى `6.5`، بس `SPEC` بتعتمد الـ `Geometric Mean` `6` عشان الاستقلال عن الـ `Reference Computer`!).',
      hint: 'لبرنامجين (`n = 2`)، الـ `Geometric Mean` هو الجذر التربيعي لحاصل الضرب $\\sqrt{r_1 \\cdot r_2}$.',
    },
  ],
  keyTakeaways: [
    'المقياس الوحيد الصادق وغير القابل للخداع لأداء الكمبيوتر هو **زمن تنفيذ برامج حقيقية (`Execution Time`)**.',
    'في `SPEC CPU2006`: $\\text{SPECratio} = T_{\\text{ref}} / T_{\\text{measured}}$ (الأكبر أسرع)، ونستخدم **المتوسط الهندسي (`Geometric Mean`)** لأنه لا يتأثر بتغيير الـ `Reference Computer`.',
    'في `SPECpower`: السيرفر الخامل (`0% Utilization`) يستهلك `30%–50%` من قدرته القصوى، لذا نحتاج **Energy Proportionality (`Energy-Proportional Computing`)**، والتسريع غالبًا يوفّر طاقة (`Race-to-Sleep`).',
    'الـ **MIPS** = $\\frac{\\text{IC}}{T \\times 10^6} = \\frac{f}{\\text{CPI} \\times 10^6}$ (اقسم على `10⁶` دايمًا!) وهو مضلل لـ 3 أسباب: يتجاهل الـ `ISA`، يتغير بين البرامج، وقد يتناسب **عكسيًا** مع الـ `Execution Time` الحقيقي!',
  ],
  quiz: [
    {
      id: 'c1-06-q1',
      topic: 'ch1-benchmarks-pitfalls',
      difficulty: 'medium',
      type: 'mcq',
      prompt: 'Why does `SPEC` use the **`Geometric Mean`** rather than the `Arithmetic Mean` to summarize `SPECratio` scores across multiple benchmarks?',
      options: [
        'It directly yields total execution time across all programs in the suite',
        'It always produces a larger summary number than the Arithmetic Mean',
        'It guarantees the same relative ranking between any two computers regardless of which Reference Computer is chosen',
        'It weights long-running benchmarks more heavily than short-running ones',
      ],
      answer: 'It guarantees the same relative ranking between any two computers regardless of which Reference Computer is chosen',
      explanation:
        'دي الخاصية الرياضية الذهبية للـ `Geometric Mean` للنسب: `GM(A) / GM(B)` يظل ثابتًا تمامًا حتى لو غيّرت الـ `Reference Computer` لأي جهاز تاني، على عكس الـ `Arithmetic Mean`!',
      source: 'P&H §1.9 p. 47',
    },
    {
      id: 'c1-06-q2',
      topic: 'ch1-benchmarks-pitfalls',
      difficulty: 'medium',
      type: 'numeric',
      prompt:
        'A processor has `Clock Rate = 3.0 GHz` and an average `CPI = 0.75` (as in `P2` of `Ex 1.12`). Calculate its **`MIPS`** rating.',
      answer: 4000,
      tolerance: 1,
      unit: 'MIPS',
      expectFormat: 'decimal',
      diagnoseWrong: [
        {
          value: 4,
          tolerance: 0.1,
          message: 'انت قسمت على `10⁹` بدل `10⁶`! افتكر إن `MIPS` هي **Millions** (`10⁶`)، و `3 GHz = 3000 MHz`، إذًا `3000 / 0.75 = 4000 MIPS`!',
        },
        {
          value: 2250,
          tolerance: 5,
          message: 'انت ضربت في `0.75` بدل ما تقسم عليه! القانون: `MIPS = f / (CPI × 10⁶)`.',
        },
      ],
      explanation:
        'نطبق القانون: `MIPS = f / (CPI × 10⁶) = (3 × 10⁹) / (0.75 × 10⁶) = 3000 / 0.75 = 4000 MIPS`.',
      steps: [
        { title: 'Convert GHz to MHz and Divide by CPI', detail: '3 GHz = 3000 MHz، نقسم على 0.75:', latex: '\\text{MIPS} = \\frac{3 \\times 10^9}{0.75 \\times 10^6} = \\frac{3000}{0.75} = 4000\\text{ MIPS}' },
      ],
      pitfall: 'دايمًا في `MIPS`: حوّل الـ `GHz` إلى `MHz` (اضرب في `1000`) ثم اقسم على الـ `CPI`!',
      source: 'P&H Ex 1.12.3',
    },
    {
      id: 'c1-06-q3',
      topic: 'ch1-benchmarks-pitfalls',
      difficulty: 'easy',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'True',
      prompt:
        'A processor can achieve a higher `MIPS` rating than another processor on the same problem and yet take longer (be slower in actual `Execution Time`) to solve it.',
      explanation:
        'صح! وده العيب الثالث القاتل لـ `MIPS` (وأثبتناه في `Check Yourself p. 51` و `Ex 1.12`): لو جهاز بينفذ `Instruction Count (IC)` أكبر بكتير بس بـ `CPI` صغير، ممكن الـ `MIPS` يطلع أعلى بينما `Execution Time` (`T = IC × CPI / f`) يطلع أطول!',
      source: 'P&H §1.10 p. 51',
    },
    {
      id: 'c1-06-q4',
      topic: 'ch1-benchmarks-pitfalls',
      difficulty: 'easy',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'False',
      prompt:
        'In modern servers, when `Utilization` drops to `0%` (completely idle), electrical power consumption automatically drops to nearly `0 Watts`.',
      explanation:
        'غلط! دي واحدة من أشهر مغالطات `§1.10`! في بيانات `SPECpower` الحقيقية (`Figure 1.19`)، السيرفر عند `0% Load` لسه بيحرق `80 W` من أصل `258 W` (`31%` من أقصى قدرة!). وعشان كده نادى الباحثون بـ `Energy Proportionality` (`Energy-Proportional Computing`).',
      source: 'P&H §1.9 Fig. 1.19 & §1.10 p. 50',
    },
    {
      id: 'c1-06-q5',
      topic: 'ch1-benchmarks-pitfalls',
      difficulty: 'medium',
      type: 'numeric',
      prompt:
        'On `SPEC CPU2006`, the reference time for `gcc` is `8050 s`, and your computer executes it in `350 s`. What is your computer’s **`SPECratio`** on `gcc`?',
      answer: 23,
      tolerance: 0.05,
      unit: 'SPECratio',
      expectFormat: 'decimal',
      diagnoseWrong: [
        {
          value: 0.043,
          tolerance: 0.01,
          message: 'انت قلبت الكسر (`350 / 8050`)! في `SPECratio` بنقسم **المرجعي على المقاس (`T_ref / T_measured`)** عشان الرقم الأكبر معناه جهاز أسرع!',
        },
      ],
      explanation:
        '`SPECratio = T_ref / T_measured = 8050 / 350 = 23.0`. (كل ما رقمك يكبر معناه جهازك أسرع من الـ `Reference Computer` بعدد أكبر من المرات!).',
      steps: [
        { title: 'Divide Reference Time by Measured Execution Time', detail: '8050 / 350 = 23.', latex: '\\text{SPECratio} = \\frac{8050}{350} = 23' },
      ],
      source: 'P&H §1.9 Fig. 1.18',
    },
    {
      id: 'c1-06-q6',
      topic: 'ch1-benchmarks-pitfalls',
      difficulty: 'medium',
      type: 'mcq',
      prompt: 'Why does Patterson & Hennessy classify the statement "Designing for high performance and designing for energy efficiency are unrelated goals" as a **`Fallacy`**?',
      options: [
        'Because increasing Clock Rate always decreases dynamic power consumption',
        'Because static leakage drops to zero whenever a processor runs at 100% load',
        'Because hardware optimizations only affect CPU cores and never memory or disks',
        'Because Energy = Power × Time, finishing work faster lets the whole system enter low-power sleep earlier (Race-to-Sleep)',
      ],
      answer: 'Because Energy = Power × Time, finishing work faster lets the whole system enter low-power sleep earlier (Race-to-Sleep)',
      explanation:
        'طول ما البرنامج شغال، الـ `DRAM` واللوحة الأم والمراوح والشاشة كلهم بيسحبوا كهربا. فلو تحسين سرّع البرنامج وخلّصه في نص الوقت، حتى لو استهلك شوية `Watts` زيادة لحظيًا، غالبا بيوفّر **طاقة كلية (`Energy` بالـ `Joules`)** للنظام كله (`Race-to-Sleep`)!',
      source: 'P&H §1.10 p. 50',
    },
  ],
}
