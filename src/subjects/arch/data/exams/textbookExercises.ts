import type { TextbookExercise } from '../../types'

export const TEXTBOOK_EXERCISES: TextbookExercise[] = [
  /* ==================== CHAPTER 1 (10 HIGH-YIELD EXERCISES) ==================== */
  {
    id: 'ex-1-4',
    ref: 'Ex 1.4',
    chapter: 1,
    section: '§1.4',
    topic: 'ch1-foundations',
    difficulty: 'easy',
    title: 'Frame Buffer Size & Network Transfer Time',
    whyImportant:
      'بيغطي فكرة مهمة مظهرتش في الامتحانات القديمة: التحويل بين Bits و Bytes وحساب حجم الـ Frame Buffer وزمن الإرسال على شبكة 100 Mbit/s.',
    prompt:
      'Assume a color display using 8 bits for each of the primary colors (red, green, blue) per pixel and a frame size of 1280 × 1024.\n(a) What is the minimum size in bytes of the frame buffer to store a frame?\n(b) How long would it take, at a minimum, for the frame to be sent over a 100 Mbit/s network?\n\n(Enter the answer for part (b) in seconds rounded to 3 decimal places.)',
    questionType: 'numeric',
    answer: 0.315,
    tolerance: 0.005,
    unit: 's',
    expectFormat: 'decimal',
    diagnoseWrong: [
      {
        value: 0.0393,
        tolerance: 0.002,
        message: 'فخ الـ Bits vs Bytes الشهير! قسمت Bytes على Mbit/s من غير ما تضرب الـ Bytes في 8 لتحويلها لـ Bits! اضرب في 8 يطلع `0.315 s`.',
      },
      {
        value: 3932160,
        tolerance: 100,
        message: '`3,932,160 bytes` ده حجم الـ Frame Buffer (إجابة الجزء a)! المطلوب هنا الـ Transfer Time بالثواني (b) = `0.315 s`.',
      },
    ],
    modelAnswer:
      '(a) Each pixel needs 3 × 8 = 24 bits = 3 bytes.\n    Frame buffer size = 1280 × 1024 × 3 bytes = 3,932,160 bytes (3.75 MiB).\n(b) Total bits = 3,932,160 × 8 = 31,457,280 bits.\n    Transfer time = 31,457,280 bits / (100 × 10⁶ bits/s) = 0.31457 s ≈ 0.315 s.',
    steps: [
      {
        title: '1. Part (a): Frame Buffer Size in Bytes',
        detail: 'كل Pixel محتاج 3 ألوان (R, G, B) × 8 bits = `24 bits = 3 bytes`:',
        latex: '\\text{Size} = 1280 \\times 1024 \\times 3\\text{ bytes} = 3{,}932{,}160\\text{ bytes} = 3.75\\text{ MiB}',
      },
      {
        title: '2. Part (b): Convert Bytes to Bits, Then Divide by Network Bandwidth',
        detail: 'الـ Network Bandwidth هنا بالـ `Mbit/s` (مش `MB/s`!)، فلازم نحول الـ Bytes لـ Bits الأول بالضرب في 8:',
        latex: 't = \\frac{3{,}932{,}160 \\times 8\\text{ bits}}{100 \\times 10^6\\text{ bits/s}} = \\frac{31{,}457{,}280}{10^8} = 0.3146\\text{ s} \\approx 0.315\\text{ s}',
      },
    ],
    trap: 'الـ Network Speeds دايماً بتتقاس بـ `bits/s` (`100 Mbit/s = 100 × 10⁶ bits/s`) بينما الـ Memory Sizes بالـ `Bytes` — نسيان الضرب في 8 بيصغّر الناتج 8 مرات!',
  },
  {
    id: 'ex-1-6',
    ref: 'Ex 1.6',
    chapter: 1,
    section: '§1.6',
    topic: 'ch1-performance',
    difficulty: 'medium',
    title: 'Weighted Average CPI & Processor Comparison (P1 vs P2)',
    whyImportant:
      'تمرين أساسي في الكتاب على الـ Weighted Average CPI — بيدرّبك تتجنب فخ الـ Arithmetic Mean البسيط وتقارن المعالجات بالـ Execution Time الكلي.',
    prompt:
      'Consider two implementations of the same ISA with 4 instruction classes (A, B, C, D):\n• P1: 2.5 GHz, CPIs = (1, 2, 3, 3)\n• P2: 3.0 GHz, CPIs = (2, 2, 2, 2)\nGiven a program with IC = 1.0 × 10⁶ instructions (10% A, 20% B, 50% C, 20% D):\n(a) Find the global CPI for each implementation.\n(b) Find the clock cycles and decide which implementation is faster.\n\n(Enter the Global CPI for processor P1.)',
    questionType: 'numeric',
    answer: 2.6,
    tolerance: 0.05,
    unit: 'cycles/instr (P1)',
    expectFormat: 'decimal',
    diagnoseWrong: [
      {
        value: 2.25,
        tolerance: 0.05,
        message: 'فخ الـ Arithmetic Mean! حسبت `(1+2+3+3)/4 = 2.25` وتجاهلت نسب الـ Instruction Mix (`10%, 20%, 50%, 20%`)! الـ Weighted Average CPI = `2.6`.',
      },
      {
        value: 2,
        tolerance: 0.05,
        message: '`2.0` ده الـ Global CPI بتاع المعالج P2! المطلوب هنا المعالج P1 وهو `2.6`.',
      },
    ],
    modelAnswer:
      '(a) Global CPI:\n  • P1: 0.10(1) + 0.20(2) + 0.50(3) + 0.20(3) = 0.1 + 0.4 + 1.5 + 0.6 = 2.6\n  • P2: 0.10(2) + 0.20(2) + 0.50(2) + 0.20(2) = 2.0\n(b) Clock cycles & Execution time:\n  • P1: Cycles = 2.6 × 10⁶,  T_P1 = 2.6×10⁶ / 2.5×10⁹ = 1.04 ms\n  • P2: Cycles = 2.0 × 10⁶,  T_P2 = 2.0×10⁶ / 3.0×10⁹ = 0.667 ms\n  P2 is faster by 1.04 / 0.667 = 1.56×.',
    steps: [
      {
        title: '1. Compute Weighted Average CPI for P1 and P2',
        detail: 'بنضرب CPI بتاع كل Instruction Class في نسبتها من الـ Dynamic Instruction Mix:',
        latex: 'CPI_{P1} = 0.1(1) + 0.2(2) + 0.5(3) + 0.2(3) = 2.6, \\qquad CPI_{P2} = 2.0',
      },
      {
        title: '2. Compute Clock Cycles, Execution Time, and Speedup',
        detail: 'المعالج P2 عنده CPI أقل (`2.0` مقابل `2.6`) و Clock Rate أعلى (`3.0` مقابل `2.5 GHz`) فهو أسرع بـ `1.56×`:',
        latex: 'T_{P1} = \\frac{2.6 \\times 10^6}{2.5 \\times 10^9} = 1.04\\text{ ms}, \\qquad T_{P2} = \\frac{2.0 \\times 10^6}{3.0 \\times 10^9} = 0.667\\text{ ms}',
      },
    ],
    trap: 'أوعى تحسب Arithmetic Mean للـ CPI! الـ Instruction Class اللي بتتكرر 50% ليها Weight قد الـ Class اللي بتتكرر 10% خمس مرات!',
  },
  {
    id: 'ex-1-7',
    ref: 'Ex 1.7',
    chapter: 1,
    section: '§1.6',
    topic: 'ch1-performance',
    difficulty: 'medium',
    title: 'Compiler Impact on IC, CPI, and Overall Speedup',
    whyImportant:
      'بيعوّدك تقارن بين Compilers مختلفة بتطلّع Instruction Count (`IC`) مختلف و Average CPI مختلف — نفس فكرة Q4 في Midterm 2026.',
    prompt:
      'On a processor with clock cycle time Tc = 1 ns:\n• Compiler A produces IC = 1.0 × 10⁹ instructions and runs in 1.1 s.\n• Compiler B produces IC = 1.2 × 10⁹ instructions and runs in 1.5 s.\n• A new Compiler C uses only 6.0 × 10⁸ instructions with an average CPI of 1.1.\n\nFind: (a) CPI for Compilers A & B; (b) Speedup of Compiler C over Compiler A on the original processor.\n\n(Enter the Speedup factor of Compiler C over Compiler A.)',
    questionType: 'numeric',
    answer: 1.67,
    tolerance: 0.02,
    unit: '×',
    expectFormat: 'decimal',
    diagnoseWrong: [
      {
        value: 0.66,
        tolerance: 0.02,
        message: '`0.66 s` ده الـ Execution Time بتاع Compiler C! احسب الـ Speedup `S = T_A / T_C = 1.1 / 0.66 = 1.67×`.',
      },
      {
        value: 2.27,
        tolerance: 0.03,
        message: '`2.27×` ده الـ Speedup مقارنةً بـ Compiler B (`1.5 / 0.66`)! المطلوب هنا مقارنةً بـ Compiler A وهو `1.1 / 0.66 = 1.67×`.',
      },
    ],
    modelAnswer:
      '(a) Since Tc = 1 ns (f = 1 GHz): Cycles = T / Tc.\n  • Compiler A: CPI_A = 1.1×10⁹ / 1.0×10⁹ = 1.10\n  • Compiler B: CPI_B = 1.5×10⁹ / 1.2×10⁹ = 1.25\n(b) Compiler C execution time: T_C = 6.0×10⁸ × 1.1 × 10⁻⁹ s = 0.66 s.\n  • Speedup vs Compiler A = 1.1 / 0.66 = 1.667× (≈ 1.67×)\n  • Speedup vs Compiler B = 1.5 / 0.66 = 2.273×',
    steps: [
      {
        title: '1. Compute Average CPI for Compiler A and Compiler B',
        detail: 'الـ Clock Cycle Time `Tc = 1 ns` يعني `1 GHz` (مليار Clock Cycle في الثانية):',
        latex: 'CPI_A = \\frac{1.1 \\times 10^9}{1.0 \\times 10^9} = 1.10, \\qquad CPI_B = \\frac{1.5 \\times 10^9}{1.2 \\times 10^9} = 1.25',
      },
      {
        title: '2. Compute Execution Time of Compiler C and Speedup Over Compiler A',
        detail: 'بنحسب `T_C` وبعدين نقسم `T_A` على `T_C`:',
        latex: 'T_C = 6.0 \\times 10^8 \\times 1.1 \\times 10^{-9} = 0.66\\text{ s} \\implies S_{C/A} = \\frac{1.1}{0.66} = 1.67\\times',
      },
    ],
    trap: 'خد بالك من الأسس العشرية: `6.0 × 10⁸ × 10⁻⁹ s = 0.6 s`، مضروبة في `CPI = 1.1` تطلع `0.66 s`.',
  },
  {
    id: 'ex-1-8',
    ref: 'Ex 1.8',
    chapter: 1,
    section: '§1.7',
    topic: 'ch1-power-multicore',
    difficulty: 'medium',
    title: 'CMOS Dynamic Power & Quadratic Voltage Scaling (V²)',
    whyImportant:
      'موضوع الـ Power Wall في §1.7 مرشح قوي جداً في الامتحانات — لأن الـ Dynamic Power بتتناسب تربيعياً مع الـ Supply Voltage (`V²`) مش خطياً!',
    prompt:
      'Dynamic power in CMOS processors satisfies P_dyn = ½ C V² f (see Pentium 4 Prescott at 1.25 V vs Core i5 Ivy Bridge at 0.9 V in P&H Ex 1.8).\nIf a processor’s supply voltage V is reduced by 20% while capacitive load C and clock frequency f remain constant, by what PERCENTAGE does dynamic power decrease?',
    questionType: 'numeric',
    answer: 36,
    tolerance: 0.5,
    unit: '%',
    expectFormat: 'percent',
    diagnoseWrong: [
      {
        value: 20,
        tolerance: 0.5,
        message: 'نسيت التربيع! الـ Dynamic Power بتتناسب مع `V²` مش `V`: `(0.8)² = 0.64`، يعني الانخفاض = `100% − 64% = 36%`!',
      },
      {
        value: 64,
        tolerance: 0.5,
        message: '`64%` دي نسبة الـ Dynamic Power المتبقية الجديدة (`0.8²`)! السؤال طالب نسبة الانخفاض (% decrease) = `100% − 64% = 36%`!',
      },
    ],
    modelAnswer:
      'V_new = 0.80 V_old. With C and f constant:\n  P_new / P_old = (V_new / V_old)² = (0.80)² = 0.64\n  Percentage decrease = (1 − 0.64) × 100% = 36%.\n\nContext from P&H Ex 1.8: Lowering V from 1.25 V (Prescott: 90 W dyn, 10 W static → 10% static) to 0.9 V (Ivy Bridge: 40 W dyn, 30 W static → 42.9% static) slashed dynamic power, but pushed static leakage power to >40% of total power — creating the Power Wall!',
    steps: [
      {
        title: '1. Compute the Dynamic Power Ratio (Quadratic in V)',
        detail: 'عشان Capacitive Load (`C`) و Clock Frequency (`f`) ثابتين، الـ Dynamic Power بتتناسب مع `V²`:',
        latex: '\\frac{P_{\\text{new}}}{P_{\\text{old}}} = \\left(\\frac{V_{\\text{new}}}{V_{\\text{old}}}\\right)^2 = (0.80)^2 = 0.64',
      },
      {
        title: '2. Compute Percentage Decrease & Link to Static Leakage Power',
        detail: 'الانخفاض = `1 − 0.64 = 36%`. وفي Ex 1.8 بالكتاب بنشوف إزاي خفض Voltage من `1.25V` (Prescott: 10% Static) لـ `0.9V` (Ivy Bridge: 42.9% Static) خلّى Static Leakage Power تمنعنا ننزل الـ Voltage أكتر (الـ Power Wall)!',
        latex: '\\text{Decrease} = (1 - 0.64) \\times 100\\% = 36\\%',
      },
    ],
    trap: 'أوعى تنسى تطرح النسبة الجديدة من `100%` لما السؤال يقول "by what percentage does it decrease"!',
  },
  {
    id: 'ex-1-9',
    ref: 'Ex 1.9',
    chapter: 1,
    section: '§1.7',
    topic: 'ch1-power-multicore',
    difficulty: 'medium',
    title: 'Combined Capacitive, Voltage & Frequency Scaling',
    whyImportant:
      'المثال المشهور في الكتاب §1.7 ص 41–42 بيختبر ضرب العوامل التلاتة مع بعض (`C × V² × f`) وبيشرح ليه الصناعة راحت لـ Multicore.',
    prompt:
      'Suppose a new simpler processor core has 85% of the capacitive load of an older processor, reduces supply voltage by 15%, and shrinks clock frequency by 15% (P&H §1.7 Relative Power).\nWhat is the new processor’s dynamic power as a PERCENTAGE of the old processor’s dynamic power?',
    questionType: 'numeric',
    answer: 52.2,
    tolerance: 0.3,
    unit: '% of old power',
    expectFormat: 'percent',
    diagnoseWrong: [
      {
        value: 47.8,
        tolerance: 0.3,
        message: '`47.8%` دي نسبة التوفير (`100% − 52.2%`)! السؤال طالب الـ New Dynamic Power كنسبة من القديمة = `0.85⁴ = 52.2%`.',
      },
      {
        value: 61.4,
        tolerance: 0.3,
        message: 'نسيت تربيع الـ Supply Voltage! حسبت `0.85³ = 61.4%`، لكن `V` متربّعة فالناتج `0.85 × 0.85² × 0.85 = 0.85⁴ = 52.2%`!',
      },
    ],
    modelAnswer:
      'P_new / P_old = (C_new/C_old) × (V_new/V_old)² × (f_new/f_old) = 0.85 × (0.85)² × 0.85 = (0.85)⁴ = 0.5220 = 52.2% of the old power (~47.8% power reduction, nearly half the power for only a 15% frequency drop!).',
    steps: [
      {
        title: '1. Form the Full Dynamic Power Ratio',
        detail: 'ثابت `½` بيتختصر بين البسط والمقام، ونعوّض بـ `C = 0.85`, `V = 0.85`, `f = 0.85`:',
        latex: '\\frac{P_{\\text{new}}}{P_{\\text{old}}} = 0.85 \\times (0.85)^2 \\times 0.85 = (0.85)^4 = 0.5220 = 52.2\\%',
      },
      {
        title: '2. Architectural Lesson (Why Multicore Won)',
        detail:
          'خفض بسيط (15%) في Supply Voltage و Clock Frequency و Capacitive Load وفّر `~48%` من الـ Dynamic Power! ده السبب إن الصناعة وقّفت سباق الـ Clock Rate وبنت Multicore Processors بجهد وتردد أقل.',
      },
    ],
    trap: 'خلي بالك الأس الكلي هنا 4 مش 3: (أس 1 لـ `C` + أس 2 لـ `V²` + أس 1 لـ `f`)!',
  },
  {
    id: 'ex-1-10',
    ref: 'Ex 1.10',
    chapter: 1,
    section: '§1.5',
    topic: 'ch1-ideas-chips',
    difficulty: 'hard',
    title: 'Silicon Wafer Yield & Cost per Good Die',
    whyImportant:
      'المعادلات التلاتة بتاعة Wafer Yield و Die Area و Cost per Die في §1.5 ص 28 جزء أصيل من Chapter 1 ومجتش في الامتحانات القديمة لسه — فاحتمال تيجي عالي!',
    prompt:
      'Assume Wafer 1 has a 15 cm diameter, costs $12, contains 84 dies, and has 0.020 defects/cm². Wafer 2 has a 20 cm diameter, costs $15, contains 100 dies, and has 0.031 defects/cm².\nUsing P&H 5th Ed §1.5 formulas:\n(a) Find the die area and yield (in %) for both wafers.\n(b) Find the cost per good die for both wafers.\n\n(Enter the percentage Yield of Wafer 1 in %.)',
    questionType: 'numeric',
    answer: 95.92,
    tolerance: 0.3,
    unit: '%',
    expectFormat: 'percent',
    diagnoseWrong: [
      {
        value: 0.959,
        tolerance: 0.01,
        message: 'حسابك صح 100% كرقم عشري (`0.9592`)! حوّله لـ Percentage بالضرب في 100 ← `95.92%`.',
      },
      {
        value: 92.1,
        tolerance: 0.4,
        message: 'نسيت تقسم على 2 جوه قوس الـ Yield! معادلة P&H 5th Ed هي `1 / (1 + Defects × DieArea / 2)²` وبتطلع `95.92%`.',
      },
      {
        value: 90.93,
        tolerance: 0.3,
        message: '`90.93%` دي الـ Yield بتاعة Wafer 2! المطلوب هنا Wafer 1 وهي `95.92%`.',
      },
    ],
    modelAnswer:
      'Wafer 1 (d = 15 cm → r = 7.5 cm):\n  • Wafer Area = π × 7.5² = 176.71 cm²\n  • Die Area = 176.71 / 84 = 2.104 cm²\n  • Yield = 1 / (1 + 0.020 × 2.104 / 2)² = 1 / (1.02104)² = 0.9592 = 95.92%\n  • Cost per die = $12 / (84 × 0.9592) = $0.149\n\nWafer 2 (d = 20 cm → r = 10 cm):\n  • Wafer Area = π × 10² = 314.16 cm²\n  • Die Area = 314.16 / 100 = 3.142 cm²\n  • Yield = 1 / (1 + 0.031 × 3.142 / 2)² = 1 / (1.04870)² = 0.9093 = 90.93%\n  • Cost per die = $15 / (100 × 0.9093) = $0.165',
    steps: [
      {
        title: '1. Compute Wafer Area & Die Area (Use Radius r = d / 2)',
        detail: 'لـ Wafer 1 الـ Diameter = `15 cm`، يعني الـ Radius `r = 7.5 cm`:',
        latex: '\\text{Wafer Area}_1 = \\pi (7.5)^2 = 176.71\\text{ cm}^2 \\implies \\text{Die Area}_1 = \\frac{176.71}{84} = 2.104\\text{ cm}^2',
      },
      {
        title: '2. Apply the P&H 5th Ed Wafer Yield Formula',
        detail: 'بنعوّض بـ `Defect Density = 0.020` و `Die Area = 2.104`:',
        latex: '\\text{Yield}_1 = \\frac{1}{\\left(1 + \\frac{0.020 \\times 2.104}{2}\\right)^2} = \\frac{1}{(1.02104)^2} = 0.9592 = 95.92\\%',
      },
      {
        title: '3. Side-by-Side Comparison of Wafer 1 vs Wafer 2',
        detail: 'جدول مقارنة الـ Wafer Area والـ Die Area والـ Yield والـ Cost per Good Die:',
        table: {
          headers: ['Metric', 'Wafer 1 (15 cm)', 'Wafer 2 (20 cm)'],
          rows: [
            ['Wafer Area', '176.71 cm²', '314.16 cm²'],
            ['Die Area', '2.104 cm²', '3.142 cm²'],
            ['Yield', '95.92%', '90.93%'],
            ['Cost per Good Die', '$0.149', '$0.165'],
          ],
        },
      },
    ],
    trap: 'فخّين خطيرين: (1) التعويض بالـ Diameter (`15`) بدل الـ Radius (`7.5`) في `πr²` بيكبّر المساحة 4 مرات! (2) نسيان القسمة على `2` جوه قوس الـ Yield في معادلة P&H 5th Ed.',
  },
  {
    id: 'ex-1-11',
    ref: 'Ex 1.11',
    chapter: 1,
    section: '§1.9',
    topic: 'ch1-benchmarks-pitfalls',
    difficulty: 'medium',
    title: 'SPEC CPU2006 Geometric Mean Summary Score',
    whyImportant:
      'بيشرح ليه SPEC Benchmarks بتستخدم Geometric Mean ومبتستخدمش Arithmetic Mean في تلخيص نسب الـ Performance.',
    prompt:
      'A computer is evaluated on three SPEC CPU2006 benchmarks (similar to bzip2 in P&H Ex 1.11 where Reference/Measured = 9650/750 = 12.87). Suppose the three individual SPECratios (Reference Time / Execution Time) are 8, 27, and 64.\nCalculate the overall SPEC summary score using the Geometric Mean.',
    questionType: 'numeric',
    answer: 24,
    tolerance: 0.1,
    unit: 'SPECratio',
    expectFormat: 'decimal',
    diagnoseWrong: [
      {
        value: 33,
        tolerance: 0.5,
        message: 'ده الـ Arithmetic Mean `(8 + 27 + 64)/3 = 33`! في SPEC بنستخدم الـ Geometric Mean (الجذر النوني لحاصل الضرب) = `(8×27×64)^(1/3) = 24`.',
      },
    ],
    modelAnswer:
      'Geometric Mean = (∏ Ratio_i)^(1/n) = (8 × 27 × 64)^(1/3) = (2³ × 3³ × 4³)^(1/3) = 2 × 3 × 4 = 24.\nWhy Geometric Mean? Because the ratio of geometric means of two machines equals the geometric mean of their ratios — making the ranking INDEPENDENT of which reference computer was chosen (arithmetic mean fails this property!).\n(In P&H Ex 1.11 bzip2 itself: SPECratio = 9650 / 750 = 12.87 and CPI = 750 / (2.389×10¹² × 0.333×10⁻⁹) = 0.943.)',
    steps: [
      {
        title: '1. SPEC Geometric Mean Formula (§1.9, p. 48)',
        detail: 'لـ `n` Benchmarks، بناخد الجذر النوني لحاصل ضرب الـ Execution Time Ratios (SPECratios):',
        latex: '\\text{SPEC Score} = \\sqrt[n]{\\prod_{i=1}^{n} \\text{Execution Time Ratio}_i}',
      },
      {
        title: '2. Evaluate for Ratios 8, 27, and 64',
        detail: 'نحسب الجذر التكعيبي بسرعة بتحليل كل رقم لمكعب:',
        latex: '\\sqrt[3]{8 \\times 27 \\times 64} = \\sqrt[3]{2^3 \\times 3^3 \\times 4^3} = 2 \\times 3 \\times 4 = 24',
      },
    ],
    trap: 'الـ Arithmetic Mean (`33`) غلط تماماً في SPEC لأن ترتيب الأجهزة بيتغير لو بدّلت الـ Reference Computer!',
  },
  {
    id: 'ex-1-12',
    ref: 'Ex 1.12',
    chapter: 1,
    section: '§1.9',
    topic: 'ch1-benchmarks-pitfalls',
    difficulty: 'easy',
    title: 'SPECpower_ssj2008 Energy Efficiency Metric',
    whyImportant:
      'بيغطي مقياس SPECpower_ssj2008 في §1.9 ص 48–49 وفكرة الـ Energy-Proportional Computing ومغالطة الأحمال المنخفضة.',
    prompt:
      'In P&H Figure 1.19 (SPECpower_ssj2008 on a dual-socket Intel Xeon X5650), measurements are taken at 11 load levels from 0% to 100% (in 10% increments):\n• Sum of performance across all 11 load levels: ∑ ssj_ops_i = 4,787,166\n• Sum of average power across all 11 load levels: ∑ power_i = 1,922 W (note: even at 0% idle load, the server consumes 80 W!)\n\nCompute the single summarizing metric: overall ssj_ops per watt (round to nearest integer).',
    questionType: 'numeric',
    answer: 2491,
    tolerance: 2,
    unit: 'ssj_ops/watt',
    expectFormat: 'decimal',
    modelAnswer:
      'Overall ssj_ops per watt = (∑ ssj_ops_i) / (∑ power_i) = 4,787,166 / 1,922 = 2,490.7 ≈ 2,491 ssj_ops/watt (printed as 2,490 in P&H Fig. 1.19).\nNote the key fallacy (§1.10): Even at 0% load, the server burns 80 W (31% of peak 258 W!), disproving the fallacy that idle computers use negligible power.',
    steps: [
      {
        title: '1. Official SPECpower Ratio-of-Sums Formula (§1.9, p. 49)',
        detail: 'بنقسم مجموع الـ `ssj_ops` على مجموع الـ Power عبر كل الـ 11 Load Levels (من 0% لـ 100%):',
        latex: '\\text{overall ssj\\_ops/watt} = \\frac{\\sum_{i=0}^{10} \\text{ssj\\_ops}_i}{\\sum_{i=0}^{10} \\text{power}_i} = \\frac{4{,}787{,}166}{1{,}922} \\approx 2{,}491',
      },
      {
        title: '2. Low-Utilization Power Fallacy (§1.10)',
        detail: 'السيرفر وهو Idle عند `0%` load بيسحب `80 W` (حوالي تلت الـ Peak Power `258 W`!)، وده اللي خلّى المصممين يهدفوا لـ Energy-Proportional Computing.',
      },
    ],
    trap: 'المقياس الرسمي في SPECpower هو Ratio of Sums (مجموع الأداء ÷ مجموع القدرة)، مش متوسط النسب!',
  },
  {
    id: 'ex-1-13',
    ref: 'Ex 1.13',
    chapter: 1,
    section: '§1.10',
    topic: 'ch1-amdahl',
    difficulty: 'medium',
    title: 'Backwards Amdahl’s Law: Required Local Speedup',
    whyImportant:
      'النوع العكسي من مسائل Amdahl’s Law: بدل ما يدّيك تسريع الجزء ويطلب الكلي، يدّيك الـ Target Execution Time ويطلب الـ Local Speedup المطلوب للـ Floating-Point!',
    prompt:
      'A program runs in 250 seconds, with 150 seconds spent executing floating-point (FP) operations and 100 seconds spent on non-FP operations.\nHow many times faster (s_FP) must we make the FP operations in order to reduce the total execution time to 130 seconds?',
    questionType: 'numeric',
    answer: 5,
    tolerance: 0.05,
    unit: '×',
    expectFormat: 'decimal',
    diagnoseWrong: [
      {
        value: 1.92,
        tolerance: 0.05,
        message: '`1.92×` ده الـ Overall Speedup (`250/130`)! المطلوب هنا الـ Local Speedup بتاع الـ FP لوحده = `150 / (130 − 100) = 5×`.',
      },
      {
        value: 1.15,
        tolerance: 0.05,
        message: 'أوعى تقسم 150 على 130 مباشرة! الـ `100 s` الـ Unaffected ثابتة، فبيتبقى للـ FP بس `130 − 100 = 30 s`، يعني `150/30 = 5×`.',
      },
    ],
    modelAnswer:
      'Using Amdahl’s execution-time form:\n  T_new = (T_affected / s_FP) + T_unaffected\n  130 = (150 / s_FP) + 100\n  150 / s_FP = 30\n  s_FP = 150 / 30 = 5×.',
    steps: [
      {
        title: '1. Execution-Time Form of Amdahl’s Law (§1.10, p. 49)',
        detail: 'الـ Execution Time الجديد = `(T_affected / s) + T_unaffected`:',
        latex: 'T_{\\text{new}} = \\frac{T_{\\text{FP}}}{s_{\\text{FP}}} + T_{\\text{non-FP}}',
      },
      {
        title: '2. Substitute Given Times and Solve for s_FP',
        detail: 'بنطرح الجزء الثابت (`100 s`) من الزمن المستهدف (`130 s`) فيتبقى `30 s` بس للـ FP (لازم ينزل من `150 s` لـ `30 s`):',
        latex: '130 = \\frac{150}{s_{\\text{FP}}} + 100 \\implies \\frac{150}{s_{\\text{FP}}} = 30 \\implies s_{\\text{FP}} = 5\\times',
      },
    ],
    trap: 'خلي بالك: عشان نسرّع البرنامج الكلي بأقل من الضعف (`1.92×`)، اضطرينا نسرّع الـ FP خمس أضعاف (`5×`)!',
  },
  {
    id: 'ex-1-14',
    ref: 'Ex 1.14',
    chapter: 1,
    section: '§1.10',
    topic: 'ch1-amdahl',
    difficulty: 'hard',
    title: 'Amdahl’s Law Impossible Target Proof',
    whyImportant:
      'من أشهر أسئلة P&H (Ex 1.14 + مثال ص 50): بيختبر قدرتك تثبت رياضياً إمتى الـ Target Speedup يكون مستحيل!',
    prompt:
      'A program executes: 50M FP instructions (CPI = 1), 110M INT instructions (CPI = 1), 80M Load/Store instructions (CPI = 4), and 16M Branch instructions (CPI = 2) on a 2 GHz CPU.\nWe want the program to run 2× faster overall. Which statement is mathematically TRUE?',
    questionType: 'mcq',
    options: [
      'Improving ONLY FP instructions can NEVER reach 2× speedup (impossible!); improving ONLY Load/Store instructions CAN reach 2× if L/S is made 5× faster.',
      'Improving ONLY FP instructions by 10× reaches 2× overall speedup.',
      'Improving ONLY Load/Store instructions is also impossible because L/S is less than 50% of total cycles.',
      'Improving ONLY FP instructions by 5× reaches 2× overall speedup.',
    ],
    answer: 0,
    modelAnswer:
      'Total clock cycles = 50M(1) + 110M(1) + 80M(4) + 16M(2) = 50 + 110 + 320 + 32 = 512M cycles.\nTarget for 2× speedup = 512M / 2 = 256M cycles.\n\n1. Improving ONLY FP (50M cycles): unaffected cycles = 512M − 50M = 462M > 256M! Even if FP took 0 cycles, total = 462M (max speedup = 512/462 = 1.108×) → IMPOSSIBLE!\n2. Improving ONLY L/S (320M cycles): unaffected cycles = 512M − 320M = 192M < 256M. Remaining budget for L/S = 256M − 192M = 64M cycles → required speedup = 320M / 64M = 5× (reducing L/S CPI from 4 to 0.8)!',
    steps: [
      {
        title: '1. Compute Clock Cycles per Instruction Class & Total Cycles',
        detail: 'لاحظ إن Load/Store واخدة `320M` من `512M` cycles (`62.5%` من الوقت!) بينما FP واخدة `50M` بس (`9.8%`):',
        latex: '\\text{Total Cycles} = 50(1) + 110(1) + 80(4) + 16(2) = 512\\text{ M cycles}',
      },
      {
        title: '2. Test Improving FP Only (Mathematically Impossible)',
        detail: 'عشان نوصل لـ `2×` Speedup محتاجين `256M cycles`؛ لكن الـ Unaffected Cycles لوحدها (`462M`) أكبر من الهدف (`256M`):',
        latex: '256 = \\frac{50}{s_{\\text{FP}}} + 462 \\implies \\frac{50}{s_{\\text{FP}}} = -206 \\quad (\\text{Impossible!})',
      },
      {
        title: '3. Test Improving Load/Store Only (Feasible with 5× Local Speedup)',
        detail: 'عشان Load/Store واخدة أكتر من نص الـ Cycles (`320M > 256M`)، نقدر نحقق `2×` لو سرّعناها `5×`:',
        latex: '256 = \\frac{320}{s_{\\text{LS}}} + 192 \\implies \\frac{320}{s_{\\text{LS}}} = 64 \\implies s_{\\text{LS}} = 5\\times',
      },
    ],
    trap: 'قاعدة ذهبية في Amdahl’s Law: مستحيل توصل لـ `2×` Overall Speedup لو حسّنت مكون بيستهلك أقل من `50%` من الـ Total Cycles!',
  },

  /* ==================== CHAPTER 2 (10 HIGH-YIELD EXERCISES — ZERO §2.8/§2.9!) ==================== */
  {
    id: 'ex-2-3',
    ref: 'Ex 2.3',
    chapter: 2,
    section: '§§2.2, 2.3',
    topic: 'ch2-basics-memory',
    difficulty: 'easy',
    title: 'Array Indexing & Arithmetic Translation: B[8] = A[i − j]',
    whyImportant:
      'بيختبر الأساسيات الذهبية في MIPS: `sub` بين متغيرين، ضرب الـ Index في 4 بـ `sll`، جمع الـ Base Address، والتخزين في `B[8]` عند Byte Offset = 32.',
    prompt:
      'Translate the following C statement into MIPS assembly:\n\nB[8] = A[i - j];\n\nAssume $s3 = i, $s4 = j, $s6 = base address of int array A, and $s7 = base address of int array B.',
    code: 'B[8] = A[i - j];',
    language: 'c',
    questionType: 'mips',
    mipsSpec: {
      starterCode: `# $s3 = i, $s4 = j, $s6 = &A[0], $s7 = &B[0]
# Implement: B[8] = A[i - j]
`,
      requiredOpcodes: ['sub', 'lw', 'sw'],
      testCases: [
        {
          name: 'i = 5, j = 2 → B[8] = A[3] = 77',
          initialRegisters: { $s3: 5, $s4: 2, $s6: 0x10010000, $s7: 0x10010100 },
          initialMemory: { 0x1001000c: 77 },
          expectedMemory: { 0x10010120: 77 },
        },
        {
          name: 'i = 4, j = 4 → B[8] = A[0] = 99',
          initialRegisters: { $s3: 4, $s4: 4, $s6: 0x10010000, $s7: 0x10010100 },
          initialMemory: { 0x10010000: 99 },
          expectedMemory: { 0x10010120: 99 },
        },
      ],
    },
    modelAnswer:
      'Compute (i − j), multiply by 4 (sll by 2) to convert index to byte offset, add base of A ($s6), load word, then store into B[8] at byte offset 8 × 4 = 32 from $s7.',
    modelCode: `sub  $t0, $s3, $s4   # $t0 = i - j
sll  $t0, $t0, 2     # $t0 = (i - j) * 4 (byte offset)
add  $t0, $s6, $t0   # $t0 = &A[i - j]
lw   $t1, 0($t0)     # $t1 = A[i - j]
sw   $t1, 32($s7)    # B[8] = $t1  (offset = 8 * 4 = 32)`,
    modelLanguage: 'mips',
    steps: [
      { title: '1. Compute Index (i − j) and Scale to Byte Offset', detail: 'بنطرح `$s4` من `$s3` بـ `sub`، وبعدها نضرب في 4 بـ Shift Left Logical (`sll $t0, $t0, 2`).' },
      { title: '2. Load A[i − j] and Store into B[8]', detail: 'بنجمع الـ Base Register `$s6` عشان نجيب `&A[i−j]`، وبعدين `lw $t1, 0($t0)`، ثم `sw $t1, 32($s7)` لأن Byte Offset = `8 × 4 = 32`.' },
    ],
    trap: 'أوعى تكتب `sw $t1, 8($s7)`! الـ Index `8` في `int` Array معناه Byte Offset = `8 × 4 = 32 bytes`!',
  },
  {
    id: 'ex-2-7',
    ref: 'Ex 2.7',
    chapter: 2,
    section: '§2.3',
    topic: 'ch2-basics-memory',
    difficulty: 'easy',
    title: 'Byte Ordering in Memory: Big-Endian vs Little-Endian',
    whyImportant:
      'مفهوم جوهري في §2.3 (MIPS في كتاب P&H بتشتغل Big-Endian بينما x86 بتشتغل Little-Endian) وبييجي كتير في أسئلة الفهم السريع.',
    prompt:
      'Show how the 32-bit word 0xABCDEF12 is stored in byte-addressed memory starting at address 0 on a Big-Endian machine (MIPS) versus a Little-Endian machine (x86).\nWhich byte is stored at memory address 0 in each machine?',
    questionType: 'mcq',
    options: [
      'Big-Endian: 0xAB at address 0  |  Little-Endian: 0x12 at address 0',
      'Big-Endian: 0x12 at address 0  |  Little-Endian: 0xAB at address 0',
      'Big-Endian: 0xBA at address 0  |  Little-Endian: 0x21 at address 0',
      'Both store 0xAB at address 0; endianness only changes bit order inside each byte.',
    ],
    answer: 0,
    modelAnswer:
      '• Big-Endian (MIPS): Most Significant Byte (MSB = 0xAB) goes to the lowest address (0): [0]=0xAB, [1]=0xCD, [2]=0xEF, [3]=0x12.\n• Little-Endian (x86): Least Significant Byte (LSB = 0x12) goes to the lowest address (0): [0]=0x12, [1]=0xEF, [2]=0xCD, [3]=0xAB.\nNote: Bits INSIDE each byte are NOT reversed!',
    steps: [
      {
        title: '1. Byte-by-Byte Memory Map at Addresses 0..3',
        detail: 'افتكرها من الاسم: Big-Endian بيحط الـ Most Significant Byte (`MSB = 0xAB`) في أصغر Address (`0`)؛ Little-Endian بيحط الـ Least Significant Byte (`LSB = 0x12`) في أصغر Address (`0`):',
        table: {
          headers: ['Byte Address', 'Big-Endian (MIPS)', 'Little-Endian (x86)'],
          rows: [
            ['0', '0xAB (MSB)', '0x12 (LSB)'],
            ['1', '0xCD', '0xEF'],
            ['2', '0xEF', '0xCD'],
            ['3', '0x12 (LSB)', '0xAB (MSB)'],
          ],
        },
      },
    ],
    trap: 'الـ Endianness بتعكس ترتيب الـ Bytes بس (`0x12` بتفضل `0x12` مش `0x21`) ومبتعكسش الـ Bits جوه الـ Byte الواحد!',
  },
  {
    id: 'ex-2-12',
    ref: 'Ex 2.12',
    chapter: 2,
    section: '§2.4',
    topic: 'ch2-numbers',
    difficulty: 'medium',
    title: 'Signed 32-bit Overflow Detection in add and sub',
    whyImportant:
      'بيعلّمك تكشف الـ Signed Overflow بالعين في Two’s Complement والفرق الحاسم بين `add`/`sub` و `addu`/`subu`.',
    prompt:
      'Assume registers $s0 = 0x80000000 and $s1 = 0xD0000000 (interpreted as 32-bit signed Two’s Complement integers).\nEvaluate both `add $t0, $s0, $s1` and `sub $t0, $s0, $s1`. Which statement is correct?',
    questionType: 'mcq',
    options: [
      '`add` produces 0x50000000 WITH overflow (neg + neg = pos); `sub` produces 0xB0000000 with NO overflow.',
      '`add` produces 0x50000000 with NO overflow; `sub` produces 0xB0000000 WITH overflow.',
      'Both `add` and `sub` cause signed overflow because both operands are negative.',
      'Neither causes overflow because the results fit in 32 bits.',
    ],
    answer: 0,
    modelAnswer:
      'Both operands have MSB = 1, so both are negative: $s0 = −2,147,483,648 (−2³¹) and $s1 = −805,306,368.\n1. `add $t0, $s0, $s1`: 0x80000000 + 0xD0000000 = 0x150000000 → lower 32 bits = 0x50000000 (MSB = 0, positive!). Adding two negatives yielded a positive → SIGNED OVERFLOW! (add traps; addu ignores).\n2. `sub $t0, $s0, $s1`: 0x80000000 − 0xD0000000 = 0xB0000000 (MSB = 1, negative = −1,342,177,280). Subtracting two numbers of the SAME sign can NEVER overflow → NO OVERFLOW!',
    steps: [
      {
        title: '1. Inspect the Sign Bit (MSB) of Both Operands',
        detail: 'الرقم `0x80000000` أوله `1000` (Sign Bit `MSB = 1` ← سالب = `−2³¹`)، والرقم `0xD0000000` أوله `1101` (`MSB = 1` ← سالب).',
      },
      {
        title: '2. Apply the Golden Signed Overflow Rule',
        detail:
          'في `add`: الـ Signed Overflow بيحصل بس لما نجمع رقمين ليهم نفس الإشارة والناتج يطلع بعكس الإشارة (سالب + سالب = `0x50000000` موجب ← Signed Overflow!). أما في `sub`: طرح رقمين ليهم نفس الإشارة عمره ما يعمل Overflow (`0xB0000000` سالب سليم).',
      },
    ],
    trap: 'وجود Carry Out من bit 31 (زي `0x8 + 0xD = 0x15`) مش هو شرط الـ Signed Overflow! الشرط الدقيق في Signed هو تغير الإشارة المستحيل (أو `Carry_in31 ≠ Carry_out31`).',
  },
  {
    id: 'ex-2-18',
    ref: 'Ex 2.18',
    chapter: 2,
    section: '§2.5',
    topic: 'ch2-encoding',
    difficulty: 'medium',
    title: 'Reverse Disassembly: Decoding 0x02324020 to MIPS',
    whyImportant:
      'الامتحانات بتختبر التحويل في الاتجاهين! هنا بتتقن فك الـ 32-bit Hex Machine Code لـ Binary واستخراج الـ Fields واسم التعليمة والـ Registers.',
    prompt:
      'Decode the 32-bit MIPS machine code word `0x02324020` back into its MIPS assembly instruction.',
    code: '0x02324020',
    language: 'mips',
    questionType: 'mcq',
    options: [
      'add $t0, $s1, $s2',
      'add $s1, $s2, $t0',
      'sub $t0, $s1, $s2',
      'slt $t0, $s1, $s2',
    ],
    answer: 0,
    modelAnswer:
      '1. Hex → Binary: 0x02324020 = 0000 0010 0011 0010 0100 0000 0010 0000\n2. Top 6 bits (op) = 000000 = 0 → R-format [6|5|5|5|5|6]:\n   • op    = 000000 = 0\n   • rs    = 10001  = 17 ($s1)\n   • rt    = 10010  = 18 ($s2)\n   • rd    = 01000  = 8  ($t0)\n   • shamt = 00000  = 0\n   • funct = 100000 = 32 (add)\n3. Assembly syntax for R-format is `mnemonic rd, rs, rt` → `add $t0, $s1, $s2`!',
    steps: [
      {
        title: '1. Expand Hex to 32-bit Binary & Split Into R-Format Fields',
        detail: 'أول ما نشوف أول 6 bits (`op`) = `000000` نعرف على طول إنها R-format فنقسّمها `6 | 5 | 5 | 5 | 5 | 6`:',
        table: {
          headers: ['op (6)', 'rs (5)', 'rt (5)', 'rd (5)', 'shamt (5)', 'funct (6)'],
          rows: [
            ['000000', '10001', '10010', '01000', '00000', '100000'],
            ['0 (R)', '17 ($s1)', '18 ($s2)', '8 ($t0)', '0', '32 (add)'],
          ],
        },
      },
      {
        title: '2. Reassemble in MIPS Assembly Order (rd, rs, rt)',
        detail: 'خلي بالك! في الـ Binary Fields الترتيب `(rs, rt, rd)`، لكن في كتابة MIPS Assembly الترتيب `(rd, rs, rt)` ← `add $t0, $s1, $s2`.',
      },
    ],
    trap: 'أشهر فخ في الـ Disassembly: تكتب `add $s1, $s2, $t0` بترتيب الـ Binary Fields `(rs, rt, rd)` بدل ترتيب الـ Assembly Syntax `(rd, rs, rt)`!',
  },
  {
    id: 'ex-2-19',
    ref: 'Ex 2.19',
    chapter: 2,
    section: '§2.6',
    topic: 'ch2-logic',
    difficulty: 'medium',
    title: 'Bitfield Extraction with Shift & Mask (srl + andi)',
    whyImportant:
      'الـ Logical Operations و Shifts (§2.6) أساسية في التعامل مع Bit Fields (زي استخراج Byte محدد أو فك حقل جوه 32-bit Word).',
    prompt:
      'Write a minimal MIPS instruction sequence using `srl` and `andi` to extract bits [15:8] (the 2nd least-significant byte) from register `$t0` and place the zero-extended 8-bit result into register `$t1`.\n(Example: if $t0 = 0x1234AB78, then $t1 must become 0x000000AB = 171.)',
    questionType: 'mips',
    mipsSpec: {
      starterCode: `# Extract bits [15:8] from $t0 into $t1 using srl + andi
`,
      requiredOpcodes: ['srl', 'andi'],
      testCases: [
        {
          name: 'Extract byte [15:8] from 0x1234AB78 → 0xAB (171)',
          initialRegisters: { $t0: 0x1234ab78 },
          initialMemory: {},
          expectedRegisters: { $t1: 0xab },
        },
        {
          name: 'Extract byte [15:8] from 0xDEADBEEF → 0xBE (190)',
          initialRegisters: { $t0: 0xdeadbeef },
          initialMemory: {},
          expectedRegisters: { $t1: 0xbe },
        },
      ],
    },
    modelAnswer:
      'Shift right logical by 8 bits to move bits [15:8] down into bits [7:0], then mask with 0x00FF (255) using `andi` to zero out the upper 24 bits.',
    modelCode: `srl  $t1, $t0, 8      # move bits [15:8] into positions [7:0]
andi $t1, $t1, 0xFF   # keep only the lowest 8 bits (zero-extended mask)`,
    modelLanguage: 'mips',
    steps: [
      { title: '1. Shift Right Logical by 8 (srl)', detail: 'بنعمل `srl` بمقدار 8 عشان ننزل الـ Bits `[15:8]` لمكان `[7:0]`: `0x1234AB78 >> 8 = 0x001234AB`.' },
      { title: '2. Apply Bit Mask with andi 0xFF', detail: 'الـ `andi` بتعمل Zero Extension للـ Immediate فبتسيب أقل 8 bits بس وتصفّر الباقي: `0x001234AB & 0x000000FF = 0x000000AB` (`171`).' },
    ],
    trap: 'افتكر إن `andi` / `ori` بيعملوا Zero Extension للـ Immediate (عكس `addi` اللي بتعمل Sign Extension)، ومتستخدمش `sra` لما تستخرج Unsigned Bits!',
  },
  {
    id: 'ex-2-24',
    ref: 'Ex 2.24',
    chapter: 2,
    section: '§2.10',
    topic: 'ch2-addressing',
    difficulty: 'medium',
    title: 'Loading a Full 32-bit Constant Using lui + ori',
    whyImportant:
      'عشان كل MIPS Instruction طولها 32 bits، حقل الـ Immediate طوله 16 bits بس! فبناء أي 32-bit Constant بيحتاج زوج `lui` + `ori` (P&H §2.10 و Ex 2.39).',
    prompt:
      'Write the MIPS assembly code using `lui` and `ori` that creates the exact 32-bit constant `0010 0000 0000 0001 0100 1001 0010 0100`₂ (`0x20014924`) and stores it in register `$t1`.',
    questionType: 'mips',
    mipsSpec: {
      starterCode: `# Load 32-bit constant 0x20014924 into $t1 using lui + ori
`,
      requiredOpcodes: ['lui', 'ori'],
      testCases: [
        {
          name: 'Construct 0x20014924 (536,955,172) in $t1',
          initialRegisters: {},
          initialMemory: {},
          expectedRegisters: { $t1: 0x20014924 },
        },
      ],
    },
    modelAnswer:
      'Split 0x20014924 into upper 16 bits (0x2001 = 8193) and lower 16 bits (0x4924 = 18724):\n  lui $t1, 0x2001       # $t1 = 0x20010000\n  ori $t1, $t1, 0x4924  # $t1 = 0x20014924\nNote why `ori` is preferred over `addi`: `ori` zero-extends the lower 16 bits, whereas `addi` sign-extends (which would subtract 1 from the upper half if bit 15 were 1!).',
    modelCode: `lui  $t1, 0x2001       # upper 16 bits -> $t1 = 0x20010000
ori  $t1, $t1, 0x4924  # lower 16 bits (zero-extended) -> $t1 = 0x20014924`,
    modelLanguage: 'mips',
    steps: [
      { title: '1. Split the 32-bit Constant Into Upper & Lower 16-bit Halves', detail: 'الـ Upper 16 bits: `0010 0000 0000 0001 = 0x2001` (`8193`). الـ Lower 16 bits: `0100 1001 0010 0100 = 0x4924` (`18724`).' },
      { title: '2. Load Upper Half with lui, Merge Lower Half with ori', detail: 'التعليمة `lui` (Load Upper Immediate) بتحط `0x2001` في أعلى 16 bits وتصفّر الباقي؛ وبعدها `ori` بتدمج `0x4924` في أقل 16 bits بـ Zero Extension من غير Sign Extension.' },
    ],
    trap: 'لو استخدمت `addi` بدل `ori` وكان Bit 15 في النص السفلي بـ `1` (زي `0x8000`)، هيحصل Sign Extension ويطرح 1 من النص العلوي فيبوظ الرقم!',
  },
  {
    id: 'ex-2-26',
    ref: 'Ex 2.26',
    chapter: 2,
    section: '§2.7',
    topic: 'ch2-decisions-loops',
    difficulty: 'medium',
    title: 'Dynamic Instruction Count in Loops & Reverse MIPS → C',
    whyImportant:
      'بيربط Chapter 1 (`Dynamic Instruction Count`) بـ Chapter 2 (`Loops`) — والغلطة المشهورة هنا نسيان آخر 2 instructions بتوع الخروج!',
    prompt:
      'Consider the following MIPS loop (assuming $t1 = i = 10 initially and $s2 = B = 0 initially):\n\nLOOP: slt  $t2, $zero, $t1\n      beq  $t2, $zero, DONE\n      addi $t1, $t1, -1\n      addi $s2, $s2, 2\n      j    LOOP\nDONE:\n\n(a) What is the final value of $s2?\n(b) Write the equivalent C code.\n(c) How many TOTAL MIPS instructions are dynamically executed when $t1 starts at 10?\n\n(Enter the total dynamic instruction count for part (c).)',
    code: `LOOP: slt  $t2, $zero, $t1
      beq  $t2, $zero, DONE
      addi $t1, $t1, -1
      addi $s2, $s2, 2
      j    LOOP
DONE:`,
    language: 'mips',
    questionType: 'numeric',
    answer: 52,
    tolerance: 0,
    unit: 'instructions',
    expectFormat: 'decimal',
    diagnoseWrong: [
      {
        value: 50,
        tolerance: 0,
        message: 'نسيت الـ Exit Check في آخر لفة! لما `$t1` يوصل `0` بيتنفّذ `slt` وبعدها `beq` للخروج (+2 instructions) فالإجمالي = `5×10 + 2 = 52`!',
      },
      {
        value: 20,
        tolerance: 0,
        message: '`20` دي القيمة النهائية لـ `$s2` (الجزء a)! المطلوب هنا الـ Dynamic Instruction Count = `5×10 + 2 = 52`.',
      },
    ],
    modelAnswer:
      '(a) Loop runs 10 times, adding 2 to $s2 each iteration → final $s2 = 20.\n(b) Equivalent C code: `while (i > 0) { B += 2; i--; }`\n(c) Dynamic instruction count for initial $t1 = N: each of the N full iterations executes 5 instructions (`slt, beq, addi, addi, j`), plus 2 final exit-check instructions (`slt, beq` when i == 0) → 5N + 2. For N = 10: 5(10) + 2 = 52 instructions!',
    modelCode: `while (i > 0) {
    B += 2;
    i--;
}`,
    modelLanguage: 'c',
    steps: [
      {
        title: '1. Trace the Loop & Reverse Translate to C',
        detail: 'التعليمة `slt $t2, $zero, $t1` بتختبر `(0 < i)` يعني `(i > 0)`. طول ما الشرط True بتنقص `i` بـ 1 وتزود `B` بـ 2 وترجع لـ `LOOP`.',
      },
      {
        title: '2. Compute Exact Dynamic Instruction Count (5N + 2)',
        detail: 'في الـ 10 Full Iterations (`i = 10..1`): بتتنفّذ `5 × 10 = 50 instructions`. ولما `i == 0`: بتتنفّذ `slt` ثم `beq` (بتخرج لـ `DONE`) = `+2`. الإجمالي = `52 instructions`!',
        latex: 'IC = 5N + 2 = 5(10) + 2 = 52\\text{ instructions}',
      },
    ],
    trap: 'أوعى تضرب عدد الـ Instructions جوه الـ Loop في `N` وتنسى الـ Exit Check الأخير (`+2 instructions`: `slt` و `beq`)!',
  },
  {
    id: 'ex-2-39',
    ref: 'Ex 2.39',
    chapter: 2,
    section: '§2.10',
    topic: 'ch2-addressing',
    difficulty: 'hard',
    title: 'PC-Relative Backward Branch Offset Encoding',
    whyImportant:
      'نفس المهارة القاتلة اللي جت في Q3 بـ Midterm November 2026: حساب Negative Branch Offset من `PC + 4` وتحويله لـ 16-bit Two’s Complement.',
    prompt:
      'Suppose the instruction `beq $t0, $t1, Label` is located at address `PC = 0x00400020`, and `Label` is located at address `0x00400010`.\nEncode `beq $t0, $t1, Label` into its 4 I-format fields (`op, rs, rt, imm`).',
    code: `# 0x00400010: Label: ...
# ...
# 0x00400020: beq $t0, $t1, Label`,
    language: 'mips',
    questionType: 'machinecode',
    machineCode: {
      format: 'I',
      instruction: 'beq $t0, $t1, Label  (PC=0x00400020, Label=0x00400010)',
      fields: [
        { name: 'op', bits: 6, expectedDecimal: 4, hint: 'beq opcode' },
        { name: 'rs', bits: 5, expectedDecimal: 8, hint: '$t0 reg #' },
        { name: 'rt', bits: 5, expectedDecimal: 9, hint: '$t1 reg #' },
        {
          name: 'imm',
          bits: 16,
          expectedDecimal: -5,
          signed: true,
          hint: 'signed word offset',
        },
      ],
      expectedHex: '0x1109FFFB',
    },
    modelAnswer:
      'PC = 0x00400020 → PC + 4 = 0x00400024.\nByte delta = 0x00400010 − 0x00400024 = −0x14 = −20 bytes.\nWord offset imm = −20 / 4 = −5 = 0xFFFB (1111111111111011 in 16-bit Two’s Complement).\nFields: op=4 (000100), rs=8 (01000), rt=9 (01001), imm=-5 (1111111111111011) → 0x1109FFFB.\n(Bonus range rule from P&H Ex 2.24/2.40: `beq` reaches PC+4 ± 128 KB; `j` reaches any word inside the same 256 MB region sharing the top 4 bits of PC+4.)',
    steps: [
      {
        title: '1. Compute PC-Relative Word Offset from PC + 4',
        detail: 'بنحسب `PC + 4 = 0x00400024` الأول، وبعدها نطرحها من الـ Target Address ونقسم على 4:',
        latex: '\\text{imm} = \\frac{0\\text{x}00400010 - 0\\text{x}00400024}{4} = \\frac{-20}{4} = -5',
      },
      {
        title: '2. Convert −5 to 16-bit Two’s Complement & Assemble Hex',
        detail: 'قيمة `+5` هي `0000 0000 0000 0101` → Bitwise NOT + 1 = `1111 1111 1111 1011 = 0xFFFB`. بدمج الـ I-format Fields: `000100 01000 01001 1111111111111011 = 0x1109FFFB`.',
      },
    ],
    trap: 'لو نسيت `+4` وحسبت `(0x10 − 0x20)/4 = −4` هتطلع غلط بفرق Word كاملة! دايماً اطرح `(PC + 4)`.',
  },
  {
    id: 'ex-2-43',
    ref: 'Ex 2.43',
    chapter: 2,
    section: '§2.11',
    topic: 'ch2-sync',
    difficulty: 'exam',
    title: 'Spin Lock Acquire & Release Using ll/sc',
    whyImportant:
      'التمرين المرجعي الأول في الكتاب على Atomic Synchronization (§2.11) — ومرتبط مباشرةً بـ Midterm November 2026 (18 درجة على `ll`/`sc`!).',
    prompt:
      'Implement the following C critical section in MIPS using `ll`/`sc` for `lock(lk)` and a plain `sw` for `unlock(lk)` (no function calls):\n\n  lock(lk);\n  shvar = max(shvar, x);\n  unlock(lk);\n\nAssume: `$a0 = &lk` (0 = free, 1 = locked), `$a1 = &shvar`, and `$a2 = x`.',
    code: `lock(lk);
shvar = max(shvar, x);
unlock(lk);`,
    language: 'c',
    questionType: 'mips',
    mipsSpec: {
      starterCode: `# $a0 = &lk (0=free, 1=locked), $a1 = &shvar, $a2 = x
# Acquire lock with ll/sc, update shvar = max(shvar, x), unlock with sw $zero, 0($a0)
Lock:
`,
      requiredOpcodes: ['ll', 'sc'],
      testCases: [
        {
          name: 'x > shvar with contention retry (lk=0, shvar=10, x=25 → shvar=25, lk=0)',
          simulateContention: true,
          initialRegisters: { $a0: 0x10010000, $a1: 0x10010004, $a2: 25 },
          initialMemory: { 0x10010000: 0, 0x10010004: 10 },
          expectedMemory: { 0x10010000: 0, 0x10010004: 25 },
        },
        {
          name: 'x <= shvar (lk=0, shvar=50, x=25 → shvar stays 50, lk=0)',
          initialRegisters: { $a0: 0x10010000, $a1: 0x10010004, $a2: 25 },
          initialMemory: { 0x10010000: 0, 0x10010004: 50 },
          expectedMemory: { 0x10010000: 0, 0x10010004: 50 },
        },
      ],
    },
    modelAnswer:
      '1. Spin-lock acquire (`lock(lk)`): load-linked `lk`; if non-zero (already locked), spin back to `Lock`; otherwise prepare 1 in `$t0` and execute `sc $t0, 0($a0)`. If `sc` fails (`$t0 == 0`), retry.\n2. Critical section: load `shvar`, compare `shvar < x` with `slt`, and store `x` into `shvar` only if `x > shvar`.\n3. Unlock (`unlock(lk)`): an ordinary `sw $zero, 0($a0)` safely releases the lock.',
    modelCode: `Lock:   addi $t0, $zero, 1     # value 1 = locked
        ll   $t1, 0($a0)       # read lock atomically
        bne  $t1, $zero, Lock  # if already locked (!= 0), spin
        sc   $t0, 0($a0)       # try to acquire lock (write 1)
        beq  $t0, $zero, Lock  # if sc failed, retry
        lw   $t2, 0($a1)       # critical section: load shvar
        slt  $t3, $t2, $a2     # $t3 = (shvar < x)
        beq  $t3, $zero, Unlock
        sw   $a2, 0($a1)       # shvar = x
Unlock: sw   $zero, 0($a0)     # release lock (lk = 0)`,
    modelLanguage: 'mips',
    steps: [
      { title: '1. Acquire Spin Lock with ll / bne / sc / beq', detail: 'بنقرأ الـ Lock بـ `ll`؛ لو مش `0` بنستنى (Spin)؛ لو `0` بنحاول نكتب `1` بـ `sc` ولو فشلت (`$t0 == 0`) نرجع نعيد من `Lock`.' },
      { title: '2. Execute Critical Section and Release Lock', detail: 'طالما مسكنا الـ Lock لوحدنا، نستخدم `lw` و `sw` عادية لتحديث `shvar = max(shvar, x)`، وبعدين نفك الـ Lock بـ `sw $zero, 0($a0)`.' },
    ],
    trap: 'أوعى تحط `addi $t0, $zero, 1` برا الـ `Lock` loop! لأن `sc` بتكتب `0` جوه `$t0` لما تفشل، فلو معملتش Re-initialize لـ `$t0 = 1` جوه الـ Loop هتكتب `0` بدل `1` في المحاولة اللي بعدها!',
  },
  {
    id: 'ex-2-46',
    ref: 'Ex 2.46',
    chapter: 2,
    section: '§§2.14, 2.19',
    topic: 'ch2-pointers-systems',
    difficulty: 'medium',
    title: 'Loop Instruction Reduction: Arrays vs Pointers & CISC Fallacy',
    whyImportant:
      'بيربط §2.14 (`clear1` vs `clear2` و Final 2017 Q2) بمغالطة §2.19 (Ex 2.46: إن تقليل `IC` لوحده مش كفاية لو `Clock Cycle Time` زاد!).',
    prompt:
      'In P&H §2.14 (`clear1` array indexing vs `clear2` pointer walk), the array-indexing loop executes 8 instructions per iteration, while the pointer loop eliminates `sll` and `add` inside the loop to execute only 6 instructions per iteration.\nBy what PERCENTAGE does the pointer version reduce the instructions executed per loop iteration?',
    questionType: 'numeric',
    answer: 25,
    tolerance: 0.5,
    unit: '%',
    expectFormat: 'percent',
    diagnoseWrong: [
      {
        value: 33.3,
        tolerance: 0.5,
        message: '`33.3%` دي الـ `% Speedup` (`8/6 − 1 = 33.3%`)! السؤال طالب نسبة تقليص الـ Instruction Count = `(8 − 6)/8 = 25%`.',
      },
      {
        value: 75,
        tolerance: 0.5,
        message: '`75%` دي نسبة الـ Instructions المتبقية (`6/8`)! نسبة التقليص (% reduction) هي `100% − 75% = 25%`.',
      },
    ],
    modelAnswer:
      'Instruction reduction per iteration = (8 − 6) / 8 × 100% = 2 / 8 × 100% = 25% fewer dynamic instructions inside the loop (a 1.33× speedup if CPI and Tc are equal).\n\nCrucial caveat from P&H Ex 2.46 (§2.19 Fallacy: “More powerful instructions mean higher performance”): In Ex 2.46, reducing arithmetic IC (500M, CPI 1) by 25% alongside 300M L/S (CPI 10) and 100M Branch (CPI 3) while raising clock cycle time Tc by 10% changes execution time from 3,800M·Tc to 3,675M × 1.10·Tc = 4,042.5M·Tc — actually 6.4% SLOWER! Always check all 3 terms of T = IC × CPI × Tc.',
    steps: [
      {
        title: '1. Per-Iteration Instruction Reduction in §2.14 (Arrays vs Pointers)',
        detail: 'شيل `sll` و `add` من جسم الـ Loop (من 8 لـ 6 instructions في كل Iteration):',
        latex: '\\text{Reduction} = \\frac{8 - 6}{8} \\times 100\\% = 25\\%',
      },
      {
        title: '2. Architectural Caveat from Ex 2.46 (§2.19 Fallacy)',
        detail: 'حتى لو قللنا الـ Arithmetic IC بنسبة 25% بـ More Powerful Instructions بس ده زوّد `Clock Cycle Time (Tc)` بنسبة 10%، الـ Execution Time الكلي بيزيد من `3800` لـ `4042.5` (أبطأ بـ `6.4%`) — لأن الأداء محكوم بحاصل الضرب `IC × CPI × Tc` كامل!',
        latex: '\\frac{T_{\\text{new}}}{T_{\\text{old}}} = \\frac{(375 + 3000 + 300) \\times 1.10}{500 + 3000 + 300} = \\frac{4042.5}{3800} = 1.064',
      },
    ],
    trap: 'فرّق بين `% Instruction Reduction` = `(8−6)/8 = 25%` وبين `% Speedup` = `(8/6 − 1) = 33.3%`!',
  },

  /* ==================== CHAPTER 4 (8 HIGH-YIELD EXERCISES — §§4.1, 4.3 BLACK ONLY, 4.5, 4.7!) ==================== */
  {
    id: 'tb-4-01',
    ref: 'Ex 4.1.2–4.1.3',
    chapter: 4,
    section: '§4.1–§4.3',
    topic: 'ch4-intro',
    difficulty: 'easy',
    title: 'Black Datapath Block Utilization for AND Rd, Rs, Rt',
    whyImportant:
      'بيختبر فهمك للخطوط السوداء في Single-Cycle Datapath من غير الخطوط الزرقاء. بيدربك تفرق بين الوحدات اللي بتعمل شغل مفيد لتعليمة R-Format والوحدات اللي نواتجها بتتجاهل.',
    prompt:
      'In the MIPS single-cycle black datapath (P&H 5th Ed §4.1 & §4.3, Fig. 4.11), trace the execution of the R-format instruction `AND Rd, Rs, Rt`.\nWhich statement correctly identifies the datapath blocks that perform useful work versus the blocks that produce no useful output for this instruction?',
    code: 'and $t0, $s1, $s2   # R-format: Rd = Rs & Rt',
    language: 'mips',
    questionType: 'mcq',
    options: [
      'Useful: PC, Instruction Memory, PC+4 Adder, Register File (read Rs & Rt, write Rd), ALU. Unused: Sign-Extend, Shift-Left-2, Branch Adder, Data Memory.',
      'Useful: PC, Instruction Memory, Register File, Sign-Extend, ALU, Data Memory. Unused: PC+4 Adder, Branch Adder.',
      'Useful: PC, Instruction Memory, Register File (read Rs & Rt only), ALU, Data Memory. Unused: PC+4 Adder, Sign-Extend, Shift-Left-2.',
      'Useful: Instruction Memory, Register File, ALU, Branch Adder. Unused: PC+4 Adder, Sign-Extend, Data Memory.',
    ],
    answer: 0,
    modelAnswer:
      'For `AND Rd, Rs, Rt` (R-format) in the §4.3 black datapath:\n• Useful blocks:\n  1. PC & Instruction Memory: fetch the 32-bit instruction.\n  2. PC+4 Adder: compute the next sequential instruction address.\n  3. Register File: read both source registers `Rs` and `Rt`, and write the ALU result back into `Rd`.\n  4. ALU: compute the bitwise AND of `Rs` and `Rt`.\n• Blocks performing NO useful work:\n  1. Data Memory: neither read nor written by R-format arithmetic/logical instructions.\n  2. Sign-Extend, Shift-Left-2, and Branch Target Adder: although combinational wires electrically receive bits [15:0], their outputs are discarded by the datapath MUXes and never affect the result or PC.',
    steps: [
      {
        title: 'Trace Active Black-Datapath Flow for R-Format',
        detail:
          'تعليمة `AND` بتبدأ بجلب الأمر من Instruction Memory وحساب `PC + 4` بالتوازي. بعدها Register File بيقرأ السجلين للـ ALU والنتيجة بترجع تتكتب في `Rd`.',
      },
      {
        title: 'Active Blocks vs Discarded Combinational Paths',
        detail: 'الجدول بيوضح حالة كل وحدة في Black Datapath أثناء تنفيذ `AND Rd, Rs, Rt`.',
        table: {
          headers: ['Datapath Block (§4.3)', 'Role for AND Rd, Rs, Rt', 'Useful?'],
          rows: [
            ['PC & Instruction Memory', 'Fetches 32-bit instruction word', 'YES'],
            ['PC+4 Adder', 'Computes sequential next PC', 'YES'],
            ['Register File', 'Reads Rs & Rt; writes ALU result to Rd', 'YES'],
            ['Main ALU', 'Computes bitwise Rs AND Rt', 'YES'],
            ['Data Memory', 'Idle — R-format never accesses Data Memory', 'NO'],
            ['Sign-Extend, Shift-Left-2, Branch Adder', 'Outputs ignored by datapath MUXes', 'NO'],
          ],
        },
      },
    ],
    trap: 'وحدات Sign-Extend و Branch Adder بتشتغل كهربياً في كل دورة لكن الـ MUXes بترمي ناتجها فمبتعملش شغل مفيد لأمر `AND`.',
  },
  {
    id: 'tb-4-07',
    ref: 'Ex 4.7',
    chapter: 4,
    section: '§4.3',
    topic: 'ch4-datapath',
    difficulty: 'medium',
    title: 'Single-Cycle Critical Path Latency: beq vs lw (P&H Ex 4.7)',
    whyImportant:
      'تمرين أساسي في §4.3 لحساب Critical Path Latency في Single-Cycle Datapath. بيعلمك تقارن المسارات المتوازية في `beq` وتعرف إزاي `lw` بتحدد زمن الساعة.',
    prompt:
      'Assume the following single-cycle black-datapath block latencies (P&H 5th Ed Ex 4.7, Fig. 4.11):\n• I-Mem = 200 ps, Add = 70 ps, Mux = 20 ps, ALU = 90 ps, Regs = 90 ps, D-Mem = 250 ps, Sign-Extend = 15 ps, Shift-Left-2 = 10 ps.\n\n(a) Compute the total critical-path latency of the `beq` instruction (in ps).\n(b) Compute the critical-path latency of `lw` (which sets the single-cycle clock period).\n\n(Enter the latency of `beq` in ps.)',
    questionType: 'numeric',
    answer: 420,
    tolerance: 1,
    unit: 'ps',
    expectFormat: 'decimal',
    diagnoseWrong: [
      {
        value: 650,
        tolerance: 2,
        message: 'القيمة `650 ps` هي زمن Critical Path لتعليمة `lw` اللي بتحدد الساعة. المطلوب هنا زمن `beq` وهو `420 ps`.',
      },
      {
        value: 670,
        tolerance: 2,
        message: 'في `lw` سجل القاعدة بيدخل الـ ALU مباشرة من غير Mux فزمنها `650 ps` بس. والمطلوب هنا زمن `beq` وهو `420 ps`.',
      },
      {
        value: 400,
        tolerance: 2,
        message: 'القيمة `400 ps` هي مسار مقارنة السجلات في الـ ALU بس. متنساش تضيف تأخير Next-PC Mux بمقدار `20 ps` فيطلع `420 ps`.',
      },
      {
        value: 295,
        tolerance: 2,
        message: 'القيمة `295 ps` هي مسار حساب Branch Target بس. المسار الموازي لمقارنة السجلات أطول بـ `400 ps` ومع Next-PC Mux الناتج `420 ps`.',
      },
      {
        value: 315,
        tolerance: 2,
        message: 'اخترت المسار الأقصر قبل Next-PC Mux. في المسارات المتوازية بناخد الأطول فالناتج `400 ps` زائد `20 ps` يساوي `420 ps`.',
      },
    ],
    modelAnswer:
      '(a) `beq` has TWO parallel datapath legs feeding the final Next-PC Mux (Fig. 4.11):\n  • Leg 1 (Branch Target Address): I-Mem (200) + Sign-Extend (15) + Shift-Left-2 (10) + Branch Add (70) = 295 ps  [note: PC+4 Add + Branch Add = 70 + 70 = 140 ps finishes earlier].\n  • Leg 2 (Register Compare in ALU): I-Mem (200) + Regs (90) + ALU 2nd Input Mux (20) + ALU (90) = 400 ps (Read Data 2 passes through the ALU 2nd Input Mux).\n  • Final Next-PC Mux: max(295, 400) + Mux (20) = 400 + 20 = 420 ps.\n\n(b) `lw` critical path on Fig. 4.11 (sets single-cycle clock period Tc):\n  • ALU Input 1 (`rs` Read Data 1) goes DIRECTLY to the ALU with NO Mux: I-Mem (200) + Regs (90) = 290 ps.\n  • ALU Input 2 (immediate) goes through Sign-Extend + ALU 2nd Input Mux: I-Mem (200) + Sign-Extend (15) + Mux (20) = 235 ps (< 290 ps).\n  • So ALU starts at 290 ps: 290 + ALU (90) + D-Mem (250) + Write-Back Mux (20) = 650 ps.\n  (For comparison: R-type = 420 ps, beq = 420 ps, sw = 630 ps, lw = 650 ps.)',
    steps: [
      {
        title: 'Evaluate Both Parallel Datapath Legs of beq',
        detail: 'في `beq` عندنا مسارين متوازيين قبل Next-PC Mux وبناخد الأطول فيهم. مسار Target بياخد `295 ps` ومسار مقارنة الـ ALU بياخد `400 ps`.',
        latex: 'T_{\\text{target}} = 200 + 15 + 10 + 70 = 295\\text{ ps}, \\qquad T_{\\text{compare}} = 200 + 90 + 20 + 90 = 400\\text{ ps}',
      },
      {
        title: 'Add Next-PC Mux for beq and Verify lw Critical Path',
        detail: 'بنجمع `20 ps` بتاعة Next-PC Mux على أطول مسار في `beq` فيطلع `420 ps`. وفي `lw` سجل القاعدة بيدخل الـ ALU مباشرة من غير Mux فتطلع `650 ps`.',
        latex: 'T_{beq} = \\max(295, 400) + 20 = 420\\text{ ps}, \\qquad T_{lw} = 200 + \\max(90, 15 + 20) + 90 + 250 + 20 = 650\\text{ ps}',
      },
    ],
    trap: 'متجمعش المسارات المتوازية مع بعض أبداً. في الـ Parallel Paths بناخد الأكبر بس وبعدين نضيف الـ MUX المشترك اللي بعدهم.',
  },
  {
    id: 'tb-4-08',
    ref: 'Ex 4.8',
    chapter: 4,
    section: '§4.5',
    topic: 'ch4-pipelining',
    difficulty: 'medium',
    title: 'Unbalanced 5-Stage Pipeline: Speedup, Splitting & Utilization (P&H Ex 4.8)',
    whyImportant:
      'تمرين أساسي على Unbalanced Stages في §4.5. بيوضح ليه الـ Speedup أقل من 5 مرات وليه Latency بتزيد لتعليمة واحدة وإيه اللي بيحصل لما نقسم أبطأ مرحلة.',
    prompt:
      'Consider a 5-stage pipeline with unbalanced stage latencies (P&H 5th Ed Ex 4.8):\n• IF = 250 ps, ID = 350 ps, EX = 150 ps, MEM = 300 ps, WB = 200 ps.\nInstruction mix: ALU = 45%, beq = 20%, lw = 20%, sw = 15%.\n\n(a) Find the steady-state speedup of pipelined over non-pipelined (single-cycle) execution (round to 2 decimal places).\n(b) Also determine in the solution: single-lw pipelined latency (1750 ps), new speedup if ID is split in half (4.17×), and Data Memory / Register File utilization (35% / 65%).\n\n(Enter the steady-state speedup from part (a).)',
    questionType: 'numeric',
    answer: 3.57,
    tolerance: 0.05,
    unit: '×',
    expectFormat: 'decimal',
    diagnoseWrong: [
      {
        value: 5,
        tolerance: 0.05,
        message: 'قيمة `5×` بتتحقق بس لو الخمس مراحل متساويين في الزمن. هنا أبطأ مرحلة ID بزمن `350 ps` فـ Speedup يساوي `3.57×`.',
      },
      {
        value: 4.17,
        tolerance: 0.05,
        message: 'قيمة `4.17×` هي الـ Speedup بعد تقسيم ID لنصين. المطلوب في الجزء (a) قبل التقسيم وهو `3.57×`.',
      },
      {
        value: 350,
        tolerance: 2,
        message: 'القيمة `350 ps` هي زمن الساعة في الـ Pipeline بس. اقسم `1250 ps` عليها عشان تجيب الـ Speedup وهو `3.57×`.',
      },
    ],
    modelAnswer:
      '• Non-pipelined (single-cycle) clock period: T_single = 250 + 350 + 150 + 300 + 200 = 1250 ps.\n• Pipelined clock period: T_pipe = max(250, 350, 150, 300, 200) = 350 ps (bottlenecked by ID).\n• Steady-state Speedup: S = T_single / T_pipe = 1250 / 350 = 3.571× ≈ 3.57× (less than 5× due to stage imbalance).\n• Latency of a single `lw`: Non-pipelined = 1250 ps; Pipelined = 5 × 350 = 1750 ps (pipelining increases single-instruction latency while boosting throughput).\n• Splitting slowest stage (ID: 350 → 175 ps + 175 ps): The new slowest stage becomes `MEM = 300 ps` (NOT 175 ps), so new T_pipe = 300 ps and new steady-state speedup = 1250 / 300 = 4.17×.\n• Resource Utilization (every cycle):\n  – Data Memory (DM): used by `lw` (20%) + `sw` (15%) = 35% of cycles.\n  – Register File Write Port (WB): used by ALU (45%) + `lw` (20%) = 65% of cycles.',
    steps: [
      {
        title: 'Single-Cycle Clock, Pipelined Clock, and Steady-State Speedup',
        detail: 'مجموع الخمس مراحل هو `1250 ps` وأطول مرحلة وهي ID بزمن `350 ps` بتحدد ساعة الـ Pipeline. القسمة بتدّينا Speedup يساوي `3.57×`.',
        latex: 'T_{\\text{single}} = 1250\\text{ ps}, \\quad T_{\\text{pipe}} = \\max = 350\\text{ ps} \\implies S = \\frac{1250}{350} = 3.57\\times',
      },
      {
        title: 'Latency of lw, Splitting ID, and Unit Utilization',
        detail: 'الجدول بيجمع باقي مطالب التمرين ومنها إن تقسيم ID بيخلي MEM بزمن `300 ps` هي أبطأ مرحلة جديدة.',
        table: {
          headers: ['Ex 4.8 Metric', 'Calculation', 'Result'],
          rows: [
            ['Steady-State Speedup (5 stages)', '1250 ps / 350 ps', '3.57×'],
            ['Single lw Latency (Pipelined)', '5 stages × 350 ps', '1750 ps (longer than 1250 ps)'],
            ['Split Slowest Stage (ID: 350→175)', 'New bottleneck = MEM (300 ps)', 'T_pipe = 300 ps → 4.17×'],
            ['Data Memory (DM) Utilization', 'lw (20%) + sw (15%)', '35% of clock cycles'],
            ['Register File Write Utilization', 'ALU (45%) + lw (20%)', '65% of clock cycles'],
          ],
        },
      },
    ],
    trap: 'تقسيم ID لنصين مبيخليش الساعة `175 ps` لأن MEM بزمن `300 ps` بتبقى أبطأ مرحلة جديدة. وافتكر إن `beq` و `sw` مبيكتبوش في Register File.',
  },
  {
    id: 'tb-4-05c',
    ref: '§4.5 Check Yourself (p. 285)',
    chapter: 4,
    section: '§4.5',
    topic: 'ch4-pipelining',
    difficulty: 'easy',
    title: 'Classifying Pipeline Sequences: Must Stall vs Forwarding-Only vs Hazard-Free',
    whyImportant:
      'سؤال Check Yourself من §4.5 ص 285 للتفريق السريع بين Load-Use Hazard اللي لازم Stall وبين EX-EX RAW اللي بتتحل بالـ Forwarding والكود الخالي من الـ Hazards.',
    prompt:
      'Classify each of the following three MIPS code sequences on a 5-stage pipeline equipped with full hardware forwarding (P&H 5th Ed §4.5 Check Yourself, p. 285):\n\n  Seq A:  lw  $t0, 0($t1)  ;  add $t2, $t0, $t3\n  Seq B:  add $t0, $t1, $t2 ;  sub $t3, $t0, $t4\n  Seq C:  add $t0, $t1, $t2 ;  or  $t3, $t4, $t5\n\nWhich classification is completely correct?',
    code: `# Seq A: lw  $t0, 0($t1)   ;  add $t2, $t0, $t3
# Seq B: add $t0, $t1, $t2 ;  sub $t3, $t0, $t4
# Seq C: add $t0, $t1, $t2 ;  or  $t3, $t4, $t5`,
    language: 'mips',
    questionType: 'mcq',
    options: [
      'Seq A: Forwarding-only (0 stalls) | Seq B: Must stall (1 cycle) | Seq C: Hazard-free',
      'Seq A: Must stall (1 cycle + forwarding) | Seq B: Forwarding-only (0 stalls) | Seq C: Hazard-free',
      'Seq A: Must stall (1 cycle) | Seq B: Must stall (1 cycle) | Seq C: Forwarding-only',
      'Seq A: Hazard-free | Seq B: Forwarding-only (0 stalls) | Seq C: Must stall',
    ],
    answer: 1,
    modelAnswer:
      '• Seq A (`lw $t0` → `add $t2, $t0, $t3`): **Load-Use Data Hazard — MUST STALL 1 cycle** even with full forwarding. `lw` only finishes reading `$t0` at the end of MEM, which is too late for `add`’s EX stage in the next cycle without inserting 1 bubble (then MEM/WB → EX forwards `$t0`).\n• Seq B (`add $t0` → `sub $t3, $t0, $t4`): **EX-to-EX RAW Data Hazard — Forwarding-only (0 stalls).** `add` produces `$t0` at the end of EX, and `EX/MEM → EX` forwarding delivers it immediately to `sub`’s EX stage.\n• Seq C (`add $t0, $t1, $t2` → `or $t3, $t4, $t5`): **Hazard-Free (0 stalls, no forwarding needed).** The two instructions touch completely disjoint registers.',
    steps: [
      {
        title: 'Apply the Two-Question Data-Hazard Check',
        detail:
          'لو الأمر التاني مبيقرأش السجل المكتوب في الأول فالكود Hazard-Free زي Seq C. ولو بيقرأه فـ `lw` بعدها مباشرة بتحتاج `1 stall` زي Seq A، أما أمر ALU فبيتحل بالـ Forwarding بس زي Seq B.',
      },
    ],
    trap: 'الـ Forwarding بيشيل كل Stalls بين أوامر ALU المتتالية، لكنه مبيقدرش يلغي الـ `1 stall` بتاعة Load-Use لأن القراءة من Data Memory بتخلص آخر MEM.',
  },
  {
    id: 'tb-4-12',
    ref: 'Ex 4.12 / 4.13a',
    chapter: 4,
    section: '§4.7',
    topic: 'ch4-data-hazards',
    difficulty: 'medium',
    title: 'Dual-Source Forwarding & Hidden Load Distance (lw → add → sw)',
    whyImportant:
      'تمرين مهم في §4.7 بيدربك تلاحظ إن وجود `add` في النص فصل بين `lw` و `sw` فمفيش Load-Use Stall. وكمان علاقة WAR على `$6` مش Hazard.',
    prompt:
      'Consider the following 3-instruction MIPS sequence on a 5-stage pipeline (P&H 5th Ed Ex 4.12 / 4.13a):\n\n  I1: lw  $1, 40($6)\n  I2: add $6, $2, $2\n  I3: sw  $6, 50($1)\n\nHow many TOTAL clock cycles does this sequence take to finish with FULL hardware forwarding? (Also compare with the no-forwarding cycle count in the solution.)',
    code: `lw  $1, 40($6)
add $6, $2, $2
sw  $6, 50($1)`,
    language: 'mips',
    questionType: 'numeric',
    answer: 7,
    tolerance: 0,
    unit: 'cycles',
    expectFormat: 'decimal',
    diagnoseWrong: [
      {
        value: 9,
        tolerance: 0,
        message: 'القيمة `9 cycles` هي الناتج بدون Forwarding بسبب وجود 2 Stalls. المطلوب هنا مع Full Forwarding وهو `7 cycles`.',
      },
      {
        value: 8,
        tolerance: 0,
        message: 'حطيت Load-Use Stall بالغلط مع إن `add` واقفة في النص بين `lw` و `sw`. المسافة هنا 2 فالناتج `7 cycles` بدون أي Stall.',
      },
    ],
    modelAnswer:
      'Dependencies analysis:\n• `I1 → I2` on `$6`: **WAR (Write-After-Read)** anti-dependence (`I1` reads `$6` in CC2; `I2` writes `$6` in CC6) → NEVER a hazard in an in-order 5-stage pipeline.\n• `I1 → I3` on `$1`: RAW at distance 2 (separated by `I2`) → `I1` finishes MEM in CC4 and forwards `$1` via **`MEM/WB → EX`** to `I3` in CC5 (0 stalls).\n• `I2 → I3` on `$6`: RAW at distance 1 → `I2` finishes EX in CC4 and forwards `$6` via **`EX/MEM → EX`** to `I3` in CC5 (0 stalls).\n\nTotal Cycles:\n• **With Full Forwarding:** `3 + 4 + 0 stalls = 7 cycles` (`I1`: CC1–5, `I2`: CC2–6, `I3`: CC3–7).\n• **Without Forwarding (split-cycle RF):** `I3` must wait until `I2` writes `$6` in WB (CC6) → 2 `nop`/stall cycles (CC4, CC5) → `3 + 4 + 2 = 9 cycles`.',
    steps: [
      {
        title: 'Full-Forwarding Pipeline Diagram (7 Cycles, 0 Stalls)',
        detail: 'في CC5 بتستلم `sw` القيمتين معاً من `MEM/WB` ومن `EX/MEM` في نفس الدورة بدون أي Stall. أما بدون Forwarding فبنضيف 2 Stalls فيطلع الناتج `9 cycles`.',
        pipeline: {
          cycles: 7,
          highlightCycles: [5],
          forwards: [
            { fromRow: 0, fromCycle: 4, toRow: 2, toCycle: 5, label: 'MEM/WB ($1)' },
            { fromRow: 1, fromCycle: 4, toRow: 2, toCycle: 5, label: 'EX/MEM ($6)' },
          ],
          rows: [
            { instr: 'lw  $1, 40($6)', cells: ['IF', 'ID', 'EX', 'MEM', 'WB', '', ''] },
            { instr: 'add $6, $2, $2', cells: ['', 'IF', 'ID', 'EX', 'MEM', 'WB', ''], note: 'WAR on $6 (0 stalls)' },
            { instr: 'sw  $6, 50($1)', cells: ['', '', 'IF', 'ID', 'EX', 'MEM', 'WB'], note: 'Dual fwd CC5 → 7' },
          ],
        },
        latex: '\\text{Cycles}_{\\text{fwd}} = 3 + 4 + 0 = 7\\text{ cycles}, \\qquad \\text{Cycles}_{\\text{no-fwd}} = 3 + 4 + 2 = 9\\text{ cycles}',
      },
    ],
    trap: 'اتأكد دايماً إن المستهلك بعد `lw` جاي وراها مباشرة قبل ما تحط Load-Use Stall. وعلاقة WAR على `$6` بين الأول والتاني مبتعملش Stall في In-Order Pipeline.',
  },
  {
    id: 'tb-4-13b',
    ref: 'Ex 4.13b',
    chapter: 4,
    section: '§4.7',
    topic: 'ch4-data-hazards',
    difficulty: 'medium',
    title: 'Back-to-Back RAW Chain & Dependency Classification (RAW / WAR / WAW)',
    whyImportant:
      'بيختبر التفريق الدقيق بين RAW و WAR و WAW في تلات أوامر متشابكة وحساب عدد الدورات بدون Forwarding ومقارنتها مع Full Forwarding.',
    prompt:
      'Consider the following back-to-back MIPS sequence on a 5-stage pipeline with a split-cycle Register File (WB writes 1st half, ID reads 2nd half) and NO forwarding (P&H 5th Ed Ex 4.13b):\n\n  I1: or $1, $2, $3\n  I2: or $2, $1, $4\n  I3: or $1, $1, $2\n\nHow many TOTAL clock cycles does this sequence take WITHOUT forwarding? (The solution also classifies all RAW/WAR/WAW dependencies and compares with full forwarding = 7 cycles.)',
    code: `or $1, $2, $3
or $2, $1, $4
or $1, $1, $2`,
    language: 'mips',
    questionType: 'numeric',
    answer: 11,
    tolerance: 0,
    unit: 'cycles',
    expectFormat: 'decimal',
    diagnoseWrong: [
      {
        value: 7,
        tolerance: 0,
        message: 'القيمة `7 cycles` هي الناتج مع Full Forwarding. السؤال طالب عدد الدورات بدون Forwarding وهو `11 cycles` بـ 4 Stalls.',
      },
      {
        value: 9,
        tolerance: 0,
        message: 'عدّيت 2 Stalls بس بين الأول والتاني ونسيت الـ 2 Stalls بين التاني والتالت على `$2`. الإجمالي `11 cycles`.',
      },
      {
        value: 13,
        tolerance: 0,
        message: 'حسبت 3 Stalls لكل RAW ونسيت Split-Cycle Register File اللي بيقللهم لـ `2 stalls` بس لكل زوج فيطلع الناتج `11 cycles`.',
      },
    ],
    modelAnswer:
      '1. Complete Dependency Classification:\n   • `I1 → I2`: **RAW on `$1`** (true dependence — causes stall) + **WAR on `$2`** (anti-dependence — no stall).\n   • `I1 → I3`: **RAW on `$1`** + **WAW on `$1`** (output dependence — no stall in-order).\n   • `I2 → I3`: **RAW on `$2`** (true dependence — causes stall) + **WAR on `$1`** (no stall).\n\n2. Execution WITHOUT Forwarding (Split-Cycle RF: 2 stalls per back-to-back RAW):\n   • `I1`: CC1=IF, CC2=ID, CC3=EX, CC4=MEM, CC5=WB (writes `$1`).\n   • `I2`: RAW on `$1` → stalls CC3, CC4 (+2 stalls) → CC5=ID, CC6=EX, CC7=MEM, CC8=WB (writes `$2`).\n   • `I3`: RAW on `$2` → stalls CC6, CC7 (+2 stalls; `$1` already written in CC5) → CC8=ID, CC9=EX, CC10=MEM, **CC11=WB**.\n   • Total WITHOUT forwarding = `3 + 4 + 4 = 11 cycles`.\n\n3. Comparison WITH Full Forwarding: `I2` gets `$1` via `EX/MEM→EX` (CC4); `I3` gets `$1` via `MEM/WB→EX` & `$2` via `EX/MEM→EX` (CC5) → **7 cycles** (0 stalls, `11/7 = 1.57×` speedup).',
    steps: [
      {
        title: 'Classify All Dependencies (RAW vs WAR vs WAW)',
        detail: 'في In-Order 5-Stage Pipeline، تبعيات **RAW بس** هي اللي بتعمل Stalls. أما WAR و WAW فمبيعملوش أي Stall.',
        table: {
          headers: ['Pair', 'Register', 'Dependence Type', 'Causes Stall Without Fwd?'],
          rows: [
            ['I1 → I2', '$1', 'RAW (True)', 'YES (+2 stalls: CC3–4)'],
            ['I1 → I2', '$2', 'WAR (Anti)', 'NO'],
            ['I1 → I3', '$1', 'RAW & WAW', 'Already satisfied by CC5'],
            ['I2 → I3', '$2', 'RAW (True)', 'YES (+2 stalls: CC6–7)'],
            ['I2 → I3', '$1', 'WAR (Anti)', 'NO'],
          ],
        },
      },
      {
        title: 'Pipeline Diagram Without Forwarding (11 Cycles, 4 Stalls)',
        detail: 'بدون Forwarding كل زوج RAW متتالي بيقف `2 stalls` لحد ما القيمة تتكتب في WB. الإجمالي بيوصل لـ `11 cycles` مع Split-Cycle Register File.',
        pipeline: {
          cycles: 11,
          highlightCycles: [3, 4, 6, 7],
          rows: [
            { instr: 'or $1, $2, $3', cells: ['IF', 'ID', 'EX', 'MEM', 'WB', '', '', '', '', '', ''] },
            { instr: 'or $2, $1, $4', cells: ['', 'IF', 'stall', 'stall', 'ID', 'EX', 'MEM', 'WB', '', '', ''], note: '+2 stalls ($1)' },
            { instr: 'or $1, $1, $2', cells: ['', '', '', '', 'IF', 'stall', 'stall', 'ID', 'EX', 'MEM', 'WB'], note: '+2 stalls ($2)' },
          ],
        },
        latex: '\\text{Cycles}_{\\text{no-fwd}} = 3 + 4 + (2 + 2) = 11\\text{ cycles}',
      },
      {
        title: 'Comparison With Full Forwarding (7 Cycles, 0 Stalls)',
        detail: 'مع Full Forwarding بتستلم التعليمة التالتة قيمتها الأولى من `MEM/WB` والتانية من `EX/MEM` في `CC5`. التنفيذ بينزل لـ `7 cycles` بدون أي Stall.',
        pipeline: {
          cycles: 7,
          highlightCycles: [4, 5],
          forwards: [
            { fromRow: 0, fromCycle: 3, toRow: 1, toCycle: 4, label: '$1' },
            { fromRow: 0, fromCycle: 4, toRow: 2, toCycle: 5, label: '$1' },
            { fromRow: 1, fromCycle: 4, toRow: 2, toCycle: 5, label: '$2' },
          ],
          rows: [
            { instr: 'or $1, $2, $3', cells: ['IF', 'ID', 'EX', 'MEM', 'WB', '', ''] },
            { instr: 'or $2, $1, $4', cells: ['', 'IF', 'ID', 'EX', 'MEM', 'WB', ''] },
            { instr: 'or $1, $1, $2', cells: ['', '', 'IF', 'ID', 'EX', 'MEM', 'WB'], note: '0 stalls → 7' },
          ],
        },
        latex: '\\text{Cycles}_{\\text{fwd}} = 3 + 4 + 0 = 7\\text{ cycles}, \\qquad S = \\frac{11}{7} = 1.57\\times',
      },
    ],
    trap: 'في الأمر التالت `or $1, $1, $2` مفيش Double Hazard لأن الأمر التاني بيكتب `$2` مش `$1`. عشان كده القيمة الأولى بتيجي من `MEM/WB` والتانية من `EX/MEM` بكل هدوء.',
  },
  {
    id: 'tb-4-sched',
    ref: '§4.5 / §4.7 Code Scheduling',
    chapter: 4,
    section: '§4.7',
    topic: 'ch4-data-hazards',
    difficulty: 'medium',
    title: 'Compiler Code Scheduling to Eliminate Load-Use Stalls (a = b+e; c = b+f)',
    whyImportant:
      'المثال الرسمي في §4.5 و §4.7 اللي بيوريك إزاي الـ Compiler بيحرك تعليمة `lw` واحدة فيشيل Load-Use Stalls اللي حتى الـ Forwarding مبيقدرش يشيلها.',
    prompt:
      'Consider the classic P&H §4.5/§4.7 MIPS code for `a = b + e; c = b + f;` running on a 5-stage pipeline WITH full forwarding:\n\n  lw  $t1, 0($t0)    # b\n  lw  $t2, 4($t0)    # e\n  add $t3, $t1, $t2  # STALL 1 (load-use on $t2)\n  sw  $t3, 12($t0)   # a = b + e\n  lw  $t4, 8($t0)    # f\n  add $t5, $t1, $t4  # STALL 2 (load-use on $t4)\n  sw  $t5, 16($t0)   # c = b + f\n\nOriginally this 7-instruction sequence takes 13 cycles (2 load-use stalls). After optimal compiler code scheduling (reordering instructions without changing program semantics), how many TOTAL clock cycles does it take?',
    code: `lw  $t1, 0($t0)    # load b
lw  $t2, 4($t0)    # load e
add $t3, $t1, $t2  # STALL 1 on $t2
sw  $t3, 12($t0)   # store a
lw  $t4, 8($t0)    # load f
add $t5, $t1, $t4  # STALL 2 on $t4
sw  $t5, 16($t0)   # store c`,
    language: 'mips',
    questionType: 'numeric',
    answer: 11,
    tolerance: 0,
    unit: 'cycles',
    expectFormat: 'decimal',
    diagnoseWrong: [
      {
        value: 13,
        tolerance: 0,
        message: 'القيمة `13 cycles` هي زمن الكود الأصلي قبل الترتيب. رفع `lw $t4, 8($t0)` فوق بيشيل الـ 2 Stalls فينزل لـ `11 cycles`.',
      },
      {
        value: 12,
        tolerance: 0,
        message: 'شلت Stall واحد بس. رفع `lw $t4, 8($t0)` بعد `lw $t2` بيفصل الزوجين سوا فبيشيل الـ 2 Stalls وينزل لـ `11 cycles`.',
      },
      {
        value: 7,
        tolerance: 0,
        message: 'العدد 7 هو عدد التعليمات بس. متنساش زمن امتلاء الـ Pipeline وهو 4 دورات فيطلع `11 cycles`.',
      },
    ],
    modelAnswer:
      'Hoist `lw $t4, 8($t0)` right after `lw $t2, 4($t0)` (it reads memory offset 8, which does not alias with `a` at offset 12, and writes `$t4`, unused by `add $t3` or `sw $t3`):\n\n  1. lw  $t1, 0($t0)    # CC1..5\n  2. lw  $t2, 4($t0)    # CC2..6\n  3. lw  $t4, 8($t0)    # CC3..7  <-- HOISTED: separates lw $t2 from add $t3\n  4. add $t3, $t1, $t2  # CC4..8  (0 stalls: $t2 forwarded MEM/WB -> EX in CC6)\n  5. sw  $t3, 12($t0)   # CC5..9  (0 stalls: $t3 forwarded EX/MEM -> EX in CC7)\n  6. add $t5, $t1, $t4  # CC6..10 (0 stalls: $t4 written in CC7 1st half, read 2nd half)\n  7. sw  $t5, 16($t0)   # CC7..11 (0 stalls: $t5 forwarded EX/MEM -> EX in CC9)\n\nTotal = 7 + 4 + 0 stalls = 11 cycles (down from 13 cycles → 1.18× speedup purely from compiler scheduling).',
    modelCode: `lw  $t1, 0($t0)    # load b
lw  $t2, 4($t0)    # load e
lw  $t4, 8($t0)    # HOISTED: load f -> eliminates BOTH load-use stalls
add $t3, $t1, $t2  # a = b + e (0 stalls via MEM/WB -> EX forwarding)
sw  $t3, 12($t0)   # store a
add $t5, $t1, $t4  # c = b + f (0 stalls via split-cycle RF)
sw  $t5, 16($t0)   # store c`,
    modelLanguage: 'mips',
    steps: [
      {
        title: 'Before Scheduling — Two Load-Use Stalls (13 Cycles)',
        detail: 'النسخة الأصلية فيها Load-Use عند CC5 على `$t2` وتاني عند CC9 على `$t4`. النتيجة هي `13 cycles` مع وجود 2 Stalls.',
        pipeline: {
          cycles: 13,
          highlightCycles: [5, 9],
          forwards: [
            { fromRow: 1, fromCycle: 5, toRow: 2, toCycle: 6, label: '$t2' },
            { fromRow: 2, fromCycle: 6, toRow: 3, toCycle: 7, label: '$t3' },
            { fromRow: 4, fromCycle: 9, toRow: 5, toCycle: 10, label: '$t4' },
            { fromRow: 5, fromCycle: 10, toRow: 6, toCycle: 11, label: '$t5' },
          ],
          rows: [
            { instr: 'lw  $t1, 0($t0)', cells: ['IF', 'ID', 'EX', 'MEM', 'WB', '', '', '', '', '', '', '', ''] },
            { instr: 'lw  $t2, 4($t0)', cells: ['', 'IF', 'ID', 'EX', 'MEM', 'WB', '', '', '', '', '', '', ''] },
            { instr: 'add $t3, $t1, $t2', cells: ['', '', 'IF', 'ID', 'stall', 'EX', 'MEM', 'WB', '', '', '', '', ''], note: 'Stall 1 ($t2)' },
            { instr: 'sw  $t3, 12($t0)', cells: ['', '', '', 'IF', 'stall', 'ID', 'EX', 'MEM', 'WB', '', '', '', ''], note: 'Held' },
            { instr: 'lw  $t4, 8($t0)', cells: ['', '', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB', '', '', ''] },
            { instr: 'add $t5, $t1, $t4', cells: ['', '', '', '', '', '', 'IF', 'ID', 'stall', 'EX', 'MEM', 'WB', ''], note: 'Stall 2 ($t4)' },
            { instr: 'sw  $t5, 16($t0)', cells: ['', '', '', '', '', '', '', 'IF', 'stall', 'ID', 'EX', 'MEM', 'WB'], note: 'Done CC13' },
          ],
        },
        latex: '\\text{Cycles}_{\\text{orig}} = 7 + 4 + 2 = 13\\text{ cycles}',
      },
      {
        title: 'After Hoisting lw $t4, 8($t0) — Zero Stalls (11 Cycles)',
        detail: 'تحريك `lw $t4, 8($t0)` لسطر 3 بيفصل الزوجين مع بعض فيشيل الـ 2 Stalls مرة واحدة. الكود بينزل لـ `11 cycles` بـ Speedup يساوي `1.18×`.',
        pipeline: {
          cycles: 11,
          highlightCycles: [6],
          forwards: [
            { fromRow: 1, fromCycle: 5, toRow: 3, toCycle: 6, label: '$t2' },
            { fromRow: 3, fromCycle: 6, toRow: 4, toCycle: 7, label: '$t3' },
            { fromRow: 5, fromCycle: 8, toRow: 6, toCycle: 9, label: '$t5' },
          ],
          rows: [
            { instr: 'lw  $t1, 0($t0)', cells: ['IF', 'ID', 'EX', 'MEM', 'WB', '', '', '', '', '', ''] },
            { instr: 'lw  $t2, 4($t0)', cells: ['', 'IF', 'ID', 'EX', 'MEM', 'WB', '', '', '', '', ''] },
            { instr: 'lw  $t4, 8($t0)', cells: ['', '', 'IF', 'ID', 'EX', 'MEM', 'WB', '', '', '', ''], note: 'Hoisted up' },
            { instr: 'add $t3, $t1, $t2', cells: ['', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB', '', '', ''], note: '0 stalls' },
            { instr: 'sw  $t3, 12($t0)', cells: ['', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB', '', ''] },
            { instr: 'add $t5, $t1, $t4', cells: ['', '', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB', ''], note: 'RF 2nd half ($t4)' },
            { instr: 'sw  $t5, 16($t0)', cells: ['', '', '', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB'], note: 'Done CC11' },
          ],
        },
        latex: '\\text{Cycles}_{\\text{sched}} = 7 + 4 + 0 = 11\\text{ cycles}, \\qquad S = \\frac{13}{11} = 1.18\\times',
      },
    ],
    trap: 'قبل ما ترفع `lw` فوق `sw` اتأكد إن العنوانين مختلفين عشان مفيش Memory Aliasing. هنا العنوان `8($t0)` مختلف عن `12($t0)` فالنقل آمن تماماً.',
  },
  {
    id: 'tb-4-dbl',
    ref: '§4.7 Double Data Hazard (pp. 310–311)',
    chapter: 4,
    section: '§4.7',
    topic: 'ch4-data-hazards',
    difficulty: 'hard',
    title: 'Double Data Hazard Priority (EX/MEM vs MEM/WB) & $zero Guard',
    whyImportant:
      'بيختبر شرطين مهمين في معادلات Forwarding Unit في §4.7 وهما أولوية `EX/MEM` على `MEM/WB` في حالة Double Data Hazard ومنع الـ Forwarding لما السجل المستهدف يكون `$zero`.',
    prompt:
      'Consider two classic P&H §4.7 Forwarding Unit corner cases on a 5-stage pipelined MIPS processor with full forwarding:\n\n  Case 1 (Double Data Hazard):  add $1, $1, $2  ;  add $1, $1, $3  ;  add $1, $1, $4\n  Case 2 ($zero Destination):   add $0, $2, $3  ;  add $4, $0, $5\n\nWhich statement is 100% correct?',
    code: `# Case 1 (Double Data Hazard on $1):
add $1, $1, $2
add $1, $1, $3
add $1, $1, $4

# Case 2 ($zero destination guard):
add $0, $2, $3
add $4, $0, $5`,
    language: 'mips',
    questionType: 'mcq',
    options: [
      'Case 1 forwards from MEM/WB (ForwardA = 01) because instruction 1 finished earlier; Case 2 forwards $0 from EX/MEM.',
      'Case 1 stalls 1 cycle because two prior instructions write $1; Case 2 forwards $0 from EX/MEM (ForwardA = 10).',
      'Case 1 forwards from EX/MEM (ForwardA = 10, prioritizing the most recent value over MEM/WB); Case 2 does NOT forward (ForwardA = 00) because EX/MEM.RegisterRd != 0 blocks forwarding from $zero.',
      'Case 1 forwards from EX/MEM (ForwardA = 10); Case 2 forwards from EX/MEM (ForwardA = 10) so $4 receives the sum $2 + $3.',
    ],
    answer: 2,
    modelAnswer:
      '• Case 1 (Double Data Hazard, P&H §4.7 pp. 310–311): When instruction 3 (`add $1, $1, $4`) is in EX (CC5), BOTH `EX/MEM.RegisterRd == $1` (from instruction 2) AND `MEM/WB.RegisterRd == $1` (from instruction 1) match `ID/EX.RegisterRs ($1)`. We MUST forward from **`EX/MEM` (`ForwardA = 10`)** because instruction 2 computed the **most recent** value of `$1`. Therefore, the MEM forwarding condition explicitly guards against an active EX hazard: `!(EX/MEM.RegWrite && EX/MEM.RegisterRd != 0 && EX/MEM.RegisterRd == ID/EX.RegisterRs)`.\n\n• Case 2 (`$zero` Destination Guard, P&H §4.7 p. 307): Register `$0` (`$zero`) is hardwired to 0 in MIPS. Although `add $0, $2, $3` computes `$2 + $3` inside the ALU and places it in `EX/MEM`, forwarding it to `add $4, $0, $5` would illegally give `$4` a non-zero operand instead of 0. The check `EX/MEM.RegisterRd != 0` forces `ForwardA = 00` so `$0` stays 0.',
    steps: [
      {
        title: 'Case 1 — Double Data Hazard Pipeline Diagram (EX/MEM Beats MEM/WB)',
        detail: 'في CC5 بتكون القيمة القديمة لـ `$1` في `MEM/WB` والأحدث في `EX/MEM`. وحدة الـ Forwarding بتختار `ForwardA = 10` دايماً عشان تاخد القيمة الأحدث.',
        pipeline: {
          cycles: 7,
          highlightCycles: [5],
          forwards: [
            { fromRow: 0, fromCycle: 3, toRow: 1, toCycle: 4, label: 'EX→EX ($1)' },
            { fromRow: 1, fromCycle: 4, toRow: 2, toCycle: 5, label: 'EX→EX wins (10)' },
          ],
          rows: [
            { instr: 'add $1, $1, $2', cells: ['IF', 'ID', 'EX', 'MEM', 'WB', '', ''], note: 'Older $1 in MEM/WB' },
            { instr: 'add $1, $1, $3', cells: ['', 'IF', 'ID', 'EX', 'MEM', 'WB', ''], note: 'Newest $1 in EX/MEM' },
            { instr: 'add $1, $1, $4', cells: ['', '', 'IF', 'ID', 'EX', 'MEM', 'WB'], note: 'Takes EX/MEM (10)' },
          ],
        },
        latex: '\\text{Priority: } \\text{EX/MEM } (\\text{ForwardA}=10) \\;>\\; \\text{MEM/WB } (\\text{ForwardA}=01)',
      },
      {
        title: 'Case 2 — Corrected MEM Condition and the RegisterRd != 0 Guard',
        detail: 'شرط MEM Hazard بيستثني حالة وجود EX Hazard نشط على نفس السجل. وشرط `EX/MEM.RegisterRd != 0` بيمنع نقل نتيجة وهمية من سجل `$0` الثابت بصفر.',
        table: {
          headers: ['Forwarding Guard (§4.7)', 'Exact Condition', 'Why Needed'],
          rows: [
            ['EX Hazard Priority', '!(EX/MEM.RegWrite && EX/MEM.Rd != 0 && EX/MEM.Rd == ID/EX.Rs)', 'Prevents stale MEM/WB result from overriding newer EX/MEM result'],
            ['$zero Register Guard', 'EX/MEM.RegisterRd != 0 (and MEM/WB.RegisterRd != 0)', 'Keeps $0 hardwired to 0 even if an instruction targets $0'],
            ['RegWrite Guard', 'EX/MEM.RegWrite == 1 (and MEM/WB.RegWrite == 1)', 'Prevents sw or beq from falsely forwarding non-register outputs'],
          ],
        },
      },
    ],
    trap: 'متتلخبطش بين معادلة EX و MEM: في الكتاب ص 311 طبعة أولى فيه خطأ مطبعي كتب `!=` جوه النفي بدل التساوي. والصح إننا بننفي التساوي `==` عشان EX Hazard يكسب دايماً.',
  },
  {
    id: 'tb-4-02',
    ref: 'Ex 4.2 / §4.4',
    chapter: 4,
    section: '§4.4',
    topic: 'ch4-control',
    difficulty: 'medium',
    title: 'Single-Cycle Control Faults (Stuck-at-0) & Fig. 4.18 Control Word',
    whyImportant:
      'أهم تمرين في §4.4 لفهم وظيفة كل خط تحكم أزرق (Blue Control Signal): لو خط معين علّق عند `0` (Stuck-at-0)، أي تعليمات تتعطل بالضبط وأي تعليمات تكمل سليمة؟',
    prompt:
      'In the single-cycle MIPS processor (P&H 5th Ed §4.4 Fig. 4.17–4.18, Ex 4.2), suppose the `RegDst` control signal is permanently STUCK AT 0 due to a hardware fault. Which instruction class(es) from `{R-type, lw, sw, beq}` will FAIL to execute correctly?',
    questionType: 'mcq',
    options: [
      'Only `lw` fails because it loads data into a register.',
      'Only R-type instructions fail (they write their result into `rt` instead of `rd`); `lw`, `sw`, and `beq` still work correctly.',
      'Both R-type and `lw` fail because both write to the Register File.',
      'All four instruction classes fail because the ALU receives the wrong operand.',
    ],
    answer: 1,
    modelAnswer:
      'Only **R-type** instructions fail!\n• `RegDst` controls the 5-bit MUX selecting the Write Register number (`0 → rt [20:16]`, `1 → rd [15:11]`).\n• R-type requires `RegDst = 1` (writes to `rd`), so stuck-at-0 redirects its output into `rt`, corrupting the wrong register.\n• `lw` ALREADY requires `RegDst = 0` (writes to `rt`), so it is completely unaffected!\n• `sw` and `beq` have `RegWrite = 0` (`RegDst = X` don’t care), so they are completely unaffected!',
    steps: [
      {
        title: 'Inspect Fig. 4.18 Row by Row for RegDst',
        detail: 'جدول إشارات التحكم في Fig. 4.18 يثبت إن التعليمة الوحيدة اللي بتحتاج `RegDst = 1` هي R-type:',
        table: {
          headers: ['Instruction', 'Required RegDst', 'Required RegWrite', 'Affected by RegDst Stuck-at-0?'],
          rows: [
            ['R-type', '1 (rd)', '1', 'FAILS (writes into rt instead of rd)'],
            ['lw', '0 (rt)', '1', 'Works fine (needs 0 anyway)'],
            ['sw', 'X (don’t care)', '0', 'Works fine (does not write RF)'],
            ['beq', 'X (don’t care)', '0', 'Works fine (does not write RF)'],
          ],
        },
      },
    ],
    trap: 'متتلخبطش بين `RegDst` و `RegWrite`! لو `RegWrite` علّق عند 0 فـ R-type و `lw` الاتنين يفشلوا، لكن `RegDst = 0` يبوظ R-type بس!',
  },
  {
    id: 'tb-4-16',
    ref: 'Ex 4.16',
    chapter: 4,
    section: '§4.8',
    topic: 'ch4-control-hazards',
    difficulty: 'exam',
    title: '1-Bit vs. 2-Bit Branch Predictor Accuracy on Repeating Pattern (P&H Ex 4.16)',
    whyImportant:
      'تمرين الكتاب الكلاسيكي في §4.8 اللي بيقارن بالخطوات بين 1-Bit Predictor و 2-Bit Saturating Counter (Fig. 4.63) على نمط متكرر `T, NT, T, T, NT`.',
    prompt:
      'Consider a single branch whose actual outcomes repeat the 5-step pattern `T, NT, T, T, NT` indefinitely (P&H 5th Ed Ex 4.16). What is the STEADY-STATE prediction accuracy (%) of a 2-bit saturating counter predictor? (Compare with 1-bit = 20% and Always-Taken = 60% in the full solution.)',
    questionType: 'numeric',
    answer: 60,
    tolerance: 0.5,
    unit: '%',
    expectFormat: 'percent',
    diagnoseWrong: [
      {
        value: 20,
        tolerance: 0.5,
        message: '`20%` دي دقة الـ 1-bit predictor على نفس النمط! المطلوب هنا دقة الـ 2-bit predictor في الـ Steady-State وهي `60%`.',
      },
    ],
    modelAnswer:
      '• Always-Taken (Static): 3 Taken out of 5 → **60%**.\n• 1-Bit Predictor (steady state starting from NT): predicts `NT(✗)→T`, `T(✗)→NT`, `NT(✗)→T`, `T(✓)→T`, `T(✗)→NT` → only **1 / 5 = 20%**!\n• 2-Bit Saturating Counter (steady state starting from `10 = Weakly T`):\n  1. State `10` predicts T | Actual T → **✓** → `11`\n  2. State `11` predicts T | Actual NT → **✗** → `10`\n  3. State `10` predicts T | Actual T → **✓** → `11`\n  4. State `11` predicts T | Actual T → **✓** → `11`\n  5. State `11` predicts T | Actual NT → **✗** → `10` (repeats!)\n  Accuracy = **3 / 5 = 60%** (3× better than 1-bit!).',
    steps: [
      {
        title: 'Compare 1-Bit vs. 2-Bit State Transitions in Steady State',
        detail: 'في الـ 1-bit كل `NT` بيقلب التوقع فورًا فتغلط في `T` اللي بعده، بينما الـ 2-bit يصمد عند `10` ويكسب 3 من 5:',
        table: {
          headers: ['Step', 'Actual', '1-Bit Pred → Next', '1-Bit?', '2-Bit State → Next', '2-Bit?'],
          rows: [
            ['1', 'T', 'NT → T', '✗', '10 (T) → 11', '✓'],
            ['2', 'NT', 'T → NT', '✗', '11 (T) → 10', '✗'],
            ['3', 'T', 'NT → T', '✗', '10 (T) → 11', '✓'],
            ['4', 'T', 'T → T', '✓', '11 (T) → 11', '✓'],
            ['5', 'NT', 'T → NT', '✗', '11 (T) → 10', '✗'],
          ],
        },
        latex: '\\text{1-Bit} = \\frac{1}{5} = 20\\%, \\qquad \\text{2-Bit} = \\frac{3}{5} = 60\\%',
      },
    ],
    trap: 'خلي بالك لو بدأت من `00 (Strongly NT)` أول دورتين بيكونوا Warm-up فقط؛ المطلوب في Steady-State هو بعد استقرار العداد بين `10` و `11`.',
  },
  {
    id: 'tb-5-01',
    ref: 'Ex 5.1',
    chapter: 5,
    section: '§5.1 & §5.14',
    topic: 'ch5-matrix-locality',
    difficulty: 'easy',
    title: 'Temporal vs. Spatial Locality in C 2D Array Loops (P&H Ex 5.1)',
    whyImportant:
      'أول تمرين في Chapter 5 في كتاب P&H 5e ويربط مباشرة بمحاضرة د. أحمد موسى على Row-Major vs Column-Major وتكرار أسئلة الفاينل (2014 Q1, 2016 Q3, 2017 Q4).',
    prompt:
      'Consider a C program (row-major storage) executing:\n  for (I = 0; I < 8; I++)\n      for (J = 0; J < 8000; J++)\n          A[I][J] = B[I][0] + A[J][I];\n\nWhich statement correctly classifies the locality of `B[I][0]`, `A[I][J]`, and `A[J][I]` inside the inner `J` loop (P&H 5th Ed Ex 5.1)?',
    code: `for (int I = 0; I < 8; I++)
    for (int J = 0; J < 8000; J++)
        A[I][J] = B[I][0] + A[J][I];`,
    language: 'c',
    questionType: 'mcq',
    options: [
      'B[I][0]: spatial locality | A[I][J]: temporal locality | A[J][I]: unit-stride spatial locality',
      'B[I][0]: strong temporal locality (same address reused 8000 times) | A[I][J]: strong spatial locality (stride 1, row-major) | A[J][I]: poor spatial locality (column-major stride)',
      'All three references exhibit strong spatial locality because C stores all arrays contiguously.',
      'B[I][0] has poor locality because its column index is fixed at 0; A[J][I] has unit-stride locality.',
    ],
    answer: 1,
    modelAnswer:
      '• **`B[I][0]` → Strong Temporal Locality:** `I` does not change inside the inner `J` loop, so the exact same element `B[I][0]` is read 8,000 times in a row (kept hot in a register or L1 cache).\n• **`A[I][J]` → Strong Spatial Locality:** `J` is the rightmost (row-major) index, so consecutive iterations write adjacent memory words (`Stride = 1`), exploiting every word loaded in a cache block.\n• **`A[J][I]` → Poor Spatial Locality:** `J` varies in the row index while `I` is fixed, jumping across an entire row every iteration (Column-Major traversal in a Row-Major language!).',
    steps: [
      {
        title: 'Classify Each Array Access Inside the Inner J Loop',
        detail: 'نبص على مكان متغير الـ Inner Loop (`J`) جوه أقواس كل مصفوفة:',
        table: {
          headers: ['Reference', 'Role of Inner Index J', 'Memory Pattern', 'Locality Classification'],
          rows: [
            ['B[I][0]', 'Absent (constant during J)', 'Same address × 8000', 'Strong Temporal Locality'],
            ['A[I][J]', 'Rightmost index (Row-Major)', 'Stride = 1 (adjacent)', 'Strong Spatial Locality'],
            ['A[J][I]', 'Leftmost index (Col-Major)', 'Large row stride', 'Poor Spatial Locality (misses!)'],
          ],
        },
      },
    ],
    trap: 'متلخبطش بين C (Row-Major) و Fortran (Column-Major)! في C الـ Spatial Locality بتتحقق لما الفهرس الأيمن (`[...][J]`) هو اللي بيتغير في اللوب الداخلي.',
  },
  {
    id: 'tb-5-02',
    ref: '§5.2 Disk & DDR4',
    chapter: 5,
    section: '§5.2',
    topic: 'ch5-memory-tech',
    difficulty: 'medium',
    title: 'Magnetic Disk Total Access Time & DDR4-3200 Bandwidth (§5.2)',
    whyImportant:
      'يدربك على تطبيق معادلة زمن وصول القرص الصلب الكاملة (`Seek + 30000/RPM + Transfer + Controller`) من §5.2 صـ 381 ومقارنتها مع DRAM/DDR4.',
    prompt:
      'A 7,200 RPM magnetic disk has an average seek time of 4.0 ms, a controller overhead of 0.2 ms, and transfers a 64 KiB sector in 0.3 ms. What is the TOTAL average disk access time in milliseconds (ms)? (Round to 2 decimal places.)',
    questionType: 'numeric',
    answer: 8.67,
    tolerance: 0.06,
    unit: 'ms',
    expectFormat: 'decimal',
    diagnoseWrong: [
      {
        value: 12.83,
        tolerance: 0.1,
        message: 'حسبت زمن دورة كاملة (`8.33 ms`) بدل نصف دورة (`4.17 ms`)! الصح: `4.0 + 4.17 + 0.3 + 0.2 = 8.67 ms`.',
      },
      {
        value: 4.17,
        tolerance: 0.05,
        message: '`4.17 ms` ده متوسط الـ Rotational Latency فقط! اجمع عليه Seek (`4.0`) و Transfer (`0.3`) و Controller (`0.2`) يطلع `8.67 ms`.',
      },
    ],
    modelAnswer:
      '1. Average Rotational Latency = `30,000 / 7,200 = 4.167 ms` (0.5 revolution).\n2. Total Average Disk Access Time:\n   `T_disk = Seek (4.0) + Rot_avg (4.167) + Transfer (0.3) + Controller (0.2) = 8.667 ms ≈ 8.67 ms`.\nNotice that mechanical seek + rotation (`8.17 ms`) accounts for >94% of total disk latency — ~150,000× slower than a 55 ns DRAM access!',
    steps: [
      {
        title: 'Compute Rotational Latency and Sum All Four Components',
        detail: 'مجموع الأربع مكونات في معادلة §5.2 صـ 381:',
        latex: 'T_{\\text{disk}} = 4.0 + \\frac{30{,}000}{7200} + 0.3 + 0.2 = 4.0 + 4.167 + 0.3 + 0.2 = 8.67\\text{ ms}',
      },
    ],
    trap: 'متنساش إن متوسط الـ Rotational Latency يساوي **نصف دورة (`30,000 / RPM ms`)** وليس دورة كاملة!',
  },
]
