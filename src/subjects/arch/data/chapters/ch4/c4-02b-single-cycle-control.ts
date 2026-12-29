import type { Lesson } from '../../../types'

export const lessonC402b: Lesson = {
  id: 'c4-02b-single-cycle-control',
  chapter: 4,
  order: 3,
  title: 'Single-Cycle Control Unit, Jump & Multicycle Overview (§4.4)',
  titleEn: 'Single-Cycle Control Unit, Jump & Multicycle Overview (§4.4)',
  summary:
    'في الدرس ده بنكمّل معالج Single-Cycle بإضافة الخطوط الزرقاء (Control Signals) من §4.4: التصميم ذو المستويين لـ Main Control و ALU Control، جدول الـ 9 إشارات (Fig. 4.18) وحل سؤال Midterm 2 Q2 (`290₁₀ → R-type`)، إضافة تعليمة Jump (`Fig. 4.24` / Final 2009 Q3)، وليه بننتقل من Single-Cycle إلى Multicycle ثم Pipelining (من محاضرة د. أحمد موسى).',
  minutes: 26,
  difficulty: 'exam',
  topic: 'ch4-control',
  sections: [
    { section: '§4.4', pages: 'pp. 259–271', note: 'ALU Control, Main Control Unit (Fig. 4.18), Jump Datapath (Fig. 4.24) & Why Single-Cycle Is Not Used Today' },
    { section: 'Dr. Moussa Lecture', pages: 'Midterm 2 Q2 & Multicycle Slides', note: '9-bit Control Word decoding (290₁₀), 5-Step Multicycle RTL & Final 2011 Q5' },
  ],
  examBadges: ['Midterm 2 Q2 (290₁₀)', 'Final 2009 Q2 & Q3', 'Final 2011 Q5', 'P&H Fig. 4.18 & 4.24'],
  anchors: [
    { id: 'c402b-map', label: 'Lesson Map' },
    { id: 'c402b-alu-ctrl', label: 'Two-Level ALU Control' },
    { id: 'c402b-main-ctrl', label: '9-Signal Main Control (Fig. 4.18)' },
    { id: 'c402b-decoder-lab', label: 'Interactive Control Word Decoder' },
    { id: 'c402b-jump', label: 'Adding Jump (Fig. 4.24)' },
    { id: 'c402b-multicycle', label: 'Why Not Single-Cycle? & Multicycle' },
    { id: 'c402b-examples', label: 'Worked Exam Problems' },
  ],
  blocks: [
    {
      kind: 'mindmap',
      id: 'c402b-map',
      title: 'Lesson Map: Single-Cycle Control, Jump & Multicycle (§4.4)',
      subtitle: 'From black data wires to complete blue control, Jump extension, and why CPI = 1 fails',
      root: {
        id: 'c402b-root',
        label: 'Control & Multicycle (§4.4)',
        sublabel: 'Blue Control Lines + Jump',
        tone: 'blue',
        children: [
          { id: 'c402b-m1', label: '1. ALU Control (2-Level)', sublabel: 'ALUOp[1:0] + funct → 4-bit', tone: 'amber' },
          { id: 'c402b-m2', label: '2. Main Control (Fig. 4.18)', sublabel: '9 Signals · Mid2 Q2: 290', tone: 'blue' },
          { id: 'c402b-m3', label: '3. Jump Datapath (Fig. 4.24)', sublabel: '2nd PC Mux · Jump = 1', tone: 'violet' },
          { id: 'c402b-m4', label: '4. Multicycle Overview', sublabel: '5 Steps · Shared Memory', tone: 'emerald' },
        ],
      },
    },

    /* ==================== PART 1: TWO-LEVEL ALU CONTROL ==================== */
    {
      kind: 'concept',
      id: 'c402b-alu-ctrl',
      badge: '§4.4 · pp. 259–261',
      title: 'Two-Level Control Design: Main Control + Dedicated ALU Control',
      titleEn: 'Two-Level Control Design: Main Control + Dedicated ALU Control',
      intuition:
        'ليه مصممين MIPS ما خلّوش وحدة تحكم واحدة ضخمة تطلع كل إشارات المعالج وإشارات الـ ALU سوا؟ لأن فصل التحكم لمستويين (**Main Control** + **ALU Control**) بيصغّر حجم الدايرة ويزود سرعتها — مبدأ **Multiple Levels of Decoding**.',
      points: [
        '**الـ ALU في MIPS محتاج 4 بت تحكم** لتنفيذ 6 عمليات أساسية: `0000` (AND)، `0001` (OR)، `0010` (add)، `0110` (subtract)، `0111` (set on less than)، `1100` (NOR).',
        '**المستوى الأول (Main Control)** يقرأ الـ `Opcode[31:26]` فقط، ويطلع إشارة مختصرة 2-bit اسمها **`ALUOp[1:0]`**: `00` يعني اجمع (`lw`/`sw`)، `01` يعني اطرح (`beq`)، `10` يعني بصّ على `funct[5:0]` (R-type).',
        '**المستوى الثاني (ALU Control)** ياخد `ALUOp[1:0]` مع `funct[5:0]` ويطلع كود الـ 4-bit النهائي للـ ALU — وبكده الـ Main Control مش محتاجة تعرف أي حاجة عن حقل `funct`!',
      ],
      keyTerms: [
        { term: 'ALUOp[1:0]', meaning: 'إشارة 2-bit من Main Control لـ ALU Control: `00` للجمع (`lw`/`sw`)، `01` للطرح (`beq`)، `10` لتعليمات R-type.', example: 'lw/sw → 00 · beq → 01 · R-type → 10' },
        { term: 'Multiple Levels of Decoding', meaning: 'توزيع منطق التحكم على وحدة رئيسية ووحدة فرعية للـ ALU لتقليل حجم الدائرة وتأخيرها.', example: 'Opcode → Main Control → ALUOp → ALU Control' },
      ],
    },
    {
      kind: 'table',
      title: 'ALU Control Truth Table (P&H §4.4 Fig. 4.12 & 4.13, pp. 260–261)',
      headers: ['Instruction', 'Opcode', 'ALUOp[1:0]', 'funct[5:0]', 'Desired ALU Action', 'ALU Control (4-bit)'],
      ltrColumns: [0, 1, 2, 3, 5],
      rows: [
        ['`lw`', '100011 (35)', '00', 'XXXXXX', 'Add (base + offset)', '0010'],
        ['`sw`', '101011 (43)', '00', 'XXXXXX', 'Add (base + offset)', '0010'],
        ['`beq`', '000100 (4)', '01', 'XXXXXX', 'Subtract (compare Zero)', '0110'],
        ['R-type `add`', '000000 (0)', '10', '100000 (32)', 'Add', '0010'],
        ['R-type `sub`', '000000 (0)', '10', '100010 (34)', 'Subtract', '0110'],
        ['R-type `AND`', '000000 (0)', '10', '100100 (36)', 'Bitwise AND', '0000'],
        ['R-type `OR`', '000000 (0)', '10', '100101 (37)', 'Bitwise OR', '0001'],
        ['R-type `slt`', '000000 (0)', '10', '101010 (42)', 'Set on Less Than', '0111'],
      ],
      note: 'ملاحظة §4.4 صـ 261: لأن آخر 4 بت فقط من `funct` (`F3..F0`) بتفرق بين الخمس عمليات (`0000, 0010, 0100, 0101, 1010`)، فأعلى بتين `F5, F4` بيبقوا `Don\'t Care (X)` في جدول التبسيط!',
    },

    /* ==================== PART 2: MAIN CONTROL UNIT (FIG. 4.18) ==================== */
    {
      kind: 'concept',
      id: 'c402b-main-ctrl',
      badge: '§4.4 · Fig. 4.16–4.18 (p. 266)',
      title: 'The 9 Main Control Signals & Midterm 2 Q2 Control-Word Trick',
      titleEn: 'The 9 Main Control Signals & Control-Word Decoding',
      intuition:
        'الـ **Main Control Unit** هي دائرة Combinational بسيطة بتقرأ الـ 6 بت بتوع `Opcode[31:26]` وتضبط **9 خطوط تحكم زرقاء** تتحكم في كل Mux وكل عملية قراءة/كتابة في المعالج. ترتيب الـ 9 إشارات في **Fig. 4.18 (p. 266)** مهم جدًا لأن د. أحمد موسى جاب عليه سؤال **Midterm 2 Q2** مباشرةً!',
      points: [
        '**`RegDst`** (0 = `rt [20:16]` لـ `lw`، 1 = `rd [15:11]` لـ R-type، `X` لـ `sw`/`beq`).',
        '**`ALUSrc`** (0 = `Read Data 2` لـ R-type و `beq`، 1 = `SignExt(imm16)` لـ `lw` و `sw`).',
        '**`MemtoReg`** (0 = ناتج ALU لـ R-type، 1 = قراءة Data Memory لـ `lw`، `X` لـ `sw`/`beq`).',
        '**`RegWrite`** (`1` فقط في R-type و `lw`)، **`MemRead`** (`1` فقط في `lw`)، **`MemWrite`** (`1` فقط في `sw`)، **`Branch`** (`1` فقط في `beq` وتدخل مع `Zero` على بوابة AND لتوليد **`PCSrc`**).',
        '**ليه `Don\'t Care (X)`؟** لأن لما `RegWrite = 0` (في `sw` و `beq`) مفيش أي كتابة في الـ Register File، فمش فارق معانا قيمة `RegDst` ولا `MemtoReg` — وده بيبسّط بوابات الـ Control Unit.',
      ],
    },
    {
      kind: 'diagram',
      variant: 'datapath-control',
      title: 'Two-Level Control Architecture, 9 Blue Control Lines & Jump MUX (Fig. 4.17 & 4.24)',
      caption: 'لاحظ كيف يولّد Main Control الإشارات الزرقاء + `ALUOp[1:0]` من `Opcode[31:26]` فقط، وكيف تُضاف تعليمة `j` عبر `Jump MUX` ثانٍ في أعلى اليمين.',
    },
    {
      kind: 'table',
      title: 'Official Main Control Truth Table + 9-Bit Decimal Words (P&H Fig. 4.18, p. 266)',
      headers: ['Instr', 'RegDst (256)', 'ALUSrc (128)', 'MemtoReg (64)', 'RegWrite (32)', 'MemRead (16)', 'MemWrite (8)', 'Branch (4)', 'ALUOp1 (2)', 'ALUOp0 (1)', 'Decimal Value'],
      ltrColumns: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      rows: [
        ['`R-format`', '1', '0', '0', '1', '0', '0', '0', '1', '0', '**290** (`100100010`)'],
        ['`lw`', '0', '1', '1', '1', '1', '0', '0', '0', '0', '**240** (`011110000`)'],
        ['`sw`', 'X', '1', 'X', '0', '0', '1', '0', '0', '0', '136 / 200 / 392 / 456'],
        ['`beq`', 'X', '0', 'X', '0', '0', '0', '1', '0', '1', '5 / 69 / 261 / 325'],
      ],
      note: 'احفظ الترتيب من الشمال لليمين (نفس أعمدة Fig. 4.18 صـ 266): `RegDst, ALUSrc, MemtoReg, RegWrite, MemRead, MemWrite, Branch, ALUOp1, ALUOp0`. الرقم `290` في **Midterm 2 Q2** جه من تحويل `100100010₂ = 256 + 32 + 2 = 290`!',
    },
    {
      kind: 'interactive',
      id: 'c402b-decoder-lab',
      variant: 'control-word-lab',
      title: 'Interactive 9-Bit Control Word Decoder (Practice Midterm 2 Q2!)',
      subtitle: 'Enter 290, 240, 136, or 5 — or click any bit to see which instruction class matches Fig. 4.18',
    },

    /* ==================== PART 3: JUMP INSTRUCTION (FIG. 4.24) ==================== */
    {
      kind: 'concept',
      id: 'c402b-jump',
      badge: '§4.4 · pp. 269–270 (Fig. 4.24)',
      title: 'Finalizing Control: Extending the Datapath for Jump (j)',
      titleEn: 'Finalizing Control: Extending the Datapath for Jump (j)',
      intuition:
        'تعليمة `j` (J-format, `Opcode = 2`) مش بتستخدم ALU ولا Memory ولا Register File — كل اللي محتاجاه هو تكوين عنوان القفز 32-bit وتمريره للـ `PC` عبر **Mux ثانٍ** وإشارة تحكم جديدة اسمها **`Jump`**.',
      points: [
        '**تكوين عنوان القفز (Pseudodirect):** ناخد `Instr[25:0]` نعملها **`Shift Left 2`** فتبقى 28 بت (`[27:0]`), ونلزق على شمالها أعلى 4 بت من `PC + 4` (`(PC + 4)[31:28]`).',
        '**إضافة الـ Jump MUX (Fig. 4.24):** نحط 2:1 Mux جديد **بعد** Branch Mux مباشرة، يختار بين مخرج الـ Branch Mux (`Jump = 0`) وعنوان القفز (`Jump = 1`) — وده بالظبط موضع سؤال **Final 2009 Q3** (هل يمكن دمج الاتنين 2:1 Mux في `3:1 Mux` واحد؟ **نعم**، ويوفر تأخير Mux كامل!).',
        '**قيم التحكم عند `j`:** `Jump = 1`, `RegWrite = 0`, `MemWrite = 0` (أهم 3 إشارات عشان متغيّرش أي سجل أو ذاكرة!) وباقي Muxes زي `RegDst`, `ALUSrc`, `MemtoReg`, `Branch`, `ALUOp` كلها `Don\'t Care (X)`!',
      ],
    },

    /* ==================== PART 4: WHY NOT SINGLE-CYCLE & MULTICYCLE ==================== */
    {
      kind: 'concept',
      id: 'c402b-multicycle',
      badge: '§4.4 p. 270 & Dr. Moussa Slides',
      title: 'Why Single-Cycle Fails (CPI = 1) & Multicycle Implementation Overview',
      titleEn: 'Why Single-Cycle Is Not Used Today & Multicycle Implementation',
      intuition:
        'بعد ما بنينا معالج Single-Cycle الكامل بـ `CPI = 1`، د. أحمد موسى سأل في المحاضرة: *"Why is this not good enough?"* لأن `lw` (`800 ps`) بتجبر كل تعليمات الجهاز (`R-type = 600 ps`, `beq = 500 ps`) تستنى زمنها الطويل، وكمان ممنوع نعيد استخدام أي وحدة مرتين في نفس الدورة!',
      points: [
        '**فكرة Multicycle Implementation (`CPI > 1`, 3–5 cycles/instr):** نقسم تنفيذ التعليمة على خطوات قصيرة (دورة `200 ps` بدل `800 ps`) مع إضافة **Short-Lived Latches** (`IR`, `MDR`, `A`, `B`, `ALUOut`) تحفظ القيم بين الدورات.',
        '**مزايا Multicycle على Single-Cycle (Final 2009 Q2 & Final 2011 Q5):** (1) **Clock Cycle أقصر بكتير**؛ (2) **هاردوير أقل** (ذاكرة واحدة موحدة للتعليمات والبيانات + ALU واحد بدون الـ `+4 Adder` والـ `Branch Adder` الإضافيين!)؛ (3) **عدد دورات متغير لكل تعليمة**: `j`/`beq` = **3 cycles**، `R-type`/`sw` = **4 cycles**، `lw` = **5 cycles**!',
        '**الانتقال المنطقي لـ Pipelining (§4.5):** الـ Multicycle وفّر هاردوير وقصّر الساعة، لكنه لسه بينفذ تعليمة واحدة فقط في الوقت الواحد (`CPI ≈ 4`). عشان نحافظ على ساعة قصيرة **ونرجع الـ Throughput لـ ~1 تعليمة/دورة** بننتقل للـ **Pipelining**!',
      ],
    },
    {
      kind: 'table',
      title: 'Multicycle 5-Step Execution Table (From Dr. Ahmed Moussa Lecture & P&H Appendix D)',
      headers: ['Step / Cycle', 'R-Type (4 cyc)', 'lw (5 cyc)', 'sw (4 cyc)', 'beq (3 cyc)', 'j (3 cyc)'],
      ltrColumns: [0, 1, 2, 3, 4, 5],
      rows: [
        ['1. IF', 'IR=Mem[PC]; PC=PC+4', 'IR=Mem[PC]; PC=PC+4', 'IR=Mem[PC]; PC=PC+4', 'IR=Mem[PC]; PC=PC+4', 'IR=Mem[PC]; PC=PC+4'],
        ['2. ID', 'A=Reg[rs]; B=Reg[rt]; ALUOut=PC+sext<<2', 'A=Reg[rs]; B=Reg[rt]; ALUOut=PC+sext<<2', 'A=Reg[rs]; B=Reg[rt]; ALUOut=PC+sext<<2', 'A=Reg[rs]; B=Reg[rt]; ALUOut=PC+sext<<2', 'A=Reg[rs]; B=Reg[rt]; ALUOut=PC+sext<<2'],
        ['3. EX', 'ALUOut = A op B', 'ALUOut = A + sext', 'ALUOut = A + sext', 'if (A==B) PC=ALUOut', 'PC = PC[31:28]||addr<<2'],
        ['4. MEM/WB', 'Reg[rd] = ALUOut', 'MDR = Mem[ALUOut]', 'Mem[ALUOut] = B', '— (Done in 3!)', '— (Done in 3!)'],
        ['5. WB', '— (Done in 4!)', 'Reg[rt] = MDR', '— (Done in 4!)', '—', '—'],
      ],
      note: 'مفتاح **Final 2011 Q5**: لو عندك Loop فيها `8n + 3` تعليمة، في Single-Cycle بتاخد `8n + 3` دورة طويلة، أما في **Multicycle** بنضرب كل تعليمة في عدد دوراتها (`3`, `4`, أو `5`) فمجموع اللفة (3 R-type + 2 I-arith + 1 lw + 1 sw + 1 beq + 1 j...) بيحسب بالضبط `33n + 12` دورة قصيرة!',
    },

    /* ==================== WORKED EXAMPLES ==================== */
    {
      kind: 'example',
      id: 'c402b-examples',
      title: 'Worked Example 1: Decoding Control Word 290₁₀ (Real Midterm 2 Q2!)',
      source: 'Midterm 2 Q2 (Dr. Ahmed Moussa, Dec 2026) · P&H Fig. 4.18 (p. 266)',
      prompt:
        'In the single-cycle MIPS control unit (P&H Fig. 4.18, p. 266), the 9-bit main control word (ordered `RegDst, ALUSrc, MemtoReg, RegWrite, MemRead, MemWrite, Branch, ALUOp1, ALUOp0`) has decimal value **`290`**. Identify the exact instruction type and explain each active control line.',
      steps: [
        {
          title: 'Step 1: Convert 290₁₀ into a 9-Bit Binary Word',
          detail: 'نفك `290` لمجموع قوى الـ 2 (أقصى بت هو `2^8 = 256`):',
          latex: '290_{10} = 256 + 32 + 2 = 2^8 + 2^5 + 2^1 = \\mathbf{100100010}_2',
        },
        {
          title: 'Step 2: Align All 9 Bits with Fig. 4.18 Column Headers',
          detail: 'نرصّ الـ 9 بت بالترتيب تحت أسماء الإشارات:',
          table: {
            headers: ['RegDst', 'ALUSrc', 'MemtoReg', 'RegWrite', 'MemRead', 'MemWrite', 'Branch', 'ALUOp1', 'ALUOp0'],
            rows: [['1', '0', '0', '1', '0', '0', '0', '1', '0']],
          },
        },
        {
          title: 'Step 3: Read the Active Signals to Identify the Instruction',
          detail:
            '• `RegDst = 1` → الوجهة هي `rd [15:11]`.\n• `ALUSrc = 0` → المدخل الثاني للـ ALU هو Register `Read Data 2`.\n• `MemtoReg = 0` و `RegWrite = 1` → بنكتب ناتج الـ ALU في الـ Register File (ولا نقرأ ولا نكتب في الذاكرة: `MemRead = MemWrite = 0`).\n• `ALUOp = 10` → وحدة ALU Control تفك حقل `funct[5:0]` لتحديد العملية الحسابية.\nإذن التعليمة هي **R-format (R-type)**!',
        },
      ],
      final: '`290₁₀ = 100100010₂` → **R-type instruction** (`RegDst=1, RegWrite=1, ALUOp=10`).',
      verify: 'لو جالك `240₁₀ = 011110000₂` (`128+64+32+16`) ← تطلع **`lw`** فورًا!',
      trap: 'انتبه لترتيب الأعمدة في `Fig. 4.18` (صـ 266)؛ أي لخبطة بين `MemtoReg` و `RegWrite` بتغير الرقم العشري تمامًا.',
    },
    {
      kind: 'example',
      title: 'Worked Example 2: Tracing Stuck-at-0 Faults on Control Lines (P&H Ex 4.2 / 4.3)',
      source: 'P&H §4.4 Exercises (Ex 4.2.1 & 4.2.2 Pattern)',
      prompt:
        'Suppose a hardware fault forces **`RegWrite = 0`** (stuck-at-0) permanently in the single-cycle MIPS datapath. Which of the four core instruction classes (`R-type`, `lw`, `sw`, `beq`) still work correctly, and which fail?',
      steps: [
        {
          title: 'Check Which Instructions Require RegWrite = 1',
          detail:
            'من جدول Fig. 4.18: إشارة `RegWrite` بتكون `1` في **`R-type`** و **`lw`** فقط (لأنهم بيكتبوا ناتج في الـ Register File)، وبتكون `0` طبيعيًا في **`sw`** و **`beq`** (وكمان `j`).',
        },
        {
          title: 'State the Verdict Clearly',
          detail:
            '• **تعمل بشكل صحيح:** `sw`, `beq`, `j` (لأنها أصلًا لا تكتب في السجلات وتحتاج `RegWrite = 0`).\n• **تفشل تمامًا:** `R-type` و `lw` (لأن نواتجها مش هتتكتب أبدًا في الـ Register File).',
        },
      ],
      final: '`sw` and `beq` still work; `R-type` and `lw` fail completely.',
      shortcut: 'لأي سؤال Stuck-at-0 على خط تحكم: شوف في جدول Fig. 4.18 مين محتاج الخط ده = `1` → دول بس اللي هيبوظوا! (ولـ Stuck-at-1 شوف مين محتاج الخط = `0`، ومتنساش إن `X` مش بيتأثر!).',
    },
    {
      kind: 'check',
      question: 'If a hardware fault forces `ALUSrc = 0` (stuck-at-0), which of `R-type`, `lw`, `sw`, `beq` will FAIL?',
      answer: 'اللي محتاجين `ALUSrc = 1` (علشان يدخلوا الـ Sign-Extended Immediate للـ ALU) هما **`lw` و `sw`** فقط! أما `R-type` و `beq` فمحتاجين `ALUSrc = 0` فيفضلوا شغالين عادي.',
      hint: 'راجع عمود `ALUSrc` في جدول Fig. 4.18.',
    },
  ],
  keyTakeaways: [
    'التحكم في MIPS مبني على مستويين (**Main Control** + **ALU Control**) عشان نصغّر الدايرة ونسرّعها: `ALUOp = 00` (add لـ `lw`/`sw`)، `01` (sub لـ `beq`)، `10` (حسب `funct` لـ R-type).',
    'جدول **Fig. 4.18 (p. 266)** بالترتيب (`RegDst, ALUSrc, MemtoReg, RegWrite, MemRead, MemWrite, Branch, ALUOp1, ALUOp0`): **`R-type = 290`** (`100100010`) و **`lw = 240`** (`011110000`)؛ وفي `sw` و `beq` كل من `RegDst` و `MemtoReg` قيمتهم `Don\'t Care (X)`.',
    'إضافة تعليمة `j` (Fig. 4.24) تحتاج فقط `Shift Left 2` لـ `Instr[25:0]` + دمجه مع `(PC+4)[31:28]` + Mux ثانٍ بتحكم `Jump` (ويمكن دمج الـ 2 PC Muxes في `3:1 Mux` واحد — Final 2009 Q3).',
    'عيب Single-Cycle (`CPI = 1`) إن زمن الساعة محكوم بأبطأ تعليمة (`lw = 800 ps`)؛ معالج **Multicycle** يقسم التنفيذ لـ 3–5 دورات قصيرة ويشارك ذاكرة واحدة و ALU واحد، والـ **Pipelining** يرفع الـ Throughput لتعليمة كل دورة قصيرة.',
  ],
  quiz: [
    {
      id: 'c4-02b-q1',
      topic: 'ch4-control',
      difficulty: 'exam',
      type: 'mcq',
      prompt: 'Midterm 2 Q2 (Dr. Ahmed Moussa): In P&H Fig. 4.18 (p. 266), the 9-bit control word (`RegDst, ALUSrc, MemtoReg, RegWrite, MemRead, MemWrite, Branch, ALUOp1, ALUOp0`) equals `290` in decimal. Which instruction class is executing?',
      options: ['lw (Load Word)', 'sw (Store Word)', 'R-format (e.g., add, sub, AND, OR, slt)', 'beq (Branch if Equal)'],
      answer: 'R-format (e.g., add, sub, AND, OR, slt)',
      explanation: '`290₁₀ = 256 + 32 + 2 = 100100010₂` → `RegDst=1`, `ALUSrc=0`, `MemtoReg=0`, `RegWrite=1`, `MemRead=0`, `MemWrite=0`, `Branch=0`, `ALUOp=10` ← ده بالضبط صف **R-format** في Fig. 4.18!',
      source: 'Midterm 2 Q2 (Dec 2026) / P&H Fig. 4.18',
    },
    {
      id: 'c4-02b-q2',
      topic: 'ch4-control',
      difficulty: 'exam',
      type: 'numeric',
      prompt: 'Using the exact 9-bit column order of P&H Fig. 4.18 (`RegDst` as MSB = 256 down to `ALUOp0` as LSB = 1), what is the decimal value of the control word for a **`lw`** instruction?',
      answer: 240,
      tolerance: 0,
      expectFormat: 'decimal',
      diagnoseWrong: [
        { value: 290, message: '`290` (`100100010`) ده كود **R-format**! أما `lw` فكودها `011110000 = 128 + 64 + 32 + 16 = 240`.' },
        { value: 496, message: 'حطيت `RegDst = 1` بالغلط! تعليمة `lw` بتكتب في `rt` (`RegDst = 0`) مش `rd`.' },
      ],
      explanation: 'لـ `lw`: `RegDst=0, ALUSrc=1 (128), MemtoReg=1 (64), RegWrite=1 (32), MemRead=1 (16), MemWrite=0, Branch=0, ALUOp=00` → المجموع `128 + 64 + 32 + 16 = 240`.',
      source: 'P&H §4.4 Fig. 4.18',
    },
    {
      id: 'c4-02b-q3',
      topic: 'ch4-control',
      difficulty: 'medium',
      type: 'mcq',
      prompt: 'What 2-bit `ALUOp` signal does the Main Control Unit output for `beq`, and what 4-bit ALU control code does the ALU Control Unit generate from it?',
      options: [
        'ALUOp = 00 → ALU Control = 0010 (add)',
        'ALUOp = 01 → ALU Control = 0110 (subtract)',
        'ALUOp = 10 → ALU Control = 0111 (slt)',
        'ALUOp = 11 → ALU Control = 0000 (AND)',
      ],
      answer: 'ALUOp = 01 → ALU Control = 0110 (subtract)',
      explanation: 'في `beq` الـ Main Control يطلع `ALUOp = 01`، ووحدة ALU Control تولد `0110` (Subtract) مباشرة بغض النظر عن `funct` عشان تفحص إشارة `Zero` للمساواة.',
      source: 'P&H §4.4 Fig. 4.12–4.13',
    },
    {
      id: 'c4-02b-q4',
      topic: 'ch4-control',
      difficulty: 'medium',
      type: 'mcq',
      prompt: 'If a stuck-at-0 fault forces `MemtoReg = 0` permanently in the single-cycle MIPS datapath, which instruction class fails to execute properly?',
      options: ['Only lw', 'Only sw', 'R-type and lw', 'Only beq'],
      answer: 'Only lw',
      explanation: 'في جدول Fig. 4.18، تعليمة **`lw` وحدها** تحتاج `MemtoReg = 1` لتمرير قراءة Data Memory للـ Register File؛ أما R-type فتحتاج `0`، و `sw`/`beq` قيمتهم `X` (لا تكتب في السجلات).',
      source: 'P&H Ex 4.2 Pattern',
    },
    {
      id: 'c4-02b-q5',
      topic: 'ch4-control',
      difficulty: 'easy',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'True',
      prompt: 'In the single-cycle MIPS Main Control truth table (Fig. 4.18), `RegDst` and `MemtoReg` are both Don\'t Care (`X`) for `sw` and `beq` because `RegWrite = 0` prevents any register write.',
      explanation: 'صحيح! لما `RegWrite = 0` مفيش أي كتابة هتحصل في الـ Register File، فمش مهم أي سجل أو أي قيمة واقفة على مدخل الكتابة.',
      source: 'P&H §4.4 p. 266',
    },
    {
      id: 'c4-02b-q6',
      topic: 'ch4-control',
      difficulty: 'medium',
      type: 'mcq',
      prompt: 'Which set of advantages correctly describes a Multicycle MIPS implementation compared to a Single-Cycle implementation (Dr. Moussa lecture & Final 2009 Q2 / 2011 Q5)?',
      options: [
        'Guaranteed CPI = 1 with two separate memories and three adders',
        'Executes 5 instructions simultaneously in every clock cycle',
        'Eliminates the need for any control unit or internal latches',
        'Shorter clock cycle, shared single memory & ALU (less hardware), and variable cycle counts (3–5 cycles per instruction)',
      ],
      answer: 'Shorter clock cycle, shared single memory & ALU (less hardware), and variable cycle counts (3–5 cycles per instruction)',
      explanation: 'الـ Multicycle بيقسم التعليمة على 3–5 خطوات قصيرة، فيسمح بمشاركة ذاكرة واحدة و ALU واحد (تقليل الهاردوير) ويخلي `beq`/`j` يخلصوا في 3 cycles و `R-type`/`sw` في 4 و `lw` في 5.',
      source: 'Dr. Moussa Lecture / Final 2009 Q2 & 2011 Q5',
    },
    {
      id: 'c4-02b-q7',
      topic: 'ch4-control',
      difficulty: 'easy',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'False',
      prompt: 'Adding the `j` (Jump) instruction in Fig. 4.24 requires adding a fourth dedicated 32-bit Adder to compute the jump target address.',
      explanation: 'خطأ! حساب عنوان `j` (**Pseudodirect Addressing**) مجرد لصق أسلاك: أعلى 4 بت من `(PC+4)[31:28]` مع `Instr[25:0] << 2` — بدون أي Adder! كل اللي بيتضاف هو Shift Left 2 و Mux جديد بإشارة `Jump`.',
      source: 'P&H §4.4 Fig. 4.24',
    },
  ],
}
