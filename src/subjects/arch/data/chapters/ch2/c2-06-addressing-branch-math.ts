import type { Lesson } from '../../../types'

export const lessonC206: Lesson = {
  id: 'c2-06-addressing-branch-math',
  chapter: 2,
  order: 6,
  title: '32-Bit Constants, Addressing Modes & Branch/Jump Math',
  titleEn: '32-Bit Constants, Addressing Modes & Branch/Jump Math',
  summary:
    'إزاي نبني ثابت 32-bit بـ `lui` + `ori` (ومصيدة `addi`)، الـ 5 Addressing Modes في MIPS، وحسابات الـ Branch Target Address بـ PC-Relative Addressing للأمام وللخلف (`0xFFFC` في Midterm Nov 2026) والـ Pseudodirect Addressing (`0x0810000D` في Final 2017)، وإجابة سؤال «ليه فيه Shift Left 2؟».',
  minutes: 25,
  difficulty: 'exam',
  topic: 'ch2-addressing',
  sections: [
    { section: '§2.10', pages: 'pp. 111–120', note: 'MIPS Addressing for 32-Bit Immediates and Addresses' },
  ],
  examBadges: ['Final 2017 Q1a/b', 'Midterm Nov 2026 Q3', 'Final 2017 Q2b'],
  anchors: [
    { id: 'const-32bit', label: '32-Bit Constants (lui + ori)' },
    { id: 'addressing-5', label: '5 MIPS Addressing Modes' },
    { id: 'branch-math', label: 'Forward & Backward Branch Math' },
    { id: 'jump-math', label: 'Pseudodirect Jump Math' },
    { id: 'hero-2017-q1', label: 'Final 2017 Q1a/b: Shift Left 2' },
  ],
  blocks: [
    {
      kind: 'concept',
      id: 'const-32bit',
      badge: '§2.10 · 32-Bit Constants',
      title: 'Loading 32-Bit Constants with lui & ori',
      titleEn: 'Loading 32-Bit Constants with lui & ori',
      intuition:
        'حقل الـ **Immediate** في تعليمات **I-format** حجمه 16 بت بس! طب لو عايز تحط رقم كبير زي `0x003D0900` (4,000,000) في `$s0`؟ بتبنيه على خطوتين: النص العلوي بـ `lui` ثم النص السفلي بـ `ori`.',
      points: [
        '**1. `lui rt, upper16`** (Load Upper Immediate, **`Opcode = 15`**): بتحط الـ 16 بت في النص **العلوي** (bits `31..16`) وتصفّر النص **السفلي** (bits `15..0`) تمامًا.',
        '**2. `ori rt, rt, lower16`** (OR Immediate, **`Opcode = 13`**): بتعمل **Zero Extension** للـ 16 بت السفلية وتعمل `OR` مع الـ register فتملأ النص السفلي من غير ما تلمس النص العلوي!',
        'مثال (`0x003D0900`): `lui $s0, 0x003D` → `$s0 = 0x003D0000`، ثم `ori $s0, $s0, 0x0900` → `$s0 = 0x003D0900`.',
      ],
    },
    {
      kind: 'callout',
      tone: 'trap',
      title: 'Textbook Trap (§2.10 Elaboration, p. 113): Why ori (Not addi) Must Follow lui',
      body: 'لو عايز تبني الثابت `0x00018000` وكتبت `lui $t0, 1` ثم غلطت وكتبت `addi $t0, $t0, 0x8000` بدل `ori` — إيه اللي هيحصل؟',
      items: [
        'الـ bit رقم 15 في `0x8000` يساوي `1`، وتعليمة `addi` بتعمل **Sign Extension** فتحوّل `0x8000` إلى `0xFFFF8000` (`-32768`)!',
        'الجمع هيدي `0x00010000 + 0xFFFF8000 = 0x00008000` — النص العلوي اتخصم منه `1` وضاع!',
        'إنما `ori` بتعمل **Zero Extension** (`0x00008000`) فتدي بالضبط `0x00018000`. القاعدة الذهبية: دايمًا `lui` معاها `ori`!',
      ],
    },
    {
      kind: 'diagram',
      id: 'addressing-5',
      variant: 'addressing-modes',
      title: 'The 5 MIPS Addressing Modes',
      caption: 'كل تعليمات MIPS بتجيب معاملاتها أو عنوان القفز بواحدة من الـ 5 Addressing Modes دول بس.',
    },
    {
      kind: 'table',
      title: 'Summary of the 5 MIPS Addressing Modes',
      headers: ['Addressing Mode', 'Operand / Effective Address Calculation', 'MIPS Examples', 'Format'],
      ltrColumns: [0, 2, 3],
      rows: [
        ['1. Immediate Addressing', 'الثابت (**Immediate**) مكتوب مباشرة داخل التعليمة (16 بت)', '`addi`, `ori`, `andi`, `lui`', 'I-Format'],
        ['2. Register Addressing', 'المعامل موجود داخل الـ **Register File** برقمه (5 بت)', '`add`, `sub`, `slt`, `jr`', 'R-Format'],
        ['3. Base/Displacement Addressing', '`Memory[Reg[rs] + SignExt(imm16)]`', '`lw`, `sw`, `ll`, `sc`', 'I-Format'],
        ['4. PC-Relative Addressing', '`(PC + 4) + (SignExt(imm16) << 2)`', '`beq`, `bne`', 'I-Format'],
        ['5. Pseudodirect Addressing', '`(PC + 4)[31:28] || addr26 || 00`', '`j`', 'J-Format'],
      ],
      note: 'معلومة مهمة: تسمية **Pseudodirect Addressing** في `j` لأنها مش بتدي الـ 32 بت كاملة — بتستلف أعلى 4 بت من `PC + 4` وتضيف صفرين (`00`) في الآخر.',
    },
    {
      kind: 'formula',
      id: 'branch-math',
      title: 'PC-Relative Branch Target Address Equations',
      latex: String.raw`\text{Target Address} = (\text{PC} + 4) + \bigl(\text{SignExt}(\text{imm}_{16}) \ll 2\bigr) \quad\Longleftrightarrow\quad \text{imm}_{16} = \frac{\text{Target Address} - (\text{PC} + 4)}{4}`,
      meaning:
        'الـ hardware يزوّد الـ `PC` بـ `4` أول ما يجيب التعليمة (في مرحلة Fetch)، ولذلك أي **Branch Target Address** بـ **PC-Relative Addressing** بيتقاس من **`PC + 4`** (التعليمة اللي بعد الـ branch مباشرة)، وبوحدة الـ **words** (يعني **Shift Left 2** وقت التنفيذ وقسمة على 4 وقت التشفير).',
      variables: [
        { sym: 'PC', desc: 'عنوان تعليمة الـ **Conditional Branch** (`beq` أو `bne`) نفسها (بالـ bytes).' },
        { sym: 'PC + 4', desc: 'عنوان التعليمة التالية مباشرة — نقطة الصفر للعد!' },
        { sym: 'imm16', desc: 'عدد الـ words بإشارة (16-bit **Two’s Complement**): موجب للأمام، سالب للخلف.' },
      ],
      trap: 'الخطأ القاتل #1 في الميدترم والفاينل: إنك تطرح من `PC` بدل `PC + 4`! ده بيخلي إجابتك غلط بفرق 1 (مثلاً `-3` بدل `-4` في Midterm Nov 2026 Q3!).',
    },
    {
      kind: 'diagram',
      variant: 'branch',
      title: 'Hardware Branch Target Address Datapath (PC+4 + SignExt << 2)',
      caption: 'لاحظ وحدة **Shift Left 2** بين الـ **Sign Extension** والـ Adder — هي بالضبط موضوع سؤال Final 2017 Q1!',
    },
    {
      kind: 'compare',
      title: 'Worked Comparison: Forward Branch vs Backward Branch',
      left: {
        title: 'Forward Branch (Positive Offset)',
        badge: 'Final 2009 Q5',
        tone: 'emerald',
        items: [
          'التعليمة `beq $3, $5, loop` عند `0x00400004` ← إذن `PC + 4 = 0x00400008`.',
          'الـ **Branch Target Address** `loop:` عند `0x00400010` (بعد تعليمتين: `sw` و `addiu`).',
          '`imm = (0x10 - 0x08) / 4 = +8 / 4 = +2`.',
          'بـ 16 بت: `0000 0000 0000 0010` = `0x0002`.',
          'القاعدة السريعة للأمام: **`imm` = عدد التعليمات اللي هتتنط فوقها**.',
        ],
      },
      right: {
        title: 'Backward Branch (Negative Offset)',
        badge: 'Midterm Nov 2026 Q3',
        tone: 'rose',
        items: [
          '`again:` عند `0x00400000` (فيها `ll`)، و `beq` عند `0x0040000C` ← إذن `PC + 4 = 0x00400010`.',
          '`imm = (0x00400000 - 0x00400010) / 4 = -16 / 4 = -4`.',
          'تحويل `-4` لـ 16-bit **Two’s Complement**: `+4 = 0000 0000 0000 0100` ← اعكس ← `1111 1111 1111 1011` ← +1 ← **`1111 1111 1111 1100` = `0xFFFC`**.',
          'النتيجة النهائية لـ `beq $8, $0, again`: **`0x1100FFFC`**!',
          'القاعدة السريعة للخلف: **`imm = -(عدد تعليمات اللوب الكلي بما فيها الـ beq)`** = `-4`!',
        ],
      },
    },
    {
      kind: 'callout',
      tone: 'rule',
      title: 'Branch Range & Branching Far Away (±128 KB Limit)',
      body: 'بما أن `imm16` عدد 16-bit في **Two’s Complement** (`-32,768` إلى `+32,767` words)، وبعد **Shift Left 2** (الضرب في 4) بيكون أقصى مدى لـ **PC-Relative Addressing** في `beq`/`bne` هو **`±2^15` words = `±128 KB`** من `PC + 4`. طب لو الـ label أبعد من `±128 KB`؟',
      items: [
        'الـ **Assembler** بيعكس شرط الـ **Conditional Branch** عشان ينط فوق تعليمة **Unconditional Jump** (`j`) واحدة، والـ `j` تودينا للمكان البعيد (مدى `256 MB`!):',
        'بدل `beq $s0, $s1, FarLabel` ← يكتب `bne $s0, $s1, Skip` ثم `j FarLabel` ثم `Skip:`.',
      ],
    },
    {
      kind: 'formula',
      id: 'jump-math',
      title: 'Pseudodirect Jump Target Address Equation (j)',
      latex: String.raw`\text{Target}_{32} = (\text{PC} + 4)_{31..28} \;\|\; \text{addr}_{26} \;\|\; 00_2`,
      meaning:
        'تعليمة `j` (**J-format**, **Pseudodirect Addressing**) عندها 26 بت فقط للـ address. الهاردوير بيحط `00` على اليمين (**Shift Left 2** لأن التعليمات **Word-Aligned**)، وياخد أعلى 4 بت من `PC + 4` على الشمال عشان يكوّن عنوان 32 بت كامل.',
      variables: [
        { sym: 'op', desc: 'قيمة **`Opcode`** لتعليمة `j` هي `2` (`000010` بالثنائي).' },
        { sym: 'addr26', desc: 'بتجيبه من العنوان الهدف بأنك **تشيل أعلى 4 بت وتقسم الباقي على 4** (تشيل آخر بتين `00`).' },
      ],
      trap: 'مينفعش `j` تقفز عبر حدود `256 MB` (لو أعلى 4 بت مختلفين عن `PC+4` — مثلًا في **P&H Ex 2.24** القفز من `0x20000000` إلى `0x40000000` مستحيل بتعليمة `j` واحدة لأن أعلى 4 بت اتغيرت من `0010` إلى `0100`). ساعتها لازم نحمل العنوان الكامل 32-bit في register ونستخدم `jr` (**Register Addressing**).',
    },
    {
      kind: 'example',
      title: 'Worked Exam Example: Encoding j Loop2 from Final 2017 Q2(b)',
      source: 'Final 2017 Q2(b)',
      prompt: 'Assume the label `Loop2` is located at byte address `0x00400034`, and `j Loop2` resides in the same 256 MB region (`0x0.......`). Encode `j Loop2` into 32-bit binary and hexadecimal machine code.',
      steps: [
        {
          title: 'Step 1: Write the 32-Bit Target Address in Binary',
          detail: 'العنوان `0x00400034` يساوي:',
          language: 'binary',
          code: `0000 | 0000 0100 0000 0000 0000 0011 01 | 00`,
        },
        {
          title: 'Step 2: Drop the Top 4 Bits (0000) and Bottom 2 Bits (00)',
          detail:
            'في **Pseudodirect Addressing** يتبقى 26 بت هما `addr26`: `00 0001 0000 0000 0000 0000 1101` = `0x0010000D` (بالعشري = `1,048,589`). وبسهولة: `0x00400034 / 4 = 0x0010000D`.',
          latex: String.raw`\text{addr}_{26} = \frac{\text{0x00400034}}{4} = \text{0x0010000D} = 1{,}048{,}589`,
        },
        {
          title: 'Step 3: Combine op = 2 (000010) with addr26 & Convert to Hex',
          detail: '`000010` + `00000100000000000000001101` ← نقسمها مجموعات 4 بت:',
          language: 'binary',
          code: `0000 1000 0001 0000 0000 0000 0000 1101
  0    8    1    0    0    0    0    D   ->  0x0810000D`,
        },
      ],
      final: 'تعليمة `j Loop2` (إلى `0x00400034`) تُشفَّر إلى **`0x0810000D`** (`Opcode = 2`, `addr26 = 0x0010000D`).',
      verify: 'اختبر عكسيًا: `0x0010000D << 2 = 0x00400034`، ومع أعلى 4 بت `0000` نرجع لنفس العنوان بالضبط ✓.',
    },
    {
      kind: 'example',
      id: 'hero-2017-q1',
      title: 'Classic Theory Exam Question: Final 2017 Q1(a) & Q1(b) — Why Shift Left 2?',
      source: 'Final 2017 Q1(a) & Q1(b) (16 marks)',
      prompt:
        '(a) Why does the processor have a `Shift left 2` between the sign-extended 32 bits and the adder connected to the PC? [8 marks]\n(b) Is this component necessary? If Yes, can you suggest another solution? If No, how can we remove it? [8 marks]',
      steps: [
        {
          title: 'Part (a): Architectural Purpose of Shift Left 2',
          detail:
            '1) ذاكرة MIPS و الـ `PC` شغالين بـ **Byte Addressing**، لكن كل تعليمة MIPS طولها **4 bytes** ومحاذية لمضاعفات الـ 4 (**Word-Aligned**)، يعني آخر بتّين في أي عنوان تعليمة دايمًا **`00`**.\n2) لو خزّنّا الـ **Offset** في الـ 16 بت كـ **Word offset** (عدد تعليمات) بدل Byte offset، وضربناه في 4 بوحدة **Shift Left 2** في الهاردوير لحساب الـ **Branch Target Address**، بنوفّر البتّين اللي دايمًا أصفار ونضاعف مدى الـ branch **4 أضعاف (4×)** من `±32 KB` إلى **`±128 KB`** مجانًا (لأن الـ shift بمقدار ثابت مجرد توصيل أسلاك من غير أي تأخير بوابات!).',
          latex: String.raw`\text{Range}_{\text{byte}} = \pm 2^{15}\text{ B} = \pm 32\text{ KB} \;\xrightarrow{\ll 2}\; \text{Range}_{\text{word}} = \pm 2^{15}\text{ words} = \pm 128\text{ KB}`,
        },
        {
          title: 'Part (b): Is Shift Left 2 Strictly Necessary? Alternatives & Trade-Offs',
          detail:
            '**لا، ليس ضروريًا حتمًا!** يمكن إزالة **Shift Left 2** عبر أحد البدائل الثلاثة التالية، لكن لكل بديل ثمن هندسي واضح:',
          table: {
            headers: ['Design Alternative', 'How It Removes Shift Left 2', 'Architectural Trade-Off'],
            rows: [
              ['1. Store Byte Offset in `imm16`', 'تخزين الإزاحة بالـ bytes مباشرة في الـ 16 بت وجمعها مباشرة مع `PC + 4`', 'نضيع آخر بتين (`00` دايمًا) ويقل مدى الـ branch **4×** (`±32 KB` بدل `±128 KB`)'],
              ['2. Widen `imm` to 18 bits', 'توسيع حقل الـ Immediate لاستيعاب Byte offset بنفس المدى', 'يكسر طول التعليمة الثابت 32-bit في MIPS ويزيد حجم الكود وتعقيد الـ Fetch'],
              ['3. Word-Addressed PC & I-Mem', 'جعل الـ `PC` وذاكرة التعليمات تعد بالـ Words بدل الـ Bytes داخليًا', 'يُغني عن الضرب في 4، لكنه يغيّر تصميم الـ PC ونظام عنونة الذاكرة (`Byte Addressing`)'],
            ],
          },
        },
      ],
      final:
        '(a) لتحويل الـ Word offset إلى Byte offset عبر **Shift Left 2** وضرب مدى الـ branch 4× (من `±32 KB` لـ `±128 KB`) بدون تكلفة لأن كل تعليمات MIPS **Word-Aligned**. (b) لا، يمكن إزالته بتخزين Byte offset مباشرة (يقلل المدى 4×) أو توسيع التعليمة (يكسر ثبات 32-bit).',
      shortcut: 'لخصها في الامتحان في 3 كلمات مفتاحية: **Word-Aligned (آخر بتين `00`) + مدى 4× (`±128 KB`) + مجرد أسلاك مجانية (Zero delay)**.',
    },
    {
      kind: 'check',
      question: 'If a `bne` instruction is located at address `0x00400020` and branches backward to a label at `0x00400014`, what are the signed decimal and 16-bit hexadecimal values of `imm16`?',
      answer: '`PC + 4 = 0x00400024`. إذن `imm = (0x14 - 0x24) / 4 = -16 / 4 = -4` ← وبـ 16-bit **Two’s Complement** Hex = **`0xFFFC`**!',
      hint: 'احسب `PC + 4` الأول (`0x00400024`)، اطرح الـ Branch Target Address ناقص `PC + 4`، واقسم على 4.',
    },
  ],
  keyTakeaways: [
    'لبناء ثابت 32-bit: نستخدم `lui` للنص العلوي ثم **`ori`** (وليس `addi`!) للنص السفلي عشان نتفادى مصيدة الـ **Sign Extension** عند bit 15.',
    'الـ 5 **Addressing Modes** في MIPS: **Immediate Addressing**، **Register Addressing**، **Base/Displacement Addressing**، **PC-Relative Addressing**، و **Pseudodirect Addressing**.',
    'في الـ **Conditional Branch**: احسب دايمًا `imm = (Target - (PC + 4)) / 4`، ولو سالب حوّله لـ 16-bit **Two’s Complement** (زي `-4 → 0xFFFC`).',
    'في الـ **Unconditional Jump (`j`)** (**Pseudodirect Addressing**): شيل أعلى 4 بت وآخر بتين (`addr26 = (Target >> 2) & 0x03FFFFFF`)، والهاردوير بيرجعهم مع `(PC+4)[31:28]` و `00`.',
    'وحدة **Shift Left 2** بتستغل إن التعليمات **Word-Aligned** فتضاعف مدى الـ **Branch Target Address** 4 أضعاف (`±128 KB`) بتوصيل أسلاك مجاني.',
  ],
  quiz: [
    {
      id: 'q-c2-06-1',
      topic: 'ch2-addressing',
      difficulty: 'medium',
      type: 'mcq',
      prompt: 'To load the 32-bit constant `0x00018000` into `$t0` after executing `lui $t0, 1`, why must you use `ori $t0, $t0, 0x8000` instead of `addi $t0, $t0, 0x8000`?',
      options: [
        'Because `addi` does not accept hexadecimal immediate operands',
        'Because `addi` sign-extends `0x8000` to `0xFFFF8000` (subtracting 1 from the upper half), whereas `ori` zero-extends it to `0x00008000`',
        'Because `ori` clears and rewrites the upper 16 bits of `$t0`',
        'Because `addi` is an R-format instruction rather than an I-format instruction',
      ],
      answer: 'Because `addi` sign-extends `0x8000` to `0xFFFF8000` (subtracting 1 from the upper half), whereas `ori` zero-extends it to `0x00008000`',
      explanation:
        'الرقم `0x8000` البت رقم 15 فيه يساوي `1`. عند `addi` بيحصل **Sign Extension** إلى `0xFFFF8000` (`-32768`) فيطلع الناتج `0x00008000` (غلط!). أما `ori` فبتعمل **Zero Extension** (`0x00008000`) وتطلع `0x00018000` بالضبط.',
      source: 'P&H §2.10 Elaboration (p. 113)',
    },
    {
      id: 'q-c2-06-2',
      topic: 'ch2-addressing',
      difficulty: 'easy',
      type: 'mcq',
      prompt: 'Which MIPS addressing mode is used by the instruction `lw $t0, 8($s1)`?',
      options: [
        'PC-Relative addressing',
        'Pseudodirect addressing',
        'Base / Displacement addressing',
        'Immediate addressing',
      ],
      answer: 'Base / Displacement addressing',
      explanation:
        'تعليمات الوصول للذاكرة (`lw`, `sw`, `ll`, `sc`) تجمع محتوى الـ **Base Address** Register (`$s1`) مع الـ **Offset** الـ 16-bit (`8`)، وده اسمه **Base/Displacement Addressing**.',
      source: 'P&H §2.10',
    },
    {
      id: 'q-c2-06-3',
      topic: 'ch2-addressing',
      difficulty: 'exam',
      type: 'truefalse',
      prompt: 'The `Shift left 2` component in the branch target address datapath is strictly necessary, and no MIPS-like processor can be designed without it.',
      options: ['True', 'False'],
      answer: 'False',
      explanation:
        '**False!** زي ما شرحنا في **Final 2017 Q1(b)**، ممكن نشيل **Shift Left 2** ونخزن Byte offset مباشرة في الـ 16 بت — لكن ده هيضيع آخر بتين (اللي دايمًا `00` لأن التعليمات **Word-Aligned**) ويقلل مدى الـ branch 4 مرات (`±32 KB` بدل `±128 KB`).',
      source: 'Final 2017 Q1(b)',
    },
    {
      id: 'q-c2-06-4',
      topic: 'ch2-addressing',
      difficulty: 'exam',
      type: 'numeric',
      prompt:
        'In Midterm Nov 2026 Q3, the label `again:` is located at address `0x00400000`, and `beq $t0, $zero, again` is at address `0x0040000C`.\nWhat is the signed decimal value of the 16-bit `imm` field encoded in `beq`?',
      answer: -4,
      tolerance: 0,
      unit: 'words',
      expectFormat: 'decimal',
      diagnoseWrong: [
        { value: -3, message: 'مصيدة `PC` بدل `PC + 4`! عنوان `beq` هو `0x0040000C`، إذن `PC + 4 = 0x00400010`، والفرق `(0 - 16) / 4 = -4` وليس `-3`!' },
        { value: -16, message: 'نسيت تقسم على 4! الفرق `-16` هو بالـ bytes، أما حقل `imm` في **PC-Relative Addressing** فبيخزن عدد الـ **words** = `-16 / 4 = -4`.' },
        { value: -12, message: 'طرحت من `PC` ونسيت تقسم على 4! القاعدة: `(Target - (PC + 4)) / 4 = (0 - 16) / 4 = -4`.' },
        { value: 4, message: 'الإشارة معكوسة! القفزة للخلف (Backward branch) لازم تكون **سالبة** = `-4`.' },
      ],
      explanation:
        '`PC = 0x0040000C` ← `PC + 4 = 0x00400010`. إذن `imm = (0x00400000 - 0x00400010) / 4 = -16 / 4 = -4` words (وبـ 16-bit **Two’s Complement** تساوي `0xFFFC`).',
      source: 'Midterm Nov 2026 Q3',
    },
    {
      id: 'q-c2-06-5',
      topic: 'ch2-addressing',
      difficulty: 'exam',
      type: 'machinecode',
      prompt:
        'Encode the backward branch instruction from Midterm Nov 2026 Q3 field-by-field and in hexadecimal:\n`beq $t0, $zero, again` (given `$t0 = $8`, `$zero = $0`, and `imm = -4`).',
      answer: '0x1100FFFC',
      accept: ['0x1100FFFC', '1100FFFC', '0x1100fffc'],
      machineCode: {
        format: 'I',
        instruction: 'beq $t0, $zero, -4',
        fields: [
          { name: 'op', bits: 6, expectedDecimal: 4, hint: 'Opcode for beq = 4' },
          { name: 'rs', bits: 5, expectedDecimal: 8, hint: '$t0 is register 8' },
          { name: 'rt', bits: 5, expectedDecimal: 0, hint: '$zero is register 0' },
          { name: 'imm', bits: 16, expectedDecimal: -4, signed: true, hint: "-4 in 16-bit two's complement = 0xFFFC" },
        ],
        expectedHex: '0x1100FFFC',
      },
      explanation:
        'في **I-format**: **`Opcode = 4 (000100)`**، `rs = 8 (01000)`، `rt = 0 (00000)`، `imm = -4` في 16-bit **Two’s Complement** (`1111 1111 1111 1100 = 0xFFFC`). بالتجميع: `0001 0001 0000 0000 1111 1111 1111 1100` = **`0x1100FFFC`**.',
      source: 'Midterm Nov 2026 Q3',
    },
    {
      id: 'q-c2-06-6',
      topic: 'ch2-addressing',
      difficulty: 'exam',
      type: 'machinecode',
      prompt:
        'Encode the jump instruction `j Loop2` from Final 2017 Q2(b), where label `Loop2` is at byte address `0x00400034` (within the same 256 MB region).',
      answer: '0x0810000D',
      accept: ['0x0810000D', '0810000D', '0x0810000d'],
      machineCode: {
        format: 'J',
        instruction: 'j 0x00400034',
        fields: [
          { name: 'op', bits: 6, expectedDecimal: 2, hint: 'Opcode for j = 2' },
          { name: 'address', bits: 26, expectedDecimal: 1048589, hint: '0x00400034 / 4 = 0x0010000D = 1048589' },
        ],
        expectedHex: '0x0810000D',
      },
      explanation:
        'في **J-format** (**Pseudodirect Addressing**): **`Opcode = 2 (000010)`**. ونقسم `0x00400034` على 4 (نشيل أعلى 4 بت وآخر بتين `00`) فنحصل على `0x0010000D = 1,048,589`. بالتجميع: `0000 1000 0001 0000 0000 0000 0000 1101` = **`0x0810000D`**.',
      source: 'Final 2017 Q2(b)',
    },
    {
      id: 'q-c2-06-7',
      topic: 'ch2-addressing',
      difficulty: 'medium',
      type: 'truefalse',
      prompt: 'If the target of `beq $s0, $s1, FarLabel` is farther than `±128 KB` away, the assembler can replace it with `bne $s0, $s1, Skip` followed by `j FarLabel`.',
      options: ['True', 'False'],
      answer: 'True',
      explanation:
        '**True!** عكس شرط الـ **Conditional Branch** + **Unconditional Jump** (`j`) هي الطريقة القياسية للـ **Assembler** في MIPS للقفز لمسافات تتخطى `±128 KB` (حتى حدود قطاع الـ `256 MB`).',
      source: 'P&H §2.10',
    },
  ],
}
