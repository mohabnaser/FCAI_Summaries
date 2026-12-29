import type { Lesson } from '../../../types'

export const lessonC408: Lesson = {
  id: 'c4-08-control-hazards',
  chapter: 4,
  order: 9,
  title: 'Control Hazards, Early Branch in ID & Dynamic Branch Prediction (§4.8)',
  titleEn: 'Control Hazards, Early Branch in ID & Dynamic Branch Prediction (§4.8)',
  summary:
    'أعمق وأهم درس للفاينل في Chapter 4 (§4.8): تقليل عقوبة الـ Branch من 3 دورات إلى دورة واحدة بنقل المقارنة لمرحلة ID (وفخ الـ Branch Data Hazard الجديد في ID!)، إشارة `IF.Flush`، الفرق بين 1-Bit BHT (بيغلط مرتين في كل Loop!) و 2-Bit Saturating Counter (Fig. 4.63 و Ex 4.16)، وجدول BTB و Delayed Branch (Fig. 4.64) مع محاكي Branch Prediction التفاعلي.',
  minutes: 28,
  difficulty: 'exam',
  topic: 'ch4-control-hazards',
  sections: [
    { section: '§4.8', pages: 'pp. 316–324', note: 'Assume Branch Not Taken, Reducing Branch Delay in ID, 1-Bit vs 2-Bit Predictors (Fig. 4.63), Delayed Branch (Fig. 4.64), BTB & Correlating/Tournament' },
  ],
  examBadges: ['P&H Ex 4.16 (2-Bit FSM)', 'Final 2014 Q4(c,d)', 'Final 2016 Q1', '§4.8 Check Yourself'],
  anchors: [
    { id: 'c408-map', label: 'Lesson Map' },
    { id: 'c408-early-id', label: 'Early Branch in ID (3 → 1)' },
    { id: 'c408-branch-raw', label: 'Branch Data Hazards in ID' },
    { id: 'c408-dynamic', label: '1-Bit vs 2-Bit Predictors' },
    { id: 'c408-sim', label: 'Interactive Branch Predictor Lab' },
    { id: 'c408-delayed-adv', label: 'Delayed Branch, BTB & Advanced' },
    { id: 'c408-examples', label: 'Worked Examples (Ex 4.16)' },
  ],
  blocks: [
    {
      kind: 'mindmap',
      id: 'c408-map',
      title: 'Lesson Map: Control Hazards & Dynamic Branch Prediction (§4.8)',
      subtitle: 'Cutting branch penalties from 3 cycles to 1 cycle, and predicting branches at >90% accuracy',
      root: {
        id: 'c408-root',
        label: 'Control Hazards (§4.8)',
        sublabel: 'Early ID · 2-Bit FSM · Delayed',
        tone: 'violet',
        children: [
          { id: 'c408-m1', label: '1. Move Branch to ID', sublabel: '3 Flushes → 1 IF.Flush', tone: 'emerald' },
          { id: 'c408-m2', label: '2. ID Branch Data Hazards', sublabel: 'ALU→beq (1 stall) · lw→beq (2 stalls)', tone: 'rose' },
          { id: 'c408-m3', label: '3. Dynamic Prediction', sublabel: '1-Bit (80%) vs 2-Bit (90%)', tone: 'blue' },
          { id: 'c408-m4', label: '4. Delayed Branch & BTB', sublabel: '3 Slot Rules · Correlating/Tournament', tone: 'amber' },
        ],
      },
    },

    /* ==================== PART 1: EARLY BRANCH IN ID ==================== */
    {
      kind: 'concept',
      id: 'c408-early-id',
      badge: '§4.8 · pp. 316–320',
      title: 'Assume Not Taken & Moving Branch Resolution from MEM to ID (3 → 1 Flush)',
      titleEn: 'Assume Not Taken & Moving Branch Resolution from MEM to ID',
      intuition:
        'في تصميم §4.6 المبدئي، تعليمة `beq` مكانتش بتحسم قرار القفز غير في مرحلة `MEM` (`CC4`) — وده معناه لو الـ Branch قفز (Taken) بنضطر نمسح **3 تعليمات غلط** دخلوا بعدها (`IF`, `ID`, `EX`)! الحل البسيط والعبقري: ننقل حساب عنوان القفز ومقارنة المساواة بدري لمرحلة **`ID`**!',
      points: [
        '**الطريقة البسيطة (Assume Branch Not Taken):** نجيب التعليمات التسلسلية عادي من `PC + 4`. لو الـ Branch طلع Not Taken → **0 عقوبة (0 stalls)**؛ لو طلع Taken → نمسح التعليمات الغلط بـ Flush.',
        '**نقل القرار لمرحلة `ID` (p. 318):** نحتاج فقط حاجتين بسيطتين جوه مرحلة `ID`: (1) نقل **`Branch Adder + Shift Left 2`** من `EX` إلى `ID` (لأن `PC+4` و `imm16` جاهزين أصلًا في `IF/ID`!)، و (2) إضافة **مقارن مساواة سريع (32 بوابة XOR + OR)** بعد مخرجي الـ Register File مباشرة لفحص `rs == rt` بدون ما نستنى الـ ALU!',
        '**النتيجة:** لما الـ Branch يطلع Taken في `ID`، فيه تعليمة واحدة بس لحقت تدخل `IF`! بنمسحها بإشارة واحدة اسمها **`IF.Flush`** (بتصفر حقل التعليمة في `IF/ID` لـ `0x00000000 = nop`) ← العقوبة بتنزل من **3 cycles إلى 1 cycle فقط**!',
      ],
      keyTerms: [
        { term: 'IF.Flush', meaning: 'إشارة تحكم تصفّر التعليمة داخل سجل `IF/ID` وتحولها إلى `nop` (`0x00000000`) عند تحقق قفزة `beq` في `ID`.', example: 'Taken beq in ID → 1-cycle penalty instead of 3' },
        { term: 'XOR/OR Equality Comparator', meaning: 'دائرة سريعة في مرحلة `ID` تقارن `RD1 == RD2` (أسرع بكثير من الطرح الكامل مع Carry في الـ ALU).' },
      ],
    },
    {
      kind: 'diagram',
      variant: 'branch-2bit-fsm',
      title: 'Early Branch Resolution in ID (3 → 1 Flush) & 2-Bit Saturating Counter FSM (Fig. 4.63)',
      caption: 'يسارًا: تقليص الـ Flush من 3 تعليمات (في MEM) إلى تعليمة واحدة (`IF.Flush` في ID). يمينًا: آلة الـ 2-Bit التي تتطلب خطأين متتاليين قبل عكس التوقع.',
    },

    /* ==================== PART 2: SUBTLE BRANCH DATA HAZARDS IN ID ==================== */
    {
      kind: 'concept',
      id: 'c408-branch-raw',
      badge: '§4.8 · pp. 319–320 (Critical Nuance!)',
      title: 'The Subtle Side Effect of Moving beq to ID: New Branch Data Hazards!',
      titleEn: 'New Data Hazards Created by Early Branch Resolution in ID',
      intuition:
        'في الهندسة مفيش حاجة ببلاش! لما قدّمنا فحص `beq` بدري لمرحلة `ID`، بقت `beq` محتاجة قيم السجلين **`rs` و `rt` في `ID`** (أبكر بدورة كاملة من `EX`) — وده بيخلق حالات Stall جديدة حتى مع وجود Forwarding!',
      points: [
        '**حالة 1 — تعليمة ALU قبل `beq` مباشرة (`add $1, ...` ثم `beq $1, ...`):** ناتج `add` بيجهز في نهاية `EX` (`CC3`)، لكن `beq` عايزاه في `ID` (`CC3`)! الحل: **`1 stall cycle`** ثم تمرير **`EX/MEM → ID`** في `CC4`.',
        '**حالة 2 — تعليمة `lw` قبل `beq` بمسافة 2 (`lw $1, ...` → تعليمة مستقلة → `beq $1, ...`):** بيانات `lw` بتجهز نهاية `MEM` (`CC4`)، بينما `beq` في `ID` عند `CC4` → نحتاج **`1 stall cycle`** ثم تمرير **`MEM/WB → ID`** في `CC5`.',
        '**حالة 3 — تعليمة `lw` قبل `beq` مباشرة (`lw $1, ...` ثم `beq $1, ...` — مثل Final 2009 Q4!):** بيانات `lw` بتجهز نهاية `MEM` (`CC4`)، و `beq` وصلت `ID` في `CC3`! إذن لازم **`2 stall cycles`** (`CC3`, `CC4`) ثم تمرير `MEM/WB → ID` (أو Split-Cycle RF) في `CC5`!',
      ],
    },
    {
      kind: 'table',
      title: 'Summary: Stalls for Data Hazards Feeding an ID-Resolved beq (P&H §4.8 pp. 319–320)',
      headers: ['Preceding Instruction → beq', 'Distance', 'Stall Cycles Needed (with ID Bypass)', 'Forwarding Source to ID'],
      ltrColumns: [0, 1, 2, 3],
      rows: [
        ['`add $1,...` → `beq $1,...`', '1', '**1 stall**', '`EX/MEM → ID`'],
        ['`add $1,...` → `indep` → `beq $1,...`', '2', '**0 stalls**', '`EX/MEM → ID`'],
        ['`lw $1,...` → `beq $1,...`', '1', '**2 stalls**', '`MEM/WB → ID` / Split RF'],
        ['`lw $1,...` → `indep` → `beq $1,...`', '2', '**1 stall**', '`MEM/WB → ID`'],
        ['`lw $1,...` → `2 indep` → `beq $1,...`', '3', '**0 stalls**', 'Split-Cycle RF (WB→ID)'],
      ],
      note: 'دي بالضبط الملاحظة العميقة اللي بتفرق الطالب الفاهم من الحافظ: نقل `beq` إلى `ID` قلّل الـ **Control Hazard** (`3 → 1`) لكنه زوّد عقوبة الـ **Data Hazard** لو السجل لسه بيتحسب قبل `beq` مباشرة!',
    },

    /* ==================== PART 3: DYNAMIC BRANCH PREDICTION ==================== */
    {
      kind: 'concept',
      id: 'c408-dynamic',
      badge: '§4.8 · pp. 321–322 (Fig. 4.63)',
      title: 'Dynamic Branch Prediction: 1-Bit BHT vs. 2-Bit Saturating Counter',
      titleEn: 'Dynamic Branch Prediction: 1-Bit BHT vs. 2-Bit Saturating Counter',
      intuition:
        'في الـ Pipelines العميقة، حتى عقوبة دورة واحدة على كل Loop بتضيّع أداء ضخم. الحل: **Dynamic Branch Prediction** باستخدام جدول صغير اسمه **Branch Prediction Buffer (Branch History Table — BHT)** مفهرس بأقل بتات من عنوان تعليمة الـ Branch، يسجل سلوكها الماضي!',
      points: [
        '**1-Bit Predictor ومشكلة الـ Double Mispredict في الـ Loops (p. 321):** تخيل Loop داخلي بيتكرر 10 مرات (`9× Taken` ثم `1× Not Taken` عند الخروج). الـ 1-Bit بيغلط في **آخر لفة** (عادي، قلّب البت إلى `NT`)، ولما يرجع يدخل نفس الـ Loop في الدورة الخارجية الجاية بيغلط تاني في **أول لفة** لأنه لسه فاكر `NT`! إذن دقة التوقع تنزل من `90%` إلى **`80%` فقط (غلطتين لكل Loop!)**.',
        '**2-Bit Saturating Counter (Fig. 4.63):** بيدي كل Branch **4 حالات**: `11` (Strong Taken)، `10` (Weak Taken)، `01` (Weak Not Taken)، `00` (Strong Not Taken). من الحالة القوية (`11` أو `00`) لازم يغلط **مرتين متتاليتين** عشان يعكس التوقع!',
        '**النتيجة في نفس الـ Loop:** عند الخروج (`NT` مرة واحدة)، ينزل من `11` إلى `10` (ولسه بيتوقع `Taken`!)؛ فلما يدخل الـ Loop تاني بيتوقع صح فورًا ويرجع لـ `11` ← غلطة واحدة فقط = دقة **`90%`**!',
        '**ملاحظة صحة البرنامج:** لو اتنين Branch اشتركوا في نفس الـ index بالصدفة في الـ BHT (**Aliasing**)، ده ممكن يقلل الدقة شوية لكن **مستحيل يبوّظ صحة النتيجة** لأن التوقع مجرد Hint والهاردوير بيتحقق دايمًا ويعمل Flush لو غلط!',
      ],
    },
    {
      kind: 'interactive',
      id: 'c408-sim',
      variant: 'branch-predictor-sim',
      title: 'Interactive Dynamic Branch Predictor Lab (1-Bit vs. 2-Bit FSM + P&H Ex 4.16)',
      subtitle: 'Step through the 10-iteration loop (80% vs 90%) and P&H Ex 4.16 (T, NT, T, T, NT) to watch state transitions live',
    },

    /* ==================== PART 4: DELAYED BRANCH, BTB & ADVANCED PREDICTORS ==================== */
    {
      kind: 'concept',
      id: 'c408-delayed-adv',
      badge: '§4.8 · pp. 322–324 (Fig. 4.64)',
      title: 'Delayed Branch (MIPS), Branch Target Buffer (BTB) & Correlating/Tournament',
      titleEn: 'Delayed Branch, Branch Target Buffer & Advanced Predictors',
      intuition:
        'حتى لو توقعنا صح إن الـ Branch هيبقى Taken، لسه محتاجين نعرف **العنوان الهدف** (`Target Address`) في مرحلة `IF` عشان نجلب منه فورًا بدون دورة ضايعة — وهنا بتيجي 3 تقنيات ختامية في §4.8:',
      points: [
        '**1. Branch Target Buffer (BTB):** كاش صغير متفهرس بعنوان الـ Branch ومخزّن فيه الـ **Target PC** (مع Tag). لو الـ Predictor قال Taken والـ BTB فيه Target ← نقدر نجلب من الهدف في الدورة التالية مباشرة بـ **`0-cycle penalty`**!',
        '**2. Delayed Branch (معمارية MIPS الكلاسيكية — Fig. 4.64):** التعليمة الموجودة مباشرة بعد `beq` (في الـ **Branch Delay Slot**) **تُنفذ دائمًا** سواء القفزة حصلت أو لأ! الـ Compiler يملأ الخانة بـ 3 استراتيجيات مرتبة بالأفضلية: **(a) من قبل الـ Branch** (الأفضل على الإطلاق — تعليمة مستقلة تنفذ دائمًا)، **(b) من الـ Target** (مناسبة للـ Loops بشرط متبوّظش حاجة لو ما قفزش)، **(c) من الـ Fall-Through** (لو الاحتمال الأكبر عدم القفز). *(فقدت شعبيتها في الـ Deep/Superscalar Pipelines لصالح Dynamic Prediction).*',
        '**3. Correlating & Tournament Predictors (p. 324):** الـ **Correlating Predictor** يدمج تاريخ الـ Branch المحلي مع التاريخ العالمي لآخر Branches اتنفذوا؛ والـ **Tournament Predictor** يشغّل متنبّئين (محلي + عالمي) مع **Selector** يختار تلقائيًا الأدق لكل Branch!',
      ],
    },

    /* ==================== WORKED EXAMPLES ==================== */
    {
      kind: 'example',
      id: 'c408-examples',
      title: 'Worked Example 1: P&H Ex 4.16 — 1-Bit vs. 2-Bit Predictor on (T, NT, T, T, NT)',
      source: 'P&H 5th Ed — Exercise 4.16 (p. 366)',
      prompt:
        'A branch executes with the repeating pattern **`T, NT, T, T, NT`** (5 outcomes per cycle). Compare the steady-state prediction accuracy of: (a) Always Taken, (b) Always Not Taken, (c) 1-Bit BHT (starting at NT), and (d) 2-Bit Saturating Counter (starting at `00` Strong NT).',
      steps: [
        {
          title: 'Parts (a) & (b): Static Always-Taken vs. Always-Not-Taken',
          detail: 'في كل 5 مرات: النمط فيه `3 T` و `2 NT`. إذن **Always Taken = `3/5 = 60%`**، و **Always Not Taken = `2/5 = 40%`**.',
        },
        {
          title: 'Part (c): 1-Bit Predictor (Steady-State = Only 20%!)',
          detail:
            'الـ 1-Bit بيتوقع دايمًا نفس نتيجة المرة اللي فاتت مباشرة:\n• `T` (prev `NT` → predicts `NT` ✗) | `NT` (prev `T` → predicts `T` ✗) | `T` (prev `NT` → predicts `NT` ✗) | `T` (prev `T` → predicts `T` **✓**) | `NT` (prev `T` → predicts `T` ✗).\nينجح مرة واحدة فقط من كل 5 ← دقة **`1/5 = 20%`** (أسوأ حتى من التخمين الثابت!).',
        },
        {
          title: 'Part (d): 2-Bit Saturating Counter Starting at 00 (Steady-State = 60%!)',
          detail: 'نتتبع الحالات (`00/01 = NT`, `10/11 = T`) عبر دورتين حتى نصل للـ Steady State:',
          table: {
            headers: ['Cycle / Step', 'Actual', 'State Before', 'Predicts', 'Hit?', 'State After'],
            rows: [
              ['Cycle 1 (Warmup): 1..5', 'T, NT, T, T, NT', '00 → 01 → 00 → 01 → 10', 'NT, NT, NT, NT, T', '1/5 (20%)', 'Ends at 01'],
              ['Cycle 2: 1..5', 'T, NT, T, T, NT', '01 → 10 → 01 → 10 → 11', 'NT, T, NT, T, T', '1/5 (20%)', 'Ends at 10!'],
              ['Cycle 3+ (Steady): #1', 'T', '10 (Weak T)', 'T', '✓', '11 (Strong T)'],
              ['Cycle 3+ (Steady): #2', 'NT', '11 (Strong T)', 'T', '✗', '10 (Weak T)'],
              ['Cycle 3+ (Steady): #3', 'T', '10 (Weak T)', 'T', '✓', '11 (Strong T)'],
              ['Cycle 3+ (Steady): #4', 'T', '11 (Strong T)', 'T', '✓', '11 (Strong T)'],
              ['Cycle 3+ (Steady): #5', 'NT', '11 (Strong T)', 'T', '✗', '10 (Weak T)'],
            ],
          },
        },
      ],
      final: 'Always Taken = **60%** · Always NT = **40%** · 1-Bit = **20%** · 2-Bit Steady-State = **60%** (`3/5` — يثبت بين `10` و `11`!).',
      verify: 'جرّب بنفسك في الـ **Interactive Branch Predictor Lab** فوق بالضغط على زر `P&H Ex 4.16` وشاهد التذبذب بين `10` و `11`!',
    },
    {
      kind: 'example',
      title: 'Worked Example 2: Choosing the Optimal Predictor (P&H §4.8 Check Yourself, p. 324)',
      source: 'P&H §4.8 Check Yourself (pp. 324–325)',
      prompt:
        'Compare three branch predictors — **Predict Not Taken**, **Predict Taken**, and **Dynamic Predictor (90% accuracy)** — assuming 0 penalty when correct and 2-cycle penalty when wrong. Which is best for a branch taken: (1) 5% of the time, (2) 95% of the time, (3) 70% of the time?',
      steps: [
        {
          title: 'Compare Accuracy of Each Scheme on All 3 Branches',
          detail: 'أعلى دقة = أقل عقوبة (`Penalty = (1 - Accuracy) × 2 cycles`):',
          table: {
            headers: ['Branch Taken Freq', 'Predict Not Taken', 'Predict Taken', 'Dynamic (90%)', 'Winner'],
            rows: [
              ['1) 5% Taken', '**95%** (0.10 cyc)', '5% (1.90 cyc)', '90% (0.20 cyc)', '**Predict Not Taken**'],
              ['2) 95% Taken', '5% (1.90 cyc)', '**95%** (0.10 cyc)', '90% (0.20 cyc)', '**Predict Taken**'],
              ['3) 70% Taken', '30% (1.40 cyc)', '70% (0.60 cyc)', '**90%** (0.20 cyc)', '**Dynamic Predictor**'],
            ],
          },
        },
      ],
      final: '(1) Predict Not Taken (95%) · (2) Predict Taken (95%) · (3) Dynamic Predictor (90%).',
    },
    {
      kind: 'check',
      question: 'Why does a 1-Bit branch predictor achieve only 80% accuracy on a loop branch that is taken 9 times and not taken 1 time (90% taken), while a 2-Bit predictor achieves 90%?',
      answer: 'لأن الـ 1-Bit بيقلب توقعه لـ `NT` عند خروج اللوب (غلطة 1)، فيغلط **مرة تانية** عند دخول نفس اللوب في المرة التالية (`8/10 = 80%`). أما الـ 2-Bit فينزل من `11` إلى `10` (ولسه يتوقع `T`)، فيغلط مرة واحدة بس عند الخروج (`9/10 = 90%`).',
      hint: 'تتبع حالة الـ Predictor عند الخروج من اللوب ثم أول لفة عند إعادة الدخول.',
    },
  ],
  keyTakeaways: [
    'نقل `Branch Adder` + مقارن المساواة (`XOR/OR`) إلى مرحلة **`ID`** يقلل عقوبة الـ Taken Branch من **3 cycles إلى 1 cycle** باستخدام **`IF.Flush`**.',
    'الجانب الخفي لنقل `beq` لـ `ID`: أي تعليمة ALU قبل `beq` مباشرة تفرض `1 stall`، وأي `lw` قبل `beq` مباشرة تفرض `2 stalls`!',
    'الـ **1-Bit BHT** يغلط مرتين في كل Loop (80% على 10 لفات)، بينما **2-Bit Saturating Counter (Fig. 4.63)** يتطلب غلطتين متتاليتين لعكس التوقع فيحقق `90%`.',
    'الـ **BTB** يخزن Target PC للوصول لـ 0 عقوبة عند التوقع الصحيح؛ والـ **Delayed Branch (Fig. 4.64)** يملأ الـ Delay Slot من: (a) قبل الفرع، (b) الـ Target، أو (c) الـ Fall-through.',
  ],
  quiz: [
    {
      id: 'c4-08-q1',
      topic: 'ch4-control-hazards',
      difficulty: 'easy',
      type: 'mcq',
      prompt: 'Moving the branch target adder and register equality comparator from MEM/EX into the **ID** stage reduces the taken-branch flush penalty in a 5-stage MIPS pipeline from:',
      options: [
        '4 cycles to 2 cycles',
        '3 cycles to 1 cycle (via IF.Flush)',
        '2 cycles to 0 cycles without any BTB',
        '5 cycles to 3 cycles',
      ],
      answer: '3 cycles to 1 cycle (via IF.Flush)',
      explanation: 'عند حسم `beq` في `ID` تكون تعليمة واحدة فقط قد دخلت `IF`، فيتم مسحها بإشارة `IF.Flush` وتنزل العقوبة من 3 دورات إلى دورة واحدة.',
      source: 'P&H §4.8 p. 318',
    },
    {
      id: 'c4-08-q2',
      topic: 'ch4-control-hazards',
      difficulty: 'exam',
      type: 'numeric',
      prompt: 'In a 5-stage pipeline with **early branch resolution in ID** (and forwarding to ID), how many stall cycles are required between `lw $1, 0($2)` and an immediately following `beq $1, $3, Target`?',
      answer: 2,
      tolerance: 0,
      unit: 'cycles',
      expectFormat: 'decimal',
      diagnoseWrong: [
        { value: 1, message: '`1 stall` ده لما `beq` بتتحسم في `EX` أو لما تكون تعليمة `add` قبل `beq`! هنا `lw` بتجهز بعد `MEM` (`CC4`) و `beq` محتاجاها في `ID` (`CC3`) ← لازم **`2 stalls`**!' },
        { value: 0, message: 'مستحيل `0 stalls`! بيانات `lw` لسه متقرأتش من الذاكرة وقت ما `beq` في `ID`.' },
      ],
      explanation: 'لأن `lw` تخرج بياناتها نهاية `MEM` (`CC4`) و `beq` تحتاجها في `ID` (`CC3`)، فلازم تتأخر `beq` دورتين (`CC3` و `CC4`) ثم تقرأ `$1` في `CC5`.',
      source: 'P&H §4.8 p. 320',
    },
    {
      id: 'c4-08-q3',
      topic: 'ch4-control-hazards',
      difficulty: 'exam',
      type: 'numeric',
      prompt: 'P&H Ex 4.16: A branch follows the repeating pattern `T, NT, T, T, NT`. What is the **steady-state** prediction accuracy (in `%`) of a **2-bit saturating counter** branch predictor?',
      answer: 60,
      tolerance: 0.5,
      unit: '%',
      expectFormat: 'percent',
      diagnoseWrong: [
        { value: 20, message: '`20%` هي دقة الـ **1-Bit** أو دقة أول دورة Warmup! في الـ Steady State يثبت الـ 2-Bit بين `10` و `11` ويصيب 3 من 5 = **`60%`**!' },
        { value: 80, message: 'النمط فيه `3 T` و `2 NT`، وبما إن الـ 2-Bit يفضل في حالتي `T` (`10`/`11`) فبيصيب الـ 3 مرات `T` فقط = `3/5 = 60%`.' },
      ],
      explanation: 'بعد دورة التسخين، يثبت الـ 2-Bit بين `10 (Weak T)` و `11 (Strong T)` فيتوقع `T` دائمًا ويحقق `3/5 = 60%`.',
      source: 'P&H Ex 4.16',
    },
    {
      id: 'c4-08-q4',
      topic: 'ch4-control-hazards',
      difficulty: 'medium',
      type: 'mcq',
      prompt: 'In Delayed Branch scheduling (P&H Fig. 4.64), which of the three strategies is ALWAYS preferred when a valid instruction is available?',
      options: [
        'Filling the delay slot from the branch target',
        'Filling the delay slot from the not-taken fall-through path',
        'Filling the delay slot with an independent instruction from BEFORE the branch',
        'Always inserting a hardware nop into the delay slot',
      ],
      answer: 'Filling the delay slot with an independent instruction from BEFORE the branch',
      explanation: 'الاستراتيجية (a) نقل تعليمة مستقلة من **قبل الـ Branch** هي الأفضل لأنها تعليمة مفيدة بتتنفذ دائمًا سواء القفزة حصلت أم لأ بدون أي عمل ضائع!',
      source: 'P&H §4.8 Fig. 4.64',
    },
    {
      id: 'c4-08-q5',
      topic: 'ch4-control-hazards',
      difficulty: 'medium',
      type: 'mcq',
      prompt: 'What is the specific hardware purpose of a **Branch Target Buffer (BTB)** compared to a simple 2-bit Branch History Table?',
      options: [
        'It eliminates arithmetic overflow exceptions in EX',
        'It caches the branch destination PC so a predicted-taken branch can fetch its target immediately in IF with 0-cycle penalty',
        'It replaces the Register File during branch comparisons',
        'It forces every branch to execute in the MEM stage',
      ],
      answer: 'It caches the branch destination PC so a predicted-taken branch can fetch its target immediately in IF with 0-cycle penalty',
      explanation: 'الـ BHT يخبرنا فقط هل نقفز أم لأ، أما الـ **BTB** فيخزّن عنوان القفز نفسه عشان نقدر نجلب من الهدف فورًا في المرحلة التالية بـ 0 عقوبة.',
      source: 'P&H §4.8 p. 324',
    },
    {
      id: 'c4-08-q6',
      topic: 'ch4-control-hazards',
      difficulty: 'easy',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'False',
      prompt: 'If two different branch instructions share the same lower address bits and collide (alias) in a Branch Prediction Buffer, the processor will compute the wrong program output.',
      explanation: 'خطأ! الـ Aliasing في الـ BHT قد يقلل دقة التوقع (أداء أبطأ قليلًا) لكنه **لا يؤثر أبدًا على صحة التنفيذ** لأن المعالج يتحقق دائمًا من الشرط الفعلي ويعمل Flush عند الخطأ.',
      source: 'P&H §4.8 p. 321',
    },
    {
      id: 'c4-08-q7',
      topic: 'ch4-control-hazards',
      difficulty: 'easy',
      type: 'truefalse',
      options: ['True', 'False'],
      answer: 'True',
      prompt: 'A **Tournament Branch Predictor** maintains multiple predictors (e.g., local and global) and uses a selector mechanism to choose whichever predictor has been more accurate for each branch.',
      explanation: 'صحيح! هذا هو تعريف الـ Tournament Predictor في P&H §4.8 صـ 324.',
      source: 'P&H §4.8 p. 324',
    },
  ],
}
