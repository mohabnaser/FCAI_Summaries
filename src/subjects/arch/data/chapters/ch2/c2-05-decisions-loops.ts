import type { Lesson } from '../../../types'

export const lessonC205: Lesson = {
  id: 'c2-05-decisions-loops',
  chapter: 2,
  order: 5,
  title: 'Decisions, Loops & Reverse Translation (MIPS ↔ C)',
  titleEn: 'Decisions, Loops & Reverse Translation (MIPS ↔ C)',
  summary:
    'إزاي نترجم `if/else` و `while/for` من C لـ MIPS باستخدام الـ Conditional Branch (`beq`, `bne`) و `slt` والـ Unconditional Jump (`j`)، وخدعة `sltu` السريعة للـ Bounds Check، والوصفة السحرية لتحويل أي كود MIPS عكسيًا إلى C زي أسئلة د. شوقي.',
  minutes: 25,
  difficulty: 'exam',
  topic: 'ch2-decisions-loops',
  sections: [
    { section: '§2.7', pages: 'pp. 90–96', note: 'Instructions for Making Decisions, Loops, Basic Blocks & Switch' },
  ],
  examBadges: ['Final 2011 Q1–Q3', 'Final 2009 Q5', 'Final 2013 Q5'],
  anchors: [
    { id: 'branches-jumps', label: 'Conditional Branches & Jumps' },
    { id: 'slt-bounds', label: 'Comparisons & sltu Bounds Check' },
    { id: 'basic-blocks-switch', label: 'Basic Blocks & Jump Table' },
    { id: 'hero-2011', label: 'Final 2011 Q1–Q3 Walkthrough' },
    { id: 'reverse-playbook', label: 'Reverse Translation (MIPS → C)' },
    { id: 'hero-2009', label: 'Final 2009 Q5 Walkthrough' },
  ],
  blocks: [
    {
      kind: 'concept',
      id: 'branches-jumps',
      badge: '§2.7 · Control Flow',
      title: 'Conditional Branches & Unconditional Jump (beq, bne, j)',
      titleEn: 'Conditional Branches & Unconditional Jump',
      intuition:
        'في C بنكتب `if` و `while` و `for`، لكن المعالج ميعرفش الأقواس دي — كل اللي عنده هو **Conditional Branch** («اقفز للـ label لو شرط معين اتحقق» بـ `beq` / `bne`) أو **Unconditional Jump** («اقفز فورًا من غير شرط» بـ `j`).',
      points: [
        '`beq rs, rt, Label` (Branch if Equal — **Conditional Branch**): لو `rs == rt` اقفز لـ `Label`؛ لو لأ كمل السطر اللي بعده عادي.',
        '`bne rs, rt, Label` (Branch if Not Equal — **Conditional Branch**): لو `rs != rt` اقفز لـ `Label`؛ لو لأ كمل.',
        '`j Label` (**Unconditional Jump**): اقفز فورًا لـ `Label` — بنستخدمها عشان نعدي فرع `else` أو نرجع لبداية الـ loop.',
        'في الترجمة دايمًا اعكس الشرط! لما تترجم `if (i == j) { ... }` الأفضل تكتب `bne $s3, $s4, Else` عشان لو الشرط غلط تنط فوق جسم الـ `if`.',
      ],
      keyTerms: [
        { term: 'beq / bne (Conditional Branch)', meaning: 'تعليمات **I-format** بتقارن registerين وتقفز لمسافة قريبة بـ **PC-Relative Addressing** بالنسبة لـ `PC + 4`.', example: 'bne $s3, $s4, Else' },
        { term: 'j (Unconditional Jump)', meaning: 'تعليمة **J-format** للقفز غير المشروط (**Pseudodirect Addressing**) لبداية Loop أو لنهاية `if`.', example: 'j Exit' },
        { term: 'Label', meaning: 'اسم رمزي بيحطه المبرمج في الـ Assembly والـ **Assembler** بيحوله لرقم **Offset** أو Address.' },
      ],
    },
    {
      kind: 'bridge',
      title: 'C ↔ MIPS Translation Bridge: if/else & while Loops',
      subtitle: 'Invert the C condition in the branch instruction to keep the common path straight without extra jumps',
      leftLabel: 'C Code',
      rightLabel: 'MIPS Assembly',
      rows: [
        {
          c: 'if (i == j)\n  f = g + h;\nelse\n  f = g - h;',
          mips: [
            '      bne $s3, $s4, Else   # if i != j, branch to Else',
            '      add $s0, $s1, $s2    # f = g + h',
            '      j   Exit             # skip the Else block!',
            'Else: sub $s0, $s1, $s2    # f = g - h',
            'Exit:',
          ],
          note: 'فرضنا: `f=$s0`, `g=$s1`, `h=$s2`, `i=$s3`, `j=$s4`. لو نسيت الـ **Unconditional Jump** (`j Exit`) هينفذ الـ `if` والـ `else` مع بعض!',
        },
        {
          c: 'while (save[i] == k)\n  i += 1;',
          mips: [
            'Loop: sll  $t1, $s3, 2     # $t1 = i * 4 (byte offset)',
            '      add  $t1, $t1, $s6   # $t1 = &save[i]',
            '      lw   $t0, 0($t1)     # $t0 = save[i]',
            '      bne  $t0, $s5, Exit  # if save[i] != k, exit loop',
            '      addi $s3, $s3, 1     # i = i + 1',
            '      j    Loop            # jump back to test condition',
            'Exit:',
          ],
          note: 'فرضنا: `i=$s3`, `k=$s5`, `&save[0]=$s6`. لازم نضرب `i` في 4 بـ **`Shift Left Logical (sll)`** بسبب الـ **Byte Addressing** (كل `int` = 4 bytes).',
        },
      ],
    },
    {
      kind: 'concept',
      id: 'slt-bounds',
      badge: '§2.7 · Comparisons',
      title: 'Set on Less Than (slt / sltu) & Why MIPS Has No Hardware blt',
      titleEn: 'Set on Less Than & Hardware Design Trade-off',
      intuition:
        'مقارنة المساواة (`==`, `!=`) سريعة جدًا في الهاردوير (بوابات XOR سريعة)، إنما مقارنة `<` محتاجة عملية طرح كاملة مع Carry. عشان كده MIPS فصلت المقارنة عن الـ **Conditional Branch**!',
      points: [
        '`slt rd, rs, rt` (Set on Less Than — Signed): لو `rs < rt` يحط `rd = 1`، وإلا `rd = 0`.',
        '`slti rt, rs, imm`: نفس الكلام لكن بيقارن `rs` مع ثابت 16-bit **Immediate** معمول له **Sign Extension**.',
        '`sltu rd, rs, rt` و `sltiu rt, rs, imm`: مقارنة **بدون إشارة** (Unsigned) — مهمة جدًا للعناوين وللـ **Bounds Check**! مثال رقمي يوضح الفرق: لو `$s0 = 0xFFFFFFFF` (`-1` كـ Signed، أو `4,294,967,295` كـ Unsigned) و `$s1 = 0x00000001` (`+1`)، فإن `slt $t0, $s0, $s1` تعطي `$t0 = 1` (لأن `-1 < +1`)، بينما `sltu $t0, $s0, $s1` تعطي `$t0 = 0` (لأن `4,294,967,295 > 1`).',
        'الفرق بين `& / |` و `&& / ||` في C (§2.7): عوامل البت (`&`, `|`) بتُترجم مباشرة لتعليمات `and` / `or`؛ أما العوامل المنطقية (`&&`, `||`) فبتشتغل بـ **Short-Circuit Evaluation** وبتُترجم لسلسلة **Conditional Branches** (`beq` / `bne`) عشان لو الشرط الأول حسم النتيجة نتخطى تقييم الشرط التاني.',
        'ليه مفيش تعليمة `blt` حقيقية في الهاردوير؟ لأن دمج المقارنة + الـ **Conditional Branch** في تعليمة واحدة يا إما هيطوّل الـ **Clock Cycle** لكل تعليمات الجهاز، يا إما هيخليها تاخد cycles زيادة. فالـ **Assembler** بيقدم `blt` كـ **Pseudoinstruction** ويفكها لتعليمتين: `slt $at, rs, rt` ثم `bne $at, $zero, Label`.',
      ],
      keyTerms: [
        { term: 'slt + bne $t0, $zero, L', meaning: 'تكافئ `if (rs < rt) goto L`.' },
        { term: 'slt + beq $t0, $zero, L', meaning: 'تكافئ `if (rs >= rt) goto L` (شرط الخروج الشائع من `for`).' },
        { term: 'sltu Bounds Check', meaning: 'اختبار **Bounds Check** (`0 <= x < y`) بتعليمة واحدة فقط!', example: 'sltu $t0, $s1, $t2' },
      ],
    },
    {
      kind: 'callout',
      tone: 'tip',
      title: 'Exam Trick: Array Bounds Check (0 <= x < y) in One Instruction',
      body: 'لو عايز تعمل **Bounds Check** وتتأكد إن الـ index `$s1` جوه حدود الـ array (يعني لا سالب ولا أكبر من أو يساوي الطول `$t2`)، بدل ما تعمل اختبارين (`$s1 < 0` و `$s1 >= $t2`)، استخدم `sltu` واحدة فقط:',
      items: [
        '`sltu $t0, $s1, $t2` ثم `beq $t0, $zero, IndexOutOfBounds`.',
        'السر: لو `$s1` سالب في **Two’s Complement**، الـ **MSB** بتاعه بيكون `1`، فكـ Unsigned بيبان رقم ضخم جدًا (أكبر من `2^31`)، وبالتالي `sltu` هترجع `0` فورًا وتصيده كـ Out of Bounds!',
        'ولو `$s1 >= $t2` (موجب بس بره الحد) برضه `sltu` هترجع `0`. يعني الشرط ينجح (`$t0 = 1`) فقط لو `0 <= $s1 < $t2`!',
      ],
    },
    {
      kind: 'table',
      title: 'Quick Reference: Translating C Comparisons to slt + beq/bne',
      headers: ['C Branch Condition', 'MIPS Translation', 'Logical Meaning'],
      ltrColumns: [0, 1],
      rows: [
        ['`if (a < b) goto L`', '`slt $t0, $s0, $s1` ; `bne $t0, $zero, L`', 'لو `a < b` يبقى `$t0 = 1 != 0` ← اقفز'],
        ['`if (a >= b) goto L`', '`slt $t0, $s0, $s1` ; `beq $t0, $zero, L`', 'لو `a >= b` يبقى `$t0 = 0 == 0` ← اقفز'],
        ['`if (a > b) goto L`', '`slt $t0, $s1, $s0` ; `bne $t0, $zero, L`', 'بدّل الطرفين: `b < a`'],
        ['`if (a <= b) goto L`', '`slt $t0, $s1, $s0` ; `beq $t0, $zero, L`', 'بدّل الطرفين: ليس `b < a`'],
      ],
      note: 'احفظ القاعدة دي: مع `slt` دايمًا `bne` معناها «الشرط اتحقق» (`1`)، و `beq` معناها «الشرط ماتحققش» (`0`).',
    },
    {
      kind: 'concept',
      id: 'basic-blocks-switch',
      badge: '§2.7 · Compiler Concepts',
      title: 'Basic Blocks & Jump Address Table for switch (jr)',
      titleEn: 'Basic Blocks & Jump Address Table',
      intuition:
        'الـ **Compiler** مش بيبص للبرنامج سطر سطر؛ بيقسمه لكتل مستقيمة اسمها **Basic Blocks**، ولما يلاقي `switch` كبيرة بيستخدم **Jump Address Table** بدل سلسلة `if-else` طويلة.',
      points: [
        '**Basic Block**: تسلسل من التعليمات **مفيش جواه أي Conditional Branch أو Jump** (إلا ممكن في آخر تعليمة) و**مفيش جواه أي branch target / label** (إلا ممكن في أول تعليمة). ده أهم وحدة بيشتغل عليها الـ **Compiler** في الـ Optimization.',
        '**`switch / case` باستخدام Jump Address Table**: بدل مقارنة `k` مع كل case واحدة واحدة، الـ **Compiler** بيحط عناوين كود كل case في array في الذاكرة (**Jump Address Table**)، يحسب `4 * k`، يعمل `lw` لعنوان الـ case المناسبة في register زي `$t1`، وينفذ `jr $t1` (Jump Register) عشان ينط مباشرة للـ case في زمن ثابت `O(1)`!',
      ],
    },
    {
      kind: 'code',
      language: 'mips',
      title: 'Try It Yourself in the Lab: Array Shift Loop (z[i] = z[i + 1])',
      caption: 'نفس فكرة Final 2011 Q1 — راقب `$t1` (عنوان `z[i]`) و `lw $t2, 4($t1)` (قراءة `z[i+1]` عبر Offset = 4)',
      tryInLab: true,
      code: `# Sample setup for interactive Lab run: z = [10, 20, 30, 40] at 0x10010000, n = 3
        lui  $s2, 0x1001         # $s2 = &z[0] = 0x10010000
        addi $s1, $zero, 3       # $s1 = n = 3
        addi $t3, $zero, 10
        sw   $t3, 0($s2)         # z[0] = 10
        addi $t3, $zero, 20
        sw   $t3, 4($s2)         # z[1] = 20
        addi $t3, $zero, 30
        sw   $t3, 8($s2)         # z[2] = 30
        addi $t3, $zero, 40
        sw   $t3, 12($s2)        # z[3] = 40

# --- Final 2011 Q1 Solution: for (i = 0; i < n; i++) z[i] = z[i + 1]; ---
# $s0 = i, $s1 = n, $s2 = &z[0]
        add  $s0, $zero, $zero   # i = 0
Loop:   slt  $t0, $s0, $s1       # $t0 = (i < n) ? 1 : 0
        beq  $t0, $zero, Exit    # if i >= n, exit loop
        sll  $t1, $s0, 2         # $t1 = 4 * i (byte offset)
        add  $t1, $t1, $s2       # $t1 = &z[i]
        lw   $t2, 4($t1)         # $t2 = z[i + 1]  (offset = 4 bytes!)
        sw   $t2, 0($t1)         # z[i] = $t2
        addi $s0, $s0, 1         # i++
        j    Loop                # repeat loop
Exit:`,
    },
    {
      kind: 'example',
      id: 'hero-2011',
      title: 'Full Past Exam Walkthrough: Final 2011 Q1–Q3 (for Loop + Machine Code)',
      source: 'Final 2011 Q1–Q3 (30 marks)',
      prompt:
        'Translate the following C loop into MIPS assembly (Q1), give the decimal machine code showing each field (Q2), and write the continuous 32-bit binary machine code without field divisions (Q3). Assume the code starts at address `0x00400000` with `$s0 = i`, `$s1 = n`, and `$s2 = &z[0]`.',
      language: 'c',
      code: `for (i = 0; i < n; i++)
    z[i] = z[i + 1];`,
      steps: [
        {
          title: 'Step 1 (Q1): Loop Counter Initialization & Exit Condition',
          detail:
            'نبدأ بـ `i = 0` بـ `add $s0, $zero, $zero`. عند `Loop:` نختبر `i < n` بـ `slt $t0, $s0, $s1`، ولو الشرط غلط (`$t0 == 0`) نقفز بـ **Conditional Branch** (`beq`) لـ `Exit`.',
          language: 'mips',
          code: `      add  $s0, $zero, $zero
Loop: slt  $t0, $s0, $s1
      beq  $t0, $zero, Exit`,
        },
        {
          title: 'Step 2 (Q1): Compute &z[i], Load z[i+1] via Offset 4, Store & Loop Back',
          detail:
            'نضرب `i` في 4 بـ **`Shift Left Logical (sll)`** (`sll $t1, $s0, 2`) ونجمع الـ **Base Address** `$s2` فيبقى `$t1 = &z[i]`. عشان نقرأ العنصر اللي بعده `z[i+1]` من غير ما نجمع 4 في تعليمة زيادة، بنستخدم **`Base/Displacement Addressing`** (`lw $t2, 4($t1)`) ثم نخزنه في `0($t1)`، ونزود `i` بـ `1` ونرجع بـ **Unconditional Jump** (`j Loop`).',
          language: 'mips',
          code: `      sll  $t1, $s0, 2
      add  $t1, $t1, $s2
      lw   $t2, 4($t1)
      sw   $t2, 0($t1)
      addi $s0, $s0, 1
      j    Loop
Exit:`,
        },
        {
          title: 'Step 3 (Q2): Decimal Field Breakdown for Every Instruction',
          detail:
            'تذكر أرقام الـ **Register File**: `$zero=0`, `$t0=8`, `$t1=9`, `$t2=10`, `$s0=16`, `$s1=17`, `$s2=18`. لحساب `beq` offset: التعليمة عند `0x00400008` ← إذن `PC + 4 = 0x0040000C`، والهدف `Exit` عند `0x00400024` (تتخطى 6 تعليمات: `sll`, `add`, `lw`, `sw`, `addi`, `j`) ← إذن `imm = (0x00400024 - 0x0040000C) / 4 = 24 / 4 = +6` words. ولـ `j Loop`: `Loop` عند `0x00400004` ← `addr26 = (0x00400004 >> 2) & 0x03FFFFFF = 0x00100001 = 1,048,577`.',
          table: {
            headers: ['Address', 'Instruction', 'Format & Fields (Decimal)', 'Hex'],
            rows: [
              ['0x00400000', 'add $s0,$zero,$zero', 'R: op=0, rs=0, rt=0, rd=16, shamt=0, funct=32', '0x00008020'],
              ['0x00400004', 'slt $t0,$s0,$s1', 'R: op=0, rs=16, rt=17, rd=8, shamt=0, funct=42', '0x0211402A'],
              ['0x00400008', 'beq $t0,$zero,Exit', 'I: op=4, rs=8, rt=0, imm=6', '0x11000006'],
              ['0x0040000C', 'sll $t1,$s0,2', 'R: op=0, rs=0, rt=16, rd=9, shamt=2, funct=0', '0x00104880'],
              ['0x00400010', 'add $t1,$t1,$s2', 'R: op=0, rs=9, rt=18, rd=9, shamt=0, funct=32', '0x01324820'],
              ['0x00400014', 'lw $t2,4($t1)', 'I: op=35, rs=9, rt=10, imm=4', '0x8D2A0004'],
              ['0x00400018', 'sw $t2,0($t1)', 'I: op=43, rs=9, rt=10, imm=0', '0xAD2A0000'],
              ['0x0040001C', 'addi $s0,$s0,1', 'I: op=8, rs=16, rt=16, imm=1', '0x22100001'],
              ['0x00400020', 'j Loop', 'J: op=2, address=1048577 (0x00100001)', '0x08100001'],
            ],
          },
        },
        {
          title: 'Step 4 (Q3): Continuous 32-Bit Binary Machine Code (No Field Divisions)',
          detail:
            'بنحوّل كل حقل بالعرض المضبوط (`6+5+5+5+5+6` لـ **R-format**، و `6+5+5+16` لـ **I-format**، و `6+26` لـ **J-format**) ونلزقهم جنب بعض من غير مسافات:',
          language: 'binary',
          code: `add  : 00000000000000001000000000100000
slt  : 00000010000100010100000000101010
beq  : 00010001000000000000000000000110
sll  : 00000000000100000100100010000000
add  : 00000001001100100100100000100000
lw   : 10001101001010100000000000000100
sw   : 10101101001010100000000000000000
addi : 00100010000100000000000000000001
j    : 00001000000100000000000000000001`,
        },
      ],
      final:
        '9 تعليمات MIPS؛ `lw $t2, 4($t1)` بتوفر تعليمة زيادة لقراءة `z[i+1]`، والـ `beq` **Offset** يساوي `+6` words، و `j Loop` بتحمل `addr26 = 0x00100001`.',
      verify: 'اتأكد دايمًا إن طول كل سطر في Q3 بالضبط 32 بت، وإن `sll` حط `$s0` في حقل `rt` (مش `rs`) و `rs = 0`!',
      trap: 'أشهر غلطة: كتابة `lw $t2, 1($t1)` بدل `4($t1)`! مع **Byte Addressing** كل عنصر `int` حجمه 4 bytes مش 1 byte.',
    },
    {
      kind: 'concept',
      id: 'reverse-playbook',
      badge: '§2.7 · Exam Skill',
      title: 'Reverse Translation Playbook: MIPS Assembly → C (4 Steps)',
      titleEn: 'Reverse Translation Playbook (MIPS → C)',
      intuition:
        'في الامتحانات، د. شوقي بيحب جدًا يديك كود MIPS ويقولك «ترجمه لـ C» (زي Final 2009 Q5 و Midterm Nov 2026 Q2). لو مشيت بالخطوات الـ 4 دي مستحيل تتلخبط:',
      points: [
        '1. **اعرف دور كل Register**: مين فيهم **Base Address** (داخل جوه قوسين `offset($r)`)؟ مين فيهم قيمة محمّلة من الذاكرة؟ مين عداد؟ سمّيهم أسماء واضحة في الورقة (`p4`, `r5`, `x`).',
        '2. **حدد نوع القفزات (Forward vs Backward)**: لو فيه **Conditional Branch** أو `j` بيرجع لـ label **فوقه** ← ده **Loop** (`while` / `for`). لو القفزة بتعدي سطور **تحتها** ومفيش رجوع ← ده **`if` statement** (حتى لو الدكتور مسمّي الـ label `loop:` خدعة!).',
        '3. **فك `lw` / `sw` والـ Offsets**: لو شوفت `sll` بـ 2 + `add` مع **Base Address** ← ده `A[i]`. لو شوفت `offset($base)` ثابت ومضاعف للـ 4 (زي `8($9)`) ← ده `A[offset/4]` (يعني `A[2]`). لو الـ **Offset** مش مضاعف للـ 4 (زي `10($4)` في Final 2009 Q5) ← اكتبه كـ byte offset `*(int *)((char *)p4 + 10)` واكتب ملاحظة إن العنوان مش **Word-Aligned**!',
        '4. **لمّ الشروط (`slt` + `beq`/`bne`)**: ادمج `beq`/`bne` مع السطور اللي بتنط فوقها في شرط `if` (باعتماد **عكس** شرط القفز!)، ولو لقيت `slt $1, $3, $5` لوحدها من غير branch ← ترجمها لتعبير شرطي مباشر `r1 = (r3 < r5);`.',
      ],
    },
    {
      kind: 'example',
      id: 'hero-2009',
      title: 'Classic Reverse Translation Exam: Final 2009 Q5',
      source: 'Final 2009 Q5 (15 marks)',
      prompt:
        'Translate the following MIPS assembly code into equivalent C code, compute the `beq` branch offset, and encode every instruction into MIPS machine code:',
      language: 'mips',
      code: `      lw    $3, 10($4)
      beq   $3, $5, loop
      sw    $9, 0($7)
      addiu $9, $5, 9
loop: slt   $1, $3, $5`,
      steps: [
        {
          title: 'Step 1: Identify Register Roles & Memory Alignment',
          detail:
            '`$4` و `$7` هما **Base Address** pointers (جوه أقواس `lw` و `sw`). تعليمة `lw $3, 10($4)` بتحمل كلمة من العنوان `$4 + 10` في `$3`. لاحظ: الـ **Offset** `10` ليس مضاعفًا للـ 4 (غير **Word-Aligned** — ملاحظة مهمة تكتبها للدكتور!).',
        },
        {
          title: 'Step 2: Unmask the Misleading Label Name "loop:"',
          detail:
            'تعليمة `beq $3, $5, loop` (**Conditional Branch**) بتقفز **للأمام** (Forward) فوق تعليمتين (`sw` و `addiu`) عشان توصل لـ `loop: slt`. مفيش أي قفزة بترجع لورا! إذن ده **`if` statement** وليس Loop: السطرين `sw` و `addiu` بيتنفذوا فقط لما الشرط **مايتحققش** (`$3 != $5`).',
        },
        {
          title: 'Step 3: Write the Equivalent C Code',
          detail: 'بعد دمج القراءة والشرط و `slt` الأخيرة:',
          language: 'c',
          code: `/* $4 = base pointer p4, $7 = int *p7, $5 = r5, $9 = r9, $1 = r1 */
int r3 = *(int *)((char *)p4 + 10);  // Note: byte offset 10 is NOT word-aligned!
if (r3 != r5) {
    *p7 = r9;
    r9 = r5 + 9;
}
r1 = (r3 < r5);`,
        },
        {
          title: 'Step 4: Compute the beq Offset & Full Machine Code',
          detail:
            'تعليمة `beq` (**PC-Relative Addressing**) بتعد من **`PC + 4`** (يعني من أول `sw`). بين `sw` و `loop:` فيه تعليمتين (`sw` و `addiu`) ← إذن `imm = +2` words (وليس `+3` ولا `8`!). وده الجدول الكامل للـ Machine Code:',
          table: {
            headers: ['Instruction', 'Fields (Decimal)', 'Hex'],
            rows: [
              ['lw $3, 10($4)', 'op=35, rs=4, rt=3, imm=10', '0x8C83000A'],
              ['beq $3, $5, loop', 'op=4, rs=3, rt=5, imm=+2', '0x10650002'],
              ['sw $9, 0($7)', 'op=43, rs=7, rt=9, imm=0', '0xACE90000'],
              ['addiu $9, $5, 9', 'op=9, rs=5, rt=9, imm=9', '0x24A90009'],
              ['slt $1, $3, $5', 'op=0, rs=3, rt=5, rd=1, shamt=0, funct=42', '0x0065082A'],
            ],
          },
        },
      ],
      final:
        'الكود عبارة عن `if (r3 != r5) { *p7 = r9; r9 = r5 + 9; } r1 = (r3 < r5);`، والـ `beq` **Offset** يساوي **`+2`** words (`0x10650002`).',
      trap: 'لا تنخدع باسم الـ label `loop:`! القفز للأمام يعني `if` مش `while`. وكمان اوعى تحسب الـ **Branch Target Address** أو الـ offset من `PC` — دايمًا عُد من `PC + 4`!',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Final 2013 Q5 Pitfall: Register Clobbering Inside a Loop',
      body: 'في **Final 2013 Q5** عرض د. شوقي نسختين من كود بيعد عناصر مصفوفة `z` الأصغر من `m`. في Listing 1 كان المتغير `m` محفوظ في `$7`، وجوه اللوب اتكتبت تعليمة `slt $7, $3, $8` — وده **مسح قيمة `m`** وحط مكانها `0` أو `1` فبوظ كل التكرارات اللي بعدها! والحل في Listing 2 كان نقل `m` لـ register آمن (`$13`) عشان المقارنة متدمرش المتغير الأصلي.',
      items: [
        'الدرس العملي: لما تترجم أي Loop، اكتب على جنب جدول صغير فيه «كل Register في الـ **Register File** شايل إيه» وتأكد إنك متكتبش فوق register لسه محتاجه في الـ iterations الجاية!',
      ],
    },
    {
      kind: 'check',
      question: 'Given `beq $t0, $t1, Target` with exactly 4 instructions placed between the `beq` and the forward label `Target:`, what is the decimal `imm` field encoded in `beq`?',
      answer: '`imm = +4` (لأن **PC-Relative Addressing** بيعد من `PC + 4` — يعني عدد التعليمات اللي هننط فوقها بالضبط = 4 words = 16 bytes).',
      hint: 'عد التعليمات اللي بين `PC + 4` وبين `Target`، أو ببساطة: عدد التعليمات اللي هتتخطاها لو الـ Conditional Branch اتحقق.',
    },
  ],
  keyTakeaways: [
    'MIPS بتترجم `if/else` و `while/for` بـ **Conditional Branch** (`beq`/`bne`) + **Unconditional Jump** (`j`)، ودايمًا بنعكس شرط C في الـ branch لتقليل القفزات.',
    'المقارنات بتتم بـ `slt`/`slti`/`sltu`/`sltiu` + `beq`/`bne`؛ ومفيش `blt` في الهاردوير (هي **Pseudoinstruction** بس) للحفاظ على سرعة الـ **Clock Cycle**.',
    'الـ **Bounds Check** (`0 <= x < y`) بيتعمل بتعليمة `sltu` واحدة فقط لأن الأرقام السالبة في **Two’s Complement** بتظهر كأرقام موجبة ضخمة كـ Unsigned.',
    'الـ **Basic Block** وحدة أساسية للـ **Compiler**، و `switch` الكبيرة بتُترجم لـ **Jump Address Table** مع `jr`.',
    'في التحويل العكسي `MIPS → C`: القفز للأمام = `if` (حتى لو اسمه `loop:`)، والقفز للخلف = Loop، ودايمًا راجع إنك مدمّرتش register شايل متغير مهم.',
  ],
  quiz: [
    {
      id: 'q-c2-05-1',
      topic: 'ch2-decisions-loops',
      difficulty: 'easy',
      type: 'mcq',
      prompt: 'Why does MIPS omit a hardware `blt` (Branch on Less Than) instruction and instead synthesize it using `slt` followed by `beq`/`bne`?',
      options: [
        'MIPS does not support comparing signed negative integers',
        'J-format instructions cannot encode two register operands',
        'Combining a less-than comparison and a branch in one instruction would complicate hardware, slowing the clock cycle or requiring extra cycles per instruction',
        'A hardware `blt` instruction would require 64 bits in memory',
      ],
      answer: 'Combining a less-than comparison and a branch in one instruction would complicate hardware, slowing the clock cycle or requiring extra cycles per instruction',
      explanation:
        'مقارنة المساواة (`==`, `!=`) سريعة جدًا في الهاردوير، لكن `<` أبطأ لأنها تحتاج طرح كامل. عشان نحافظ على مبدأ "Make the common case fast" و "Simplicity favors regularity"، MIPS جعلت `blt` مجرد **Pseudoinstruction** يفكها الـ **Assembler** إلى `slt` + `bne`.',
      source: 'P&H §2.7',
    },
    {
      id: 'q-c2-05-2',
      topic: 'ch2-decisions-loops',
      difficulty: 'medium',
      type: 'truefalse',
      prompt: 'A single `sltu $t0, $s1, $t2` instruction can perform the array bounds check `0 <= $s1 < $t2` because any negative value in `$s1` is interpreted as a large positive unsigned integer.',
      options: ['True', 'False'],
      answer: 'True',
      explanation:
        '**True!** في **Two’s Complement**، أي عدد سالب الـ **MSB** (bit 31) فيه بيكون `1`، فلما `sltu` تقارنه كـ Unsigned بيكون ≥ `2^31` يعني أكبر من أي طول مصفوفة طبيعي `$t2`، فترجع `0` وتصيده كـ Out of Bounds مع الأعداد الأكبر من أو تساوي `$t2` في **Bounds Check** واحد.',
      source: 'P&H §2.7',
    },
    {
      id: 'q-c2-05-3',
      topic: 'ch2-decisions-loops',
      difficulty: 'exam',
      type: 'mcq',
      prompt: 'In Final 2011 Q1 (`for (i = 0; i < n; i++) z[i] = z[i + 1];`), assuming `$t1` already holds the byte address `&z[i]`, which instruction correctly loads `z[i + 1]` into `$t2`?',
      options: [
        'lw $t2, 1($t1)',
        'lw $t2, 4($t1)',
        'lw $t2, 0($t1)',
        'lw $t2, 8($t1)',
      ],
      answer: 'lw $t2, 4($t1)',
      explanation:
        'المصفوفة `z` من نوع `int` (كل عنصر Word = 4 bytes مع **Byte Addressing**). بما إن `$t1` بيشاور على `z[i]`، يبقى العنصر التالي `z[i+1]` موجود على بُعد **Offset = 4 bytes** منه، يعني `lw $t2, 4($t1)`.',
      pitfall: 'كتابة `1($t1)` خطأ شائع جدًا لأن الذاكرة شغالة بـ **Byte Addressing** وليست Word-addressed.',
      source: 'Final 2011 Q1',
    },
    {
      id: 'q-c2-05-4',
      topic: 'ch2-decisions-loops',
      difficulty: 'exam',
      type: 'numeric',
      prompt: 'Given the Final 2009 Q5 MIPS code:\n`lw $3, 10($4)`\n`beq $3, $5, loop`\n`sw $9, 0($7)`\n`addiu $9, $5, 9`\n`loop: slt $1, $3, $5`\nWhat is the signed decimal word offset (`imm`) encoded in the `beq` instruction?',
      answer: 2,
      tolerance: 0,
      unit: 'words',
      expectFormat: 'decimal',
      diagnoseWrong: [
        { value: 3, message: 'إنت عدّيت من عنوان `beq` نفسه (`PC`)! تذكر: في **PC-Relative Addressing** الـ **Offset** بيتحسب دايمًا من `PC + 4` (التعليمة اللي بعد `beq`).' },
        { value: 8, message: 'ده الفرق بالـ **bytes** (`8 bytes`)! تعليمة `beq` بتخزن الفرق بالـ **words** فاقسم على 4 ← `2`.' },
        { value: 12, message: 'إنت حسبت المسافة بالـ bytes من `PC` نفسه! الصح: `(Target - (PC + 4)) / 4 = 8 / 4 = 2`.' },
      ],
      explanation:
        'الـ **Conditional Branch** (`beq`) بيبدأ العد من `PC + 4` (وهي تعليمة `sw`). عشان نوصل لـ `loop:` بنتخطى تعليمتين (`sw` و `addiu`)، إذن `imm = +2` words.',
      source: 'Final 2009 Q5',
    },
    {
      id: 'q-c2-05-5',
      topic: 'ch2-decisions-loops',
      difficulty: 'exam',
      type: 'truefalse',
      prompt: 'In the Final 2009 Q5 code above, because the branch target label is named `loop:`, the sequence implements a `while` loop that repeatedly executes `sw` and `addiu`.',
      options: ['True', 'False'],
      answer: 'False',
      explanation:
        '**False!** دي خدعة تسمية مشهورة! تعليمة `beq $3, $5, loop` (**Conditional Branch**) بتقفز **للأمام** (Forward) فوق `sw` و `addiu`، ومفيش أي قفزة بترجع لورا. بالتالي الكود بيمثل جملة **`if` statement** (`if (r3 != r5) { ... }`) وليس Loop.',
      source: 'Final 2009 Q5',
    },
    {
      id: 'q-c2-05-6',
      topic: 'ch2-decisions-loops',
      difficulty: 'hard',
      type: 'mcq',
      prompt: 'In Final 2013 Q5 (counting array elements less than `m`), what logic bug caused Listing 1 to fail when `m` was stored in register `$7`?',
      options: [
        'The `slt` instruction cannot be executed inside a loop',
        'Register `$7` is read-only like `$zero`',
        'Using `j` inside a loop causes arithmetic overflow',
        'The instruction `slt $7, $3, $8` overwrote `$7` with 0 or 1, clobbering `m` for all subsequent iterations',
      ],
      answer: 'The instruction `slt $7, $3, $8` overwrote `$7` with 0 or 1, clobbering `m` for all subsequent iterations',
      explanation:
        'ده اسمه Register Clobbering! لأن `$7` كان شايل قيمة `m`، ولما استخدموه كـ destination لـ `slt` اتمسحت `m` واستُبدلت بـ `0` أو `1`. في النسخة الثانية نقلوا `m` لـ register مختلف (`$13`) فالكود اشتغل صح.',
      source: 'Final 2013 Q5',
    },
    {
      id: 'q-c2-05-7',
      topic: 'ch2-decisions-loops',
      difficulty: 'medium',
      type: 'mips',
      prompt:
        'Write MIPS assembly code that implements the C loop `for (i = 0; i < n; i++) A[i] = A[i] + 1;`, assuming `$s0` holds the base address `&A[0]` and `$s1` holds `n`. You may use `$t0–$t3` as temporary registers.',
      answer: `        add  $t0, $zero, $zero
Loop:   slt  $t1, $t0, $s1
        beq  $t1, $zero, Exit
        sll  $t2, $t0, 2
        add  $t2, $t2, $s0
        lw   $t3, 0($t2)
        addi $t3, $t3, 1
        sw   $t3, 0($t2)
        addi $t0, $t0, 1
        j    Loop
Exit:`,
      modelAnswer: `        add  $t0, $zero, $zero   # i = 0
Loop:   slt  $t1, $t0, $s1       # $t1 = (i < n)
        beq  $t1, $zero, Exit    # if i >= n, exit
        sll  $t2, $t0, 2         # 4 * i (byte offset)
        add  $t2, $t2, $s0       # &A[i]
        lw   $t3, 0($t2)         # load A[i]
        addi $t3, $t3, 1         # A[i] + 1
        sw   $t3, 0($t2)         # store back to A[i]
        addi $t0, $t0, 1         # i++
        j    Loop
Exit:`,
      mipsSpec: {
        starterCode: `# $s0 = &A[0], $s1 = n
        add  $t0, $zero, $zero   # i = 0
Loop:   slt  $t1, $t0, $s1
        beq  $t1, $zero, Exit
        # Complete: compute &A[i], increment A[i], increment i, and jump to Loop
Exit:`,
        requiredOpcodes: ['lw', 'sw'],
        testCases: [
          {
            name: '3-element array [10, 20, 30] -> [11, 21, 31]',
            initialRegisters: { $s0: 0x10010000, $s1: 3 },
            initialMemory: { 0x10010000: 10, 0x10010004: 20, 0x10010008: 30 },
            expectedMemory: { 0x10010000: 11, 0x10010004: 21, 0x10010008: 31 },
          },
          {
            name: 'Edge case n = 0 (memory unchanged)',
            initialRegisters: { $s0: 0x10010000, $s1: 0 },
            initialMemory: { 0x10010000: 99 },
            expectedMemory: { 0x10010000: 99 },
          },
        ],
      },
      explanation:
        'في كل دورة: نختبر `i < n` بـ `slt` + `beq`، نحسب `4*i` بـ **`Shift Left Logical (sll)`** ونجمع الـ **Base Address** `&A[0]`، نحمل بـ `lw` ونزود `1` بـ `addi` ونخزن بـ `sw`، ثم نزود `i` ونرجع بـ **Unconditional Jump** (`j Loop`). التحقق في أول اللوب بيضمن إن حالة `n = 0` تخرج فورًا من غير تعديل.',
      source: '§2.7 Loop Translation Practice',
    },
  ],
}
