import type { Lesson } from '../../../types'

export const lessonC208: Lesson = {
  id: 'c2-08-arrays-pointers-systems',
  chapter: 2,
  order: 8,
  title: 'Arrays vs Pointers, Locality, Translation Pipeline & Real-World ISAs',
  titleEn: 'Arrays vs Pointers, Locality, Translation Pipeline & Real-World ISAs',
  summary:
    'مقارنة Arrays vs Pointers من Final 2017 Q2 (`increment1` vs `increment2`) و Induction Variable Elimination، إزاي تكتب كود Cache-Friendly بـ Temporal Locality و Spatial Locality (Row-Major vs Column-Major في Final 2014 Q1 و Final 2016 Q3 و Final 2017 Q4)، رحلة البرنامج (`Compiler → Assembler → Linker → Loader` و DLL و Java Bytecode / JIT Compiler)، مقارنة MIPS و ARMv7 و ARMv8 و x86 (Micro-ops)، ومغالطات Chapter 2.',
  minutes: 25,
  difficulty: 'medium',
  topic: 'ch2-pointers-systems',
  sections: [
    { section: '§2.12', pages: 'pp. 123–132', note: 'Translating and Starting a Program (Compiler, Assembler, Linker, Loader, DLLs, Java JIT)' },
    { section: '§2.14, §2.16–§2.19', pages: 'pp. 141–161', note: 'Arrays vs Pointers (§2.14), ARMv7/x86/ARMv8 (§2.16–§2.18), Fallacies & Pitfalls (§2.19)' },
    { section: 'Ch 5 §5.1 (Preview)', pages: 'pp. 374–378', note: 'Principle of Locality (Temporal & Spatial) — recurring Dr. Shawky exam topic' },
  ],
  examBadges: ['Final 2017 Q2', 'Final 2014 Q1', 'Final 2016 Q3', 'Final 2017 Q4'],
  anchors: [
    { id: 'arrays-vs-pointers', label: 'Arrays vs Pointers (2017 Q2)' },
    { id: 'locality-cache', label: 'Temporal & Spatial Locality' },
    { id: 'translation-pipeline', label: 'Translation Pipeline (Linker/Loader)' },
    { id: 'real-isas', label: 'MIPS vs ARMv7 / ARMv8 / x86' },
    { id: 'ch2-fallacies', label: 'Chapter 2 Fallacies & Pitfalls' },
  ],
  blocks: [
    {
      kind: 'concept',
      id: 'arrays-vs-pointers',
      badge: '§2.14 · Performance',
      title: 'Arrays (Indexing) vs Pointers — Final 2017 Q2',
      titleEn: 'Arrays (Indexing) vs Pointers',
      intuition:
        'في C، أي loop على array ممكن تكتبه بـ index (`array[i]`) أو بـ pointer (`*p`). زمان المبرمجين كانوا بيكتبوا بالـ pointers عشان يوفروا تعليمات جوه اللوب — تعال نشوف الفرق الحقيقي في MIPS وإيه اللي بيعمله الـ **Compiler** الحديث!',
      points: [
        '**النسخة المفهرسة (`increment1` — Array Indexing)**: في كل تكرار لازم تضرب `i * 4` بـ **`Shift Left Logical (sll)`** وتجمع الـ **Base Address** (`add`) عشان تجيب `&array[i]` ← **8 تعليمات** داخل اللوب لكل تكرار!',
        '**النسخة بالمؤشرات (`increment2` — Pointer Walk)**: بتحسب عنوان النهاية `&array[size]` **مرة واحدة بره اللوب**، وجوه اللوب بتزود المؤشر `p` بـ `4` مباشرة (`addi $t0, $t0, 4`) ← **6 تعليمات فقط** داخل اللوب (**توفير 25% من التعليمات الديناميكية!**).',
        '**ملاحظة الامتحان الذهبية (Final 2017 Q2c)**: مع الـ **Optimizing Compiler** الحديث، الـ **Compiler** بيطبق تحسين اسمه **Induction Variable Elimination** و **Strength Reduction** فيحوّل كود الـ `array[i]` تلقائيًا لنفس كود الـ pointer! وكمان الاثنين بيوصلوا لنفس عناوين الذاكرة بنفس الترتيب (نفس الـ Cache behavior) — فالأفضل تكتب كود `array[i]` واضح وسهل القراءة وتسيب التحسين للـ **Compiler**!',
      ],
    },
    {
      kind: 'bridge',
      title: 'C ↔ MIPS Comparison (Final 2017 Q2): increment1 (8 inst/iter) vs increment2 (6 inst/iter)',
      subtitle: 'Assuming $a0 = &array[0] and $a1 = size > 0 (omitting procedure linkage since §2.8 is excluded)',
      leftLabel: 'C Code',
      rightLabel: 'MIPS Assembly',
      rows: [
        {
          c: '// increment1 (Array Index)\nfor (i = 0; i < size; i++)\n  array[i] = array[i] + 1;',
          mips: [
            '       add  $t0, $zero, $zero  # i = 0',
            'Loop1: sll  $t1, $t0, 2        # (1) $t1 = i * 4',
            '       add  $t2, $a0, $t1      # (2) $t2 = &array[i]',
            '       lw   $t3, 0($t2)        # (3) $t3 = array[i]',
            '       addi $t3, $t3, 1        # (4) $t3 = array[i] + 1',
            '       sw   $t3, 0($t2)        # (5) array[i] = $t3',
            '       addi $t0, $t0, 1        # (6) i++',
            '       slt  $t4, $t0, $a1      # (7) $t4 = (i < size)',
            '       bne  $t4, $zero, Loop1  # (8) repeat if i < size',
          ],
          note: '**8 تعليمات داخل `Loop1`** في كل تكرار — لأن `sll` و `add` بيتكرروا كل لفة!',
        },
        {
          c: '// increment2 (Pointer Walk)\nfor (p = &array[0];\n     p < &array[size]; p++)\n  *p = *p + 1;',
          mips: [
            '       add  $t0, $a0, $zero    # p = &array[0]',
            '       sll  $t1, $a1, 2        # size * 4   (hoisted outside loop!)',
            '       add  $t2, $a0, $t1      # &array[size] (hoisted outside loop!)',
            'Loop2: lw   $t3, 0($t0)        # (1) $t3 = *p',
            '       addi $t3, $t3, 1        # (2) $t3 = *p + 1',
            '       sw   $t3, 0($t0)        # (3) *p = $t3',
            '       addi $t0, $t0, 4        # (4) p += 4 bytes',
            '       sltu $t4, $t0, $t2      # (5) $t4 = (p < end) unsigned',
            '       bne  $t4, $zero, Loop2  # (6) repeat if p < end',
          ],
          note: '**6 تعليمات فقط داخل `Loop2`** ← توفير `2/8 = 25%` من تعليمات اللوب! لاحظ استخدام `sltu` لأن العناوين Unsigned وزيادة المؤشر بـ `4` (بسبب **Byte Addressing**) مش `1`.',
        },
      ],
    },
    {
      kind: 'compare',
      title: 'Summary: increment1 vs increment2 (Model Answer for Final 2017 Q2c)',
      left: {
        title: 'Without Optimization (Naive Compiler)',
        badge: '~22%–25% Fewer Instructions',
        tone: 'amber',
        items: [
          'في اللوب المفحوص من الأسفل (Bottom-Tested عند `size > 0`): `increment1` ينفّذ **8 تعليمات/دورة** مقابل **6 تعليمات/دورة** لـ `increment2` ← توفير **`2/8 = 25%`**.',
          'في اللوب المفحوص من الأعلى (Top-Tested `for` مع تعليمة `j Loop` في الآخر): `increment1` ينفّذ **9 تعليمات/دورة** مقابل **7 تعليمات/دورة** لـ `increment2` ← توفير **`2/9 ≈ 22.2%`**.',
          'في الحالتين: نسخة المؤشر توفر نفس التعليمتين (`sll` و `add`) في كل لفة عن طريق نقل حساب `&array[size]` خارج اللوب.',
        ],
      },
      right: {
        title: 'With a Modern Optimizing Compiler',
        badge: 'Nearly Identical Performance',
        tone: 'emerald',
        items: [
          'الـ **Compiler** يعمل **Induction Variable Elimination** و **Strength Reduction** أوتوماتيك فيحوّل `increment1` لكود pointer.',
          'النسختان تزوران نفس عناوين الذاكرة بنفس الترتيب ← **نفس الـ Cache behavior**.',
          'النصيحة الهندسية: اكتب الكود الأوضح (`array[i]`) ولا تضحي بالوضوح لأجل خدعة بيعملها الـ **Compiler** لوحده!',
        ],
      },
    },
    {
      kind: 'concept',
      id: 'locality-cache',
      badge: '2014 / 2016 / 2017 Final Favorite',
      title: 'Temporal & Spatial Locality in Cache-Friendly Code',
      titleEn: 'Temporal & Spatial Locality in Real Code',
      intuition:
        'الـ RAM بطيئة جدًا مقارنة بالمعالج، فالكمبيوتر بيعتمد على الـ **Cache** السريعة. الـ Cache بتشتغل بكفاءة خرافية لما الكود بتاعك يحترم نوعين من الـ Locality — وده سؤال مقالي ثابت تقريبًا في امتحانات د. شوقي (Final 2014 Q1 و Final 2016 Q3 و Final 2017 Q4)!',
      points: [
        '**Temporal Locality (القرب الزمني)**: لو استخدمت متغير أو تعليمة دلوقتي، غالبًا هتستخدمها تاني قريب جدًا ← زي متغير الجمع `sum` والعدادات `i, j` وتعليمات جسم الـ Loop نفسها.',
        '**Spatial Locality (القرب المكاني)**: لو قرأت عنوان في الذاكرة، غالبًا هتقرأ العناوين اللي جنبه فورًا ← لأن الـ Cache بتجيب **Block كامل** (مثلاً 4 أو 16 كلمة متجاورة) في ضربة واحدة!',
        '**Row-Major vs Column-Major في C**: لغة C بتخزن المصفوفة الثنائية `a[N][N]` صفًا بعد صف (**Row-Major**)، يعني `a[i][j]` و `a[i][j+1]` لازقين في بعض في الذاكرة (فرق 4 bytes). لو اللوب الداخلي على `j` بتكسب **Spatial Locality** عالية جدًا؛ أما لو اللوب الداخلي على `i` (`a[j][i]` — **Column-Major** traversal) فكل خطوة بتنط مسافة `N × 4` bytes فتدمر الـ Cache وتزود الـ Cache Misses بشكل كارثي!',
      ],
    },
    {
      kind: 'example',
      title: 'Model Solution: Recurring Locality Exam Question (2014 Q1 / 2016 Q3 / 2017 Q4)',
      source: 'Final 2014 Q1 · Final 2016 Q3 · Final 2017 Q4',
      prompt:
        'Write a simple C program that exploits the Principle of Locality to improve performance, identify both types of locality in your program, and translate a 1D sequential array-sum version into MIPS assembly.',
      steps: [
        {
          title: 'Step 1: Cache-Friendly C Code (Row-Major 2D Matrix Sum)',
          detail:
            'في C، المصفوفة `a[1024][1024]` مخزّنة **Row-Major** (صفًا بصف). جعل اللوب الداخلي يمشي على الأعمدة `j` يقرأ كلمات متتالية في الذاكرة:',
          language: 'c',
          code: `#define N 1024
int a[N][N];

long sum_fast(void) {       // Row-Major: fast (Spatial + Temporal Locality)
    long sum = 0;
    for (int i = 0; i < N; i++)
        for (int j = 0; j < N; j++)
            sum += a[i][j]; // a[i][j] and a[i][j+1] share the same Cache Block!
    return sum;
}
// Slow Column-Major version: a[j][i] jumps N*4 = 4096 bytes each step -> high Cache Misses!`,
        },
        {
          title: 'Step 2: Explain Both Locality Types (Required for Full Marks)',
          detail:
            '• **Spatial Locality (القرب المكاني)**: لأن `a[i][0], a[i][1], a[i][2], ...` مخزّنة متجاورة (**Row-Major**) في الذاكرة، فأول Cache Miss يجيب Block كامل يخدم العناصر اللي بعدها كـ Cache Hits.\n• **Temporal Locality (القرب الزمني)**: لأن `sum` و `i` و `j` وتعليمات اللوب بتُعاد قراءتها وتعديلها في كل تكرار فتفضل في الـ Registers / L1 Cache.',
        },
        {
          title: 'Step 3: Translate 1D Sequential Array Sum to MIPS (Final 2016 Q3b)',
          detail: 'لجمع مصفوفة `a[N]` (`$s0 = sum`, `$s1 = i`, `$s2 = N`, `$s3 = &a[0]`):',
          language: 'mips',
          code: `      add  $s0, $zero, $zero   # sum = 0
      add  $s1, $zero, $zero   # i = 0
Loop: slt  $t0, $s1, $s2       # i < N ?
      beq  $t0, $zero, Exit
      sll  $t1, $s1, 2         # 4 * i
      add  $t1, $t1, $s3       # &a[i] (sequential addresses -> Spatial Locality)
      lw   $t2, 0($t1)         # a[i]
      add  $s0, $s0, $t2       # sum += a[i] (reusing $s0 -> Temporal Locality)
      addi $s1, $s1, 1         # i++
      j    Loop
Exit:`,
        },
      ],
      final:
        'المرور المتتالي (**Row-Major** في 2D أو Sequential في 1D) يستغل **Spatial Locality** (نفس الـ Cache Block) و **Temporal Locality** (إعادة استخدام `sum` والعدادات وتعليمات اللوب)، مما يقلل الـ Cache Misses ويرفع الأداء بقوة.',
    },
    {
      kind: 'diagram',
      id: 'translation-pipeline',
      variant: 'translation-pipeline',
      title: 'Program Translation & Startup Pipeline (§2.12)',
      caption: 'رحلة برنامج C من الكود المصدري إلى الذاكرة: **Compiler → Assembler → Linker → Loader** (مع المكتبات الساكنة والـ **DLL**؛ ومسار **Java Bytecode / JIT** مشروح في البطاقة التالية).',
    },
    {
      kind: 'concept',
      badge: '§2.12 · Build & Run',
      title: 'Compiler, Assembler, Linker, Loader, DLLs & Java JIT',
      titleEn: 'Compiler, Assembler, Linker, Loader, DLLs & Java JIT',
      intuition:
        'لما تدوس Run على برنامج C، فيه 4 محطات متسلسلة بتحوّل النص اللي كتبته لصفر وواحد وتجهزه في الـ RAM عشان الـ CPU ينفذه:',
      points: [
        '**1. Compiler**: يحوّل كود C إلى **Assembly** (`*.s`) ويعمل تحسينات (Optimizations) زي **Induction Variable Elimination**.',
        '**2. Assembler**: يحوّل الـ Assembly إلى **Object File** (`*.o` بلغة الآلة)، ويفك كل **Pseudoinstruction** (زي `move`, `blt`, `li` باستخدام `$at`)، ويبني جدولين مهمين جوه الـ **Object File**: **Symbol Table** (أسماء الـ labels العالمية) و **Relocation Information** (التعليمات والبيانات اللي عناوينها النهائية لسه هتتحدد بعدين).',
        '**3. Linker (Link Editor)**: يجمع ملفات الـ **Object File** (`.o`) مع المكتبات (`libc`) في ملف تنفيذي واحد (`Executable`)، ويحدد العناوين النهائية لكل segment في الذاكرة، و**يرقّع (Patches)** العناوين المطلقة في تعليمات `j` و `la` والبيانات العالمية.',
        '**4. Loader**: جزء من نظام التشغيل يقرأ الهيدر بتاع الملف التنفيذي، ينسخ الـ **Text Segment** (التعليمات) والـ **Data Segment** للذاكرة، يجهز الـ Registers والـ Stack، ويقفز لبداية البرنامج!',
        '**DLL (Dynamically Linked Libraries)**: بدل ما ننسخ كود المكتبات جوه كل برنامج (Static Linking — حجم ضخم ومحتاج إعادة ربط لو المكتبة اتحدثت)، بنربط المكتبات **أثناء التشغيل (Lazy Linkage)** فتوفر مساحة وتستفيد من التحديثات فورًا.',
        '**Java Bytecode + JVM + JIT Compiler**: جافا بتترجم لكود وسيط محايد اسمه **Java Bytecode** يشتغل على أي جهاز فيه **JVM** (قابلية نقل عالية Portability). عشان متكونش بطيئة زي الـ Interpreter العادي، الـ **JIT Compiler** (Just-In-Time) بيراقب الأجزاء السخنة اللي بتتكرر كتير ويترجمها أثناء التشغيل مباشرة للغة الآلة السريعة بتاعة المعالج!',
      ],
    },
    {
      kind: 'table',
      title: 'Which MIPS Instructions Need Linker Relocation? (§2.12)',
      headers: ['Instruction / Reference', 'Needs Linker Patching?', 'Why?'],
      ltrColumns: [0, 1],
      rows: [
        ['`beq`, `bne` (local branch)', 'No', 'تستخدم **PC-Relative Addressing** — الفرق النسبي بين التعليمات داخل نفس الملف لا يتغير عند نقل الـ Text Segment'],
        ['`add`, `sub`, `sll`, `slt`', 'No', 'تعتمد على أرقام Registers فقط ولا تحتوي على أي عناوين ذاكرة'],
        ['`j`, `jal` (J-format jump)', 'Yes', 'تحتوي على عنوان مطلق 26-bit (Word address) لازم يتعدل بمجرد ما الـ **Linker** يحدد عنوان الكود النهائي'],
        ['`lw`/`sw` static data (`$gp` / `lui+ori`)', 'Yes', 'عناوين المتغيرات العالمية في الـ Data Segment تتحدد فقط بعد دمج كل ملفات `.o`'],
      ],
      note: 'دي قاعدة §2.12 اللي بتيجي في أسئلة MCQ/True-False: الـ **PC-Relative branch** الداخلي مش محتاج Relocation، إنما **`j` / `jal` والبيانات الساكنة** محتاجين Linker Relocation!',
    },
    {
      kind: 'concept',
      id: 'real-isas',
      badge: '§2.16–§2.18 · Real Stuff',
      title: 'Real-World ISA Comparison: MIPS vs ARMv7 vs ARMv8 vs x86',
      titleEn: 'Real Stuff: MIPS, ARMv7, ARMv8 & x86 Comparison',
      intuition:
        'فهمك لـ MIPS بيديك المفتاح لفهم أي معالج في العالم! موبايلاتنا شغالة بـ **ARMv7 / ARMv8** (قريب جدًا من MIPS)، ولابتوباتنا شغالة بـ **x86** (قديم ومعقد ظاهريًا، لكنه جواه بيشتغل بفلسفة RISC!).',
      points: [
        '**ARMv7 (32-bit)** و **ARMv8 (64-bit)**: معماريات RISC مهيمنة على الموبايلات والـ Embedded (وحديثًا أجهزة Mac و السيرفرات). تشبه MIPS جدًا (طول تعليمة ثابت 32 بت، **Load-Store Architecture**)، لكن ARM تعتمد على **Condition Codes** (`N, Z, C, V` flags) بدل مقارنة `beq`/`slt` المباشرة، و **ARMv8** زوّدت عدد الـ registers لـ 31 register (64-bit) + `XZR` (زي `$zero` في MIPS!) وشالت الـ conditional execution المعقدة بتاعة **ARMv7**.',
        '**x86 (IA-32 / x86-64)**: معمارية CISC تاريخية بدأت من 1978 وحافظت على التوافق العكسي (Binary Compatibility). تعليماتها **متغيرة الطول من 1 إلى 15 byte** وتسمح للعملية الحسابية تقرأ مباشرة من الذاكرة (`add eax, [ebx]`)!',
        '**السر الخفي لسرعة x86 الحديثة**: رغم إن تعليمات **x86** معقدة من بره، معالجات Intel و AMD الحديثة فيها **Hardware Decoder** جوه الشريحة بيترجم كل تعليمة **x86** معقدة لحظيًا إلى تعليمات صغيرة ثابتة شبيهة بـ RISC اسمها **Micro-ops (`µops`)** عشان الـ Pipeline جوه يطير بنفس سرعة RISC!',
      ],
    },
    {
      kind: 'table',
      title: 'Quick Comparison Table: MIPS vs ARMv7 vs ARMv8 vs x86 (§2.16–§2.18)',
      headers: ['Feature', 'MIPS', 'ARMv7 (32-bit)', 'ARMv8 (64-bit)', 'x86 (IA-32 / x64)'],
      ltrColumns: [1, 2, 3, 4],
      rows: [
        ['ISA Style', 'RISC (Load-Store)', 'RISC (Load-Store)', 'RISC (Load-Store)', 'CISC (Reg-Memory)'],
        ['Register File', '32 × 32-bit ($0 = 0)', '16 × 32-bit (r15 = PC)', '32 × 64-bit (XZR = 0)', '8 (IA-32) / 16 (x64)'],
        ['Instruction Length', 'Fixed 32-bit (4 B)', 'Fixed 32-bit (4 B)', 'Fixed 32-bit (4 B)', 'Variable: 1 to 15 bytes'],
        ['Conditional Branch', 'Compare & Branch (beq/slt)', 'Condition Codes (N,Z,C,V)', 'Condition Codes + CBZ/CBNZ', 'Condition Codes (EFLAGS)'],
        ['Addressing Modes', 'Simple (Base + imm)', 'Rich (Pre/Post-index + Shift)', 'Simplified (Base + imm/reg)', 'Complex (Base+Idx*Scale+Disp)'],
        ['Modern Execution', 'Direct RISC pipeline', 'Direct RISC pipeline', '64-bit RISC pipeline', 'Decodes CISC -> RISC Micro-ops'],
      ],
    },
    {
      kind: 'callout',
      id: 'ch2-fallacies',
      tone: 'trap',
      title: 'Official Chapter 2 Fallacies & Pitfalls (§2.19)',
      body: 'أسئلة True/False و MCQ في الامتحانات بتيجي بالنص من القسم ده في الكتاب — احفظ الـ 3 مغالطات والـ 2 مصيدة دول صم:',
      items: [
        '**Fallacy 1 (More powerful instructions = higher performance)**: غلط! التعليمات الأقوى والأعقد بتصعّب بناء الـ hardware والـ pipeline، وبتبطئ الـ clock rate لكل التعليمات حتى البسيطة منها (وغالبًا الـ **Compiler** مش بيعرف يستغلها كويس).',
        '**Fallacy 2 (Write in assembly to get higher performance)**: غلط في عصرنا! الـ Optimizing **Compilers** الحديثة بتتفوق على المبرمج البشري في البرامج الكبيرة، وكود الـ Assembly غير قابل للنقل (Unportable) وصعب الصيانة ومليان أخطاء.',
        '**Fallacy 3 (Binary compatibility means the ISA never changes)**: غلط! رغم حفاظ **x86** على التوافق العكسي منذ 1978، أُضيفت لها مئات التعليمات الجديدة (MMX, SSE, AVX, 64-bit) بمتوسط أكثر من تعليمة كل شهر!',
        '**Pitfall 1 (Byte Addressing vs Word Addressing)**: نسيان إن عناوين الكلمات المتتالية في ذاكرة **Byte Addressing** تزيد بمقدار **4** وليس 1! (سبب أخطاء `lw 1($t1)` و `addi $p, $p, 1`).',
        '**Pitfall 2 (Dangling Pointer to Automatic Variable)**: إرجاع مؤشر بيشاور على متغير محلي انتهى عمره بعد خروج الدالة ← يشاور على منطقة ذاكرة أُعيد استخدامها فتحدث أخطاء كارثية عشوائية.',
      ],
    },
    {
      kind: 'check',
      question: 'Given a 2D array `int M[512][512]` in C, which nested loop is significantly faster and why: iterating the inner loop over `j` (`M[i][j]`) or iterating the inner loop over `i` (`M[j][i]`)?',
      answer: 'اللوب الداخلي على `j` (`M[i][j]`) أسرع بكتير! لأن C بتخزن المصفوفة **Row-Major**، فالعناصر `M[i][j]` و `M[i][j+1]` متجاورة في الذاكرة وتستغل **Spatial Locality** (نفس الـ Cache Block)، بينما **Column-Major** (`M[j][i]`) بتنط `512 × 4 = 2048` bytes في كل خطوة.',
      hint: 'افتكر: **Row-Major** يعني عناصر نفس الصف متجاورة في الذاكرة فتستفيد من **Spatial Locality**.',
    },
  ],
  keyTakeaways: [
    'في MIPS غير المحسَّن: كود الـ Pointer (`increment2`) ينفّذ 6 تعليمات/دورة بدل 8 تعليمات/دورة في كود الـ Index (`increment1`) — توفير 25% بنقل الضرب والجمع خارج اللوب.',
    'الـ Optimizing **Compiler** الحديث بيعمل **Induction Variable Elimination** فيجعل أداء `array[i]` و `*p` متطابقًا تقريبًا، وكلاهما يزور الذاكرة بنفس الترتيب.',
    'كود Cache-Friendly يجمع بين **Spatial Locality** (مرور متتالي **Row-Major** بدل **Column-Major**) و **Temporal Locality** (إعادة استخدام الـ accumulator والعدادات).',
    'رحلة البرنامج: **Compiler** → **Assembler** (**Object File** `.o`, **Symbol Table**, **Relocation Information**, **Pseudoinstruction**) → **Linker** (دمج + ترقيع العناوين) → **Loader** (نسخ للـ RAM + تشغيل)، مع **DLL** و **Java Bytecode** / **JIT Compiler**.',
    'معالجات **x86** تترجم تعليماتها الـ CISC متغيرة الطول (1–15 bytes) داخليًا إلى RISC **Micro-ops**؛ ومعماريات **ARMv7** و **ARMv8** هي RISC Load-Store؛ ولا تنخدع بمغالطات §2.19.',
  ],
  quiz: [
    {
      id: 'q-c2-08-1',
      topic: 'ch2-pointers-systems',
      difficulty: 'exam',
      type: 'numeric',
      prompt:
        'In Final 2017 Q2 (`increment1` vs `increment2`), the array-indexed loop body executes `8` instructions per iteration, whereas the pointer-based loop body executes `6` instructions per iteration.\nWhat is the percentage reduction in dynamic loop-body instructions achieved by the pointer version compared to the array-indexed version?',
      answer: 25,
      tolerance: 0.5,
      unit: '%',
      expectFormat: 'percent',
      diagnoseWrong: [
        { value: 33.3, message: 'قسمت الفرق (2) على 6 بدل الأصلي (8)! نسبة الانخفاض تُحسب على القيمة الأصلية: `(8 - 6) / 8 × 100% = 25%`.' },
        { value: 75, message: '`75%` هي نسبة ما تبقّى (`6/8`)، أما السؤال يطلب نسبة **الانخفاض** (التوفير) = `100% - 75% = 25%`!' },
        { value: 2, message: '`2` هو فرق عدد التعليمات لكل دورة، والمطلوب النسبة المئوية: `(2 / 8) × 100% = 25%`.' },
      ],
      explanation:
        'التوفير لكل دورة = `8 - 6 = 2` تعليمات (حذف `sll` و `add` من داخل اللوب). نسبة الانخفاض = `(2 / 8) × 100% = 25%`.',
      source: 'Final 2017 Q2 / P&H §2.14',
    },
    {
      id: 'q-c2-08-2',
      topic: 'ch2-pointers-systems',
      difficulty: 'exam',
      type: 'mcq',
      prompt: 'In Final 2017 Q2(c), why is there usually little or no real-world performance difference between `increment1` (arrays) and `increment2` (pointers) when compiled with a modern compiler?',
      options: [
        'Because C prohibits pointers inside `for` loops',
        'Because a modern optimizing compiler applies induction variable elimination and strength reduction to convert the array loop into pointer-equivalent code, and both access memory in the same order',
        'Because `sll` always executes in 0 clock cycles in MIPS',
        'Because the pointer loop visits array elements in random order',
      ],
      answer: 'Because a modern optimizing compiler applies induction variable elimination and strength reduction to convert the array loop into pointer-equivalent code, and both access memory in the same order',
      explanation:
        'دي الإجابة النموذجية الكاملة لـ **Final 2017 Q2(c)**: الـ Optimizing **Compiler** الحديث بيعمل **Induction Variable Elimination** تلقائيًا، بالإضافة لأن نمط الوصول للذاكرة (والـ Cache) متطابق تمامًا في النسختين.',
      source: 'Final 2017 Q2(c)',
    },
    {
      id: 'q-c2-08-3',
      topic: 'ch2-pointers-systems',
      difficulty: 'exam',
      type: 'mcq',
      prompt: 'When summing a 2D array `int a[1024][1024]` in C, why is traversing `a[i][j]` (inner loop on `j`) much faster than traversing `a[j][i]` (inner loop on `i`)?',
      options: [
        'It cuts the total number of integer additions in half',
        'Accessing `a[j][i]` is illegal in the MIPS ISA',
        'It exploits spatial locality because C stores 2D arrays in row-major order, placing `a[i][j]` and `a[i][j+1]` contiguously in the same cache block',
        'Traversing `a[i][j]` never accesses main memory (RAM)',
      ],
      answer: 'It exploits spatial locality because C stores 2D arrays in row-major order, placing `a[i][j]` and `a[i][j+1]` contiguously in the same cache block',
      explanation:
        'في C التخزين **Row-Major**، فالمرور صفًا بصف (`j` في اللوب الداخلي) يقرأ عناوين متتالية بفارق 4 bytes فيستفيد من كل Cache Block (**Spatial Locality**)، بينما **Column-Major** (`a[j][i]`) يقفز 4 KB كل خطوة فيسبب Cache Misses كثيرة.',
      source: 'Final 2014 Q1 / Final 2016 Q3',
    },
    {
      id: 'q-c2-08-4',
      topic: 'ch2-pointers-systems',
      difficulty: 'medium',
      type: 'mcq',
      prompt: 'Which stage in the program translation pipeline combines multiple object files (`.o`) and libraries, resolves external labels, and patches final jump (`j`) target addresses?',
      options: [
        'Compiler',
        'Loader',
        'Preprocessor',
        'Linker',
      ],
      answer: 'Linker',
      explanation:
        'الـ **Linker** يقرأ الـ **Symbol Table** والـ **Relocation Information** من كل **Object File** (`.o`)، يدمجهم مع المكتبات، يوزع العناوين النهائية في الذاكرة، ويرقّع عناوين القفز والبيانات العالمية لينتج ملف Executable جاهز للـ **Loader**.',
      source: 'P&H §2.12',
    },
    {
      id: 'q-c2-08-5',
      topic: 'ch2-pointers-systems',
      difficulty: 'easy',
      type: 'truefalse',
      prompt: 'The assembler translates pseudoinstructions such as `move`, `blt`, and `li` into real MIPS hardware instructions (using register `$at` when needed).',
      options: ['True', 'False'],
      answer: 'True',
      explanation:
        '**True!** كل **Pseudoinstruction** مريحة للمبرمج لكن الهاردوير ميعرفهاش؛ الـ **Assembler** هو اللي بيفكها لتعليمات MIPS حقيقية ويستخدم `$at` (`$1`) كـ register خاص بيه.',
      source: 'P&H §2.12',
    },
    {
      id: 'q-c2-08-6',
      topic: 'ch2-pointers-systems',
      difficulty: 'medium',
      type: 'truefalse',
      prompt: 'Writing large programs directly in assembly language consistently produces higher performance than writing them in C and compiling with a modern optimizing compiler.',
      options: ['True', 'False'],
      answer: 'False',
      explanation:
        '**False!** دي المغالطة رقم 2 المشهورة في §2.19! الـ Optimizing **Compilers** الحديثة تتفوق عادة على المبرمج البشري في البرامج الكبيرة والمعقدة، بالإضافة لأن كود الـ Assembly صعب الصيانة وغير قابل للنقل بين المعماريات.',
      source: 'P&H §2.19 (Fallacy #2)',
    },
    {
      id: 'q-c2-08-7',
      topic: 'ch2-pointers-systems',
      difficulty: 'medium',
      type: 'mcq',
      prompt: 'How do modern x86 processors achieve high performance despite having complex, variable-length (1–15 byte) CISC instructions?',
      options: [
        'They ignore any x86 instruction longer than 4 bytes',
        'A hardware decoder dynamically translates complex x86 instructions into simple, fixed-style RISC-like micro-operations (micro-ops) executed internally',
        'They require programmers to rewrite performance-critical routines in MIPS',
        'They eliminate pipelining completely',
      ],
      answer: 'A hardware decoder dynamically translates complex x86 instructions into simple, fixed-style RISC-like micro-operations (micro-ops) executed internally',
      explanation:
        'دي الفكرة العبقرية وراء استمرار **x86**: من بره تحافظ على التوافق العكسي (Binary Compatibility) مع برامج CISC، ومن جوه بتفك كل تعليمة لـ **Micro-ops** بسيطة تشتغل على محرك RISC pipelined فائق السرعة.',
      source: 'P&H §2.17 & Ch 4 §4.10',
    },
  ],
}
