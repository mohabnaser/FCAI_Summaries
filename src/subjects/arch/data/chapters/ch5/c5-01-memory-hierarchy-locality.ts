import type { Lesson } from '../../../types'

export const lessonC501: Lesson = {
  id: 'c5-01-memory-hierarchy-locality',
  chapter: 5,
  order: 1,
  title: 'Memory Hierarchy & The Principle of Locality (§5.1)',
  titleEn: 'Memory Hierarchy & The Principle of Locality (§5.1)',
  summary:
    'ليه بنبني الذاكرة في صورة هرمية (Memory Hierarchy) بدل ذاكرة واحدة؟ إزاي بنخلق وهم «ذاكرة عملاقة بسرعة الـ SRAM وبسعر القرص الصلب» باستغلال مبدأ القرب (**Temporal Locality** و **Spatial Locality**)، مصطلحات الـ **Block, Hit, Miss, Hit Time, Miss Penalty, Inclusion Property**، تمرين د. أحمد موسى (مليون نصف قطر × 5 دوال)، وحل أسئلة امتحانات الفاينل المتكررة (Final 2014 Q1 و Final 2016 Q3 و Final 2017 Q4).',
  minutes: 24,
  difficulty: 'exam',
  topic: 'ch5-hierarchy-locality',
  sections: [
    { section: '§5.1', pages: 'pp. 374–378', note: 'Introduction, Principle of Locality (Temporal & Spatial), Memory Hierarchy Terms (Fig. 5.1–5.3) & Inclusion Property' },
    { section: 'Dr. Moussa Lecture', pages: 'Ch 5 Lecture (43:12–59:55)', note: '8 Memory Design Dimensions & 1,000,000-Radii 5-Functions Loop-Fusion Exercise' },
  ],
  examBadges: ['Final 2014 Q1 (15m)', 'Final 2016 Q3 (10m)', 'Final 2017 Q4 (8m)', 'Dr. Moussa 1M-Radii Ex'],
  anchors: [
    { id: 'c501-map', label: 'Lesson Map' },
    { id: 'c501-illusion', label: 'The Large & Fast Illusion' },
    { id: 'c501-locality', label: 'Temporal vs. Spatial Locality' },
    { id: 'c501-terms', label: 'Hierarchy Terms & AMAT' },
    { id: 'c501-radii-ex', label: 'Dr. Moussa: 1M-Radii Exercise' },
    { id: 'c501-exam-code', label: 'Past Finals: Locality C Programs' },
  ],
  blocks: [
    {
      kind: 'mindmap',
      id: 'c501-map',
      title: 'Lesson Map: Memory Hierarchy & Principle of Locality (§5.1)',
      subtitle: 'Building the illusion of unlimited, ultra-fast memory at low cost per byte',
      root: {
        id: 'c501-root',
        label: 'Memory Hierarchy (§5.1)',
        sublabel: 'Large AND Fast Illusion',
        tone: 'emerald',
        children: [
          { id: 'c501-m1', label: '1. Why a Hierarchy?', sublabel: 'Bandwidth · Latency · Inclusion', tone: 'blue' },
          { id: 'c501-m2', label: '2. Principle of Locality', sublabel: 'Temporal (SW) · Spatial (HW Block)', tone: 'emerald' },
          { id: 'c501-m3', label: '3. Core Metrics', sublabel: 'Hit/Miss Rate · Hit Time · Penalty', tone: 'amber' },
          { id: 'c501-m4', label: '4. Exam Applications', sublabel: '1M-Radii Fusion · 2014/16/17 Finals', tone: 'violet' },
        ],
      },
    },

    /* ==================== PART 1: WHY MEMORY HIERARCHY ==================== */
    {
      kind: 'concept',
      id: 'c501-illusion',
      badge: '§5.1 · pp. 374–375 & Dr. Moussa Slides',
      title: 'The Core Illusion: Large AND Fast Memory at Low Cost',
      titleEn: 'The Core Illusion: Large AND Fast Memory at Low Cost',
      intuition:
        'كل مبرمج بيحلم بذاكرة حجمها لا نهائي وسرعتها فورية وسعرها رخيص — لكن الفيزياء بتقول العكس: الذاكرة السريعة (SRAM) غالية جدًا وصغيرة، والذاكرة الضخمة الرخيصة (DRAM / Disk) بطيئة جدًا! الحل المعماري هو **Memory Hierarchy**: نحط مستويات متعددة صغيرة وسريعة قرب المعالج، وكبيرة ورخيصة أبعد عنه، فندي المستخدم وهم ذاكرة عملاقة بسرعة أعلى مستوى وبسعر أدنى مستوى!',
      points: [
        '**الهدف (Goal):** مواكبة نهم الـ Pipeline للبيانات والتعليمات في كل Cycle بدون ما المعالج يقف مستني الذاكرة (توفير **Bandwidth** عالي من 1 إلى عدة words/cycle وتقليل **Latency** الفعّال).',
        '**خاصية الاحتواء (Inclusion Property — Fig. 5.1):** كل مستوى قريب من المعالج هو **مجموعة جزئية (Subset)** من المستوى اللي تحته (`Level i ⊆ Level i+1`)، وأدنى مستوى (القرص) بيحفظ كل البيانات. والنسخ دايمًا بيتم بين **مستويين متجاورين فقط** في المرة الواحدة.',
        '**الشفافية (Transparent vs. Visible):** الأنظمة اللي بندرسها في Chapter 5 بتبني هرمية **شفافة (Transparent)** — يعني المبرمج بيتعامل مع ذاكرة مسطحة عادية والهاردوير + نظام التشغيل بيديروا النقل بين المستويات تلقائيًا (مع ملاحظة إن المبرمج الشاطر اللي بيفهم الهرمية بيكتب كود أسرع 10×!).',
      ],
      keyTerms: [
        { term: 'Memory Hierarchy', meaning: 'تنظيم الذاكرة في عدة مستويات تزداد سعتها وزمن وصولها ويقل سعر البت فيها كلما ابتعدنا عن المعالج.' },
        { term: 'Inclusion Property', meaning: 'أي بيانات موجودة في المستوى الأعلى (`Level i`) تكون نسخة من بيانات موجودة أيضًا في المستوى الأدنى (`Level i+1`).' },
        { term: 'Bandwidth vs. Latency', meaning: 'الـ **Bandwidth** معدل توريد البيانات (words/cycle)، والـ **Latency** زمن الوصول لعنصر محدد.' },
      ],
    },
    {
      kind: 'diagram',
      variant: 'memory-hierarchy',
      title: 'Memory Hierarchy Pyramid & Two-Level Block Transfer Model (P&H Fig. 5.1 & 5.2)',
      caption: 'كلما صعدنا نحو المعالج زادت السرعة والسعر وقلّت السعة؛ والنقل بين أي مستويين متجاورين يتم بوحدة **Block (Line)** كاملة.',
    },

    /* ==================== PART 2: TEMPORAL VS SPATIAL LOCALITY ==================== */
    {
      kind: 'concept',
      id: 'c501-locality',
      badge: '§5.1 · pp. 374–375 (Core Principle)',
      title: 'The Principle of Locality: Temporal vs. Spatial Locality',
      titleEn: 'The Principle of Locality: Temporal vs. Spatial Locality',
      intuition:
        'الهرمية الذاكرية ماكانتش هتشتغل لحظة واحدة لو البرامج بتقرأ عناوين عشوائية في الذاكرة! سر نجاحها هو **Principle of Locality**: في أي لحظة زمنية، البرنامج بيستخدم جزء صغير جدًا من عناوينه، وبنمطين متوقعين تمامًا:',
      points: [
        '**1. Temporal Locality (القرب الزمني — Locality in Time):** لو استخدمت عنصر بيانات أو تعليمة دلوقتي، غالبًا هتستخدمه **تاني قريب جدًا** (زي متغيرات الـ Loop مثل `sum, i, j`، الدوال المساعدة المتكررة، وتعليمات جسم الـ Loop). **الهرمية بتستغله إزاي؟** بأنها تسيب العناصر المستخدمة مؤخرًا في المستوى الأعلى القريب من المعالج (**ومسؤولية استغلاله تقع بشكل كبير على المبرمج** في هيكلة الحلقات!).',
        '**2. Spatial Locality (القرب المكاني — Locality in Space):** لو قرأت عنوان معين، غالبًا هتقرأ **العناوين المجاورة له** فورًا (زي تنفيذ التعليمات المتتالية `PC, PC+4, PC+8` أو المرور المتتالي على عناصر مصفوفة `A[0], A[1], A[2]...`). **الهاردوير بيستغله إزاي؟** عند حدوث Miss بيجيب **Block كامل** (عدة كلمات متجاورة مع بعض) بدل كلمة واحدة فقط!',
        '**تشبيه الكتاب (Library Desk — p. 374):** الكتب اللي على مكتبك = **Cache** (صغيرة وسريعة)، رفوف المكتبة = **Main Memory** (ضخمة وأبطأ). إعادتك لقراءة نفس الكتاب اللي على مكتبك = **Temporal Locality**، وجلبك للكتاب المجاور له على نفس الرف في نفس المشوار = **Spatial Locality**!',
      ],
    },
    {
      kind: 'compare',
      title: 'Side-by-Side: Temporal Locality vs. Spatial Locality',
      left: {
        title: 'Temporal Locality (Time)',
        badge: 'Reuse Same Item Soon',
        tone: 'blue',
        items: [
          'إعادة استخدام **نفس العنوان** خلال فترة زمنية قصيرة.',
          'أمثلة في الكود: متغير التجميع `sum`، العدادات `i, j`، وتعليمات جسم الـ Loop.',
          'المستفيد: الاحتفاظ بالعنصر في المستوى الأعلى (Cache / Registers) بدل طرده.',
          'دور المبرمج (د. موسى): دمج العمليات على نفس العنصر قبل الانتقال للعنصر التالي (Loop Fusion).',
        ],
      },
      right: {
        title: 'Spatial Locality (Space)',
        badge: 'Use Nearby Addresses Soon',
        tone: 'emerald',
        items: [
          'الوصول إلى **عناوين متجاورة** في الذاكرة بعد قراءة عنوان معين.',
          'أمثلة في الكود: التعليمات المتسلسلة، والمرور على `a[i][j]` صفًا بصف (**Row-Major** في C).',
          'دور الهاردوير: جلب **Block / Cache Line كامل** عند الـ Miss فيخدم العناصر المجاورة كـ Hits.',
          'دور المبرمج: تجنّب القفز العشوائي أو العمودي (Stride-N) في المصفوفات.',
        ],
      },
    },

    /* ==================== PART 3: HIERARCHY TERMS & EFFECTIVE ACCESS TIME ==================== */
    {
      kind: 'concept',
      id: 'c501-terms',
      badge: '§5.1 · pp. 376–377 (Fig. 5.2)',
      title: 'Six Essential Memory Hierarchy Terms & Effective Access Time',
      titleEn: 'Block, Hit, Miss, Hit Rate, Hit Time & Miss Penalty',
      intuition:
        'في أي سؤال نظري أو مسألة حسابية على الـ Memory Hierarchy، دي الـ 6 مصطلحات الأساسية اللي لازم تفرق بينهم بدقة:',
      points: [
        '**Block (or Line):** أصغر وحدة معلومات تكون موجودة أو غير موجودة في المستوى الأعلى، وبتتنقل كاملة عند حدوث Miss.',
        '**Hit vs. Miss:** الـ **Hit** يعني البيانات المطلوبة موجودة في المستوى الأعلى؛ الـ **Miss** يعني مش موجودة فننزل للمستوى الأدنى نجيب الـ Block بتاعها.',
        '**Hit Rate & Miss Rate:** نسبة الوصولات اللي نجحت في المستوى الأعلى، والـ **Miss Rate = `1 − Hit Rate`**.',
        '**Hit Time:** الزمن الكلي للوصول للمستوى الأعلى **بما فيه زمن التحقق** هل الطلب Hit أم Miss! (دقيقة جدًا في أسئلة True/False).',
        '**Miss Penalty:** الزمن **الإضافي** لجلب الـ Block من المستوى الأدنى + نقله + وضعه في المستوى الأعلى + تسليمه للمعالج (وبديهي إن `Hit Time ≪ Miss Penalty`).',
      ],
    },
    {
      kind: 'formula',
      title: 'Average Memory Access Time (Effective Access Time — AMAT)',
      latex: '\\text{Miss Rate} = 1 - \\text{Hit Rate}, \\qquad \\text{AMAT} = \\text{Hit Time} + \\text{Miss Rate} \\times \\text{Miss Penalty}',
      meaning:
        'كل وصول للذاكرة بيدفع **Hit Time** أولًا (عشان يفحص هل البيانات في الكاش)، وفقط لو حصل **Miss** (بنسبة `Miss Rate`) بيدفع فوقه **Miss Penalty**! لذلك لو الـ Hit Rate عالي جدًا (مثل `98%`) بيقرب الـ AMAT من سرعة الـ SRAM رغم إن الـ Miss Penalty كبير!',
      variables: [
        { sym: '\\text{Hit Time}', desc: 'زمن فحص وقراءة المستوى الأعلى (مثل 1–2 ns لـ L1 SRAM)' },
        { sym: '\\text{Miss Rate}', desc: 'نسبة الإخفاق (`1 - Hit Rate`) بين 0 و 1' },
        { sym: '\\text{Miss Penalty}', desc: 'الزمن الإضافي لجلب الـ Block من المستوى الأدنى (مثل 60 ns من DRAM)' },
      ],
      trap: 'انتبه: الـ **Hit Time** يتضمن زمن تحديد هل الوصول Hit أم Miss — متضربش `Hit Time` في `Hit Rate` لأنك بتدفع زمن فحص الكاش في الحالتين (Hit و Miss)!',
    },

    /* ==================== PART 4: DR. MOUSSA'S 1M-RADII EXERCISE ==================== */
    {
      kind: 'example',
      id: 'c501-radii-ex',
      title: 'Dr. Ahmed Moussa Lecture Exercise: 1,000,000 Radii × 5 Geometry Formulas',
      source: 'Dr. Ahmed Moussa Ch 5 Lecture (57:00–58:55)',
      prompt:
        'Suppose you have an array `double r[1000000]` of 1,000,000 radii (`~8 MB`), and you must compute **5 values** for every radius: circle diameter, circle circumference, circle area, sphere surface area, and sphere volume. Compare:\n• **Design A (Separate Loops):** Call 5 separate functions, each looping over all 1,000,000 radii.\n• **Design B (Loop Fusion):** One loop computing all 5 formulas for `r[i]` before moving to `r[i+1]`.',
      steps: [
        {
          title: 'Compare Both C Implementations Side-by-Side',
          detail: 'في Design A كل دالة بتقرأ الـ `8 MB` كلها من الأول، فبمجرد ما الدالة الأولى توصل لآخر المصفوفة بيكون أولها اتطرد من L1/L2 Cache! أما في Design B فكل `r[i]` بيتقرأ مرة واحدة بس ويفضل سخن جوه Register / L1 Cache طول الـ 5 حسابات:',
          language: 'c',
          code: `// DESIGN A (POOR Temporal Locality — sweeps 8 MB five separate times!)
for (int i = 0; i < N; i++) diam[i]  = 2.0 * r[i];
for (int i = 0; i < N; i++) circ[i]  = 2.0 * PI * r[i];
for (int i = 0; i < N; i++) area[i]  = PI * r[i] * r[i];
for (int i = 0; i < N; i++) sArea[i] = 4.0 * PI * r[i] * r[i];
for (int i = 0; i < N; i++) vol[i]   = (4.0/3.0) * PI * r[i] * r[i] * r[i];

// DESIGN B (HIGH Temporal + Spatial Locality — single sweep, 5x fewer r[] reloads!)
for (int i = 0; i < N; i++) {
    double rad = r[i];              // Loaded ONCE into cache/register!
    double r2  = rad * rad;         // Temporal reuse immediately
    diam[i]  = 2.0 * rad;
    circ[i]  = 2.0 * PI * rad;
    area[i]  = PI * r2;
    sArea[i] = 4.0 * PI * r2;
    vol[i]   = (4.0/3.0) * PI * r2 * rad;
}`,
        },
        {
          title: 'Why Design B Wins Dramatically',
          detail:
            '1) **Temporal Locality (مسؤولية المبرمج):** `r[i]` اتستخدم 5 مرات متتالية وهو لسه في الـ Register / L1 Cache قبل ما يتطرد (توفير 80% من قراءات `r[]` من الـ RAM!).\n2) **Spatial Locality (مسؤولية الهاردوير):** المرور المتسلسل `i = 0, 1, 2...` بيستغل كل Cache Line بيتجاب للمصفوفة `r[]` بالكامل.\n3) **Loop Overhead أقل 5×:** عدد تعليمات الـ Branch والعداد `i++` نزل من `5,000,000` إلى `1,000,000` فقط!',
        },
      ],
      final: 'Design B (Loop Fusion) يجمع بين **Temporal Locality** (إعادة استخدام `r[i]` فورًا 5 مرات) و **Spatial Locality** (مسح متسلسل واحد) ويقلل قراءات `r[]` من الذاكرة إلى الخُمس.',
    },

    /* ==================== PART 5: PAST FINALS MODEL ANSWER ==================== */
    {
      kind: 'example',
      id: 'c501-exam-code',
      title: 'Past Finals Favorite: Writing a C Program Exploiting Both Localities',
      source: 'Final 2014 Q1 (15m) · Final 2016 Q3(a) (10m) · Final 2017 Q4 (8m)',
      prompt:
        'Write a clear C/C++ program that maximizes performance by exploiting the **Principle of Locality**, explicitly identify BOTH **Temporal Locality** and **Spatial Locality** in your code, and contrast it with a cache-unfriendly version.',
      steps: [
        {
          title: 'Model Exam Code (Row-Major 2D Matrix Sum vs. Column-Major)',
          detail: 'اكتب في ورقة الامتحان المثال الواضح ده وحدّد فيه النوعين بوضوح:',
          language: 'c',
          code: `#define N 1024
int A[N][N];

// FAST: Exploits BOTH Spatial & Temporal Locality
long sum_row_major(void) {
    long sum = 0;
    for (int i = 0; i < N; i++)
        for (int j = 0; j < N; j++)
            sum += A[i][j];   // Sequential addresses (+4 B) -> Spatial Locality
    return sum;               // sum, i, j & loop body reused -> Temporal Locality
}

// SLOW: Destroys Spatial Locality (Column-Major in C jumps N*4 = 4096 B each step!)
long sum_col_major(void) {
    long sum = 0;
    for (int j = 0; j < N; j++)
        for (int i = 0; i < N; i++)
            sum += A[i][j];   // Jumps across rows -> misses on almost every access!
    return sum;
}`,
        },
        {
          title: 'How to Score Full Marks on the Written Explanation',
          detail:
            '1) **Spatial Locality:** لأن لغة C تخزن المصفوفة الثنائية **Row-Major**، فالعناصر `A[i][0], A[i][1], A[i][2]...` متجاورة في الذاكرة؛ فأول Cache Miss يجلب **Block كامل** فتتحول القراءات التالية لنفس الصف إلى **Cache Hits** سريعة.\n2) **Temporal Locality:** المتغير `sum` والعدادان `i, j` وتعليمات جسم الـ Loop تُعاد قراءتها وتحديثها في كل دورة فتظل في الـ Registers / L1 Cache.\n3) **الربط بمعادلة الأداء (Ch 1):** خفض الـ **Miss Rate** يقلل الـ **AMAT** وبالتالي يقلل الـ **CPI** وزمن التنفيذ الكلي (`CPU Time = IC × CPI × Tc`)!',
        },
      ],
      final: 'المرور Row-Major (`i` خارجي، `j` داخلي) يحقق **Spatial Locality** (نفس الـ Block) + **Temporal Locality** (إعادة استخدام `sum, i, j` والـ Loop) ويخفض الـ Miss Rate والـ CPI بقوة.',
    },
    {
      kind: 'check',
      question: 'P&H §5.1 Check Yourself (p. 377): Which of these statements are generally TRUE?\n1. Memory hierarchies take advantage of temporal locality.\n2. On a read, the value returned depends on which blocks are in the cache.\n3. Most of the cost of the memory hierarchy is at the highest level.\n4. Most of the capacity of the memory hierarchy is at the lowest level.',
      answer: '**(1) و (4) فقط هما الصحيحتان!**\n• **(2) خطأ:** الكاش **شفاف (Transparent)** — قيمة القراءة الصحيحة لا تتغير أبدًا سواء كانت Hit أو Miss (السرعة فقط تتغير).\n• **(3) خطأ:** رغم إن سعر البت الواحد أعلى في الكاش، فإن حجم الكاش صغير جدًا؛ معظم التكلفة الإجمالية للذاكرة (أو السعة) تكون في الـ DRAM/Disk الأكبر بكثير (وفي الأنظمة الحقيقية معظم السعة دائمًا في أدنى مستوى — النقطة 4).',
      hint: 'هل نتيجة قراءة متغير في برنامجك تتغير لو الكاش فاضي ولا مليان؟',
    },
  ],
  keyTakeaways: [
    'الهدف من **Memory Hierarchy** تقديم وهم ذاكرة بسعة أدنى مستوى (الأرخص) وبسرعة أعلى مستوى (الأسرع)، مع تحقق **Inclusion Property** (`Level i ⊆ Level i+1`).',
    '**Temporal Locality** = إعادة استخدام نفس العنصر قريبًا (المبرمج يستغله بالـ Loop Fusion وإعادة الاستخدام)؛ **Spatial Locality** = استخدام العناوين المجاورة قريبًا (الهاردوير يستغله بجلب **Block كامل**).',
    'الـ **Hit Time** يشمل زمن التحقق من Hit/Miss، والـ **Miss Penalty** هو الزمن الإضافي لجلب الـ Block؛ ومعادلة متوسط زمن الوصول: `AMAT = Hit Time + Miss Rate × Miss Penalty`.',
    'في تمرين د. موسى (1M radii × 5 formulas): دمج الـ 5 معادلات في Loop واحدة (Loop Fusion) يمنع طرد المصفوفة من الكاش ويخفض قراءاتها للخُمس.',
  ],
  quiz: [
    {
      id: 'c5-01-q1',
      topic: 'ch5-hierarchy-locality',
      difficulty: 'easy',
      type: 'mcq',
      prompt: 'When a cache miss occurs, hardware transfers an entire contiguous **Block (Line)** of multiple words from the lower level into the cache instead of only the single requested word. Which locality principle does this directly exploit?',
      options: [
        'Temporal locality',
        'Spatial locality',
        'Instruction-level parallelism',
        'Branch prediction',
      ],
      answer: 'Spatial locality',
      explanation: 'جلب **Block كامل** من كلمات متجاورة يستغل **Spatial Locality** (احتمال طلب العناوين المجاورة فورًا)، فتتحول القراءات التالية لنفس الـ Block إلى Cache Hits.',
      source: 'P&H §5.1 p. 377',
    },
    {
      id: 'c5-01-q2',
      topic: 'ch5-hierarchy-locality',
      difficulty: 'medium',
      type: 'mcq',
      prompt: 'In Dr. Ahmed Moussa’s 1,000,000-radii exercise (computing diameter, circumference, circle area, sphere surface area, and sphere volume), why is fusing all 5 formulas into a single loop vastly faster than 5 separate loops?',
      options: [
        'It reduces the number of floating-point multiplications to zero',
        'It eliminates the need for Main Memory (DRAM)',
        'It exploits temporal locality by reusing each radius `r[i]` all 5 times while it is already hot in registers/L1 cache instead of sweeping the 8 MB array 5 times',
        'It changes C from row-major to column-major order',
      ],
      answer: 'It exploits temporal locality by reusing each radius `r[i]` all 5 times while it is already hot in registers/L1 cache instead of sweeping the 8 MB array 5 times',
      explanation: 'دمج الـ 5 عمليات في Loop واحدة يستغل **Temporal Locality** لإعادة استخدام `r[i]` فورًا قبل ما يخرج من الكاش، ويوفر 4 تمشيطات كاملة لـ `8 MB` من الـ RAM.',
      source: 'Dr. Moussa Ch 5 Lecture',
    },
    {
      id: 'c5-01-q3',
      topic: 'ch5-hierarchy-locality',
      difficulty: 'medium',
      type: 'numeric',
      prompt: 'An L1 cache has a **Hit Time = `1 ns`**, a **Miss Penalty = `60 ns`**, and a **Hit Rate = `95%`**. What is the Average Memory Access Time (**AMAT**) in nanoseconds?',
      answer: 4,
      tolerance: 0.05,
      unit: 'ns',
      expectFormat: 'decimal',
      diagnoseWrong: [
        { value: 3, message: 'حسبت `0.05 × 60 = 3 ns` ونسيت تجمع عليها الـ `Hit Time (1 ns)`! المعادلة: `AMAT = 1 + 0.05 × 60 = 4 ns`.' },
        { value: 3.95, message: 'ضربت `Hit Time` في `0.95`! تذكر إنك بتدفع `Hit Time` في كل وصول (Hit أو Miss) عشان تفحص الكاش ← `1 + 0.05 × 60 = 4 ns`.' },
      ],
      explanation: '`Miss Rate = 1 - 0.95 = 0.05`. إذن `AMAT = Hit Time + Miss Rate × Miss Penalty = 1 + 0.05 × 60 = 1 + 3 = 4 ns`.',
      source: 'P&H §5.1 / §5.4 Formula',
    },
    {
      id: 'c5-01-q4',
      topic: 'ch5-hierarchy-locality',
      difficulty: 'easy',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'False',
      prompt: 'P&H §5.1 Check Yourself: On a memory read, the data value returned to the processor depends on whether the requested block is currently present in the cache or not.',
      explanation: 'خطأ! الهرمية الذاكرية **شفافة (Transparent)** من حيث صحة البيانات — الـ Hit والـ Miss يؤثران على **السرعة فقط**، أما القيمة المرجعة للمعالج فتكون متطابقة دائمًا.',
      source: 'P&H §5.1 Check Yourself p. 377',
    },
    {
      id: 'c5-01-q5',
      topic: 'ch5-hierarchy-locality',
      difficulty: 'easy',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'True',
      prompt: 'By definition (P&H §5.1, p. 376), **Hit Time** includes the time required to determine whether the memory access is a hit or a miss.',
      explanation: 'صحيح! تعريف `Hit Time` في الكتاب صـ 376 ينص صراحةً على أنه يشمل زمن الوصول للمستوى الأعلى **زائد زمن تحديد** هل الوصول Hit أم Miss.',
      source: 'P&H §5.1 p. 376',
    },
    {
      id: 'c5-01-q6',
      topic: 'ch5-hierarchy-locality',
      difficulty: 'medium',
      type: 'mcq',
      prompt: 'Which statement accurately describes the **Inclusion Property** of a true memory hierarchy (P&H §5.1 & Dr. Moussa Lecture)?',
      options: [
        'Data stored in level `i` (closer to the CPU) is always a subset of the data stored in lower level `i + 1`, and data is copied only between adjacent levels',
        'Every level of the memory hierarchy has the exact same capacity and access latency',
        'Data present in L1 cache is permanently deleted from Main Memory and Disk',
        'The CPU transfers blocks directly from Magnetic Disk into CPU registers bypassing DRAM and cache',
      ],
      answer: 'Data stored in level `i` (closer to the CPU) is always a subset of the data stored in lower level `i + 1`, and data is copied only between adjacent levels',
      explanation: 'في الهرمية الحقيقية (Inclusion Property)، كل مستوى أعلى هو Subset من المستوى الأدنى منه، والنقل يتم دائمًا بين مستويين متجاورين فقط.',
      source: 'P&H §5.1 pp. 375–377',
    },
  ],
}
