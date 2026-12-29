import type { Lesson } from '../../../types'

export const lessonC204: Lesson = {
  id: 'c2-04-logic-shifts',
  chapter: 2,
  order: 4,
  title: 'Logical Operations, Shifts & Bit-Field Manipulation',
  titleEn: 'Logical Operations, Shifts & Bit-Field Manipulation',
  summary:
    'إزاي نضرب `i × 4` في سيكل واحد بـ Shift Left Logical (`sll`)؟ ليه MIPS مفيهوش تعليمة `not` وبنستبدلها بـ `nor`؟ إيه فخ التشفير القاتل في `sll`/`srl` (`rs = 0` والـ `Shamt`)؟ وإزاي نستخدم الـ Bit Masks لجراحة دقيقة على أي Bit-Field (تمارين Ex 2.19–2.22).',
  minutes: 25,
  difficulty: 'medium',
  topic: 'ch2-logic',
  sections: [
    {
      section: '§2.6 Logical Operations',
      pages: 'pp. 87–90',
      note: 'sll, srl, sra, and/andi, or/ori, nor, xor, Bit-Field Extraction & Insertion',
    },
  ],
  examBadges: ['Final 2011 Q1–Q3 (sll)', 'Ex 2.19–2.22'],
  anchors: [
    { id: 'c204-map', label: 'Lesson Map' },
    { id: 'c204-shifts', label: 'Shifts (sll / srl / sra)' },
    { id: 'c204-bitwise', label: 'Bitwise Logic (AND / OR / NOR)' },
    { id: 'c204-mask', label: 'Bit-Field Extract & Insert' },
    { id: 'c204-worked', label: 'Textbook Exercises (Ex 2.19–2.22)' },
  ],
  blocks: [
    {
      kind: 'mindmap',
      id: 'c204-map',
      title: 'Logical Operations & Shifts Map (§2.6)',
      subtitle: 'Bit-Level Manipulation & Masking in MIPS',
      root: {
        id: 'root',
        label: 'Logical Operations (§2.6)',
        sublabel: 'Shifts & Bitwise Logic',
        tone: 'blue',
        children: [
          {
            id: 's',
            label: 'Shift Instructions',
            sublabel: 'sll (×2^i) · srl (÷2^i) · sra',
            tone: 'emerald',
          },
          {
            id: 'st',
            label: 'sll / srl Encoding Trap',
            sublabel: 'rs = 0 · source in rt · shamt = i',
            tone: 'rose',
          },
          {
            id: 'b',
            label: 'Bitwise Logic & Masks',
            sublabel: 'AND (Clear) · OR (Set) · XOR (Flip)',
            tone: 'amber',
          },
          {
            id: 'n',
            label: 'Why No NOT Instruction?',
            sublabel: 'nor $t0, $t1, $zero = ~$t1',
            tone: 'violet',
          },
          {
            id: 'm',
            label: 'Bit-Fields (Ex 2.20)',
            sublabel: 'Extract & Insert Without Altering Other Bits',
            tone: 'blue',
          },
        ],
      },
    },

    {
      kind: 'concept',
      id: 'c204-shifts',
      badge: '§2.6 · Shifts',
      title: 'Logical & Arithmetic Shifts: sll, srl & sra',
      titleEn: 'Logical & Arithmetic Shifts',
      intuition:
        'في النظام العشري لو حطيت صفر على يمين رقم `7` بيبقى `70` (يعني ضربت في 10!). في النظام الثنائي نفس السحر بالظبط: إزاحة الـ bits شمال بخانة واحدة بتضرب في `2`، وبخانتين بتضرب في `4` — في **سيكل واحد سريع جدًا** بدل عملية ضرب بطيئة!',
      points: [
        '**`Shift Left Logical (sll)` — `sll $t1, $s3, 2`:** أزِح بتات `$s3` شمال بمقدار `Shamt = 2` واملأ الخانات الفاضية على اليمين بـ `0`. النتيجة: `$t1 = $s3 × 2² = $s3 × 4` (دي التعليمة الأساسية لحساب الـ Byte Offset `4 * i` في Loops المصفوفات زي Final 2011 Q1).',
        '**`Shift Right Logical (srl)` — `srl $t1, $s3, 2`:** أزِح بتات `$s3` يمين بمقدار `2` واملأ الخانات الفاضية على الشمال بـ `0`. بتقسم الأعداد الـ **Unsigned فقط** على $2^2 = 4$.',
        '**الفرق مع `sra` (Shift Right Arithmetic):** لو الرقم سالب (Signed) وعملت `srl`، هتدخل أصفار على الشمال فيقلب لموجب فجأة! عشان كده فيه `sra` اللي بتكرّر الـ **MSB (Sign Bit)** فتحافظ على الإشارة السالبة.',
      ],
    },

    {
      kind: 'formula',
      title: 'Fast Multiplication by Powers of 2 Using sll',
      latex: '\\texttt{sll } \\$rd,\\; \\$rt,\\; i \\quad\\Longleftrightarrow\\quad \\$rd = \\$rt \\times 2^i',
      meaning:
        'تعليمة **Shift Left Logical (`sll`)** بمقدار `i` (حيث `0 ≤ i ≤ 31`) تكافئ الضرب في $2^i$ (طالما مفيش **Overflow**). أشهر استخدام في MIPS: `sll $t1, $s0, 2` لتحويل index `i` إلى **Byte Offset** `4i`.',
      variables: [
        { sym: 'i = \\text{shamt}', desc: 'حقل **`Shamt`** (5-bit unsigned: من `0` لـ `31`).' },
        { sym: '2^i', desc: 'معامل الضرب (`i=1 → ×2`، `i=2 → ×4`، `i=3 → ×8`، `i=4 → ×16`).' },
      ],
      trap: 'تذكّر: **`Shift Right Logical (srl)`** تقسم الـ **Unsigned** فقط على $2^i$. للأرقام السالبة، `srl` تحوّل الـ **MSB** لـ `0` فتعطي رقمًا موجبًا خاطئًا!',
    },

    {
      kind: 'callout',
      tone: 'trap',
      title: 'Top §2.6 Encoding Trap: In sll/srl, rs = 0 and Source Goes in rt',
      body: 'في تعليمة زي `sll $t2, $s0, 4`، 80% من الطلبة بيغلطوا ويحطّوا `$s0` في خانة `rs`! الصح في هاردوير MIPS (**R-format**) هو:',
      items: [
        '**`Opcode (op) = 0`** (`000000`) — لأنها **R-format**.',
        '**`rs = 0` (`00000`)** — غير مستخدمة أبدًا في `sll` / `srl` / `sra`!',
        '**`rt = 16` (`10000`)** — السجل المصدر `$s0` بيتحط في **`rt`**!',
        '**`rd = 10` (`01010`)** — السجل الهدف `$t2`.',
        '**`Shamt = 4`** (`00100`)، و **`Funct = 0`** (`000000` لـ `sll`، و `2` لـ `srl`).',
        'النتيجة الصح: `000000 00000 10000 01010 00100 000000` = **`0x00105100`** (لو حطيت `$s0` في `rs` هتطلع `0x02005100` غلط!).',
      ],
    },

    {
      kind: 'code',
      language: 'mips',
      title: 'Try It Yourself: Shifts, Bit Masks & Bitwise NOT via nor',
      code: `# Initialize: $s0 = 13 (0x0000000D)
addi $s0, $zero, 13   # $s0 = 13 (binary: ...0000 1101)

# 1) Fast multiply by 4 using sll
sll  $t0, $s0, 2      # $t0 = 13 * 4 = 52 (0x00000034)

# 2) Extract lowest 2 bits with an AND bit mask
andi $t1, $s0, 3      # 1101 & 0011 = 0001 -> $t1 = 1

# 3) Set bit 4 (value 16) with an OR bit mask
ori  $t2, $s0, 16     # 13 | 16 = 29 (0x0000001D)

# 4) Invert all 32 bits (Bitwise NOT) using nor
nor  $t3, $s0, $zero  # $t3 = ~$s0 = -14 (0xFFFFFFF2)`,
      caption: 'جرّب الكود في الـ MIPS Lab وراقب القيم بالـ Hex والـ Decimal في `$t0..$t3`.',
      tryInLab: true,
    },

    {
      kind: 'concept',
      id: 'c204-bitwise',
      badge: '§2.6 · Bitwise Logic',
      title: 'Bitwise Logic (AND / OR / NOR / XOR) & Why MIPS Has No NOT',
      titleEn: 'Bitwise Logic & Why MIPS Has No NOT Instruction',
      intuition:
        'فكّر في العمليات المنطقية كـ "أدوات جراحة على الـ Bits": كل bit في الرقم الأول بيتفاعل مع الـ bit المقابل له في الرقم التاني بشكل مستقل تمامًا (بدون أي Carry!). وكل عملية ليها وظيفة واضحة مع الـ **Bit Mask**:',
      points: [
        '**`and` / `andi` (الممحاة — Mask / Clear):** أي خانة قدامها **`0`** في الـ **Bit Mask** بتتمسح وتبقى `0` فورًا، وأي خانة قدامها **`1`** بتفضل زي ما هي (`x & 0 = 0`, `x & 1 = x`).',
        '**`or` / `ori` (الفرشاة — Set bits):** أي خانة قدامها **`1`** في الـ **Bit Mask** بتتحول لـ `1` فورًا، وأي خانة قدامها **`0`** بتفضل زي ما هي (`x | 1 = 1`, `x | 0 = x`).',
        '**`xor` / `xori` (المفتاح — Toggle / Flip):** أي خانة قدامها **`1`** بتتقلب (`0↔1`)، وأي خانة قدامها **`0`** بتفضل زي ما هي (`x ^ 1 = ~x`, `x ^ 0 = x`).',
        '**`nor` — سر عدم وجود تعليمة `not` في MIPS!** حسب مبدأ التصميم الأول (*Simplicity favors regularity*)، كل تعليمات **R-format** بتاخد **3 operands**، لكن `NOT` بتاخد operand واحد بس! فـ MIPS عمل `NOR` (بـ 3 operands)، ولما تعوز `NOT($t1)` تكتب: **`nor $t0, $t1, $zero`** لأن `NOT($t1 OR 0) = NOT($t1)`!',
      ],
    },

    {
      kind: 'table',
      title: 'MIPS Bitwise Logic Surgical Toolbox',
      headers: ['MIPS Instruction', 'C Operator', 'Mask Bit = 0', 'Mask Bit = 1', 'Immediate Extension', 'Primary Use'],
      ltrColumns: [0, 1, 4],
      rows: [
        ['and / andi', '&', 'يصفّر الـ bit (Clear)', 'يحافظ على الـ bit', 'Zero-Extended', 'تصفير خانات أو عزل Bit-Field بـ Bit Mask'],
        ['or / ori', '|', 'يحافظ على الـ bit', 'يشغّل الـ bit = 1 (Set)', 'Zero-Extended', 'دمج (Merge) أو تشغيل Flags'],
        ['xor / xori', '^', 'يحافظ على الـ bit', 'يقلب الـ bit (Toggle)', 'Zero-Extended', 'قلب خانات معينة أو التشفير'],
        ['nor', '~(a | b)', 'يقلب الـ bit (~a)', 'يصفّر الـ bit (0)', 'R-Format only', 'تنفيذ `NOT` عبر `nor $rd, $rs, $zero`'],
      ],
    },

    {
      kind: 'bridge',
      title: 'C ↔ MIPS Translation Bridge: Shifts & Bitwise Operations',
      subtitle: 'Covers Textbook Exercises Ex 2.21 and Ex 2.22',
      leftLabel: 'C Code',
      rightLabel: 'MIPS Assembly',
      rows: [
        {
          c: 'x = y << 4;              // x=$t0, y=$s0',
          mips: ['sll  $t0, $s0, 4     # $t0 = $s0 * 16'],
          note: 'في تشفير **R-format**: `rs = 0` و `rt = $s0` و `rd = $t0` و **`Shamt = 4`**.',
        },
        {
          c: 'x = y & 0x00FF;          // isolate low byte',
          mips: ['andi $t0, $s0, 0x00FF  # upper 24 bits cleared (Zero Extension)'],
          note: 'مثالي لاستخراج أقل 8 bits لأن `andi` بيمد الـ **Bit Mask** `0x00FF` بـ **Zero Extension** لـ `0x000000FF`.',
        },
        {
          c: 't1 = ~t2;                // Textbook Ex 2.21 (not $t1, $t2)',
          mips: ['nor  $t1, $t2, $zero   # ~(t2 | 0) = ~t2'],
          note: 'تعليمة هاردوير واحدة حقيقية تنفّذ الـ **Pseudoinstruction** `not $t1, $t2`!',
        },
        {
          c: 'A = C[0] << 4;           // Textbook Ex 2.22 (A=$t1, base C=$s1)',
          mips: [
            'lw   $t1, 0($s1)       # $t1 = C[0]',
            'sll  $t1, $t1, 4       # A = C[0] << 4',
          ],
          note: 'أقل تسلسل ممكن: تعليمتين بس بدون أي register إضافي!',
        },
      ],
    },

    {
      kind: 'callout',
      tone: 'trap',
      title: 'Deadly Zero-Extension Trap in andi (Textbook Ex 2.19.2)',
      body: 'لو `$t0 = 0xAAAAAAAA` ونفذنا السطرين:\n`sll $t2, $t0, 4` ثم `andi $t2, $t2, -1`.\nأغلب الطلبة بيفتكروا إن `-1` بيتمدد لـ `0xFFFFFFFF` فالناتج هيفضل `0xAAAAAAA0` — وده غلط! تعليمة `andi $t2, $t2, -1` بتكتب **`0xFFFF`** في حقل الـ 16-bit Immediate، ووقت التنفيذ `andi` بيمدده بـ **Zero Extension** إلى **`0x0000FFFF`** (وليس `0xFFFFFFFF`)، فالناتج الحقيقي هو **`0x0000AAA0`** (اتصفّرت الـ 16 bit العلوية كلها).',
    },

    {
      kind: 'concept',
      id: 'c204-mask',
      badge: '§2.6 · Bit Fields',
      title: 'Bit-Field Extraction & Insertion Recipe',
      titleEn: 'Bit-Field Extraction & Insertion Recipe',
      intuition:
        'في البرامج الفعلية، Register واحد ممكن يشيل جواه أكتر من حقل مضغوط (زي حقول تعليمة MIPS نفسها أو قنوات لون RGB). عشان تطلع حقل معين (Extract) وتحطه جوه Register تاني من غير ما تغيّر باقي البتات (Insert)، امشِ على الوصفة الثابتة دي:',
      points: [
        '**الاستخراج (Extract) بطريقتين:** لاستخراج البتات `[hi:lo]` لقيمة في `[width-1:0]`: إما تعمل **`Shift Right Logical (srl)` بمقدار `lo` + `andi` بـ Bit Mask**، أو طريقة الـ **Pure Shifts** (بتشتغل لأي عرض حتى لو أكبر من 16 bit!): **`Shift Left Logical (sll)`** لتطير اللي على الشمال (`31 - hi`) ثم **`srl`** لتنزّلهم لليمين!',
        '**الحقن (Insert) في 3 خطوات ثابتة:** (1) **صفّر المكان الهدف** في `$t1` بدون لمس باقي الـ bits، (2) **حرّك القيمة المستخرجة** لمكانها الصحيح بالـ Shift، (3) **ادمجهم بـ `or`**!',
      ],
    },

    {
      kind: 'example',
      id: 'c204-worked',
      title: 'Worked Example 1: Extracting Bits [15:8] from $t0 & Inserting into $t1',
      source: '§2.6 Bit-Field Manipulation',
      prompt:
        '(a) Extract bits `[15:8]` from `$t0` into the lowest 8 bits `[7:0]` of `$t2` (zeroing bits `[31:8]`).\n(b) Then insert those 8 bits into bits `[7:0]` of `$t1` without altering bits `[31:8]` of `$t1` (assuming `$t1` needs its low byte replaced).',
      steps: [
        {
          title: 'Step 1: Extract [15:8] — Method A (Shift + Bit Mask)',
          detail: 'أزِح `$t0` يمين 8 خانات بـ **`Shift Right Logical (srl)`** عشان `[15:8]` ينزلوا لـ `[7:0]`، وبعدين استخدم `andi` بـ **Bit Mask** `0x00FF` (**Zero Extension**) عشان تصفّر الـ 24 bit اللي فوق:',
          code: `srl  $t2, $t0, 8       # [15:8] moved to [7:0]
andi $t2, $t2, 0x00FF  # clear [31:8] -> $t2 holds extracted byte only`,
          language: 'mips',
        },
        {
          title: 'Step 2: Alternative Extraction — Method B (Pure Shifts, No Mask)',
          detail: 'أزِح شمال `31 - 15 = 16` خانة بـ `sll` (تطير `[31:16]`)، وبعدين أزِح يمين `16 + 8 = 24` خانة بـ `srl` (تملأ الشمال أصفار):',
          code: `sll  $t2, $t0, 16      # [15:8] moved to [31:24]
srl  $t2, $t2, 24      # [15:8] now in [7:0] with [31:8] zeroed`,
          language: 'mips',
        },
        {
          title: 'Step 3: Insert into [7:0] of $t1 Without Altering [31:8]',
          detail:
            'انتبه لفخ `andi`! لو كتبت `andi $t1, $t1, 0xFF00` هتصفّر `[31:16]` بسبب الـ **Zero Extension**! الحل الأنظف والأقصر لتصفير أقل 8 bits فقط هو `srl` بـ 8 ثم `sll` بـ 8، وبعدين `or`:',
          code: `srl  $t1, $t1, 8       # drop low 8 bits of $t1
sll  $t1, $t1, 8       # restore [31:8] and clear [7:0]
or   $t1, $t1, $t2     # insert new byte into [7:0]`,
          language: 'mips',
        },
      ],
      final: 'Extract: `srl $t2,$t0,8; andi $t2,$t2,0xFF`  |  Insert into `[7:0]` of `$t1`: `srl $t1,$t1,8; sll $t1,$t1,8; or $t1,$t1,$t2`',
      trap: 'لو محتاج تصفّر بتات في النص زي `[15:8]` في `$t1` مع الحفاظ على `[31:16]`، متستخدمش `andi` مباشرة — ابنِ 32-bit **Bit Mask** `0xFFFF00FF` (بـ `lui` + `ori`) ثم `and`!',
    },

    {
      kind: 'example',
      title: 'Worked Example 2: Extracting [16:11] from $t0 into [31:26] of $t1 (Ex 2.20)',
      source: 'Textbook Exercise 2.20 (p. 169)',
      prompt:
        'Find the **shortest sequence** of MIPS instructions that extracts bits `16 down to 11` from `$t0` and uses them to replace bits `31 down to 26` in `$t1` without changing bits `25 down to 0` of `$t1`.',
      steps: [
        {
          title: 'Step 1: Extract & Align [16:11] into [31:26] in Two Shifts',
          detail:
            'أولًا `srl $t2, $t0, 11` بتنزّل `[16:11]` لـ `[5:0]`. تانيًا `sll $t2, $t2, 26` بتدفع كل اللي فوق bit 5 برّه الشمال تمامًا (لأن `6 + 26 = 32`!)، وتقعد الـ 6 بتات بالظبط في `[31:26]` وتملأ `[25:0]` أصفار!',
          code: `srl  $t2, $t0, 11      # [16:11] moved to [5:0]
sll  $t2, $t2, 26      # [16:11] now in [31:26], [25:0] all 0s`,
          language: 'mips',
        },
        {
          title: 'Step 2: Clear Bits [31:26] in $t1 Without Touching [25:0]',
          detail: 'أزِح `$t1` شمال 6 خانات بـ `sll` (تطير `[31:26]` القديمة)، ثم أزِح يمين 6 خانات بـ `srl` (ترجّع `[25:0]` مكانها وتملأ `[31:26]` بأصفار):',
          code: `sll  $t1, $t1, 6       # shift out old [31:26]
srl  $t1, $t1, 6       # restore [25:0] with [31:26] cleared`,
          language: 'mips',
        },
        {
          title: 'Step 3: Merge the Two Registers with Bitwise OR',
          detail: 'الآن `$t1` عنده أصفار في `[31:26]` و `$t2` عنده أصفار في `[25:0]` → `or` تدمجهم بنظافة تامة:',
          code: 'or   $t1, $t1, $t2     # replace [31:26] cleanly',
          language: 'mips',
        },
        {
          title: 'Step 4: Visual 32-Bit Ruler Trace Across All 5 Instructions',
          detail:
            'افرض إن البتات المطلوبة `$t0[16:11]` اسمها `XXXXXX` (6 bits)، وإن `$t1` متقسمة لـ `OLD` في `[31:26]` وباقي البتات المحفوظة `A` (`[25:17]`) · `B` (`[16:11]`) · `C` (`[10:6]`) · `D` (`[5:0]`). تتبّع حركة كل حقل خطوة بخطوة:',
          table: {
            headers: ['Instruction / Register', '[31:26] (6b)', '[25:17] (9b)', '[16:11] (6b)', '[10:6] (5b)', '[5:0] (6b)'],
            rows: [
              ['Initial `$t0`', 't0_hi (6)', 't0_mid (9)', 'XXXXXX', 't0_lo1 (5)', 't0_lo2 (6)'],
              ['1. `srl $t2, $t0, 11`', '000000', '00000·t0[31:28]', 't0[27:22]', 't0[21:17]', 'XXXXXX'],
              ['2. `sll $t2, $t2, 26`', 'XXXXXX', '000000000', '000000', '00000', '000000'],
              ['Initial `$t1`', 'OLD (6)', 'A (9)', 'B (6)', 'C (5)', 'D (6)'],
              ['3. `sll $t1, $t1, 6`', 'A[25:20]', 'A[19:17]·B', 'C·D[5]', 'D[4:0]', '000000'],
              ['4. `srl $t1, $t1, 6`', '000000', 'A (9)', 'B (6)', 'C (5)', 'D (6)'],
              ['5. `or $t1, $t1, $t2`', 'XXXXXX', 'A (9)', 'B (6)', 'C (5)', 'D (6)'],
            ],
          },
        },
      ],
      final: '5 instructions total: `srl $t2,$t0,11` → `sll $t2,$t2,26` → `sll $t1,$t1,6` → `srl $t1,$t1,6` → `or $t1,$t1,$t2`',
      shortcut: 'حيلة الـ `sll` ثم `srl` (أو العكس) بتصفّر أي طرف (يمين أو شمال) بدون الحاجة لبناء 32-bit **Bit Mask**!',
    },

    {
      kind: 'example',
      title: 'Worked Example 3: Tracing Shifts & Zero Extension (Ex 2.19.2 & 2.19.3)',
      source: 'Textbook Exercises 2.19.2 & 2.19.3 (p. 168)',
      prompt:
        'Assume `$t0 = 0xAAAAAAAA`. Find the exact hexadecimal value of `$t2` after:\n(a) `sll $t2, $t0, 4` followed by `andi $t2, $t2, -1`\n(b) `srl $t2, $t0, 3` followed by `andi $t2, $t2, 0xFFEF`',
      steps: [
        {
          title: 'Step 1: Solve (a) — sll by 4 Followed by andi with -1',
          detail:
            '`sll $t2, $t0, 4` بتزيح كل رقم Hex خانة واحدة شمال (4 bits = رقم Hex واحد) وتدخل `0` على اليمين → `$t2 = 0xAAAAAAA0`. بعدين `andi $t2, $t2, -1` بتخزّن `-1` كـ 16-bit Immediate = `0xFFFF` وتمدده بـ **Zero Extension** إلى `0x0000FFFF` (وليس `0xFFFFFFFF`!). إذن `0xAAAAAAA0 & 0x0000FFFF = 0x0000AAA0`.',
          code: `sll  -> 0xAAAAAAA0
mask -> 0x0000FFFF   (16-bit 0xFFFF Zero-Extended, NOT 0xFFFFFFFF!)
AND  -> 0x0000AAA0`,
          language: 'binary',
        },
        {
          title: 'Step 2: Solve (b) — srl by 3 on 0xAAAAAAAA',
          detail:
            '`0xA = 1010`، إذن `0xAAAAAAAA = 1010 1010 ... 1010`. أزِح يمين 3 خانات بـ **`Shift Right Logical (srl)`** وأدخل 3 أصفار على الشمال: `0001 0101 0101 0101 0101 0101 0101 0101` = **`0x15555555`**.',
        },
        {
          title: 'Step 3: Apply andi with 0xFFEF (Zero-Extended to 0x0000FFEF)',
          detail:
            'النصف العلوي يصبح `0x0000`. في النصف السفلي: `0x5555 & 0xFFEF` — الخانة التانية من اليمين هي `5 & E = 0101 & 1110 = 0100 = 4`، والباقي يفضل `5`! إذن الناتج **`0x00005545`**.',
          code: `0x15555555 & 0x0000FFEF = 0x00005545`,
          language: 'binary',
        },
      ],
      final: '(a) `$t2 = 0x0000AAA0`  |  (b) `$t2 = 0x00005545`',
    },

    {
      kind: 'example',
      title: 'Worked Example 4: Encoding sll $t2, $s0, 4 into Machine Code',
      source: '§2.6 Shift Encoding Drill',
      prompt: 'Encode `sll $t2, $s0, 4` into MIPS R-format fields, 32-bit binary, and hexadecimal.',
      code: 'sll $t2, $s0, 4',
      language: 'mips',
      steps: [
        {
          title: 'Step 1: Fill All 6 R-Format Fields (Watch the rs = 0 Trap!)',
          detail: '`Opcode = 0`، **`rs = 0`**، **`rt = $s0 = 16`**، **`rd = $t2 = 10`**، **`Shamt = 4`**، **`Funct = 0`**:',
          table: {
            headers: ['Field', 'op (6)', 'rs (5)', 'rt (5)', 'rd (5)', 'shamt (5)', 'funct (6)'],
            rows: [
              ['Decimal', '0', '0 (unused)', '16 ($s0)', '10 ($t2)', '4', '0 (sll)'],
              ['Binary', '000000', '00000', '10000', '01010', '00100', '000000'],
            ],
          },
        },
        {
          title: 'Step 2: Group into 4-Bit Nibbles & Convert to Hex',
          detail: 'الصق الـ 32 bit وقسّمهم لمجموعات من 4:',
          code: `0000 0000 0001 0000 0101 0001 0000 0000  =  0x00105100`,
          language: 'binary',
        },
      ],
      final: 'Binary: `000000 00000 10000 01010 00100 000000`  |  Hex: `0x00105100`',
    },

    {
      kind: 'check',
      question: 'Textbook Ex 2.21: How do you implement the bitwise NOT pseudoinstruction `not $t1, $t2` using a single real MIPS hardware instruction?',
      hint: 'MIPS مفيهوش `not` — استخدم `nor` مع سجل قيمته دايمًا `0` في الـ Register File!',
      answer: '`nor $t1, $t2, $zero` — لأن `~($t2 | 0) = ~$t2`!',
    },
  ],
  keyTakeaways: [
    '**Shift Left Logical (`sll`)** (`sll $rd, $rt, i`) تضرب unsigned في $2^i$ (خاصة `sll ..., 2` لـ `4*i`)؛ **Shift Right Logical (`srl`)** تملأ بأصفار (قسمة unsigned فقط)، بينما `sra` تحافظ على إشارة السالب (**MSB**).',
    'مصيدة تشفير `sll`/`srl` (**R-format**): خانة **`rs = 0`** دائمًا، السجل المصدر يروح لـ **`rt`**، والهدف في **`rd`**، ومقدار الإزاحة في **`Shamt`** (`sll $t2, $s0, 4` → `0x00105100`).',
    '`AND` لتصفير وعزل البتات (**Bit Mask** Clear/Mask)، `OR` لتشغيل ودمج البتات (Set/Merge)، `XOR` لقلب بتات محددة، و `NOR` مع `$zero` بديل `NOT` (`nor $t1, $t2, $zero`).',
    'تذكّر دائمًا: `andi`, `ori`, `xori` تعمل **Zero Extension** للـ **Immediate** الـ 16-bit (فـ `andi $t2, $t2, -1` يصبح `0x0000FFFF` ويصفّر النصف العلوي!).',
    'لاستخراج وحقن Bit-Fields على الأطراف (مثل Ex 2.20)، استخدم ثنائي الإزاحة (`sll` + `srl`) لتصفير الخانات المحيطة، ثم `or` للدمج.',
  ],
  quiz: [
    {
      id: 'q-c204-1',
      topic: 'ch2-logic',
      difficulty: 'exam',
      type: 'machinecode',
      prompt: 'Encode the shift instruction field-by-field into MIPS machine code (watch the `rs`/`rt` trap!): `sll $t2, $s0, 4`',
      answer: '0x00105100',
      expectFormat: 'hex',
      machineCode: {
        format: 'R',
        instruction: 'sll $t2, $s0, 4',
        fields: [
          { name: 'op', bits: 6, expectedDecimal: 0, hint: 'R-format op = 0' },
          { name: 'rs', bits: 5, expectedDecimal: 0, hint: 'ALWAYS 0 for shift instructions!' },
          { name: 'rt', bits: 5, expectedDecimal: 16, hint: 'Source register ($s0 = 16) goes into rt!' },
          { name: 'rd', bits: 5, expectedDecimal: 10, hint: 'Destination register ($t2 = 10)' },
          { name: 'shamt', bits: 5, expectedDecimal: 4, hint: 'Shift amount = 4' },
          { name: 'funct', bits: 6, expectedDecimal: 0, hint: 'Funct code for sll = 0' },
        ],
        expectedHex: '0x00105100',
      },
      explanation:
        'في **Shift Left Logical (`sll`)** (`sll $t2, $s0, 4`, **R-format**): `Opcode = 0`، **`rs = 0`** (مصيدة!)، **`rt = $s0 = 16 (10000)`**، `rd = $t2 = 10 (01010)`، **`Shamt = 4 (00100)`**، **`Funct = 0`**. التجميع أربعات: `0000 0000 0001 0000 0101 0001 0000 0000` = **`0x00105100`**.',
      pitfall: 'وضع `$s0` في `rs` بدل `rt` يعطي `0x02005100` وهو خطأ شائع جدًا في الامتحانات!',
      source: '§2.6 Shift Encoding Trap',
    },
    {
      id: 'q-c204-2',
      topic: 'ch2-logic',
      difficulty: 'easy',
      type: 'mcq',
      prompt: 'Which single real MIPS instruction implements the bitwise NOT operation `$t1 = ~$t2` (Textbook Ex 2.21)?',
      options: [
        'not $t1, $t2',
        'and $t1, $t2, $zero',
        'ori $t1, $t2, 0xFFFF',
        'nor $t1, $t2, $zero',
      ],
      answer: 'nor $t1, $t2, $zero',
      explanation:
        'MIPS لا يحتوي على تعليمة هاردوير اسمها `not` (للحفاظ على انتظام الـ 3 operands). نستخدم **`nor $t1, $t2, $zero`** لأن `~($t2 | 0) = ~$t2`!',
      source: 'Textbook Ex 2.21',
    },
    {
      id: 'q-c204-3',
      topic: 'ch2-logic',
      difficulty: 'hard',
      type: 'mcq',
      prompt:
        'Assume `$t0 = 0xAAAAAAAA`. What is the value of `$t2` after executing:\n`sll $t2, $t0, 4`\n`andi $t2, $t2, -1`',
      options: ['0x0000AAA0', '0xAAAAAAA0', '0xFFFFAAA0', '0x0000AAAA'],
      answer: '0x0000AAA0',
      explanation:
        'أولًا `sll $t2, $t0, 4` تزيح رقم Hex شمال وتضيف `0` يمين → `0xAAAAAAA0`. ثانيًا `andi` تعمل **Zero Extension** للـ **Immediate** `-1` (`0xFFFF`) فتصبح الـ **Bit Mask** `0x0000FFFF`! وبعد الـ AND يصبح الناتج **`0x0000AAA0`**.',
      pitfall: 'إوعى تفتكر `andi` بتعمل **Sign Extension** لـ `-1`! كل تعليمات المنطق (`andi`, `ori`, `xori`) تعمل **Zero Extension**.',
      source: 'Textbook Ex 2.19.2',
    },
    {
      id: 'q-c204-4',
      topic: 'ch2-logic',
      difficulty: 'easy',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'True',
      prompt:
        'In MIPS, `sll $t1, $s3, 2` multiplies the unsigned value in `$s3` by `4` and is commonly used to convert an integer array index `i` into a byte offset `4*i`.',
      explanation:
        '**True!** تعليمة **Shift Left Logical (`sll`)** بمقدار `2` تضرب في $2^2 = 4$ في دورة واحدة سريعة جدًا، ودي الطريقة القياسية لحساب **Byte Offset** لعناصر مصفوفة `int` في MIPS.',
      source: '§2.6 & Final 2011 Q1',
    },
    {
      id: 'q-c204-5',
      topic: 'ch2-logic',
      difficulty: 'medium',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'False',
      prompt:
        'Executing `srl $t0, $s0, 1` always computes the correct signed integer division `$s0 / 2`, even when `$s0` holds a negative number.',
      explanation:
        '**False!** تعليمة Shift Right Logical (`srl`) بتملأ الشمال دايمًا بـ `0`، فلو `$s0` سالب (MSB = `1`) هيتحول لموجب كبير غلط. للحفاظ على إشارة السالب نحتاج `sra` (Shift Right Arithmetic).',
      source: '§2.6 (p. 88) & Fig. 2.19 (p. 119)',
    },
    {
      id: 'q-c204-6',
      topic: 'ch2-logic',
      difficulty: 'easy',
      type: 'mcq',
      prompt: 'Which bitwise operation is used to **clear** specific bits to `0` while preserving all other bits unchanged?',
      options: [
        'OR with a mask having 0s at target bits and 1s elsewhere',
        'OR with a mask having 1s at target bits and 0s elsewhere',
        'AND with a mask having 0s at target bits and 1s elsewhere',
        'XOR with a mask having 0s everywhere',
      ],
      answer: 'AND with a mask having 0s at target bits and 1s elsewhere',
      explanation:
        'لأن مع **Bit Mask** في عملية `AND`: `x & 0 = 0` (يمسح الـ bit) و `x & 1 = x` (يحافظ على الـ bit). أما `OR` بـ `1` فيشغّل البتات (Set) مش بيمسحها.',
      source: '§2.6',
    },
    {
      id: 'q-c204-7',
      topic: 'ch2-logic',
      difficulty: 'easy',
      type: 'numeric',
      prompt: 'If `$s0` holds the unsigned integer `13`, what decimal value is stored in `$t0` after executing `sll $t0, $s0, 3`?',
      answer: 104,
      tolerance: 0,
      expectFormat: 'decimal',
      diagnoseWrong: [
        { value: 39, message: 'إزاحة بـ 3 في `sll` تضرب في $2^3 = 8$ مش في 3! `13 × 8 = 104`.' },
        { value: 16, message: 'الإزاحة بـ `sll` ضرب مش جمع! `13 × 2^3 = 13 × 8 = 104`.' },
        { value: 52, message: '`52` هي `13 × 4` (إزاحة بمقدار 2). هنا **`Shamt = 3`**: `13 × 8 = 104`.' },
      ],
      explanation: 'تعليمة **Shift Left Logical (`sll`)** بمقدار `3` تضرب في $2^3 = 8$: إذن `13 × 8 = 104`.',
      source: '§2.6',
    },
  ],
}
