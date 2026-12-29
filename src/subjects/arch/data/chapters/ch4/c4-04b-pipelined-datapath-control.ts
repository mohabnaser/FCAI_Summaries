import type { Lesson } from '../../../types'

export const lessonC404b: Lesson = {
  id: 'c4-04b-pipelined-datapath-control',
  chapter: 4,
  order: 6,
  title: 'Pipelined Datapath, Staged Control & Smart SW Solutions (§4.6)',
  titleEn: 'Pipelined Datapath, Staged Control & Smart SW Solutions (§4.6)',
  summary:
    'إزاي نحول Single-Cycle Datapath لـ Pipelined Datapath شغال صح (§4.6): سجلات المراحل الأربعة (`IF/ID`, `ID/EX`, `EX/MEM`, `MEM/WB`)، إصلاح غلطة Write Register الشهيرة (Fig. 4.38–4.41)، تمرير إشارات التحكم مقسمة لمجموعات `EX / M / WB` (Fig. 4.46–4.51)، وحلول البرمجة الذكية من محاضرة د. أحمد موسى (تمرين الـ 13 دورة، Instruction Scheduling، و Loop Unrolling).',
  minutes: 25,
  difficulty: 'exam',
  topic: 'ch4-pipelined-control',
  sections: [
    { section: '§4.6', pages: 'pp. 286–302', note: 'Pipeline Registers, Write-Register Bug Fix (Fig. 4.38–4.41) & Pipelined Control (EX/M/WB, Fig. 4.46–4.51)' },
    { section: 'Dr. Moussa Lecture', pages: 'Smart Software Solutions Slides', note: '13-Cycle Pipeline Exercise, Store-Swap Scheduling (9 → 8) & 4× Loop Unrolling' },
  ],
  examBadges: ['P&H Fig. 4.38–4.41 Bug', 'P&H Fig. 4.50 Control', 'Dr. Moussa 13-Cycle Ex', 'Loop Unrolling'],
  anchors: [
    { id: 'c404b-map', label: 'Lesson Map' },
    { id: 'c404b-regs', label: 'The 4 Pipeline Registers' },
    { id: 'c404b-wreg-bug', label: 'The Famous Write-Reg Bug' },
    { id: 'c404b-ctrl', label: 'Staged Control (EX / M / WB)' },
    { id: 'c404b-sw', label: 'Smart SW: Scheduling & Unrolling' },
    { id: 'c404b-examples', label: 'Dr. Moussa Worked Exercises' },
  ],
  blocks: [
    {
      kind: 'mindmap',
      id: 'c404b-map',
      title: 'Lesson Map: Pipelined Datapath, Control & Smart Software (§4.6)',
      subtitle: 'Keeping 5 overlapping instructions isolated with pipeline registers and staged control',
      root: {
        id: 'c404b-root',
        label: 'Pipelined Datapath & Control (§4.6)',
        sublabel: 'Registers · EX/M/WB · SW Opts',
        tone: 'violet',
        children: [
          { id: 'c404b-m1', label: '1. Four Pipeline Registers', sublabel: 'IF/ID · ID/EX · EX/MEM · MEM/WB', tone: 'blue' },
          { id: 'c404b-m2', label: '2. Write-Register Fix', sublabel: 'Carry rd/rt to MEM/WB (Fig. 4.41)', tone: 'rose' },
          { id: 'c404b-m3', label: '3. Staged Control (Fig. 4.50)', sublabel: 'EX (4b) · M (3b) · WB (2b)', tone: 'amber' },
          { id: 'c404b-m4', label: '4. Smart SW Solutions', sublabel: 'Reordering & 4× Loop Unrolling', tone: 'emerald' },
        ],
      },
    },

    /* ==================== PART 1: 4 PIPELINE REGISTERS ==================== */
    {
      kind: 'concept',
      id: 'c404b-regs',
      badge: '§4.6 · pp. 286–291',
      title: 'Why We Need 4 Pipeline Registers Between the 5 Stages',
      titleEn: 'Why We Need 4 Pipeline Registers Between the 5 Stages',
      intuition:
        'في الـ Pipeline في 5 تعليمات شغالة مع بعض في نفس اللحظة؛ لو تعليمة `lw` خلصت مرحلة `IF` ودخلت `ID`، ففي الدورة اللي بعدها `Instruction Memory` هتجيب تعليمة جديدة وتمسح الكلمة القديمة! عشان كده لازم نحط **Pipeline Register** بعد كل مرحلة يحفظ بيانات التعليمة ويمررها معها للدورة الجاية.',
      points: [
        '**سجلات الـ Pipeline الأربعة:** `IF/ID` (64-bit)، `ID/EX` (~128-bit + control)، `EX/MEM` (~97-bit + control)، و `MEM/WB` (~71-bit + control). مفيش سجل بعد `WB` لأن كل تعليمة في الآخر بتحدّث حالة دائمة (`Register File` أو `Data Memory` أو `PC`).',
        '**تدفق البيانات من الشمال لليمين (Left-to-Right)** باستثناء خطّين فقط بيرجعوا من اليمين للشمال وهما مصدر الـ Hazards: (1) مسار **Write-Back** راجع لـ Register File (مصدر **Data Hazards**)، و (2) مسار **Branch Target PC** راجع لـ `PC` (مصدر **Control Hazards**).',
        '**لازم تمرير `PC + 4` في `IF/ID` و `ID/EX`:** لأن `beq` بتحتاج `PC + 4` الخاص **بها هي** في مرحلة `EX` لحساب الـ Branch Target (وقتها `PC` الحالي بيكون اتقدّم تعليمتين للأمام!).',
      ],
      keyTerms: [
        { term: 'IF/ID Register (64 bits)', meaning: 'يحفظ `PC + 4` (32-bit) + التعليمة المجتلبة `Instruction` (32-bit).', example: 'No write control signal needed (writes every cycle unless stalled)' },
        { term: 'Right-to-Left Flow = Hazards', meaning: 'المساران الراجعان للخلف فقط (WB → RegFile و Branch → PC) هما سبب Data و Control Hazards.' },
      ],
    },
    {
      kind: 'table',
      title: 'What Travels Inside Each of the 4 Pipeline Registers? (P&H §4.6)',
      headers: ['Pipeline Register', 'Data Carried Forward', 'Control Signals Carried'],
      ltrColumns: [0, 1, 2],
      rows: [
        ['`IF/ID`', '`PC + 4` (32b), `Instruction` (32b)', 'None yet (decoded in ID)'],
        ['`ID/EX`', '`PC + 4` (32b), `RD1` (32b), `RD2` (32b), `SignExt(imm)` (32b), `rt` (5b), `rd` (5b)', '`EX` (4b) + `M` (3b) + `WB` (2b) = 9 bits'],
        ['`EX/MEM`', '`Branch Target` (32b), `Zero` (1b), `ALU Result` (32b), `RD2` (for `sw`, 32b), `WriteReg#` (5b)', '`M` (3b) + `WB` (2b) = 5 bits'],
        ['`MEM/WB`', '`D-Mem Read Data` (32b), `ALU Result` (32b), `WriteReg#` (5b)', '`WB` (2b) = 2 bits'],
      ],
      note: 'لاحظ إن إشارات التحكم بتقل تدريجيًا كل ما تعدي مرحلة (`9 → 5 → 2`) لأن كل مرحلة بتستهلك الإشارات الخاصة بيها فقط!',
    },

    /* ==================== PART 2: WRITE-REGISTER BUG (FIG. 4.38–4.41) ==================== */
    {
      kind: 'concept',
      id: 'c404b-wreg-bug',
      badge: '§4.6 · Fig. 4.38–4.41 (pp. 291–295)',
      title: 'The Famous Pipelined Write-Register Bug & Its Hardware Fix',
      titleEn: 'The Famous Pipelined Write-Register Bug & Its Fix',
      intuition:
        'دي من أشهر مصايد §4.6 في الكويزات والامتحانات: لو وصلت خط **Write Register** بتاع الـ Register File مباشرة من `IF/ID` زي Single-Cycle، هتكتب نتيجة `lw` في سجل التعليمة الغلط!',
      points: [
        '**المشكلة (Fig. 4.38):** لما تعليمة `lw` توصل لمرحلة `WB` في `CC5` عشان تكتب الكلمة المقروءة، التعليمة اللي قاعدة ساعتها في `IF/ID` هي تعليمة تانية خالص دخلت بعدها بـ 3 دورات! فلو قرأنا رقم سجل الوجهة من `IF/ID` هنبوّظ سجل التعليمة الجديدة!',
        '**الحل الهندسي (Fig. 4.41):** رقم سجل الوجهة الـ 5-bit (`rt` أو `rd` اللي اختاره `RegDst` Mux في `EX`) **لازم يسافر جنب التعليمة** جوه `ID/EX → EX/MEM → MEM/WB`، ويرجع من **`MEM/WB`** لمدخل `Write Register` في Register File في نفس اللحظة اللي بترجع فيها بيانات الكتابة من `MEM/WB`!',
        '**القاعدة الذهبية في تصميم الـ Pipeline:** أي معلومة هتحتاجها التعليمة في مرحلة لاحقة (`PC+4`، `WriteReg#`، أو `Control Signals`) لازم تتحفظ جوه Pipeline Registers وتسافر معاها!',
      ],
    },
    {
      kind: 'diagram',
      variant: 'pipelined-control',
      title: 'Pipelined Datapath with 4 Registers, Write-Reg Return Path Fix & EX/M/WB Control (Fig. 4.41 & 4.51)',
      caption: 'شاهد الخط الأحمر أسفل الرسمة: رقم سجل الوجهة (5-bit) بيسافر لحد `MEM/WB` ويرجع منه للـ Register File، وشاهد فوقه إشارات التحكم مقسمة `EX(4) → M(3) → WB(2)`.',
    },

    /* ==================== PART 3: PIPELINED CONTROL (EX / M / WB) ==================== */
    {
      kind: 'concept',
      id: 'c404b-ctrl',
      badge: '§4.6 · Fig. 4.46–4.51 (pp. 298–302)',
      title: 'Pipelined Control: Decode Once in ID, Propagate by Stage (EX / M / WB)',
      titleEn: 'Pipelined Control Grouped by Execution Stage',
      intuition:
        'هل نحتاج نصمم Control Unit جديدة للـ Pipeline؟ لأ! بنستخدم **نفس Main Control Unit بتاعة Single-Cycle بالضبط** في مرحلة **`ID`**، لكن بدل ما نوصل الأسلاك مباشرة لكل المراحل، بنقسّم الـ 9 إشارات لـ 3 حزم حسب المرحلة اللي هتستهلكها، ونمررها في سجلات الـ Pipeline عشان كل إشارة توصل لمرحلتها في نفس الدورة مع تعليمتها!',
      points: [
        '**مراحل `IF` و `ID` مش محتاجين خطوط تحكم خاصة** لأن كل التعليمات بتعمل نفس الشيء في `IF` (جلب + `PC+4`) ونفس الشيء في `ID` (قراءة `rs`/`rt` + `Sign-Extend`).',
        '**حزمة `EX` (4 بت — تستهلك في `EX` ولا تكمل بعد `ID/EX`):** `RegDst`, `ALUOp1`, `ALUOp0`, `ALUSrc`.',
        '**حزمة `M` (3 بت — تسافر في `ID/EX → EX/MEM` وتستهلك في `MEM`):** `Branch`, `MemRead`, `MemWrite`.',
        '**حزمة `WB` (2 بت — تسافر في `ID/EX → EX/MEM → MEM/WB` وتستهلك في `WB`):** `MemtoReg`, `RegWrite`.',
      ],
    },
    {
      kind: 'table',
      title: 'Pipelined Control Signals Grouped by Stage (P&H Fig. 4.50, p. 301)',
      headers: ['Instruction', 'EX Stage (4 bits): RegDst | ALUOp1 | ALUOp0 | ALUSrc', 'M Stage (3 bits): Branch | MemRead | MemWrite', 'WB Stage (2 bits): RegWrite | MemtoReg'],
      ltrColumns: [0, 1, 2, 3],
      rows: [
        ['`R-format`', '`1 | 1 | 0 | 0`', '`0 | 0 | 0`', '`1 | 0`'],
        ['`lw`', '`0 | 0 | 0 | 1`', '`0 | 1 | 0`', '`1 | 1`'],
        ['`sw`', '`X | 0 | 0 | 1`', '`0 | 0 | 1`', '`0 | X`'],
        ['`beq`', '`X | 0 | 1 | 0`', '`1 | 0 | 0`', '`0 | X`'],
      ],
      note: 'سؤال امتحان شائع: كم عدد بتات التحكم المخزنة في كل Pipeline Register؟ `ID/EX` = **9 بت** (`4+3+2`)، `EX/MEM` = **5 بت** (`3+2`)، `MEM/WB` = **2 بت** (`2`).',
    },

    /* ==================== PART 4: SMART SOFTWARE SOLUTIONS (DR. MOUSSA LECTURE) ==================== */
    {
      kind: 'concept',
      id: 'c404b-sw',
      badge: 'Dr. Moussa Lecture · Smart SW Solutions',
      title: 'Smart Software Solutions: Instruction Scheduling & Loop Unrolling',
      titleEn: 'Smart Software Solutions: Instruction Scheduling & Loop Unrolling',
      intuition:
        'في نهاية شرح Chapter 4 في المحاضرة، د. أحمد موسى ركّز على تقنيتين قويتين للـ **Compiler** بيحسّنوا أداء الـ Pipeline بالسوفتوير من غير أي تعديل هاردوير: **Instruction Scheduling** (تبديل ترتيب التعليمات) و **Loop Unrolling** (فرد الـ Loop لتقليل الـ Branch Overhead)!',
      points: [
        '**1. Instruction Scheduling (إعادة الترتيب الذكي):** لما تلاقي تعليمة `lw` وراها مباشرة `sw` أو `add` معتمدة عليها (Load-Use Stall)، الـ Compiler يبدّل ترتيب تعليمات مستقلة (بشرط عدم كسر RAW/WAR/WAW أو عناوين متطابقة) فيحذف الفقاعة بالكامل.',
        '**2. Loop Unrolling (فرد الـ Loop):** في أي Loop زي `for (i = 0; i < n; i++) a[i] = b[i] + c[i];`، لو نفذنا **4 عناصر في كل لفة** (`i += 4`) بعد معالجة الباقي (`n % 4`)، بننزل عدد تعليمات الـ Branch والـ Loop Counter للـ **رُبع (`n/4`)**، وكمان بنفتح مساحة أكبر للـ Compiler يرتب التعليمات ويخفي كل Load-Use Stalls!',
        '**الثمن الهندسي لـ Loop Unrolling:** زيادة حجم الكود (**Code Size**) واحتياج عدد أكبر من الـ Registers المؤقتة — لكنه في المقابل بيضرب عصفورين بحجر (تقليل Dynamic Instructions + تقليل Control Hazards)!',
      ],
    },
    {
      kind: 'bridge',
      title: 'Dr. Moussa Lecture Examples: Store-Swap Scheduling & 4× Loop Unrolling',
      subtitle: 'Exact software optimization slides from Dr. Ahmed Moussa’s Chapter 4 wrap-up',
      leftLabel: 'Before Optimization',
      rightLabel: 'After Smart Software Optimization',
      rows: [
        {
          c: '# Swap 2 memory values (9 cycles!)\nlw $t0, 0($t1)\nlw $t2, 4($t1)\nsw $t2, 0($t1)  # Load-Use stall on $t2!\nsw $t0, 4($t1)',
          mips: [
            '# Reordered (8 cycles — 0 stalls!)',
            'lw $t0, 0($t1)',
            'lw $t2, 4($t1)',
            'sw $t0, 4($t1)  # Uses $t0 (ready!) — fills slot!',
            'sw $t2, 0($t1)  # $t2 now ready via MEM/WB fwd!',
          ],
          note: 'تبديل أمرَي `sw` آمن تمامًا لأن العنوانين `4($t1)` و `0($t1)` مختلفين (لا يوجد Memory Aliasing)، وبيشيل الـ Stall فينزل الزمن من `9` إلى `8 cycles`!',
        },
        {
          c: '// Original C Loop (n branches!)\nfor (i = 0; i < n; i++) {\n    a[i] = b[i] + c[i];\n}',
          mips: [
            '// 4x Unrolled Loop (only ~n/4 branches!)',
            'for (i = 0; i < (n % 4); i++)',
            '    a[i] = b[i] + c[i];   // handle remainder',
            'for (; i < n; i += 4) {',
            '    a[i]   = b[i]   + c[i];',
            '    a[i+1] = b[i+1] + c[i+1];',
            '    a[i+2] = b[i+2] + c[i+2];',
            '    a[i+3] = b[i+3] + c[i+3];',
            '}',
          ],
          note: 'تقليل عدد الـ Branches بنسبة **75%** (من `n` إلى `n/4`) يقلل الـ Control Hazard Penalties ويوفر تعليمات زيادة العداد `i++`!',
        },
      ],
    },

    /* ==================== WORKED EXAMPLE: DR. MOUSSA'S 13-CYCLE EXERCISE ==================== */
    {
      kind: 'example',
      id: 'c404b-examples',
      title: 'Dr. Moussa Lecture Exercise: 7-Instruction Pipeline Trace (13 Cycles)',
      source: 'Dr. Ahmed Moussa Lecture Slide (30:21)',
      prompt:
        'Trace the following 7-instruction MIPS sequence on a 5-stage pipeline with full forwarding (EX/MEM → EX and MEM/WB → EX) and a Hazard Detection Unit. Identify every Load-Use stall and find the total number of clock cycles:',
      code: `I1: lw  $3, 0($5)
I2: add $7, $7, $3
I3: lw  $4, 4($5)
I4: sw  $7, 8($4)
I5: lw  $5, 0($4)
I6: add $10, $7, $8
I7: sub $10, $10, $5`,
      language: 'mips',
      steps: [
        {
          title: 'Step 1: Spot Every RAW Dependence & Load-Use Hazard',
          detail:
            '• **`I1 (lw $3) → I2 (add $3)`**: Load-Use مباشرة (مسافة 1) → **`1 stall`** في `CC4` + تمرير `$3` من `MEM/WB`.\n• **`I3 (lw $4) → I4 (sw 8($4))`**: انتبه! `$4` هنا هو الـ **Base Address** لحساب عنوان `sw` في `EX` (مسافة 1 بعد `lw`) → **`1 stall`** في `CC7` + تمرير `$4` من `MEM/WB`!\n• **`I3 (lw $4) → I5 (lw 0($4))`**: مسافة 2 (بسبب `I4` + الفقاعة) → `0 stalls` (مقروءة من RF/Split-Cycle).\n• **`I5 (lw $5) → I7 (sub $5)`**: مسافة 2 (فصل بينهم `I6`) → `0 stalls` (`MEM/WB → EX`).\n• **`I6 (add $10) → I7 (sub $10)`**: ALU-to-ALU مسافة 1 → `0 stalls` (`EX/MEM → EX`).',
        },
        {
          title: 'Step 2: Draw the Full 13-Cycle Pipeline Timing Diagram',
          detail: 'مع 7 تعليمات و 2 Load-Use stalls (`I1→I2` و `I3→I4`) يصبح الإجمالي `5 + 7 - 1 + 2 = 13 cycles`:',
          pipeline: {
            cycles: 13,
            highlightCycles: [4, 7],
            rows: [
              { instr: 'lw  $3, 0($5)', cells: ['IF', 'ID', 'EX', 'MEM', 'WB', '', '', '', '', '', '', '', ''] },
              { instr: 'add $7, $7, $3', cells: ['', 'IF', 'ID', 'stall', 'EX', 'MEM', 'WB', '', '', '', '', '', ''], note: 'Stall #1 ($3)' },
              { instr: 'lw  $4, 4($5)', cells: ['', '', 'IF', 'stall', 'ID', 'EX', 'MEM', 'WB', '', '', '', '', ''] },
              { instr: 'sw  $7, 8($4)', cells: ['', '', '', '', 'IF', 'ID', 'stall', 'EX', 'MEM', 'WB', '', '', ''], note: 'Stall #2 ($4 base)' },
              { instr: 'lw  $5, 0($4)', cells: ['', '', '', '', '', 'IF', 'stall', 'ID', 'EX', 'MEM', 'WB', '', ''] },
              { instr: 'add $10,$7,$8', cells: ['', '', '', '', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB', ''], note: '0 stalls' },
              { instr: 'sub $10,$10,$5', cells: ['', '', '', '', '', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB'], note: 'Dual Fwd → CC13' },
            ],
            forwards: [
              { fromRow: 0, fromCycle: 4, toRow: 1, toCycle: 5, label: '$3 (01)' },
              { fromRow: 2, fromCycle: 7, toRow: 3, toCycle: 8, label: '$4 (01)' },
              { fromRow: 4, fromCycle: 10, toRow: 6, toCycle: 11, label: '$5 (01)' },
              { fromRow: 5, fromCycle: 10, toRow: 6, toCycle: 11, label: '$10 (10)' },
            ],
          },
          latex: '\\text{Total Cycles} = (5 + 7 - 1) + 2_{\\text{load-use}} = 11 + 2 = 13\\text{ cycles}',
        },
      ],
      final: 'إجمالي التنفيذ **`13 cycles`** (فقاعتان Load-Use عند `I1→I2` و `I3→I4`، بينما `I5→I7` و `I6→I7` بدون أي توقف بفضل الفصل والـ Forwarding).',
      trap: 'لا تنسَ إن `lw $4` ثم `sw $7, 8($4)` يعمل Load-Use Stall لأن `$4` هو الـ **Base Address** المطلوب في `EX` (مش مجرد بيانات تخزين في `MEM`)!',
    },
    {
      kind: 'check',
      question: 'In a 5-stage pipelined MIPS processor (§4.6 Fig. 4.50), how many control bits are stored in `ID/EX`, `EX/MEM`, and `MEM/WB` respectively?',
      answer: '`ID/EX` = **9 bits** (`EX: 4` + `M: 3` + `WB: 2`)، `EX/MEM` = **5 bits** (`M: 3` + `WB: 2`)، `MEM/WB` = **2 bits** (`WB: 2`).',
      hint: 'احسب مجموع الإشارات اللي لسه هتُستخدم في المراحل اللي قدام كل سجل.',
    },
  ],
  keyTakeaways: [
    'الـ 4 Pipeline Registers (`IF/ID`, `ID/EX`, `EX/MEM`, `MEM/WB`) تعزل الـ 5 تعليمات المتداخلة وتحمل البيانات + `PC+4` + رقم الوجهة + خطوط التحكم.',
    'إصلاح غلطة **Fig. 4.38–4.41**: رقم سجل الوجهة 5-bit (`rd`/`rt`) لازم يتنقل لحد `MEM/WB` ويرجع منه للـ Register File في `WB`، وإلا هنكتب في سجل تعليمة لاحقة غلط.',
    'إشارات التحكم الـ 9 بتتولّد مرة واحدة في `ID` وتُقسَّم حسب مرحلة استهلاكها: `EX` (4b: `RegDst, ALUOp[1:0], ALUSrc`)، `M` (3b: `Branch, MemRead, MemWrite`)، `WB` (2b: `RegWrite, MemtoReg`).',
    'التحسينات البرمجية في محاضرة د. موسى: **Instruction Scheduling** (تبديل تعليمات مستقلة لحذف Load-Use Stalls) و **Loop Unrolling** (تكرار جسم اللوب `4×` لتقليل عدد الـ Branches للربع).',
  ],
  quiz: [
    {
      id: 'c4-04b-q1',
      topic: 'ch4-pipelined-control',
      difficulty: 'exam',
      type: 'mcq',
      prompt: 'In P&H §4.6 (Fig. 4.38–4.41), why must the 5-bit destination register number (`rt` or `rd`) of an `lw` instruction be carried all the way to `MEM/WB` and routed back to the Register File?',
      options: [
        'Because the Register File cannot be read and written in the same clock cycle',
        'Because when `lw` reaches WB (CC5), `IF/ID` already holds a different instruction from 3 cycles later, so reading WriteReg# from `IF/ID` would overwrite the wrong register',
        'Because `lw` uses `rd` instead of `rt` as its destination register',
        'Because `MEM/WB` does not store the loaded 32-bit data word',
      ],
      answer: 'Because when `lw` reaches WB (CC5), `IF/ID` already holds a different instruction from 3 cycles later, so reading WriteReg# from `IF/ID` would overwrite the wrong register',
      explanation: 'لما `lw` توصل لـ `WB`، بيكون فيه 3 تعليمات أحدث دخلوا بعدها؛ لو خدنا رقم سجل الكتابة من `IF/ID` هنكتب نتيجة `lw` في سجل التعليمة الأحدث! فلازم الرقم يسافر معاها لحد `MEM/WB`.',
      source: 'P&H §4.6 Fig. 4.38–4.41',
    },
    {
      id: 'c4-04b-q2',
      topic: 'ch4-pipelined-control',
      difficulty: 'medium',
      type: 'mcq',
      prompt: 'Which group of control signals is consumed in the **EX** stage and therefore does NOT need to be forwarded past the `ID/EX` register into `EX/MEM`?',
      options: [
        'Branch, MemRead, MemWrite',
        'RegWrite, MemtoReg',
        'RegDst, ALUOp1, ALUOp0, ALUSrc',
        'PCSrc, IF.Flush, PCWrite',
      ],
      answer: 'RegDst, ALUOp1, ALUOp0, ALUSrc',
      explanation: 'الإشارات الأربعة دول (`RegDst`, `ALUOp1`, `ALUOp0`, `ALUSrc`) بتُستخدم بالكامل داخل مرحلة `EX` (لاختيار الوجهة، نوع عملية الـ ALU، ومدخل الـ ALU الثاني) ومش بنحتاجهم في `MEM` أو `WB`.',
      source: 'P&H §4.6 Fig. 4.50',
    },
    {
      id: 'c4-04b-q3',
      topic: 'ch4-pipelined-control',
      difficulty: 'easy',
      type: 'numeric',
      prompt: 'In the standard §4.6 pipelined control layout (9 control lines generated in ID), how many control bits must be stored in the `EX/MEM` pipeline register?',
      answer: 5,
      tolerance: 0,
      unit: 'bits',
      expectFormat: 'decimal',
      diagnoseWrong: [
        { value: 9, message: '`9 bits` ده عدد بتات التحكم في `ID/EX` قبل استهلاك الـ 4 بت بتوع `EX`!' },
        { value: 3, message: '`3 bits` دي حزمة `M` فقط (`Branch, MemRead, MemWrite`)؛ نسيت تضيف الـ `2 bits` بتوع `WB` اللي لسه مسافرين لـ `MEM/WB` → `3 + 2 = 5`!' },
      ],
      explanation: 'بعد مرحلة `EX` بنكون استهلكنا 4 بتات، ويتبقى `M` (3 بت: `Branch, MemRead, MemWrite`) + `WB` (2 بت: `RegWrite, MemtoReg`) = **`5 bits`** داخل `EX/MEM`.',
      source: 'P&H §4.6 Fig. 4.50–4.51',
    },
    {
      id: 'c4-04b-q4',
      topic: 'ch4-pipelined-control',
      difficulty: 'medium',
      type: 'mcq',
      prompt: 'In Dr. Moussa’s Smart Software Solutions slide, unrolling `for (i = 0; i < n; i++) a[i] = b[i] + c[i];` by a factor of 4 primarily improves pipeline performance by:',
      options: [
        'Doubling the processor clock frequency',
        'Eliminating the need for Data Memory',
        'Preventing arithmetic overflow exceptions',
        'Reducing loop branch and counter overhead to ~n/4 and exposing more independent instructions for scheduling',
      ],
      answer: 'Reducing loop branch and counter overhead to ~n/4 and exposing more independent instructions for scheduling',
      explanation: 'الـ 4× Loop Unrolling يقلل عدد القفزات (Control Hazards) وزيادة العداد إلى الرُبع، ويدّي الـ Compiler تعليمات مستقلة أكتر يعيد ترتيبها لإزالة الـ Stalls.',
      source: 'Dr. Moussa Lecture (Loop Unrolling)',
    },
    {
      id: 'c4-04b-q5',
      topic: 'ch4-pipelined-control',
      difficulty: 'easy',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'False',
      prompt: 'A 5-stage pipelined MIPS processor requires a fifth pipeline register after the WB stage to hold results before they enter the Register File.',
      explanation: 'خطأ! نحتاج **4 Pipeline Registers فقط** (`IF/ID`, `ID/EX`, `EX/MEM`, `MEM/WB`). بعد `WB` بتتكتب النتيجة مباشرة في حالة المعالج الدائمة (Register File) فلا داعي لسجل خامس.',
      source: 'P&H §4.6 p. 289',
    },
    {
      id: 'c4-04b-q6',
      topic: 'ch4-pipelined-control',
      difficulty: 'medium',
      type: 'numeric',
      prompt: 'In Dr. Moussa’s lecture example:\n`lw $t0, 0($t1); lw $t2, 4($t1); sw $t2, 0($t1); sw $t0, 4($t1)`\nAfter swapping the two `sw` instructions so `sw $t0, 4($t1)` executes immediately after `lw $t2, 4($t1)`, how many total clock cycles do all 4 instructions take on a 5-stage pipeline with forwarding?',
      answer: 8,
      tolerance: 0,
      unit: 'cycles',
      expectFormat: 'decimal',
      diagnoseWrong: [
        { value: 9, message: '`9 cycles` ده الزمن قبل التبديل (مع فقاعة Load-Use على `$t2`)؛ بعد التبديل التوقف يختفي → `5 + 4 - 1 = 8 cycles`!' },
      ],
      explanation: 'بعد وضع `sw $t0, 4($t1)` بعد `lw $t2`، كل Load بقى بينه وبين الـ Store بتاعه مسافة 2 (0 stalls) → `5 + 4 - 1 = 8 cycles`.',
      source: 'Dr. Moussa Lecture (Instruction Scheduling)',
    },
    {
      id: 'c4-04b-q7',
      topic: 'ch4-pipelined-control',
      difficulty: 'easy',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'True',
      prompt: 'In the pipelined datapath, `PC + 4` must be forwarded through `IF/ID` and `ID/EX` because by the time a `beq` instruction calculates its branch target, the `PC` register has already incremented for subsequent instructions.',
      explanation: 'صحيح! وقت ما `beq` تحسب عنوان القفز يكون `PC` الأصلي اتغير عشان جلب التعليمات اللي بعدها، فلازم `PC + 4` يسافر مع التعليمة في `IF/ID` و `ID/EX`.',
      source: 'P&H §4.6 p. 291',
    },
  ],
}
