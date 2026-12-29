import type { Drill } from '../types'

export const DRILLS: Drill[] = [
  {
    id: 'drill-cpu-time',
    level: 'basic',
    topic: 'ch1-performance',
    title: 'CPU Execution Time Calculation',
    prompt:
      'A program executes 5 × 10⁹ instructions on a 2 GHz processor with an average CPI of 1.5. What is the CPU execution time (in seconds)?',
    given: ['IC = 5 × 10⁹ instructions', 'CPI = 1.5', 'f = 2 GHz = 2 × 10⁹ Hz'],
    answer: 3.75,
    tolerance: 0.02,
    unit: 's',
    expectFormat: 'decimal',
    diagnoseWrong: [
      {
        value: 7.5,
        tolerance: 0.05,
        message: '`7.5 × 10⁹` ده إجمالي الـ Clock Cycles! اقسمه على الـ Clock Rate (`2 GHz`) يطلع `3.75 s`.',
      },
      {
        value: 15,
        tolerance: 0.1,
        message: 'ضربت في الـ Clock Rate بدل ما تقسم عليه! الـ `f` في المقام: `T = (IC × CPI) / f = 3.75 s`.',
      },
    ],
    steps: [
      { title: '1. Write the CPU Execution Time Equation', detail: 'بنعوّض في الـ CPU Performance Equation الأساسية:', latex: 'T = \\frac{IC \\times CPI}{f}' },
      { title: '2. Cancel 10⁹ Against GHz and Evaluate', detail: 'قوة `10⁹` في البسط بتختصر مباشرةً مع `GHz` (`10⁹`) في المقام:', latex: 'T = \\frac{5 \\times 10^9 \\times 1.5}{2 \\times 10^9} = \\frac{7.5}{2} = 3.75\\text{ s}' },
    ],
    final: '3.75 seconds',
    verify: 'التحقق: 3.75 s × 2 GHz = 7.5 Gcycles = 5 Ginstr × 1.5 CPI ✓',
    shortcut: 'اختصر `10⁹` مع `GHz` في دماغك على طول: `(5 × 1.5) / 2 = 3.75 s`.',
    trap: 'خلي بالك من وحدة الـ Clock Rate: لو كانت `MHz` (`10⁶`) بدل `GHz` (`10⁹`) مش هتختصر مباشرة مع `10⁹`!',
  },
  {
    id: 'drill-cycles',
    level: 'basic',
    topic: 'ch1-performance',
    title: 'Total Clock Cycles (Gcycles)',
    prompt: 'A 3 GHz processor executes a program for 4 seconds. How many billion clock cycles (×10⁹ cycles / Gcycles) elapse?',
    given: ['f = 3 GHz = 3 × 10⁹ cycles/s', 'T = 4 s'],
    answer: 12,
    tolerance: 0.05,
    unit: 'Gcycles (×10⁹)',
    expectFormat: 'decimal',
    diagnoseWrong: [
      {
        value: 0.75,
        tolerance: 0.02,
        message: 'قسمت الـ Clock Rate على الـ Execution Time! الـ Clock Cycles = `f × T = 3 × 4 = 12 Gcycles`.',
      },
    ],
    steps: [
      { title: '1. Apply the Clock Cycles Formula', detail: 'إجمالي الـ Clock Cycles = `Clock Rate × Execution Time`:', latex: 'E_c = f \\times T = (3 \\times 10^9) \\times 4 = 12 \\times 10^9\\text{ cycles}' },
    ],
    final: '12 × 10⁹ cycles (12 Gcycles)',
    trap: 'وحدة `GHz` معناها `10⁹ cycles/sec` مش `10⁶`.',
  },
  {
    id: 'drill-ic',
    level: 'medium',
    topic: 'ch1-performance',
    title: 'Dynamic Instruction Count (IC from T, f, CPI)',
    prompt:
      'A 2.5 GHz processor runs a program in 2 seconds with an average CPI of 2.0. How many billion instructions (×10⁹) were executed?',
    given: ['f = 2.5 GHz', 'T = 2 s', 'CPI = 2.0'],
    answer: 2.5,
    tolerance: 0.05,
    unit: '×10⁹ instructions',
    expectFormat: 'decimal',
    diagnoseWrong: [
      {
        value: 10,
        tolerance: 0.1,
        message: 'ضربت الـ Clock Cycles (5 مليار) في CPI بدل ما تقسمها! `IC = Cycles / CPI = 5 / 2 = 2.5 × 10⁹`.',
      },
      {
        value: 5,
        tolerance: 0.05,
        message: '`5 × 10⁹` ده عدد الـ Clock Cycles! اقسم على `CPI = 2` عشان تجيب الـ Instruction Count = `2.5 × 10⁹`.',
      },
    ],
    steps: [
      { title: '1. Compute Total Clock Cycles, Then Divide by CPI', detail: 'الـ `Cycles = 2.5×10⁹ × 2 = 5×10⁹`، ونقسمها على `CPI`:', latex: 'IC = \\frac{f \\times T}{CPI} = \\frac{2.5 \\times 10^9 \\times 2}{2.0} = 2.5 \\times 10^9' },
    ],
    final: '2.5 × 10⁹ instructions',
    verify: 'التحقق: 2.5 Ginstr × 2 CPI / 2.5 GHz = 2.0 s ✓',
    trap: 'دايماً اقسم الـ Clock Cycles على `CPI` عشان تجيب `IC` وأوعى تضرب فيها!',
  },
  {
    id: 'drill-weighted-cpi',
    level: 'medium',
    topic: 'ch1-performance',
    title: 'Weighted Average CPI from Instruction Mix',
    prompt:
      'A program has the following dynamic instruction mix: 50% ALU (CPI = 1), 30% Load/Store (CPI = 4), and 20% Branches (CPI = 2). Compute the weighted average CPI.',
    given: ['ALU: 50%, CPI = 1', 'Load/Store: 30%, CPI = 4', 'Branch: 20%, CPI = 2'],
    answer: 2.1,
    tolerance: 0.02,
    unit: 'cycles/instr',
    expectFormat: 'decimal',
    diagnoseWrong: [
      {
        value: 2.33,
        tolerance: 0.05,
        message: 'ده الـ Arithmetic Mean البسيط `(1+4+2)/3 = 2.33`! لازم تضرب كل CPI في نسبته (Weight): `0.5(1) + 0.3(4) + 0.2(2) = 2.1`.',
      },
    ],
    steps: [
      { title: '1. Confirm Instruction Mix Sums to 100%', detail: 'بنطمن إن مجموع نسب الـ Instruction Mix = `1.00`: `0.50 + 0.30 + 0.20 = 1.00 ✓`.' },
      { title: '2. Compute Weighted Sum Across Instruction Classes', detail: 'الـ Weighted Average CPI:', latex: 'CPI_{\\text{avg}} = 0.50(1) + 0.30(4) + 0.20(2) = 0.50 + 1.20 + 0.40 = 2.1' },
    ],
    final: '2.1 cycles/instruction',
    trap: 'تجاهل الـ Weights واستخدام Arithmetic Mean بيضيّع المسألة بالكامل.',
  },
  {
    id: 'drill-required-clock',
    level: 'medium',
    topic: 'ch1-performance',
    title: 'Required Clock Rate for Target Execution Time',
    prompt:
      'A program with 6 × 10⁹ instructions and an average CPI of 2.0 must finish in 1.5 seconds. What clock rate (in GHz) is required?',
    given: ['IC = 6 × 10⁹', 'CPI = 2.0', 'Target T = 1.5 s'],
    answer: 8,
    tolerance: 0.05,
    unit: 'GHz',
    expectFormat: 'decimal',
    diagnoseWrong: [
      {
        value: 12,
        tolerance: 0.1,
        message: '`12 × 10⁹` ده عدد الـ Clock Cycles المطلوبة! اقسمها على الـ Target Execution Time (`1.5 s`) يطلع `8 GHz`.',
      },
    ],
    steps: [
      { title: '1. Compute Required Cycles & Divide by Target Time', detail: 'الـ `Cycles = 6×10⁹ × 2 = 12×10⁹`، وبعدها نقسم على `T = 1.5 s`:', latex: 'f = \\frac{IC \\times CPI}{T} = \\frac{12 \\times 10^9}{1.5} = 8 \\times 10^9\\text{ Hz} = 8\\text{ GHz}' },
    ],
    final: '8 GHz',
    verify: 'التحقق: (6×10⁹ × 2) / (8×10⁹) = 1.5 s ✓',
  },
  {
    id: 'drill-mips-fixed',
    level: 'exam',
    topic: 'ch1-benchmarks-pitfalls',
    title: 'MIPS Rating (Dividing by 10⁶, Not 10⁹)',
    prompt:
      'A 3 GHz processor has an average CPI of 1.5. What is its MIPS rating (Millions of Instructions Per Second)?',
    given: ['f = 3 GHz = 3 × 10⁹ Hz', 'CPI = 1.5'],
    answer: 2000,
    tolerance: 5,
    unit: 'MIPS',
    expectFormat: 'decimal',
    diagnoseWrong: [
      {
        value: 2,
        tolerance: 0.1,
        message: 'فخ المليار! قسمت على `10⁹` بدل `10⁶`! الـ MIPS Rating معناها "Million" instructions/sec، يعني `2 × 10⁹ / 10⁶ = 2,000 MIPS`!',
      },
      {
        value: 4500,
        tolerance: 20,
        message: 'ضربت في CPI بدل ما تقسم عليه! `MIPS = f / (CPI × 10⁶) = 3000 / 1.5 = 2,000 MIPS`.',
      },
    ],
    steps: [
      { title: '1. Apply the MIPS Rating Formula (10⁶ Denominator)', detail: 'بنحوّل `3 GHz` لـ `3 × 10⁹ Hz` ونقسم على `(CPI × 10⁶)`:', latex: '\\text{MIPS} = \\frac{f}{CPI \\times 10^6} = \\frac{3 \\times 10^9}{1.5 \\times 10^6} = \\frac{3000}{1.5} = 2{,}000\\text{ MIPS}' },
    ],
    final: '2,000 MIPS',
    shortcut: 'حوّل الـ Clock Rate من `GHz` لـ `MHz` (`×1000`) واقسم على `CPI` على طول: `3000 / 1.5 = 2000 MIPS`!',
    trap: 'أشهر غلطة: القسمة على `10⁹` وتطليع `2 MIPS` بدل `2,000 MIPS`! افتكر إن `M` في `MIPS` = Million = `10⁶`.',
    source: 'P&H 5th Ed §1.10 p.51',
  },
  {
    id: 'drill-speedup-vs-timesaved',
    level: 'basic',
    topic: 'ch1-performance',
    title: 'Speedup Factor vs % Time Saved',
    prompt: 'An optimization reduces a program’s execution time from 10 seconds to 4 seconds. What is the Speedup factor (S)?',
    given: ['T_old = 10 s', 'T_new = 4 s'],
    answer: 2.5,
    tolerance: 0.02,
    unit: '×',
    expectFormat: 'decimal',
    diagnoseWrong: [
      {
        value: 60,
        tolerance: 1,
        message: '`60%` دي الـ `% Time Saved = (10−4)/10`! المطلوب هنا الـ Speedup Factor `S = T_old / T_new = 10 / 4 = 2.5×`.',
      },
      {
        value: 0.4,
        tolerance: 0.02,
        message: 'قلبت الكسر (`T_new / T_old`)! الـ Speedup دايماً `T_old / T_new = 10 / 4 = 2.5×` (أكبر من 1 لما الأداء يتحسّن).',
      },
    ],
    steps: [
      { title: '1. Apply the Speedup Definition', detail: 'الـ Execution Time القديم على الجديد:', latex: 'S = \\frac{T_{\\text{old}}}{T_{\\text{new}}} = \\frac{10}{4} = 2.5\\times' },
    ],
    final: '2.5× speedup (i.e., 150% faster, or 60% time saved)',
    trap: 'توفير `60%` من الوقت (`% Time Saved`) بيعادل Speedup = `2.5×` (مش `1.6×`!).',
  },
  {
    id: 'drill-mid2026-q4',
    level: 'exam',
    topic: 'ch1-performance',
    title: 'Midterm 2026 Q4 Paradox: IC −40% → CPI +?',
    prompt:
      'A program runs in 20 seconds. Recompiling reduces its machine instruction count (IC) by 40%, and on the SAME computer it now runs in 16.8 seconds. By what PERCENTAGE did the average CPI increase?',
    given: ['T_old = 20 s, T_new = 16.8 s', 'IC_new = 0.60 × IC_old', 'Same computer (f constant)'],
    answer: 40,
    tolerance: 0.5,
    unit: '%',
    expectFormat: 'percent',
    diagnoseWrong: [
      {
        value: 1.4,
        tolerance: 0.05,
        message: '`1.40` ده الـ Ratio (`CPI_new / CPI_old`)! حوّله لـ Percentage Increase: `(1.40 − 1) × 100 = 40%`!',
      },
      {
        value: 16,
        tolerance: 0.5,
        message: '`16%` ده الانخفاض الكلي في Execution Time (`1 − 16.8/20`)! المطلوب هنا نسبة زيادة الـ CPI وهي `40%`.',
      },
      {
        value: 24,
        tolerance: 0.5,
        message: 'أوعى تطرح النسب (`40% − 16% = 24%`)! اقسم `0.84` على `0.60` تطلع `1.40` يعني الـ CPI زاد بنسبة `40%`.',
      },
    ],
    steps: [
      { title: '1. Set Up Execution Time Ratio (Same Machine → Constant Clock Rate)', detail: 'النسبة `16.8 / 20 = 0.84` والـ `Clock Rate` ثابت فبيتختصر:', latex: '\\frac{T_{\\text{new}}}{T_{\\text{old}}} = \\frac{IC_{\\text{new}}}{IC_{\\text{old}}} \\times \\frac{CPI_{\\text{new}}}{CPI_{\\text{old}}} \\implies 0.84 = 0.60 \\times \\frac{CPI_{\\text{new}}}{CPI_{\\text{old}}}' },
      { title: '2. Solve for CPI Percentage Increase', detail: 'نقسم `0.84` على `0.60`:', latex: '\\frac{CPI_{\\text{new}}}{CPI_{\\text{old}}} = \\frac{0.84}{0.60} = 1.40 \\implies \\Delta CPI = +40\\%' },
    ],
    final: 'CPI increased by 40%',
    verify: 'التحقق: 0.60 (IC) × 1.40 (CPI) = 0.84 ⇒ 0.84 × 20 s = 16.8 s ✓',
    trap: 'أوعى تطرح `40% − 16% = 24%`! العلاقة ضربية: `0.84 / 0.60 = 1.40` (`+40%`).',
    source: 'CS331 Midterm — Nov 14, 2026 — Q4',
  },
  {
    id: 'drill-2017-q3c',
    level: 'exam',
    topic: 'ch1-performance',
    title: 'Final 2017 Q3(c): −30% Time & +20% CPI Clock Rate Trade-Off',
    prompt:
      'A 3 GHz processor (P1) must reduce execution time by 30%, which causes its CPI to increase by 20% (same IC). What new clock rate (in GHz) is required?',
    given: ['f_old = 3 GHz', 'T_new = 0.70 × T_old', 'CPI_new = 1.20 × CPI_old', 'Same IC'],
    answer: 5.143,
    tolerance: 0.05,
    unit: 'GHz',
    expectFormat: 'decimal',
    diagnoseWrong: [
      {
        value: 1.714,
        tolerance: 0.02,
        message: '`1.7143` ده معامل زيادة الـ Clock Rate (`1.20 / 0.70`)! اضربه في `3 GHz` يطلع `5.143 GHz`.',
      },
      {
        value: 12,
        tolerance: 0.2,
        message: 'فخ 30%! تقليل 30% معناه `T_new = 0.70 T_old` مش `0.30`! الحل الصح = `(1.20 / 0.70) × 3 = 5.143 GHz`.',
      },
    ],
    steps: [
      { title: '1. Write the Performance Ratio (Constant IC)', detail: 'مع ثبات الـ Instruction Count (`IC`):', latex: '0.70 = 1.20 \\times \\frac{3}{f_{\\text{new}}}' },
      { title: '2. Solve for Required Clock Rate f_new', detail: 'نحسب `(1.20 × 3) / 0.70`:', latex: 'f_{\\text{new}} = \\frac{1.20 \\times 3}{0.70} = 5.143\\text{ GHz}' },
    ],
    final: '5.143 GHz (for P1; P2 = 4.286 GHz, P3 = 6.857 GHz)',
    verify: 'التحقق: 1.20 / (5.143 / 3) = 1.20 / 1.7143 = 0.70 ✓',
    trap: 'تقليل 30% يعني `×0.70`، وزيادة CPI بنسبة 20% يعني `×1.20` (مش `+0.20` cycle).',
    source: 'Final 2017 Q3(c) / P&H Ex 1.5(c)',
  },
  {
    id: 'drill-2009-q1-amdahl',
    level: 'exam',
    topic: 'ch1-amdahl',
    title: 'Final 2009 Q1: Blue Gene % Speedup (Amdahl’s Law)',
    prompt:
      '40% of a program is parallelizable and it runs on an IBM Blue Gene with 1024 processors. What is the maximum PERCENTAGE of speedup (%)?',
    given: ['f = 0.40 (sequential = 0.60)', 'n = 1024 processors'],
    answer: 66.56,
    tolerance: 0.25,
    unit: '%',
    expectFormat: 'percent',
    diagnoseWrong: [
      {
        value: 1.6656,
        tolerance: 0.02,
        message: 'ده الـ Speedup Factor `S` (`1.6656×`)! المطلوب الـ `% Speedup`: `(1.6656 − 1) × 100 = 66.56%`!',
      },
      {
        value: 166.56,
        tolerance: 1,
        message: 'نسيت تطرح 1 قبل الضرب في 100! الإجابة `66.56%` مش `166.56%`.',
      },
      {
        value: 40,
        tolerance: 0.5,
        message: '`40%` دي الـ `% Time Saved`؛ الـ `% Speedup` هي `(S − 1) × 100 = 66.56%`.',
      },
    ],
    steps: [
      { title: '1. Compute Speedup Factor S via Amdahl’s Law', detail: 'الـ Sequential Fraction هو `0.60`:', latex: 'S = \\frac{1}{0.60 + \\frac{0.40}{1024}} = 1.6656\\times' },
      { title: '2. Convert Speedup Factor to % Speedup', detail: 'نطرح `1` ونضرب في `100%`:', latex: '\\%\\text{Speedup} = (1.6656 - 1) \\times 100\\% = 66.56\\%' },
    ],
    final: '66.56% speedup (S = 1.6656×)',
    trap: 'أوعى تلخبط بين الـ Speedup Factor (`1.6656×`) والـ `% Speedup` (`66.56%`) والـ `% Time Saved` (`39.96%`).',
    source: 'Final 2009 Q1',
  },
  {
    id: 'drill-backwards-amdahl',
    level: 'challenge',
    topic: 'ch1-amdahl',
    title: 'Backwards Amdahl’s Law (Target Runtime → Required s_FP)',
    prompt:
      'A program runs in 250 s, of which 150 s is spent in floating-point (FP) operations. How fast (speedup factor s_FP) must we make FP operations to drop total runtime to 130 s?',
    given: ['T_old = 250 s', 'T_FP = 150 s', 'T_non-FP = 100 s', 'Target T_new = 130 s'],
    answer: 5,
    tolerance: 0.05,
    unit: '×',
    expectFormat: 'decimal',
    diagnoseWrong: [
      {
        value: 1.92,
        tolerance: 0.05,
        message: '`1.92×` ده الـ Overall Speedup (`250/130`)! المطلوب الـ Local Speedup لجزء الـ FP لوحده = `150 / (130 − 100) = 5×`.',
      },
    ],
    steps: [
      { title: '1. Apply Execution-Time Amdahl’s Law', detail: 'الـ `100 s` الـ Unaffected بتفضل ثابتة:', latex: '130 = \\frac{150}{s_{\\text{FP}}} + 100 \\implies \\frac{150}{s_{\\text{FP}}} = 30 \\implies s_{\\text{FP}} = 5\\times' },
    ],
    final: '5× speedup on FP operations',
    verify: 'التحقق: 150 / 5 + 100 = 30 + 100 = 130 s ✓',
    source: 'P&H 5th Ed §1.10 / Ex 1.13–1.14',
  },
  {
    id: 'drill-dynamic-power',
    level: 'medium',
    topic: 'ch1-power-multicore',
    title: 'Dynamic Power Voltage & Frequency Scaling (V² × f)',
    prompt:
      'A processor lowers its supply voltage V by 20% and lowers its clock frequency f by 25% (capacitive load C unchanged). What PERCENTAGE of the original dynamic power does it now consume?',
    given: ['C_new = C_old', 'V_new = 0.80 × V_old', 'f_new = 0.75 × f_old'],
    answer: 48,
    tolerance: 0.5,
    unit: '% of old power',
    expectFormat: 'percent',
    diagnoseWrong: [
      {
        value: 60,
        tolerance: 0.5,
        message: 'نسيت تربيع الـ Supply Voltage (`V²`)! حسبت `0.80 × 0.75 = 60%`، والصح `(0.80)² × 0.75 = 0.64 × 0.75 = 48%`!',
      },
      {
        value: 52,
        tolerance: 0.5,
        message: '`52%` دي نسبة الـ Power Saved (`100% − 48%`)! السؤال طالب نسبة الـ Dynamic Power المتبقية الجديدة = `48%`.',
      },
    ],
    steps: [
      { title: '1. Compute New-to-Old Dynamic Power Ratio', detail: 'الـ Dynamic Power (`P_dyn`) بتتناسب مع `V² × f`:', latex: '\\frac{P_{\\text{new}}}{P_{\\text{old}}} = (0.80)^2 \\times 0.75 = 0.64 \\times 0.75 = 0.48 = 48\\%' },
    ],
    final: '48% of original dynamic power (52% power saved!)',
    trap: 'دايماً ربّع نسبة الـ Supply Voltage (`V²`) قبل ما تضرب في نسبة الـ Clock Frequency (`f`)!',
    source: 'P&H 5th Ed §1.7',
  },
  {
    id: 'drill-wafer-yield',
    level: 'challenge',
    topic: 'ch1-ideas-chips',
    title: 'Silicon Wafer Yield Calculation (P&H Ex 1.10)',
    prompt:
      'A 15 cm diameter silicon wafer contains 84 dies and has a defect density of 0.020 defects/cm². Using the P&H 5th Ed yield formula, calculate the percentage yield (%).',
    given: ['Wafer diameter d = 15 cm (r = 7.5 cm)', 'Dies per wafer = 84', 'Defects = 0.020 defects/cm²'],
    answer: 95.92,
    tolerance: 0.3,
    unit: '%',
    expectFormat: 'percent',
    diagnoseWrong: [
      {
        value: 0.959,
        tolerance: 0.01,
        message: 'الرقم العشري `0.9592` صح تماماً! اضربه في 100 عشان يبقى Percentage = `95.92%`.',
      },
      {
        value: 92.1,
        tolerance: 0.5,
        message: 'نسيت القسمة على 2 جوه القوس في معادلة P&H 5th Ed: `1 / (1 + Defects × DieArea / 2)² = 95.92%`!',
      },
    ],
    steps: [
      { title: '1. Compute Wafer Area & Die Area', detail: 'الـ Radius `r = 15/2 = 7.5 cm`:', latex: '\\text{Die Area} = \\frac{\\pi (7.5)^2}{84} = \\frac{176.71}{84} = 2.104\\text{ cm}^2' },
      { title: '2. Apply the P&H 5th Ed Yield Formula', detail: 'بنعوّض في معادلة P&H 5th Ed §1.5:', latex: '\\text{Yield} = \\frac{1}{\\left(1 + \\frac{0.020 \\times 2.104}{2}\\right)^2} = \\frac{1}{(1.02104)^2} = 0.9592 = 95.92\\%' },
    ],
    final: '95.92%',
    trap: 'أوعى تعوّض بالـ Diameter (`15`) بدل الـ Radius (`7.5`)، وأوعى تنسى القسمة على `2` جوه قوس الـ Yield!',
    source: 'P&H 5th Ed Ex 1.10',
  },
  {
    id: 'drill-spec-geomean',
    level: 'medium',
    topic: 'ch1-benchmarks-pitfalls',
    title: 'SPEC Geometric Mean Score',
    prompt:
      'A computer achieves SPECratios of 8, 27, and 64 on three benchmark programs. What is its overall SPEC Geometric Mean score?',
    given: ['Ratio₁ = 8', 'Ratio₂ = 27', 'Ratio₃ = 64', 'n = 3'],
    answer: 24,
    tolerance: 0.1,
    unit: 'SPECratio',
    expectFormat: 'decimal',
    diagnoseWrong: [
      {
        value: 33,
        tolerance: 0.5,
        message: '`33` ده الـ Arithmetic Mean `(8+27+64)/3`! في SPEC بنستخدم الـ Geometric Mean = `(8×27×64)^(1/3) = 24`.',
      },
    ],
    steps: [
      { title: '1. Compute the Cube Root of the Product', detail: 'بما إن `8 = 2³` و `27 = 3³` و `64 = 4³`:', latex: '\\text{GeoMean} = \\sqrt[3]{8 \\times 27 \\times 64} = 2 \\times 3 \\times 4 = 24' },
    ],
    final: '24',
    trap: 'الـ Arithmetic Mean ممنوع في SPEC لأنه بيعتمد على اختيار الـ Reference Computer!',
    source: 'P&H 5th Ed §1.9 p.48',
  },

  /* ==================== CHAPTER 4 GRADED DRILLS (5 DRILLS) ==================== */
  {
    id: 'd-ch4-01',
    level: 'medium',
    topic: 'ch4-pipelining',
    title: 'P&H Ex 4.8: Unbalanced 5-Stage Pipelined Speedup',
    prompt:
      'A 5-stage pipeline has unbalanced stage latencies: IF = 250 ps, ID = 350 ps, EX = 150 ps, MEM = 300 ps, and WB = 200 ps. What is the steady-state speedup of pipelined execution over non-pipelined (single-cycle) execution?',
    given: ['IF = 250 ps, ID = 350 ps, EX = 150 ps', 'MEM = 300 ps, WB = 200 ps', 'Ideal steady-state CPI = 1'],
    answer: 3.57,
    tolerance: 0.05,
    unit: '×',
    expectFormat: 'decimal',
    diagnoseWrong: [
      {
        value: 5,
        tolerance: 0.05,
        message: 'فخ الـ Balanced Stages! الـ Speedup يساوي `5×` بس لما الـ 5 Stages تكون متساوية! هنا أبطأ Stage هي `ID = 350 ps` ← `S = 1250 / 350 = 3.57×`!',
      },
      {
        value: 350,
        tolerance: 2,
        message: '`350 ps` ده الـ Pipelined Clock Period (`max` stage)! اقسم الـ Single-Cycle Time (`1250 ps`) على `350 ps` يطلع `3.57×`.',
      },
      {
        value: 1750,
        tolerance: 5,
        message: '`1750 ps` (`5 × 350`) ده الـ Latency لتعليمة `lw` واحدة! المطلوب هنا الـ Steady-State Speedup = `1250 / 350 = 3.57×`.',
      },
    ],
    steps: [
      {
        title: '1. Compute Single-Cycle & Pipelined Clock Periods',
        detail: 'في Single-Cycle بنجمع كل الـ 5 Stages، وفي Pipelined بناخد أكبر Stage (`max`):',
        latex: 'T_{\\text{single}} = 250 + 350 + 150 + 300 + 200 = 1250\\text{ ps}, \\qquad T_{\\text{pipe}} = \\max = 350\\text{ ps}',
      },
      {
        title: '2. Compute Steady-State Speedup',
        detail: 'بنقسم `T_single` على `T_pipe`:',
        latex: 'S_{\\text{steady}} = \\frac{T_{\\text{single}}}{T_{\\text{pipe}}} = \\frac{1250}{350} = 3.571\\times \\approx 3.57\\times',
      },
    ],
    final: '3.57× steady-state speedup',
    verify: 'التحقق: 3.571 × 350 ps = 1250 ps ✓ (أقل من 5× بسبب عدم توازن المراحل)',
    shortcut: 'اجمع الـ 5 أرقام (`1250`) واقسم على أكبر رقم (`350`) على طول: `1250 / 350 = 3.57×`!',
    trap: 'أوعى تكتب `5×` تلقائياً بمجرد ما تشوف "5-stage pipeline"! الـ `5×` دي للـ Balanced Stages بس.',
    source: 'P&H 5th Ed Ex 4.8 (§4.5)',
  },
  {
    id: 'd-ch4-02',
    level: 'medium',
    topic: 'ch4-pipelining',
    title: 'P&H Ex 4.8.3: New Clock Period After Splitting Slowest Stage',
    prompt:
      'In the same 5-stage pipeline (IF = 250 ps, ID = 350 ps, EX = 150 ps, MEM = 300 ps, WB = 200 ps), we split the slowest stage (ID = 350 ps) into two equal 175 ps sub-stages (making a 6-stage pipeline). What is the NEW pipelined clock cycle time (in ps)?',
    given: ['Original stages: 250, 350, 150, 300, 200 ps', 'Split ID (350 ps) → ID1 (175 ps) + ID2 (175 ps)', 'New stages: 250, 175, 175, 150, 300, 200 ps'],
    answer: 300,
    tolerance: 1,
    unit: 'ps',
    expectFormat: 'decimal',
    diagnoseWrong: [
      {
        value: 175,
        tolerance: 1,
        message: 'فخ كلاسيكي! لما قسمنا `ID` لـ `175 ps`، لسه فيه مراحل أبطأ منها! الـ Clock Period دايماً بيساوي `max` كل المراحل، وأكبر مرحلة دلوقتي هي `MEM = 300 ps`!',
      },
      {
        value: 350,
        tolerance: 1,
        message: '`350 ps` كانت الساعة قبل تقسيم `ID`! بعد تقسيم `ID` لنصين (`175 ps`)، عنق الزجاجة الجديد بقى `MEM = 300 ps`.',
      },
      {
        value: 250,
        tolerance: 1,
        message: '`IF = 250 ps` أصغر من `MEM = 300 ps`! الـ Clock Period الجديد = `max(250, 175, 175, 150, 300, 200) = 300 ps`.',
      },
    ],
    steps: [
      {
        title: '1. Replace Slowest Stage (ID) With Its Two Halves',
        detail: 'المراحل الـ 6 الجديدة بقت: `IF = 250`, `ID1 = 175`, `ID2 = 175`, `EX = 150`, `MEM = 300`, `WB = 200 ps`.',
      },
      {
        title: '2. Take the Maximum Across All 6 Stages',
        detail: 'المرحلة `MEM = 300 ps` هي عنق الزجاجة الجديد (والـ Steady-State Speedup الجديد يبقى `1250 / 300 = 4.17×`):',
        latex: 'T_{\\text{pipe,new}} = \\max(250, 175, 175, 150, 300, 200) = 300\\text{ ps}',
      },
    ],
    final: '300 ps (new bottleneck = MEM; new speedup = 4.17×)',
    verify: 'التحقق: 300 ps ≥ كل الـ 6 مراحل (250, 175, 175, 150, 300, 200) ✓',
    shortcut: 'بعد ما تقسم أكبر رقم، شوف تاني أكبر رقم أصلاً (`MEM = 300 ps`) وقارنه بنص الكبير (`175 ps`) وخد الأكبر فيهم!',
    trap: 'تقسيم أبطأ مرحلة مبيقسمش زمن الساعة للنص غير لو باقي المراحل أقل من نصها!',
    source: 'P&H 5th Ed Ex 4.8.3 (§4.5)',
  },
  {
    id: 'd-ch4-03',
    level: 'exam',
    topic: 'ch4-data-hazards',
    title: 'Final 2009 Q4(b): Hardware Forwarding + Predict-NT Speedup',
    prompt:
      'In Final 2009 Q4 (`lw $3, 10($4); beq $3, $5, loop; sw $9, 0($7); addiu $9, $5, 9; loop: slt $1, $3, $5`), the unoptimized 5-stage pipeline takes 14 cycles when the branch is Not Taken (2 data stalls + 3 control stalls). With hardware forwarding (`MEM/WB -> EX`), a hazard detection unit (1 load-use stall), and Predict-Not-Taken (0 control stalls), it finishes in 10 cycles. What is the hardware speedup factor S?',
    given: ['Unoptimized Not-Taken cycles = 14 cycles', 'HW Forwarding + Predict-NT cycles = 10 cycles (5 + 4 + 1 load-use stall)', 'Same pipelined clock cycle time'],
    answer: 1.4,
    tolerance: 0.02,
    unit: '×',
    expectFormat: 'decimal',
    diagnoseWrong: [
      {
        value: 40,
        tolerance: 0.5,
        message: '40% دي نسبة الزيادة في السرعة؛ المطلوب هنا معامل التسريع S = 14 / 10 = 1.40×.',
      },
      {
        value: 1.56,
        tolerance: 0.03,
        message: 'القيمة 1.56× يعني نسيت الـ Load-Use Stall الإجبارية بين `lw` و `beq`؛ الإجمالي `10 cycles` مش `9 cycles`.',
      },
      {
        value: 0.71,
        tolerance: 0.03,
        message: 'قلبت الكسر وقسمت 10 على 14؛ الـ Speedup دايماً القديم على الجديد يعني 14 / 10 = 1.40×.',
      },
    ],
    steps: [
      {
        title: '1. Confirm Cycle Counts (Unoptimized vs Hardware Solutions)',
        detail: 'قبل الحلول الكود بياخد `14 cycles` بـ 2 data stalls و 3 control stalls. بعد Forwarding و Predict-Not-Taken بياخد `10 cycles` بـ load-use stall واحدة.',
      },
      {
        title: '2. Compute Hardware Speedup Factor',
        detail: 'بما إن زمن الساعة ثابت، الـ Speedup هو نسبة عدد الدورات مباشرةً:',
        latex: 'S_{\\text{HW}} = \\frac{\\text{Cycles}_{\\text{old}}}{\\text{Cycles}_{\\text{new}}} = \\frac{14}{10} = 1.40\\times \\quad (+40\\%\\text{ faster})',
      },
    ],
    final: '1.40× speedup (+40% faster)',
    verify: 'التحقق: 10 cycles × 1.40 = 14 cycles ✓',
    trap: 'حتى مع Full Forwarding، بتفضل Load-Use Stall واحدة إجبارية بين `lw` و `beq` فالكود ميقلش عن `10 cycles`.',
    source: 'Fall 2009 Final Q4(b) (§§4.5, 4.7)',
  },
  {
    id: 'd-ch4-04',
    level: 'exam',
    topic: 'ch4-data-hazards',
    title: 'Cycle Counting Without Forwarding (Split-Cycle Register File)',
    prompt:
      'A 5-stage MIPS pipeline has NO hardware forwarding, but uses a standard split-cycle Register File (writes in the first half of WB, reads in the second half of ID). How many total clock cycles does this 3-instruction sequence take?\n`add $t0, $s0, $s1`\n`sub $t1, $t0, $s2`\n`and $t2, $t1, $s3`',
    given: ['N = 3 instructions, k = 5 stages', 'No forwarding hardware', 'Split-cycle Register File: distance-1 RAW = 2 stalls'],
    answer: 11,
    tolerance: 0.05,
    unit: 'cycles',
    expectFormat: 'decimal',
    diagnoseWrong: [
      {
        value: 7,
        tolerance: 0.05,
        message: 'القيمة `7 cycles` هي الحل مع Full Forwarding؛ من غير Forwarding فيه 2 stalls لكل RAW hazard بمسافة 1.',
      },
      {
        value: 9,
        tolerance: 0.05,
        message: 'حسبت hazard واحدة بس على `$t0` ونسيت التانية بين `sub` و `and` على `$t1`؛ الإجمالي 4 stalls يعني `11 cycles`.',
      },
      {
        value: 13,
        tolerance: 0.05,
        message: 'حسبت 3 stalls لكل hazard بدل 2؛ بفضل Split-Cycle Register File القراءة والكتابة بتحصل في نفس الدورة فالتوقف دورتين بس.',
      },
    ],
    steps: [
      {
        title: '1. Identify Every Distance-1 RAW Data Hazard',
        detail: 'أمر `sub` بيقرأ `$t0` اللي بيكتبه `add` فبيحتاج 2 stalls، وأمر `and` بيقرأ `$t1` اللي بيكتبه `sub` فبيحتاج 2 stalls تانيين.',
      },
      {
        title: '2. Apply the Pipelined Cycle Count Formula',
        detail: 'مجموع الـ Stalls هو 4 دورات، وبنعوض في معادلة عدد الدورات الكلي:',
        latex: '\\text{Cycles} = N + (k - 1) + \\text{Stalls} = 3 + 4 + (2 + 2) = 11\\text{ cycles}',
      },
    ],
    final: '11 clock cycles (vs. 7 cycles with full forwarding)',
    verify: 'التحقق بالجدول: add ينتهي في CC5، و sub يقرأ في CC5 وينتهي في CC8، و and يقرأ في CC8 وينتهي في CC11 ✓',
    shortcut: 'من غير Forwarding مع Split-Cycle RF: كل مسافة 1 تدي 2 stalls، فهنا 3 + 4 + 2 + 2 = `11 cycles`.',
    trap: 'متنساش تجمع 4 دورات ملء وتفريغ الـ Pipeline، ومتنساش إن Split-Cycle RF بيخلي مسافة 1 تدي 2 stalls مش 3.',
    source: 'P&H 5th Ed §4.7',
  },
  {
    id: 'd-ch4-05',
    level: 'challenge',
    topic: 'ch4-data-hazards',
    title: 'P&H §4.5/§4.7: Load-Use Code Scheduling Cycle Count',
    prompt:
      'Consider the classic 7-instruction MIPS code (`lw $t1, 0($t0); lw $t2, 4($t0); add $t3, $t1, $t2; sw $t3, 12($t0); lw $t4, 8($t0); add $t5, $t1, $t4; sw $t5, 16($t0)`) running on a 5-stage pipeline with full hardware forwarding. Moving `lw $t4, 8($t0)` up right after `lw $t2, 4($t0)` eliminates both load-use stalls. How many total clock cycles does the SCHEDULED code take?',
    given: ['N = 7 instructions, k = 5 stages', 'Full hardware forwarding enabled', 'Unscheduled code = 13 cycles (2 load-use stalls)', 'Scheduled order: lw $t1, lw $t2, lw $t4, add $t3, sw $t3, add $t5, sw $t5'],
    answer: 11,
    tolerance: 0.05,
    unit: 'cycles',
    expectFormat: 'decimal',
    diagnoseWrong: [
      {
        value: 13,
        tolerance: 0.05,
        message: 'القيمة `13 cycles` دي قبل الترتيب؛ بعد ما نقلنا `lw $t4` اختفى الـ 2 load-use stalls وبقت `11 cycles`.',
      },
      {
        value: 7,
        tolerance: 0.05,
        message: 'نسيت تجمع 4 دورات ملء وتفريغ الـ Pipeline على عدد التعليمات؛ الناتج 7 + 4 = `11 cycles`.',
      },
      {
        value: 12,
        tolerance: 0.05,
        message: 'نقل `lw $t4` بيحمي `add $t3` وكمان يبعد `lw $t4` عن `add $t5`، يعني بيلغي الـ 2 stalls سوا وتبقى `11 cycles`.',
      },
    ],
    steps: [
      {
        title: '1. Verify Zero Remaining Load-Use Hazards After Reordering',
        detail: 'بعد نقل `lw $t4` بين `lw $t2` و `add $t3`، بقت المسافة بين كل `lw` والـ `add` بتاعتها دورتين أو أكتر فـ Forwarding يحلها من غير أي Stall.',
      },
      {
        title: '2. Compute Scheduled Total Cycles',
        detail: 'مع 0 stalls و 7 تعليمات في 5-Stage Pipeline:',
        latex: '\\text{Cycles}_{\\text{scheduled}} = N + (k - 1) + \\text{Stalls} = 7 + 4 + 0 = 11\\text{ cycles}',
      },
    ],
    final: '11 clock cycles (down from 13 cycles — 2 stalls eliminated)',
    verify: 'التحقق: أول تعليمة تنتهي في CC5، والتعليمة السابعة تبدأ IF في CC7 وتنتهي WB في CC11 ✓',
    shortcut: 'طالما مفيش ولا `lw` وراها مستخدم مباشر، يبقى الـ Stalls = 0 والإجمالي N + 4 = 7 + 4 = `11 cycles`.',
    trap: 'متخلطش بين عدد الدورات قبل الترتيب `13 cycles` وبعد الترتيب `11 cycles`، ولا تنسى جمع 4 لملء الـ Pipeline.',
    source: 'P&H 5th Ed §4.5 p. 281 & §4.7',
  },
  {
    id: 'd-ch4-06',
    level: 'exam',
    topic: 'ch4-control',
    title: '9-Bit Main Control Word Decimal Value for lw (Fig. 4.18 · Midterm 2 Q2 Style)',
    prompt:
      'Using P&H 5th Ed Fig. 4.18 (p. 266) bit order `[RegDst, ALUSrc, MemtoReg, RegWrite, MemRead, MemWrite, Branch, ALUOp1, ALUOp0]`, what is the UNSIGNED DECIMAL value of the 9-bit control word for a `lw` instruction?',
    given: [
      'Bit order (MSB→LSB): RegDst(256), ALUSrc(128), MemtoReg(64), RegWrite(32), MemRead(16), MemWrite(8), Branch(4), ALUOp1(2), ALUOp0(1)',
      'Reference (Midterm 2 Q2): R-type = 100100010₂ = 290₁₀',
    ],
    answer: 240,
    tolerance: 0,
    unit: '(decimal)',
    expectFormat: 'decimal',
    diagnoseWrong: [
      {
        value: 290,
        tolerance: 0,
        message: '`290` (`100100010₂`) دي كلمة التحكم لـ **R-type** (سؤال Midterm 2 Q2)! لـ `lw` عندنا `RegDst=0`, `ALUSrc=1`, `MemtoReg=1`, `RegWrite=1`, `MemRead=1` والباقي أصفار = `011110000₂ = 240`.',
      },
      {
        value: 496,
        tolerance: 0,
        message: 'حطيت `RegDst = 1` بالغلط! تعليمة `lw` هي I-Format بتكتب في `rt` إذن `RegDst = 0`، فالناتج `128 + 64 + 32 + 16 = 240`.',
      },
    ],
    steps: [
      {
        title: '1. Determine Each of the 9 Control Bits for lw',
        detail: 'في `lw`: الكتابة في `rt` (`RegDst=0`)، المدخل التاني immediate (`ALUSrc=1`)، البيانات من الذاكرة (`MemtoReg=1`)، نكتب سجل (`RegWrite=1`)، نقرأ ذاكرة (`MemRead=1`)، والـ ALU يجمع (`ALUOp=00`).',
      },
      {
        title: '2. Convert 011110000₂ to Decimal',
        detail: 'نجمع أوزان البتات اللي قيمتها `1`:',
        latex: '011110000_2 = 128 + 64 + 32 + 16 = 240_{10}',
      },
    ],
    final: '240 (binary 011110000₂)',
    verify: 'التحقق: 128 (ALUSrc) + 64 (MemtoReg) + 32 (RegWrite) + 16 (MemRead) = 240 ✓',
    trap: 'لا تنسَ إن `lw` بتكتب في `rt` (`RegDst = 0`) وإن `ALUOp = 00` (جمع لحساب الـ Base + Offset).',
    source: 'P&H 5th Ed Fig. 4.18 p. 266 / Dr. Moussa Midterm 2 Q2',
  },
  {
    id: 'd-ch4-07',
    level: 'exam',
    topic: 'ch4-control-hazards',
    title: 'P&H Ex 4.16: 2-Bit Branch Predictor Steady-State Accuracy',
    prompt:
      'A single branch repeats the 5-outcome pattern `T, NT, T, T, NT` infinitely (P&H 5th Ed Ex 4.16). What is the STEADY-STATE prediction accuracy (%) of a standard 2-bit saturating counter predictor (Fig. 4.63)?',
    given: [
      'Repeating pattern: T, NT, T, T, NT (length = 5)',
      'States: 00 (Strongly NT), 01 (Weakly NT), 10 (Weakly T), 11 (Strongly T)',
    ],
    answer: 60,
    tolerance: 0.5,
    unit: '%',
    expectFormat: 'percent',
    diagnoseWrong: [
      {
        value: 20,
        tolerance: 0.5,
        message: '`20%` دي دقة الـ **1-bit predictor** على نفس النمط (1 صح من 5)! الـ 2-bit predictor بيبقى في حالات Taken (`10`/`11`) طول الوقت فيجيب `3/5 = 60%`.',
      },
      {
        value: 80,
        tolerance: 0.5,
        message: 'النمط فيه `2 NT` كل دورة والـ 2-bit predictor بيستقر على توقع `T` دايماً فيغلط في المرتين الـ `NT` ← الدقة `3 / 5 = 60%`.',
      },
    ],
    steps: [
      {
        title: '1. Find the Steady-State Cycle of the 2-Bit Counter',
        detail: 'بعد التسخين يبدأ النمط من حالة `10 (Weakly T)`: عند `T→11 (✓)`, `NT→10 (✗)`, `T→11 (✓)`, `T→11 (✓)`, `NT→10 (✗)` — ورجعنا بالظبط لـ `10`!',
      },
      {
        title: '2. Compute Steady-State Accuracy',
        detail: '3 توقعات صحيحة من أصل 5 في كل دورة:',
        latex: '\\text{Accuracy}_{2\\text{-bit}} = \\frac{3}{5} \\times 100\\% = 60\\% \\quad (\\text{vs. } 20\\%\\text{ for 1-bit!})',
      },
    ],
    final: '60% (3 correct out of 5)',
    trap: 'لا تحسب الـ Warm-up من حالة `00` ضمن الـ Steady-State؛ في الـ Steady-State العداد بيتأرجح فقط بين `10` و `11` وبيجيب `60%` دايماً.',
    source: 'P&H 5th Ed Ex 4.16 (§4.8)',
  },

  /* ==================== CHAPTER 5 GRADED DRILLS (3 DRILLS) ==================== */
  {
    id: 'd-ch5-01',
    level: 'basic',
    topic: 'ch5-hierarchy-locality',
    title: 'Average Memory Access Time (AMAT — §5.1)',
    prompt:
      'An L1 cache has a Hit Time of 1 ns, a Hit Rate of 96%, and a Miss Penalty of 50 ns to main memory (DRAM). Calculate the Average Memory Access Time (AMAT) in nanoseconds.',
    given: ['Hit Time = 1 ns', 'Hit Rate = 96% → Miss Rate = 4% = 0.04', 'Miss Penalty = 50 ns'],
    answer: 3,
    tolerance: 0.05,
    unit: 'ns',
    expectFormat: 'decimal',
    diagnoseWrong: [
      {
        value: 49,
        tolerance: 0.5,
        message: 'ضربت الـ Miss Penalty في **Hit Rate** (`0.96 × 50`) بدل **Miss Rate** (`0.04 × 50`)! الصح: `1 + 0.04 × 50 = 3.0 ns`.',
      },
      {
        value: 2,
        tolerance: 0.05,
        message: '`2 ns` ده الـ `Miss Rate × Miss Penalty` فقط! لا تنسَ جمع `Hit Time = 1 ns` ← الإجمالي `3.0 ns`.',
      },
    ],
    steps: [
      {
        title: '1. Convert Hit Rate to Miss Rate',
        detail: '`Miss Rate = 1 − 0.96 = 0.04`.',
      },
      {
        title: '2. Apply the AMAT Formula',
        detail: 'نعوض مباشرة في معادلة AMAT:',
        latex: '\\text{AMAT} = 1 + (0.04 \\times 50) = 1 + 2 = 3.0\\text{ ns}',
      },
    ],
    final: '3.0 ns (16.7× faster than 50 ns DRAM alone!)',
    trap: 'أشهر غلطة هي التعويض بـ Hit Rate بدل Miss Rate أو نسيان إضافة Hit Time.',
    source: 'P&H 5th Ed §5.1',
  },
  {
    id: 'd-ch5-02',
    level: 'medium',
    topic: 'ch5-memory-tech',
    title: 'Magnetic Disk Average Rotational Latency (7200 RPM — §5.2)',
    prompt:
      'A desktop magnetic hard disk spins at 7,200 RPM. What is its average rotational latency in milliseconds (ms)? (Round to 2 decimal places.)',
    given: ['Spin speed = 7,200 RPM (120 revolutions/second)', 'Average rotational delay = 0.5 revolution'],
    answer: 4.17,
    tolerance: 0.05,
    unit: 'ms',
    expectFormat: 'decimal',
    diagnoseWrong: [
      {
        value: 8.33,
        tolerance: 0.1,
        message: '`8.33 ms` ده زمن **دورة كاملة (1 revolution)**! متوسط الـ Rotational Latency دايماً **نصف دورة** = `8.33 / 2 = 4.17 ms`.',
      },
    ],
    steps: [
      {
        title: '1. Apply the Half-Revolution Rotational Latency Formula',
        detail: 'نحسب زمن نصف دورة بالمللي ثانية:',
        latex: 'T_{\\text{rot,avg}} = \\frac{0.5}{7200 / 60} \\times 1000 = \\frac{30{,}000}{7200} = 4.167\\text{ ms} \\approx 4.17\\text{ ms}',
      },
    ],
    final: '4.17 ms',
    shortcut: 'احفظ الاختصار الذهبي: `30,000 / RPM` يعطيك متوسط الدوران مباشرةً بالمللي ثانية (`30,000 / 7200 = 4.17 ms`).',
    trap: 'لا تحسب زمن الدورة الكاملة (`60,000 / RPM`) — المطلوب دايماً **متوسط** الدوران وهو نصف دورة (`30,000 / RPM`).',
    source: 'P&H 5th Ed §5.2 p. 381',
  },
  {
    id: 'd-ch5-03',
    level: 'medium',
    topic: 'ch5-matrix-locality',
    title: 'Cache Blocking L1 Working Set Size (B = 32 · §5.14)',
    prompt:
      'In P&H §5.14 Blocked DGEMM (`double` = 8 bytes per element), we choose `BLOCKSIZE = 32` so three `B × B` submatrices (`A_block`, `B_block`, `C_block`) stay resident inside the 32 KiB L1 data cache simultaneously. What is the TOTAL memory footprint of these three submatrices in KiB (1 KiB = 1024 bytes)?',
    given: ['BLOCKSIZE B = 32', 'Element size = 8 bytes (double)', '3 submatrices: A_block, B_block, C_block'],
    answer: 24,
    tolerance: 0.1,
    unit: 'KiB',
    expectFormat: 'decimal',
    diagnoseWrong: [
      {
        value: 8,
        tolerance: 0.1,
        message: '`8 KiB` ده حجم **مصفوفة فرعية واحدة** (`32 × 32 × 8 B`)! في ضرب المصفوفات نحتاج الـ **3 مربعات** (`A, B, C`) معًا = `3 × 8 = 24 KiB`.',
      },
      {
        value: 12,
        tolerance: 0.1,
        message: '`12 KiB` لو كانت العناصر `4 bytes` (`float`/`int`)! في DGEMM العناصر `double` (`8 bytes`) ← `3 × 1024 × 8 / 1024 = 24 KiB`.',
      },
    ],
    steps: [
      {
        title: '1. Size of One B × B Submatrix of Doubles',
        detail: 'كل مربع `32 × 32` يحتوي `1,024` عنصر × `8 bytes` = `8,192 bytes = 8 KiB`.',
      },
      {
        title: '2. Multiply by 3 Active Submatrices (A, B, C)',
        detail: 'الثلاث مربعات معًا تستقر مرتاحة داخل الـ `32 KiB` L1 Cache:',
        latex: '\\text{Working Set} = 3 \\times 32^2 \\times 8\\text{ B} = 24{,}576\\text{ B} = 24\\text{ KiB} \\le 32\\text{ KiB}\\;\\checkmark',
      },
    ],
    final: '24 KiB (fits inside 32 KiB L1 data cache)',
    trap: 'لا تنسَ الضرب في 3 (مصفوفات A و B و C معًا) والتأكد من حجم العنصر (`8 B` لـ `double`).',
    source: 'P&H 5th Ed §5.14 p. 477',
  },
]
