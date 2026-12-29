import type { Lesson } from '../../../types'

export const lessonC103: Lesson = {
  id: 'c1-03-performance',
  chapter: 1,
  order: 3,
  title: 'CPU Performance Equation, Weighted CPI & Exam Paradoxes',
  titleEn: 'CPU Performance Equation, Weighted CPI & Exam Paradoxes',
  summary:
    'أهم درس حسابي في `Chapter 1`: الفرق بين `Response Time` و `Throughput`، الفرق بين `Elapsed Time` و `User/System CPU Time`، القانون الحديدي للأداء (`Iron Law`) وعلاقة `CPI` و `IPC`، المتوسط الموزون (`Weighted Average CPI`)، والحل الكامل لـ `Midterm Nov 2026 Q4` و `Final 2017 Q3` و `Final 2013 Q3`.',
  minutes: 35,
  difficulty: 'exam',
  topic: 'ch1-performance',
  sections: [
    { section: '§1.6 Performance', pages: '28–40', note: 'Response time vs throughput, Elapsed vs CPU time, Iron Law & weighted CPI' },
    { section: '§1.13 Exercises', pages: '55–56', note: 'Ex 1.5 (= 2017 Q3), Ex 1.6, Ex 1.7' },
  ],
  examBadges: ['Midterm Nov 2026 Q4', 'Final 2017 Q3', 'Final 2013 Q3'],
  anchors: [
    { id: 'c103-map', label: 'Lesson Map' },
    { id: 'c103-metrics', label: 'Response Time, Throughput & CPU Time' },
    { id: 'c103-iron-law', label: 'Iron Law & Final 2013 Q3' },
    { id: 'c103-weighted-cpi', label: 'Weighted Average CPI' },
    { id: 'c103-hero-2026', label: 'Hero Example: Midterm 2026 Q4' },
    { id: 'c103-hero-2017', label: 'Hero Example: Final 2017 Q3' },
  ],
  blocks: [
    {
      kind: 'mindmap',
      id: 'c103-map',
      title: 'Lesson Map: Measuring Computer Performance Rigorously',
      subtitle: 'Accounts for 25%–35% of Chapter 1 exam marks across CS331 midterms and finals',
      root: {
        id: 'c103-root',
        label: 'Measuring Performance (§1.6)',
        tone: 'blue',
        children: [
          {
            id: 'c103-m1',
            label: 'Performance Metrics',
            sublabel: 'Response Time vs Throughput · Elapsed vs User/System CPU Time',
            tone: 'emerald',
          },
          {
            id: 'c103-m2',
            label: 'CPU Performance Equation (Iron Law)',
            sublabel: 'T = IC × CPI × Tc = (IC × CPI) / f · IPC = 1/CPI',
            tone: 'amber',
          },
          {
            id: 'c103-m3',
            label: 'Factor Ownership & Final 2013 Q3',
            sublabel: 'Es · Ec · Ps = (1/CPI) × CR · Weighted CPI',
            tone: 'violet',
          },
          {
            id: 'c103-m4',
            label: 'Past Exam Classics',
            sublabel: '2026 Paradox (IC↓/CPI↑) · 2017 Q3 (P1/P2/P3)',
            tone: 'rose',
          },
        ],
      },
    },
    {
      kind: 'concept',
      id: 'c103-metrics',
      badge: '§1.6 · Defining & Measuring Time',
      title: 'Response Time, Throughput & CPU vs Elapsed Time',
      titleEn: 'Response Time vs Throughput & Elapsed vs CPU Time',
      intuition:
        'قارن بين طائرة **Concorde** (تقطع المسافة في 3 ساعات لـ 132 راكبًا) وطائرة **Boeing 747** (تستغرق 6 ساعات لـ 470 راكبًا): الأولى تتفوق في زمن الرحلة الفردية (**`Response Time`**)، بينما الثانية تتفوق في عدد الركاب المنقولين في الساعة (**`Throughput`**).',
      body: [
        'استبدال المعالج بمعالج أسرع يحسّن الـ `Response Time` والـ `Throughput` معًا. أما إضافة معالجات إضافية لتشغيل مهام مستقلة فترفع الـ `Throughput` فقط دون تقليل زمن المهمة الواحدة — باستثناء حالة واحدة مهمة يذكرها الكتاب (`P&H p. 30`): إذا كان النظام قرب التشبع (`Saturation`) والمهام تنتظر في طابور (`Queueing Delay`)، فإن إضافة معالجات تقلل زمن الانتظار في الطابور فتتحسن الاستجابة الكلية أيضًا.',
        'عند قياس الزمن بدقة (`P&H p. 32`) يجب التمييز بين **System Performance** (المقاس بـ **`Elapsed / Wall-Clock Time`**، ويشمل كل شيء: الحساب، انتظار القرص والـ `I/O`، ووقت نظام التشغيل والبرامج الأخرى) وبين **CPU Performance** (المقاس بـ **`CPU Execution Time`** فقط، وينقسم إلى **`User CPU Time`** داخل كود البرنامج نفسه، و **`System CPU Time`** الذي يقضيه نظام التشغيل بالنيابة عن البرنامج).',
      ],
      keyTerms: [
        {
          term: 'Response Time (Latency)',
          meaning: 'الزمن الكلي بين بداية المهمة واكتمالها (`Execution Time`)؛ هو المقياس الأساسي لمستخدم الـ `PC` والـ `PMD`.',
          example: 'Concorde: أقل زمن لراكب واحد',
        },
        {
          term: 'Throughput (Bandwidth)',
          meaning: 'إجمالي العمل أو عدد المهام المنجزة في وحدة الزمن؛ هو المقياس الأساسي لمدير السيرفرات (`WSC`).',
          example: 'Boeing 747: أكبر عدد ركاب/ساعة',
        },
        {
          term: 'Elapsed (Wall-Clock) Time',
          meaning: 'الوقت الحقيقي الكلي لإكمال المهمة شاملًا انتظارات الـ `I/O` والذاكرة وباقي البرامج (`System Performance`).',
        },
        {
          term: 'User vs System CPU Time',
          meaning: 'الـ `User CPU Time` هو وقت المعالج داخل البرنامج نفسه، بينما الـ `System CPU Time` هو وقت المعالج الذي ينفّذ فيه نظام التشغيل خدمات للبرنامج.',
        },
      ],
    },
    {
      kind: 'compare',
      title: 'Response Time vs Throughput (§1.6)',
      left: {
        title: 'Response Time (Execution Time / Latency)',
        badge: 'User Priority',
        tone: 'blue',
        items: [
          'الوقت من لحظة بدء المهمة حتى نهايتها (`Execution Time`).',
          'الأولوية في الحواسيب الشخصية (`PC`) والموبايلات (`PMD`): زمن أقل يعني أداءً أعلى.',
          'ترقية المعالج إلى معالج أسرع تحسّن الـ `Response Time` والـ `Throughput` معًا.',
        ],
      },
      right: {
        title: 'Throughput (Bandwidth)',
        badge: 'Data Center Priority',
        tone: 'emerald',
        items: [
          'إجمالي عدد المهام المنجزة لكل وحدة زمن (مثل طلبات/ثانية).',
          'الأولوية في مراكز البيانات (`Servers` / `WSC`).',
          'إضافة معالجات لمهام مستقلة ترفع الـ `Throughput` فقط ولا تقلل زمن تنفيذ المهمة المفردة (ما لم تكن محبوسة في طابور انتظار).',
        ],
      },
    },
    {
      kind: 'formula',
      title: 'Relative Performance & Speedup Ratio',
      latex: '\\text{Performance}_X = \\frac{1}{\\text{Execution Time}_X}, \\qquad n = \\frac{\\text{Performance}_X}{\\text{Performance}_Y} = \\frac{\\text{Execution Time}_Y}{\\text{Execution Time}_X}',
      meaning:
        'مثال سريع بالأرقام: لو نفس البرنامج استغرق `10 s` على `A` و `15 s` على `B`، فإن `A` أسرع من `B` بمقدار `15 / 10 = 1.5×` (أي أسرع بـ `50%`). لأن الأداء مقلوب الزمن، نقسم دائمًا **زمن الأبطأ على زمن الأسرع**.',
      variables: [
        { sym: 'T_X, T_Y', desc: 'Execution Time لنفس البرنامج على X وعلى Y بالثواني' },
        { sym: 'n', desc: 'معامل التسريع (Speedup factor)، يكون أكبر من 1 عندما يكون X أسرع من Y' },
      ],
      trap: 'لا تقسم الزمن الأصغر على الأكبر عند حساب "X is n times faster than Y"؛ لو قسمت `10 / 15` ستحصل على `0.67` بدل `1.5×`.',
    },
    {
      kind: 'concept',
      id: 'c103-iron-law',
      badge: '§1.6 · The Iron Law',
      title: 'Clock Period, Dynamic IC, CPI, IPC & the Iron Law',
      titleEn: 'Clock Period, Dynamic IC, CPI, IPC & Dimensional Analysis',
      intuition:
        'تخيّل معالجًا تردده **`4 GHz`** (زمن النبضة الواحدة `Tc = 1 / (4 × 10⁹) = 0.25 ns`) ينفّذ برنامجًا فيه **`2 × 10⁹`** تعليمة بمتوسط **`CPI = 1.5`**. إذًا البرنامج يستهلك `3 × 10⁹` نبضة ساعة، وزمنه الفعلي = `3 × 10⁹ × 0.25 ns = 0.75 s`. هذه الأرقام الثلاثة هي بالضبط **القانون الحديدي للأداء (`Iron Law`)**.',
      body: [
        'الـ **`Clock Period` ($T_c = 1/f$)** هو زمن نبضة الساعة الواحدة، والـ **`Dynamic Instruction Count (IC)`** هو عدد التعليمات *المنفَّذة فعليًا وقت التشغيل* (فحلقة `for` من 5 تعليمات تتكرر 1,000 مرة تساهم بـ 5,000 تعليمة في `IC`، وليس 5). أما **`CPI`** فهو متوسط عدد نبضات الساعة لكل تعليمة، ومقلوبه يُسمّى **`IPC = 1 / CPI`** (`Instructions Per Cycle`)؛ وفي المعالجات الحديثة متعددة الإصدار (`Superscalar`) يمكن تنفيذ أكثر من تعليمة في النبضة الواحدة، أي **`IPC > 1`** وبالتالي **`CPI < 1`**.',
        'التحقق بالوحدات (`Dimensional Analysis`) يؤكد سلامة المعادلة دائمًا: $\\frac{\\text{Instructions}}{\\text{Program}} \\times \\frac{\\text{Cycles}}{\\text{Instruction}} \\times \\frac{\\text{Seconds}}{\\text{Cycle}} = \\frac{\\text{Seconds}}{\\text{Program}}$.',
      ],
      keyTerms: [
        {
          term: 'Clock Cycle Time (Tc)',
          meaning: 'المدة الزمنية لنبضة الساعة الواحدة بالثواني ($T_c = 1/f$)؛ مثلًا تردد `4 GHz` يقابله `Tc = 0.25 ns`.',
        },
        {
          term: 'Dynamic Instruction Count (IC)',
          meaning: 'العدد الفعلي للتعليمات التي ينفذها المعالج أثناء تشغيل البرنامج (شاملًا تكرارات الحلقات)، وليس عدد سطور الملف المصدري.',
        },
        {
          term: 'CPI (Cycles Per Instruction)',
          meaning: 'متوسط عدد نبضات الساعة المستهلكة لتنفيذ تعليمة واحدة في برنامج معين.',
        },
        {
          term: 'IPC (Instructions Per Cycle)',
          meaning: 'مقلوب الـ `CPI` (`IPC = 1/CPI`)؛ في المعالجات الحديثة (`Superscalar`) قد يتجاوز `1` فيكون `CPI < 1`.',
        },
      ],
    },
    {
      kind: 'formula',
      title: 'The Classic CPU Performance Equation (Iron Law)',
      latex: 'T_{\\text{CPU}} = \\text{IC} \\times \\text{CPI} \\times T_c = \\frac{\\text{IC} \\times \\text{CPI}}{f}',
      meaning:
        'زمن تنفيذ المعالج (`CPU Time`) هو حاصل ضرب العوامل الثلاثة معًا: عدد التعليمات المنفذة (`IC`) × متوسط النبضات لكل تعليمة (`CPI`) × زمن النبضة (`Tc = 1/f`). أي تحسين يغير عاملًا واحدًا قد يؤثر عكسيًا على عامل آخر، لذلك يُحكم على النتيجة من حاصل الضرب الكلي فقط.',
      variables: [
        { sym: '\\text{IC}', desc: 'Dynamic Instruction Count (instructions/program)' },
        { sym: '\\text{CPI}', desc: 'Average Cycles Per Instruction (cycles/instruction)' },
        { sym: 'T_c = 1/f', desc: 'Clock Cycle Time بالثانية (مثلاً 4 GHz → Tc = 0.25 ns)' },
        { sym: 'f', desc: 'Clock Rate / Frequency بالـ Hz = cycles/sec (1 GHz = 10⁹ Hz)' },
      ],
      trap: 'لا تحكم على سرعة معالج من عامل واحد فقط (مثل `Clock Rate` بالـ `GHz` أو `IC` وحده)؛ يجب دائمًا فحص العوامل الثلاثة معًا.',
    },
    {
      kind: 'table',
      title: 'Factor Ownership (P&H §1.6 p. 39) & Final 2013 Q3 Notation',
      headers: ['Factor / Symbol', 'Controlled By (P&H §1.6 p. 39)', 'Final 2013 Q3 Formula & Units'],
      rows: [
        ['`IC` (`I`)', '`Algorithm`, `Programming Language`, `Compiler`, `ISA`', 'Unit: `instructions / program`'],
        ['`CPI`', '`Algorithm`, `Programming Language`, `Compiler`, `ISA`, and `Hardware / Organization`', 'Unit: `cycles / instruction`'],
        ['`Tc` (`CT`) / `f` (`CR`)', '`ISA` and `Hardware / CMOS` technology', '`CT = 1 / CR` (`sec/cycle` vs `cycle/sec`)'],
        ['`Es` (`Execution Time`)', 'حاصل ضرب العوامل الثلاثة معًا (`CPU Time`)', '$E_s = I \\times CPI \\times CT$ (`secs/program`)'],
        ['`Ec` (`Clock Cycles`)', 'عدد التعليمات (`IC`) × `CPI`', '$E_c = I \\times CPI$ (`cycles/program`)'],
        ['`Ps` (`IPS` Rate)', 'معدل التعليمات/ثانية = مقلوب `CPI` × `Clock Rate`', '$P_s = \\frac{1}{CPI} \\times CR$ (`instructions/sec`)'],
      ],
      ltrColumns: [0, 2],
      note: 'انتبه لجدول `P&H p. 39`: الخوارزمية ولغة البرمجة لا تؤثران على `IC` فقط بل على `CPI` أيضًا (مثلًا خوارزمية تعتمد بكثافة على الـ `FP` أو لغة تستخدم استدعاءات دوال كثيرة)، والـ `ISA` يؤثر على العوامل الثلاثة جميعًا (`IC`, `CPI`, `Tc`). وسؤال `Final 2013 Q3` (15 درجة) طلب كتابة المعادلات الثلاث الأخيرة مع التحقق بالوحدات (`Dimensional Analysis`).',
    },
    {
      kind: 'concept',
      id: 'c103-weighted-cpi',
      badge: '§1.6 · Comparing Code Sequences (p. 37)',
      title: 'Why IC Alone Fails: Concrete 2-Sequence Example & Weighted CPI',
      titleEn: 'Weighted Average CPI: Concrete Example Before the Formula',
      intuition:
        'لنفترض معالجًا فيه 3 فئات تعليمات: الفئة `A` (`CPI = 1`)، والفئة `B` (`CPI = 2`)، والفئة `C` (`CPI = 3`). قارن بين تسلسلين من التعليمات ينفّذان نفس المهمة (`P&H §1.6 p. 37`):',
      body: [
        '• **Code Sequence 1**: `2` من `A` + `1` من `B` + `2` من `C` ← إجمالي **`IC = 5`** تعليمات، وعدد النبضات = `2(1) + 1(2) + 2(3) = 10 cycles`، بمتوسط **`CPI = 10 / 5 = 2.0`**.',
        '• **Code Sequence 2**: `4` من `A` + `1` من `B` + `1` من `C` ← إجمالي **`IC = 6`** تعليمات، وعدد النبضات = `4(1) + 1(2) + 1(3) = 9 cycles`، بمتوسط **`CPI = 9 / 6 = 1.5`**.',
        'النتيجة: التسلسل الثاني ينفّذ تعليمات **أكثر** (`6 > 5`) لكنه ينتهي **أسرع** (`9 < 10 cycles`) لأن وزن التعليمات الخفيفة فيه أكبر. لهذا نستخدم **المتوسط الموزون (`Weighted Average CPI`)** بدل المتوسط الحسابي البسيط.',
      ],
    },
    {
      kind: 'formula',
      title: 'Weighted Average CPI',
      latex: '\\text{Clock Cycles} = \\sum_{i=1}^{n} (\\text{CPI}_i \\times \\text{IC}_i), \\qquad \\text{CPI}_{\\text{avg}} = \\sum_{i=1}^{n} \\left(\\text{CPI}_i \\times \\frac{\\text{IC}_i}{\\text{IC}}\\right)',
      meaning:
        'لحساب الـ `CPI` الصحيح لأي برنامج، اضرب `CPI` كل فئة تعليمات في **نسبة تكرارها في البرنامج** (`IC_i / IC`) ثم اجمع النواتج.',
      variables: [
        { sym: '\\text{CPI}_i', desc: 'عدد الـ Clock Cycles لفئة التعليمات رقم i' },
        { sym: '\\text{IC}_i / \\text{IC}', desc: 'نسبة الفئة i من إجمالي Instruction Count (مجموع النسب = 1 أو 100%)' },
      ],
      trap: 'لا تأخذ المتوسط الحسابي غير الموزون `(1 + 2 + 3 + 3) / 4 = 2.25`؛ ففي `Ex 1.6` بنسب `10%, 20%, 50%, 20%` يكون المتوسط الموزون الصحيح `0.1(1) + 0.2(2) + 0.5(3) + 0.2(3) = 2.6`.',
    },
    {
      kind: 'example',
      id: 'c103-hero-2026',
      title: 'HERO EXAMPLE 1 — Compiler Paradox (IC↓ / CPI↑) — Midterm Nov 2026 Q4',
      source: 'CS331 Midterm — Nov 14, 2026 (Q4)',
      prompt:
        'A program takes `20 seconds` to execute on a given computer. After recompiling the program with a new `Compiler`, its `Instruction Count (IC)` decreases by `40%`. However, when run on the **same computer**, the new `Execution Time` is `16.8 seconds` instead of the expected `12 seconds`.\n(1) Calculate precisely what happened to the `CPI` (did it increase or decrease, and by what percentage?).\n(2) Give an architectural explanation for why this happens in practice despite reducing `IC` by `40%`.',
      steps: [
        {
          title: 'Write the Ratio Form of the CPU Performance Equation',
          detail: 'لأن البرنامج يعمل على **نفس الكمبيوتر**، يبقى `Clock Cycle Time (Tc)` ثابتًا ويختصر في القسمة. وتقليل `IC` بنسبة `40%` يعني `IC_new = (1 - 0.40) × IC_old = 0.60 × IC_old`:',
          latex: '\\frac{T_{\\text{new}}}{T_{\\text{old}}} = \\frac{\\text{IC}_{\\text{new}}}{\\text{IC}_{\\text{old}}} \\times \\frac{\\text{CPI}_{\\text{new}}}{\\text{CPI}_{\\text{old}}} \\times \\cancel{\\frac{T_c}{T_c}}',
        },
        {
          title: 'Compute the Actual Execution Time Ratio',
          detail: 'انخفض الـ `Execution Time` من `20 s` إلى `16.8 s`:',
          latex: '\\frac{T_{\\text{new}}}{T_{\\text{old}}} = \\frac{16.8}{20} = 0.84',
        },
        {
          title: 'Solve for the CPI Ratio',
          detail: 'نقسم `0.84` على `0.60` لعزل نسبة تغير الـ `CPI`:',
          latex: '0.84 = 0.60 \\times \\frac{\\text{CPI}_{\\text{new}}}{\\text{CPI}_{\\text{old}}} \\implies \\frac{\\text{CPI}_{\\text{new}}}{\\text{CPI}_{\\text{old}}} = \\frac{0.84}{0.60} = 1.40',
        },
        {
          title: 'Convert the Ratio to Percentage Change',
          detail: 'النسبة `1.40` تعني زيادة قدرها `(1.40 - 1) × 100%`:',
          latex: '\\Delta\\text{CPI} = (1.40 - 1) \\times 100\\% = +40\\%',
        },
        {
          title: 'Architectural Explanation (Why CPI Increased)',
          detail: 'الـ `Compiler` الجديد أزال تعليمات بسيطة وسريعة (`CPI` منخفض مثل `1 cycle`) أو استبدلها بعدد أقل من تعليمات أثقل (مثل عمليات ذاكرة `lw`/`sw` أو ضرب/قسمة ذات `CPI` أكبر)، أو أدى إلى زيادة `Cache misses` / `Pipeline stalls` — فارتفع متوسط الـ `CPI` للتعليمة الواحدة بنسبة `40%`.',
        },
      ],
      final: 'زاد الـ `CPI` بنسبة **`40%`** (`CPI_new = 1.40 × CPI_old`)، مما استهلك جزءًا كبيرًا من مكسب خفض `IC` (فانخفض الـ `Execution Time` بـ `16%` فقط بدل `40%`).',
      verify: 'التحقق السريع: $T_{\\text{new}} = 20 \\times 0.60 \\times 1.40 = 20 \\times 0.84 = 16.8\\text{ s}$ ✓.',
      shortcut: 'عند وجود عبارة "same computer"، اختصر `Tc` فورًا واكتب: `T_ratio = IC_ratio × CPI_ratio` → `CPI_ratio = 0.84 / 0.60 = 1.40` (أو بقسمة الزمن الفعلي على المتوقع: `16.8 / 12 = 1.40`).',
      trap: 'خطأ شائع في هذا السؤال: قسمة الفرق `(16.8 - 12)` على `20 s` فتعطي `24%`؛ الصحيح القسمة على الزمن المتوقع `12 s`: `(16.8 - 12) / 12 = 40%`.',
    },
    {
      kind: 'example',
      id: 'c103-hero-2017',
      title: 'HERO EXAMPLE 2 — Comparing P1, P2, P3 — Final 2017 Q3 (24 Marks)',
      source: 'Final Spring 2017 Q3 (= P&H Ex 1.5)',
      prompt:
        'Consider three different implementations of the same `ISA`:\n• **P1**: `Clock Rate = 3.0 GHz`, `CPI = 1.5`\n• **P2**: `Clock Rate = 2.5 GHz`, `CPI = 1.0`\n• **P3**: `Clock Rate = 4.0 GHz`, `CPI = 2.2`\n(a) Which processor has the highest performance expressed in instructions per second (`IPS`), and which has the lowest?\n(b) If each processor executes a program in `10 seconds`, find the number of `Clock Cycles` and the number of `Instructions` executed by each processor.\n(c) We are trying to reduce the `Execution Time` by `30%`, but this leads to an increase of `20%` in the `CPI`. What new `Clock Rate` should we have to get this time reduction for each processor?',
      steps: [
        {
          title: '(a) Compute IPS = f / CPI for Each Processor',
          detail: 'معدل `IPS` يساوي `Clock Rate / CPI`. وتكون مقارنة الأداء عبر `IPS` عادلة هنا بشرط أن تنفذ المعالجات الثلاثة **نفس الملف التنفيذي (`Same Compiled Binary` — أي نفس الـ `Dynamic IC`)** على نفس الـ `ISA`:',
          latex: '\\text{IPS}_{P1} = \\frac{3.0 \\times 10^9}{1.5} = 2.0\\times 10^9, \\quad \\text{IPS}_{P2} = \\frac{2.5 \\times 10^9}{1.0} = 2.5\\times 10^9, \\quad \\text{IPS}_{P3} = \\frac{4.0 \\times 10^9}{2.2} = 1.818\\times 10^9',
        },
        {
          title: 'Ranking in (a): The High Clock Rate Trap',
          detail: 'الأسرع هو **P2** (`2.5 × 10⁹ IPS`) والأبطأ هو **P3** (`1.818 × 10⁹ IPS`) رغم أن `P3` يمتلك أعلى `Clock Rate` (`4.0 GHz`)، لأن الـ `CPI` المرتفع (`2.2`) بدّد ميزة التردد.',
        },
        {
          title: '(b) Clock Cycles & Instruction Count in 10 Seconds',
          detail: 'القانون: $\\text{Cycles} = f \\times T$، و $\\text{Instructions} = \\text{IPS} \\times T = \\text{Cycles} / \\text{CPI}$:',
          table: {
            headers: ['Processor', 'Cycles = f × 10 s', 'Instructions = IPS × 10 s', 'Check: IC × CPI'],
            rows: [
              ['P1', '30 × 10⁹ (30 Gcycles)', '20 × 10⁹ (20 Ginst)', '20 × 1.5 = 30 ✓'],
              ['P2', '25 × 10⁹ (25 Gcycles)', '25 × 10⁹ (25 Ginst)', '25 × 1.0 = 25 ✓'],
              ['P3', '40 × 10⁹ (40 Gcycles)', '18.18 × 10⁹ (18.18 Ginst)', '18.18 × 2.2 = 40 ✓'],
            ],
          },
        },
        {
          title: '(c) Ratio Equation for the Required Clock Rate',
          detail: 'تقليل `Execution Time` بنسبة `30%` يعني $T_{\\text{new}} = 0.70\\,T_{\\text{old}}$، وزيادة الـ `CPI` بنسبة `20%` يعني $\\text{CPI}_{\\text{new}} = 1.20\\,\\text{CPI}_{\\text{old}}$ مع ثبات `IC`:',
          latex: '\\frac{T_{\\text{new}}}{T_{\\text{old}}} = \\frac{\\text{CPI}_{\\text{new}}}{\\text{CPI}_{\\text{old}}} \\cdot \\frac{f_{\\text{old}}}{f_{\\text{new}}} \\implies 0.70 = 1.20 \\cdot \\frac{f_{\\text{old}}}{f_{\\text{new}}} \\implies f_{\\text{new}} = \\frac{1.20}{0.70}\\,f_{\\text{old}} = 1.7143\\,f_{\\text{old}}',
        },
        {
          title: 'Substitute Each Processor’s Original Clock Rate',
          detail: 'نضرب الـ `Clock Rate` الأصلي لكل معالج في `1.7143`:',
          latex: 'f_{P1,\\text{new}} = 3.0 \\times 1.7143 = 5.143\\text{ GHz}, \\quad f_{P2,\\text{new}} = 2.5 \\times 1.7143 = 4.286\\text{ GHz}, \\quad f_{P3,\\text{new}} = 4.0 \\times 1.7143 = 6.857\\text{ GHz}',
        },
      ],
      final: '(a) الأسرع `P2` والأبطأ `P3`. (b) P1: `30G / 20G`، P2: `25G / 25G`، P3: `40G / 18.18G`. (c) `P1 = 5.143 GHz`، `P2 = 4.286 GHz`، `P3 = 6.857 GHz`.',
      verify: 'التحقق على `P1` في (c): مع ثبات `IC` تصبح النسبة الجديدة `1.20 / 1.7143 = 0.70` → انخفاض `30%` في `Execution Time` بالضبط ✓.',
      shortcut: 'عند تقليل الزمن بنسبة `p` وزيادة الـ `CPI` بنسبة `q`، التردد الجديد مباشرةً = `f_old × (1 + q) / (1 - p)`. هنا `1.20 / 0.70 = 12/7 ≈ 1.7143`.',
      trap: 'مصيدتان في (c): (1) "تقليل الوقت 30%" يعني `0.70 T` وليس `0.30 T`؛ (2) "زيادة `CPI` بـ 20%" تعني الضرب في `1.20` وليس إضافة `+0.20`.',
    },
    {
      kind: 'check',
      question:
        'A program runs in `15 s` on a processor. A new `Compiler` requires only `0.6` as many instructions (`IC`), but increases the `CPI` by a factor of `1.1×`. What is the new `Execution Time` in seconds? (P&H §1.6 Check Yourself)',
      answer: '$T_{\\text{new}} = 15 \\times 0.6 \\times 1.1 = 9.9\\text{ seconds}$ (أسرع بحوالي `1.52×`).',
      hint: 'اضرب الـ `Execution Time` القديم × نسبة الـ `IC` × نسبة الـ `CPI`.',
    },
  ],
  keyTakeaways: [
    'فرّق بين `Elapsed (Wall-Clock) Time` (أداء النظام الكلي) وبين `CPU Time` (`User` + `System CPU Time`)، وبين `Response Time` و `Throughput`.',
    'المعادلة الحديدية (`CPU Performance Equation`): $T_{\\text{CPU}} = \\text{IC} \\times \\text{CPI} \\times T_c = \\frac{\\text{IC} \\times \\text{CPI}}{f}$، ومع `IPC = 1/CPI` يمكن أن يكون `CPI < 1` في المعالجات الحديثة.',
    'الأداء النسبي مقلوب الزمن: "X أسرع من Y بمقدار n مرة" يعني $n = T_Y / T_X$ (زمن الأبطأ على زمن الأسرع).',
    'ملكية العوامل (`P&H p. 39`): `CPI` يعتمد على `Algorithm`, `Language`, `Compiler`, `ISA`, و `Hardware`؛ بينما `Tc / f` يعتمد على `ISA` و `Hardware/CMOS`.',
    'في مفارقة `IC↓ / CPI↑` (`Midterm Nov 2026 Q4`): اختصر `Tc` واستخدم $\\frac{T_{\\text{new}}}{T_{\\text{old}}} = \\frac{\\text{IC}_{\\text{new}}}{\\text{IC}_{\\text{old}}} \\times \\frac{\\text{CPI}_{\\text{new}}}{\\text{CPI}_{\\text{old}}}$.',
    'رموز `Final 2013 Q3`: $E_s = I \\times CPI \\times CT$، و $E_c = I \\times CPI$، و $P_s = \\frac{1}{CPI} \\times CR$ (`IPS`).',
  ],
  quiz: [
    {
      id: 'c1-03-q1',
      topic: 'ch1-performance',
      difficulty: 'exam',
      type: 'numeric',
      prompt:
        'A program takes `25 s` on a given processor. After recompiling, its `Instruction Count (IC)` drops by `20%` on the same processor, but the new `Execution Time` becomes `24 s` instead of `20 s`. By what **percentage (`%`)** did the `CPI` increase?',
      answer: 20,
      tolerance: 0.2,
      unit: '%',
      expectFormat: 'percent',
      diagnoseWrong: [
        {
          value: 16,
          tolerance: 0.5,
          message: 'قسمت الفرق `4 s` على الزمن القديم `25 s` (`4/25 = 16%`)؛ الصحيح القسمة على الزمن المتوقع `20 s` (`24/20 = 1.20` → زيادة `20%`).',
        },
        {
          value: 1.2,
          tolerance: 0.05,
          message: '`1.2` هو المعامل (`CPI_new / CPI_old`)؛ السؤال يطلب النسبة المئوية للزيادة = `(1.2 - 1) × 100 = 20%`.',
        },
      ],
      explanation:
        'نسبة الـ `Execution Time` = `24 / 25 = 0.96`. نسبة `Instruction Count (IC)` = `1 - 0.20 = 0.80`. إذًا نسبة الـ `CPI` = `0.96 / 0.80 = 1.20`، أي زاد الـ `CPI` بنسبة `20%`.',
      steps: [
        { title: 'Apply the Ratio Form of CPU Time', detail: 'T_new/T_old = 24/25 = 0.96، و IC_new/IC_old = 0.80.', latex: '0.96 = 0.80 \\times \\frac{\\text{CPI}_{\\text{new}}}{\\text{CPI}_{\\text{old}}}' },
        { title: 'Convert Ratio to Percentage Increase', detail: '0.96 / 0.80 = 1.20 → زيادة 20%.', latex: '\\frac{\\text{CPI}_{\\text{new}}}{\\text{CPI}_{\\text{old}}} = 1.20 \\implies +20\\%' },
      ],
      pitfall: 'نفس فكرة `Midterm Nov 2026 Q4`: اقسم الزمن الفعلي على المتوقع `24 / 20 = 1.20`.',
      source: 'Midterm Nov 2026 Q4 Pattern',
    },
    {
      id: 'c1-03-q2',
      topic: 'ch1-performance',
      difficulty: 'medium',
      type: 'numeric',
      prompt:
        'A program executes `1.0 × 10⁶` instructions divided into: `10%` Class A (`CPI = 1`), `20%` Class B (`CPI = 2`), `50%` Class C (`CPI = 3`), and `20%` Class D (`CPI = 3`). What is the **Global (Weighted Average) `CPI`**?',
      answer: 2.6,
      tolerance: 0.01,
      unit: 'cycles/inst',
      expectFormat: 'decimal',
      diagnoseWrong: [
        {
          value: 2.25,
          tolerance: 0.02,
          message: 'حسبت المتوسط العادي `(1+2+3+3)/4 = 2.25` وتجاهلت نسب كل فئة؛ احسب `Weighted Average CPI` بضرب كل `CPI` في نسبته.',
        },
      ],
      explanation:
        'الـ `Weighted Average CPI` = `0.10(1) + 0.20(2) + 0.50(3) + 0.20(3) = 0.1 + 0.4 + 1.5 + 0.6 = 2.6`.',
      steps: [
        { title: 'Compute Weighted Average CPI', detail: 'نضرب كل CPI في نسبة تكراره ونجمع:', latex: '\\text{CPI} = 0.1(1) + 0.2(2) + 0.5(3) + 0.2(3) = 2.6' },
      ],
      source: 'P&H Ex 1.6(a)',
    },
    {
      id: 'c1-03-q3',
      topic: 'ch1-performance',
      difficulty: 'exam',
      type: 'mcq',
      prompt:
        'In `Final 2013 Q3`, given `Clock Rate` `CR` (`cycles/sec`) and `CPI` (`cycles/instruction`), which formula gives the instruction execution rate `Ps` in `instructions/sec` (`IPS`)?',
      options: [
        'Ps = (1 / CPI) × CR',
        'Ps = CPI × CR',
        'Ps = I × CPI × CT',
        'Ps = CPI / CR',
      ],
      answer: 'Ps = (1 / CPI) × CR',
      explanation:
        'تحقق بالوحدات: `(instructions/cycle) × (cycles/second) = instructions/second` (`IPS`). وبما أن `instructions/cycle` يساوي مقلوب الـ `CPI` (`1/CPI`)، تكون المعادلة `Ps = CR / CPI`.',
      pitfall: 'ضرب `CPI × CR` يعطي وحدة غير صحيحة (`cycles² / (inst·sec)`). راجع الوحدات دائمًا.',
      source: 'Final 2013 Q3',
    },
    {
      id: 'c1-03-q4',
      topic: 'ch1-performance',
      difficulty: 'easy',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'False',
      prompt:
        'Adding more processors to a server system running independent jobs always reduces the `Response Time` of an individual task in addition to increasing `Throughput`.',
      explanation:
        'خطأ. إضافة معالجات لتشغيل مهام مستقلة ترفع الـ `Throughput` (عدد المهام في الثانية)، لكنها لا تقلل زمن تنفيذ المهمة الفردية (`Response Time`) في الأحوال العادية ما لم يُعَد برمجة المهمة بالتوازي. الاستثناء الوحيد المذكور في `P&H p. 30` هو عندما يكون النظام مزدحمًا قرب التشبع والمهام تنتظر في طابور (`Queueing Delay`)، حيث يقل وقت الانتظار فقط — لذا فالعبارة بكلمة "always" غير صحيحة.',
      source: 'P&H §1.6 Example, p. 30',
    },
    {
      id: 'c1-03-q5',
      topic: 'ch1-performance',
      difficulty: 'easy',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'True',
      prompt:
        'Given two implementations of the same `ISA`, processor `P2` (`Clock Rate = 2.5 GHz`, `CPI = 1.0`) executes more instructions per second (`IPS`) than processor `P3` (`Clock Rate = 4.0 GHz`, `CPI = 2.2`).',
      explanation:
        'صحيح. معدل `P2` هو `2.5 / 1.0 = 2.5 GIPS`، بينما معدل `P3` هو `4.0 / 2.2 = 1.818 GIPS`. ارتفاع الـ `Clock Rate` وحده لا يضمن سرعة أعلى.',
      source: 'Final 2017 Q3(a)',
    },
    {
      id: 'c1-03-q6',
      topic: 'ch1-performance',
      difficulty: 'exam',
      type: 'numeric',
      prompt:
        'A processor has `Clock Rate = 2.5 GHz` (as in `P2` of `Final 2017 Q3`). We want to reduce `Execution Time` by `30%`, but this increases `CPI` by `20%` while `IC` remains unchanged. What new `Clock Rate` (in `GHz`) is required? (Round to 3 decimal places)',
      answer: 4.286,
      tolerance: 0.01,
      unit: 'GHz',
      expectFormat: 'decimal',
      diagnoseWrong: [
        {
          value: 10.0,
          tolerance: 0.1,
          message: 'مصيدة الـ `30%`: تقليل `Execution Time` بنسبة `30%` يعني الزمن الجديد `0.70 × T` وليس `0.30 × T`.',
        },
        {
          value: 1.458,
          tolerance: 0.05,
          message: 'قلبت الكسر (`0.70 / 1.20` بدل `1.20 / 0.70`)؛ لتقليل الزمن مع زيادة الـ `CPI` يجب أن يزيد الـ `Clock Rate`.',
        },
      ],
      explanation:
        'من المعادلة `0.70 = 1.20 × (f_old / f_new)` نجد أن `f_new = 2.5 × (1.20 / 0.70) = 2.5 × 1.7143 = 4.286 GHz`.',
      steps: [
        { title: 'Ratio Form of CPU Performance', detail: 'T_new = 0.70 T_old و CPI_new = 1.20 CPI_old:', latex: 'f_{\\text{new}} = f_{\\text{old}} \\times \\frac{1.20}{0.70}' },
        { title: 'Substitute Original Clock Rate of P2', detail: '2.5 × 1.714286 = 4.286 GHz.', latex: 'f_{\\text{new}} = 2.5 \\times 1.7143 = 4.286\\text{ GHz}' },
      ],
      source: 'Final 2017 Q3(c)',
    },
    {
      id: 'c1-03-q7',
      topic: 'ch1-performance',
      difficulty: 'medium',
      type: 'numeric',
      prompt:
        'On a processor with `Clock Cycle Time` `Tc = 1 ns`, Compiler A produces `1.0 × 10⁹` instructions running in `1.1 s`, and Compiler B produces `1.2 × 10⁹` instructions running in `1.5 s`. Calculate the average `CPI` for **Compiler B**.',
      answer: 1.25,
      tolerance: 0.01,
      unit: 'cycles/inst',
      expectFormat: 'decimal',
      diagnoseWrong: [
        {
          value: 1.1,
          tolerance: 0.02,
          message: '`1.1` هو الـ `CPI` الخاص بـ Compiler A، بينما السؤال يطلب **Compiler B**.',
        },
      ],
      explanation:
        'من `T = IC × CPI × Tc` إذًا `CPI = T / (IC × Tc) = 1.5 / (1.2 × 10⁹ × 10⁻⁹) = 1.5 / 1.2 = 1.25`.',
      steps: [
        { title: 'Compute Average CPI for Compiler B', detail: 'تختصر 10⁹ مع 10⁻⁹ (ns)، ويتبقى 1.5 / 1.2:', latex: '\\text{CPI}_B = \\frac{1.5}{1.2 \\times 10^9 \\times 1 \\times 10^{-9}} = \\frac{1.5}{1.2} = 1.25' },
      ],
      source: 'P&H Ex 1.7(a)',
    },
  ],
}
