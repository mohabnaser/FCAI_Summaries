import type { Lesson } from '../../../types'

export const lessonC103: Lesson = {
  id: 'c1-03-performance',
  chapter: 1,
  order: 3,
  title: 'CPU Performance Equation, Weighted CPI & Exam Paradoxes',
  titleEn: 'CPU Performance Equation, Weighted CPI & Exam Paradoxes',
  summary:
    'أهم درس حسابي في `Chapter 1`! الفرق بين `Response Time` و `Throughput`، القانون الحديدي للأداء (`CPU Performance Equation` / `Iron Law`)، المتوسط الموزون للـ `CPI` (`Weighted Average CPI`)، والحل الكامل لسؤال `Midterm Nov 2026 Q4` و `Final 2017 Q3` و `Final 2013 Q3`.',
  minutes: 35,
  difficulty: 'exam',
  topic: 'ch1-performance',
  sections: [
    { section: '§1.6 Performance', pages: '28–40', note: 'Response time vs throughput, Iron Law, weighted CPI' },
    { section: '§1.13 Exercises', pages: '55–56', note: 'Ex 1.5 (= 2017 Q3), Ex 1.6, Ex 1.7' },
  ],
  examBadges: ['Midterm Nov 2026 Q4', 'Final 2017 Q3', 'Final 2013 Q3'],
  anchors: [
    { id: 'c103-map', label: 'Lesson Map' },
    { id: 'c103-metrics', label: 'Response Time vs Throughput' },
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
            sublabel: 'Response Time (Execution Time) vs Throughput',
            tone: 'emerald',
          },
          {
            id: 'c103-m2',
            label: 'CPU Performance Equation (Iron Law)',
            sublabel: 'T = IC × CPI × Tc = (IC × CPI) / f',
            tone: 'amber',
          },
          {
            id: 'c103-m3',
            label: 'Final 2013 Q3 Notation',
            sublabel: 'Es · Ec · Ps = (1/CPI) × CR',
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
      kind: 'compare',
      id: 'c103-metrics',
      title: 'Response Time vs Throughput (§1.6)',
      left: {
        title: 'Response Time (Execution Time / Latency)',
        badge: 'User Priority',
        tone: 'blue',
        items: [
          'الوقت الكلي من لحظة بداية المهمة لحد ما تخلص (`Execution Time` — مثال: طيارة الكونكورد بتوصل أسرع لراكب واحد).',
          'الهدف في الحواسيب الشخصية (`PC`) والموبايلات (`PMD`): أقل `Response Time` = أسرع جهاز.',
          'استبدال المعالج بمعالج أسرع بيحسّن الـ `Response Time` والـ `Throughput` معًا!',
        ],
      },
      right: {
        title: 'Throughput (Bandwidth)',
        badge: 'Data Center Priority',
        tone: 'emerald',
        items: [
          'إجمالي عدد المهام المنجزة في وحدة الزمن (مثال: طيارة Boeing 747 بتنقل ركاب أكتر في الساعة).',
          'الهدف في السيرفرات (`Servers` / `WSC`): أكبر عدد طلبات في الثانية (`Throughput`).',
          'إضافة معالجات جديدة بتشغّل مهام مستقلة بيزوّد الـ `Throughput` بس، ومبيقللش الـ `Response Time` للمهمة الواحدة!',
        ],
      },
    },
    {
      kind: 'formula',
      title: 'Relative Performance & Speedup Ratio',
      latex: '\\text{Performance}_X = \\frac{1}{\\text{Execution Time}_X}, \\qquad n = \\frac{\\text{Performance}_X}{\\text{Performance}_Y} = \\frac{\\text{Execution Time}_Y}{\\text{Execution Time}_X}',
      meaning:
        'لما نقول الجهاز `X` أسرع من الجهاز `Y` بمقدار `n` مرة ("X is n times faster than Y")، فاحنا بنقسم **زمن البطيء (`Execution Time` of `Y`) على زمن السريع (`X`)** — النسبة مقلوبة عشان الـ `Execution Time` الأقل يعني `Performance` أعلى!',
      variables: [
        { sym: 'T_X, T_Y', desc: 'Execution Time لنفس البرنامج على X وعلى Y بالثواني' },
        { sym: 'n', desc: 'معامل التسريع (Speedup factor)، ويكون أكبر من 1 لو X أسرع من Y' },
      ],
      trap: 'لو برنامج خد `10 s` على `A` و `15 s` على `B`، يبقى `A` أسرع من `B` بمقدار `15 / 10 = 1.5×` (يعني أسرع بـ `50%`) — متقسمش الصغير على الكبير!',
    },
    {
      kind: 'formula',
      id: 'c103-iron-law',
      title: 'The Classic CPU Performance Equation (Iron Law)',
      latex: 'T_{\\text{CPU}} = \\text{IC} \\times \\text{CPI} \\times T_c = \\frac{\\text{IC} \\times \\text{CPI}}{f}',
      meaning:
        'المعنى بالبلدي: `CPU Time` لأي برنامج في الدنيا بيتحدد بـ 3 أرقام مضروبين في بعض: (1) كام تعليمة هينفذها البرنامج (`Instruction Count (IC)`)، (2) كل تعليمة بتاخد كام دقة ساعة في المتوسط (`CPI`)، (3) الدقة الواحدة مدتها كام ثانية (`Clock Cycle Time`, $T_c = 1/f$). راقب الوحدات وهتلاقيها بتختصر لوحدها وتسيب `Seconds/Program`!',
      variables: [
        { sym: '\\text{IC}', desc: 'Instruction Count (عدد التعليمات المنفذة فعليًا — Dynamic، مش سطور الكود!)' },
        { sym: '\\text{CPI}', desc: 'Cycles Per Instruction (متوسط عدد السايكلز لكل تعليمة)' },
        { sym: 'T_c = 1/f', desc: 'Clock Cycle Time (زمن الدورة الواحدة بالثانية، مثلاً 4 GHz → Tc = 0.25 ns)' },
        { sym: 'f', desc: 'Clock Rate / Frequency (التردد بالـ Hz = cycles/sec، حيث 1 GHz = 10⁹ Hz)' },
      ],
      trap: 'مينفعش تحكم على سرعة معالج من عامل واحد بس (زي الـ `Clock Rate (GHz)` أو الـ `Instruction Count (IC)`)! لازم تشوف حاصل ضرب العوامل التلاتة مع بعض!',
    },
    {
      kind: 'table',
      title: 'Factor Ownership & Final 2013 Q3 Notation',
      headers: ['Factor / Symbol', 'Controlled By', 'Final 2013 Q3 Formula & Units'],
      rows: [
        ['`IC` (`I`)', 'الخوارزمية (`Algorithm`) + لغة البرمجة + الـ `Compiler` + الـ `ISA`', 'Unit: `instructions / program`'],
        ['`CPI`', 'الـ `Compiler` + الـ `ISA` + تصميم المعالج (`Organization / Hardware`)', 'Unit: `cycles / instruction`'],
        ['`Tc` (`CT`) / `f` (`CR`)', 'تصميم المعالج (`Hardware`) وتكنولوجيا التصنيع (`CMOS`)', '`CT = 1 / CR` (`sec/cycle` vs `cycle/sec`)'],
        ['`Es` (`Execution Time`)', 'حاصل ضرب العوامل الثلاثة معًا (`CPU Time`)', '$E_s = I \\times CPI \\times CT$ (`secs/program`)'],
        ['`Ec` (`Clock Cycles`)', 'عدد التعليمات (`IC`) × `CPI` لكل تعليمة', '$E_c = I \\times CPI$ (`cycles/program`)'],
        ['`Ps` (`IPS` Rate)', 'تعليمات في الثانية = مقلوب `CPI` × `Clock Rate`', '$P_s = \\frac{1}{CPI} \\times CR$ (`instructions/sec`)'],
      ],
      ltrColumns: [0, 2],
      note: 'سؤال `Final 2013 Q3` (15 درجة!) كان مجرد إكمال المعادلات الثلاثة الأخيرة دول مع التحقق بالوحدات (`Dimensional Analysis`)!',
    },
    {
      kind: 'formula',
      id: 'c103-weighted-cpi',
      title: 'Weighted Average CPI',
      latex: '\\text{Clock Cycles} = \\sum_{i=1}^{n} (\\text{CPI}_i \\times \\text{IC}_i), \\qquad \\text{CPI}_{\\text{avg}} = \\sum_{i=1}^{n} \\left(\\text{CPI}_i \\times \\frac{\\text{IC}_i}{\\text{IC}}\\right)',
      meaning:
        'في الحقيقة مش كل التعليمات ليها نفس الـ `CPI` (مثلاً الجمع بياخد `1 cycle`، والـ `lw` بياخد 4 أو 12 cycles). عشان تجيب الـ `Weighted Average CPI` الصح، اضرب كل `CPI` في **نسبة تكراره في البرنامج** (`IC_i / IC`) واجمع!',
      variables: [
        { sym: '\\text{CPI}_i', desc: 'عدد الـ Clock Cycles لفئة التعليمات رقم i' },
        { sym: '\\text{IC}_i / \\text{IC}', desc: 'نسبة الفئة i من إجمالي Instruction Count (مجموع النسب لازم = 1 أو 100%)' },
      ],
      trap: 'أوعى تاخد المتوسط الحسابي البسيط `(1 + 2 + 3 + 3) / 4`! لازم توزّنه بنسبة كل نوع تعليمات (مثال `Ex 1.6`: بنسب `10%, 20%, 50%, 20%` المتوسط الموزون هو `0.1(1)+0.2(2)+0.5(3)+0.2(3) = 2.6` مش `2.25`!).',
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
          detail: 'لأن البرنامج شغال على **نفس الكمبيوتر**، يبقى `Clock Cycle Time (Tc)` ثابت وبيختصر في القسمة! تقليل `Instruction Count (IC)` بنسبة `40%` معناه `IC_new = (1 - 0.40) × IC_old = 0.60 × IC_old`:',
          latex: '\\frac{T_{\\text{new}}}{T_{\\text{old}}} = \\frac{\\text{IC}_{\\text{new}}}{\\text{IC}_{\\text{old}}} \\times \\frac{\\text{CPI}_{\\text{new}}}{\\text{CPI}_{\\text{old}}} \\times \\cancel{\\frac{T_c}{T_c}}',
        },
        {
          title: 'Compute the Actual Execution Time Ratio',
          detail: 'الـ `Execution Time` نزل من `20 s` إلى `16.8 s`:',
          latex: '\\frac{T_{\\text{new}}}{T_{\\text{old}}} = \\frac{16.8}{20} = 0.84',
        },
        {
          title: 'Solve for the CPI Ratio',
          detail: 'نقسم `0.84` على `0.60` عشان نعزل نسبة الـ `CPI`:',
          latex: '0.84 = 0.60 \\times \\frac{\\text{CPI}_{\\text{new}}}{\\text{CPI}_{\\text{old}}} \\implies \\frac{\\text{CPI}_{\\text{new}}}{\\text{CPI}_{\\text{old}}} = \\frac{0.84}{0.60} = 1.40',
        },
        {
          title: 'Convert the Ratio to Percentage Change',
          detail: 'نسبة `1.40` تعني زيادة قدرها `(1.40 - 1) × 100%`:',
          latex: '\\Delta\\text{CPI} = (1.40 - 1) \\times 100\\% = +40\\%',
        },
        {
          title: 'Architectural Explanation (Why CPI Increased)',
          detail: 'الـ `Compiler` الجديد شال تعليمات بسيطة وسريعة (`CPI` صغير زي `1 cycle`) واستبدلها بعدد أقل من تعليمات معقدة أو عمليات ذاكرة تقيلة (`lw`/`sw` أو ضرب/قسمة بـ `CPI` كبير)، أو سبّب `Cache misses` / `Pipeline stalls` أكتر — فكل تعليمة بقت أتقل `40%` في المتوسط!',
        },
      ],
      final: 'الـ `CPI` زاد بنسبة **`40%`** (`CPI_new = 1.40 × CPI_old`)، وده ضيّع جزء كبير من مكسب تقليل `IC` (فالوفر في `Execution Time` بقى `16%` بس بدل `40%`).',
      verify: 'التحقق السريع: $T_{\\text{new}} = 20 \\times 0.60 \\times 1.40 = 20 \\times 0.84 = 16.8\\text{ s}$ ✓ بالملّي!',
      shortcut: 'أول ما تلاقي "same computer" في المسألة، طيّر `Tc` واكتب فورًا: `T_ratio = IC_ratio × CPI_ratio` → `CPI_ratio = 0.84 / 0.60 = 1.40` (زيادة `40%`) — أو بقسمة الوقت الفعلي على المتوقع: `16.8 / 12 = 1.40`!',
      trap: 'أشهر غلطة في الميدترم ده: الطالب بيطرح `(16.8 - 12) / 20 = 24%` ويكتب `CPI` زاد 24%! غلط — لازم تقسم على الوقت المتوقع `12 s` مش على `20 s`: `(16.8 - 12) / 12 = 4.8 / 12 = 40%`!',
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
          detail: 'معدل `IPS` (Instructions Per Second) يساوي `Clock Rate` مقسومًا على الـ `CPI` (والمقارنة عادلة هنا لأن التلاتة بيشغّلوا نفس الـ `ISA`):',
          latex: '\\text{IPS}_{P1} = \\frac{3.0 \\times 10^9}{1.5} = 2.0\\times 10^9, \\quad \\text{IPS}_{P2} = \\frac{2.5 \\times 10^9}{1.0} = 2.5\\times 10^9, \\quad \\text{IPS}_{P3} = \\frac{4.0 \\times 10^9}{2.2} = 1.818\\times 10^9',
        },
        {
          title: 'Ranking in (a): The High Clock Rate Trap',
          detail: 'الأسرع هو **P2** (`2.5 × 10⁹ IPS`) والأبطأ هو **P3** (`1.818 × 10⁹ IPS`) رغم إن P3 عنده أعلى `Clock Rate` (`4 GHz`)! لأن الـ `CPI` العالي (`2.2`) أكل كل ميزة التردد.',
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
          detail: 'تقليل `Execution Time` بنسبة `30%` يعني $T_{\\text{new}} = 0.70\\,T_{\\text{old}}$، وزيادة الـ `CPI` بنسبة `20%` يعني $\\text{CPI}_{\\text{new}} = 1.20\\,\\text{CPI}_{\\text{old}}$ (بنفس `IC`):',
          latex: '\\frac{T_{\\text{new}}}{T_{\\text{old}}} = \\frac{\\text{CPI}_{\\text{new}}}{\\text{CPI}_{\\text{old}}} \\cdot \\frac{f_{\\text{old}}}{f_{\\text{new}}} \\implies 0.70 = 1.20 \\cdot \\frac{f_{\\text{old}}}{f_{\\text{new}}} \\implies f_{\\text{new}} = \\frac{1.20}{0.70}\\,f_{\\text{old}} = 1.7143\\,f_{\\text{old}}',
        },
        {
          title: 'Substitute Each Processor’s Original Clock Rate',
          detail: 'نضرب الـ `Clock Rate` القديم لكل معالج في `1.7143`:',
          latex: 'f_{P1,\\text{new}} = 3.0 \\times 1.7143 = 5.143\\text{ GHz}, \\quad f_{P2,\\text{new}} = 2.5 \\times 1.7143 = 4.286\\text{ GHz}, \\quad f_{P3,\\text{new}} = 4.0 \\times 1.7143 = 6.857\\text{ GHz}',
        },
      ],
      final: '(a) الأسرع `P2` والأبطأ `P3`. (b) P1: `30G / 20G`، P2: `25G / 25G`، P3: `40G / 18.18G`. (c) `P1 = 5.143 GHz`، `P2 = 4.286 GHz`، `P3 = 6.857 GHz`.',
      verify: 'جرّب `P1` في (c): لو `IC` ثابت، النسبة الجديدة `1.20 / 1.7143 = 0.70` → الـ `Execution Time` نزل `30%` بالضبط ✓!',
      shortcut: 'لما الـ `Execution Time` يقل بنسبة `p` والـ `CPI` يزيد بنسبة `q`، الـ `Clock Rate` الجديد فورًا = `f_old × (1 + q) / (1 - p)`. هنا `1.20 / 0.70 = 12/7 ≈ 1.7143`.',
      trap: 'مصيدتان في (c): (1) "تقليل الوقت 30%" معناه `0.70 T` مش `0.30 T`! (2) "زيادة `CPI` بنسبة 20%" معناها تضرب في `1.20` مش تجمع `+0.20`!',
    },
    {
      kind: 'check',
      question:
        'A program runs in `15 s` on a processor. A new `Compiler` requires only `0.6` as many instructions (`IC`), but increases the `CPI` by a factor of `1.1×`. What is the new `Execution Time` in seconds? (P&H §1.6 Check Yourself)',
      answer: '$T_{\\text{new}} = 15 \\times 0.6 \\times 1.1 = 9.9\\text{ seconds}$ (أسرع بحوالي `1.52×`).',
      hint: 'اضرب الـ `Execution Time` القديم × نسبة الـ `IC` × نسبة الـ `CPI`!',
    },
  ],
  keyTakeaways: [
    'المعادلة الحديدية (`CPU Performance Equation`): $T_{\\text{CPU}} = \\text{IC} \\times \\text{CPI} \\times T_c = \\frac{\\text{IC} \\times \\text{CPI}}{f}$، ومينفعش تقيس الأداء بـ `Clock Rate (GHz)` لوحده ولا `Instruction Count (IC)` لوحده!',
    'الأداء النسبي (`Relative Performance`) مقلوب الوقت: "X أسرع من Y بمقدار n مرة" معناه $n = T_Y / T_X$ (الكبير على الصغير).',
    'في مفارقة `IC↓ / CPI↑` (`Midterm Nov 2026 Q4`): طيّر `Tc` واستخدم معادلة النسبة $\\frac{T_{\\text{new}}}{T_{\\text{old}}} = \\frac{\\text{IC}_{\\text{new}}}{\\text{IC}_{\\text{old}}} \\times \\frac{\\text{CPI}_{\\text{new}}}{\\text{CPI}_{\\text{old}}}$.',
    'تقليل نسبة `p%` معناه اضرب في `(1 - p/100)`، وزيادة نسبة `q%` معناها اضرب في `(1 + q/100)` — أوعى تكتب `0.30` بدل `0.70`!',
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
          message: 'انت قسمت الفرق `4 s` على الزمن القديم `25 s` (`4/25 = 16%`)! الصح تقسم على الزمن المتوقع `20 s` (`24/20 = 1.20` → زيادة `20%`)!',
        },
        {
          value: 1.2,
          tolerance: 0.05,
          message: '`1.2` ده المعامل (`CPI_new / CPI_old`)؛ السؤال طالب النسبة المئوية للزيادة = `(1.2 - 1) × 100 = 20%`!',
        },
      ],
      explanation:
        'نسبة الـ `Execution Time` = `24 / 25 = 0.96`. نسبة `Instruction Count (IC)` = `1 - 0.20 = 0.80`. إذًا نسبة الـ `CPI` = `0.96 / 0.80 = 1.20`، أي زاد الـ `CPI` بنسبة `20%`.',
      steps: [
        { title: 'Apply the Ratio Form of CPU Time', detail: 'T_new/T_old = 24/25 = 0.96، و IC_new/IC_old = 0.80.', latex: '0.96 = 0.80 \\times \\frac{\\text{CPI}_{\\text{new}}}{\\text{CPI}_{\\text{old}}}' },
        { title: 'Convert Ratio to Percentage Increase', detail: '0.96 / 0.80 = 1.20 → زيادة 20%.', latex: '\\frac{\\text{CPI}_{\\text{new}}}{\\text{CPI}_{\\text{old}}} = 1.20 \\implies +20\\%' },
      ],
      pitfall: 'نفس فكرة `Midterm Nov 2026 Q4` بالضبط — اقسم الزمن الفعلي على المتوقع `24 / 20 = 1.20`!',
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
          message: 'انت حسبت المتوسط العادي `(1+2+3+3)/4 = 2.25` وتجاهلت نسب كل فئة! لازم تحسب `Weighted Average CPI` وتضرب كل `CPI` في نسبته.',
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
        'تحقق بالوحدات: `(instructions/cycle) × (cycles/second) = instructions/second` (`IPS`). و `instructions/cycle` هو بالضبط مقلوب الـ `CPI` (`1/CPI`)، إذًا `Ps = CR / CPI`.',
      pitfall: 'أوعى تضرب `CPI × CR`؛ ده هيديك وحدة مالهاش معنى (`cycles² / (inst·sec)`). راجع الوحدات دايمًا!',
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
        'غلط! إضافة معالجات لتشغيل مهام مستقلة بتزوّد الـ `Throughput` (عدد المهام في الثانية) فقط، لكنها مش بتقلل زمن المهمة الواحدة (`Response Time`) إلا لو المهمة نفسها اتبرمجت بالتوازي. أما استبدال المعالج بمعالج أسرع فبيحسّن الاتنين!',
      source: 'P&H §1.6 Check Yourself p. 29',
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
        'صح! معدل `P2` هو `2.5 / 1.0 = 2.5 GIPS`، بينما معدل `P3` هو `4.0 / 2.2 = 1.818 GIPS`. الـ `Clock Rate` الأعلى لوحده مبيضمنش سرعة أعلى!',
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
          message: 'مصيدة الـ `30%`! تقليل `Execution Time` بنسبة `30%` يعني الزمن الجديد `0.70 × T` مش `0.30 × T`!',
        },
        {
          value: 1.458,
          tolerance: 0.05,
          message: 'انت قلبت الكسر (`0.70 / 1.20` بدل `1.20 / 0.70`)! عشان تقلل الوقت والـ `CPI` زاد، الـ `Clock Rate` لازم يزيد مش يقل!',
        },
      ],
      explanation:
        'من المعادلة `0.70 = 1.20 × (f_old / f_new)` إذًا `f_new = 2.5 × (1.20 / 0.70) = 2.5 × 1.7143 = 4.286 GHz`.',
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
          message: '`1.1` ده الـ `CPI` بتاع Compiler A! السؤال طالب **Compiler B**.',
        },
      ],
      explanation:
        'من `T = IC × CPI × Tc` إذًا `CPI = T / (IC × Tc) = 1.5 / (1.2 × 10⁹ × 10⁻⁹) = 1.5 / 1.2 = 1.25`.',
      steps: [
        { title: 'Compute Average CPI for Compiler B', detail: '10⁹ بتروح مع 10⁻⁹ (ns)! يتبقى 1.5 / 1.2:', latex: '\\text{CPI}_B = \\frac{1.5}{1.2 \\times 10^9 \\times 1 \\times 10^{-9}} = \\frac{1.5}{1.2} = 1.25' },
      ],
      source: 'P&H Ex 1.7(a)',
    },
  ],
}
