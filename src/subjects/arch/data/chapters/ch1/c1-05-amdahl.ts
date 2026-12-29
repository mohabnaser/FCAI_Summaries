import type { Lesson } from '../../../types'

export const lessonC105: Lesson = {
  id: 'c1-05-amdahl',
  chapter: 1,
  order: 5,
  title: "Amdahl's Law, Speedup Ceiling & Cost-Benefit Decisions",
  titleEn: "Amdahl's Law, Speedup Ceiling & Cost-Benefit Decisions",
  summary:
    'أشهر قانون في امتحانات CS331! قانون `Amdahl\'s Law` (قانون أمدال) بالصيغتين، السقف الرياضي الأقصى (`Speedup Ceiling`) $1/(1-f)$ المحكوم بالـ `Unenhanced Fraction`، جدول الـ 3 مصايد في صيغة السؤال (`Speedup Factor` vs `Percentage of Speedup` vs `Percentage of Time Saved`)، والحل الكامل لـ `Final 2009 Q1` و `Final 2013 Q1 & Q2` و `P&H Ex 1.13`.',
  minutes: 32,
  difficulty: 'exam',
  topic: 'ch1-amdahl',
  sections: [
    { section: '§1.10 Fallacies and Pitfalls (Amdahl’s Law)', pages: '49–50', note: 'Diminishing returns & impossibility proof' },
    { section: '§1.13 Exercises', pages: '58–59', note: 'Ex 1.13 (Backwards Amdahl & Impossibility)' },
  ],
  examBadges: ['Final 2009 Q1', 'Final 2013 Q1 & Q2', 'P&H Ex 1.13'],
  anchors: [
    { id: 'c105-map', label: 'Lesson Map' },
    { id: 'c105-law', label: "Amdahl's Law & 1/(1-f) Ceiling" },
    { id: 'c105-traps', label: '3 Question Phrasing Traps' },
    { id: 'c105-ex2009', label: 'Final 2009 Q1' },
    { id: 'c105-ex2013', label: 'Final 2013 Q1 & Q2' },
    { id: 'c105-backwards', label: 'Backwards Amdahl (Ex 1.13)' },
  ],
  blocks: [
    {
      kind: 'mindmap',
      id: 'c105-map',
      title: "Lesson Map: Amdahl's Law & Every CS331 Exam Pattern",
      subtitle: 'The unenhanced fraction is the bottleneck that puts an absolute ceiling on speedup',
      root: {
        id: 'c105-root',
        label: "Amdahl's Law (§1.10)",
        tone: 'rose',
        children: [
          {
            id: 'c105-m1',
            label: 'Core Formula',
            sublabel: 'T_new = T_aff/s + T_unaff · S = 1 / ((1-f) + f/s)',
            tone: 'blue',
          },
          {
            id: 'c105-m2',
            label: 'Asymptotic Speedup Ceiling',
            sublabel: 'S_max = 1 / (1 - f) — Unenhanced Fraction Dominates',
            tone: 'amber',
          },
          {
            id: 'c105-m3',
            label: 'Exam Wording Trap',
            sublabel: 'Factor (S) vs % Speedup (S-1) vs % Time Saved (1-1/S)',
            tone: 'violet',
          },
          {
            id: 'c105-m4',
            label: '4 Past Exam Patterns',
            sublabel: '2009 Q1 · 2013 Q1 (a,b,c) · 2013 Q2 (Cost-Benefit) · Backwards',
            tone: 'emerald',
          },
        ],
      },
    },
    {
      kind: 'concept',
      id: 'c105-law',
      badge: '§1.10 · Guaranteed Exam Topic',
      title: "Amdahl's Law: Quantitative Diminishing Returns",
      titleEn: 'The Quantitative Law of Diminishing Returns',
      intuition:
        'تخيل مشوارك للجامعة بياخد `100 دقيقة`: `60 دقيقة` مشي وزحمة ثابتة (`Unenhanced Fraction`)، و `40 دقيقة` على الطريق السريع (`Enhanced Fraction`). حتى لو قطعت الطريق السريع في صفر ثانية، مشوارك عمره ما يقل عن `60 دقيقة` — يعني أقصى `Speedup` ممكن هو `100 / 60 = 1.667×` وبس.',
      points: [
        '`Amdahl\'s Law` هو الوجه الكمي لمبدأ `Make the Common Case Fast`: أقصى تسريع تقدر توصلّه مقيد بالجزء اللي **متأثرش** بالتحسين (`Unenhanced Fraction = 1 − f`).',
        'لو حسّنت جزء نادر بيمثّل `10%` بس من وقت التنفيذ، مهما سرّعته فالـ `90%` الباقيين قاعدين مكانهم وأقصى تسريع هو `1 / 0.90 = 1.11×`.',
        'الدرس العملي في `Final 2013 Q1`: رفع النسبة المتوازية `f` في الكود بيفرق أكتر بكتير من مضاعفة عدد المعالجات `s` في الهاردوير.',
      ],
      keyTerms: [
        { term: 'Enhanced Fraction (f)', meaning: 'نسبة وقت التنفيذ الأصلي اللي التحسين أو التوازي بيؤثر عليه (بين 0 و 1).' },
        { term: 'Unenhanced Fraction (1 − f)', meaning: 'النسبة المتسلسلة أو غير المتأثرة بالتحسين — وهي اللي بتفرض السقف الأقصى.' },
        { term: 'Speedup Ceiling (S_max)', meaning: 'الحد الأقصى للسرعة لما s → ∞، ويساوي `1 / (1 − f)` ولا يمكن تجاوزه.' },
        { term: 'Diminishing Returns', meaning: 'تناقص العائد: مضاعفة الهاردوير فوق حد معين تضيف كسر ضئيل جدًا من التسريع.' },
      ],
    },
    {
      kind: 'formula',
      title: "Amdahl's Law (Time & Fraction Forms) + Speedup Ceiling",
      latex: 'T_{\\text{new}} = \\frac{T_{\\text{affected}}}{s} + T_{\\text{unaffected}}, \\qquad S = \\frac{T_{\\text{old}}}{T_{\\text{new}}} = \\frac{1}{(1 - f) + \\frac{f}{s}}, \\qquad S_{\\max} = \\lim_{s \\to \\infty} S = \\frac{1}{1 - f}',
      meaning:
        'لو مديك أوقات بالثواني استخدم الصيغة الأولى (`T_new`). لو مديك نسبة مئوية `f` (الجزء المحسّن أو المتوازي) استخدم الصيغة التانية (`Speedup` $S$). ولما `s → ∞`، الكسر `f/s` بيروح للصفر ويتبقى السقف المطلق (`Speedup Ceiling`) **`1 / (1 - f)`**!',
      variables: [
        { sym: 'f', desc: 'نسبة الجزء المتأثر/المتوازي من الزمن الأصلي (رقم بين 0 و 1، مثلاً 40% = 0.40)' },
        { sym: '1 - f', desc: 'Unenhanced Fraction (نسبة الجزء غير المتأثر/المتسلسل — ده عنق الزجاجة!)' },
        { sym: 's', desc: 'معامل تسريع الجزء المحسّن (Local Speedup أو عدد المعالجات المتوازية n)' },
        { sym: 'S_{\\max}', desc: 'Speedup Ceiling (السقف الأقصى للسرعة) = 1 / (1 - f) — لا يمكن تخطيه أبدًا!' },
      ],
      trap: 'انتبه جدًا للـ `Speedup Ceiling`! لو `f = 0.40` (`40%` متوازي و `60%` `Unenhanced Fraction`)، السقف الأقصى هو `1 / (1 - 0.40) = 1 / 0.60 = 1.667×` — **مش `1 / 0.40 = 2.5×`**! دايمًا اقسم `1` على الجزء اللي **متحسّنش (`1 - f`)**!',
    },
    {
      kind: 'diagram',
      variant: 'amdahl-bar',
      title: "Visualizing Amdahl's Law: The Unenhanced Fraction (1 - f) as a Hard Wall",
      caption: 'شاهد كيف ينكمش الجزء المتوازي (`f/s`) نحو الصفر بينما يبقى الجزء غير المتأثر (`Unenhanced Fraction = 1 - f`) ثابتًا ليفرض السقف `1 / (1 - f)`.',
    },
    {
      kind: 'callout',
      id: 'c105-traps',
      tone: 'trap',
      title: 'Critical Exam Warning: 3 Different Metrics Derived from Amdahl’s Law',
      body: 'كتير من الطلبة بيحسبوا `Speedup = 1.6656` صح ويخسروا الدرجة في آخر سطر عشان كتبوا الرقم الغلط للمطلوب! احفظ الجدول ده زي اسمك (على مثال `Final 2009 Q1` حيث `f = 0.40` و `s = 1024`):',
    },
    {
      kind: 'table',
      title: 'Comparison of the 3 Exam Metrics (Example: f = 0.40, s = 1024)',
      headers: ['Requested Metric', 'Formula', 'Result (f = 0.4, s = 1024)', 'Meaning & Past Exam'],
      rows: [
        [
          '1. **Speedup Factor**',
          '$S = \\frac{1}{(1-f) + f/s}$',
          '`1.6656×` (Ceiling `1.667×`)',
          'الجهاز بقى أسرع بمقدار `1.6656` مرة — **مطلوب `Final 2013 Q1 & Q2`**',
        ],
        [
          '2. **Percentage of Speedup**',
          '$(S - 1) \\times 100\\%$',
          '`66.56%` (Ceiling `66.67%`)',
          'السرعة زادت بـ `66.56%` (أوعى تكتب `166.56%`!) — **مطلوب `Final 2009 Q1`!**',
        ],
        [
          '3. **Percentage of Time Saved**',
          '$\\left(1 - \\frac{1}{S}\\right) \\times 100\\%$',
          '`39.96% ≈ 40%`',
          'الـ `Execution Time` قل من `5 h` إلى `3.002 h` (يعني وفرنا `40%` من الوقت — **مش `66.7%` وقت أقل!**)',
        ],
      ],
      ltrColumns: [0, 1, 2],
      note: 'أوعى أبدًا تقول إن `Speedup = 1.667×` معناه إن `Execution Time` قل `66.7%`! لو الوقت قل `66.7%` يبقى اتبقى `33.3%` وده معناه `Speedup = 3×`! مع `1.667×` الوقت قل `40%` بس!',
    },
    {
      kind: 'example',
      id: 'c105-ex2009',
      title: 'Final Fall 2009 Q1 — Percentage of Speedup on IBM Blue Gene (1024 Processors)',
      source: 'Final Fall 2009 Q1 (10 Marks)',
      prompt:
        'Suppose a program takes `5 hours` to run on a conventional computer, and `40%` of the program’s code is parallelizable. What is the maximum **Percentage of Speedup** achievable if we run this program on an IBM Blue Gene supercomputer with `1024 processors`? Justify your answer.',
      steps: [
        {
          title: 'Identify Parameters & Unenhanced Fraction',
          detail: 'الجزء المتوازي `f = 0.40`، إذًا الجزء المتسلسل (`Unenhanced Fraction`) `1 - f = 0.60`، وعدد المعالجات `s = 1024`. (لاحظ إن الـ `5 hours` مش بتغيّر نسبة الـ `Speedup` بس ممكن نحسب بيها الـ `Execution Time` الجديد للتأكيد!).',
        },
        {
          title: "Apply Amdahl's Law to Find Speedup Factor (S)",
          detail: 'نعوّض مباشرة في معادلة `Amdahl\'s Law`:',
          latex: 'S = \\frac{1}{0.60 + \\frac{0.40}{1024}} = \\frac{1}{0.60 + 0.000390625} = \\frac{1}{0.600390625} = 1.6656\\times',
        },
        {
          title: 'Convert Speedup Factor to Percentage of Speedup',
          detail: 'السؤال طلب **Percentage of Speedup** (كام `%` زيادة في السرعة)، فنطرح `1` ونضرب في `100%`:',
          latex: '\\text{Percentage of Speedup} = (S - 1) \\times 100\\% = (1.6656 - 1) \\times 100\\% = 66.56\\%',
        },
        {
          title: 'Compute Speedup Ceiling & New Execution Time',
          detail: 'الزمن الجديد $T_{\\text{new}} = 5 / 1.6656 \\approx 3.002\\text{ hours}$ (وفرنا `~40%` من الوقت). وحتى مع عدد لا نهائي من المعالجات، الـ `Speedup Ceiling` هو $S_{\\max} = 1/0.60 = 1.667\\times$ (`66.67%` speedup) لأن الـ `60%` (`Unenhanced Fraction`) هي اللي بتحكم!',
        },
      ],
      final: 'الـ `Speedup Factor` = **`1.6656×`**، إذًا **Percentage of Speedup = `66.56%`** (قريب جدًا من الـ `Speedup Ceiling` `66.67%`)، والـ `Execution Time` ينزل من `5 hours` إلى `~3.002 hours`.',
      verify: 'شيك سريع على الزمن: `60%` من 5 ساعات = `3 hours` متسلسلة ثابتة + `2 hours / 1024 = 0.00195 h` = `3.002 hours`. و `5 / 3.002 = 1.6656×` ✓!',
      trap: 'أوعى تكتب الإجابة `166.56%`! لما سرعتك تضرب في `1.6656×` ده معناه زادت بـ `66.56%` مش `166.56%` (لأن `1.0×` يعني `0%` زيادة!).',
    },
    {
      kind: 'example',
      id: 'c105-ex2013',
      title: 'Final 2013 Q1 (a, b, c) & Q2 — Scaling vs Parallelism & Cost-Benefit',
      source: 'Final 2013 Q1 (15 Marks) + Q2 (10 Marks)',
      prompt:
        '**(Q1)**: A programmer parallelizes `40%` of a program and runs it on an IBM Blue Gene supercomputer:\n(a) What is the `Speedup` limit using `2048` processors?\n(b) What if we add another rack to reach `4096` processors?\n(c) What if we stay at `2048` processors, but the programmer optimizes the code so that `60%` is parallelizable?\n\n**(Q2)**: Suppose `90%` of your computer’s workload consists of `Floating-Point (FP)` operations. A company offers to make `FP` operations **`1000×` faster**, but the total computer price increases by **`100×`**. Would you accept this offer? Justify your answer!',
      steps: [
        {
          title: 'Q1(a) — f = 0.40 on 2048 Processors',
          detail: 'الـ `Unenhanced Fraction` = `0.60`:',
          latex: 'S_a = \\frac{1}{0.60 + \\frac{0.40}{2048}} = \\frac{1}{0.6001953} = 1.6661\\times',
        },
        {
          title: 'Q1(b) — Doubling Hardware to 4096 Processors (f = 0.40)',
          detail: 'الفرق ضئيل جدًا (`+0.00027×` فقط — حوالي `0.02%`) رغم مضاعفة عدد المعالجات:',
          latex: 'S_b = \\frac{1}{0.60 + \\frac{0.40}{4096}} = \\frac{1}{0.6000977} = 1.6664\\times \\quad (\\Delta S = +0.00027\\times)',
        },
        {
          title: 'Q1(c) — Improving Software Parallelism to f = 0.60 (2048 Processors)',
          detail: 'دلوقتي الـ `Unenhanced Fraction` نزل من `0.60` لـ `0.40`، فالـ `Speedup Ceiling` نط من `1.667×` إلى `2.5×`!',
          latex: 'S_c = \\frac{1}{0.40 + \\frac{0.60}{2048}} = \\frac{1}{0.400293} = 2.4982\\times',
        },
        {
          title: 'Q2 — Overall Speedup for FP Enhancement (f = 0.90, s = 1000)',
          detail: 'نحسب الـ `Speedup` الكلي للنظام بـ `Amdahl\'s Law` رغم إن الـ `FP` بقت أسرع `1000×`:',
          latex: 'S = \\frac{1}{(1 - 0.90) + \\frac{0.90}{1000}} = \\frac{1}{0.10 + 0.0009} = \\frac{1}{0.1009} = 9.91\\times',
        },
        {
          title: 'Q2 — Cost-Benefit Engineering Verdict',
          detail: 'حتى لو الـ `FP` بقت سريعة بشكل لا نهائي، السقف المطلق (`Speedup Ceiling`) هو $S_{\\max} = 1/0.10 = 10\\times$. إنك تدفع **`100×` السعر** عشان تاخد `Speedup` قيمته **`9.91×` بس** (أقل من 10 أضعاف!) صفقة فاشلة تمامًا → **لا أوافق (Reject / No)!**',
        },
      ],
      final: '`Q1`: `(a) 1.6661×` · `(b) 1.6664×` (مضاعفة المعالجات بلا فائدة!) · `(c) 2.4982×` (تحسين التوازي في الكود كسب بفرق ضخم!). `Q2`: **No (لا أوافق)** لأن `S = 9.91×` (السقف `10×`) مقابل سعر `100×`!',
      verify: 'في `Q1(c)` رفع `f` من `40%` لـ `60%` زوّد السرعة ~`50%` إضافية، بينما مضاعفة المعالجات لـ `4096` زوّدت `~0.02%` بس (`+0.00027×`).',
      trap: 'في `Q2` متتخدعش بإن `90%` رقم كبير وإن `1000×` أكبر من `100×`! الـ `10%` الباقية (`Unenhanced Fraction`) بتحبس النظام كله تحت سقف `10×`!',
    },
    {
      kind: 'example',
      id: 'c105-backwards',
      title: "Backwards Amdahl's Law & Impossibility Proof (Ex 1.13 + P&H p. 49–50)",
      source: 'P&H 5th Ed — Exercise 1.13',
      prompt:
        'A program runs in `250 s` total: `70 s` are spent on `FP` instructions, `85 s` on `L/S` instructions, `40 s` on `Branch` instructions, and the remainder on `INT` instructions.\n(1) By how much is the total `Execution Time` reduced if `FP` time is reduced by `20%`?\n(2) By what percentage must `INT` time alone be reduced to cut total `Execution Time` by `20%`?\n(3) Can total `Execution Time` be reduced by `20%` by reducing `Branch` time alone?',
      steps: [
        {
          title: 'Find the Implicit INT Execution Time First',
          detail: 'إجمالي `Execution Time` هو `250 s`، نطرح التلات أنواع المعروفة عشان نجيب `INT`:',
          latex: 'T_{\\text{INT}} = 250 - (70 + 85 + 40) = 250 - 195 = 55\\text{ s}',
        },
        {
          title: '(1) Reduce FP Time by 20%',
          detail: 'الوفر في `FP` = `0.20 × 70 = 14 s`. إذًا الـ `Execution Time` الجديد `250 - 14 = 236 s`:',
          latex: '\\text{Total Time Reduction} = \\frac{14}{250} \\times 100\\% = 5.6\\%',
        },
        {
          title: "(2) Backwards Amdahl's Law: Cut Total Time by 20% via INT Alone",
          detail: '`20%` من `250 s` يساوي **`50 s`** لازم نوفّرها كلها من الـ `INT` (`55 s`)! إذًا زمن `INT` لازم ينزل من `55 s` إلى `5 s` (`Speedup = 11×`):',
          latex: '\\text{INT Reduction} = \\frac{50}{55} \\times 100\\% = 90.91\\%, \\qquad s_{\\text{INT}} = \\frac{55}{5} = 11\\times',
        },
        {
          title: '(3) Impossibility Proof for Branch Instructions',
          detail: 'عشان نقلل الزمن الكلي `20%` محتاجين نوفّر **`50 s`**. لكن إجمالي زمن الـ `Branch` كله على بعضه **`40 s` فقط**! حتى لو اختفى تمامًا (بقى `0 s`)، أقصى وفر ممكن هو `40 / 250 = 16% < 20%` → **مستحيل (`Impossible`)!**',
        },
      ],
      final: '(1) يقل `14 s` (`5.6%`). (2) يجب تقليل زمن `INT` بنسبة **`90.91%`** (تسريعه `11×`). (3) **مستحيل (`Impossible`)** لأن `Branch` كله `40 s` فقط (`16%`) ومطلوب توفير `50 s` (`20%`)!',
      verify: 'نفس فكرة مثال الكتاب ص49 (`100 s` منها `80 s` ضرب، عايزين `5×` أسرع = `20 s`): $20 = 80/s + 20 \\implies 80/s = 0$ (مستحيل!).',
      shortcut: 'في أسئلة "Can we save X%?": قارن الزمن المطلوب توفيره بالزمن الأصلي للجزء المستهدف. لو المطلوب ≥ الزمن الأصلي للجزء ده → **مستحيل فورًا (`Impossible`)**!',
    },
    {
      kind: 'check',
      question:
        'If `75%` of a program is parallelizable (`f = 0.75`), what is the maximum theoretical `Speedup` (`S_max`) even with a billion processors?',
      answer:
        '$S_{\\max} = \\frac{1}{1 - 0.75} = \\frac{1}{0.25} = 4\\times$ (يعني أقصى `Percentage of Speedup` هو `300%`، وأقصى `Time Saved` هو `75%`).',
      hint: 'اقسم `1` على الـ `Unenhanced Fraction` (`1 - f`).',
    },
  ],
  keyTakeaways: [
    'قانون `Amdahl\'s Law`: $S = \\frac{1}{(1-f) + f/s}$، والسقف المطلق (`Speedup Ceiling`) عند $s \\to \\infty$ هو $S_{\\max} = \\frac{1}{1-f}$ (اقسم على الـ `Unenhanced Fraction` `1 - f`!).',
    'فرّق بين الصيغ الثلاثة في الامتحان: `Speedup Factor` = `S`، `Percentage of Speedup` = `(S - 1) × 100%`، `Percentage of Time Saved` = `(1 - 1/S) × 100%`.',
    'في `Final 2009 Q1`: `f = 0.40, s = 1024` → `S = 1.6656×` ← **Percentage of Speedup = `66.56%`** (وليس `166.56%`!).',
    'في `Final 2013 Q1 & Q2`: تحسين الجزء المتوازي `f` يغلب مضاعفة الهاردوير، ودفع `100×` السعر مقابل `Speedup = 9.91×` (سقف `10×`) مرفوض اقتصاديًا (`Cost-Benefit`).',
    'في `Backwards Amdahl\'s Law`: لو الزمن المطلوب توفيره أكبر من أو يساوي زمن الجزء المحسّن كله، فالمطلوب **مستحيل رياضيًا (`Impossible`)**!',
  ],
  quiz: [
    {
      id: 'c1-05-q1',
      topic: 'ch1-amdahl',
      difficulty: 'exam',
      type: 'numeric',
      prompt:
        'Only `40%` of a program can be parallelized. What is the **asymptotic maximum `Speedup Factor` (`S_max`)** even with an infinite number of processors? (Round to 2 decimal places)',
      answer: 1.67,
      tolerance: 0.02,
      unit: '×',
      expectFormat: 'decimal',
      diagnoseWrong: [
        {
          value: 2.5,
          tolerance: 0.05,
          message: 'وقعت في أشهر فخ! انت قسمت `1 / 0.40 = 2.5`! قانون `Amdahl\'s Law` بيقسم `1` على الـ `Unenhanced Fraction` (`1 - f = 0.60`) مش على `f`! الصح: `1 / 0.60 = 1.67×`.',
        },
        {
          value: 66.67,
          tolerance: 0.5,
          message: '`66.67%` دي الـ `Percentage of Speedup` (`(S-1)×100`)؛ السؤال هنا طالب الـ `Speedup Factor` (`1.67×`)!',
        },
      ],
      explanation:
        'الجزء غير المتوازي (`Unenhanced Fraction`) هو `1 - 0.40 = 0.60`. إذًا السقف الأقصى $S_{\\max} = \\frac{1}{1 - f} = \\frac{1}{0.60} = 1.667\\times \\approx 1.67\\times$.',
      steps: [
        { title: 'Compute Unenhanced (Sequential) Fraction', detail: '1 - f = 1 - 0.40 = 0.60.', latex: '1 - f = 0.60' },
        { title: 'Compute Maximum Speedup Ceiling', detail: '1 / 0.60 = 1.667×.', latex: 'S_{\\max} = \\frac{1}{0.60} = 1.67\\times' },
      ],
      pitfall: 'دايمًا: `S_max = 1 / (1 - f)` — اقسم على الـ `Unenhanced Fraction` مش المتوازي!',
      source: 'Final 2009 Q1 & 2013 Q1',
    },
    {
      id: 'c1-05-q2',
      topic: 'ch1-amdahl',
      difficulty: 'exam',
      type: 'numeric',
      prompt:
        'A program with `40%` parallelizable code runs on `1024` processors (`Final 2009 Q1`). Calculate the **Percentage of Speedup** (how many `%` faster? Round to 2 decimal places).',
      answer: 66.56,
      tolerance: 0.05,
      unit: '%',
      expectFormat: 'percent',
      diagnoseWrong: [
        {
          value: 66.67,
          tolerance: 0.04,
          message: '`66.67%` ده السقف النظري عند عدد لا نهائي من المعالجات (`n → ∞`)! السؤال هنا حدد `1024` معالج فالناتج الدقيق هو `66.56%`.',
        },
        {
          value: 166.56,
          tolerance: 0.5,
          message: 'انت نسيت تطرح `1` قبل الضرب في 100 — `Speedup = 1.6656×` معناه زيادة في السرعة قدرها `(1.6656 − 1) × 100 = 66.56%`.',
        },
        {
          value: 1.67,
          tolerance: 0.05,
          message: '`1.6656` ده الـ `Speedup Factor`! السؤال طالب الـ **Percentage of Speedup** = `(S - 1) × 100% = 66.56%`.',
        },
        {
          value: 40,
          tolerance: 0.5,
          message: '`39.96% ≈ 40%` دي نسبة **الوقت المتوفّر (`Percentage of Time Saved`)**! أما نسبة الزيادة في السرعة (`Percentage of Speedup`) فهي `(S - 1) × 100% = 66.56%`.',
        },
      ],
      explanation:
        'أولاً نحسب $S = \\frac{1}{0.60 + 0.40/1024} = 1.6656\\times$. ثم `Percentage of Speedup` = $(1.6656 - 1) \\times 100\\% = 66.56\\%$.',
      steps: [
        { title: 'Compute Speedup Factor S', detail: 'S = 1 / (0.60 + 0.40/1024) = 1.6656×.', latex: 'S = \\frac{1}{0.60 + \\frac{0.40}{1024}} = 1.6656\\times' },
        { title: 'Convert to Percentage of Speedup', detail: '(1.6656 - 1) × 100% = 66.56%.', latex: '(1.6656 - 1) \\times 100\\% = 66.56\\%' },
      ],
      source: 'Final 2009 Q1',
    },
    {
      id: 'c1-05-q3',
      topic: 'ch1-amdahl',
      difficulty: 'medium',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'False',
      prompt:
        'If an optimization achieves a `Speedup Factor` of `1.667×`, then the program’s `Execution Time` has been reduced by `66.7%`.',
      explanation:
        'غلط قاتل! `Speedup Factor = 1.667×` معناه إن الـ `Execution Time` الجديد هو `1 / 1.667 = 0.60` من الزمن الأصلي، يعني الزمن انخفض بنسبة **`40%`** فقط (`(1 - 1/S) × 100%`)، بينما `66.7%` هي `Percentage of Speedup` (`(S - 1) × 100%`)!',
      pitfall: 'فرّق دايمًا بين `% Speedup = (S - 1) × 100%` و `% Time Saved = (1 - 1/S) × 100%`!',
      source: 'CS331 Exam Trap',
    },
    {
      id: 'c1-05-q4',
      topic: 'ch1-amdahl',
      difficulty: 'easy',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'True',
      prompt:
        'In a program taking `100 s` where `80 s` are spent on multiply operations, it is mathematically impossible to make the program `5×` faster by speeding up multiply operations alone.',
      explanation:
        'صح! لتسريع البرنامج `5×` يجب أن يصبح الـ `Execution Time` الكلي `20 s`. وبما أن الجزء غير المتأثر بالضرب (`Unenhanced Fraction`) وحده يستهلك `20 s` بالفعل، سنحتاج أن تصبح عمليات الضرب `0 s` (`80/s = 0` → `s = ∞`)، وهذا مستحيل عمليًا ورياضيًا!',
      source: 'P&H §1.10 p. 49–50',
    },
    {
      id: 'c1-05-q5',
      topic: 'ch1-amdahl',
      difficulty: 'exam',
      type: 'numeric',
      prompt:
        'A program runs in `200 s`, of which `120 s` are spent on `Load/Store` instructions. What `Speedup` factor (`s`) is required for `Load/Store` instructions alone to reduce total `Execution Time` to `110 s`?',
      answer: 4,
      tolerance: 0.05,
      unit: '×',
      expectFormat: 'decimal',
      diagnoseWrong: [
        {
          value: 1.82,
          tolerance: 0.05,
          message: '`1.82×` ده الـ `Speedup` الكلي للبرنامج (`200/110`)! السؤال طالب معامل التسريع `s` لتعليمات الذاكرة وحدها (`120 / 30 = 4×`).',
        },
      ],
      explanation:
        'الزمن غير المتأثر (`T_unaffected`) = `200 - 120 = 80 s`. نريد $110 = \\frac{120}{s} + 80 \\implies \\frac{120}{s} = 30 \\implies s = \\frac{120}{30} = 4\\times$.',
      steps: [
        { title: 'Find the Unenhanced Time', detail: 'T_unaff = 200 - 120 = 80 s.', latex: 'T_{\\text{unaff}} = 200 - 120 = 80\\text{ s}' },
        { title: 'Solve for Required Local Speedup s', detail: '110 = 120/s + 80 → 120/s = 30 → s = 4.', latex: '110 = \\frac{120}{s} + 80 \\implies s = \\frac{120}{30} = 4\\times' },
      ],
      source: 'P&H Ex 1.13 / 1.14 Pattern',
    },
    {
      id: 'c1-05-q6',
      topic: 'ch1-amdahl',
      difficulty: 'exam',
      type: 'mcq',
      prompt:
        'In `Final 2013 Q1`, which change delivered a dramatically larger `Speedup` on IBM Blue Gene (`2048` processors, `40%` parallel)?',
      options: [
        'Doubling the hardware to 4096 processors while keeping 40% parallelism (reached 1.6664×)',
        'Increasing code parallelism from 40% to 60% on the same 2048 processors (jumped to ~2.50× / 2.498×)',
        'Both produce nearly the same Speedup because 2048 processors is already saturated',
        'Halving the processor count while keeping 40% parallelism cuts the ceiling in half',
      ],
      answer: 'Increasing code parallelism from 40% to 60% on the same 2048 processors (jumped to ~2.50× / 2.498×)',
      explanation:
        'مضاعفة الهاردوير من `2048` لـ `4096` رفعت الـ `Speedup` من `1.6661×` لـ `1.6664×` فقط (لأن السقف `1.667×` محكوم بالـ `60%` `Unenhanced Fraction`). أما تقليل الجزء المتسلسل لـ `40%` فرفع السقف والـ `Speedup` الفعلي إلى `2.498×`!',
      source: 'Final 2013 Q1(a, b, c)',
    },
    {
      id: 'c1-05-q7',
      topic: 'ch1-amdahl',
      difficulty: 'exam',
      type: 'rubric',
      marks: 10,
      prompt:
        'Written Question (`Final 2013 Q2`): Suppose `90%` of your workload is `Floating-Point (FP)` operations. A vendor offers to make `FP` operations **`1000×` faster**, while raising the computer’s price by **`100×`**. Would you accept the offer? Show full `Amdahl\'s Law` calculations and your engineering justification.',
      answer:
        "No (Reject): Amdahl's Law gives S = 9.91× (with an absolute ceiling of S_max = 10×), so paying 100× the price for less than 10× speedup is not cost-effective.",
      rubric: [
        { id: 'r1', label: 'Identify parameters accurately: f = 0.90, unenhanced fraction (1 - f) = 0.10, s = 1000', marks: 2 },
        { id: 'r2', label: "Compute overall Speedup via Amdahl's Law: S = 1 / (0.10 + 0.90/1000) = 9.91×", marks: 4 },
        { id: 'r3', label: 'State the asymptotic Speedup ceiling: S_max = 1 / 0.10 = 10×', marks: 2 },
        { id: 'r4', label: 'Clear verdict & cost-benefit justification: Reject because price is 100× while Speedup < 10×', marks: 2 },
      ],
      modelAnswer:
        "No — I would reject the offer.\nUsing Amdahl's Law with f = 0.90, unenhanced fraction (1 - f) = 0.10, and s = 1000:\nS = 1 / (0.10 + 0.90 / 1000) = 1 / 0.1009 = 9.91×.\nEven if Floating-Point operations were made infinitely fast (s → ∞), the remaining 10% unenhanced fraction caps overall Speedup at S_max = 1 / 0.10 = 10×.\nPaying 100× the price for at most a 9.91× (< 10×) speedup is economically unjustifiable.",
      explanation:
        'مفتاح الدرجة الكاملة في أسئلة الـ `Cost-Benefit` هو 3 حاجات: رقم `Amdahl\'s Law` الدقيق (`9.91×`)، الـ `Speedup Ceiling` (`10×`)، ومقارنة العائد بالتكلفة (`< 10×` مقابل `100×` سعر).',
      source: 'Final 2013 Q2',
    },
  ],
}
