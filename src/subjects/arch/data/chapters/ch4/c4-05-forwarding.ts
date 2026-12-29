import type { Lesson } from '../../../types'

export const lessonC405: Lesson = {
  id: 'c4-05-forwarding',
  chapter: 4,
  order: 5,
  title: 'Data Hazards & Forwarding Unit (§4.7)',
  titleEn: 'Data Hazards & Forwarding Unit (§4.7)',
  summary:
    'في الدرس ده هتفهم إزاي نحل Data Hazards جوه الـ Pipeline الخماسي باستخدام Forwarding Unit من غير ما نوقف التنفيذ. وهتتعلم قاعدة المسافات ومعادلات التمرير وأولوية Double Data Hazard وتصحيح غلطة الطباعة في الكتاب.',
  minutes: 20,
  difficulty: 'exam',
  topic: 'ch4-data-hazards',
  sections: [
    {
      section: '§4.7',
      pages: 'pp. 303–313',
      note: 'Classic 5-instruction dependence trace, EX/MEM forwarding equations, Double Data Hazard (p. 311 erratum), and ALUSrc mux placement',
    },
  ],
  examBadges: ['P&H Fig. 4.52–4.57', 'P&H p. 311 Erratum', 'P&H 4e Ex 4.12 & 5e Ex 4.9'],
  anchors: [
    { id: 'c405-goals', label: 'Learning Goals' },
    { id: 'c405-map', label: 'Lesson Map' },
    { id: 'c405-trace', label: 'Classic 5-Instruction Trace' },
    { id: 'c405-distance', label: 'Distance Rule & RAW Only' },
    { id: 'c405-unit', label: 'Forwarding Unit & Muxes' },
    { id: 'c405-double', label: 'Double Data Hazard' },
    { id: 'c405-alusrc', label: 'ALUSrc Mux Placement' },
    { id: 'c405-recipe', label: 'Exam Recipe' },
    { id: 'c405-examples', label: 'Worked Examples' },
    { id: 'c405-mistakes', label: 'Common Mistakes' },
  ],
  blocks: [
    {
      kind: 'callout',
      id: 'c405-goals',
      tone: 'principle',
      title: "What you'll be able to do",
      body: 'بعد الدرس ده هتقدر تحل أي مسألة Forwarding في الامتحان بخطوات ثابتة وواضحة.',
      items: [
        'تتبع أي مجموعة أوامر وتحدد مسافة كل RAW dependence فيها بدقة.',
        'تكتب شروط Forwarding Unit وتطلع قيم `ForwardA` و `ForwardB` لأي أمر في مرحلة EX.',
        'تطبق أولوية Double Data Hazard وتتفادى غلطة الطباعة المشهورة في الكتاب.',
      ],
    },
    {
      kind: 'mindmap',
      id: 'c405-map',
      title: 'Lesson Map: Data Hazards & Forwarding (§4.7)',
      subtitle: 'How bypassing resolves ALU data hazards without stalling',
      root: {
        id: 'c405-root',
        label: 'Forwarding (§4.7)',
        sublabel: 'Bypassing Without Stalls',
        note: 'بنبعت الناتج للـ ALU مباشرة قبل ما يتكتب في Register File.',
        tone: 'blue',
        children: [
          {
            id: 'c405-m1',
            label: '1. Dependence Distance Rule',
            sublabel: 'Dist 1, 2, 3, 4+',
            note: 'المسافة بتحدد هنجيب القيمة الصح من أنهي مكان.',
            tone: 'emerald',
          },
          {
            id: 'c405-m2',
            label: '2. Forwarding Unit Equations',
            sublabel: 'EX = 10 · MEM = 01',
            note: 'بنفحص شرط الكتابة ونتجاهل السجل الصفري دايماً.',
            tone: 'violet',
          },
          {
            id: 'c405-m3',
            label: '3. Double Data Hazard',
            sublabel: 'EX Always Beats MEM',
            note: 'القيمة الأحدث جوه الـ Pipeline هي اللي تكسب دايماً.',
            tone: 'rose',
          },
          {
            id: 'c405-m4',
            label: '4. ALUSrc Mux Placement',
            sublabel: 'Placed After ForwardB',
            note: 'بيحمي قيمة Immediate ويمرر بيانات التخزين صح.',
            tone: 'amber',
          },
        ],
      },
    },
    {
      kind: 'concept',
      id: 'c405-trace',
      badge: '§4.7 · Fig. 4.52–4.53',
      title: 'The Classic 5-Instruction Dependence Sequence',
      titleEn: 'The Classic 5-Instruction Dependence Sequence',
      intuition:
        'أمر `sub $2, $1, $3` بيحسب قيمة `$2` الجديدة في نهاية `EX` (`CC3`)، لكنه مبيكتبهاش في الـ Register File غير في `WB` (`CC5`). أي أمر يقرأ `$2` في النص هيشوف القيمة القديمة الغلط — والحل هو تمرير الناتج مباشرة من سجلات الـ Pipeline لمداخل الـ ALU عبر **Forwarding**.',
      points: [
        'أمر `sub $2, $1, $3` بيحسب قيمة `$2` الجديدة في **نهاية مرحلة EX** عند `CC3` بالظبط.',
        'القيمة الجديدة دي مش بتتكتب في Register File غير في **النصف الأول من WB** عند `CC5` بس.',
        'الأمرين `and` و `or` بيقرأوا Register File قبل `CC5` فبياخدوا القيمة القديمة الغلط من غير Forwarding.',
        'مع Forwarding بناخد الناتج الجاهز مباشرة من `EX/MEM` أو `MEM/WB` لمداخل ALU من غير ولا Stall.',
      ],
    },
    {
      kind: 'pipeline',
      id: 'c405-fig452',
      title: 'Classic 5-Instruction Trace With Full Forwarding (P&H Fig. 4.52–4.53)',
      spec: {
        cycles: 9,
        rows: [
          {
            instr: 'sub $2, $1, $3',
            cells: ['IF', 'ID', 'EX', 'MEM', 'WB', '', '', '', ''],
            note: 'Produces $2 end CC3',
          },
          {
            instr: 'and $12, $2, $5',
            cells: ['', 'IF', 'ID', 'EX', 'MEM', 'WB', '', '', ''],
            note: 'Dist 1 · ForwardA=10',
          },
          {
            instr: 'or  $13, $6, $2',
            cells: ['', '', 'IF', 'ID', 'EX', 'MEM', 'WB', '', ''],
            note: 'Dist 2 · ForwardB=01',
          },
          {
            instr: 'add $14, $2, $2',
            cells: ['', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB', ''],
            note: 'Dist 3 · Split RF',
          },
          {
            instr: 'sw  $15, 100($2)',
            cells: ['', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB'],
            note: 'Dist 4 · Safe in RF',
          },
        ],
        forwards: [
          { fromRow: 0, fromCycle: 3, toRow: 1, toCycle: 4, label: 'EX/MEM (10)' },
          { fromRow: 0, fromCycle: 4, toRow: 2, toCycle: 5, label: 'MEM/WB (01)' },
        ],
        highlightCycles: [4, 5],
      },
      caption:
        'أمر `and` بياخد القيمة من `EX/MEM` في الدورة الرابعة. وأمر `or` بياخدها من `MEM/WB` في الدورة الخامسة، بينما `add` بتقرأها من Register File في النصف التاني من نفس الدورة.',
    },
    {
      kind: 'concept',
      id: 'c405-distance',
      badge: '§4.7 · Distance Rule',
      title: 'The Distance Rule & Why Only RAW Matters In-Order',
      titleEn: 'The Distance Rule & Why Only RAW Matters In-Order',
      intuition:
        'المسافة بين الأمر اللي بيكتب والأمر اللي بيقرأ هي اللي بتحدد نجيب القيمة منين. ومع Split-Cycle Register File المشكلة بتختفي تماماً من أول المسافة التالتة.',
      points: [
        '**مسافة 1** معناها EX Hazard والناتج بيجي من `EX/MEM` مباشرة بكود التحكم `10` على الـ Mux.',
        '**مسافة 2** معناها MEM Hazard والناتج بيجي من `MEM/WB` مباشرة بكود التحكم `01` على الـ Mux.',
        '**مسافة 3** مش بتعمل Hazard بفضل Split-Cycle Register File اللي بيكتب في النصف الأول ويقرأ في النصف التاني.',
        'مسافة 4 أو أكتر أمان تماماً، وفي In-Order Pipeline الخماسي **RAW بس** هو اللي بيعمل Hazard مش WAR ولا WAW.',
      ],
      keyTerms: [
        {
          term: 'RAW (Read-After-Write)',
          meaning: 'أمر لاحق بيقرأ سجل لسه أمر قبله ما كتبهوش، وده **النوع الوحيد** اللي يعمل Data Hazard في In-Order Pipeline.',
          example: 'sub $2, $1, $3  ->  and $12, $2, $5',
        },
        {
          term: 'WAR & WAW',
          meaning: 'الكتابة بعد القراءة أو الكتابة بعد الكتابة عمرهم ما يعملوا Pipeline Hazard بالترتيب لأن القراءة دايماً في ID والكتابة في WB.',
          example: 'sw $9, 0($7)  ->  addiu $9, $5, 9',
        },
        {
          term: 'Split-Cycle Register File',
          meaning: 'الـ Register File بيكتب في **النصف الأول** من الدورة ويقرأ في النصف التاني، فيلغي أي Hazard على مسافة 3 أوامر.',
          example: 'CC5 1st half: WB($2) | 2nd half: ID($2)',
        },
      ],
    },
    {
      kind: 'table',
      title: 'Dependence Distance Summary for the Classic 5-Instruction Sequence (P&H Fig. 4.52)',
      headers: ['Instruction', 'Distance', 'Needs $2 In', 'Valid Source of $2', 'Hazard & Control'],
      ltrColumns: [0, 1, 2, 3, 4],
      rows: [
        ['`sub $2, $1, $3`', '0', 'Produces end CC3', 'ALU -> EX/MEM -> MEM/WB -> RF', 'Producer (`RegWrite = 1`)'],
        ['`and $12, $2, $5`', '1', 'EX (CC4, Rs = $2)', '`EX/MEM`', 'EX Hazard (`ForwardA = 10`)'],
        ['`or  $13, $6, $2`', '2', 'EX (CC5, Rt = $2)', '`MEM/WB`', 'MEM Hazard (`ForwardB = 01`)'],
        ['`add $14, $2, $2`', '3', 'ID (CC5 2nd half)', 'Register File (written CC5 1st half)', 'No Hazard (`00`)'],
        ['`sw  $15, 100($2)`', '4', 'ID (CC6)', 'Register File (updated in CC5)', 'No Hazard (`00`)'],
      ],
      note: 'ركز في مكان `$2` جوه كل أمر. في `and` هو المدخل الأول `Rs` بينما في `or` هو المدخل التاني `Rt` بالترتيب.',
    },
    {
      kind: 'check',
      question:
        'In the sequence `sub $2, $1, $3; and $12, $2, $5; or $13, $6, $2; add $14, $2, $2`, why does `add` need neither forwarding nor a stall?',
      answer:
        'المسافة بين `sub` و `add` هي 3 أوامر. في `CC5` أمر `sub` بيكتب القيمة الجديدة في النصف الأول من الدورة و `add` بيقرأها في النصف التاني بفضل Split-Cycle Register File.',
      hint: 'قارن ميعاد مرحلة WB بتاعة الأمر الأول مع مرحلة ID بتاعة الأمر الرابع.',
    },
    {
      kind: 'concept',
      id: 'c405-unit',
      badge: '§4.7 · Forwarding Hardware',
      title: 'Forwarding Unit Equations & 3:1 Mux Controls',
      titleEn: 'Forwarding Unit Equations & 3:1 Mux Controls',
      intuition:
        'الـ **Forwarding Unit** دايرة منطقية في مرحلة `EX` بتقارن أرقام السجلات المقروءة (`ID/EX.Rs`, `ID/EX.Rt`) مع السجلات اللي بتتكتب في المراحل اللي قدامها (`EX/MEM`, `MEM/WB`)، وتوجّه القيمة الأحدث لمداخل الـ ALU عبر اتنين 3:1 Mux.',
      points: [
        'بنضيف اتنين 3:1 Mux قبل مداخل ALU بتتحكم فيهم `ForwardA` للمدخل الأول و `ForwardB` للمدخل التاني.',
        '**شرط الكتابة** `RegWrite` ضروري عشان أوامر زي `sw` و `beq` مش بتكتب في Register File أصلاً.',
        '**شرط عدم الصفر** `RegisterRd != 0` بيمنع تمرير أي رقم وهمي لو أمر كتب في السجل الثابت `$0` بالخطأ.',
        'بنخزن رقمي `Rs` و `Rt` جوه سجل `ID/EX` عشان Forwarding Unit تقدر تقارنهم في مرحلة EX.',
      ],
    },
    {
      kind: 'diagram',
      variant: 'forwarding-paths',
      title: 'MIPS Pipeline Forwarding Unit & 3:1 ALU Multiplexors (P&H Fig. 4.54–4.56)',
      caption:
        'سلكين التمرير بيرجعوا من `EX/MEM` ومن `MEM/WB` لمداخل الـ Muxes قبل ALU. وإشارتا `ForwardA` و `ForwardB` هما اللي بيختاروا أحدث قيمة من غير ما نستنى WB.',
    },
    {
      kind: 'table',
      title: 'ForwardA & ForwardB 3:1 Multiplexor Control Table (P&H Fig. 4.55)',
      headers: ['Mux Control', 'Source', 'Explanation'],
      ltrColumns: [0, 1],
      rows: [
        ['`ForwardA = 00`', '`ID/EX`', 'المدخل الأول للـ ALU جاي عادي من Register File عبر قيمة `Rs` المسجلة.'],
        ['`ForwardA = 10`', '`EX/MEM`', 'المدخل الأول للـ ALU متمرر من ناتج ALU للأمر اللي قبله مباشرة في EX Hazard.'],
        ['`ForwardA = 01`', '`MEM/WB`', 'المدخل الأول للـ ALU متمرر من Data Memory أو ناتج ALU أقدم في MEM Hazard.'],
        ['`ForwardB = 00`', '`ID/EX`', 'المدخل التاني للـ ALU جاي عادي من Register File عبر قيمة `Rt` المسجلة.'],
        ['`ForwardB = 10`', '`EX/MEM`', 'المدخل التاني متمرر من `EX/MEM` في حالة EX Hazard على السجل التاني.'],
        ['`ForwardB = 01`', '`MEM/WB`', 'المدخل التاني متمرر من `MEM/WB` في حالة MEM Hazard على السجل التاني.'],
      ],
      note: 'الكود `11` مش مستخدم عشان كل Mux ليه 3 مداخل بس. الأكواد الفعالة هي `00` للعادي و `10` للأقرب و `01` للأبعد بالترتيب.',
    },
    {
      kind: 'check',
      question:
        'Why must the Forwarding Unit check both `RegWrite` and `RegisterRd != 0` before forwarding a value from a pipeline register?',
      answer:
        'لازم نفحص `RegWrite` عشان أوامر زي `sw` و `beq` مش بتكتب في Register File أصلاً. وشرط عدم الصفر بيمنع تمرير أي ناتج غلط لو أمر حاول يكتب في `$0` الثابت.',
      hint: 'فكر إيه الأوامر اللي مش بتكتب في سجل، وإيه القيمة الثابتة للسجل الصفري في MIPS.',
    },
    {
      kind: 'concept',
      id: 'c405-double',
      badge: '§4.7 · Double Data Hazard',
      title: 'Double Data Hazard: Why EX Always Beats MEM',
      titleEn: 'Double Data Hazard: Why EX Always Beats MEM',
      intuition:
        'لما تعليمتين ورا بعض يكتبوا في نفس السجل (`$1`)، التعليمة التالتة هتلاقي `$1` متطابق في `EX/MEM` وفي `MEM/WB` في نفس اللحظة. القاعدة المنطقية: دايمًا ناخد القيمة **الأحدث** من `EX/MEM` لأنها آخر تعديل على `$1`.',
      points: [
        'في تسلسل `add $1, $1, $2` ثم `add $1, $1, $3` ثم `add $1, $1, $4` الأمرين الأول والتاني بيكتبوا في نفس السجل.',
        'لما الأمر التالت يدخل مرحلة EX بيتحقق **شرطين EX Hazard و MEM Hazard مع بعض** على `$1` في نفس الدورة.',
        'دايماً بتكسب قيمة `EX/MEM` بكود `10` لأنها الأحدث، وبنوقف شرط MEM Hazard لو فيه EX Hazard شغال.',
      ],
    },
    {
      kind: 'pipeline',
      id: 'c405-double-pipe',
      title: 'Double Data Hazard Trace: EX/MEM (10) Always Wins Over MEM/WB (01)',
      spec: {
        cycles: 7,
        rows: [
          {
            instr: 'add $1, $1, $2',
            cells: ['IF', 'ID', 'EX', 'MEM', 'WB', '', ''],
            note: 'Older $1 (MEM/WB)',
          },
          {
            instr: 'add $1, $1, $3',
            cells: ['', 'IF', 'ID', 'EX', 'MEM', 'WB', ''],
            note: 'Newest $1 (EX/MEM)',
          },
          {
            instr: 'add $1, $1, $4',
            cells: ['', '', 'IF', 'ID', 'EX', 'MEM', 'WB'],
            note: 'Takes EX/MEM (10)',
          },
        ],
        forwards: [
          { fromRow: 0, fromCycle: 3, toRow: 1, toCycle: 4, label: 'EX/MEM (10)' },
          { fromRow: 1, fromCycle: 4, toRow: 2, toCycle: 5, label: 'EX/MEM (10) wins' },
        ],
        highlightCycles: [5],
      },
      caption:
        'في الدورة الخامسة بيكون كل من `EX/MEM` و `MEM/WB` شايلين نتيجة للسجل `$1` سوا. وبتختار Forwarding Unit القيمة الأحدث من `EX/MEM` بكود `10` مباشرة.',
    },
    {
      kind: 'formula',
      title: 'Complete Forwarding Unit Equations (EX 1a/1b & Corrected MEM 2a/2b)',
      latex:
        '\\begin{aligned} \\textbf{1a (EX, }\\text{ForwardA}=10):\\quad & \\text{EX/MEM.RegWrite} \\;\\land\\; (\\text{EX/MEM.RegisterRd} \\neq 0) \\;\\land\\; (\\text{EX/MEM.RegisterRd} == \\text{ID/EX.RegisterRs}) \\\\ \\textbf{1b (EX, }\\text{ForwardB}=10):\\quad & \\text{EX/MEM.RegWrite} \\;\\land\\; (\\text{EX/MEM.RegisterRd} \\neq 0) \\;\\land\\; (\\text{EX/MEM.RegisterRd} == \\text{ID/EX.RegisterRt}) \\\\ \\textbf{2a (MEM, }\\text{ForwardA}=01):\\quad & \\text{MEM/WB.RegWrite} \\;\\land\\; (\\text{MEM/WB.RegisterRd} \\neq 0) \\\\ & \\land\\; \\neg\\big(\\text{EX/MEM.RegWrite} \\land (\\text{EX/MEM.RegisterRd} \\neq 0) \\land (\\text{EX/MEM.RegisterRd} == \\text{ID/EX.RegisterRs})\\big) \\\\ & \\land\\; (\\text{MEM/WB.RegisterRd} == \\text{ID/EX.RegisterRs}) \\\\ \\textbf{2b (MEM, }\\text{ForwardB}=01):\\quad & \\text{MEM/WB.RegWrite} \\;\\land\\; (\\text{MEM/WB.RegisterRd} \\neq 0) \\\\ & \\land\\; \\neg\\big(\\text{EX/MEM.RegWrite} \\land (\\text{EX/MEM.RegisterRd} \\neq 0) \\land (\\text{EX/MEM.RegisterRd} == \\text{ID/EX.RegisterRt})\\big) \\\\ & \\land\\; (\\text{MEM/WB.RegisterRd} == \\text{ID/EX.RegisterRt}) \\end{aligned}',
      meaning:
        'دي المعادلات الأربعة الكاملة في مرحلة EX. أول سطرين بيفحصوا EX Hazard وآخر سطرين بيفحصوا MEM Hazard بشرط ما يكونش فيه EX Hazard شغال على نفس السجل.',
      variables: [
        { sym: '\\text{ForwardA/B}=00', desc: 'مفيش تمرير وبناخد القيمة من ID/EX' },
        { sym: '\\text{ForwardA/B}=10', desc: 'تمرير أحدث ناتج من EX/MEM في حالة EX Hazard' },
        { sym: '\\text{ForwardA/B}=01', desc: 'تمرير ناتج من MEM/WB بشرط عدم وجود EX Hazard' },
      ],
      trap: 'قارن دايماً وجهة `EX/MEM` و `MEM/WB` مع المدخل الأول `Rs` للخط الأول ومع المدخل التاني للخط التاني من غير لخبطة.',
    },
    {
      kind: 'callout',
      tone: 'trap',
      title: 'Textbook Erratum — P&H 5th Edition (1st Printing, p. 311)',
      body: 'في الطبعة الأولى من كتاب P&H صفحة 311 فيه غلطة طباعة مشهورة جوه شرط MEM Hazard المصحح، الكتاب طبع علامة عدم المساواة بدل المساواة.',
      items: [
        'الغلط المطبوع في الكتاب: `not(EX/MEM.RegWrite and (EX/MEM.RegisterRd != 0) and (EX/MEM.RegisterRd != ID/EX.RegisterRs))` وده بيعكس الشرط تماماً.',
        'الصح اللي تكتبه في الامتحان: استخدم **علامة المساواة** `EX/MEM.RegisterRd == ID/EX.RegisterRs` جوه النفي عشان تمنع MEM Hazard بس لما `EX/MEM` يطابق نفس السجل.',
      ],
    },
    {
      kind: 'concept',
      id: 'c405-alusrc',
      badge: '§4.7 · Fig. 4.57',
      title: 'ALUSrc 2:1 Mux Placement for Immediates & Stores',
      titleEn: 'ALUSrc 2:1 Mux Placement for Immediates & Stores',
      intuition:
        'مش كل مدخل تاني للـ ALU بيجي من سجل، لأن أوامر زي addi و lw و sw بتستخدم قيمة Immediate. عشان كده ترتيب الـ Muxes قبل ALU بيفرق جداً في صحة النتيجة.',
      points: [
        'لازم نحط **`ALUSrc` 2:1 Mux بعد `ForwardB` 3:1 Mux** مباشرة مش قبله.',
        'الترتيب ده بيخلي قيمة Immediate في أوامر `addi` و `lw` تدخل للـ ALU من غير ما مسار Forwarding يغطي عليها.',
        'في أمر `sw` سلك بيانات الكتابة بياخد القيمة المتمررة من مخرج `ForwardB` قبل `ALUSrc` بينما الإزاحة بتدخل للـ ALU.',
        '**ملاحظة `MEM → MEM` Forwarding (P&H p. 312)**: في حالة `lw $t0, 0($s0)` وراها مباشرة `sw $t0, 4($s1)` (حيث `$t0` هو **البيانات اللي هتتكتب في الذاكرة** مش الـ base address)، الكتاب يوضح إن إضافة مسار تمرير مباشر من `MEM/WB` لمدخل Write Data في Data Memory يقدر يحلها من غير Stall؛ أما لو `$t0` هو الـ base address (`sw $s1, 0($t0)`) فلازم يوصل لـ `EX` الأول فيعمل `1-cycle` Load-Use stall.',
      ],
    },
    {
      kind: 'check',
      question:
        'Consider `add $1, $2, $3; sub $1, $1, $4; and $5, $1, $6`. When and enters EX, what values do `ForwardA` and `ForwardB` take, and which pipeline register supplies `$1`?',
      answer:
        'هنا فيه Double Data Hazard على السجل `$1` بين `EX/MEM` و `MEM/WB` في نفس الدورة. القيمة الأحدث من `EX/MEM` بتكسب فتبقى `ForwardA = 10` وتفضل `ForwardB = 00` من غير تمرير.',
      hint: 'شوف أنهي أمر عدل السجل آخر مرة، وهل السجل المطلوب هو Rs ولا Rt في أمر and.',
    },
    {
      kind: 'callout',
      id: 'c405-recipe',
      tone: 'rule',
      title: 'Exam Recipe: Finding ForwardA & ForwardB for Any Instruction in EX',
      body: 'امشي على الخطوات الخمسة دول بالترتيب عشان تطلع إشارات التمرير في أي مسألة امتحان.',
      items: [
        'حدد سجلين المصدر `Rs` و `Rt` للأمر اللي موجود دلوقتي في مرحلة EX.',
        'افحص الأول سجل `EX/MEM` واتأكد إن `RegWrite = 1` وإن الوجهة مش `$0` قبل ما تقارن.',
        'لو وجهة `EX/MEM` طابقت المدخل الأول خد `ForwardA = 10` ولو طابقت المدخل التاني خد `ForwardB = 10` مباشرة.',
        'افحص سجل `MEM/WB` بشرط ما يكونش فيه EX Hazard شغال على نفس السجل، وعند التطابق خد كود `01` للمدخل المطابق.',
        'لو مفيش ولا شرط اتحقق، سيب إشارة التحكم على `00` عشان القيمة تيجي عادي من Register File.',
      ],
    },
    {
      kind: 'example',
      id: 'c405-examples',
      title: 'Worked Example 1: Double Hazard & $zero Guard Trace',
      source: 'P&H 5th Ed §4.7 (pp. 307–311)',
      prompt:
        'Trace `ForwardA` and `ForwardB` in the EX stage of each instruction below on a 5-stage MIPS pipeline with full forwarding:',
      code: `I1: add $1, $2, $3
I2: add $1, $1, $4
I3: add $0, $1, $5
I4: sub $6, $0, $1`,
      language: 'mips',
      steps: [
        {
          title: 'Step 1: Trace I2 (EX in CC4) and I3 (EX in CC5 — Double Hazard)',
          detail:
            'في الدورة الرابعة وجهة الأمر الأول جوه `EX/MEM` بتطابق المدخل الأول للأمر التاني فبناخد `10` على المدخل الأول. وفي الدورة الخامسة الأمرين الأول والتاني بيكتبوا في `$1` فالقيمة الأحدث من `EX/MEM` بتكسب بكود `10` برضه.',
        },
        {
          title: 'Step 2: Trace I4 (EX in CC6 — $zero Guard & MEM Hazard)',
          detail:
            'في الدورة السادسة الأمر التالت بيكتب في `$0` فشرط عدم الصفر بيرفض التمرير وتفضل `ForwardA = 00` طبيعية. أما المدخل التاني `$1` فبيطابق وجهة الأمر التاني في `MEM/WB` فياخد كود `01` وتخلص الأوامر الأربعة في 8 دورات.',
          pipeline: {
            cycles: 8,
            rows: [
              { instr: 'add $1, $2, $3', cells: ['IF', 'ID', 'EX', 'MEM', 'WB', '', '', ''] },
              { instr: 'add $1, $1, $4', cells: ['', 'IF', 'ID', 'EX', 'MEM', 'WB', '', ''], note: 'FwdA=10' },
              { instr: 'add $0, $1, $5', cells: ['', '', 'IF', 'ID', 'EX', 'MEM', 'WB', ''], note: 'Double: FwdA=10' },
              { instr: 'sub $6, $0, $1', cells: ['', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB'], note: '$0 blocked, FwdB=01' },
            ],
            forwards: [
              { fromRow: 0, fromCycle: 3, toRow: 1, toCycle: 4, label: 'EX/MEM $1 (10)' },
              { fromRow: 1, fromCycle: 4, toRow: 2, toCycle: 5, label: 'EX/MEM $1 wins' },
              { fromRow: 1, fromCycle: 5, toRow: 3, toCycle: 6, label: 'MEM/WB $1 (01)' },
            ],
            highlightCycles: [5, 6],
          },
          latex: '\\text{Total Cycles} = 4 + 4 + 0\\text{ stalls} = 8\\text{ cycles}',
        },
      ],
      final:
        'في الأمرين التاني والتالت بتكون `ForwardA = 10` مباشرة. وفي الأمر الرابع بنمنع تمرير `$0` وبنمرر `$1` عبر `ForwardB = 01` بإجمالي 8 دورات من غير توقف.',
      verify: 'كل أمر ALU بيجهز ناتجه نهاية EX، عشان كده 4 أوامر متواصلة من غير توقف بتخلص في `4 + 4 = 8 cycles` بالظبط.',
      trap: 'لو نسيت شرط `RegisterRd != 0` هتمرر ناتج `add $0, $1, $5` الغلط للأمر اللي بعده بدل الصفر.',
    },
    {
      kind: 'example',
      title: 'Worked Example 2: Classic 5-Instruction Sequence — No Forwarding vs. Full Forwarding',
      source: 'P&H 5th Ed §4.7 (Fig. 4.52–4.53)',
      prompt:
        'Compare total clock cycles and speedup for the classic 5-instruction sequence on a 5-stage MIPS pipeline with a split-cycle Register File: WITHOUT forwarding vs. WITH full forwarding.',
      code: `sub $2,  $1, $3
and $12, $2, $5
or  $13, $6, $2
add $14, $2, $2
sw  $15, 100($2)`,
      language: 'mips',
      steps: [
        {
          title: 'Step 1: Count Cycles Without Forwarding (2 Stalls -> 11 Cycles)',
          detail:
            'من غير Forwarding أمر `and` بيقف دورتين في التالتة والرابعة لحد ما `sub` تكتب في النصف الأول من `CC5` وبعدها يقرأ في النصف التاني. بعد كده باقي الأوامر بتمشي عادي من غير توقف لأن `$2` خلاص اتكتب في Register File.',
          pipeline: {
            cycles: 11,
            rows: [
              { instr: 'sub $2, $1, $3', cells: ['IF', 'ID', 'EX', 'MEM', 'WB', '', '', '', '', '', ''] },
              { instr: 'and $12, $2, $5', cells: ['', 'IF', 'stall', 'stall', 'ID', 'EX', 'MEM', 'WB', '', '', ''], note: '2 stalls' },
              { instr: 'or  $13, $6, $2', cells: ['', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB', '', ''] },
              { instr: 'add $14, $2, $2', cells: ['', '', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB', ''] },
              { instr: 'sw  $15, 100($2)', cells: ['', '', '', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB'] },
            ],
            highlightCycles: [3, 4, 5],
          },
          latex: '\\text{Cycles}_{\\text{no-fwd}} = 5 + 4 + 2 = 11\\text{ cycles}',
        },
        {
          title: 'Step 2: Compare With Full Forwarding (0 Stalls -> 9 Cycles, 1.22x Speedup)',
          detail:
            'مع Forwarding الدورتين بيتلغوا خالص بمسارين `EX/MEM` و `MEM/WB` زي ما شفنا في أول رسمة في الدرس. وبنجيب نسبة التسريع بقسمة الدورات القديمة على الجديدة.',
          latex: '\\text{Cycles}_{\\text{fwd}} = 5 + 4 + 0 = 9\\text{ cycles} \\implies \\text{Speedup} = \\frac{11}{9} \\approx 1.22\\times',
        },
      ],
      final: 'عدد الدورات بينزل من `11 cycles` من غير Forwarding إلى `9 cycles` مع Forwarding كامل بتسريع `1.22×` تقريباً.',
      verify: 'عدد الأوامر 5 مع 4 دورات ملء وتفريغ يدي `9 cycles` مثالياً، ومع دورتين توقف يدي `11 cycles` بالظبط.',
      trap: 'ما تزودش توقف إضافي لأمر `or` في حالة عدم التمرير لأن تأخير `and` دورتين أجّل قراءة التالت لبعد `CC5` تلقائياً.',
    },
    {
      kind: 'callout',
      id: 'c405-mistakes',
      tone: 'trap',
      title: 'Common Mistakes',
      body: 'خلي بالك من الأربع غلطات المتكررة دول في أسئلة Forwarding في الامتحان.',
      items: [
        'نقل علامة `!=` من غلطة الطباعة في صفحة 311 بدل `==` جوه شرط النفي بتاع Double Data Hazard.',
        'اللخبطة بين `ForwardA` بتاع المدخل الأول وبين `ForwardB` بتاع المدخل التاني في الأوامر.',
        'نسيان شرط `RegWrite = 1` مع أوامر زي `sw` أو نسيان شرط `RegisterRd != 0` مع السجل الصفري.',
        'افتراض إن WAR أو WAW بيعملوا توقف في In-Order Pipeline، أو نسيان إن مسافة 3 أمان بفضل Split-Cycle Register File.',
      ],
    },
  ],
  keyTakeaways: [
    'في In-Order 5-Stage Pipeline بس RAW هو اللي بيعمل Data Hazards، أما WAR و WAW مش بيعملوا أي توقف.',
    'قاعدة المسافات: مسافة 1 من `EX/MEM` ومسافة 2 من `MEM/WB` ومسافة 3 أمان بفضل Split-Cycle Register File.',
    'لازم يتحقق `RegWrite = 1` و `RegisterRd != 0` في كل معادلة تمرير عشان نحمي السجل `$0` ونمنع التمرير الغلط.',
    'في Double Data Hazard قيمة `EX/MEM` الأحدث دايماً بتكسب قيمة `MEM/WB` الأقدم.',
    'في صفحة 311 من الطبعة الأولى لكتاب P&H فيه غلطة طباعة، والشرط الصح جوه النفي بيستخدم `==` مش `!=` بين السجلين.',
    'بنحط `ALUSrc` 2:1 Mux بعد `ForwardB` 3:1 Mux عشان قيم Immediate تشتغل وبيانات التخزين المتمررة توصل لـ `sw` صح.',
  ],
  quiz: [
    {
      id: 'c4-05-q1',
      topic: 'ch4-data-hazards',
      difficulty: 'medium',
      type: 'mcq',
      prompt:
        'Consider the sequence `sub $2, $1, $3; and $12, $2, $5; or $13, $6, $2`. With full forwarding enabled, what are the mux control values for `and` (in EX) and `or` (in EX), respectively?',
      options: [
        'For `and`: ForwardA = 01, ForwardB = 00; for `or`: ForwardA = 00, ForwardB = 10',
        'For `and`: ForwardA = 10, ForwardB = 00; for `or`: ForwardA = 00, ForwardB = 01',
        'For `and`: ForwardA = 10, ForwardB = 10; for `or`: ForwardA = 01, ForwardB = 01',
        'For `and`: ForwardA = 00, ForwardB = 10; for `or`: ForwardA = 01, ForwardB = 00',
      ],
      answer: 'For `and`: ForwardA = 10, ForwardB = 00; for `or`: ForwardA = 00, ForwardB = 01',
      explanation:
        'في `and` السجل المطلوب هو المدخل الأول على مسافة 1 فياخد `ForwardA = 10` من `EX/MEM` مباشرة. وفي `or` هو المدخل التاني على مسافة 2 فياخد `ForwardB = 01` من `MEM/WB` مباشرة.',
      pitfall:
        'اتأكد الأول هل السجل المطلوب هو `Rs` ولا `Rt` في الأمر. كود `10` جاي من `EX/MEM` مباشرة. أما كود `01` فجاي من `MEM/WB` دايماً.',
      source: 'P&H §4.7 (Fig. 4.52–4.55)',
    },
    {
      id: 'c4-05-q2',
      topic: 'ch4-data-hazards',
      difficulty: 'exam',
      type: 'mcq',
      prompt:
        'In the Double Data Hazard `add $1, $1, $2; add $1, $1, $3; add $1, $1, $4`, which guard condition inside the MEM hazard equation correctly gives priority to `EX/MEM` (fixing the P&H 5e p. 311 erratum)?',
      options: [
        'and not(EX/MEM.RegWrite and (EX/MEM.RegisterRd != 0) and (EX/MEM.RegisterRd != ID/EX.RegisterRs))',
        'and (MEM/WB.RegisterRd != EX/MEM.RegisterRd) without checking RegWrite',
        'and not(EX/MEM.RegWrite and (EX/MEM.RegisterRd != 0) and (EX/MEM.RegisterRd == ID/EX.RegisterRs))',
        'No guard is needed because MEM/WB always takes priority over EX/MEM',
      ],
      answer: 'and not(EX/MEM.RegWrite and (EX/MEM.RegisterRd != 0) and (EX/MEM.RegisterRd == ID/EX.RegisterRs))',
      explanation:
        'بنمنع MEM Hazard بس لما تكون وجهة `EX/MEM` بتساوي نفس السجل `ID/EX.RegisterRs` اللي بنقرأه. الاختيار الأول هو غلطة الطباعة الموجودة في صفحة 311 بالكتاب.',
      pitfall: 'ما تنقلش علامة `!=` من صفحة 311 في الامتحان لأن الشرط الصح جوه النفي بيستخدم المساواة `==` دايماً.',
      source: 'P&H §4.7 (p. 311 Erratum)',
    },
    {
      id: 'c4-05-q3',
      topic: 'ch4-data-hazards',
      difficulty: 'medium',
      type: 'mcq',
      prompt:
        'In the forwarding datapath (P&H Fig. 4.57), where must the 2:1 `ALUSrc` multiplexor (selecting between register data and sign-extended immediate) be placed relative to the 3:1 `ForwardB` multiplexor?',
      options: [
        'BEFORE `ForwardB`, so forwarding paths can override the sign-extended immediate',
        'In the ID stage before the `ID/EX` pipeline register',
        'In the MEM stage directly before Data Memory',
        'AFTER `ForwardB`, so immediates reach the ALU cleanly and `sw` taps forwarded store data from ForwardB output',
      ],
      answer:
        'AFTER `ForwardB`, so immediates reach the ALU cleanly and `sw` taps forwarded store data from ForwardB output',
      explanation:
        'وجود `ALUSrc` بعد `ForwardB` بيخلي قيمة Immediate تدخل للـ ALU من غير تشويش. وكمان بيمرر قيمة التخزين المحدثة لأمر `sw` من مخرج الوحدة نفسها مباشرة.',
      source: 'P&H §4.7 (Fig. 4.57, pp. 312–313)',
    },
    {
      id: 'c4-05-q4',
      topic: 'ch4-data-hazards',
      difficulty: 'easy',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'True',
      prompt:
        'In an in-order 5-stage MIPS pipeline (where all register reads happen in ID and all register writes happen in WB), WAR and WAW dependencies never cause pipeline data hazards; only RAW dependencies can.',
      explanation:
        'صح لأن كل الأوامر بتقرأ في ID وبتكتب في WB بنفس الترتيب، فمستحيل كتابة متأخرة تسبق قراءة أو كتابة قبلها.',
      source: 'P&H §4.7',
    },
    {
      id: 'c4-05-q5',
      topic: 'ch4-data-hazards',
      difficulty: 'easy',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'False',
      prompt:
        'When a Double Data Hazard occurs on `$1` with both `EX/MEM` and `MEM/WB` writing to it, the Forwarding Unit must select MEM/WB (code 01) because that instruction entered the pipeline earlier.',
      explanation:
        'غلط لأن القيمة الأحدث موجودة في `EX/MEM` دايماً، عشان كده لازم نختار `ForwardA = 10` ونتجاهل القيمة الأقدم في `MEM/WB` خالص.',
      source: 'P&H §4.7 (pp. 310–311)',
    },
    {
      id: 'c4-05-q6',
      topic: 'ch4-data-hazards',
      difficulty: 'easy',
      type: 'numeric',
      prompt:
        'How many total clock cycles does the classic 5-instruction sequence `sub $2,$1,$3; and $12,$2,$5; or $13,$6,$2; add $14,$2,$2; sw $15,100($2)` take on a 5-stage MIPS pipeline WITH full forwarding and a split-cycle Register File?',
      answer: 9,
      tolerance: 0,
      unit: 'cycles',
      expectFormat: 'decimal',
      diagnoseWrong: [
        {
          value: 11,
          tolerance: 0,
          message: 'الرقم `11 cycles` ده زمن التنفيذ من غير Forwarding، ومع التمرير الكامل التوقفات بتتشال ويبقى الناتج `9 cycles` بس.',
        },
        {
          value: 5,
          tolerance: 0,
          message: 'ما تنساش تزود 4 دورات لملء وتفريغ المراحل الخمسة فوق عدد الأوامر الخمسة.',
        },
      ],
      explanation:
        'مع Forwarding كامل و Split-Cycle Register File كل التوقفات بتختفي، فالإجمالي بيبقى `5 + 4 = 9 cycles` بس.',
      source: 'P&H §4.7 (Fig. 4.53)',
    },
    {
      id: 'c4-05-q7',
      topic: 'ch4-data-hazards',
      difficulty: 'medium',
      type: 'numeric',
      prompt:
        'How many total clock cycles does the same classic 5-instruction sequence `sub $2,$1,$3; and $12,$2,$5; or $13,$6,$2; add $14,$2,$2; sw $15,100($2)` take on a 5-stage MIPS pipeline WITHOUT forwarding (assuming a split-cycle Register File)?',
      answer: 11,
      tolerance: 0,
      unit: 'cycles',
      expectFormat: 'decimal',
      diagnoseWrong: [
        {
          value: 9,
          tolerance: 0,
          message: 'الرقم `9 cycles` محتاج Forwarding، ومن غيره أمر `and` بيقف دورتين مستني كتابة `$2` في الدورة الخامسة.',
        },
        {
          value: 12,
          tolerance: 0,
          message: 'حسبت 3 توقفات ونسيت Split-Cycle Register File اللي بيسمح بالقراءة في النصف التاني من دورة الكتابة فيكفي توقفين بس.',
        },
      ],
      explanation:
        'من غير Forwarding أمر `and` بيستنى دورتين في التالتة والرابعة لحد ما `sub` تكتب في النصف الأول من الدورة الخامسة. وبعدها باقي الأوامر بتكمل عادي بمجموع `9 + 2 = 11 cycles` بس.',
      source: 'P&H §4.7 (Fig. 4.52)',
    },
  ],
}
