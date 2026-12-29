import type { Lesson } from '../../../types'

export const lessonC202: Lesson = {
  id: 'c2-02-numbers-binary',
  chapter: 2,
  order: 2,
  title: "Binary/Hex, Two's Complement, Sign Extension & Overflow",
  titleEn: "Binary/Hex, Two's Complement, Sign Extension & Overflow",
  summary:
    'إزاي البروسيسور بيفهم الأرقام السالبة بدون إشارة ماينص؟ هنتقن التحويل الفوري بين Binary و Hex، نظام Two’s Complement، اختصار السالب في ثانيتين (تمهيد لـ Offset `-4` في Midterm Nov 2026)، الفرق القاتل بين Sign Extension و Zero Extension، وقواعد الـ Overflow.',
  minutes: 25,
  difficulty: 'medium',
  topic: 'ch2-numbers',
  sections: [
    {
      section: '§2.4 Signed and Unsigned Numbers',
      pages: 'pp. 73–80',
      note: "Binary/Hex conversion, Two's Complement, Sign vs Zero Extension, Overflow & add/addu",
    },
  ],
  examBadges: ['Midterm Nov 2026 Q3 (offset = -4)', 'Final 2009 Q5', 'Ex 2.8, 2.12–2.13'],
  anchors: [
    { id: 'c202-map', label: 'Lesson Map' },
    { id: 'c202-hex', label: 'Fast Binary ↔ Hex' },
    { id: 'c202-twos', label: "Two's Complement & Signed Numbers" },
    { id: 'c202-ext', label: 'Sign Extension vs Zero Extension' },
    { id: 'c202-overflow', label: 'Overflow Rules & add vs addu' },
  ],
  blocks: [
    {
      kind: 'mindmap',
      id: 'c202-map',
      title: 'Number Representation Map (§2.4)',
      subtitle: 'Mathematical Foundation for Signed Immediates & Backward Branch Offsets',
      root: {
        id: 'root',
        label: 'Numbers in MIPS (§2.4)',
        sublabel: '32-bit Words & 16-bit Immediates',
        tone: 'blue',
        children: [
          {
            id: 'h',
            label: 'Binary ↔ Hex',
            sublabel: '4 bits = 1 Hex digit (Nibble)',
            tone: 'emerald',
          },
          {
            id: 't',
            label: "Two's Complement",
            sublabel: 'MSB = −2ⁿ⁻¹',
            tone: 'violet',
          },
          {
            id: 'n',
            label: 'Negation Shortcut',
            sublabel: 'Invert + 1 (or Right-to-Left)',
            tone: 'amber',
          },
          {
            id: 'e',
            label: 'Extension (16 → 32-bit)',
            sublabel: 'Sign Extension vs Zero Extension',
            tone: 'rose',
          },
          {
            id: 'o',
            label: 'Overflow & addu/addiu',
            sublabel: 'Same signs → Opposite sign',
            tone: 'blue',
          },
        ],
      },
    },

    {
      kind: 'concept',
      id: 'c202-hex',
      badge: '§2.4 · Exam Speed',
      title: 'Binary ↔ Hexadecimal Instant Conversion (4-Bit Rule)',
      titleEn: 'Binary ↔ Hexadecimal Instant Conversion',
      intuition:
        'كتابة 32 بت متواصلين زي `10001100011000100000000000000100` في الامتحان بتزغلل العين وتزوّد فرص الغلط. عشان كده المهندسين بيستخدموا نظام **Hexadecimal (Base 16)**: لأن $16 = 2^4$، كل 4 bits (**Nibble**) بتتحول لرقم Hex واحد مباشرة من غير أي قسمة ولا ضرب طويل.',
      points: [
        'أي كلمة MIPS طولها 32 bit = بالضبط 8 أرقام Hex (مثلاً `0x8C620004`).',
        'أي ثابت **Immediate** في I-format طوله 16 bit = بالضبط 4 أرقام Hex (مثلاً `-4` هي `0xFFFC`).',
        'طريقة القراءة السريعة لأي 4 bits: اجمع أوزان الوحايد من أوزان **8 – 4 – 2 – 1** (مثلاً `1100` = `8 + 4 = 12 = C`).',
      ],
    },

    {
      kind: 'table',
      title: '4-Bit Nibble Reference Table (Instant Hex Conversion)',
      headers: ['Hex', 'Decimal', '4-bit Binary (8-4-2-1)', 'Hex', 'Decimal', '4-bit Binary (8-4-2-1)'],
      ltrColumns: [0, 1, 2, 3, 4, 5],
      rows: [
        ['0', '0', '0000', '8', '8', '1000'],
        ['1', '1', '0001', '9', '9', '1001'],
        ['2', '2', '0010', 'A', '10', '1010'],
        ['3', '3', '0011', 'B', '11', '1011'],
        ['4', '4', '0100', 'C', '12', '1100'],
        ['5', '5', '0101', 'D', '13', '1101'],
        ['6', '6', '0110', 'E', '14', '1110'],
        ['7', '7', '0111', 'F', '15', '1111'],
      ],
      note: 'حفظ علامات سريعة: `A=10 (1010)`، `C=12 (1100)`، `F=15 (1111)`، وأي رقم يبدأ بـ `8..F` يبقى الـ **MSB** بتاعه `1` (يعني سالب في **Two’s Complement**!).',
    },

    {
      kind: 'concept',
      id: 'c202-twos',
      badge: '§2.4 · Core Representation',
      title: "Unsigned vs Signed Two's Complement",
      titleEn: "Unsigned vs Signed Two's Complement",
      intuition:
        'ليه كل الكمبيوترات الحديثة بتستخدم **Two’s Complement** لتمثيل الأرقام السالبة ومش Sign-Magnitude؟ عشان سببين عبقريين: أولًا مفيش "صفر موجب وصفر سالب" (الصفر واحد بس `0x00000000`)، وثانيًا نفس دائرة الجمع (Adder) تجمع الموجب والسالب من غير أي دوائر إضافية!',
      points: [
        '**السر كله في الـ MSB (آخر Bit على الشمال):** في الـ Unsigned وزنها موجب $+2^{n-1}$، أما في الـ **Two’s Complement** فوزنها **سالب** $-2^{n-1}$! وباقي الـ bits أوزانها موجبة عادي جدًا.',
        '**إزاي تعرف الإشارة بمجرد النظر؟** لو الـ **MSB** = `0` (يعني أول رقم Hex من `0` لـ `7`) فالرقم **موجب أو صفر**. لو الـ **MSB** = `1` (أول رقم Hex من `8` لـ `F`) فالرقم **سالب**!',
        '**رقم كلّه وحايد (`0xFFFFFFFF` أو `0xFFFF`):** قيمته دايمًا **`-1`** في **Two’s Complement** (مهما كان عدد الـ bits!).',
        '**عدم التماثل في المدى:** السالب دايمًا يزيد عن الموجب بـ `1` لأن الصفر أخد خانة من نص الموجب (مثلاً في 16-bit: من `-32,768` لـ `+32,767`).',
      ],
    },

    {
      kind: 'formula',
      title: "General Value Formula for n-Bit Two's Complement",
      latex: 'x = -b_{n-1} \\cdot 2^{n-1} + \\sum_{i=0}^{n-2} b_i \\cdot 2^i',
      meaning:
        'الـ **MSB** ($b_{n-1}$) وزنها سالب، وباقي الـ bits من `0` لـ `n-2` أوزانها موجبة. لو عايز تحوّل بسرعة من Unsigned لـ Signed لرقم سالب: اطرح $2^n$ من قيمته الـ Unsigned.',
      variables: [
        { sym: 'b_{n-1}', desc: 'الـ Sign Bit (**MSB**): لو `1` تطرح $2^{n-1}$، لو `0` فالرقم موجب.' },
        { sym: '[-2^{n-1},\\; 2^{n-1}-1]', desc: 'المدى الكامل لأي عدد Signed في **Two’s Complement** طوله `n` bit.' },
      ],
      trap: 'انتبه! رقم `0x80000000` (واحد وعلى يمينه 31 صفر) هو أصغر رقم سالب ($-2^{31} = -2,147,483,648$) ومالوش مقابل موجب في 32-bit!',
    },

    {
      kind: 'table',
      title: 'Key Integer Ranges in MIPS',
      headers: ['Bit Width', 'MIPS Usage', 'Unsigned Range', "Signed (Two's Comp) Range"],
      ltrColumns: [0, 2, 3],
      rows: [
        ['8-bit (Byte)', 'حرف أو بايت واحد (1 Byte)', '0 .. 255', '-128 .. +127'],
        ['16-bit (Halfword)', 'حقل Immediate في I-format (`addi`, `lw`, `beq`)', '0 .. 65,535', '-32,768 .. +32,767'],
        ['32-bit (Word)', 'Register كامل أو `int`', '0 .. 4,294,967,295', '-2,147,483,648 .. +2,147,483,647'],
      ],
    },

    {
      kind: 'table',
      title: 'Signed Integer Representations Compared (§2.4, p. 79)',
      headers: ['Representation', 'How Negative Values Work', '4-Bit Range', '-1 (4-bit)', 'Hardware Trade-Off'],
      ltrColumns: [0, 2, 3],
      rows: [
        ['Sign-Magnitude', 'MSB = sign (`0` pos, `1` neg); remaining bits = magnitude', '-7 .. +7', '1001', 'لها صفران (`+0`, `-0`) وتحتاج فحص إشارة قبل الجمع/الطرح'],
        ["One's Complement", 'اقلب كل الـ bits (Invert all bits)', '-7 .. +7', '1110', 'لها صفران (`0000`, `1111`) وتحتاج end-around carry'],
        ["Two's Complement", 'MSB وزنه سالب ($-2^{n-1}$)؛ السالب = Invert + 1', '-8 .. +7', '1111', 'صفر واحد فقط ونفس دائرة الجمع لكل العمليات (معيار MIPS)'],
        ['Biased Notation', 'يُخزَّن `value + Bias` (مثلاً `Bias = 7` في 4-bit)', '-7 .. +8', '0110 (6)', 'المقارنة الـ unsigned تطابق الترتيب العددي (تُستخدم في IEEE 754 exponents)'],
      ],
    },

    {
      kind: 'callout',
      tone: 'tip',
      title: '2-Second Negation Shortcut (Invert + 1 / Right-to-Left)',
      body: 'لتحويل أي رقم لمقابله السالب في **Two’s Complement** (أو العكس من سالب لموجب عشان تقرأ قيمته): عندك طريقتين مضمونين 100%:',
      items: [
        '**الطريقة الرسمية (Invert + 1):** اقلب كل `0` لـ `1` وكل `1` لـ `0` (One’s Complement)، وبعدين اجمع `+1`.',
        '**الطريقة الصاروخية (من اليمين للشمال — من الـ LSB):** امشي من اليمين؛ **سيب** كل الأصفار و**أول `1`** يقابلك زي ما هما، و**اقلب** كل الـ bits اللي على شماله!',
        '**مثال سريع على `-4` (في 8-bit):** الموجب `4` = `0000 0100`. سيب `100` زي ما هي واقلب الباقي → `1111 1100` (`0xFC`) في ثانية واحدة!',
      ],
    },

    {
      kind: 'example',
      title: 'Worked Example 1: Converting -4 to 16-Bit Hex (Midterm Nov 2026 Q3 Prep)',
      source: 'Direct Prep for Backward Branch Encoding — Midterm Nov 2026 Q3',
      prompt: "Convert `-4` into a 16-bit signed two's complement binary and hexadecimal value.",
      steps: [
        {
          title: 'Step 1: Write +4 in 16-Bit Binary',
          detail: 'الرقم `+4` في 16 bit هو 13 صفر ثم `100`:',
          code: '0000 0000 0000 0100   (0x0004)',
          language: 'binary',
        },
        {
          title: "Step 2: Invert All Bits (One's Complement)",
          detail: 'كل `0` يبقى `1` وكل `1` يبقى `0`:',
          code: '1111 1111 1111 1011   (0xFFFB)',
          language: 'binary',
        },
        {
          title: "Step 3: Add +1 (Two's Complement)",
          detail: '`1011 + 1 = 1100` (اللي هي `C` في الـ Hex):',
          code: '1111 1111 1111 1100   (0xFFFC)',
          language: 'binary',
        },
        {
          title: 'Step 4: Double-Check with the Right-to-Left Shortcut',
          detail: 'في `0000 0000 0000 0100`: سيب `100` على اليمين (جهة الـ **LSB**) واقلب الـ 13 صفر اللي على شمالها لوحايد → `1111 1111 1111 1100 = 0xFFFC`. تطابق 100%!',
        },
      ],
      final: '16-bit Binary: `1111 1111 1111 1100`  |  Hex: `0xFFFC`',
      verify: 'اجمع `0x0004 + 0xFFFC = 0x10000` → بعد حذف الـ Carry (bit 16) الناتج `0x0000`! إذن `0xFFFC` هو فعلاً `-4`.',
    },

    {
      kind: 'example',
      title: 'Worked Example 2: Interpreting 0xABCDEF12 as Unsigned & Signed (Ex 2.8)',
      source: 'Textbook Exercise 2.8 (p. 166)',
      prompt: "Translate the 32-bit hexadecimal number `0xABCDEF12` into decimal (both unsigned and signed 32-bit two's complement).",
      steps: [
        {
          title: 'Step 1: Compute the Unsigned Decimal Value',
          detail: 'فك كل خانة Hex بضربها في قوى الـ 16 ($A=10, B=11, C=12, D=13, E=14, F=15$):',
          latex: '10\\cdot16^7 + 11\\cdot16^6 + 12\\cdot16^5 + 13\\cdot16^4 + 14\\cdot16^3 + 15\\cdot16^2 + 1\\cdot16^1 + 2 = 2{,}882{,}400{,}018',
        },
        {
          title: 'Step 2: Check the Sign Bit (MSB) for Signed 32-Bit',
          detail: 'أول رقم Hex على الشمال هو `A = 1010`، يعني الـ **MSB** = `1` → إذن العدد **سالب** في **Two’s Complement**!',
        },
        {
          title: 'Step 3: Compute the Signed Value by Subtracting 2^32',
          detail: 'بدل ما تقلب 32 bit يدويًا، اطرح $2^{32} = 4{,}294{,}967{,}296$ من القيمة الـ Unsigned:',
          latex: '2{,}882{,}400{,}018 - 4{,}294{,}967{,}296 = -1{,}412{,}567{,}278',
        },
      ],
      final: 'Unsigned: `2,882,400,018`  |  Signed 32-bit: `-1,412,567,278`',
      shortcut: 'لأي رقم 32-bit يبدأ بـ `8..F` (يعني MSB = 1): القيمة السالبة = $\\text{Unsigned} - 2^{32}$.',
    },

    {
      kind: 'concept',
      id: 'c202-ext',
      badge: '§2.4 · Bit Extension',
      title: 'Sign Extension vs Zero Extension (16-Bit to 32-Bit)',
      titleEn: 'Sign Extension vs Zero Extension',
      intuition:
        'الـ ALU جوه MIPS شغال دايمًا على **32 bit**، بس الثابت **Immediate** جوه تعليمة **I-format** (زي `addi` أو `andi`) طوله **16 bit بس**! فلازم نوسّعه لـ 32 bit قبل ما يدخل الـ ALU. يا ترى نملأ الـ 16 خانة اللي على الشمال بإيه؟',
      points: [
        '**Sign Extension (تمديد الإشارة):** انسخ bit 15 (الـ Sign Bit) وكررها في الخانات من 16 لـ 31. ده بيحافظ على القيمة السالبة والموجبة في Two’s Complement زي ما هي (`-4` كـ 16-bit هي `0xFFFC` → تتمدد لـ `0xFFFFFFFC` وتفضل `-4`).',
        '**Zero Extension (تمديد بالأصفار):** املأ الخانات من 16 لـ 31 بأصفار (`0`) دايمًا، حتى لو bit 15 كانت `1`. لأن العمليات المنطقية (`andi`, `ori`, `xori`) بتتعامل مع الـ Immediate كـ **Bit Mask** (نمط بتات) مش كرقم سالب.',
      ],
    },

    {
      kind: 'table',
      title: 'Visual Trace: 16-Bit → 32-Bit Sign Extension vs Zero Extension',
      headers: ['Case (16-Bit imm)', 'Bit 15 (Sign)', 'Extended Upper [31:16]', 'Lower [15:0]', '32-Bit Result (Hex & Meaning)'],
      ltrColumns: [0, 1, 2, 3, 4],
      rows: [
        ['`0xFFFC` (-4) → Sign-Ext', '`1`', '`1111 1111 1111 1111` (copy 1)', '`1111 1111 1111 1100`', '`0xFFFFFFFC` (still `-4`!)'],
        ['`0xFFFC` → Zero-Ext', '`1`', '`0000 0000 0000 0000` (pad 0)', '`1111 1111 1111 1100`', '`0x0000FFFC` (`+65,532`, upper cleared)'],
        ['`0x0004` (+4) → Both', '`0`', '`0000 0000 0000 0000`', '`0000 0000 0000 0100`', '`0x00000004` (`+4`, identical!)'],
      ],
      note: 'الفرق بين Sign Extension و Zero Extension يظهر فقط لما bit 15 تساوي `1` (يعني أي Immediate يبدأ بـ `8..F` في الـ Hex، زي `0x8000..0xFFFF`).',
    },

    {
      kind: 'compare',
      title: 'Which MIPS Instructions Use Sign Extension vs Zero Extension?',
      left: {
        title: 'Sign Extension (Copy Bit 15)',
        badge: 'Arithmetic, Memory & Branches',
        tone: 'blue',
        items: [
          '`addi`, `addiu` (خد بالك حتى `addiu` بتعمل **Sign Extension**!)',
          '`lw`, `sw`, `ll`, `sc` (الـ **Offset** ممكن يكون سالب!)',
          '`beq`, `bne` (الـ **Conditional Branch** للخلف بـ **Offset** سالب!)',
          '`slti`, `sltiu` (بتعمل **Sign Extension** قبل المقارنة!)',
          'مثال: `0xFFFC` (-4) → **`0xFFFFFFFC`** (-4).',
        ],
      },
      right: {
        title: 'Zero Extension (Pad with 0s)',
        badge: 'Logical Bit Masks',
        tone: 'rose',
        items: [
          '`andi` (Bitwise AND Immediate)',
          '`ori` (Bitwise OR Immediate)',
          '`xori` (Bitwise XOR Immediate)',
          'السبب: الـ **Immediate** هنا **Bit Mask** (نمط بتات) مش عدد سالب.',
          'مثال: `0xFFFC` → **`0x0000FFFC`** (الـ 16 bit العلوية أصفار!).',
        ],
      },
    },

    {
      kind: 'callout',
      tone: 'trap',
      title: 'Two Deadly Extension Traps (addiu & andi -1)',
      body: 'كتير جدًا بيقعوا في الفخين دول في أسئلة الـ MCQ والـ True/False:',
      items: [
        '**فخ 1 (`addiu`):** حرف الـ `u` في `addiu` معناه "تجاهل الـ **Overflow**" **مش** "**Zero Extension**"! تعليمة `addiu` لسه بتعمل **Sign Extension** للـ **Immediate**!',
        '**فخ 2 (`andi` مع `-1`):** في `andi $t2, $t2, -1`، الثابت `-1` بيتخزن كـ 16-bit `0xFFFF`، وبعدين `andi` بيمدده بـ **Zero Extension** لـ `0x0000FFFF` — يعني هيصفّر الـ 16 bit العلوية من `$t2`!',
      ],
    },

    {
      kind: 'concept',
      id: 'c202-overflow',
      badge: '§2.4 & Ch 3 §3.2 · Ex 2.12–2.13',
      title: 'Signed Overflow Detection & add vs addu',
      titleEn: 'Overflow Detection & Unsigned Arithmetic',
      intuition:
        'الـ Register زي عدّاد عربية أقصى رقم فيه 32 bit. لو جمعت رقمين موجبين كبار جدًا والناتج طلع أكبر من $+2^{31}-1$، العدّاد هيلف ويدخل في خانة الأرقام السالبة! الكارثة دي اسمها **Overflow**.',
      points: [
        '**قاعدة الجمع الذهبية:** لو جمعت **موجب + سالب**، **مستحيل** يحصل **Overflow**! (لأن الناتج دايمًا أقرب للصفر). الـ **Overflow** في الجمع يحصل بس لو `(+) + (+) = (-)` أو `(-) + (-) = (+)`.',
        '**قاعدة الطرح الذهبية:** لو طرحت رقمين **ليهم نفس الإشارة** (`(+) - (+)` أو `(-) - (-)`), **مستحيل** يحصل **Overflow**! يحصل بس لو `(+) - (-) = (-)` أو `(-) - (+) = (+)`.',
        '**`add` / `addi` / `sub`:** بتفحص الـ **Overflow**، ولو حصل بترفع **Exception (Trap)** وتوقف البرنامج (تستخدمها لغات زي Ada و Fortran).',
        '**`addu` / `addiu` / `subu`:** بتنفذ نفس الجمع والطرح بالظبط لكن **بتتجاهل الـ Overflow** ومش بترفع Exception! عشان كده الـ **Compiler** بتاع لغة C بيستخدم `addu`/`addiu`/`subu` لحسابات الـ `int` والـ pointers.',
      ],
    },

    {
      kind: 'table',
      title: '1-Second Signed Overflow Detection Table',
      headers: ['Operation', 'Sign of A', 'Sign of B', 'When Does Signed Overflow Occur?'],
      ltrColumns: [0],
      rows: [
        ['A + B', 'Positive (+)', 'Positive (+)', 'لو الناتج طلع سالب (`-`) يعني `MSB = 1`'],
        ['A + B', 'Negative (-)', 'Negative (-)', 'لو الناتج طلع موجب (`+`) يعني `MSB = 0`'],
        ['A + B', 'Different', 'Different', 'مستحيل (Never)'],
        ['A - B', 'Positive (+)', 'Negative (-)', 'لو الناتج طلع سالب (`-`)'],
        ['A - B', 'Negative (-)', 'Positive (+)', 'لو الناتج طلع موجب (`+`)'],
        ['A - B', 'Same', 'Same', 'مستحيل (Never)'],
      ],
    },

    {
      kind: 'example',
      title: 'Worked Example 3: Detecting Signed Overflow in Add & Sub (Ex 2.12)',
      source: 'Textbook Exercise 2.12 (p. 167)',
      prompt:
        'Assume `$s0 = 0x80000000` and `$s1 = 0xD0000000`. Find `$t0` and determine whether signed overflow occurs for: (a) `add $t0, $s0, $s1` and (b) `sub $t0, $s0, $s1`.',
      steps: [
        {
          title: 'Step 1: Determine the Sign of Both Inputs',
          detail: 'أول رقم Hex في `$s0` هو `8` (`1000`، يعني **MSB = 1**) → **سالب** ($-2^{31}$). وأول رقم Hex في `$s1` هو `D` (`1101`) → **سالب** أيضًا.',
        },
        {
          title: 'Step 2: Compute (a) add $t0, $s0, $s1',
          detail: 'اجمع بالـ Hex: `0x8 + 0xD = 8 + 13 = 21 = 0x15`. نحذف الـ Carry (bit 32) يتبقى `0x50000000`.',
          latex: '\\text{0x80000000} + \\text{0xD0000000} = (1)\\,\\text{0x50000000} \\to \\$t0 = \\text{0x50000000}',
        },
        {
          title: 'Step 3: Check Signed Overflow for (a)',
          detail: 'جمعنا **سالب + سالب** والناتج بدأ بـ `5` (`0101` → **موجب**, MSB = 0)! إذن **حصل Signed Overflow** (والنتيجة غير صحيحة رياضيًا).',
        },
        {
          title: 'Step 4: Compute (b) sub $t0, $s0, $s1',
          detail: 'اطرح `0x80000000 - 0xD0000000`: نستلف `0x10` → `(16 + 8) - 13 = 11 = 0xB`، إذن `$t0 = 0xB0000000`.',
          latex: '\\text{0x80000000} - \\text{0xD0000000} = \\text{0xB0000000}',
        },
        {
          title: 'Step 5: Check Signed Overflow for (b)',
          detail: 'طرحنا **سالب - سالب** (نفس الإشارة!) — من الجدول مستحيل يحصل **Overflow**! وفعلًا الناتج `0xB0000000` (`-1,342,177,280`) سليم 100%.',
        },
      ],
      final: '(a) `$t0 = 0x50000000` → **Overflow!**  |  (b) `$t0 = 0xB0000000` → **No Overflow**',
    },

    {
      kind: 'example',
      title: 'Worked Example 4: Finding the Overflow Input Range (Ex 2.13)',
      source: 'Textbook Exercise 2.13.1 (p. 167)',
      prompt: 'Assume `$s0 = 128`. For `add $t0, $s0, $s1`, what range of values for `$s1` would cause signed overflow?',
      steps: [
        {
          title: 'Step 1: Identify Which Sign Direction Can Overflow',
          detail: 'بما إن `$s0 = +128` (موجب)، فالـ **Overflow** ممكن يحصل بس لو `$s1` كان موجب كبير بحيث المجموع يتعدى أقصى موجب 32-bit ($2^{31} - 1$).',
        },
        {
          title: 'Step 2: Solve the Inequality for $s1',
          detail: 'عايزين `128 + $s1 > 2³¹ - 1`:',
          latex: '\\$s1 > (2^{31} - 1) - 128 = 2^{31} - 129 = 2{,}147{,}483{,}519',
        },
      ],
      final: 'يحدث **Signed Overflow** لأي قيمة `$s1` في المدى: `2,147,483,520 ≤ $s1 ≤ 2,147,483,647` (أي `$s1 > 2³¹ - 129`).',
    },

    {
      kind: 'check',
      question: "What is the signed decimal value of the 16-bit two's complement hexadecimal number `0xFFFB`?",
      hint: '`0xFFFF` هو `-1` في Two’s Complement، اطرح منه كام عشان توصل لـ `0xFFFB`؟ (أو Invert + 1).',
      answer: '`-5`! بالطريقة السريعة: اقلب `0xFFFB` (`...1011`) → `0x0004` (`...0100`) + 1 = `5`، وبما إن الـ **MSB = `1`** يبقى `-5`.',
    },
  ],
  keyTakeaways: [
    'كل 4 bits = رقم Hex واحد: كلمة 32-bit = 8 أرقام Hex، وحقل **Immediate** 16-bit = 4 أرقام Hex.',
    'في **Two’s Complement** الـ **MSB** وزنه سالب ($-2^{n-1}$)، واختصار السالب هو: اقلب كل الـ bits واجمع 1 (أو سيب لحد أول `1` من جهة الـ **LSB** واقلب الباقي).',
    'تحويل `-4` لـ 16-bit هو `0xFFFC`، ولما يتمدد بـ **Sign Extension** لـ 32-bit يبقى `0xFFFFFFFC`.',
    'تعليمات الحساب والذاكرة والـ **Conditional Branch** (`addi`, `addiu`, `lw`, `sw`, `beq`) تعمل **Sign Extension**، بينما العمليات المنطقية (`andi`, `ori`, `xori`) تعمل **Zero Extension** للـ **Bit Mask**.',
    'الـ **Signed Overflow** يحصل في الجمع بس مع إشارتين متشابهتين وناتج بإشارة عكسهم؛ والـ **Compiler** بتاع C يستخدم `addu`/`addiu`/`subu` لتجاهل الـ Overflow Exceptions.',
  ],
  quiz: [
    {
      id: 'q-c202-1',
      topic: 'ch2-numbers',
      difficulty: 'exam',
      type: 'numeric',
      prompt: "What is the signed decimal value of the 16-bit two's complement hexadecimal number `0xFFFC`?",
      answer: -4,
      tolerance: 0,
      expectFormat: 'decimal',
      diagnoseWrong: [
        { value: 4, message: 'نسيت الإشارة السالبة! أول رقم `F` يعني الـ **MSB = `1`** فالعدد سالب (`-4`).' },
        { value: 65532, message: 'دي القيمة الـ Unsigned! السؤال طالب الـ **signed Two’s Complement**: `65532 - 65536 = -4`.' },
        { value: -3, message: 'نسيت تضيف `+1` بعد ما قلبت الـ bits! `~0xFFFC = 0x0003`، وبعد `+1` تبقى `4` إذن `-4`.' },
      ],
      explanation:
        'في 16-bit **Two’s Complement**: اقلب `0xFFFC` (`1111 1111 1111 1100`) تطلع `0x0003` (`...0011`)، زود `1` تبقى `4`. وبما إن **MSB = `1`** فالعدد **`-4`** (نفس الـ **Offset** اللي هيقابلنا في Midterm Nov 2026 Q3!).',
      source: '§2.4 & Midterm Nov 2026 Q3 Prep',
    },
    {
      id: 'q-c202-2',
      topic: 'ch2-numbers',
      difficulty: 'medium',
      type: 'mcq',
      prompt: "What is the 16-bit two's complement hexadecimal representation of `-6`?",
      options: ['0xFFF6', '0x8006', '0xFFF9', '0xFFFA'],
      answer: '0xFFFA',
      explanation:
        'الرقم `+6` = `0x0006` (`...0110`). بالطريقة السريعة من جهة الـ **LSB**: سيب `10` واقلب كل اللي على شمالها → `1111 1111 1111 1010` = **`0xFFFA`**. (ملحوظة: `0x8006` ده Sign-Magnitude غلط، و `0xFFF9` ده One’s Complement نسي يجمع +1).',
      source: '§2.4',
    },
    {
      id: 'q-c202-3',
      topic: 'ch2-numbers',
      difficulty: 'medium',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'False',
      prompt: 'Adding a positive 32-bit signed integer and a negative 32-bit signed integer can cause signed overflow in MIPS.',
      explanation:
        '**False!** جمع رقم موجب مع رقم سالب مستحيل يعمل Overflow أبدًا، لأن الناتج دايمًا محصور بين الرقمين ومستحيل يتعدى حدود الـ 32-bit.',
      source: 'Ch 3 §3.2 (pp. 180–181) / §2.4',
    },
    {
      id: 'q-c202-4',
      topic: 'ch2-numbers',
      difficulty: 'easy',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'True',
      prompt: 'In MIPS, `addi` sign-extends its 16-bit immediate to 32 bits, whereas `andi` and `ori` zero-extend their 16-bit immediate to 32 bits.',
      explanation:
        '**True!** `addi` تتعامل مع أرقام حسابية (موجبة وسالبة) فتعمل **Sign Extension**، بينما `andi` و `ori` تتعامل مع **Bit Masks** فتعمل **Zero Extension**.',
      source: '§2.4 & §2.6',
    },
    {
      id: 'q-c202-5',
      topic: 'ch2-numbers',
      difficulty: 'hard',
      type: 'mcq',
      prompt:
        'Assume `$s0 = 0x80000000` and `$s1 = 0xD0000000`. What are the results and signed overflow outcomes of `add $t0, $s0, $s1` and `sub $t0, $s0, $s1`?',
      options: [
        'add gives 0x50000000 (Overflow); sub gives 0xB0000000 (No overflow)',
        'add gives 0x50000000 (No overflow); sub gives 0xB0000000 (Overflow)',
        'add gives 0xD0000000 (Overflow); sub gives 0x50000000 (No overflow)',
        'Both instructions cause signed overflow',
      ],
      answer: 'add gives 0x50000000 (Overflow); sub gives 0xB0000000 (No overflow)',
      explanation:
        'الرقمين سالبين (**MSB = `1`**). في `add`: `0x8 + 0xD = 0x15` → الناتج `0x50000000` (موجب!)، إذن **Overflow** لأن سالب + سالب طلع موجب. في `sub`: `0x8 - 0xD = 0xB` → الناتج `0xB0000000`، ولا يوجد **Overflow** لأن طرح رقمين بنفس الإشارة مستحيل يعمل Overflow.',
      source: 'Textbook Ex 2.12',
    },
    {
      id: 'q-c202-6',
      topic: 'ch2-numbers',
      difficulty: 'medium',
      type: 'mcq',
      prompt: 'Why do C compilers normally generate `addu` and `addiu` instead of `add` and `addi`?',
      options: [
        'Because `addu` and `addiu` execute in half as many clock cycles as `add` and `addi`',
        'Because `addiu` zero-extends its immediate whereas `addi` sign-extends it',
        'Because C ignores integer overflow, and `addu`/`addiu` do not raise a hardware overflow exception',
        "Because `add` cannot add negative numbers in two's complement",
      ],
      answer: 'Because C ignores integer overflow, and `addu`/`addiu` do not raise a hardware overflow exception',
      explanation:
        'لغة C لا تُصدر استثناءً عند حدوث integer Overflow، فالـ Compiler يستخدم `addu`/`addiu`/`subu` لأنها تنفذ نفس عملية الـ ALU تمامًا لكن بدون رفع Hardware Overflow Exception. (وانتبه: `addiu` لسه بتعمل Sign Extension!).',
      source: 'Ch 3 §3.2 (pp. 180–181) / §2.4',
    },
    {
      id: 'q-c202-7',
      topic: 'ch2-numbers',
      difficulty: 'easy',
      type: 'numeric',
      prompt: "What is the decimal value of the 8-bit signed two's complement binary number `11111011`?",
      answer: -5,
      tolerance: 0,
      expectFormat: 'decimal',
      diagnoseWrong: [
        { value: 251, message: 'دي القيمة كـ Unsigned! بما إنها 8-bit signed **Two’s Complement**: `251 - 256 = -5`.' },
        { value: -123, message: 'استخدمت Sign-Magnitude بالغلط! في **Two’s Complement** اقلب الـ bits (`00000100` = 4) واجمع 1 = `5` → `-5`.' },
        { value: -4, message: 'نسيت تجمع `+1` بعد قلب الـ bits! `00000100 + 1 = 5` → `-5`.' },
      ],
      explanation:
        'اقلب كل الـ bits: `11111011` → `00000100` (`4`)، ثم اجمع `1` → `5`. وبما إن **MSB = `1`** يبقى الرقم **`-5`**.',
      source: '§2.4',
    },
  ],
}
