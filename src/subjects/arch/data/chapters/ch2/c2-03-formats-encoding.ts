import type { Lesson } from '../../../types'

export const lessonC203: Lesson = {
  id: 'c2-03-formats-encoding',
  chapter: 2,
  order: 3,
  title: 'MIPS Instruction Formats & Machine Code Encoding',
  titleEn: 'MIPS Instruction Formats & Machine Code Encoding',
  summary:
    'سؤال مضمون في كل امتحان لدكتور أحمد شوقي! إزاي نحوّل أي تعليمة MIPS لـ 32-bit Machine Code (بالـ Binary والـ Decimal والـ Hex) والعكس، مع الجدول الكامل للـ Opcode والـ Funct لـ R-format و I-format و J-format، وفضح الـ 5 مصايد اللي بيضيعوا الدرجات في ترتيب الـ Fields.',
  minutes: 35,
  difficulty: 'exam',
  topic: 'ch2-encoding',
  sections: [
    {
      section: '§2.5 Representing Instructions in the Computer',
      pages: 'pp. 80–87',
      note: 'Stored-Program Concept, R-Format, I-Format, Opcode/Funct Tables, Reverse Decoding',
    },
    {
      section: '§2.10 MIPS Addressing (J-Format Layout)',
      pages: 'pp. 111–116',
      note: 'J-Format 6+26 bit layout',
    },
  ],
  examBadges: ['Midterm Nov 2026 Q3', 'Final 2013 Q4', 'Final 2011 Q2–Q3', 'Final 2009 Q5'],
  anchors: [
    { id: 'c203-map', label: 'Lesson Map' },
    { id: 'c203-formats', label: 'The 3 Formats (R / I / J)' },
    { id: 'c203-opcodes', label: 'Opcode & Funct Tables' },
    { id: 'c203-traps', label: '5 Field-Order Traps' },
    { id: 'c203-worked', label: 'Worked Exam Problems' },
    { id: 'c203-decode', label: 'Reverse Decoding & Ex 2.18' },
  ],
  blocks: [
    {
      kind: 'mindmap',
      id: 'c203-map',
      title: 'Instruction Encoding Map (Machine Code)',
      subtitle: 'Every MIPS instruction is exactly 32 bits split into fixed fields',
      root: {
        id: 'root',
        label: 'MIPS Encoding (§2.5, §2.10)',
        sublabel: 'Fixed 32-Bit Word Length',
        tone: 'blue',
        children: [
          {
            id: 'r',
            label: 'R-Format (Register)',
            sublabel: '6 | 5 | 5 | 5 | 5 | 6 (op = 0)',
            tone: 'emerald',
          },
          {
            id: 'i',
            label: 'I-Format (Immediate)',
            sublabel: '6 | 5 | 5 | 16 (lw/sw/addi/beq/ll/sc)',
            tone: 'amber',
          },
          {
            id: 'j',
            label: 'J-Format (Jump)',
            sublabel: '6 | 26 (j / jal)',
            tone: 'violet',
          },
          {
            id: 't',
            label: '5 Field-Order Traps',
            sublabel: 'rd is 1st in Assembly, 3rd in Binary!',
            tone: 'rose',
          },
          {
            id: 'd',
            label: 'Reverse Decoding',
            sublabel: 'Hex → 32-bit → op → Assembly',
            tone: 'blue',
          },
        ],
      },
    },

    {
      kind: 'concept',
      id: 'c203-formats',
      badge: '§2.5 · Stored-Program',
      title: 'Stored-Program Concept & The 3 MIPS Instruction Formats (R / I / J)',
      titleEn: 'The 3 MIPS Instruction Formats',
      intuition:
        'الـ CPU ما بيفهمش حروف زي `add` أو `lw` — البرنامج كله متخزّن في الذاكرة كأرقام 32-bit Binary جنب البيانات (ده اسمه **Stored-Program Concept**). وحسب مبدأ التصميم التالت (*Good design demands good compromises*)، مهندسي MIPS ثبّتوا طول كل تعليمة عند **32 bit**، وعملوا **3 formats بس** (`R-format`, `I-format`, `J-format`) بحيث خانات `Opcode (op)` و `rs` و `rt` تفضل في **نفس أماكن الـ bits** عشان دوائر الـ Decoder تبقى سريعة!',
      points: [
        '**R-format (Register):** لعمليات الـ 3 Registers والإزاحة (`add`, `sub`, `and`, `or`, `slt`, `sll`, `srl`). دائمًا **`Opcode (op) = 0`**، وحقل **`Funct`** (آخر 6 bits) هو اللي بيحدد العملية الفعلية!',
        '**I-format (Immediate):** للثوابت (`addi`, `andi`, `ori`)، والذاكرة (`lw`, `sw`, `ll`, `sc`)، والـ **Conditional Branches** (`beq`, `bne`). بتدمج آخر 3 خانات (`rd + shamt + funct = 16 bits`) في خانة واحدة كبيرة للـ **`Immediate`** (16 bit)!',
        '**J-format (Jump):** للـ **Unconditional Jump** (`j`, `jal`). بتدمج آخر 26 bit في عنوان هدف كبير `target address` (26 bit).',
      ],
      keyTerms: [
        {
          term: 'Opcode (op — 6 bits)',
          meaning: 'بتات `[31:26]`: بتحدد نوع التعليمة وصيغتها. في تعليمات الأعداد الصحيحة الأساسية (Ch 2 Core Subset): لو `0` تبقى **R-format**، لو `2` أو `3` تبقى **J-format**، غير كده تبقى **I-format**.',
        },
        {
          term: 'rs / rt / rd (5 bits each)',
          meaning: 'أرقام الـ Registers في الـ **Register File** من `0` لـ `31` ($2^5 = 32$): `rs` = أول مصدر (أو **Base Address**)، `rt` = تاني مصدر (أو هدف في **I-format**)، `rd` = هدف في **R-format**.',
        },
        {
          term: 'Shamt (5 bits)',
          meaning: 'Shift Amount (`0..31`) — بتُستخدم فقط في `sll`/`srl`/`sra`، ودايمًا **`0`** في باقي تعليمات **R-format**!',
        },
        {
          term: 'Funct (6 bits)',
          meaning: 'Function Code — بيشتغل مع `Opcode = 0` في **R-format** لتحديد العملية (`add = 32`, `sub = 34`, `slt = 42`...).',
        },
      ],
    },

    {
      kind: 'diagram',
      variant: 'formats',
      title: '32-Bit Field Layout of MIPS Instruction Formats (R-Format / I-Format / J-Format)',
      caption: 'لاحظ انتظام الهاردوير: `Opcode (op)` دايمًا في `[31:26]`، و `rs` في `[25:21]`، و `rt` في `[20:16]` في R-format و I-format معًا!',
    },

    {
      kind: 'table',
      title: 'Bit-Width Summary for All 3 Formats (Always Sums to 32 Bits)',
      headers: ['Format', 'Field Layout (MSB → LSB)', 'Bit Allocation', 'Common Instructions'],
      ltrColumns: [1, 2],
      rows: [
        ['R-Format', 'op | rs | rt | rd | shamt | funct', '6 + 5 + 5 + 5 + 5 + 6 = 32', '`add`, `sub`, `slt`, `and`, `or`, `nor`, `sll`, `srl`'],
        ['I-Format', 'op | rs | rt | immediate (16-bit)', '6 + 5 + 5 + 16 = 32', '`lw`, `sw`, `ll`, `sc`, `addi`, `addiu`, `andi`, `beq`, `bne`'],
        ['J-Format', 'op | target address (26-bit)', '6 + 26 = 32', '`j` (op=2), `jal` (op=3)'],
      ],
    },

    {
      kind: 'concept',
      id: 'c203-opcodes',
      badge: '§2.5 · Exam Reference',
      title: 'Complete Opcode & Funct Reference for CS331 Exams',
      titleEn: 'Exam-Ready Opcode & Funct Reference',
      intuition:
        'حتى لو الامتحان Open Book (زي Midterm Nov 2026)، البحث البطيء في الكتاب بيضيع وقتك! الجدولين دول فيهم **كل** التعليمات اللي جت في امتحانات 2009 و 2011 و 2013 و 2026 — بما فيهم **Load Linked (`ll`, op=48)** و **Store Conditional (`sc`, op=56)**!',
      points: [
        'كل تعليمات **R-format** لها **`Opcode (op) = 0` (`000000`)**، الفرق فقط في خانة **`Funct`**.',
        'في تعليمات **I-format** و **J-format** مفيش `Funct`؛ خانة **`Opcode (op)`** لوحدها بتحدد التعليمة.',
        'أهم أرقام تتكرر في الامتحانات: `lw = 35`، `sw = 43`، **`ll = 48`**، **`sc = 56`**، `beq = 4`، `bne = 5`، `addi = 8`، `addiu = 9`، `add funct = 32`، `slt funct = 42`.',
      ],
    },

    {
      kind: 'table',
      title: 'Table 1: R-Format Instructions (All Share op = 0)',
      headers: ['Instruction', 'op', 'funct (Dec)', 'funct (Hex)', 'funct (6-bit Binary)'],
      ltrColumns: [0, 1, 2, 3, 4],
      rows: [
        ['sll', '0', '0', '0x00', '000000'],
        ['srl', '0', '2', '0x02', '000010'],
        ['sra', '0', '3', '0x03', '000011'],
        ['jr', '0', '8', '0x08', '001000'],
        ['add', '0', '32', '0x20', '100000'],
        ['addu', '0', '33', '0x21', '100001'],
        ['sub', '0', '34', '0x22', '100010'],
        ['subu', '0', '35', '0x23', '100011'],
        ['and', '0', '36', '0x24', '100100'],
        ['or', '0', '37', '0x25', '100101'],
        ['xor', '0', '38', '0x26', '100110'],
        ['nor', '0', '39', '0x27', '100111'],
        ['slt', '0', '42', '0x2A', '101010'],
        ['sltu', '0', '43', '0x2B', '101011'],
      ],
    },

    {
      kind: 'table',
      title: 'Table 2: I-Format & J-Format Instructions (Including ll & sc for Nov 2026)',
      headers: ['Instruction', 'Format', 'op (Dec)', 'op (Hex)', 'op (6-bit Binary)'],
      ltrColumns: [0, 1, 2, 3, 4],
      rows: [
        ['j', 'J', '2', '0x02', '000010'],
        ['jal', 'J', '3', '0x03', '000011'],
        ['beq', 'I', '4', '0x04', '000100'],
        ['bne', 'I', '5', '0x05', '000101'],
        ['addi', 'I', '8', '0x08', '001000'],
        ['addiu', 'I', '9', '0x09', '001001'],
        ['slti', 'I', '10', '0x0A', '001010'],
        ['sltiu', 'I', '11', '0x0B', '001011'],
        ['andi', 'I', '12', '0x0C', '001100'],
        ['ori', 'I', '13', '0x0D', '001101'],
        ['xori', 'I', '14', '0x0E', '001110'],
        ['lui', 'I', '15', '0x0F', '001111'],
        ['lw', 'I', '35', '0x23', '100011'],
        ['sw', 'I', '43', '0x2B', '101011'],
        ['ll (Load Linked)', 'I', '48', '0x30', '110000'],
        ['sc (Store Cond.)', 'I', '56', '0x38', '111000'],
      ],
      note: 'خد بالك: **Load Linked (`ll`)** و **Store Conditional (`sc`)** صيغتهم **I-format** زي `lw` و `sw` بالظبط (`rs` هو الـ **Base Address** داخل القوس و `rt` هو السجل الأول)!',
    },

    {
      kind: 'concept',
      id: 'c203-traps',
      badge: '§2.5 · Critical Exam Traps',
      title: 'The 5 Critical Field-Order Traps in MIPS Encoding',
      titleEn: 'The 5 Critical Field-Order Traps',
      intuition:
        'الترتيب اللي بنكتب بيه تعليمة الـ Assembly **مختلف** عن الترتيب اللي الـ CPU بيحط بيه الخانات في الـ Binary! لو رصّيت الأرقام بنفس ترتيب السطر من الشمال لليمين هتغلط فورًا. احفظ القاعدة دي: **الـ Binary دايمًا يبدأ بالـ Source (`rs`) قبل الـ Destination (`rd` أو `rt`)!**',
      points: [
        '**المصيدة 1 (R-format العادي `add $rd, $rs, $rt`):** في الـ Assembly الـ **`rd`** مكتوب **الأول**، لكن في الـ Binary الـ **`rd`** بيتحط **التالت** (`op | rs | rt | rd | shamt | funct`)!',
        '**المصيدة 2 (`lw`/`sw`/`ll`/`sc` و `addi`):** في `lw $rt, offset($rs)` وفي `addi $rt, $rs, imm`، الـ **`rt`** مكتوب **الأول** في Assembly، لكن في الـ Binary الـ **`rs`** (الـ **Base Address** اللي جوه القوس أو التاني في `addi`) بيتحط **قبل** `rt` (`op | rs | rt | imm`)!',
        '**المصيدة 3 (`beq` / `bne`):** في `beq $rs, $rt, offset` الترتيب في الـ Assembly **مطابق** للـ Binary (`rs` الأول ثم `rt` التاني) — متلخبطهاش مع `addi`!',
        '**المصيدة 4 (`sll` / `srl` / `sra`):** في `sll $rd, $rt, shamt` خانة **`rs = 0`** دايمًا! السجل المصدر بيتحط في **`rt`** والهدف في **`rd`** ومقدار الإزاحة في **`Shamt`**!',
        '**المصيدة 5 (فصل الـ Fields أم لا؟):** في **Final 2013 Q4** و **Final 2011 Q2** الدكتور طلب **فصل الـ fields**، أما في **Final 2011 Q3** طلب **32-bit binary متصل بدون أي فواصل**! اقرأ رأس السؤال بدقة.',
      ],
    },

    {
      kind: 'table',
      title: 'Golden Order Guide: Assembly Syntax vs Binary Field Order',
      headers: ['Assembly Syntax', 'Binary Field Order', 'Key Trap'],
      ltrColumns: [0, 1],
      rows: [
        ['add $rd, $rs, $rt', 'op(0) | rs | rt | rd | shamt(0) | funct(32)', '`rd` الأول في السطر، التالت في الـ Binary!'],
        ['lw  $rt, imm($rs)', 'op(35) | rs | rt | imm(16-bit)', '`rs` هو الـ **Base Address** اللي **جوه القوس** ويتكتب قبل `rt`!'],
        ['ll  $rt, imm($rs)', 'op(48) | rs | rt | imm(16-bit)', 'نفس `lw` بالظبط (`rs` = base، `rt` = dest)!'],
        ['addi $rt, $rs, imm', 'op(8) | rs | rt | imm(16-bit)', '`rs` السجل التاني ويتكتب قبل `rt`!'],
        ['beq $rs, $rt, imm', 'op(4) | rs | rt | imm(16-bit)', 'نفس ترتيب السطر (`rs` ثم `rt`)!'],
        ['sll $rd, $rt, shamt', 'op(0) | rs(0) | rt | rd | shamt | funct(0)', '`rs = 0` والمصدر يروح لـ `rt` والـ **Shamt** في خانته!'],
      ],
    },

    {
      kind: 'callout',
      tone: 'exam',
      title: 'How to Format Machine-Code Answers on Dr. Ahmed Shawky Exams',
      body: 'لاحظ الفرق بين صيغ الأسئلة في الامتحانات السابقة:',
      items: [
        '**Final 2013 Q4:** *"Encode ... separating the coding of each field"* → اكتب كل Field لوحده (Decimal + Binary) ثم جمّع الـ Hex.',
        '**Final 2011 Q2:** *"decimal code showing the fields"* → اكتب قيم الـ Fields بالـ Decimal مفصولة (مثلاً `35 | 9 | 10 | 4`).',
        '**Final 2011 Q3:** *"binary machine language without field divisions"* → اكتب 32 رقم (`0`/`1`) متصلين تمامًا بدون مسافات أو شرط!',
        '**Midterm Nov 2026 Q3:** اكتب جدول الـ Fields (Decimal & Binary) + الـ 32-bit المتصل + الـ Hex (`0x...`) عشان تبقى إجابتك نموذجية 100%.',
      ],
    },

    {
      kind: 'callout',
      tone: 'rule',
      title: '4-Step Encoding Recipe (Assembly → 32-Bit Binary → Hex)',
      body: 'امشِ على نفس الـ 4 خطوات الثابتة دول مع أي تعليمة MIPS في الامتحان:',
      items: [
        '**الخطوة 1 (حدّد الصيغة والـ Opcode/Funct):** اعرف التعليمة R ولا I ولا J، واكتب قيمة `op` (و `funct` لو R-format) من الجدول.',
        '**الخطوة 2 (حوّل أسماء الـ Registers لأرقام ورتّبهم للـ Binary):** راجع مصايد الترتيب (`rd` التالت في R، والـ Base Register جوه القوس هو `rs` قبل `rt` في I، و `rs = 0` في `sll`/`srl`).',
        '**الخطوة 3 (حوّل كل Field بالعرض المضبوط):** `6-5-5-5-5-6` لـ R، أو `6-5-5-16` لـ I (ولو الـ Immediate سالب حوّله لـ 16-bit Two’s Complement)، أو `6-26` لـ J.',
        '**الخطوة 4 (لزّق الـ 32 bit وقسّم أربعات للـ Hex):** اجمع كل 4 bits (Nibble) لرقم Hex عشان تطلع 8 أرقام Hex، واتأكد إن مجموع العروض = 32 bit.',
      ],
    },

    {
      kind: 'example',
      id: 'c203-worked',
      title: 'Past Exam 1: Final 2013 Q4 — Encoding lw $v0, 4($v1)',
      source: 'Fall 2012/2013 Final Exam — Q4 (12 marks)',
      prompt: 'Encode the following MIPS instruction in machine code, separating the coding of each field:\n`lw $v0, 4($v1)`',
      code: 'lw $v0, 4($v1)',
      language: 'mips',
      steps: [
        {
          title: 'Step 1: Identify the Format, Register Numbers, and Opcode',
          detail:
            '`lw` صيغتها **I-format** (`op | rs | rt | imm`). من الجدول: **`Opcode (op) = 35`**، والـ **Base Address** جوه القوس هو `$v1 = 3` (إذن **`rs = 3`**)، والهدف هو `$v0 = 2` (إذن **`rt = 2`**)، والـ **`Immediate` (`Offset`) = 4**.',
          table: {
            headers: ['Field', 'op (6-bit)', 'rs (5-bit)', 'rt (5-bit)', 'imm (16-bit)'],
            rows: [
              ['Meaning', 'lw', '$v1 (base)', '$v0 (dest)', 'offset = 4'],
              ['Decimal', '35', '3', '2', '4'],
              ['Binary', '100011', '00011', '00010', '0000000000000100'],
            ],
          },
        },
        {
          title: 'Step 2: Verify Bit Widths (6 + 5 + 5 + 16 = 32 Bits)',
          detail: 'التشفير المفصول (المطلوب في السؤال): `100011 | 00011 | 00010 | 0000000000000100`.',
        },
        {
          title: 'Step 3: Concatenate into 32 Bits & Group into 4-Bit Nibbles for Hex',
          detail: 'لزّق الـ 32 bit ببعض، ثم قسّم كل 4 bits لمجموعة:',
          code: `Continuous: 10001100011000100000000000000100
Groups of 4: 1000 1100 0110 0010 0000 0000 0000 0100
Hex:           8    C    6    2    0    0    0    4  →  0x8C620004`,
          language: 'binary',
        },
      ],
      final: 'Separated: `100011 | 00011 | 00010 | 0000000000000100`  |  Hex: `0x8C620004`',
      trap: 'لو بدّلت `rs` و `rt` بالغلط وحطيت `rs=2, rt=3`، الناتج هيطلع `0x8C430004` وده غلط! افتكر دايمًا: اللي جوه القوس هو `rs`.',
    },

    {
      kind: 'example',
      title: 'Past Exam 2: Midterm Nov 2026 Q3 Prep — Encoding ll & add',
      source: 'Midterm Nov 14, 2026 — Q3',
      prompt: 'Encode the following two instructions from Midterm Nov 2026 Q3 into MIPS machine code (fields + binary + hex):\n1) `ll $t0, 8($9)`\n2) `add $t0, $t0, $12`',
      code: `ll  $t0, 8($9)      # Load Linked 3rd element of array at $9
add $t0, $t0, $12   # Add content of register 12`,
      language: 'mips',
      steps: [
        {
          title: 'Step 1: Encode Instruction 1 — ll $t0, 8($9) (I-Format)',
          detail:
            '**Load Linked (`ll`)** لها **`Opcode (op) = 48`** (`110000`). الـ **Base Address** جوه القوس هو `$9` → **`rs = 9`** (`01001`). والهدف `$t0` رقمه `8` → **`rt = 8`** (`01000`). والـ **Offset (`Immediate`) = `8`** (`0000000000001000`).',
          table: {
            headers: ['Field', 'op (6)', 'rs (5)', 'rt (5)', 'imm (16)'],
            rows: [
              ['Decimal', '48', '9 ($9)', '8 ($t0)', '8'],
              ['Binary', '110000', '01001', '01000', '0000000000001000'],
            ],
          },
        },
        {
          title: 'Step 2: Convert ll $t0, 8($9) to Hexadecimal',
          detail: 'قسّم الـ 32 bit أربعات:',
          code: `1100 0001 0010 1000 0000 0000 0000 1000  =  0xC1280008`,
          language: 'binary',
        },
        {
          title: 'Step 3: Encode Instruction 2 — add $t0, $t0, $12 (R-Format)',
          detail:
            '`add` صيغتها **R-format** (`Opcode = 0`, `Shamt = 0`, `Funct = 32`). لاحظ الترتيب: `rs = $t0 = 8`، `rt = $12 = 12`، `rd = $t0 = 8`!',
          table: {
            headers: ['Field', 'op (6)', 'rs (5)', 'rt (5)', 'rd (5)', 'shamt (5)', 'funct (6)'],
            rows: [
              ['Decimal', '0', '8 ($t0)', '12 ($12)', '8 ($t0)', '0', '32 (add)'],
              ['Binary', '000000', '01000', '01100', '01000', '00000', '100000'],
            ],
          },
        },
        {
          title: 'Step 4: Convert add $t0, $t0, $12 to Hexadecimal',
          detail: 'قسّم الـ 32 bit أربعات:',
          code: `0000 0001 0000 1100 0100 0000 0010 0000  =  0x010C4020`,
          language: 'binary',
        },
      ],
      final: '`ll $t0, 8($9)` → `0xC1280008`  |  `add $t0, $t0, $12` → `0x010C4020`',
      verify: 'عدّ عدد الخانات في كل تعليمة: 8 أرقام Hex × 4 bits = 32 bit بالظبط!',
    },

    {
      kind: 'concept',
      id: 'c203-decode',
      badge: '§2.5 · Reverse Decoding',
      title: 'Reverse Decoding: 32-Bit Machine Code → MIPS Assembly',
      titleEn: 'Reverse Decoding: Machine Code → Assembly',
      intuition:
        'في أسئلة زي **Ex 2.14** و **Ex 2.16** بيدّيك رقم Hex أو Binary ويقولك: "إيه تعليمة الـ MIPS دي؟". الموضوع أسهل مما تتخيل — خطوات ميكانيكية ثابتة مش محتاجة تخمين!',
      points: [
        '**الخطوة 1:** فك كل رقم Hex لـ 4 bits عشان يبقى عندك 32 bit.',
        '**الخطوة 2:** اقرأ أول 6 bits على الشمال (`Opcode`): في تعليمات الأعداد الصحيحة الأساسية (Ch 2 Core Subset)، لو `000000` (صفر) يبقى **R-format**، لو `2` أو `3` يبقى **J-format**، وأي رقم تاني يبقى **I-format**.',
        '**الخطوة 3:** قسّم باقي الـ bits حسب الـ format (`5-5-5-5-6` لـ R، أو `5-5-16` لـ I، أو `26` لـ J).',
        '**الخطوة 4:** رجّع كل رقم لاسمه في الـ Register File (مثلاً `17 = $s1`) وأعد ترتيب المعاملات لصيغة الـ Assembly الصح.',
      ],
    },

    {
      kind: 'callout',
      tone: 'tip',
      title: 'Special Case (P&H §2.10 Check Yourself, p. 120): What Is 0x00000000?',
      body: 'لو فكّيت الكلمة **`0x00000000`** (32 صفر) كتعليمة MIPS: `op = 0` (R-format)، `rs = 0`، `rt = 0`، `rd = 0`، `shamt = 0`، `funct = 0` (`sll`) → تطلع **`sll $zero, $zero, 0`**. وبما إن `$zero` ثابت على 0 ومش بيتغير أبدًا، التعليمة دي ما بتعملش أي تأثير — وده بالضبط كود تعليمة **`nop`** (No Operation) في MIPS!',
    },

    {
      kind: 'example',
      title: 'Worked Example 3: Decoding 0x02324020 to MIPS Assembly',
      source: '§2.5 Reverse Decoding (cf. Ex 2.14)',
      prompt: 'Translate the 32-bit machine code `0x02324020` back into MIPS assembly language.',
      code: '0x02324020',
      language: 'mips',
      steps: [
        {
          title: 'Step 1: Expand All 8 Hex Digits to 32-Bit Binary',
          detail: 'كل رقم Hex = 4 bits:',
          code: '0000 0010 0011 0010 0100 0000 0010 0000',
          language: 'binary',
        },
        {
          title: 'Step 2: Inspect the Top 6 Bits (Opcode) to Identify the Format',
          detail: 'أول 6 bits هي `000000` = **`0`** → إذن التعليمة **R-format** (`6 | 5 | 5 | 5 | 5 | 6`).',
        },
        {
          title: 'Step 3: Split into R-Format Fields & Decode Registers/Funct',
          detail: 'حوّل كل خانة لـ Decimal ثم لاسم الـ Register والـ **`Funct`**:',
          table: {
            headers: ['Field', 'op (6)', 'rs (5)', 'rt (5)', 'rd (5)', 'shamt (5)', 'funct (6)'],
            rows: [
              ['Binary', '000000', '10001', '10010', '01000', '00000', '100000'],
              ['Decimal', '0', '17', '18', '8', '0', '32'],
              ['MIPS', 'R-type', '$s1', '$s2', '$t0', '0', 'add'],
            ],
          },
        },
        {
          title: 'Step 4: Reorder into MIPS Assembly Syntax (rd First!)',
          detail: 'في Assembly نكتب `add $rd, $rs, $rt` → **`add $t0, $s1, $s2`**!',
          code: 'add $t0, $s1, $s2',
          language: 'mips',
        },
      ],
      final: '`add $t0, $s1, $s2` (R-format)',
      trap: 'إوعى تكتب `add $s1, $s2, $t0`! افتكر إن `rd` (`$t0`) هو التالت في الـ Binary لكنه **الأول** في الـ Assembly!',
    },

    {
      kind: 'example',
      title: 'Worked Example 4: Expanding to 128 Registers & 4× Instructions (Ex 2.18)',
      source: 'Textbook Exercise 2.18 (p. 168)',
      prompt:
        'Assume we expand the MIPS register file from 32 to **128 registers** and expand the instruction set to contain **4× as many instructions**. How does this affect the bit-field sizes of R-type and I-type instructions?',
      steps: [
        {
          title: 'Step 1: Compute the New Register-Field Width',
          detail: 'عشان نعنْوِن 128 register في الـ **Register File** نحتاج $\\log_2(128) = 7$ bits بدل 5 bits (زيادة `+2` bits لكل register).',
          latex: '\\log_2(128) = 7\\text{ bits (instead of } 5\\text{)}',
        },
        {
          title: 'Step 2: Compute the New Opcode Width',
          detail: 'مضاعفة عدد التعليمات 4 مرات يحتاج $\\log_2(4) = 2$ bits إضافية لـ **`Opcode (op)`** (يصبح **8 bits** بدل 6 bits).',
          latex: '6 + \\log_2(4) = 8\\text{ bits for op}',
        },
        {
          title: 'Step 3: Sum the New Total Bit Widths for R-Format & I-Format',
          detail:
            'في **R-format** (3 registers): `op(8) + rs(7) + rt(7) + rd(7) + shamt(5) + funct(6) = 40 bits` (زيادة 8 bits، والـ 3 registers لوحدهم بقوا `21 bits` بدل `15`). وفي **I-format** (2 registers): `op(8) + rs(7) + rt(7) + imm(16) = 38 bits` (زيادة 6 bits). إذن كل تعليمة لم تعد تسع في 32 bit.\nملاحظة (تفسير P&H البديل): لو افترضنا إن التوسّع 4× يشمل أيضًا خانة `funct` (`6 → 8` bits) عشان تستوعب 4× تعليمات R-format، فـ R-format بتوصل لـ **42 bits** بدل 40 (بينما I-format تفضل 38 bits).',
        },
      ],
      final: 'R-format grows to **40 bits** (+8 bits; or **42 bits** if `funct` also widens `6→8`) and I-format grows to **38 bits** (+6 bits) — breaking the 32-bit fixed instruction word!',
    },

    {
      kind: 'check',
      question: 'Textbook Ex 2.15: What are the instruction format, decimal/binary fields, and 32-bit hexadecimal machine code for `sw $t1, 32($t2)`?',
      hint: '`sw` لها `Opcode = 43`، `$t2 = 10` (جوه القوس → `rs`)، `$t1 = 9` (`rt`)، و `Immediate = 32`.',
      answer:
        '**I-format**: `op=43 (101011) | rs=10 (01010) | rt=9 (01001) | imm=32 (0000000000100000)` → `1010 1101 0100 1001 0000 0000 0010 0000` = **`0xAD490020`**.',
    },
  ],
  keyTakeaways: [
    'كل تعليمة MIPS طولها ثابت **32 bit** بـ 3 صيغ: **R-format** (`6-5-5-5-5-6`)، **I-format** (`6-5-5-16`)، **J-format** (`6-26`).',
    'في **R-format** دايمًا **`Opcode = 0`** والعملية في **`Funct`**، والهدف `rd` بيتكتب **الأول** في Assembly لكنه **التالت** في Binary (`op | rs | rt | rd | shamt | funct`).',
    'في `lw`/`sw`/`ll`/`sc` و `addi`، السجل اللي جوه القوس (**Base Address**) أو المصدر التاني في `addi` هو **`rs`** وبيتحط **قبل** `rt` في الـ Binary!',
    'احفظ Opcodes امتحانات د. شوقي: `lw=35`, `sw=43`, `ll=48`, `sc=56`, `beq=4`, `bne=5`, `addi=8`, `addiu=9`, `j=2`، و `Funct`: `add=32`, `sub=34`, `slt=42`, `sll=0`.',
    'اقرأ صيغة المطلوب في الامتحان بحذر: فصل الـ fields (Final 2013 Q4, Final 2011 Q2) أم 32-bit binary متصل بدون فواصل (Final 2011 Q3)!',
  ],
  quiz: [
    {
      id: 'q-c203-1',
      topic: 'ch2-encoding',
      difficulty: 'exam',
      type: 'machinecode',
      prompt: 'Encode the Final 2013 Q4 instruction field-by-field into MIPS machine code: `lw $v0, 4($v1)`',
      answer: '0x8C620004',
      expectFormat: 'hex',
      machineCode: {
        format: 'I',
        instruction: 'lw $v0, 4($v1)',
        fields: [
          { name: 'op', bits: 6, expectedDecimal: 35, hint: 'Opcode for lw' },
          { name: 'rs', bits: 5, expectedDecimal: 3, hint: 'Base register inside parentheses ($v1)' },
          { name: 'rt', bits: 5, expectedDecimal: 2, hint: 'Destination register ($v0)' },
          { name: 'imm', bits: 16, expectedDecimal: 4, signed: true, hint: 'Byte offset = 4' },
        ],
        expectedHex: '0x8C620004',
      },
      explanation:
        '`lw` صيغتها **I-format**: **`Opcode = 35 (100011)`**، `rs = $v1 = 3 (00011)`، `rt = $v0 = 2 (00010)`، **`Immediate (Offset) = 4 (0000000000000100)`**. التجميع أربعات: `1000 1100 0110 0010 0000 0000 0000 0100` = **`0x8C620004`**.',
      pitfall: 'إوعى تبدّل `rs` و `rt`! `$v1` جوه القوس (الـ **Base Address**) هو `rs = 3` و `$v0` هو `rt = 2`.',
      source: 'Final 2013 Q4',
    },
    {
      id: 'q-c203-2',
      topic: 'ch2-encoding',
      difficulty: 'exam',
      type: 'machinecode',
      prompt: 'Encode this instruction from Midterm Nov 2026 Q3 field-by-field: `add $t0, $t0, $12`',
      answer: '0x010C4020',
      expectFormat: 'hex',
      machineCode: {
        format: 'R',
        instruction: 'add $t0, $t0, $12',
        fields: [
          { name: 'op', bits: 6, expectedDecimal: 0, hint: 'All R-format instructions have op = 0' },
          { name: 'rs', bits: 5, expectedDecimal: 8, hint: 'First source register ($t0 = $8)' },
          { name: 'rt', bits: 5, expectedDecimal: 12, hint: 'Second source register ($12)' },
          { name: 'rd', bits: 5, expectedDecimal: 8, hint: 'Destination register ($t0 = $8)' },
          { name: 'shamt', bits: 5, expectedDecimal: 0, hint: 'Not a shift instruction' },
          { name: 'funct', bits: 6, expectedDecimal: 32, hint: 'Funct code for add' },
        ],
        expectedHex: '0x010C4020',
      },
      explanation:
        '`add` صيغتها **R-format**: **`Opcode = 0`**، `rs = $t0 = 8 (01000)`، `rt = $12 = 12 (01100)`، `rd = $t0 = 8 (01000)`، **`Shamt = 0`**، **`Funct = 32 (100000)`**. الـ 32 bit: `0000 0001 0000 1100 0100 0000 0010 0000` = **`0x010C4020`**.',
      source: 'Midterm Nov 2026 Q3',
    },
    {
      id: 'q-c203-3',
      topic: 'ch2-encoding',
      difficulty: 'exam',
      type: 'machinecode',
      prompt: 'Encode this Load Linked instruction from Midterm Nov 2026 Q3 field-by-field: `ll $t0, 8($9)`',
      answer: '0xC1280008',
      expectFormat: 'hex',
      machineCode: {
        format: 'I',
        instruction: 'll $t0, 8($9)',
        fields: [
          { name: 'op', bits: 6, expectedDecimal: 48, hint: 'Opcode for ll (Load Linked) = 48 (0x30)' },
          { name: 'rs', bits: 5, expectedDecimal: 9, hint: 'Base address register inside parentheses ($9)' },
          { name: 'rt', bits: 5, expectedDecimal: 8, hint: 'Destination register ($t0 = $8)' },
          { name: 'imm', bits: 16, expectedDecimal: 8, signed: true, hint: 'Byte offset for 3rd element = 8' },
        ],
        expectedHex: '0xC1280008',
      },
      explanation:
        '**Load Linked (`ll`)** صيغتها **I-format** زي `lw` لكن بـ **`Opcode = 48 (110000)`**: `rs = 9 (01001)`، `rt = 8 (01000)`، **`Immediate (Offset) = 8 (0000000000001000)`** → `1100 0001 0010 1000 0000 0000 0000 1000` = **`0xC1280008`**.',
      source: 'Midterm Nov 2026 Q3',
    },
    {
      id: 'q-c203-4',
      topic: 'ch2-encoding',
      difficulty: 'medium',
      type: 'mcq',
      prompt: 'Which MIPS assembly instruction corresponds to the 32-bit machine code `0x02324020`?',
      options: [
        'add $t0, $s1, $s2',
        'add $s1, $s2, $t0',
        'sub $t0, $s1, $s2',
        'add $t0, $s2, $s1',
      ],
      answer: 'add $t0, $s1, $s2',
      explanation:
        'فك `0x02324020` لـ binary: `000000 (op=0 → R-format) | 10001 (17=$s1) | 10010 (18=$s2) | 01000 (8=$t0) | 00000 (shamt=0) | 100000 (funct=32 → add)`. وبما إن `rd` يكتب أولًا في Assembly تبقى **`add $t0, $s1, $s2`**!',
      source: '§2.5 Reverse Decoding',
    },
    {
      id: 'q-c203-5',
      topic: 'ch2-encoding',
      difficulty: 'medium',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'False',
      prompt: 'In the I-format instruction `lw $t0, 8($s3)`, register `$t0` is placed in the `rs` field and base register `$s3` is placed in the `rt` field.',
      explanation:
        '**False!** العكس تمامًا! في كل تعليمات الذاكرة (**I-format**: `lw`, `sw`, `ll`, `sc`)، سجل الـ **Base Address** اللي **جوه القوس (`$s3`)** هو **`rs`**، والسجل الأول (`$t0`) هو **`rt`**.',
      pitfall: 'تبديل `rs` و `rt` في `lw`/`sw`/`ll`/`sc` هو الغلطة رقم 1 في امتحانات التشفير.',
      source: '§2.5',
    },
    {
      id: 'q-c203-6',
      topic: 'ch2-encoding',
      difficulty: 'easy',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'True',
      prompt: 'All MIPS R-format instructions share `op = 0` and are distinguished from one another by their 6-bit `funct` field.',
      explanation:
        '**True!** كل تعليمات **R-format** (`add`, `sub`, `slt`, `and`, `or`, `nor`, `sll`, `srl`, `jr`) بتبدأ بـ **`Opcode = 000000`** والهاردوير بيقرأ آخر 6 bits (**`Funct`**) عشان يعرف العملية المطلوبة.',
      source: '§2.5 (p. 82)',
    },
    {
      id: 'q-c203-7',
      topic: 'ch2-encoding',
      difficulty: 'hard',
      type: 'numeric',
      prompt:
        'If MIPS expanded its register file from 32 registers to 128 registers (Textbook Ex 2.18), how many total bits would the three register fields (`rs`, `rt`, `rd`) occupy together in an R-format instruction?',
      answer: 21,
      tolerance: 0,
      unit: 'bits',
      expectFormat: 'decimal',
      diagnoseWrong: [
        { value: 15, message: '`15` bits ده الوضع الحالي مع 32 register في الـ Register File (`5 × 3`). مع 128 register كل خانة تحتاج `7` bits → `7 × 3 = 21`!' },
        { value: 7, message: '`7` bits لخانة register واحدة بس! في **R-format** عندنا 3 خانات (`rs`, `rt`, `rd`) → `7 × 3 = 21`.' },
        { value: 24, message: '$128 = 2^7$ مش $2^8$! إذن كل register يحتاج `7` bits، والمجموع للثلاثة `7 × 3 = 21`.' },
      ],
      explanation:
        'لتمثيل 128 register في الـ **Register File** نحتاج $\\log_2(128) = 7$ bits لكل خانة register. وبما إن **R-format** فيها 3 خانات (`rs`, `rt`, `rd`) إذن المجموع = `7 × 3 = 21 bits`.',
      source: 'Textbook Ex 2.18',
    },
  ],
}
