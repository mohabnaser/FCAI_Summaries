import type { Lesson } from '../../../types'

export const lessonC201: Lesson = {
  id: 'c2-01-mips-basics',
  chapter: 2,
  order: 1,
  title: 'MIPS Arithmetic, Registers, Memory & Endianness',
  titleEn: 'MIPS Arithmetic, Registers, Memory & Endianness',
  summary:
    'هنا بنبدأ نكلم الـ CPU بلغته الحقيقية (MIPS R2000 ISA): ليه اتصمم بـ 3 مبادئ ذهبية، إزاي نجمع ونطرح، جدول الـ Register File (32 register) كامل، ليه كل عنصر `int` بياخد 4 bytes مع الـ Byte Addressing و الـ Word-Aligned memory، والفرق بين Big-Endian و Little-Endian.',
  minutes: 25,
  difficulty: 'easy',
  topic: 'ch2-basics-memory',
  sections: [
    { section: '§2.1 Introduction', pages: 'pp. 62–63' },
    { section: '§2.2 Operations of the Computer Hardware', pages: 'pp. 63–66' },
    {
      section: '§2.3 Operands of the Computer Hardware',
      pages: 'pp. 66–73',
      note: 'Registers, Load-Store Memory, Byte Addressing, Alignment, Big/Little Endian',
    },
  ],
  examBadges: ['Midterm Nov 2026 Q1a', 'Final 2011 Q1', 'Final 2009 Q5', 'Ex 2.1–2.2, 2.4–2.5, 2.7'],
  anchors: [
    { id: 'c201-map', label: 'Lesson Map' },
    { id: 'c201-principles', label: '3 MIPS Design Principles' },
    { id: 'c201-arith', label: 'Arithmetic Operations' },
    { id: 'c201-regs', label: '32-Register File Table' },
    { id: 'c201-memory', label: 'Memory & Byte Addressing' },
    { id: 'c201-endian', label: 'Big-Endian vs Little-Endian' },
  ],
  blocks: [
    {
      kind: 'mindmap',
      id: 'c201-map',
      title: 'Chapter 2 · Lesson 1 Map',
      subtitle: 'From C to MIPS R2000 Hardware Language',
      root: {
        id: 'root',
        label: 'MIPS Basics (§2.1–§2.3)',
        sublabel: 'ISA & Load-Store Architecture',
        tone: 'blue',
        children: [
          {
            id: 'p',
            label: '3 Design Principles',
            sublabel: 'Regularity · Smaller · Compromise',
            tone: 'violet',
          },
          {
            id: 'a',
            label: 'Arithmetic Operations',
            sublabel: 'add · sub · addi',
            tone: 'emerald',
          },
          {
            id: 'r',
            label: 'Register File (32 × 32-bit)',
            sublabel: 'Names ($t0) & Numbers ($8)',
            tone: 'amber',
          },
          {
            id: 'm',
            label: 'Byte-Addressed Memory',
            sublabel: 'lw · sw · 4 bytes/word · Word-Aligned',
            tone: 'rose',
          },
          {
            id: 'e',
            label: 'Byte Ordering (Endianness)',
            sublabel: 'Big-Endian vs Little-Endian',
            tone: 'blue',
          },
        ],
      },
    },

    {
      kind: 'concept',
      id: 'c201-principles',
      badge: '§2.1 · Hardware Philosophy',
      title: 'The 3 MIPS Hardware Design Principles',
      titleEn: 'The 3 MIPS Hardware Design Principles',
      intuition:
        'في تصميم أي معالج سريع، كل ما كانت التعليمات موحَّدة والوحدات صغيرة وبسيطة، الدوائر الكهربائية بتشتغل أسرع بكتير. مهندسي MIPS (معمارية RISC) بنوا كل تعليمة في الـ ISA على 3 مبادئ هاردوير أساسية — لو فهمتهم هتفهم سبب كل قاعدة في الفصل ده.',
      points: [
        '**Design Principle 1 — Simplicity favors regularity (البساطة تفضّل الانتظام):** كل تعليمة حسابية (`add`, `sub`) بتاخد بالضبط 3 operands مش 2 ولا 4، وكل تعليمات MIPS طولها ثابت 32 bit. الانتظام ده بيخلي دوائر الـ CPU أبسط وأسرع وأرخص.',
        '**Design Principle 2 — Smaller is faster (الأصغر أسرع):** الـ **Register File** في MIPS فيه 32 Register بس (مش 500 ولا 1000). كل ما تزوّد عدد الـ Registers، الأسلاك بتطول وزمن الإشارة الكهربائية بيزيد، فـ Clock Cycle Time بيكبر والـ CPU يبطّأ.',
        '**Design Principle 3 — Good design demands good compromises (التصميم الجيد يحتاج تنازلات ذكية):** عايزين كل التعليمات تفضل بطول واحد 32 bit (انتظام)، بس في نفس الوقت `lw` محتاجة Offset كبير و `add` محتاجة 3 registers. الحل الوسط: نثبّت الطول 32 bit ونسمح بـ 3 instruction formats مختلفة (`R-format`, `I-format`, `J-format`).',
      ],
      keyTerms: [
        {
          term: 'Instruction Set Architecture (ISA)',
          meaning: 'القاموس والعقد الرسمي بين الـ Software والـ Hardware (التعليمات والـ Register File المتاحة للمبرمج).',
          example: 'MIPS R2000, x86-64, ARMv7, ARMv8',
        },
        {
          term: 'MIPS Word (32-bit)',
          meaning: 'وحدة البيانات الأساسية في MIPS = **32 bit** = **4 bytes**.',
          example: 'Every Register and every C `int` is 1 Word (4 bytes)',
        },
        {
          term: 'Make the Common Case Fast',
          meaning: 'مبدأ مساند (من Chapter 1): عشان الجمع بثابت صغير (**Immediate**) بيتكرر كتير في الكود، MIPS عمل تعليمة `addi` مباشرة ومعملش `subi` (تجمع ثابت سالب وخلاص!).',
        },
      ],
    },

    {
      kind: 'callout',
      tone: 'principle',
      title: 'Syllabus Scope Note (§2.8 & §2.9 Excluded)',
      body: 'في كورس CS331، **Section 2.8 (Procedures / Stack / `jal` / `$sp` / `$ra`)** و **Section 2.9 (Characters / ASCII / `lb` strings)** **محذوفين رسميًا من الامتحان**. مش هندرس Stack Frames ولا نداء الدوال، بس هنحفظ أرقام كل الـ 32 Register في الـ **Register File** (زي `$v0 = 2` و `$v1 = 3`) لأنها بتيجي في أسئلة تشفير الـ Machine Code زي Final 2013 Q4!',
    },

    {
      kind: 'concept',
      id: 'c201-arith',
      badge: '§2.2 · Arithmetic',
      title: 'Core Arithmetic Instructions: add, sub & addi',
      titleEn: 'Arithmetic Instructions',
      intuition:
        'في لغة C تقدر تكتب معادلة طويلة في سطر واحد زي `f = (g + h) - (i + j);`. لكن في MIPS الـ Hardware بينفذ عملية واحدة بسيطة في كل سطر: **الـ Destination دايمًا الأول على الشمال**، وبعده الـ two source operands.',
      points: [
        '`add $s0, $s1, $s2` معناها: `$s0 = $s1 + $s2` (اجمع `$s1` و `$s2` وخزّن الناتج في `$s0`).',
        '`sub $s0, $s1, $s2` معناها: `$s0 = $s1 - $s2` (الترتيب مهم جدًا في الطرح: التاني ناقص التالت!).',
        '`addi $s0, $s1, 10` معناها: `$s0 = $s1 + 10` (الـ `i` معناها **Immediate** يعني رقم ثابت جوه التعليمة نفسها).',
        '**مفيش تعليمة `subi` في MIPS!** لو عايز تطرح ثابت زي `h - 5`، بتكتب `addi $t0, $s2, -5` (تجمع Immediate سالب — توفيرًا للـ Hardware!).',
        '**سجل الصفر `$zero` (`$0`):** متوصّل هاردوير على `0` ومستحيل يتغير! بنستخدمه عشان ننقل قيمة بين Registers: `add $t0, $s1, $zero` يعني `$t0 = $s1`.',
      ],
    },

    {
      kind: 'bridge',
      title: 'C ↔ MIPS Translation Bridge: Arithmetic Operations',
      subtitle: 'See how each C statement expands into fixed 3-operand MIPS instructions (Ex 2.1–2.2)',
      leftLabel: 'C Code',
      rightLabel: 'MIPS Assembly',
      rows: [
        {
          c: 'f = (g + h) - (i + j);   // f=$s0, g=$s1, h=$s2, i=$s3, j=$s4',
          mips: [
            'add $t0, $s1, $s2   # $t0 = g + h',
            'add $t1, $s3, $s4   # $t1 = i + j',
            'sub $s0, $t0, $t1   # f = $t0 - $t1',
          ],
          note: 'استخدمنا `$t0` و `$t1` كـ temporary registers عشان نحفظ القيم الوسطية.',
        },
        {
          c: 'f = g + (h - 5);         // Textbook Ex 2.1',
          mips: [
            'addi $t0, $s2, -5   # $t0 = h - 5 (no subi in MIPS!)',
            'add  $s0, $s1, $t0  # f = g + (h - 5)',
          ],
          note: 'أقل عدد ممكن هو تعليمتين فقط باستخدام Immediate سالب في `addi` بدل حجز register لثابت بلا داعي.',
        },
        {
          c: 'f = g + h + i;           // Textbook Ex 2.2 (reverse translation)',
          mips: [
            'add $s0, $s1, $s2   # f = g + h',
            'add $s0, $s3, $s0   # f = i + f = g + h + i',
          ],
          note: 'نقدر نعيد استخدام `$s0` كـ source و destination في نفس التعليمة لأن الـ CPU بيقرأ الـ Register File قبل ما يكتب الناتج.',
        },
      ],
    },

    {
      kind: 'code',
      language: 'mips',
      title: 'Try It Yourself: Computing f = (g + h) - (i + j)',
      code: `# Initialize: g=10, h=20, i=7, j=3
addi $s1, $zero, 10   # g = 10
addi $s2, $zero, 20   # h = 20
addi $s3, $zero, 7    # i = 7
addi $s4, $zero, 3    # j = 3

# Compute f = (g + h) - (i + j) = 30 - 10 = 20
add  $t0, $s1, $s2    # $t0 = 30
add  $t1, $s3, $s4    # $t1 = 10
sub  $s0, $t0, $t1    # $s0 (f) = 20`,
      caption: 'اضغط "Try in Lab" وشوف قيم `$t0`, `$t1`, `$s0` في الـ Register File بتتحدث خطوة بخطوة.',
      tryInLab: true,
    },

    {
      kind: 'concept',
      id: 'c201-regs',
      badge: '§2.3 · Register File',
      title: 'The 32 MIPS Registers: Names & Numeric IDs',
      titleEn: 'The 32 MIPS Registers',
      intuition:
        'الـ **Register File** هو "مكتب البروسيسور" — أسرع مكان يقدر يقرأ منه ويكتب فيه. الهاردوير ما بيعرفش أسماء زي `$t0` أو `$s3`، الهاردوير بيعرف بس أرقام من `0` لـ `31` (5 bits). الأسماء دي مجرد اختصارات مريحة للمبرمجين!',
      points: [
        'عددهم 32 Register بالظبط، وكل واحد عرضه 32 bit (4 bytes = 1 Word).',
        'المتغيرات الأساسية في البرنامج بنحطها عادة في `$s0`–`$s7` (**Saved registers**, أرقام `16`–`23`).',
        'الحسابات المؤقتة بنحطها في `$t0`–`$t7` (**Temporaries**, أرقام `8`–`15`) و `$t8`–`$t9` (أرقام `24`–`25`).',
        'تقدر تكتب في MIPS Assembly اسم السجل (`$t0`) أو رقمه مباشرة (`$8`) — الاتنين نفس الحاجة تمامًا.',
        '**Register Spilling (تفريغ السجلات — P&H §2.3 p. 71):** لما البرنامج يحتاج متغيرات أكتر من الـ 32 Register المتاحين، الـ Compiler بيحتفظ بالمتغيرات الأكثر استخدامًا داخل الـ Registers ويفرّغ الأقل استخدامًا مؤقتًا في الـ Memory، لأن الوصول للـ Register أسرع بكتير وأقل استهلاكًا للطاقة من الذاكرة.',
      ],
    },

    {
      kind: 'table',
      title: 'Complete 32-Register MIPS Reference Table (Exam & Encoding Guide)',
      headers: ['Number', 'Name', 'Standard Convention', 'Exam Note'],
      ltrColumns: [0, 1],
      rows: [
        ['$0', '$zero', 'Constant 0', 'مستحيل الكتابة عليه — أساسي في التصفير و `nor`'],
        ['$1', '$at', 'Assembler Temporary', 'محجوز للـ Assembler (ظهر في Final 2009 Q5 كـ `$1`)'],
        ['$2 – $3', '$v0 – $v1', 'Return Values / Results', 'مهم في التشفير! ظهر في Final 2013 Q4: `lw $v0, 4($v1)`'],
        ['$4 – $7', '$a0 – $a3', 'Arguments', 'أرقام `4` و `5` و `7` ظهرت في Final 2009 Q5'],
        ['$8 – $15', '$t0 – $t7', 'Temporaries', 'الأكثر تكرارًا! لاحظ: `$t0 = $8`، `$t1 = $9`، `$t4 = $12`'],
        ['$16 – $23', '$s0 – $s7', 'Saved Variables', 'القاعدة السريعة: رقم `$sK = 16 + K` (مثلاً `$s3 = 19`)'],
        ['$24 – $25', '$t8 – $t9', 'Extra Temporaries', 'تكملة للـ Temporaries بعد `$s7`'],
        ['$26 – $27', '$k0 – $k1', 'Reserved for OS Kernel', 'ممنوع استخدامه في كود المستخدم'],
        ['$28', '$gp', 'Global Pointer', 'مؤشر للبيانات العامة (Static Data)'],
        ['$29', '$sp', 'Stack Pointer', 'خارج نطاق الامتحان (§2.8 محذوف)'],
        ['$30', '$fp', 'Frame Pointer', 'خارج نطاق الامتحان (§2.8 محذوف)'],
        ['$31', '$ra', 'Return Address', 'خارج نطاق الامتحان (§2.8 محذوف)'],
      ],
      note: 'حيلة حفظ سريعة في 3 ثواني: `$t0..$t7` تبدأ من `8` (يعني `$tK = 8 + K`)، و `$s0..$s7` تبدأ من `16` (يعني `$sK = 16 + K`).',
    },

    {
      kind: 'callout',
      tone: 'exam',
      title: 'Dr. Ahmed Shawky Exam Style: Explicit Numeric Registers',
      body: 'في امتحانات الكورس، الدكتور كتير جدًا بيكتب أرقام الـ Registers مباشرة بدل الأسماء! مثلاً في **Midterm Nov 2026 Q1a** قال: *"The address of the array is in register 9... adding the content of register 12"* (يعني `$9` اللي هو `$t1` و `$12` اللي هو `$t4`)، وفي **Final 2009 Q5** كتب `lw $3, 10($4)` و `beq $3, $5, loop`. لازم تبقى مرتاح مع الصيغتين!',
    },

    {
      kind: 'concept',
      id: 'c201-memory',
      badge: '§2.3 · Load-Store Architecture',
      title: 'Memory Operands, lw/sw & Byte Addressing',
      titleEn: 'Memory Operands & Byte Addressing',
      intuition:
        'الـ 32 Register في الـ **Register File** صغيرين جدًا، مش هيكفّوا Array فيها 1000 عنصر! فالبرامج بتخزّن الـ Arrays في الـ Memory (RAM). لكن MIPS عبارة عن **Load-Store Architecture**: يعني عمليات الجمع والطرح ممنوع تلمس الذاكرة مباشرة — لازم الأول "تجيب" الرقم للـ Register بـ `lw`، تحسب عليه، وبعدين "ترجّعه" للذاكرة بـ `sw`.',
      points: [
        '**Load Word (`lw $t0, 8($s3)`):** هات 32-bit Word من الذاكرة عند الـ **Base Address** `$s3` + الـ **Offset** `8` وحطّها في `$t0`. (اتجاه النقل: **Memory → Register**).',
        '**Store Word (`sw $t0, 12($s3)`):** خد القيمة اللي في `$t0` واكتبها في الذاكرة عند العنوان `$s3 + 12`. (اتجاه النقل: **Register → Memory** — خد بالك `$t0` هنا هو المصدر اللي بيتخزّن!).',
        '**Byte Addressing (العنونة بالبايت — سر رقم 4!):** الذاكرة في MIPS مترقّمة بالـ **Byte** مش بالـ Word! وبما إن كل `int` (Word) حجمه **4 bytes**، فالعناصر المتتالية في Array عناوينها بتزيد بـ **4** مش بـ 1!',
        '**Alignment Restriction (`Word-Aligned` — قيد المحاذاة):** أي عنوان Word في `lw` أو `sw` لازم يكون **Word-Aligned** يعني يقبل القسمة على `4` (ينتهي بـ `00` في الـ Binary، يعني `0, 4, 8, 12, 16, ...`).',
      ],
    },

    {
      kind: 'diagram',
      variant: 'memory',
      title: 'MIPS Memory Layout (Byte Addressing — 1 Word = 4 Bytes)',
      caption: 'لاحظ إن `A[0]` عند Base+0، `A[1]` عند Base+4، `A[2]` (العنصر التالت!) عند Base+8، وهكذا.',
    },

    {
      kind: 'formula',
      title: 'Memory Address Formula for Array Element A[i]',
      latex: '\\text{Address}(A[i]) = \\text{Base}(A) + 4 \\times i',
      meaning:
        'للوصول لعنصر `int` عند الـ index `i` في Array يبدأ عند الـ **Base Address** `Base(A)` مع **Byte Addressing**، لازم تضرب `i` في `4` (حجم الـ Word بالبايت) وتجمعها على العنوان الأساسي.',
      variables: [
        { sym: '\\text{Base}(A)', desc: 'الـ **Base Address** لأول عنصر `A[0]`، بيبقى محفوظ في Register (مثل `$s3` أو `$9`).' },
        { sym: 'i', desc: 'ترتيب العنصر (0-based index: العنصر الأول `i=0`، التاني `i=1`، التالت `i=2`).' },
        { sym: '4 \\times i', desc: 'الـ **Byte Offset** (الإزاحة بالبايت) اللي بتتكتب برّه القوس في `lw` / `sw`.' },
      ],
      trap: 'أشهر غلطة: `&A[i+1] = &A[i] + 4` (دي للـ Addresses!) — إوعى تفتكر إن قيمة `A[i+1] = A[i] + 4`!',
    },

    {
      kind: 'callout',
      tone: 'trap',
      title: 'Midterm Nov 2026 Q1a Trap: "3rd Element" = Offset 8',
      body: 'السؤال قال: *"modify the 3rd element of an array... address of the array is in register 9"*. كتير من الطلبة في التوتر بيكتبوا `3($9)` أو `12($9)` والاتنين غلط!',
      items: [
        'العنصر الأول (1st element) = `A[0]` → الـ **Byte Offset** = `4 × 0 = 0` → `0($9)`.',
        'العنصر التاني (2nd element) = `A[1]` → الـ **Byte Offset** = `4 × 1 = 4` → `4($9)`.',
        'العنصر التالت (3rd element) = `A[2]` → الـ **Byte Offset** = `4 × 2 = 8` → **`8($9)`** (الإجابة الصح!).',
      ],
    },

    {
      kind: 'example',
      title: 'Worked Example 1: Array Load-Modify-Store (A[12] = h + A[8])',
      source: 'Patterson & Hennessy §2.3 (p. 71)',
      prompt:
        'Assume `h` is in `$s2` and the base address of integer array `A` is in `$s3`. Compile the C statement `A[12] = h + A[8];` into MIPS assembly.',
      code: 'A[12] = h + A[8];',
      language: 'c',
      steps: [
        {
          title: 'Step 1: Compute the Byte Offset for A[8]',
          detail: 'كل `int` بيساوي 4 bytes مع **Byte Addressing**، إذن الـ **Offset** لـ `A[8]` هو `8 × 4 = 32` bytes.',
          latex: '\\text{Offset}(A[8]) = 8 \\times 4 = 32',
        },
        {
          title: 'Step 2: Load A[8] from Memory into a Temporary Register',
          detail: 'بسبب الـ **Load-Store Architecture** ممنوع نجمع من الذاكرة مباشرة، فبنستخدم `lw` عشان نجيب `A[8]` في `$t0`.',
          code: 'lw   $t0, 32($s3)   # $t0 = A[8]',
          language: 'mips',
        },
        {
          title: 'Step 3: Add h + A[8]',
          detail: 'دلوقتي الاتنين في الـ **Register File** (`$s2` و `$t0`)، نقدر نجمعهم بـ `add`.',
          code: 'add  $t0, $s2, $t0  # $t0 = h + A[8]',
          language: 'mips',
        },
        {
          title: 'Step 4: Compute the Offset for A[12] and Store the Result',
          detail: 'الـ **Offset** لـ `A[12]` هو `12 × 4 = 48` bytes. نستخدم `sw` لكتابة `$t0` في الذاكرة.',
          code: 'sw   $t0, 48($s3)   # A[12] = h + A[8]',
          language: 'mips',
        },
      ],
      final: '`lw $t0, 32($s3)`  →  `add $t0, $s2, $t0`  →  `sw $t0, 48($s3)`',
      trap: 'متنساش في `sw $t0, 48($s3)` إن `$t0` هو القيمة اللي بتتخزن و `48($s3)` هو مكان التخزين في الذاكرة (عكس اتجاه `lw`).',
    },

    {
      kind: 'example',
      title: 'Worked Example 2: Reverse Translation & Instruction Minimization (Ex 2.4 & Ex 2.5)',
      source: 'Textbook Exercises 2.4 & 2.5 (p. 165)',
      prompt:
        'Given `f=$s0, g=$s1`, base of `A=$s6`, base of `B=$s7`: (a) Find the C statement for the MIPS code below. (b) Minimize the number of MIPS instructions.',
      code: `sll  $t0, $s0, 2     # $t0 = f * 4
add  $t0, $s6, $t0   # $t0 = &A[f]
sll  $t1, $s1, 2     # $t1 = g * 4
add  $t1, $s7, $t1   # $t1 = &B[g]
lw   $s0, 0($t0)     # f = A[f]
addi $t2, $t0, 4     # $t2 = &A[f + 1]
lw   $t0, 0($t2)     # $t0 = A[f + 1]
add  $t0, $t0, $s0   # $t0 = A[f + 1] + A[f]
sw   $t0, 0($t1)     # B[g] = $t0`,
      language: 'mips',
      steps: [
        {
          title: 'Step 1: Trace the Computed Addresses for A and B',
          detail: 'تعليمة `Shift Left Logical (sll)` بمقدار 2 بتضرب في 4 (هندرسها بالتفصيل في الدرس الرابع). إذن `$t0 = &A[f]` و `$t1 = &B[g]`.',
        },
        {
          title: 'Step 2: Interpret addi $t2, $t0, 4',
          detail: 'جمع `4` على عنوان `&A[f]` بيدّينا عنوان العنصر اللي بعده مباشرة `&A[f + 1]` (بسبب الـ **Byte Addressing**). ثم `lw $t0, 0($t2)` بتقرأ `A[f + 1]`.',
        },
        {
          title: 'Step 3: Write the Equivalent C Statement (Ex 2.4)',
          detail: 'القيمة اللي اتخزنت في `B[g]` هي `A[f] + A[f + 1]` (مع ملاحظة إن المتغير `f` نفسه اتغيّر وبقى `A[f]` في السطر الخامس).',
          code: 'B[g] = A[f] + A[f + 1];  // (with f updated to A[f])',
          language: 'c',
        },
        {
          title: 'Step 4: Minimize the Instruction Count (Ex 2.5)',
          detail: 'ليه نستخدم `addi $t2, $t0, 4` وبعدها `lw $t0, 0($t2)`؟ ما `lw` أصلًا فيها **Offset**! نستبدل السطرين بسطر واحد: `lw $t0, 4($t0)` فنوفّر تعليمة كاملة و register (`$t2`)!',
          code: `lw   $s0, 0($t0)     # f = A[f]
lw   $t0, 4($t0)     # $t0 = A[f + 1] directly via offset = 4!
add  $t0, $t0, $s0   # $t0 = A[f + 1] + A[f]
sw   $t0, 0($t1)     # B[g] = A[f] + A[f + 1]`,
          language: 'mips',
        },
      ],
      final: 'Ex 2.4: `B[g] = A[f] + A[f + 1];`  |  Ex 2.5: دمج `addi + lw` في `lw $t0, 4($t0)` يقلل الكود من 9 إلى 8 تعليمات.',
      shortcut: 'أول ما تشوف `addi $tx, $ty, 4` وبعدها `lw $tz, 0($tx)` اعرف فورًا إنها تتحول لـ `lw $tz, 4($ty)`.',
    },

    {
      kind: 'code',
      language: 'mips',
      title: 'Try It Yourself: Load & Modify the 3rd Element A[2] in Memory',
      code: `# Initialize base address of array A in $9 = 0x10010000 (Data Segment)
lui  $9, 0x1001       # $9 = 0x10010000 (valid user data address)
addi $12, $zero, 15   # Value to add in $12 = 15
addi $t0, $zero, 40   # Initial value for A[2] = 40
sw   $t0, 8($9)       # Store 40 into 3rd element A[2] (offset = 8)

# Modify 3rd element by adding $12
lw   $t0, 8($9)       # $t0 = A[2] = 40
add  $t0, $t0, $12    # $t0 = 40 + 15 = 55
sw   $t0, 8($9)       # A[2] = 55`,
      caption: 'تمهيد مباشر لفكرة Midterm Nov 2026 Q1a (قبل إضافة الـ Atomic Synchronization بـ `ll`/`sc` في الجزء التاني من الفصل).',
      tryInLab: true,
    },

    {
      kind: 'concept',
      id: 'c201-endian',
      badge: '§2.3 · Endianness',
      title: 'Byte Ordering: Big-Endian vs Little-Endian',
      titleEn: 'Byte Ordering: Big-Endian vs Little-Endian',
      intuition:
        'الرقم `0x12345678` مكون من 4 بايتات: البايت الأكبر (**MSB**) هو `0x12` والبايت الأصغر (**LSB**) هو `0x78`. لما نخزّنه في الذاكرة بداية من عنوان `0` (يعني في العناوين `0, 1, 2, 3`)، نحط مين في عنوان `0`؟ هنا المعماريات انقسمت لمدرستين!',
      points: [
        '**Big-Endian (مدرسة MIPS):** البايت الكبير (**MSB**) بيتحط أول واحد عند **أصغر عنوان** (`Address 0`). زي ما بنقرا الرقم من الشمال لليمين بالظبط!',
        '**Little-Endian (مدرسة Intel x86):** البايت الصغير (**LSB**) بيتحط أول واحد عند **أصغر عنوان** (`Address 0`). يعني البايتات بتترص بالعكس!',
        'خد بالك: ترتيب الـ **bits جوه البايت الواحد** ما بيتقلبش! اللي بيتقلب هو ترتيب الـ **4 bytes** بس (`0x12` بتفضل `0x12` مش `0x21`).',
      ],
    },

    {
      kind: 'diagram',
      variant: 'endian',
      title: 'Visual Comparison: Storing 0x12345678 in Big-Endian (MIPS) vs Little-Endian (x86)',
      caption: 'في Big-Endian الـ MSB (`0x12`) عند العنوان الأصغر؛ في Little-Endian الـ LSB (`0x78`) عند العنوان الأصغر.',
    },

    {
      kind: 'compare',
      title: 'Exam Quick Comparison: Big-Endian vs Little-Endian',
      left: {
        title: 'Big-Endian (MIPS)',
        badge: 'Big End First',
        tone: 'blue',
        items: [
          '**MSB (البايت الأكبر قيمة)** يتحط في **أصغر عنوان** (`Address 0`).',
          'الرقم `0x12345678` يتخزّن: `0→12, 1→34, 2→56, 3→78`.',
          'أسهل في القراءة للبشر وفي بروتوكولات الشبكات (**Network Byte Order**).',
          'مثال: **MIPS**، IBM Mainframes.',
        ],
      },
      right: {
        title: 'Little-Endian (x86)',
        badge: 'Little End First',
        tone: 'amber',
        items: [
          '**LSB (البايت الأصغر قيمة)** يتحط في **أصغر عنوان** (`Address 0`).',
          'الرقم `0x12345678` يتخزّن: `0→78, 1→56, 2→34, 3→12`.',
          'تقدر تقرأ نفس الرقم كـ 1-byte أو 2-byte أو 4-byte من نفس الـ Base Address.',
          'مثال: **Intel x86 / x86-64**، ومعظم أجهزة ARM الحديثة.',
        ],
      },
    },

    {
      kind: 'example',
      title: 'Worked Example 3: Storing 0xABCDEF12 in Memory (Ex 2.7)',
      source: 'Textbook Exercise 2.7 (p. 166)',
      prompt:
        'Show how the 32-bit value `0xABCDEF12` would be arranged in memory of a Big-Endian (MIPS) machine and a Little-Endian (x86) machine, assuming it is stored starting at address `0`.',
      steps: [
        {
          title: 'Step 1: Split the 32-Bit Word into 4 Bytes (2 Hex Digits = 1 Byte)',
          detail: 'البايتات من الأكبر (**MSB**) للأصغر (**LSB**) هي: `AB` (MSB)، ثم `CD`، ثم `EF`، ثم `12` (LSB).',
        },
        {
          title: 'Step 2: Arrange the Bytes by Endianness',
          detail: 'في **Big-Endian** ابدأ بالـ **MSB** (`AB`) عند عنوان `0`. في **Little-Endian** ابدأ بالـ **LSB** (`12`) عند عنوان `0`.',
          table: {
            headers: ['Byte Address', 'Big-Endian (MIPS)', 'Little-Endian (x86)'],
            rows: [
              ['Address 0', '0xAB (MSB)', '0x12 (LSB)'],
              ['Address 1', '0xCD', '0xEF'],
              ['Address 2', '0xEF', '0xCD'],
              ['Address 3', '0x12 (LSB)', '0xAB (MSB)'],
            ],
          },
        },
      ],
      final: 'Big-Endian: `[0→AB, 1→CD, 2→EF, 3→12]`  |  Little-Endian: `[0→12, 1→EF, 2→CD, 3→AB]`',
      trap: 'إوعى تقلب الرقمين جوه نفس البايت! يعني `0x12` في Little-Endian تفضل `0x12` مش `0x21`.',
    },

    {
      kind: 'check',
      question:
        'Given a 32-bit integer array `int A[]` whose base address is stored in `$s6`, which single MIPS instruction loads the **5th element** of `A` into `$t0`?',
      hint: 'العنصر الخامس (5th element) يعني `index = 4`، ومع Byte Addressing كل `int` بيساوي 4 bytes.',
      answer: '`lw $t0, 16($s6)` — لأن العنصر الخامس هو `A[4]`، والـ **Byte Offset** = `4 × 4 = 16`.',
    },
  ],
  keyTakeaways: [
    'مبادئ MIPS الـ 3: (1) Simplicity favors regularity (3 operands، طول 32-bit)، (2) Smaller is faster (Register File فيها 32 register فقط)، (3) Good design demands good compromises (3 instruction formats بنفس الطول).',
    'في MIPS مفيش `subi` (بنستخدم `addi` بـ Immediate سالب)، و `$zero` دايمًا بـ `0`، والعمليات الحسابية تشتغل على Registers فقط (**Load-Store Architecture**).',
    'الذاكرة **Byte-Addressed** وكل Word = 4 bytes و **Word-Aligned**: إذن عنوان `A[i]` هو `Base Address + 4*i`، والعنصر التالت هو `A[2]` بـ **Offset** = `8` (فخ Midterm Nov 2026 Q1a!).',
    'احفظ أرقام الـ **Register File** لأن د. أحمد شوقي بيكتب أرقام صريحة: `$t0..$t7 = 8..15`، `$s0..$s7 = 16..23`، `$v0/$v1 = 2/3`.',
    'MIPS هو **Big-Endian** (الـ **MSB** عند أصغر Address)، و x86 هو **Little-Endian** (الـ **LSB** عند أصغر Address) بدون قلب الـ bits جوه البايت.',
  ],
  quiz: [
    {
      id: 'q-c201-1',
      topic: 'ch2-basics-memory',
      difficulty: 'easy',
      type: 'mcq',
      prompt: 'Which MIPS hardware design principle explains why MIPS has only 32 general-purpose registers instead of 512?',
      options: [
        'Smaller is faster',
        'Simplicity favors regularity',
        'Good design demands good compromises',
        'Make the common case fast',
      ],
      answer: 'Smaller is faster',
      explanation:
        'حسب مبدأ **Smaller is faster (Design Principle 2)**، وجود عدد كبير جدًا من الـ Registers في الـ Register File بيزوّد طول المسارات الكهربائية وزمن القراءة، فبيبطّأ الـ Clock Cycle. عشان كده MIPS اكتفى بـ 32 Register بس.',
      source: '§2.3 (p. 67)',
    },
    {
      id: 'q-c201-2',
      topic: 'ch2-basics-memory',
      difficulty: 'exam',
      type: 'numeric',
      prompt:
        'An array of 32-bit integers starts at the base address held in `$9`. What byte offset should be used in `lw $t0, offset($9)` to access the 3rd element of the array?',
      answer: 8,
      tolerance: 0,
      unit: 'bytes',
      expectFormat: 'decimal',
      diagnoseWrong: [
        { value: 3, message: 'نسيت تضرب في 4 (Byte Addressing) ونسيت إن الترقيم بيبدأ من 0! العنصر التالت هو index 2، والـ Offset = `2 × 4 = 8`.' },
        { value: 12, message: 'قريب جدًا! لكن الـ 3rd element هو `A[2]` مش `A[3]`. الـ Byte Offset = `2 × 4 = 8`.' },
        { value: 2, message: 'الـ index فعلًا 2، بس مع **Byte Addressing** كل Word = 4 bytes، فاضرب `2 × 4 = 8`!' },
      ],
      explanation:
        'العنصر الأول `A[0]` عند **Offset** `0`، التاني `A[1]` عند `4`، والتالت `A[2]` عند `2 × 4 = 8` bytes. ده نفس الفخ اللي جه في **Midterm Nov 2026 Q1a**!',
      pitfall: 'دايمًا حوّل "k-th element" لـ 0-based index `k - 1` الأول، وبعدين اضرب في `4` (حجم الـ Word بالبايت).',
      source: 'Midterm Nov 2026 Q1a',
    },
    {
      id: 'q-c201-3',
      topic: 'ch2-basics-memory',
      difficulty: 'easy',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'True',
      explanation:
        '**True!** معمارية MIPS هي **Load-Store Architecture**: تعليمات الحساب زي `add` و `sub` تشتغل على الـ **Register File** فقط، والوصول للذاكرة يتم حصريًا عبر تعليمات النقل زي `lw` و `sw`.',
      prompt:
        'MIPS is a Load-Store architecture, meaning arithmetic instructions like `add` and `sub` can only operate on registers, never directly on memory addresses.',
      source: '§2.3',
    },
    {
      id: 'q-c201-4',
      topic: 'ch2-basics-memory',
      difficulty: 'medium',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'False',
      prompt:
        'MIPS provides a built-in `subi` instruction for subtracting constants, and adjacent 32-bit words in memory differ in address by 1.',
      explanation:
        '**False!** فيه غلطتين هنا: (1) مفيش تعليمة `subi` في MIPS (بنستخدم `addi` بـ Immediate سالب زي `addi $t0, $s1, -5`)، و (2) الذاكرة شغالة بـ **Byte Addressing**، فكل Wordين متتاليين الفرق بين عناوينهم **4** مش 1!',
      pitfall: 'في أسئلة True/False اقرا الجملة كلها للآخر — نص واحد غلط يخلّي الجملة كلها False.',
      source: '§2.2–§2.3',
    },
    {
      id: 'q-c201-5',
      topic: 'ch2-basics-memory',
      difficulty: 'medium',
      type: 'mcq',
      prompt:
        'Assume `h` is in `$s2` and the base address of 32-bit integer array `A` is in `$s3`. Which MIPS sequence correctly implements `A[12] = h + A[8];`?',
      options: [
        'lw $t0, 8($s3); add $t0, $s2, $t0; sw $t0, 12($s3)',
        'lw $t0, 48($s3); add $t0, $s2, $t0; sw $t0, 32($s3)',
        'sw $t0, 32($s3); add $t0, $s2, $t0; lw $t0, 48($s3)',
        'lw $t0, 32($s3); add $t0, $s2, $t0; sw $t0, 48($s3)',
      ],
      answer: 'lw $t0, 32($s3); add $t0, $s2, $t0; sw $t0, 48($s3)',
      explanation:
        '`A[8]` عند Byte Offset = `8 × 4 = 32` من الـ Base Address `$s3`، بنجيبه بـ `lw $t0, 32($s3)`. بعدين نجمع عليه `h` (`$s2`) بـ `add $t0, $s2, $t0`. وأخيرًا نخزنه في `A[12]` عند Offset = `12 × 4 = 48` بـ `sw $t0, 48($s3)`.',
      source: '§2.3 (p. 71)',
    },
    {
      id: 'q-c201-6',
      topic: 'ch2-basics-memory',
      difficulty: 'medium',
      type: 'mcq',
      prompt:
        'If the 32-bit word `0xABCDEF12` is stored starting at byte address `0` on a **Big-Endian (MIPS)** machine, which byte is stored at address `0` and which byte is stored at address `3`?',
      options: [
        'Address 0: 0x12, Address 3: 0xAB',
        'Address 0: 0xBA, Address 3: 0x21',
        'Address 0: 0xAB, Address 3: 0x12',
        'Address 0: 0xEF, Address 3: 0xCD',
      ],
      answer: 'Address 0: 0xAB, Address 3: 0x12',
      explanation:
        'في **Big-Endian (MIPS)** البايت الأكبر قيمة (**MSB = `0xAB`**) بيتخزن عند أصغر عنوان (`Address 0`)، والبايت الأصغر (**LSB = `0x12`**) عند أكبر عنوان (`Address 3`). العكس (`0x12` في `0`) بيحصل في **Little-Endian (x86)**.',
      source: 'Textbook Ex 2.7',
    },
    {
      id: 'q-c201-7',
      topic: 'ch2-basics-memory',
      difficulty: 'easy',
      type: 'numeric',
      prompt: 'What is the numeric register ID (0–31) of MIPS register `$s3`?',
      answer: 19,
      tolerance: 0,
      expectFormat: 'decimal',
      diagnoseWrong: [
        { value: 3, message: '`$3` هو `$v1`! سجلات `$s0..$s7` في الـ Register File بتبدأ من 16، إذن `$s3 = 16 + 3 = 19`.' },
        { value: 11, message: '`$11` هو `$t3` (`8 + 3`)! أما `$s3` فبيبدأ من 16: `16 + 3 = 19`.' },
        { value: 16, message: '`$16` هو `$s0`. عدّ 3 كمان: `$s3 = 16 + 3 = 19`.' },
      ],
      explanation: 'القاعدة الذهبية في الـ **Register File**: سجلات `$s0` إلى `$s7` أرقامها `16` إلى `23`، إذن `$s3 = 16 + 3 = 19`.',
      source: '§2.3 Register Table',
    },
  ],
}
