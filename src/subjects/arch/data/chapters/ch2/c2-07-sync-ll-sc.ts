import type { Lesson } from '../../../types'

export const lessonC207: Lesson = {
  id: 'c2-07-sync-ll-sc',
  chapter: 2,
  order: 7,
  title: 'Parallelism & Synchronization: Atomic ll / sc',
  titleEn: 'Parallelism & Synchronization: Atomic ll / sc',
  summary:
    'أهم درس للميدترم (18 من 22 درجة في Midterm Nov 2026!): ليه `lw + add + sw` بتبوظ بسبب الـ Data Race والـ Lost Update، إزاي هاردوير MIPS بيحلها بـ Load Linked (`ll`) و Store Conditional (`sc`) والـ Reservation، ليه الـ Uniprocessor Multi-Process محتاج نفس الكود بالضبط بسبب الـ Context Switch، والحل المتسلسل الكامل لـ Midterm Nov 2026 (Q1a → Q1b → Q2 → Q3).',
  minutes: 30,
  difficulty: 'exam',
  topic: 'ch2-sync',
  sections: [
    { section: '§2.11', pages: 'pp. 121–123', note: 'Parallelism and Instructions: Synchronization (ll/sc + Uniprocessor Elaboration p. 122)' },
  ],
  examBadges: ['Midterm Nov 2026 Q1a', 'Midterm Nov 2026 Q1b', 'Midterm Nov 2026 Q2', 'Midterm Nov 2026 Q3'],
  anchors: [
    { id: 'data-race', label: 'Why lw + sw Fails (Data Race)' },
    { id: 'll-sc-hw', label: 'Hardware ll & sc Mechanism' },
    { id: 'spin-lock', label: 'Atomic Swap & Spin Lock' },
    { id: 'uniprocessor-proof', label: 'Midterm Nov 2026 Q1b (Uniprocessor)' },
    { id: 'nov-2026-chain', label: 'Full Midterm Nov 2026 Chain (Q1–Q3)' },
  ],
  blocks: [
    {
      kind: 'concept',
      id: 'data-race',
      badge: '§2.11 · Concurrency Bug',
      title: 'Why Ordinary lw + add + sw Fails (Data Race / Lost Update)',
      titleEn: 'Why Ordinary Read-Modify-Write Fails Under Concurrency',
      intuition:
        'تخيل إن `A[2] = 10` في الذاكرة المشتركة على نظام **Multicore**. Core 1 عايز يجمع `5` على `A[2]`، و Core 2 في نفس اللحظة عايز يجمع `7` على `A[2]`. النتيجة الصح لازم تكون `10 + 5 + 7 = 22` — لكن لو الاثنين استخدموا `lw`/`sw` العادية، واحد فيهم هيمسح شغل التاني!',
      points: [
        'العملية مش خطوة واحدة؛ هي 3 تعليمات منفصلة: قراءة (`lw`) ← جمع (`add`) ← كتابة (`sw`).',
        'لو Core 1 و Core 2 قرأوا القيمة القديمة (`10`) قبل ما أي واحد فيهم يكتب، كل واحد هيحسب على `10` ويكتب فوق التاني!',
        'المشكلة دي اسمها **Data Race** (سباق بيانات) ونتيجتها **Lost Update** (تحديث ضايع): القيمة النهائية في الذاكرة بتطلع `15` أو `17` بدل `22` — ودي من أخطر الكوارث في البرمجة المتوازية.',
      ],
    },
    {
      kind: 'table',
      title: 'Step-by-Step Trace of a Lost Update Between Core 1 & Core 2 (Initial A[2] = 10)',
      headers: ['Time', 'Core 1 (adds +5)', 'Core 2 (adds +7)', 'Memory Value A[2]'],
      ltrColumns: [0, 1, 2, 3],
      rows: [
        ['t = 0', '—', '—', '`10`'],
        ['t = 1', '`lw $t0, 8($9)` -> reads `10`', '—', '`10`'],
        ['t = 2', '`addi $t0, $t0, 5` -> `$t0 = 15`', '`lw $t0, 8($9)` -> also reads `10`!', '`10`'],
        ['t = 3', '`sw $t0, 8($9)` -> writes `15`', '`addi $t0, $t0, 7` -> `$t0 = 17`', '`15`'],
        ['t = 4', 'Done (assumes success)', '`sw $t0, 8($9)` -> overwrites `15` with `17`!', '**`17` (WRONG! Expected `22`)**'],
      ],
      note: 'الـ `+5` بتاعة Core 1 اختفت تمامًا (**Lost Update**) لأن عملية القراءة-التعديل-الكتابة مكانتش **Atomic Read-Modify-Write** (عملية ذرية)!',
    },
    {
      kind: 'concept',
      id: 'll-sc-hw',
      badge: '§2.11 · Hardware Sync',
      title: 'MIPS Atomic Pair: Load Linked (ll) & Store Conditional (sc)',
      titleEn: 'Load Linked (ll) & Store Conditional (sc)',
      intuition:
        'بدل ما MIPS يعمل تعليمة ضخمة ومعقدة تنفذ **Atomic Read-Modify-Write** في ضربة واحدة (تكسر بساطة RISC)، عمل زوج تعليمات ذكي: **Load Linked (`ll`)** بتحط «عين مراقبة» (**Reservation**) على العنوان في الذاكرة، و **Store Conditional (`sc`)** مش بترضى تكتب غير لو مفيش أي حد لمس العنوان من ساعة الـ `ll`!',
      points: [
        '**`Load Linked (ll)` — `ll $rt, offset($rs)`** (**I-format**, **`Opcode = 48`**): بتقرأ الكلمة من `Memory[$rs + offset]` في `$rt` زي `lw` بالضبط، **وزيادة عليها** بتسجل **Reservation** (حجز مراقبة) على العنوان ده في سجل هاردويري داخلي (Link/Reservation Register).',
        '**`Store Conditional (sc)` — `sc $rt, offset($rs)`** (**I-format**, **`Opcode = 56`**): بتسأل الهاردوير «هل الـ **Reservation** لسه سليم؟»:\n  • لو **محدش عدّل العنوان ومفيش Exception / Context Switch حصل**: بتكتب قيمة `$rt` في الذاكرة، ثم **بتكتب `1` جوه `$rt`** (علامة نجاح).\n  • لو **أي Core تاني عدّل نفس العنوان، أو حصل Interrupt / Context Switch**: بتلغي الكتابة تمامًا (الذاكرة مش بتتغير!)، و**بتكتب `0` جوه `$rt`** (علامة فشل).',
        'بعد `sc` بنحط فورًا **`beq $rt, $zero, again`** عشان لو `sc` فشلت (`$rt == 0`) نرجع لـ `ll` ونقرأ القيمة الجديدة المحدَّثة ونحاول تاني!',
      ],
      keyTerms: [
        { term: 'Load Linked (ll, op = 48)', meaning: 'يقرأ الكلمة ويبدأ **Reservation** (حجز المراقبة) على عنوانها (`Opcode = 48 = 110000`).', example: 'll $t0, 8($9)' },
        { term: 'Store Conditional (sc, op = 56)', meaning: 'يكتب فقط لو الـ **Reservation** سليم، ويستبدل `$rt` بـ `1` (نجح) أو `0` (فشل) (`Opcode = 56 = 111000`).', example: 'sc $t0, 8($9)' },
        { term: 'Atomic Read-Modify-Write', meaning: 'العملية إما تتم بالكامل بدون **Data Race**، أو متأثرش في الذاكرة وتُعاد تلقائيًا عبر الـ retry loop.' },
      ],
    },
    {
      kind: 'diagram',
      variant: 'll-sc-timeline',
      title: 'Timeline of Atomic ll / sc Execution Under Contention',
      caption: 'شاهد مسار التنفيذ في الرسمة (`ll $t1, 0($s1)` → تدخل Core 2 أو Context Switch يلغي الـ **Reservation** → فشل `sc $t0, 0($s1)` وإرجاع `$t0 = 0` → إعادة المحاولة عبر `beq` حتى تنجح `ll → sc` وترجع `$t0 = 1`).',
    },
    {
      kind: 'table',
      title: 'Cycle-by-Cycle Contention & Retry Trace on A[2] = 10 (Core 1: +5, Core 2: +7)',
      headers: ['Step', 'Core 1 (+5 with ll/sc)', 'Core 2 (+7 with ll/sc)', 'Core 1 Res', 'A[2]'],
      ltrColumns: [0, 1, 2, 3, 4],
      rows: [
        ['t = 1', '`ll $t0, 8($9)` → reads `10`', '—', 'Valid (1)', '`10`'],
        ['t = 2', '`addi $t0, $t0, 5` → `$t0 = 15`', '`ll $t0, 8($9)` → reads `10`', 'Valid (1)', '`10`'],
        ['t = 3', '—', '`addi` → `17`, `sc` SUCCEEDS (`$t0 = 1`)', '**Cleared (0)!**', '`17`'],
        ['t = 4', '`sc $t0, 8($9)` FAILS → `$t0 = 0`', 'Done', 'Cleared (0)', '`17`'],
        ['t = 5', '`beq $t0, $0, again` → retries `ll` (`17`)', '—', 'Valid (1)', '`17`'],
        ['t = 6', '`addi` → `22`, `sc` SUCCEEDS (`$t0 = 1`)', '—', 'Valid (1)', '**`22` ✓**'],
      ],
      note: 'على عكس `lw`/`sw` العادية (اللي ضيّعت `+5` وطلعت `17`), آلية `ll`/`sc` اكتشفت تعديل Core 2، ألغت الـ **Reservation**، وأجبرت Core 1 يعيد القراءة من `17` ليوصل للنتيجة الصحيحة `22`!',
    },
    {
      kind: 'callout',
      tone: 'trap',
      title: 'Fatal ll/sc Coding Traps: Label Placement, Clobbering $rt & Register-Only Rule (P&H p. 123)',
      body: 'تذكر إن **Store Conditional (`sc $t0, 8($9)`)** **بتدمّر القيمة اللي جوه `$t0`** وبتكتب مكانها `1` أو `0`!',
      items: [
        '**1. مكان الـ Label `again:`**: لازم يكون عند **`ll`** مش عند `add`! لأن لو `sc` فشلت، `$t0` بقى `0` والـ **Reservation** اتلغى — فلو رجعت عند `add` هتجمع `0 + $12` بدل القيمة الجديدة من الذاكرة وهتفشل تاني أو تبوّظ الذاكرة!',
        '**2. حماية القيمة المراد تبديلها**: في الـ Atomic Swap (لو بتبدّل `$s4` مع الذاكرة)، لازم تنسخ `$s4` في مؤقت زي `$t0` (`add $t0, $zero, $s4`) قبل `sc $t0, 0($s1)` عشان `sc` تمسح `$t0` مش `$s4`!',
        '**3. قاعدة الأمان بين `ll` و `sc` (P&H p. 123)**: اجعل التعليمات بين `ll` و `sc` **register-to-register فقط** (وأقصر ما يمكن) — تجنّب أي load/store أو system call بينهما لأن أي Exception أو طرد من الـ Cache (Cache Eviction) بيلغي الـ **Reservation** وممكن يسبب **Livelock** لا ينتهي.',
      ],
    },
    {
      kind: 'bridge',
      id: 'spin-lock',
      title: 'Classic Textbook Patterns (P&H §2.11, p. 122): Atomic Swap & Spin Lock',
      subtitle: 'Building a Spin Lock to protect any Critical Section using ll / sc (0 = unlocked, 1 = locked)',
      leftLabel: 'C / Concept',
      rightLabel: 'MIPS Assembly',
      rows: [
        {
          c: '// Atomic Swap:\n// swap(*s1, $s4)',
          mips: [
            'try: add $t0, $zero, $s4  # copy new value into temp $t0',
            '     ll  $t1, 0($s1)      # load old value into $t1 + set reservation',
            '     sc  $t0, 0($s1)      # try atomic store; $t0 = 1 (ok) or 0 (fail)',
            '     beq $t0, $zero, try  # if failed, retry from start (reload $t0!)',
            '     add $s4, $zero, $t1  # return old value in $s4',
          ],
          note: 'لاحظ إن `add $t0, $zero, $s4` موجودة **جوه اللوب** عشان لو `sc` صفّرت `$t0`، نرجع ننسخ `$s4` من تاني قبل المحاولة التالية!',
        },
        {
          c: '// Spin Lock Acquire\nwhile (lock == 1);\nlock = 1;\n/* Critical Section */\nlock = 0; // Release',
          mips: [
            '      addi $t0, $zero, 1     # value 1 = locked',
            'again: ll  $t1, 0($s1)       # read lock state + set reservation',
            '      bne  $t1, $zero, again # if already locked (1), spin and retry',
            '      add  $t2, $zero, $t0   # prepare 1 to store',
            '      sc   $t2, 0($s1)       # try to acquire lock atomically',
            '      beq  $t2, $zero, again # if another core won, retry',
            '      # ... Critical Section ...',
            '      sw   $zero, 0($s1)     # release lock with ordinary sw',
          ],
          note: 'فك الـ **Spin Lock** (Release) مش محتاج `ll`/`sc` — مجرد `sw $zero, 0($s1)` لأن صاحب القفل وحده هو اللي بيفكه.',
        },
      ],
    },
    {
      kind: 'callout',
      id: 'uniprocessor-proof',
      tone: 'exam',
      title: 'Midterm Nov 2026 Q1(b): Multicore vs Uniprocessor Multi-Process',
      body: 'نص السؤال في الامتحان: *"If the system is not multicore, but the program is multi-processes, would the implementation be different? Justify your answer."* — والإجابة القاطعة من P&H §2.11 (صـ 122 Elaboration):',
      items: [
        '**الإجابة: لا (NO)! هنستخدم نفس كود `ll` / `sc` بالضبط بدون أي تغيير!**',
        '**السبب الأول (الخطر ما زال موجودًا)**: حتى على معالج **Uniprocessor** (أحادي النواة)، لما يكون البرنامج **Multi-Process** (أو Multi-Threaded) بيتشارك نفس الذاكرة (`A[2]`)، نظام التشغيل (OS Scheduler) ممكن يعمل **Context Switch** (بسبب Timer Interrupt) في اللحظة اللي بين `lw` و `sw`!',
        '**تتبع الكارثة على Uniprocessor**: Process 1 تعمل `lw` وتقرأ `10` ← يحصل Interrupt و **Context Switch** فيدخل Process 2 يقرأ `10` ويجمع ويكتب `17` ← يرجع Process 1 يكمل `add` و `sw` فيكتب `15` ويمسح شغل Process 2! نفس الـ **Lost Update** و **Data Race** بالضبط!',
        '**السبب الثاني (حماية الهاردوير — P&H p. 122)**: هاردوير MIPS مصمم إن **أي Exception أو Interrupt أو Context Switch بيلغي الـ Reservation بتاع `ll` تلقائيًا**! فـ Process 1 لما يرجع ينفذ `sc` هيلاقيها رجّعت `0` ورفضت الكتابة، فيرجع لـ `again:` ويقرأ القيمة المحدّثة (`17`) ويجمع صح (`22`)!',
      ],
    },
    {
      kind: 'code',
      language: 'mips',
      title: 'Try It Yourself in the Lab: Midterm Nov 2026 Q1(a) Atomic Update (With Contention!)',
      caption: 'جرّب الكود في الـ MIPS Lab مرة عادي ومرة بتفعيل Contention وشوف `A[2]` يتحدث من `40` إلى `55` و `sc` ترجع `0` وترجع لـ `again:` تلقائيًا!',
      tryInLab: true,
      code: `# Sample Lab setup: A[2] at 0x10010008 = 40, $12 = 15 (expected final A[2] = 55)
       lui  $9, 0x1001         # $9 = &A[0] = 0x10010000
       addi $t1, $zero, 40
       sw   $t1, 8($9)         # A[2] = 40
       addi $12, $zero, 15     # value to add = 15

# --- Midterm Nov 2026 Q1(a) Atomic Solution ---
again: ll   $t0, 8($9)         # $t0 ($8) = A[2] + set reservation (offset = 2*4 = 8)
       add  $t0, $t0, $12      # $t0 = A[2] + $12
       sc   $t0, 8($9)         # try atomic store to A[2]; $t0 = 1 (ok) or 0 (fail)
       beq  $t0, $zero, again  # if sc failed ($t0 == 0), retry from ll`,
    },
    {
      kind: 'example',
      id: 'nov-2026-chain',
      title: 'Complete Chained Solution: Midterm Nov 2026 (Q1a → Q1b → Q2 → Q3 — 18/22 Marks)',
      source: 'Midterm Nov 14, 2026 (Q1–Q3)',
      prompt:
        'A shared array of 32-bit words `A` has its base address in register `$9`. We want to modify the **3rd element** of the array by adding the content of register `$12`.\n• **Q1(a)**: Write the correct MIPS assembly code for a **Multicore** system.\n• **Q1(b)**: If the system is **Uniprocessor** (not multicore), but the program is **Multi-Process**, would the implementation be different? Justify your answer.\n• **Q2**: Write the equivalent C program and clearly specify the variable-to-register mapping.\n• **Q3**: Encode all instructions into MIPS machine code (assuming the code starts at `0x00400000`).',
      steps: [
        {
          title: 'Q1(a): Atomic MIPS Code for the 3rd Element (A[2] -> Offset = 8)',
          detail:
            'انتبه: في C والـ Arrays الترقيم بيبدأ من 0، فالعنصر الأول `A[0]` (**Offset** `0`)، الثاني `A[1]` (`4`)، **الثالث `A[2]` (`2 × 4 = 8`)**! نستخدم `$t0` (`$8`) كـ register مؤقت مع **Load Linked (`ll`)** و **Store Conditional (`sc`)**:',
          language: 'mips',
          code: `again: ll   $t0, 8($9)         # 0x00400000
       add  $t0, $t0, $12      # 0x00400004
       sc   $t0, 8($9)         # 0x00400008
       beq  $t0, $zero, again  # 0x0040000C`,
        },
        {
          title: 'Q1(b): Uniprocessor + Multi-Process Justification',
          detail:
            '**لا يختلف الكود (Same implementation)!** على نظام **Uniprocessor** مع برنامج **Multi-Process**، يمكن لـ OS Scheduler عمل **Context Switch** بين `lw` و `sw` فتتداخل عملية أخرى وتعدّل `A[2]` (**Data Race** / **Lost Update**). وطبقًا لـ P&H صـ 122، أي Interrupt/Exception/**Context Switch** يلغي الـ **Reservation** بتاع `ll` في الهاردوير، فتعيد `sc` القيمة `0` وتُعيد المحاولة بأمان.',
        },
        {
          title: 'Q2: Equivalent C Program & Variable-to-Register Mapping',
          detail:
            'المصفوفة المشتركة `int A[]` الـ **Base Address** بتاعها `&A[0]` في `$9`، والقيمة المضافة `int val` في `$12`. دلاليًا الكود ينفذ **Atomic Read-Modify-Write** للعنصر `A[2]`:',
          language: 'c',
          code: `/* Register Mapping:
 * $9       -> base address of shared array int A[] (&A[0])
 * $12      -> int val (value to add)
 * $t0 ($8) -> temp holding A[2] + val, then sc status (1 = success, 0 = fail)
 */
#include <stdatomic.h>

void add_to_third(_Atomic int A[], int val) {
    atomic_fetch_add(&A[2], val);   // atomic equivalent of: A[2] = A[2] + val;
}
/* Or equivalently with a Mutex/Lock:
 * lock(&mtx);
 * A[2] = A[2] + val;
 * unlock(&mtx);
 */`,
        },
        {
          title: 'Q3: Full Machine Code Encoding (Decimal Fields + Binary + Hex)',
          detail:
            'تذكر: `$t0 = $8`, `$zero = $0`, **`ll` لها `Opcode = 48 (110000)`**, **`sc` لها `Opcode = 56 (111000)`**, `add` لها `Opcode = 0, Funct = 32`. وفي `beq` عند `0x0040000C`: `PC + 4 = 0x00400010`، والـ **Branch Target Address** `again = 0x00400000` ← `imm = (0 - 16)/4 = -4 = 0xFFFC`!',
          table: {
            headers: ['Address', 'Instruction', 'Fields (Decimal)', 'Binary (32-bit)', 'Hex'],
            rows: [
              ['0x00400000', 'll $8, 8($9)', 'op=48, rs=9, rt=8, imm=8', '110000 01001 01000 0000000000001000', '0xC1280008'],
              ['0x00400004', 'add $8, $8, $12', 'op=0, rs=8, rt=12, rd=8, sh=0, fn=32', '000000 01000 01100 01000 00000 100000', '0x010C4020'],
              ['0x00400008', 'sc $8, 8($9)', 'op=56, rs=9, rt=8, imm=8', '111000 01001 01000 0000000000001000', '0xE1280008'],
              ['0x0040000C', 'beq $8, $0, again', 'op=4, rs=8, rt=0, imm=-4 (0xFFFC)', '000100 01000 00000 1111111111111100', '0x1100FFFC'],
            ],
          },
        },
      ],
      final:
        'الأربعة أكواد الذهبية لـ Midterm Nov 2026 Q3: `ll → 0xC1280008`، `add → 0x010C4020`، `sc → 0xE1280008`، `beq → 0x1100FFFC`.',
      verify:
        'تحقق من فرق `ll` و `sc`: الـ **Opcode** في `ll` هو `48` (`110000` ← أول nibble `C`) وفي `sc` هو `56` (`111000` ← أول nibble `E`)، وكل باقي الـ 26 بت متطابقين تمامًا (`1280008`)!',
      trap: 'أشهر 3 أخطاء ضيّعت درجات الطلبة في الامتحان ده: (1) كتابة **Offset** `12` بدل `8` للعنصر الثالث! (2) حساب `beq` offset يساوي `-3` بدل `-4`! (3) الإجابة «نعم يختلف» في Q1(b)!',
    },
    {
      kind: 'check',
      question: 'If Midterm Nov 2026 Q1(a) asked to atomically add `$12` to the **5th element** of the shared array (base in `$9`) instead of the 3rd element, what changes in the `ll`/`sc` assembly and hexadecimal machine code?',
      answer: 'العنصر الخامس هو `A[4]` ← إذن **Byte Offset** = `4 × 4 = 16` (`0x0010`). يصبح الكود `ll $8, 16($9)` (`0xC1280010`) و `sc $8, 16($9)` (`0xE1280010`)، أما `add` و `beq` فمش بيتغيروا خالص!',
      hint: 'العنصر رقم k في مصفوفة C بيكون 0-based index = `k - 1`، والـ Byte Offset = `(k - 1) × 4`.',
    },
  ],
  keyTakeaways: [
    'استخدام `lw` + `add` + `sw` على متغير مشترك يسبب **Data Race** / **Lost Update** على أنظمة **Multicore** وحتى على **Uniprocessor** مع **Multi-Process**.',
    '**Load Linked (`ll`, op=48)** تقرأ الكلمة وتسجل **Reservation** هاردويري على عنوانها؛ و **Store Conditional (`sc`, op=56)** تكتب فقط لو الـ **Reservation** سليم وترجّع `1` (نجح) أو `0` (فشل) داخل نفس الـ register `$rt`.',
    'دايمًا حط الـ label `again:` عند **`ll`** (مش `add`)، ولا تضع قيمة محتاج تحافظ عليها في `$rt` بتاعة `sc` بدون نسخها جوه اللوب.',
    'سؤال Midterm Nov 2026 Q1(b) الذهبي: الـ **Uniprocessor** + **Multi-Process** يحتاج **نفس كود `ll`/`sc`** لأن الـ **Context Switch** بين `lw` و `sw` يعمل نفس الـ **Data Race**، والهاردوير يلغي الـ **Reservation** عند أي Exception/Context Switch.',
    'Midterm Nov 2026 Q3 بالترتيب: `0xC1280008`، `0x010C4020`، `0xE1280008`، `0x1100FFFC`.',
  ],
  quiz: [
    {
      id: 'q-c2-07-1',
      topic: 'ch2-sync',
      difficulty: 'medium',
      type: 'mcq',
      prompt: 'Shared memory location `A[2]` initially holds `10`. Core 1 adds `+5` and Core 2 adds `+7` using ordinary `lw`, `add`, and `sw` instructions. If both cores execute `lw` before either executes `sw`, what final value ends up in `A[2]`?',
      options: [
        'Always 22 because hardware automatically serializes ordinary stores',
        '15 or 17 (Lost Update / Data Race — one update overwrites the other)',
        '10 because both stores cancel each other out',
        '0 due to integer overflow',
      ],
      answer: '15 or 17 (Lost Update / Data Race — one update overwrites the other)',
      explanation:
        'لأن كلاهما قرأ `10`، Core 1 يحسب `15` و Core 2 يحسب `17`. آخر واحد ينفذ `sw` يكتب فوق التاني فتصبح الذاكرة `15` أو `17` بدل `22` — وده تعريف الـ **Lost Update** الناتج عن **Data Race** لعدم وجود **Atomic Read-Modify-Write**.',
      source: 'P&H §2.11',
    },
    {
      id: 'q-c2-07-2',
      topic: 'ch2-sync',
      difficulty: 'exam',
      type: 'truefalse',
      prompt: 'On a uniprocessor (single-core) system running multiple processes that share memory, `ll` and `sc` are unnecessary and ordinary `lw`/`sw` instructions are sufficient because only one core exists.',
      options: ['True', 'False'],
      answer: 'False',
      explanation:
        '**False!** ده سؤال **Midterm Nov 2026 Q1(b)** (و P&H صـ 122). حتى على **Uniprocessor** مع **Multi-Process**، نظام التشغيل ممكن يعمل **Context Switch** بين `lw` و `sw` فتعدل العملية التانية الذاكرة ويحصل نفس الـ **Data Race** / **Lost Update**. ولذلك نستخدم نفس **Load Linked (`ll`)** / **Store Conditional (`sc`)** بالضبط لأن الهاردوير يلغي الـ **Reservation** عند أي Exception أو **Context Switch**.',
      source: 'Midterm Nov 2026 Q1(b)',
    },
    {
      id: 'q-c2-07-3',
      topic: 'ch2-sync',
      difficulty: 'exam',
      type: 'mcq',
      prompt: 'In the atomic sequence:\n`again: ll $t0, 8($9)`\n`add $t0, $t0, $12`\n`sc $t0, 8($9)`\n`beq $t0, $zero, again`\nWhat goes wrong if the programmer mistakenly places the `again:` label on the `add` instruction instead of the `ll` instruction?',
      options: [
        'The code runs faster because it avoids re-executing `ll` on every retry',
        'Nothing goes wrong because `sc` leaves `$t0` unchanged when it fails',
        'When `sc` fails, `$t0` has been overwritten with `0`, no new `ll` reservation is established, and the updated value in memory is never re-read',
        'The `beq` instruction becomes a forward branch instead of a backward branch',
      ],
      answer: 'When `sc` fails, `$t0` has been overwritten with `0`, no new `ll` reservation is established, and the updated value in memory is never re-read',
      explanation:
        'تعليمة **Store Conditional (`sc`)** تكتب `0` داخل `$t0` عند الفشل! فلو رجعت عند `add` بدل **Load Linked (`ll`)**، فأولًا ضاعت قيمة `A[2]` اللي قرأتها (`$t0` بقى `0`)، وثانيًا مفيش `ll` جديدة تعمل **Reservation** هاردويري ولا تقرأ التعديل اللي عمله الـ Core التاني.',
      source: 'Midterm Nov 2026 Q1(a)',
    },
    {
      id: 'q-c2-07-4',
      topic: 'ch2-sync',
      difficulty: 'easy',
      type: 'truefalse',
      prompt: 'In MIPS, `sc $t0, 8($9)` sets `$t0 = 1` if the conditional store succeeds atomically, and sets `$t0 = 0` if the store fails.',
      options: ['True', 'False'],
      answer: 'True',
      explanation:
        '**True!** تعليمة **Store Conditional (`sc`)** تكتب `1` لو الـ **Reservation** سليم والكتابة نجحت، و `0` لو فشلت. ولهذا نكتب بعدها `beq $t0, $zero, again` لنعيد المحاولة فقط إذا كانت النتيجة `0`.',
      source: 'P&H §2.11',
    },
    {
      id: 'q-c2-07-5',
      topic: 'ch2-sync',
      difficulty: 'exam',
      type: 'machinecode',
      prompt:
        'Midterm Nov 2026 Q3: Encode the Store Conditional instruction `sc $8, 8($9)` field-by-field and in 32-bit hexadecimal (recall `sc` has `op = 56`, whereas `ll` has `op = 48`).',
      answer: '0xE1280008',
      accept: ['0xE1280008', 'E1280008', '0xe1280008'],
      machineCode: {
        format: 'I',
        instruction: 'sc $8, 8($9)',
        fields: [
          { name: 'op', bits: 6, expectedDecimal: 56, hint: 'Opcode for sc = 56 (111000)' },
          { name: 'rs', bits: 5, expectedDecimal: 9, hint: 'Base register is $9' },
          { name: 'rt', bits: 5, expectedDecimal: 8, hint: 'Source/status register is $8 ($t0)' },
          { name: 'imm', bits: 16, expectedDecimal: 8, signed: true, hint: '3rd element A[2] -> offset = 2 * 4 = 8' },
        ],
        expectedHex: '0xE1280008',
      },
      explanation:
        '**Store Conditional (`sc`)** في **I-format**: **`Opcode = 56 (111000)`**، `rs = 9 (01001)`، `rt = 8 (01000)`، **`Offset = 8 (0000000000001000)`**. نجمع Nibbles: `1110 0001 0010 1000 0000 0000 0000 1000` = **`0xE1280008`** (لاحظ الفرق الوحيد عن `ll` `0xC1280008` هو أول nibble: `E` بدل `C`!).',
      source: 'Midterm Nov 2026 Q3',
    },
    {
      id: 'q-c2-07-6',
      topic: 'ch2-sync',
      difficulty: 'exam',
      type: 'machinecode',
      prompt:
        'Midterm Nov 2026 Q3: Encode the 4th instruction `beq $8, $0, again`, where `again` is at `0x00400000` and `beq` is at `0x0040000C` (`imm = -4`).',
      answer: '0x1100FFFC',
      accept: ['0x1100FFFC', '1100FFFC', '0x1100fffc'],
      machineCode: {
        format: 'I',
        instruction: 'beq $8, $0, -4',
        fields: [
          { name: 'op', bits: 6, expectedDecimal: 4, hint: 'Opcode for beq = 4' },
          { name: 'rs', bits: 5, expectedDecimal: 8, hint: '$8 is $t0' },
          { name: 'rt', bits: 5, expectedDecimal: 0, hint: '$0 is $zero' },
          { name: 'imm', bits: 16, expectedDecimal: -4, signed: true, hint: '(0x00400000 - 0x00400010) / 4 = -4 = 0xFFFC' },
        ],
        expectedHex: '0x1100FFFC',
      },
      explanation:
        'في **PC-Relative Addressing**: `PC + 4 = 0x00400010`، إذن `imm = (0x00400000 - 0x00400010)/4 = -4` (`0xFFFC` في 16-bit **Two’s Complement**). مع `op = 4`, `rs = 8`, `rt = 0` ← `0001 0001 0000 0000 1111 1111 1111 1100` = **`0x1100FFFC`**.',
      source: 'Midterm Nov 2026 Q3',
    },
    {
      id: 'q-c2-07-7',
      topic: 'ch2-sync',
      difficulty: 'exam',
      type: 'mips',
      prompt:
        'Midterm Nov 2026 Q1(a) Coding Challenge: Write atomic MIPS assembly code that adds the content of `$12` to the **3rd element** (`A[2]`) of a shared word array `A` whose base address is in `$9`, using `ll` and `sc` (do NOT use `lw` or `sw`). Your code is auto-graded under both normal execution and simulated contention (where the first `sc` fails).',
      answer: `again: ll   $t0, 8($9)
       add  $t0, $t0, $12
       sc   $t0, 8($9)
       beq  $t0, $zero, again`,
      modelAnswer: `again: ll   $t0, 8($9)         # load A[2] and set hardware reservation
       add  $t0, $t0, $12      # add $12 to A[2]
       sc   $t0, 8($9)         # conditionally store back to A[2]
       beq  $t0, $zero, again  # if sc failed ($t0 == 0), retry from ll`,
      mipsSpec: {
        starterCode: `# $9 = &A[0], $12 = value to add to A[2] (3rd element!)
again:
`,
        requiredOpcodes: ['ll', 'sc'],
        forbiddenOpcodes: ['lw', 'sw'],
        testCases: [
          {
            name: 'Normal execution without contention (A[2]: 40 + 15 -> 55)',
            initialRegisters: { $9: 0x10010000, $12: 15 },
            initialMemory: { 0x10010000: 10, 0x10010004: 20, 0x10010008: 40 },
            expectedMemory: { 0x10010000: 10, 0x10010004: 20, 0x10010008: 55 },
          },
          {
            name: 'Contention test (first sc fails, must retry from ll: 100 + 25 -> 125)',
            initialRegisters: { $9: 0x10010000, $12: 25 },
            initialMemory: { 0x10010000: 5, 0x10010004: 7, 0x10010008: 100 },
            expectedMemory: { 0x10010000: 5, 0x10010004: 7, 0x10010008: 125 },
            simulateContention: true,
          },
        ],
      },
      explanation:
        'السر في اجتياز اختبار الـ Contention هو إن الـ label `again:` يكون قبل **Load Linked (`ll $t0, 8($9)`)** بالضبط، وبعد **Store Conditional (`sc`)** نتحقق بـ `beq $t0, $zero, again`، وأن **Byte Offset** العنصر الثالث `A[2]` يساوي `8` bytes.',
      source: 'Midterm Nov 2026 Q1(a)',
    },
  ],
}
