import type { Lesson } from '../../../types'

export const lessonC503: Lesson = {
  id: 'c5-03-locality-matrix-multiply',
  chapter: 5,
  order: 3,
  title: 'Cache-Friendly Code: Unit Stride, Loop Interchange & Blocking (§5.14)',
  titleEn: 'Cache-Friendly Code: Unit Stride, Loop Interchange & Blocking (§5.14)',
  summary:
    'الجزء التطبيقي الأقوى في محاضرة د. أحمد موسى و P&H §5.14: إزاي المصفوفات الثنائية بتتفرش في الذاكرة (**Row-Major في C/C++** مقابل **Column-Major في Fortran**)، تشبيه **كرتونة البيض (Egg Carton = Cache Line)**، قلب الحلقات **Loop Interchange (`i-j-k` → `i-k-j`)** في ضرب المصفوفات لتحقيق **Unit Stride** وتسريع يفوق `10×`، وتقسيم المصفوفة لمربعات **Cache Blocking / Tiling (`BLOCKSIZE = 32`, `0.8 → 12.0 GFLOPS`)** مع معمل المحاكاة التفاعلي!',
  minutes: 28,
  difficulty: 'exam',
  topic: 'ch5-matrix-locality',
  sections: [
    { section: '§5.14', pages: 'pp. 475–478', note: 'Going Faster: Cache Blocking and Matrix Multiply (DGEMM, BLOCKSIZE = 32, Fig. 5.47–5.49)' },
    { section: 'Dr. Moussa Lecture', pages: 'Ch 5 Lecture (59:55–1:10:29)', note: 'Loop Interchange (i-j-k vs i-k-j), Unit Stride (C vs Fortran) & Intel Egg-Carton Cache Utilization Slides' },
  ],
  examBadges: ['P&H §5.14 DGEMM Blocking', 'Dr. Moussa Loop Interchange', 'Egg-Carton Analogy', 'P&H Ex 5.1'],
  anchors: [
    { id: 'c503-map', label: 'Lesson Map' },
    { id: 'c503-layout', label: 'Row-Major vs. Column-Major' },
    { id: 'c503-eggs', label: 'Unit Stride & Egg-Carton Cache' },
    { id: 'c503-interchange', label: 'Loop Interchange (i-j-k vs i-k-j)' },
    { id: 'c503-blocking', label: 'Cache Blocking / Tiling (§5.14)' },
    { id: 'c503-lab', label: 'Interactive Cache Locality Lab' },
    { id: 'c503-examples', label: 'Worked Examples (P&H Ex 5.1)' },
  ],
  blocks: [
    {
      kind: 'mindmap',
      id: 'c503-map',
      title: 'Lesson Map: Cache-Friendly Matrix Algorithms (§5.14)',
      subtitle: 'Matching your C/C++ loop order and tile size to hardware cache lines for 10×–15× speedups',
      root: {
        id: 'c503-root',
        label: 'Cache-Friendly Code (§5.14)',
        sublabel: 'Unit Stride · Interchange · Blocking',
        tone: 'amber',
        children: [
          { id: 'c503-m1', label: '1. 2D Memory Layout', sublabel: 'C Row-Major vs Fortran Col-Major', tone: 'blue' },
          { id: 'c503-m2', label: '2. Egg-Carton Cache Line', sublabel: 'Stride 1 (Hits) vs Stride N (Thrash)', tone: 'emerald' },
          { id: 'c503-m3', label: '3. Loop Interchange', sublabel: 'i-j-k (Bad B) → i-k-j (Unit Stride!)', tone: 'rose' },
          { id: 'c503-m4', label: '4. Cache Blocking (§5.14)', sublabel: 'B=32 → 24 KB ≤ 32 KB L1 (15×)', tone: 'violet' },
        ],
      },
    },

    /* ==================== PART 1: ROW-MAJOR VS COLUMN-MAJOR ==================== */
    {
      kind: 'concept',
      id: 'c503-layout',
      badge: 'Dr. Moussa Slides · 1:01:55',
      title: 'How 2D Arrays Live in 1D Memory: Row-Major (C/C++) vs. Column-Major (Fortran)',
      titleEn: 'Row-Major (C/C++) vs. Column-Major (Fortran) Memory Layout',
      intuition:
        'الذاكرة (RAM) مش جدول ثنائي الأبعاد — دي شريط أحادي الأبعاد من العناوين! فلما نعرف مصفوفة `A[N][N]`، لغة البرمجة لازم تقرر هل ترصّ الصفوف ورا بعض ولا الأعمدة ورا بعض؛ وده اللي بيحدد ترتيب الحلقات الصح!',
      points: [
        '**Row-Major Order (C, C++, Java, Python/NumPy default):** العناصر بتتخزن **صفًا بعد صف**. إذن العنصر `A[i][j]` يقع عند العنوان `Base + (i × N + j) × sizeof(elem)` — يعني `A[i][j]` و **`A[i][j+1]`** لازقين في بعض مباشرة (**Stride 1**)، بينما `A[i][j]` و **`A[i+1][j]`** بينهم قفزة `N` عناصر (**Stride N**)!',
        '**Column-Major Order (Fortran, MATLAB):** العناصر بتتخزن **عمودًا بعد عمود** (`A(i,j)` و `A(i+1,j)` متجاورين!). ففي Fortran العكس تمامًا هو الأسرع (تغيير الفهرس الأول في اللوب الداخلي!).',
        '**القاعدة الذهبية للمبرمج في C/C++:** دايمًا خلّي **أسرع مؤشر بيتغير (Innermost Loop Index)** هو **الفهرس الأخير على اليمين (`[...][j]`)** عشان تضمن **Unit Stride (+1)** وتستغل كل Cache Line بالكامل!',
      ],
      keyTerms: [
        { term: 'Unit Stride (+1)', meaning: 'المرور على عناصر متجاورة مباشرة في الذاكرة واحدًا تلو الآخر (تغيّر الفهرس الأيمن في C/C++).' },
        { term: 'Stride-N Access', meaning: 'القفز بمقدار صف كامل (`N` عنصر) في كل خطوة؛ يدمر Spatial Locality ويجلب Cache Line جديد في كل مرة!' },
      ],
    },

    /* ==================== PART 2: EGG CARTON ANALOGY ==================== */
    {
      kind: 'concept',
      id: 'c503-eggs',
      badge: 'Dr. Moussa Intel Slides · 1:07:25',
      title: 'The Egg-Carton Analogy: Poor vs. Good Cache Line Utilization',
      titleEn: 'The Egg-Carton Analogy for Cache Line Utilization',
      intuition:
        'في شرائح Intel اللي عرضها د. أحمد موسى، فيه تشبيه عبقري يثبّت فكرة الـ Cache Line في ثانيتين: **التلاجة = Main Memory (RAM)**، **الترابيزة = Cache** (بتشيل كرتونتين بس!)، و **كرتونة البيض = Cache Line / Block** (فيها 8 بيضات متجاورة!).',
      points: [
        '**Poor Cache Utilization (المرور العمودي / Stride-N):** تاخد بيضة واحدة من الكرتونة #1 وتحط الكرتونة على الترابيزة، وبعدين تطلب بيضة من الكرتونة #2، وبعدين الكرتونة #3 ← **الترابيزة تتملي فتضطر تطرد (Evict) الكرتونة #1 وترجعها التلاجة** رغم إنك ما استخدمتش غير بيضة واحدة من الـ 8! وبعد شوية ترجع تطلب البيضة التانية من الكرتونة #1 فتعمل مشوار تاني للتلاجة (**Cache Thrashing**)!',
        '**Good Cache Utilization (المرور الصفي / Unit Stride):** لما تجيب الكرتونة #1 على الترابيزة، تستخدم البيضات **1، 2، 3، ... 8 كلها ورا بعض** (1 Miss فقط + 7 Hits!)، ثم تجيب الكرتونة #2 وتستخدم البيضات **9–16** كلها — استغلال **100%** لكل بايت نُقل من الـ RAM!',
      ],
    },
    {
      kind: 'diagram',
      variant: 'matrix-stride-layout',
      title: 'C Row-Major Cache Lines, Matrix Multiply Loop Interchange (i-j-k vs i-k-j) & Cache Blocking (§5.14)',
      caption: 'شاهد لماذا يتفوق `i-k-j` على `i-j-k` (تحويل `B[k][j]` من Stride-N إلى Unit Stride)، وكيف يحشر **Cache Blocking** الـ 3 مربعات `32×32` داخل L1 Cache (`24 KB ≤ 32 KB`).',
    },

    /* ==================== PART 3: LOOP INTERCHANGE ==================== */
    {
      kind: 'concept',
      id: 'c503-interchange',
      badge: 'Dr. Moussa Slides · 59:55–1:07:25',
      title: 'Matrix Multiplication Loop Interchange: i-j-k vs. i-k-j (>10× Speedup!)',
      titleEn: 'Matrix Multiplication Loop Interchange: i-j-k vs. i-k-j',
      intuition:
        'في ضرب المصفوفات الكلاسيكي `C[i][j] += A[i][k] * B[k][j]`، كلنا اتعلمنا نكتب الحلقات بترتيب `i → j → k`. لكن مجرد **تبديل سطرين بس** (نخلي `k` برا و `j` جوه: `i → k → j`) يسرّع نفس الحساب الرياضي بأكثر من **10 أضعاف** على مصفوفات كبيرة (`1000×1000` أو أكبر)! ليه؟',
      points: [
        '**في الترتيب التقليدي `i → j → k` (اللوب الداخلي `k`):** `A[i][k]` بتمشي **Unit Stride (+1)** ✓، و `C[i][j]` ثابتة في Register (**Stride 0**) ✓ — لكن الكارثة في **`B[k][j]`**! لأن `k` هو فهرس الصف، كل خطوة بتنط **عمودًا** بمقدار `N × 8 bytes` (**Stride N ✘**)، فتطرد كل الـ Cache Lines قبل استخدامها!',
        '**في الترتيب المبدَّل `i → k → j` (اللوب الداخلي `j`):** أولًا **`A[i][k]` ثابتة تمامًا** طول اللوب الداخلي فتتحفظ في Register واحد (`r = A[i][k]`, **Stride 0** ✓)! ثانيًا **`B[k][j]`** بتمشي صفًا بصف (**Unit Stride +1** ✓)! ثالثًا **`C[i][j]`** بتمشي صفًا بصف (**Unit Stride +1** ✓)! كل المصفوفات بتشتغل بـ **Stride 0 أو Stride 1** — صفر قفزات عمودية!',
        '**معلومة سؤال Youssef في آخر المحاضرة (1:10:29):** تبديل الحلقات لا يغيّر النتيجة الرياضية (الجمع تبديلي وتجميعي في الجبر الخطي) ولا يسبب أي تعارض في الـ Registers — لأن الـ Cache بتغذّي الـ Registers بسلاسة بالـ Unit Stride!',
      ],
    },
    {
      kind: 'table',
      title: 'Complete Stride Analysis Across All 6 Matrix Multiply Loop Permutations in C (Row-Major)',
      headers: ['Loop Order (Outer → Inner)', 'A[i][k] Stride', 'B[k][j] Stride', 'C[i][j] Stride', 'Cache Performance Rating'],
      ltrColumns: [0, 1, 2, 3],
      rows: [
        ['**`i → k → j`** *(Best!)*', '`0` (Register)', '**`1`** (Unit)', '**`1`** (Unit)', 'الأفضل إطلاقًا (0 قفزات عمودية)'],
        ['**`k → i → j`** *(Best!)*', '`0` (Register)', '**`1`** (Unit)', '**`1`** (Unit)', 'ممتاز بنفس كفاءة `i-k-j`'],
        ['`i → j → k` *(Naive)*', '`1` (Unit)', '**`N`** (Column!)', '`0` (Register)', 'متوسط/ضعيف — تدمير كاش `B`'],
        ['`j → i → k`', '`1` (Unit)', '**`N`** (Column!)', '`0` (Register)', 'متوسط/ضعيف — تدمير كاش `B`'],
        ['`j → k → i` *(Worst!)*', '**`N`** (Column!)', '`0` (Register)', '**`N`** (Column!)', 'الأسوأ — قفز عمودي على مصفوفتين!'],
        ['`k → j → i` *(Worst!)*', '**`N`** (Column!)', '`0` (Register)', '**`N`** (Column!)', 'الأسوأ — قفز عمودي على مصفوفتين!'],
      ],
      note: 'بص على الفهرس اللي بيتغير في اللوب الداخلي: لما يكون **`j`** (`i-k-j` أو `k-i-j`) بيظهر `j` دايمًا في الخانة اليمين (`B[k][j]`, `C[i][j]`) → Unit Stride للاتنين!',
    },

    /* ==================== PART 4: CACHE BLOCKING (§5.14) ==================== */
    {
      kind: 'concept',
      id: 'c503-blocking',
      badge: '§5.14 · pp. 475–478 (Fig. 5.47–5.49)',
      title: 'Going Even Faster: Cache Blocking (Tiling) for Huge Matrices (§5.14)',
      titleEn: 'Cache Blocking (Tiling) for Huge Matrices (§5.14)',
      intuition:
        'حتى مع `i-k-j`، لو المصفوفة ضخمة جدًا (`N = 1000` مثلًا: صف واحد = `8 KB`، والمصفوفة كلها = `8 MB` أكبر بكتير من `32 KB` L1 Cache)، فمصفوفة `B` بتتطرد من L1 Cache قبل ما نخلص استخدامها للصف التالي `i+1`! الحل العبقري في **P&H §5.14**: نقطّع المصفوفات لمربعات صغيرة (**Submatrix Blocks / Tiles** مقاسها `B × B`) تسع مع بعض جوه L1 Cache!',
      points: [
        '**حجم المربع (`BLOCKSIZE = 32` في P&H Fig. 5.48):** نحتاج نحتفظ بـ 3 مربعات نشطة في نفس اللحظة (`B×B` من `A` و `B×B` من `B` و `B×B` من `C`). لنوع `double` (`8 bytes`): `3 × 32 × 32 × 8 = 24,576 bytes = 24 KB` ← **أصغر من `32 KB` L1 Data Cache** فتفضل الـ 3 مربعات بالكامل جوه L1 طول ضرب المربع!',
        '**أثر الـ Blocking على الـ Capacity Misses:** بدل ما نقرأ المصفوفة كلها من الـ RAM لكل صف (`O(N³)` عمليات نقل)، كل عنصر في المربع بيتعاد استخدامه `B` مرة قبل ما يخرج من الكاش فتقل الـ Cache Misses بمعامل **`B`** (`O(N³ / B)`)!',
        '**نتائج الكتاب الحقيقية (P&H Fig. 5.49, p. 478 على Intel Core i7):** عند `N = 960×960`، القفز من النسخة غير المقسَّمة مع AVX إلى النسخة المقسَّمة (**Cache Blocked `B = 32`**) رفع الأداء بشكل ضخم (ومن `0.8` في الكود الأساسي حتى **`~12.0 GFLOPS`** = تسريع إجمالي ~**15×** على نواة واحدة، وبعدها يتضاعف أكتر مع Multicore في Ch 6)!',
      ],
    },
    {
      kind: 'code',
      language: 'c',
      title: 'P&H §5.14 Cache-Blocked Matrix Multiply (DGEMM with BLOCKSIZE = 32, Fig. 5.48)',
      caption: 'ملاحظة: الـ 3 حلقات الخارجية (`si, sj, sk`) تتحرك بقفزات `BLOCKSIZE = 32`، وداخل `do_block` نضرب مربعات `32×32` تسع بالكامل داخل 32 KB L1 Cache!',
      code: `#define BLOCKSIZE 32  // 3 * 32 * 32 * 8 bytes = 24 KB <= 32 KB L1 Cache!

void do_block(int n, int si, int sj, int sk, double *A, double *B, double *C) {
    for (int i = si; i < si + BLOCKSIZE; ++i)
        for (int k = sk; k < sk + BLOCKSIZE; ++k) {
            double a_ik = A[i*n + k];        // Stride 0 (kept in register!)
            for (int j = sj; j < sj + BLOCKSIZE; ++j)
                C[i*n + j] += a_ik * B[k*n + j]; // Unit stride on B and C!
        }
}

void dgemm_blocked(int n, double *A, double *B, double *C) {
    for (int sj = 0; sj < n; sj += BLOCKSIZE)
        for (int si = 0; si < n; si += BLOCKSIZE)
            for (int sk = 0; sk < n; sk += BLOCKSIZE)
                do_block(n, si, sj, sk, A, B, C);
}`,
    },

    /* ==================== INTERACTIVE LAB ==================== */
    {
      kind: 'interactive',
      id: 'c503-lab',
      variant: 'cache-locality-lab',
      title: 'Interactive Memory Hierarchy & Cache Locality Lab',
      subtitle: 'Watch Egg-Carton cache lines thrash under Column-Major vs hit under Row-Major, compare i-j-k vs i-k-j, and size L1 tiles live',
    },

    /* ==================== WORKED EXAMPLE: P&H EX 5.1 ==================== */
    {
      kind: 'example',
      id: 'c503-examples',
      title: 'Worked Textbook Problem: Analyzing Spatial & Temporal Locality (P&H Ex 5.1)',
      source: 'P&H 5th Ed — Exercise 5.1 (pp. 483–484)',
      prompt:
        'Consider the C loop below (`A` and `B` are stored in **Row-Major** order):\n(a) Which variable references exhibit **temporal locality**?\n(b) Which variable references exhibit **spatial locality**?\n(c) Which array access destroys spatial locality, and how does swapping the loop order affect it?',
      code: `for (I = 0; I < 8; I++)
    for (J = 0; J < 8000; J++)
        A[I][J] = B[I][0] + A[J][I];`,
      language: 'c',
      steps: [
        {
          title: 'Part (a): References Exhibiting Temporal Locality',
          detail:
            '• **`B[I][0]`**: يُقرأ نفس العنصر **`8,000` مرة متتالية** في اللوب الداخلي دون أن تتغير `I` → أعلى **Temporal Locality**!\n• **المتغيرات `I` و `J`** وتعليمات جسم الـ Loop نفسها تُعاد قراءتها وتحديثها في كل دورة → **Temporal Locality** عالية.',
        },
        {
          title: 'Part (b): References Exhibiting Spatial Locality',
          detail:
            '• **`A[I][J]`**: في اللوب الداخلي `J` يزداد `+1` كل مرة، وبما أن C **Row-Major**، فإن `A[I][0], A[I][1], A[I][2]...` متجاورة في الذاكرة (**Unit Stride**) → **Spatial Locality** ممتازة!\n• **`B[I][0]` عبر اللوب الخارجي:** كلما تزيد `I` ينتقل لـ `B[I+1][0]` (قفزة صف واحد في `B` — لو عرض `B` صغير قد يكون في نفس الـ Block، وإلا قفزة ثابتة).',
        },
        {
          title: 'Part (c): The Cache-Unfriendly Reference A[J][I]',
          detail:
            '• **`A[J][I]`**: هنا الفهرس السريع `J` محطوط في خانة **الصف** مش العمود! في كل خطوة من اللوب الداخلي (`J++`) ينط المعالج صفًا كاملًا (Stride كبير جدًا) فيدمر الـ **Spatial Locality**!\n• **تأثير تبديل الحلقات (`J` خارجي و `I` داخلي):** ساعتها `A[J][I]` هيبقى Unit Stride ✓، لكن **`A[I][J]`** هيبوظ ويبقى Stride-N، وكمان هنفقد الـ Temporal Locality الفورية بتاعة `B[I][0]`! *(وده مثال ممتاز إن الحل الحقيقي للـ Transpose أو التناظر هو **Cache Blocking**!)*',
        },
      ],
      final: 'Temporal: `B[I][0]`, `I`, `J` · Spatial: `A[I][J]` · Stride-N culprit: `A[J][I]`.',
    },
    {
      kind: 'check',
      question: 'Why does P&H §5.14 choose `BLOCKSIZE = 32` for `double` (8-byte) matrices on a processor with a `32 KB` L1 data cache instead of `BLOCKSIZE = 64`?',
      answer: 'لأن مع `B = 32` حجم الـ 3 مربعات النشطة = `3 × 32 × 32 × 8 = 24 KB ≤ 32 KB` (تسع كلها داخل L1!). أما مع `B = 64` فحجم الـ 3 مربعات = `3 × 64 × 64 × 8 = 96 KB > 32 KB` فتطفح برّه L1 وتعمل **Capacity Misses** وترجع تبطئ الأداء!',
      hint: 'احسب `3 × B² × 8 bytes` وقارنها بـ `32 KB = 32,768 bytes`.',
    },
  ],
  keyTakeaways: [
    'لغة C/C++ تخزن المصفوفات الثنائية **Row-Major** (`A[i][j]` و `A[i][j+1]` متجاوران)، بينما Fortran تخزنها **Column-Major**؛ لذلك في C يجب أن يتغير الفهرس الأيمن في اللوب الداخلي لتحقيق **Unit Stride (+1)**.',
    'تشبيه **كرتونة البيض (Egg Carton = Cache Line)**: المرور العمودي يستهلك عنصرًا واحدًا من كل كرتونة ويطردها (**Thrashing**)، بينما المرور الصفي يستهلك كل عناصر الكرتونة في الـ Cache قبل جلب التالية.',
    'في ضرب المصفوفات `C[i][j] += A[i][k] * B[k][j]`: قلب الحلقات **Loop Interchange** من `i-j-k` إلى **`i-k-j`** (أو `k-i-j`) يحوّل `B[k][j]` و `C[i][j]` إلى **Unit Stride (+1)** ويثبت `A[i][k]` في Register (**Stride 0**) ← تسريع `>10×`!',
    'تقنية **Cache Blocking / Tiling (§5.14)** تختار مربعًا `B × B` يحقق `3 × B² × sizeof(elem) ≤ L1 Cache` (مثل `B = 32` → `24 KB ≤ 32 KB`) فتقلل عمليات نقل الـ RAM بمعامل `B` وتصل لـ `~15×` تسريع!',
  ],
  quiz: [
    {
      id: 'c5-03-q1',
      topic: 'ch5-matrix-locality',
      difficulty: 'exam',
      type: 'mcq',
      prompt: 'For matrix multiplication `C[i][j] += A[i][k] * B[k][j]` in **C/C++ (row-major order)**, why does loop interchange from `i-j-k` to `i-k-j` dramatically improve cache performance?',
      options: [
        'It reduces the total number of floating-point multiplications from N³ to N²',
        'It eliminates the Stride-N column walk on `B[k][j]`, keeping `A[i][k]` at Stride 0 (in a register) and making BOTH `B[k][j]` and `C[i][j]` Unit Stride (+1)',
        'It changes C from row-major to column-major memory layout',
        'It disables the L1 cache so the CPU reads directly from DRAM',
      ],
      answer: 'It eliminates the Stride-N column walk on `B[k][j]`, keeping `A[i][k]` at Stride 0 (in a register) and making BOTH `B[k][j]` and `C[i][j]` Unit Stride (+1)',
      explanation: 'تبديل الحلقات من `i-j-k` إلى `i-k-j` يجعل `j` هو اللوب الداخلي، فتثبت `A[i][k]` في سجل وتتحرك كل من `B[k][j]` و `C[i][j]` بـ **Unit Stride (+1)** بلا أي قفزات عمودية!',
      source: 'Dr. Moussa Ch 5 Lecture & §5.14',
    },
    {
      id: 'c5-03-q2',
      topic: 'ch5-matrix-locality',
      difficulty: 'medium',
      type: 'mcq',
      prompt: 'In Dr. Moussa’s Intel Egg-Carton analogy for cache utilization, what do the **Refrigerator**, the **Table**, and a **Carton of Eggs** represent respectively?',
      options: [
        'Disk, Registers, and a Single Bit',
        'L1 Cache, Main Memory, and a Hard Disk Sector',
        'Main Memory (RAM), Cache, and a Cache Line (Block)',
        'ALU, Control Unit, and Pipeline Register',
      ],
      answer: 'Main Memory (RAM), Cache, and a Cache Line (Block)',
      explanation: 'التلاجة = **Main Memory (RAM)** (كبيرة وأبطأ)، الترابيزة = **Cache** (صغيرة وسريعة)، وكرتونة البيض = **Cache Line / Block** (مجموعة عناصر متجاورة تُنقل معًا).',
      source: 'Dr. Moussa Intel Slides (1:07:25)',
    },
    {
      id: 'c5-03-q3',
      topic: 'ch5-matrix-locality',
      difficulty: 'exam',
      type: 'numeric',
      prompt: 'In P&H §5.14 Cache-Blocked DGEMM (`double` = 8 bytes per element) with `BLOCKSIZE = 32`, what is the total working-set size (in **KB**, where `1 KB = 1024 bytes`) of the **3 active `32×32` submatrix tiles** (`A`, `B`, and `C`)?',
      answer: 24,
      tolerance: 0.1,
      unit: 'KB',
      expectFormat: 'decimal',
      diagnoseWrong: [
        { value: 8, message: '`8 KB` ده حجم مربع **واحد** فقط (`32 × 32 × 8 = 8192 B = 8 KB`)! نحتاج **3 مربعات** (`A, B, C`) ← `3 × 8 = 24 KB`.' },
        { value: 12, message: 'حسبت `4 bytes` (`float`/`int`) بدل `8 bytes` (`double`)! مع `double`: `3 × 32 × 32 × 8 / 1024 = 24 KB`.' },
      ],
      explanation: 'كل مربع `32×32` من `double` (8 bytes) يساوي `32 × 32 × 8 = 8,192 bytes = 8 KB`. ولـ 3 مربعات (`A, B, C`) يكون المجموع `3 × 8 = 24 KB ≤ 32 KB` (يسع داخل L1 Cache!).',
      source: 'P&H §5.14 pp. 475–478',
    },
    {
      id: 'c5-03-q4',
      topic: 'ch5-matrix-locality',
      difficulty: 'medium',
      type: 'mcq',
      prompt: 'In P&H Ex 5.1 (`for (I=0; I<8; I++) for (J=0; J<8000; J++) A[I][J] = B[I][0] + A[J][I];` in C), which reference exhibits strong **spatial locality** and which reference exhibits strong **temporal locality**?',
      options: [
        'Spatial: `A[J][I]`; Temporal: `A[I][J]`',
        'Spatial: `B[I][0]`; Temporal: `A[J][I]`',
        'Both `A[I][J]` and `A[J][I]` exhibit identical unit-stride spatial locality',
        'Spatial: `A[I][J]` (unit stride as `J` increments); Temporal: `B[I][0]` (reused 8,000 times for each `I`)',
      ],
      answer: 'Spatial: `A[I][J]` (unit stride as `J` increments); Temporal: `B[I][0]` (reused 8,000 times for each `I`)',
      explanation: 'مع تغير `J` في اللوب الداخلي، `A[I][J]` تمشي بعناوين متتالية (**Spatial Locality**) و `B[I][0]` تتكرر 8,000 مرة بنفس العنوان (**Temporal Locality**)، بينما `A[J][I]` تقفز صفًا كل خطوة وتدمر الكاش.',
      source: 'P&H Ex 5.1 (pp. 483–484)',
    },
    {
      id: 'c5-03-q5',
      topic: 'ch5-matrix-locality',
      difficulty: 'easy',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'False',
      prompt: 'Because **Fortran** stores 2D arrays in the exact same row-major order as C/C++, traversing `A(i, j)` with `j` as the innermost loop achieves unit-stride access in Fortran.',
      explanation: 'خطأ! لغة **Fortran** تخزن المصفوفات الثنائية بترتيب **Column-Major** (عكس C/C++ تمامًا)، لذا في Fortran يكون الفهرس الأول `i` في اللوب الداخلي هو الذي يحقق Unit Stride!',
      source: 'Dr. Moussa Ch 5 Lecture (1:05:00)',
    },
    {
      id: 'c5-03-q6',
      topic: 'ch5-matrix-locality',
      difficulty: 'easy',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'True',
      prompt: 'Cache blocking (tiling) in matrix multiplication reduces memory traffic by keeping `B × B` submatrices of `A`, `B`, and `C` inside the L1 cache so each loaded element is reused `B` times before eviction.',
      explanation: 'صحيح! هذا هو المبدأ الجوهري لـ **Cache Blocking** في P&H §5.14: خفض الـ Capacity Misses عبر إعادة استخدام كل عنصر `B` مرة وهو داخل L1 Cache.',
      source: 'P&H §5.14 pp. 475–478',
    },
  ],
}
