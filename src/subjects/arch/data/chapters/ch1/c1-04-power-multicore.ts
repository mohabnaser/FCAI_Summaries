import type { Lesson } from '../../../types'

export const lessonC104: Lesson = {
  id: 'c1-04-power-multicore',
  chapter: 1,
  order: 4,
  title: 'The Power Wall & The Sea Change to Multicores',
  titleEn: 'The Power Wall & The Sea Change to Multicores',
  summary:
    'ليه `Clock Rate` المعالجات وقف حوالين `3–4 GHz` من منتصف الألفينات (`Power Wall`)؟ علاقة الـ `Dynamic Power` (`V²`)، صعود الـ `Static/Leakage Power` عند `~1 V`، التحول الجذري لـ `Multicore`، وتحديات البرمجة المتوازية (`Parallel Programming`) والـ `Overhead`.',
  minutes: 28,
  difficulty: 'medium',
  topic: 'ch1-power-multicore',
  sections: [
    { section: '§1.7 The Power Wall', pages: '40–43', note: 'Dynamic power (½CV²f), leakage/static power & voltage wall' },
    { section: '§1.8 The Sea Change: Uniprocessors to Multiprocessors', pages: '43–46', note: 'Multicore revolution & parallel programming challenges' },
    { section: '§1.13 Exercises', pages: '56–59', note: 'Ex 1.8 (Pentium 4 vs Core i5) & Ex 1.15 (Parallel Overhead)' },
  ],
  examBadges: ['P&H Ex 1.8', 'P&H Ex 1.15', 'Prep for Ch 2 (ll/sc)'],
  anchors: [
    { id: 'c104-map', label: 'Lesson Map' },
    { id: 'c104-wall', label: 'The Power Wall' },
    { id: 'c104-formula', label: 'Dynamic Power Formula' },
    { id: 'c104-ex18', label: 'Worked Example: Ex 1.8' },
    { id: 'c104-multicore', label: 'Sea Change to Multicore' },
    { id: 'c104-ex115', label: 'Worked Example: Ex 1.15 (Overhead)' },
  ],
  blocks: [
    {
      kind: 'mindmap',
      id: 'c104-map',
      title: 'Lesson Map: From the Power Wall to the Multicore Era',
      subtitle: 'Why the entire processor industry pivoted away from clock scaling in 2004',
      root: {
        id: 'c104-root',
        label: 'The Power Wall & Multicore (§1.7–§1.8)',
        tone: 'amber',
        children: [
          {
            id: 'c104-m1',
            label: 'Dynamic Power',
            sublabel: 'P_dyn = ½ C V² f (Voltage Squared)',
            tone: 'rose',
          },
          {
            id: 'c104-m2',
            label: 'Static / Leakage Power',
            sublabel: 'Blocked Voltage Scaling at ~1 V (~40% of Server Power)',
            tone: 'violet',
          },
          {
            id: 'c104-m3',
            label: 'Sea Change to Multicore',
            sublabel: 'More Cores Instead of Higher Clock Rate',
            tone: 'blue',
          },
          {
            id: 'c104-m4',
            label: 'Parallel Programming Challenges',
            sublabel: 'Load Balance · Communication · Sync (ll/sc)',
            tone: 'emerald',
          },
        ],
      },
    },
    {
      kind: 'concept',
      id: 'c104-wall',
      badge: '§1.7 · The Power Wall',
      title: 'The Power Wall: Why Clock Rates Stopped Scaling',
      titleEn: 'Why Clock Rates Hit a Brick Wall Around 2004',
      intuition:
        'على مدار 30 سنة، تردد الساعة (`Clock Rate`) زاد `1000×` لكن الحرارة زادت `30×` بس — لأن المصممين قدروا ينزّلوا جهد التغذية (`Voltage`) من `5 V` لحد `~1 V`. بمجرد ما وصلنا لـ `1 V`، أي خفض إضافي في الجهد بقى يسبّب تسريب كهربا عالي (`Static/Leakage Power`) حتى والترانزستورات مطفية، وبقت الشريحة تسحب ~`100 W` ومعدش ينفع نرفع التردد بتبريد هوائي عادي.',
      body: [
        'الفرق بين القدرة (`Power` بالـ `Watts` = معدل سحب الكهرباء في الثانية) والطاقة (`Energy` بالـ `Joules` = `Power × Time`) مهم جدًا: عمر بطارية الموبايل (`PMD`) وفاتورة كهرباء مراكز البيانات (`WSC`) بيحكمهم الـ `Energy` الكلية، بينما قدرة الشريحة على التبريد بدون ما تتحرق بيحكمها سقف الـ `Power` (`~100 W` للتبريد الهوائي).',
        'في دوائر `CMOS` الحديثة، القدرة الكلية هي مجموع جزأين: `Dynamic Power` (وقت ما الترانزستورات تقلب بين `0` و `1`) و `Static/Leakage Power` (تيار تسريب مستمر حتى وقت السكون). مع نزول الـ `Voltage` قرب `1 V` (زي `Pentium 4 Prescott` سنة 2004 عند `103 W` اللي اتلغى خط إنتاجه)، وصل تيار التسريب في السيرفرات لحوالي `~40%` من الطاقة الكلية — وده اللي اسمه **The Power Wall**.',
      ],
      keyTerms: [
        { term: 'Dynamic Power', meaning: 'القدرة المستهلكة أثناء تبديل الترانزستورات بين 0 و 1 (`∝ ½CV²f`).', example: 'خفض V للنص يقلل Dynamic Power للربع' },
        { term: 'Static / Leakage Power', meaning: 'تيار تسريب مستمر حتى والترانزستور مقفول (`I_leak × V`)؛ منع استمرار خفض الجهد تحت ~1 V.', example: 'وصل لـ ~40% في السيرفرات الحديثة' },
        { term: 'Power Wall', meaning: 'السقف الحراري (~100 W بالتبريد الهوائي) اللي أوقف رفع الـ Clock Rate وأجبر الصناعة على الـ Multicore.' },
        { term: 'Energy vs Power', meaning: 'الـ Power (Watts) هو معدل الاستهلاك، بينما الـ Energy (Joules = Power × Time) هو اللي بيحدد البطارية وفاتورة الكهربا.' },
      ],
    },
    {
      kind: 'diagram',
      variant: 'power-wall',
      title: 'Schematic Trend: Clock Rate & Power Saturation Leading to Multicore (Concept of Fig. 1.16)',
      caption: 'رسم توضيحي يبيّن كيف صعد الـ `Clock Rate` والـ `Power` معًا حتى حدود `~100 W` سنة 2004، فتسطّح التردد وبدأت الصناعة ترفع الأداء بزيادة عدد الأنوية (`Multicore`) مع استقرار أو انخفاض قدرة الشريحة (مثل نزول Intel من `103 W` في Prescott إلى `77 W` في Ivy Bridge في Figure 1.16).',
    },
    {
      kind: 'formula',
      id: 'c104-formula',
      title: 'CMOS Dynamic & Total Power Equations (§1.7 p. 41)',
      latex: 'P_{\\text{dynamic}} \\propto \\frac{1}{2} \\cdot C \\cdot V^2 \\cdot f, \\qquad P_{\\text{total}} = P_{\\text{dynamic}} + P_{\\text{static}}, \\qquad \\frac{P_{\\text{dyn,new}}}{P_{\\text{dyn,old}}} = \\frac{C_{\\text{new}}}{C_{\\text{old}}} \\cdot \\left(\\frac{V_{\\text{new}}}{V_{\\text{old}}}\\right)^2 \\cdot \\frac{f_{\\text{new}}}{f_{\\text{old}}}',
      meaning:
        'الـ `Dynamic Power` بتتناسب طرديًا مع `Capacitive Load (C)` ومع `Frequency Switched (f)`، لكن مع **مربع الجهد (`V²`)**. في الفيزياء و P&H ص41، نبضة كاملة (`0 → 1 → 0`) بتستهلك طاقة تتناسب مع `CV²`، فمتوسط الانتقال الواحد (`0 → 1` أو `1 → 0`) هو `½CV²`. ولما تحسب نسبة `P_new / P_old`، الثابت `1/2` بيختصر بالكامل.',
      variables: [
        { sym: 'C', desc: 'Capacitive Load (السعة الكهربائية المكافئة للأسلاك وبوابات الترانزستورات — بالـ Farad)' },
        { sym: 'V', desc: 'Supply Voltage (جهد التشغيل بالـ Volt — يظهر مُربّعًا V²)' },
        { sym: 'f', desc: 'Frequency Switched (تردد التبديل، دالة في Clock Rate بالـ Hz)' },
        { sym: 'P_{\\text{static}}', desc: 'Static/Leakage Power = I_leak × V (يُجمع على Dynamic Power لحساب P_total)' },
      ],
      trap: 'مصيدتان شائعتان: (1) نسيان تربيع الـ `Voltage` (`V²`) عند حساب النسبة. (2) تعويض `P_total` بدل `P_dynamic` داخل معادلة `½CV²f` — المعادلة دي خاصة بالـ `Dynamic Power` فقط، ولو طُلب `C` بالـ `nF` وضّح إنك استخدمت صيغة الكتاب `½CV²f`.',
    },
    {
      kind: 'example',
      id: 'c104-ex18',
      title: 'Dynamic Power Scaling & Pentium 4 vs Core i5 (Ex 1.8)',
      source: 'P&H §1.7 Example (p. 41–42) + Exercise 1.8',
      prompt:
        '**(Part A — Voltage & Frequency Scaling)**: A processor reduces its `Voltage` by `15%` and its `Frequency` by `15%`.\n(1) Assuming `Capacitive Load (C)` is constant, what is the ratio of new to old `Dynamic Power`?\n(2) If `C` also decreases by `15%` (P&H p. 41–42), what is the new `Dynamic Power` ratio?\n\n**(Part B — Ex 1.8)**: Compare two processors:\n• **Pentium 4 Prescott (2004)**: `f = 3.6 GHz`, `V = 1.25 V`, `P_static = 10 W`, `P_dyn = 90 W`.\n• **Core i5 Ivy Bridge (2012)**: `f = 3.4 GHz`, `V = 0.9 V`, `P_static = 30 W`, `P_dyn = 40 W`.\nFind the equivalent `Capacitive Load (C)` and the `Static/Leakage Power` share of total power for each processor.',
      steps: [
        {
          title: 'Part (A-1): Constant C with 15% Reduction in V and f',
          detail: 'تقليل بنسبة `15%` يعني نضرب في `0.85`. بما إن `V` متربّع و `f` أس واحد، يبقى وفّرنا `38.6%` من الـ `Dynamic Power`:',
          latex: '\\frac{P_{\\text{new}}}{P_{\\text{old}}} = (0.85)^2 \\times 0.85 = (0.85)^3 = 0.6141 \\implies -38.6\\%',
        },
        {
          title: 'Part (A-2): C Also Reduced by 15% (P&H p. 41–42)',
          detail: 'نضرب كمان في `0.85` للـ `Capacitive Load (C)` — يعني وفّرنا `47.8%` (نص الطاقة تقريبًا!):',
          latex: '\\frac{P_{\\text{new}}}{P_{\\text{old}}} = 0.85 \\times (0.85)^2 \\times 0.85 = (0.85)^4 = 0.5220 \\implies -47.8\\%',
        },
        {
          title: 'Part (B): Capacitive Load C for Pentium 4 (½CV²f)',
          detail: 'نعكس القانون $C = \\frac{2 P_{\\text{dyn}}}{V^2 f}$ (ولاحظ: لو استخدمت $CV^2f$ بدون النصف يطلع نص الرقم `16 nF`):',
          latex: 'C_{\\text{P4}} = \\frac{2 \\times 90}{(1.25)^2 \\times 3.6 \\times 10^9} = \\frac{180}{5.625 \\times 10^9} = 32\\text{ nF}',
        },
        {
          title: 'Part (B): Capacitive Load C for Core i5 Ivy Bridge',
          detail: 'نفس القانون لحساب `Capacitive Load (C)` لمعالج `Core i5`:',
          latex: 'C_{\\text{i5}} = \\frac{2 \\times 40}{(0.9)^2 \\times 3.4 \\times 10^9} = \\frac{80}{2.754 \\times 10^9} \\approx 29.05\\text{ nF}',
        },
        {
          title: 'Static / Leakage Power Share of Total Power',
          detail: 'احسب نسبة $P_{\\text{static}} / P_{\\text{total}}$ لكل جيل وشوف كارثة الـ `Static/Leakage Power` بعينك:',
          latex: '\\text{P4: } \\frac{10}{10 + 90} = 10\\%, \\qquad \\text{Core i5: } \\frac{30}{30 + 40} = \\frac{30}{70} = 42.9\\%',
        },
      ],
      final: '(A) بثبات `C`: `0.614` (وفر `38.6%`)؛ ومع تقليل `C`: `0.522` (وفر `47.8%`). (B) `C_P4 = 32 nF` (`Static` `10%`)، `C_i5 = 29.05 nF` (`Static` `42.9%`!).',
      verify: 'بص على القفزة: لما الـ `Voltage` نزل من `1.25 V` لـ `0.9 V`، نسبة الـ `Static/Leakage Power` نطّت من `10%` إلى `42.9%` — ده الإثبات الرقمي لسبب وجود الـ `Power Wall`!',
      shortcut: 'خفض `V` و `f` معًا بنفس النسبة `k` معناه الـ `Dynamic Power` تضرب في `k³` (وإذا `C` أيضًا بنسبة `k` تضرب في `k⁴`).',
      trap: 'في الجزء (B) أوعى تعوض بالـ `Total Power` (`100 W` أو `70 W`) جوه قانون `½CV²f`! القانون ده للـ **Dynamic Power فقط** (`90 W` و `40 W`)!',
    },
    {
      kind: 'concept',
      id: 'c104-multicore',
      badge: '§1.8 · The Sea Change',
      title: 'The Sea Change: From Uniprocessors to Multicores',
      titleEn: 'The Switch from Uniprocessors to Multiprocessors',
      intuition:
        'قبل 2002، كان المبرمج يكتب كود متسلسل (`Sequential`) ويحصل على تسريع سنوي مجاني لأن الهاردوير كان بيستغل التوازي الضمني (`Implicit ILP` زي الـ `Pipelining`) ويرفع التردد. بعد `2002` انتهى التسريع المجاني، واتحولت الصناعة سنة `2006` لوضع عدة أنوية (`Cores`) على نفس الشريحة (`Multicore`) — وبقى تسريع البرنامج مسؤولية المبرمج عبر **Explicit Parallelism**.',
      points: [
        'وفق `Figure 1.17` في الكتاب: نمو أداء المعالج الأحادي (`Uniprocessor`) قفز إلى `~52%/yr` في عصر RISC (1986–2002)، ثم هبط منذ **2002** إلى `~22%/yr` بسبب **3 حدود مجتمعة**: سقف الطاقة (**Power Wall**)، استنفاد التوازي على مستوى التعليمات (**ILP Limits**)، وبطء الوصول للذاكرة (**Long Memory Latency**).',
        '**الفرق الجوهري (`Implicit` vs `Explicit Parallelism`)**: زمان كان التوازي خفي داخل الهاردوير (المبرمج مش شايفه)، أما في الـ `Multicore` فالمبرمج لازم يكتب الكود صراحةً بالتوازي (`Parallel Programming = Performance Programming`)، وإلا فالبرنامج هيشتغل على نواة واحدة بس.',
        '**أهم 4 تحديات في البرمجة المتوازية (§1.8 — تشبيه الـ 8 صحفيين)**: (1) **Partitioning / Scheduling** (تقسيم العمل لأجزاء مستقلة)، (2) **Load Balancing** (توزيع الحمل بالتساوي عشان مفيش نواة تخلص وتستنى أبطأ نواة)، (3) **Communication Overhead** (تقليل نقل البيانات بين الأنوية)، (4) **Synchronization** (حماية البيانات المشتركة من تضارب الكتابة — وده السبب اللي هندرس عشانه `ll`/`sc` في `Chapter 2`).',
      ],
      keyTerms: [
        { term: 'Implicit Parallelism (ILP)', meaning: 'توازي يستخرجه الهاردوير تلقائيًا (زي Pipelining) بدون تدخل المبرمج.' },
        { term: 'Explicit Parallelism', meaning: 'توازي يكتبه المبرمج صراحةً لتشغيل الكود على عدة Cores في نفس الوقت.' },
        { term: 'Load Balancing', meaning: 'توزيع الشغل بالتساوي على الأنوية عشان أبطأ نواة متبقاش عنق الزجاجة للكل.' },
      ],
    },
    {
      kind: 'callout',
      tone: 'tip',
      title: 'Syllabus Connection: Chapter 2 Atomic Instructions (ll / sc)',
      body: 'في `Chapter 2` هندرس تعليمتي `ll` (`Load Linked`) و `sc` (`Store Conditional`) في `MIPS`. ليه موجودين أصلاً؟ بالضبط بسبب تحدي الـ **Synchronization** في معالجات الـ `Multicore` اللي لسه متكلمين عنه هنا — عشان نواتين ميعدلوش نفس المتغير في الذاكرة في نفس اللحظة ويبوظوا القيمة!',
    },
    {
      kind: 'example',
      id: 'c104-ex115',
      title: 'Effect of Parallel Overhead on Multicore Speedup (Ex 1.15)',
      source: 'P&H 5th Ed — Exercise 1.15',
      prompt:
        'A program takes `t = 100 s` on a single processor. When parallelized across `p` processors, computation takes `100 / p` seconds **plus a constant `4 seconds` of synchronization/communication `Overhead`** regardless of `p`.\nCalculate the new `Execution Time`, actual `Speedup`, and parallel efficiency (`Actual Speedup / Ideal Speedup`) for `p = 2, 4, 8, 16, 32, 64, 128`.',
      steps: [
        {
          title: 'Write Execution Time, Speedup & Efficiency Equations',
          detail: 'الـ `Speedup` المثالي بدون `Overhead` هو `p`. لكن مع وجود `4 s` ثابتة:',
          latex: 'T(p) = \\frac{100}{p} + 4, \\qquad S(p) = \\frac{100}{T(p)}, \\qquad \\text{Efficiency} = \\frac{S(p)}{p}',
        },
        {
          title: 'Evaluate Metrics Across Core Counts p',
          detail: 'شوف إزاي الكفاءة (`Efficiency`) بتتراجع كل ما `p` يزيد رغم زيادة عدد الأنوية:',
          table: {
            headers: ['Cores (p)', 'T(p) = 100/p + 4 (s)', 'Actual Speedup S(p)', 'Efficiency S(p)/p'],
            rows: [
              ['2', '54.00 s', '1.85×', '92.6%'],
              ['4', '29.00 s', '3.45×', '86.2%'],
              ['8', '16.50 s', '6.06×', '75.8%'],
              ['16', '10.25 s', '9.76×', '61.0%'],
              ['32', '7.13 s', '14.04×', '43.9%'],
              ['64', '5.56 s', '17.98×', '28.1%'],
              ['128', '4.78 s', '20.92×', '16.3%'],
            ],
          },
        },
        {
          title: 'Asymptotic Speedup Ceiling (Bridge to Amdahl’s Law)',
          detail: 'حتى لو جبنا مليون معالج، الـ `4 s` الـ `Overhead` مش هتختفي، فأقصى `Speedup` ممكن هو:',
          latex: 'S_{\\max} = \\frac{100}{4} = 25\\times',
        },
      ],
      final: 'عند `p = 4`: الزمن `29 s` (`S = 3.45×`، كفاءة `86.2%`). عند `p = 32`: الزمن `7.13 s` (`14.04×`، كفاءة `43.9%`). وعند `p = 128`: الزمن `4.78 s` (`S = 20.92×`، كفاءة `16.3%`). السقف الأقصى (`S_max`) `25×`.',
      verify: 'لاحظ عند `p = 128`: وقت الحساب الفعلي `0.78 s` بس، بينما `4 s` (`84%` من الوقت) رايحة في الـ `Locks` والـ `Communication Overhead`.',
      trap: 'الـ `Overhead` مش بيصغر لما تزوّد المعالجات (وفي الواقع أحيانًا بيزيد). ده التمهيد المباشر للدرس الجاي: `Amdahl\'s Law`.',
    },
    {
      kind: 'check',
      question:
        'If a processor’s `Voltage` is cut in half (`0.5 × V`) while `Capacitive Load (C)` and `Frequency (f)` stay constant, to what percentage of its original value does `Dynamic Power` drop?',
      answer:
        'بتنزل إلى `25%` فقط من قيمتها الأصلية (`(0.5)² = 0.25`) — يعني وفر **`75%`** من الـ `Dynamic Power` بفضل التأثير التربيعي لـ `V²`.',
      hint: 'عوّض في $(V_{\\text{new}} / V_{\\text{old}})^2$.',
    },
  ],
  keyTakeaways: [
    'قانون الـ `Dynamic Power`: $P_{\\text{dynamic}} = \\frac{1}{2} C V^2 f$ — الـ `Voltage` مُربّع (`V²`) فخفضه هو أقوى وسيلة لتقليل الحرارة، والـ `Capacitive Load (C)` والـ `Clock Rate (f)` خطيين.',
    'الـ **Power Wall**: لم نعد نستطيع خفض الـ `Voltage` تحت `~1 V` لأن تيار التسريب (`Static/Leakage Power`) ينفجر ووصل لـ `~40%` من طاقة السيرفرات.',
    'الحل كان **The Sea Change (`Multicore`)**: وضع أنوية متعددة على نفس الشريحة بدل رفع الـ `Clock Rate`، مع إطفاء الأجزاء غير المستخدمة.',
    'تحديات الـ `Multicore` الأربعة: التقسيم (`Partitioning`)، توازن الأحمال (`Load Balancing`)، تقليل التواصل (`Communication Overhead`)، والتزامن (`Synchronization`).',
  ],
  quiz: [
    {
      id: 'c1-04-q1',
      topic: 'ch1-power-multicore',
      difficulty: 'medium',
      type: 'numeric',
      prompt:
        'A processor reduces its `Voltage` by `20%` and its switching `Frequency` by `10%` while `Capacitive Load (C)` stays constant. What is the **percentage reduction (savings) in `Dynamic Power`** (`%`)? (Round to 2 decimal places)',
      answer: 42.4,
      tolerance: 0.2,
      unit: '%',
      expectFormat: 'percent',
      diagnoseWrong: [
        {
          value: 57.6,
          tolerance: 0.3,
          message: '`57.6%` دي نسبة الـ `Dynamic Power` **المتبقية** (`0.8² × 0.9 = 0.576`)! السؤال طالب نسبة **الوفر/التقليل** = `100% - 57.6% = 42.4%`!',
        },
        {
          value: 28,
          tolerance: 0.5,
          message: 'انت نسيت تربّع الـ `Voltage` (`0.8 × 0.9 = 0.72` → 28%)! الجهد في القانون مُربّع `V²`!',
        },
      ],
      explanation:
        'نسبة الـ `Dynamic Power` الجديدة = `(0.80)² × 0.90 = 0.64 × 0.90 = 0.576` (`57.6%`). إذًا نسبة الوفر = `1 - 0.576 = 0.424 = 42.4%`.',
      steps: [
        { title: 'Compute New-to-Old Dynamic Power Ratio', detail: 'V_new = 0.80 V و f_new = 0.90 f:', latex: '\\frac{P_{\\text{new}}}{P_{\\text{old}}} = (0.80)^2 \\times 0.90 = 0.64 \\times 0.90 = 0.576' },
        { title: 'Compute Percentage Power Reduction', detail: '(1 - 0.576) × 100% = 42.4%.', latex: '(1 - 0.576) \\times 100\\% = 42.4\\%' },
      ],
      pitfall: 'اقرأ آخر كلمة في السؤال: طالب الـ `Dynamic Power` المتبقية ولا نسبة الوفر/التقليل (`reduction`)؟',
      source: 'P&H §1.7 Pattern',
    },
    {
      id: 'c1-04-q2',
      topic: 'ch1-power-multicore',
      difficulty: 'easy',
      type: 'mcq',
      prompt: 'What primary physical barrier prevented processor designers from continuing to lower `Voltage` below `~1 V` to overcome the `Power Wall`?',
      options: [
        'Capacitive load grows quadratically whenever supply voltage drops below 1 V',
        'Static / Leakage Power rises sharply as current leaks even when transistors are turned off',
        'Clock distribution networks cannot oscillate reliably below 1 V',
        "Moore's Law stopped increasing transistor density on silicon wafers after 2004",
      ],
      answer: 'Static / Leakage Power rises sharply as current leaks even when transistors are turned off',
      explanation:
        'تخفيض الـ `Voltage` أكتر بيضطرنا نقلل الـ `Threshold Voltage` للترانزستور، فبيبقى زي حنفية مش بتتقفل كويس ويتسرب منه تيار (`Static/Leakage Power`) حتى وهو مطفي (وصل لـ `~40%` من استهلاك السيرفرات).',
      source: 'P&H §1.7 p. 42',
    },
    {
      id: 'c1-04-q3',
      topic: 'ch1-power-multicore',
      difficulty: 'easy',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'True',
      prompt:
        'For Personal Mobile Devices (`PMD`) and Warehouse Scale Computers (`WSC`), total `Energy` (in `Joules`) is a more relevant metric than instantaneous `Power` (in `Watts`) for battery life and utility bills.',
      explanation:
        'صح! القدرة بالـ `Watts` هي معدل الاستهلاك (`Joules/second`) زي الـ `MIPS` كده، أما اللي بيحدد البطارية هتقعد كام ساعة أو فاتورة الكهربا كام هو إجمالي الـ **Energy (`Joules`)** = `Power × Time`.',
      source: 'P&H §1.7 p. 41',
    },
    {
      id: 'c1-04-q4',
      topic: 'ch1-power-multicore',
      difficulty: 'easy',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'False',
      prompt:
        'Upgrading from a single-core processor to an `8-Core` `Multicore` processor at the same `Clock Rate` automatically makes any existing `Sequential` program run `8×` faster without rewriting the code.',
      explanation:
        'غلط! التحول لـ `Multicore` أنهى "السرعة المجانية" للبرامج المتسلسلة (`Sequential`). البرنامج المتسلسل هيشتغل على نواة واحدة بس، ولازم المبرمج يعيد تصميمه بشكل متوازي (`Explicit Parallel Programming`) عشان يستفيد من باقي الأنوية!',
      source: 'P&H §1.8 p. 43–44',
    },
    {
      id: 'c1-04-q5',
      topic: 'ch1-power-multicore',
      difficulty: 'medium',
      type: 'numeric',
      prompt:
        'A processor dissipates `30 W` of `Static Power` and `40 W` of `Dynamic Power`. What is the ratio of **`Static Power` to `Dynamic Power` (`P_static / P_dynamic`)** as a decimal?',
      answer: 0.75,
      tolerance: 0.01,
      unit: 'ratio',
      expectFormat: 'decimal',
      diagnoseWrong: [
        {
          value: 0.43,
          tolerance: 0.02,
          message: '`0.429` (`42.9%`) دي نسبة الـ `Static Power` إلى **الإجمالي (`30/70`)**! السؤال هنا طالب نسبة `Static` إلى **`Dynamic` (`30/40`)**.',
        },
        {
          value: 1.33,
          tolerance: 0.03,
          message: 'انت قلبت النسبة وحسبت `Dynamic / Static = 40/30`! المطلوب `Static / Dynamic = 30/40 = 0.75`.',
        },
      ],
      explanation:
        'النسبة المطلوبة = `P_static / P_dynamic = 30 / 40 = 0.75`. (بينما نسبتها من الإجمالي هي `30 / 70 = 42.9%`).',
      source: 'P&H Ex 1.8.2',
    },
    {
      id: 'c1-04-q6',
      topic: 'ch1-power-multicore',
      difficulty: 'medium',
      type: 'numeric',
      prompt:
        'A program takes `100 s` on a single core. On `8` cores, computation takes `100 / 8` seconds plus a fixed `4 s` synchronization `Overhead`. Calculate the actual `Speedup` (round to 2 decimal places).',
      answer: 6.06,
      tolerance: 0.05,
      unit: '×',
      expectFormat: 'decimal',
      diagnoseWrong: [
        {
          value: 8,
          tolerance: 0.1,
          message: '`8×` ده الـ `Speedup` المثالي لو مفيش `Overhead`! لازم تضيف الـ `4 s` لـ `Execution Time` الجديد.',
        },
        {
          value: 16.5,
          tolerance: 0.1,
          message: '`16.5 s` ده زمن التنفيذ الجديد `T(8)`! المطلوب الـ `Speedup` = `100 / 16.5 = 6.06×`.',
        },
      ],
      explanation:
        'الـ `Execution Time` الجديد على 8 أنوية = `100 / 8 + 4 = 12.5 + 4 = 16.5 s`. إذًا الـ `Speedup` = `100 / 16.5 = 6.06×`.',
      steps: [
        { title: 'Compute New Execution Time T(8)', detail: '100/8 + 4 = 12.5 + 4 = 16.5 s.', latex: 'T(8) = \\frac{100}{8} + 4 = 16.5\\text{ s}' },
        { title: 'Compute Actual Speedup S(8)', detail: '100 / 16.5 = 6.06×.', latex: 'S(8) = \\frac{100}{16.5} = 6.06\\times' },
      ],
      source: 'P&H Ex 1.15',
    },
  ],
}
