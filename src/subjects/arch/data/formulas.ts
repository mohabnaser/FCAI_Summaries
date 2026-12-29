import type { FormulaItem } from '../types'

export const FORMULAS: FormulaItem[] = [
  /* ==================== PERFORMANCE (CH 1) ==================== */
  {
    id: 'cpu-time',
    category: 'performance',
    chapter: 1,
    title: 'CPU Execution Time',
    titleEn: 'CPU Execution Time',
    latex: 'T_{CPU} = IC \\times CPI \\times T_c = \\frac{IC \\times CPI}{f}',
    variables: [
      { sym: 'IC', desc: 'Dynamic Instruction Count — عدد الـ Instructions اللي اتنفّذت فعلياً أثناء تشغيل البرنامج' },
      { sym: 'CPI', desc: 'Clock Cycles Per Instruction — متوسط عدد الـ Clock Cycles لكل Instruction' },
      { sym: 'T_c', desc: 'Clock Cycle Time — زمن الـ Clock Cycle الواحدة بالثواني (1 / f)' },
      { sym: 'f', desc: 'Clock Rate — تردد الساعة بالـ Hz (cycles/sec)' },
    ],
    whenToUse:
      'المعادلة الأم في كل مسائل الـ CPU Performance ومقارنة المعالجات والـ Compilers (ظهرت في Midterm 2026 Q4 و Final 2017 Q3 و Final 2013 Q3).',
    example: 'لو IC = 5×10⁹ و CPI = 1.5 و f = 2 GHz ← يبقى T = (5×10⁹ × 1.5) / (2×10⁹) = 3.75 s.',
    trap: 'تقليل Instruction Count (IC) لوحده مش بيضمن نفس نسبة الـ Speedup لو الـ CPI زاد (Midterm 2026 Q4: الـ IC قل 40% لكن الـ CPI زاد 40% فالـ Execution Time نزل 16% بس!).',
  },
  {
    id: 'cpu-ratio',
    category: 'performance',
    chapter: 1,
    title: 'Performance Ratio Equation',
    titleEn: 'Performance Ratio Equation',
    latex: '\\frac{T_{\\text{new}}}{T_{\\text{old}}} = \\frac{IC_{\\text{new}}}{IC_{\\text{old}}} \\times \\frac{CPI_{\\text{new}}}{CPI_{\\text{old}}} \\times \\frac{f_{\\text{old}}}{f_{\\text{new}}}',
    variables: [
      { sym: 'T_{new}/T_{old}', desc: 'Execution Time Ratio — نسبة الزمن الجديد للقديم (تقليل 30% معناه 0.70)' },
      { sym: 'IC_{new}/IC_{old}', desc: 'Instruction Count Ratio — نسبة الـ IC الجديد للقديم (تقليل 40% معناه 0.60)' },
      { sym: 'f_{old}/f_{new}', desc: 'Inverse Clock Rate Ratio — خلي بالك الـ Clock Rate عكسي (القديم في البسط والجديد في المقام)' },
    ],
    whenToUse:
      'لما المسألة تدّيك نسب مئوية للتغير في Execution Time أو IC أو CPI أو Clock Rate من غير أرقام مطلقة (زي Midterm 2026 Q4 و Final 2017 Q3c).',
    example: 'Midterm 2026 Q4: 16.8/20 = 0.60 × (CPI_new/CPI_old) ⇒ 0.84/0.60 = 1.40 (يعني CPI زاد +40%).',
    trap: 'التغير النسبي دايماً ضرب وقسمة مش طرح! وتقليل 30% معناه ×0.70 مش ×0.30.',
  },
  {
    id: 'weighted-cpi',
    category: 'performance',
    chapter: 1,
    title: 'Weighted Average CPI',
    titleEn: 'Weighted Average CPI',
    latex: 'CPI_{\\text{avg}} = \\sum_{i} \\left( CPI_i \\times \\frac{IC_i}{IC} \\right)',
    variables: [
      { sym: 'CPI_i', desc: 'Class CPI — عدد الـ Clock Cycles لكل Instruction من الـ Class رقم i' },
      { sym: 'IC_i / IC', desc: 'Instruction Mix Fraction — نسبة الـ Class رقم i من الـ Dynamic Instructions (مجموع النسب = 1)' },
    ],
    whenToUse: 'لما يديك جدول فيه Instruction Classes (زي ALU و Load/Store و Branch) ونسبة كل Class والـ CPI بتاعها (Ex 1.6).',
    example: 'مثال: 50% ALU(1) + 30% Load/Store(4) + 20% Branch(2) ← نضرب كل CPI في وزنه: 0.5 + 1.2 + 0.4 = 2.1.',
    trap: 'أوعى تحسب Arithmetic Mean (المتوسط الحسابي البسيط) زي (1+4+2)/3 = 2.33 — لازم تضرب كل CPI في نسبته (Weight)!',
  },
  {
    id: 'clock-cycles-ips',
    category: 'performance',
    chapter: 1,
    title: 'Clock Cycles & Instructions Per Second',
    titleEn: 'Clock Cycles & Instructions Per Second',
    latex: 'E_c = IC \\times CPI = f \\times T, \\qquad \\text{IPS} = \\frac{f}{CPI} = \\frac{1}{CPI} \\times f',
    variables: [
      { sym: 'E_c', desc: 'Total Clock Cycles — إجمالي الـ Clock Cycles للبرنامج (cycles/program)' },
      { sym: '\\text{IPS}', desc: 'Instructions Per Second — معدل تنفيذ الـ Instructions في الثانية (اتسمّت Ps في Final 2013 Q3)' },
    ],
    whenToUse: 'في مسائل حساب Clock Cycles و Dynamic Instructions و IPS (زي Final 2017 Q3a/b و Final 2013 Q3).',
    example: 'المعالج P2: f = 2.5 GHz و CPI = 1.0 ← IPS = 2.5×10⁹، وفي 10 s ينفّذ 25×10⁹ instructions.',
    trap: 'في Final 2013 Q3: Ps = (1/CPI) × CR (يعني IPC × Clock Rate) مش CPI × CR!',
  },
  {
    id: 'mips-rating',
    category: 'performance',
    chapter: 1,
    title: 'MIPS Rating (Millions of Instructions Per Second)',
    titleEn: 'MIPS Rating (Millions of Instructions Per Second)',
    latex: '\\text{MIPS} = \\frac{IC}{T \\times 10^6} = \\frac{f}{CPI \\times 10^6}',
    variables: [
      { sym: '10^6', desc: 'One Million (10⁶) — مليون مش مليار (10⁹)!' },
      { sym: 'f', desc: 'Clock Rate in Hz — التردد بالهرتز (مثلاً 3 GHz = 3 × 10⁹ Hz)' },
    ],
    whenToUse: 'لما تحسب MIPS Rating لمعالج، وافتكر عيوب MIPS الثلاثة في §1.10 (مبيقارنش بين ISAs مختلفة، بيتغير من برنامج لبرنامج، وممكن يناقض الـ Execution Time).',
    example: 'لو f = 3 GHz و CPI = 1.5 ← يبقى MIPS = (3×10⁹) / (1.5 × 10⁶) = 2,000 MIPS.',
    trap: 'المقام فيه 10⁶ (Million) مش 10⁹ (Billion)! قسمة 2×10⁹ على 10⁶ بتطلع 2,000 MIPS مش 2 MIPS!',
  },
  {
    id: 'speedup-percent',
    category: 'performance',
    chapter: 1,
    title: 'Speedup Factor vs % Speedup vs % Time Saved',
    titleEn: 'Speedup Factor vs % Speedup vs % Time Saved',
    latex: 'S = \\frac{T_{\\text{old}}}{T_{\\text{new}}}, \\qquad \\%\\text{Speedup} = (S - 1)\\times 100\\%, \\qquad \\%\\text{Time Saved} = \\left(1 - \\frac{1}{S}\\right)\\times 100\\%',
    variables: [
      { sym: 'S', desc: 'Speedup Factor — معامل التسريع (مثلاً 1.667×)' },
      { sym: '\\%\\text{Speedup}', desc: 'Percentage of Speedup — النسبة المئوية للزيادة في السرعة (1.667× ← أسرع بـ 66.7%)' },
      { sym: '\\%\\text{Time Saved}', desc: 'Percentage of Time Saved — نسبة الوقت اللي وفّرناه (1.667× ← توفير 40% من الوقت!)' },
    ],
    whenToUse: 'مهمة جداً عشان متقعش في أشهر فخ في Final 2009 Q1 (كان طالب % Speedup مش Speedup Factor ولا % Time Saved).',
    example: 'لو S = 1.667×: يبقى % Speedup = (1.667 − 1)×100 = 66.7% أسرع، بينما % Time Saved = (1 − 1/1.667)×100 = 40% وقت أقل!',
    trap: 'أوعى تلخبط بين التلاتة! "40% وقت أقل" (T_new = 0.6 T_old) بتعادل Speedup = 1.667× يعني "66.7% أسرع"!',
  },
  {
    id: 'spec-geomean',
    category: 'performance',
    chapter: 1,
    title: 'SPEC Geometric Mean & SPECpower',
    titleEn: 'SPEC Geometric Mean & SPECpower',
    latex: '\\text{SPEC} = \\sqrt[n]{\\prod_{i=1}^{n} \\frac{T_{\\text{ref},i}}{T_{\\text{exec},i}}}, \\qquad \\text{SPECpower} = \\frac{\\sum_{i=0}^{10} \\text{ssj\\_ops}_i}{\\sum_{i=0}^{10} \\text{power}_i}',
    variables: [
      { sym: 'T_{ref,i}/T_{exec,i}', desc: 'SPECratio — نسبة أداء البرنامج i مقارنةً بالـ Reference Machine' },
      { sym: 'n', desc: 'Number of Benchmarks — عدد برامج القياس في SPEC Suite' },
    ],
    whenToUse: 'لتلخيص نتائج SPEC CPU2006 Benchmarks (Ex 1.11) وحساب كفاءة طاقة السيرفرات في SPECpower_ssj2008 (Ex 1.12).',
    example: 'لو عندك 3 SPECratios هما 8 و 27 و 64: الـ Geometric Mean = (8×27×64)^(1/3) = 24 (مش الـ Arithmetic Mean اللي هو 33!).',
    trap: 'الـ Geometric Mean بيخلّي ترتيب الأجهزة مستقل عن اختيار الـ Reference Computer، عكس الـ Arithmetic Mean.',
  },

  /* ==================== AMDAHL'S LAW (CH 1) ==================== */
  {
    id: 'amdahl-law',
    category: 'amdahl',
    chapter: 1,
    title: "Amdahl's Law",
    titleEn: "Amdahl's Law",
    latex: 'S_{\\text{overall}} = \\frac{1}{(1 - f) + \\frac{f}{s}}, \\qquad T_{\\text{new}} = \\frac{T_{\\text{affected}}}{s} + T_{\\text{unaffected}}',
    variables: [
      { sym: 'f', desc: 'Enhanced / Parallelizable Fraction — نسبة الوقت الأصلي اللي نقدر نحسّنه أو نعمله Parallelization (0 ≤ f ≤ 1)' },
      { sym: '1 - f', desc: 'Sequential / Unaffected Fraction — الجزء اللي مبيتأثرش بالتحسين (ده عنق الزجاجة!)' },
      { sym: 's', desc: 'Local Speedup Factor — معامل تسريع الجزء المحسّن (أو عدد الـ Processors n)' },
    ],
    whenToUse: 'في مسائل Parallelization و IBM Blue Gene وتسريع جزء من الـ Processor زي Floating-Point (Final 2009 Q1، 2013 Q1، 2013 Q2، Ex 1.13/1.14).',
    example: 'لو f = 0.40 و n = 1024 ← يبقى S = 1 / (0.60 + 0.40/1024) = 1.6656× (يعني % Speedup = 66.56%).',
    trap: 'الـ f هي نسبة من الـ Execution Time القديم مش نسبة من عدد سطور الكود!',
  },
  {
    id: 'amdahl-ceiling',
    category: 'amdahl',
    chapter: 1,
    title: "Amdahl's Speedup Ceiling (s → ∞)",
    titleEn: "Amdahl's Speedup Ceiling (s → ∞)",
    latex: 'S_{\\max} = \\lim_{s \\to \\infty} S_{\\text{overall}} = \\frac{1}{1 - f}',
    variables: [
      { sym: '1 - f', desc: 'Sequential / Unaffected Fraction — الجزء غير المحسّن هو لوحده اللي بيحدد السقف المطلق!' },
    ],
    whenToUse: 'عشان تتأكد بسرعة من إجابتك وتكتشف الـ Impossible Targets رياضياً (Final 2013 Q1a، 2013 Q2، Ex 1.14).',
    example: 'لو f = 0.4 (يعني 60% Sequential): الـ Speedup Ceiling = 1 / (1 − 0.4) = 1 / 0.6 = 1.667× مهما زوّدت Processors! ولو f = 0.9: السقف = 1 / 0.1 = 10×.',
    trap: 'أوعى تقسم على f! لما f = 0.4، السقف هو 1/(1−0.4) = 1/0.6 = 1.667× (مش 1/0.4 = 2.5×)!',
  },

  /* ==================== POWER & WAFER YIELD (CH 1) ==================== */
  {
    id: 'dynamic-power',
    category: 'power-yield',
    chapter: 1,
    title: 'CMOS Dynamic Power & Task Energy',
    titleEn: 'CMOS Dynamic Power & Task Energy',
    latex: 'P_{\\text{dyn}} \\propto \\frac{1}{2} C V^2 f, \\qquad P_{\\text{total}} = P_{\\text{dyn}} + P_{\\text{static}}, \\qquad E = P \\times T',
    variables: [
      { sym: 'C', desc: 'Capacitive Load — السعة الكهربائية المكافئة' },
      { sym: 'V', desc: 'Supply Voltage — جهد التغذية (تأثيره تربيعي V²)' },
      { sym: 'f', desc: 'Frequency Switched — تردد التبديل / الساعة' },
      { sym: 'E', desc: 'Task Energy — الطاقة الكلية للمهمة بالـ Joules (Watts × Seconds)' },
    ],
    whenToUse: 'في مسائل خفض Supply Voltage والـ Clock Frequency (Ex 1.8) وشرح الـ Power Wall وسبب التحول لـ Multicore (§1.7).',
    example: 'خفض V بنسبة 20% (يعني 0.8 × V) ينزّل P_dyn لـ 0.8² = 0.64 (توفير 36%)، وخفض C و V و f بنسبة 15% يدي 0.85⁴ = 52.2%.',
    trap: 'الـ Energy (Joules) هي المقياس الأصح للبطارية والـ Data Centers مش الـ Power (Watts) لوحدها؛ وأوعى تنسى تربع V!',
  },
  {
    id: 'wafer-yield',
    category: 'power-yield',
    chapter: 1,
    title: 'Silicon Wafer Yield & Die Cost (P&H 5e §1.5)',
    titleEn: 'Silicon Wafer Yield & Die Cost (P&H 5e §1.5)',
    latex: '\\text{Cost/die} = \\frac{\\text{Cost/wafer}}{\\text{Dies/wafer} \\times \\text{Yield}}, \\quad \\text{Dies/wafer} \\approx \\frac{\\pi(d/2)^2}{\\text{Die area}}, \\quad \\text{Yield} = \\frac{1}{\\left(1 + \\frac{\\text{Defects/area} \\times \\text{Die area}}{2}\\right)^2}',
    variables: [
      { sym: 'd', desc: 'Wafer Diameter — قطر الـ Silicon Wafer الدائرية (اقسمه على 2 عشان تجيب الـ Radius r!)' },
      { sym: '\\text{Defects/area}', desc: 'Defect Density — كثافة العيوب في وحدة المساحة (زي defects/cm²)' },
      { sym: '\\text{Yield}', desc: 'Wafer Yield — نسبة الـ Good Dies السليمة الصالحة للعمل (بين 0 و 1)' },
    ],
    whenToUse: 'في مسائل تصنيع السيليكون وحساب Cost per Die والـ Yield (Ex 1.10 و §1.5 p. 28).',
    example: 'd = 15 cm، 84 dies، 0.020 defects/cm² ← Wafer Area = 176.71 cm²، Die Area = 2.104 cm²، Yield = 1/(1 + 0.02×2.104/2)² = 95.92%.',
    trap: 'فخّين مشهورين: (1) التعويض بالـ Diameter d بدل الـ Radius r = d/2 في πr²، (2) نسيان القسمة على 2 جوه قوس الـ Yield في P&H 5th Ed!',
  },

  /* ==================== SIGNED NUMBERS (CH 2) ==================== */
  {
    id: 'twos-complement',
    category: 'numbers',
    chapter: 2,
    title: "Two's Complement Range & Negation",
    titleEn: "Two's Complement Range & Negation",
    latex: '-2^{n-1} \\le x \\le 2^{n-1} - 1, \\qquad -x = (\\sim x) + 1',
    variables: [
      { sym: 'n', desc: 'Bit Width — عرض الكلمة بالـ Bits (32 في MIPS Registers، و 16 في حقل imm)' },
      { sym: '\\sim x', desc: 'Bitwise NOT — قلب كل الـ Bits (الـ 0 يبقى 1 والـ 1 يبقى 0)' },
    ],
    whenToUse: 'عند تحويل الأرقام السالبة والـ Negative Branch Offsets زي −4 في Midterm 2026 Q3 (0xFFFC) وكشف الـ Signed Overflow (Ex 2.12).',
    example: 'لـ n = 32: من −2,147,483,648 (0x80000000) لـ +2,147,483,647 (0x7FFFFFFF). ولـ n = 16: من −32,768 لـ +32,767.',
    trap: 'الـ Range مش متماثل (Asymmetric): في رقم سالب زيادة (−2^{n−1}) ملوش نظير موجب في نفس الـ Bit Width!',
  },
  {
    id: 'sign-vs-zero-ext',
    category: 'numbers',
    chapter: 2,
    title: 'Sign Extension vs Zero Extension',
    titleEn: 'Sign Extension vs Zero Extension',
    latex: '\\text{sext}(x_{16}) = \\underbrace{x_{15}\\cdots x_{15}}_{16\\text{ copies}} \\Vert x_{15:0}, \\qquad \\text{zext}(x_{16}) = 0^{16} \\Vert x_{15:0}',
    variables: [
      { sym: 'x_{15}', desc: 'Sign Bit (MSB) — بت الإشارة بتاع الـ 16-bit Immediate' },
    ],
    whenToUse: 'أوامر الحساب والـ Memory والـ Branch (`addi, addiu, slti, sltiu, lw, sw, ll, sc, beq, bne`) بتعمل Sign Extension؛ أما الـ Logical Immediate Instructions (`andi, ori, xori`) فبتعمل Zero Extension.',
    example: 'القيمة 0xFFFC (-4) بـ Sign Extension تبقى 0xFFFFFFFC؛ بينما في `ori $t1, $t1, 0xFFFC` تبقى 0x0000FFFC.',
    trap: 'حتى `addiu` و `sltiu` بيعملوا Sign Extension للـ Immediate (حرف u في `addiu` معناه بس إن مفيش Overflow Exception!).',
  },

  /* ==================== ADDRESSING & ARRAYS (CH 2) ==================== */
  {
    id: 'array-addressing',
    category: 'addressing',
    chapter: 2,
    title: 'Word Array & Pointer Addressing',
    titleEn: 'Word Array & Pointer Addressing',
    latex: '\\&A[i] = \\text{Base} + 4 \\times i, \\qquad \\&A[i+1] = \\&A[i] + 4, \\qquad p_{\\text{next}} = p + 4',
    variables: [
      { sym: '\\&A[i]', desc: 'Element Byte Address — عنوان العنصر A[i] في Memory (مش قيمته!)' },
      { sym: '4', desc: 'Word Size in Bytes — حجم الـ 32-bit int بالبايت في MIPS Byte-Addressed Memory' },
    ],
    whenToUse: 'في كل مسألة Arrays أو Pointers (في لغة C الأمر `p + 1` على `int *p` بيتترجم في MIPS لـ `p + 4` بايت؛ زي Midterm 2026 Q1a و Final 2011 Q1 و Final 2017 Q2).',
    example: 'العنصر الثالث هو A[2] ← الـ Byte Offset بتاعه = 4 × 2 = 8 bytes (`8($9)`). والعنصر اللي بعده في `z[i] = z[i+1]` بيبعد +4 bytes (`4($t1)`).',
    trap: 'فرّق كويس بين الـ Address `&A[i]` والقيمة `A[i]`! المعادلة صح على الـ Addresses (`&A[i+1] = &A[i] + 4`) مش على قيم العناصر!',
  },
  {
    id: 'branch-offset-target',
    category: 'addressing',
    chapter: 2,
    title: 'PC-Relative Branch Offset & Target',
    titleEn: 'PC-Relative Branch Offset & Target',
    latex: '\\text{imm} = \\frac{\\text{Target} - (PC + 4)}{4}, \\qquad \\text{Target} = (PC + 4) + (\\text{sext}(\\text{imm}) \\ll 2)',
    variables: [
      { sym: 'PC + 4', desc: 'Next Instruction Address — عنوان التعليمة اللي بعد الـ Branch مباشرةً (نقطة المرجع الإجبارية!)' },
      { sym: '\\text{imm}', desc: '16-bit Signed Word Offset — إزاحة بوحدة الـ Words (سالبة في Backward Branch وموجبة في Forward Branch)' },
    ],
    whenToUse: 'في كل مسألة Machine Code Encoding لـ `beq` و `bne` (Midterm 2026 Q3: imm = −4، Final 2017 Q1، Final 2011 Q2، Final 2009 Q5).',
    example: 'Midterm 2026 Q3: `again` عند 0x00400000 و `beq` عند 0x0040000C ← PC+4 = 0x00400010 ← imm = (0x00 − 0x10)/4 = −4 (0xFFFC).',
    trap: 'نسيان `(+4)` هيطلّعلك −3 بدل −4 في الـ Backward Branch، وهيطلّعلك +3 بدل +2 في الـ Forward Branch!',
  },
  {
    id: 'jump-pseudodirect',
    category: 'addressing',
    chapter: 2,
    title: 'Pseudodirect Jump Addressing (J-Format)',
    titleEn: 'Pseudodirect Jump Addressing (J-Format)',
    latex: '\\text{Target} = (PC + 4)_{31:28} \\Vert (\\text{address}_{26} \\ll 2), \\qquad \\text{address}_{26} = \\left(\\frac{\\text{Target}}{4}\\right) \\bmod 2^{26}',
    variables: [
      { sym: '(PC+4)_{31:28}', desc: 'Upper 4 Bits of PC+4 — أعلى 4 Bits من PC+4 (بتحدد الـ 256 MB Region)' },
      { sym: '\\text{address}_{26}', desc: '26-bit Jump Target Field — الـ 26 Bits المتخزنين في تعليمة j (بعد شيل أعلى 4 bits وآخر 2 bits 00)' },
    ],
    whenToUse: 'عند تشفير تعليمة `j Loop` في J-Format (Final 2017 Q2b: `0x00400034 >> 2 = 0x0010000D`، Final 2016 Q3c، Final 2011 Q2).',
    example: 'Loop2 عند 0x00400034: نشيل آخر 2 bits (÷4) ← 0x0010000D، مع op=2 (000010) ← 0x0810000D.',
    trap: 'تعليمة `j` متقدرش تنط برا نفس الـ 256 MB Region (اللي بتشترك في أعلى 4 bits من PC+4)! لو محتاج تنط أبعد بتستخدم `jr`.',
  },

  /* ==================== PIPELINING & HAZARDS (CH 4: §§4.5 & 4.7) ==================== */
  {
    id: 'f-pipe-clock',
    category: 'pipelining',
    chapter: 4,
    title: 'Single-Cycle vs Pipelined Clock & Speedup',
    titleEn: 'Single-Cycle vs Pipelined Clock & Speedup',
    latex: 'T_{\\text{single}} = \\sum_{i=1}^{k} T_i, \\quad T_{\\text{pipe}} = \\max_{i}(T_i), \\quad T_{\\text{pipe}}(n) = (k + n - 1)\\,T_{\\text{pipe}}, \\quad S_{\\text{steady}} = \\frac{T_{\\text{single}}}{T_{\\text{pipe}}}',
    variables: [
      { sym: 'T_i', desc: 'Stage Latency — زمن كل مرحلة من مراحل الـ Pipeline من IF لحد WB.' },
      { sym: 'T_{\\text{pipe}}', desc: 'Pipelined Clock Period — أبطأ مرحلة لوحدها هي اللي بتحدد زمن الساعة (وزمن التعليمة الواحدة L_pipe = k × T_pipe).' },
      { sym: 'S_{\\text{steady}}', desc: 'Steady-State Speedup — أقصى تسريع في الـ Throughput مع عدد كبير من التعليمات (ولـ n تعليمة: S(n) = n·T_single / ((k+n−1)·T_pipe)).' },
    ],
    whenToUse:
      'في مسائل مقارنة Single-Cycle و Pipelined وحساب زمن الساعة وأثر تقسيم أبطأ مرحلة في §4.5.',
    example:
      'لو المراحل 250 و 350 و 150 و 300 و 200 ps، يبقى Single-Cycle بياخد `1250 ps` و Pipelined بياخد `350 ps`، والتسريع 3.57× مش 5×.',
    trap: 'الـ Pipelining بيزوّد الـ Throughput لكنه مش بيقلل زمن التعليمة الواحدة؛ في المثال اللي فات تعليمة `lw` الواحدة بتاخد `1750 ps` أطول من `1250 ps`.',
  },
  {
    id: 'f-pipe-cycles',
    category: 'pipelining',
    chapter: 4,
    title: 'Total Pipelined Execution Cycles',
    titleEn: 'Total Pipelined Execution Cycles',
    latex: '\\text{Cycles} = N + (k - 1) + \\text{Stalls} = N + 4 + \\text{Stalls}',
    variables: [
      { sym: 'N', desc: 'Executed Instructions — عدد التعليمات اللي اتنفّذت فعلياً في الكود.' },
      { sym: 'k', desc: 'Pipeline Depth — عدد مراحل الـ Pipeline، وفي MIPS بيكون 5 مراحل يعني k − 1 = 4.' },
      { sym: '\\text{Stalls}', desc: 'Total Stall Cycles — مجموع دورات التوقف بسبب Data أو Structural أو Control Hazards.' },
    ],
    whenToUse:
      'لحساب العدد الدقيق لدورات الساعة لأي كود MIPS في الـ 5-Stage Pipeline ومراجعة جدول التوقيت في §4.5 و §4.7.',
    example:
      'كود فيه 5 تعليمات بياخد `14 cycles` قبل Forwarding بـ 5 stalls، وبعد Forwarding و Predict-Not-Taken بياخد `10 cycles` بـ stall واحدة.',
    trap: 'دايماً اجمع 4 دورات لملء وتفريغ الـ Pipeline؛ 3 تعليمات من غير Stalls بتاخد `7 cycles` مش `3 cycles`.',
  },
  {
    id: 'f-pipe-cpi',
    category: 'pipelining',
    chapter: 4,
    title: 'Effective Pipelined CPI (Load-Use & Branch Stalls)',
    titleEn: 'Effective Pipelined CPI (Load-Use & Branch Stalls)',
    latex: 'CPI_{\\text{eff}} = 1 + \\text{Stall Cycles per Instruction} = 1 + \\sum_{j} \\left( f_j \\times \\text{Penalty}_j \\right)',
    variables: [
      { sym: '1', desc: 'Ideal Pipelined CPI — الـ CPI المثالي للـ 5-Stage Pipeline من غير أي Hazards.' },
      { sym: 'f_j', desc: 'Hazard Frequency — نسبة التعليمات اللي بتسبب Stall من النوع j.' },
      { sym: '\\text{Penalty}_j', desc: 'Stall Penalty — عدد دورات التوقف لكل Hazard زي 1 cycle لـ Load-Use أو Stall-on-Branch.' },
    ],
    whenToUse:
      'لحساب متوسط الـ CPI الفعلي لبرنامج طويل فيه Load-Use Stalls في §4.7 أو Branch Stalls في §4.5.',
    example:
      'لو 10% من التعليمات فيها Load-Use Stall بدورة واحدة و 5% فيها Branch Stall بدورة واحدة، يبقى الـ CPI الفعلي 1 + 0.10 + 0.05 = 1.15.',
    trap: 'في Single-Issue Pipeline قيمة CPI الفعلي عمرها ما تقل عن 1، فمتنساش تجمع 1 على متوسط الـ Stalls.',
  },
  {
    id: 'f-fwd-cond',
    category: 'pipelining',
    chapter: 4,
    title: 'EX & MEM Forwarding Conditions (With $zero & Double-Hazard Guards)',
    titleEn: 'EX & MEM Forwarding Conditions (With $zero & Double-Hazard Guards)',
    latex: '\\begin{aligned} \\text{EX (10): } & \\text{EX/MEM.RegWrite} \\land (\\text{EX/MEM.Rd} \\neq 0) \\land (\\text{EX/MEM.Rd} = \\text{ID/EX.Rs (or Rt)}) \\\\ \\text{MEM (01): } & \\text{MEM/WB.RegWrite} \\land (\\text{MEM/WB.Rd} \\neq 0) \\land \\neg\\text{EX\\_Hazard(same reg)} \\land (\\text{MEM/WB.Rd} = \\text{ID/EX.Rs (or Rt)}) \\end{aligned}',
    variables: [
      { sym: '\\text{RegWrite}', desc: 'Write-Back Flag — يضمن إن التعليمة السابقة فعلاً بتكتب في Register مش `sw` أو `beq`.' },
      { sym: '\\text{Rd} \\neq 0', desc: '$zero Guard — يمنع Forwarding للـ Register `$zero` لأنه دايماً صفر.' },
      { sym: '\\neg\\text{EX\\_Hazard(same reg)}', desc: 'Double Hazard Guard (Per Operand!) — لو المرحلتين بيكتبوا نفس الـ Register المطلوب في نفس المدخل (`Rs` لـ ForwardA أو `Rt` لـ ForwardB)، قيمة `EX/MEM` الأحدث بتكسب بدون ما تعطل Forwarding للمدخل التاني.' },
    ],
    whenToUse:
      'لتحديد مسار Forwarding الصح بين `EX/MEM` بكود 10 و `MEM/WB` بكود 01 في §4.7 وتجنب أخطاء Double Data Hazard.',
    example:
      'في سلسلة أوامر بتكتب في `$1` ورا بعض، شرط أولوية EX بيخلي `ForwardA` يختار قيمة `EX/MEM` الأحدث بكود 10.',
    trap: 'نسيان شرط عدم تساوي `$0` بيبعت قيمة غلط بدل الصفر، ونسيان أولوية EX على MEM بيبوظ Double Data Hazard.',
  },
  {
    id: 'f-load-use',
    category: 'pipelining',
    chapter: 4,
    title: 'Load-Use Hazard Detection Unit Condition (ID Stage)',
    titleEn: 'Load-Use Hazard Detection Unit Condition (ID Stage)',
    latex: '\\text{Stall} \\iff \\text{ID/EX.MemRead} \\land \\big((\\text{ID/EX.Rt} = \\text{IF/ID.Rs}) \\lor (\\text{ID/EX.Rt} = \\text{IF/ID.Rt})\\big)',
    variables: [
      { sym: '\\text{ID/EX.MemRead}', desc: 'Load Indicator — بتكون 1 بس لما التعليمة اللي في مرحلة EX هي `lw`.' },
      { sym: '\\text{ID/EX.Rt}', desc: 'Load Destination — وجهة الكتابة بتاعة `lw` وهي حقل rt لأنها I-Format.' },
      { sym: '\\text{IF/ID.Rs/Rt}', desc: 'Consumer Sources — الـ Registers اللي التعليمة الجاية في مرحلة ID محتاجة تقرأهم.' },
    ],
    whenToUse:
      'للكشف المبكر في مرحلة ID عن Load-Use Data Hazard اللي Forwarding لوحده ميقدرش يحله في §4.7 وإدخال Bubble واحدة.',
    example:
      'لو `lw` بتكتب في `$2` والتعليمة اللي بعدها مباشرة بتقرأ `$2`، وحدة الكشف بتوقف `PC` و `IF/ID` دورة واحدة وتصفّر إشارات `ID/EX`.',
    trap: 'الكشف بيشتغل في مرحلة **ID** وبيقارن بـ `ID/EX.RegisterRt` مش Rd لأن `lw` هي I-Format.',
  },
  {
    id: 'f-ctrl-word',
    category: 'pipelining',
    chapter: 4,
    title: '9-Bit Main Control Word (P&H Fig. 4.18 · Midterm 2 Q2)',
    titleEn: '9-Bit Main Control Word (P&H Fig. 4.18)',
    latex: 'W_9 = [\\text{RegDst},\\; \\text{ALUSrc},\\; \\text{MemtoReg},\\; \\text{RegWrite},\\; \\text{MemRead},\\; \\text{MemWrite},\\; \\text{Branch},\\; \\text{ALUOp}_1,\\; \\text{ALUOp}_0]',
    variables: [
      { sym: '290_{10}', desc: 'R-type = 100100010₂ (RegDst=1, RegWrite=1, ALUOp=10) — سؤال Midterm 2 Q2.' },
      { sym: '240_{10}', desc: 'lw = 011110000₂ (ALUSrc=1, MemtoReg=1, RegWrite=1, MemRead=1, ALUOp=00).' },
      { sym: '136_{10} / 5_{10}', desc: 'sw = X1X001000₂ (with X=0 → 136₁₀); beq = X0X000101₂ (with X=0 → 5₁₀).' },
    ],
    whenToUse:
      'لفك أي رقم عشري أو ثنائي يمثل إشارات التحكم الـ 9 لمعالج MIPS Single-Cycle (P&H §4.4 p. 266 Fig. 4.18 وسؤال Midterm 2 Q2).',
    example:
      'الرقم `290 = 256 + 32 + 2 = 100100010₂` ← يعني `RegDst=1`, `RegWrite=1`, `ALUOp=10` ← إذن التعليمة هي **R-type**.',
    trap: 'احفظ ترتيب الـ 9 إشارات بالظبط من الشمال لليمين كما في Fig. 4.18 (البت رقم 8 هي `RegDst` وقيمتها `256` والبت 0 هي `ALUOp0` وقيمتها `1`).',
  },
  {
    id: 'f-branch-cpi',
    category: 'pipelining',
    chapter: 4,
    title: 'Branch Misprediction CPI Penalty (§4.8)',
    titleEn: 'Branch Misprediction CPI Penalty (§4.8)',
    latex: 'CPI_{\\text{eff}} = 1 + f_{\\text{branch}} \\times (1 - \\text{Accuracy}) \\times \\text{Penalty}_{\\text{flush}}',
    variables: [
      { sym: 'f_{\\text{branch}}', desc: 'Branch Frequency — نسبة تعليمات التفرع في البرنامج (عادةً ~15%–20%).' },
      { sym: '1 - \\text{Accuracy}', desc: 'Misprediction Rate — نسبة الأخطاء في التوقع (10% لتوقع بدقة 90%).' },
      { sym: '\\text{Penalty}_{\\text{flush}}', desc: 'Flush Penalty — 1 cycle عند حسم التفرع مبكرًا في ID، أو 3 cycles عند حسمه في MEM.' },
    ],
    whenToUse:
      'لحساب أثر توقع التفرع (Static أو 1-Bit أو 2-Bit Predictor) على متوسط الـ CPI الفعلي للـ Pipeline في §4.8.',
    example:
      'لو 20% من التعليمات branches ودقة 2-bit predictor هي 90% مع حسم في ID (`Penalty = 1`): `CPI = 1 + 0.20 × 0.10 × 1 = 1.02`.',
    trap: 'في حلقة من 10 لفات، الـ 1-bit predictor بيغلط مرتين (دقة 80%)، أما الـ 2-bit predictor فبيغلط مرة واحدة فقط عند الخروج (دقة 90%).',
  },

  /* ==================== MEMORY HIERARCHY & CACHE (CH 5: §§5.1, 5.2 & 5.14) ==================== */
  {
    id: 'f-amat',
    category: 'memory',
    chapter: 5,
    title: 'Average Memory Access Time (AMAT — §5.1)',
    titleEn: 'Average Memory Access Time (AMAT)',
    latex: '\\text{AMAT} = T_{\\text{hit}} + (\\text{Miss Rate} \\times \\text{Miss Penalty}), \\qquad \\text{Miss Rate} = 1 - \\text{Hit Rate}',
    variables: [
      { sym: 'T_{\\text{hit}}', desc: 'Hit Time — زمن الوصول لمستوى الكاش وفحص ما إذا كانت البيانات موجودة فيه.' },
      { sym: '\\text{Miss Rate}', desc: 'Fraction of accesses not found in the upper level (1 − Hit Rate).' },
      { sym: '\\text{Miss Penalty}', desc: 'الزمن الإضافي لجلب الـ Block من المستوى الأبطأ وتسليمه للمعالج.' },
    ],
    whenToUse:
      'لحساب متوسط زمن وصول الذاكرة الفعّال لهرمية ذاكرة من مستويين أو أكثر في §5.1 ومقارنة أثر تحسين Locality وتقليل Miss Rate.',
    example:
      'لو Hit Time = `1 ns` و Hit Rate = `96%` (يعني Miss Rate = `0.04`) و Miss Penalty = `50 ns` ← يبقى `AMAT = 1 + 0.04 × 50 = 3.0 ns`.',
    trap: 'اضرب الـ `Miss Penalty` في **Miss Rate** مش في Hit Rate! لو Hit Rate = 96% فـ Miss Rate = 0.04 مش 0.96.',
  },
  {
    id: 'f-disk-ddr',
    category: 'memory',
    chapter: 5,
    title: 'Magnetic Disk Access Time & DDR4 Bandwidth (§5.2)',
    titleEn: 'Magnetic Disk Access Time & DDR4 Bandwidth (§5.2)',
    latex: 'T_{\\text{disk}} = T_{\\text{seek}} + \\frac{30{,}000}{\\text{RPM}}\\;\\text{ms} + T_{\\text{transfer}} + T_{\\text{ctrl}}, \\qquad \\text{BW}_{\\text{DDR}} = 2 \\times f_{\\text{clock}} \\times \\text{Width}_{\\text{bytes}}',
    variables: [
      { sym: '30{,}000 / \\text{RPM}', desc: 'Average Rotational Latency — زمن نصف دورة بالمللي ثانية (`0.5 / (RPM/60) × 1000`).' },
      { sym: '2 \\times f_{\\text{clock}}', desc: 'Double Data Rate — نقل البيانات على الحافتين الصاعدة والهابطة للساعة (DDR4-3200 يعمل عند 1600 MHz!).' },
      { sym: '\\text{Width}_{\\text{bytes}}', desc: 'عرض قناة الـ DIMM = 8 bytes (64-bit) ← `3200 MT/s × 8 B = 25,600 MB/s = PC25600`.' },
    ],
    whenToUse:
      'لحساب زمن قراءة قطاع من Magnetic Disk (5400 / 7200 / 15000 RPM) وحساب عرض نطاق الذاكرة لـ DDR3/DDR4 في §5.2.',
    example:
      'قرص 7200 RPM: متوسط الدوران = `30,000 / 7200 = 4.17 ms`. وذاكرة DDR4-3200 (`f = 1600 MHz`): العرض = `3200 × 8 = 25,600 MB/s` (`PC25600`).',
    trap: 'متوسط Rotational Latency هو **نصف دورة (`0.5`)** مش دورة كاملة! و DDR4-3200 تردده الحقيقي `1600 MHz` مش `3200 MHz`.',
  },
  {
    id: 'f-cache-blocking',
    category: 'memory',
    chapter: 5,
    title: 'Cache Blocking (Tiling) Working-Set Rule (§5.14)',
    titleEn: 'Cache Blocking (Tiling) Working-Set Rule (§5.14)',
    latex: '3 \\times B^2 \\times \\text{sizeof}(\\text{elem}) \\le \\text{L1 Data Cache Size}',
    variables: [
      { sym: 'B', desc: 'BLOCKSIZE — طول ضلع المربع الفرعي (Submatrix B × B) في ضرب المصفوفات Blocked DGEMM.' },
      { sym: '3', desc: 'عدد المصفوفات الفرعية النشطة معًا داخل L1 Cache (`A_block`, `B_block`, `C_block`).' },
      { sym: '\\text{sizeof}(\\text{elem})', desc: 'حجم العنصر بالبايت (`8 bytes` لـ `double` في DGEMM، أو `4 bytes` لـ `int`/`float`).' },
    ],
    whenToUse:
      'لاختيار حجم الـ Tile المثالي `BLOCKSIZE` في ضرب المصفوفات (§5.14 pp. 475–478) بحيث تستوعب L1 Cache الثلاث مربعات بالكامل.',
    example:
      'في §5.14 (`double` = 8B، L1 = 32 KiB): اختيار `B = 32` يعطي `3 × 32² × 8 = 24,576 B = 24 KiB ≤ 32 KiB` ← أداء يقفز من `0.8` لـ `12.0 GFLOPS`!',
    trap: 'الـ 32 KiB هي `32 × 1024 = 32,768 bytes`. لو اخترت `B = 40` هيبقى `3 × 1600 × 8 = 38.4 KiB > 32 KiB` ويحصل Cache Thrashing!',
  },
]
