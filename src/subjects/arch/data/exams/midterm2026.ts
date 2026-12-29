import type { PastExam } from '../../types'

export const midterm2026: PastExam = {
  id: 'midterm-2026',
  year: 2026,
  kind: 'midterm',
  title: 'Midterm November 2026 — CS331 Computer Architecture and Organization',
  courseCode: 'CS331',
  date: 'November 14th, 2026',
  duration: '1 hour',
  totalMarks: 20,
  instructor: 'Dr. Ahmed Shawky Moussa',
  file: 'photo_2026-12-08_08-08-29.jpg',
  highlight: 'November 2026 Midterm — 18 marks on ll/sc atomic synchronization & 4 marks on the IC↓ / CPI↑ performance paradox',
  notes: [
    'Open-book exam (textbook with no handwritten notes) — Cairo University, Faculty of Computers and Artificial Intelligence (CS Department).',
    'The printed total on the paper is 20 marks, while the sub-question marks sum to 3 + 3 + 6 + 6 + 4 = 22 marks (2 effective bonus marks).',
    'Questions Q1(a), Q1(b), Q2, and Q3 form one connected chain built on ll/sc atomic synchronization (§2.11) — 18 out of 22 marks.',
    'Question Q4 (4 marks) tests the classic §1.6 CPU performance paradox: Instruction Count (IC) decreases while average CPI increases on the same machine.',
  ],
  questions: [
    {
      id: 'mid2026-q1a',
      year: 2026,
      examTag: 'Midterm Nov 2026',
      label: 'Q1(a)',
      marks: 3,
      scope: 'in',
      topic: 'ch2-sync',
      groupId: 'mid2026-chain',
      prompt:
        'On a multicore system a program needs to modify the 3rd element of an array by adding the content of register 12 to it. The address of the array is in register 9. Write the code with comments to implement this part on the MIPS R2000 processor. [3 marks]',
      questionType: 'mips',
      mipsSpec: {
        starterCode: `# $9 = base address of array A (int[]), $12 = value to add
# Target: atomically execute A[2] = A[2] + $12 using ll / sc
again:
`,
        requiredOpcodes: ['ll', 'sc'],
        forbiddenOpcodes: ['lw', 'sw'],
        testCases: [
          {
            name: 'Normal execution (no contention): A[2] = 30 + 7 = 37',
            initialRegisters: { $9: 0x10010000, $12: 7 },
            initialMemory: {
              0x10010000: 10,
              0x10010004: 20,
              0x10010008: 30,
            },
            expectedMemory: {
              0x10010008: 37,
            },
          },
          {
            name: 'Contention retry (first sc fails → loop retries): A[2] = 100 + 15 = 115',
            simulateContention: true,
            initialRegisters: { $9: 0x10010000, $12: 15 },
            initialMemory: {
              0x10010008: 100,
            },
            expectedMemory: {
              0x10010008: 115,
            },
          },
        ],
      },
      modelAnswer:
        'Because the system is multicore, a plain lw / add / sw sequence has a data race (lost update) if another core modifies A[2] between the load and the store. We must perform an atomic read-modify-write using Load Linked (ll) and Store Conditional (sc) in a retry loop. The 3rd element of a 32-bit word array is A[2], located at byte offset 2 × 4 = 8 bytes from base register $9.',
      modelCode: `again: ll   $t0, 8($9)        # Load linked A[2] (3rd element, offset = 2*4 = 8) into $t0 ($8)
       add  $t0, $t0, $12     # Add content of register $12 to the loaded element
       sc   $t0, 8($9)        # Store conditional back to A[2]; $t0 becomes 1 if atomic, 0 if failed
       beq  $t0, $zero, again # If store failed ($t0 == 0), retry the atomic read-modify-write`,
      modelLanguage: 'mips',
      answerAr:
        'بما إن الـ system هنا Multicore، استخدام lw وبعدها add ثم sw غلط تماماً عشان أي Core تاني ممكن يعدّل A[2] في النص ويحصل Data Race (أو Lost Update). الحل الصح هو Atomic Read-Modify-Write (قراءة-تعديل-كتابة ذرية) باستخدام زوج Load Linked (ll) و Store Conditional (sc) جوه Retry Loop. وبما إن الـ Array في C و MIPS بتكون Zero-Indexed، العنصر الثالث هو A[2] يعني الـ Byte Offset بتاعه = 2 × 4 = 8 bytes من الـ Base Register ($9). بنستخدم Temporary Register زي $t0 ($8) عشان منبوظش $9 ولا $12، ولو sc رجّعت 0 في $t0 يبقى حصل تدخّل ونرجع نعيد من again.',
      steps: [
        {
          title: '1. Compute the Byte Offset of the 3rd Element',
          detail:
            'الـ Arrays في C و MIPS بتكون Zero-Indexed و Memory بتاعت MIPS بتكون Byte-Addressed (كل Word طولها 4 bytes): العنصر الأول A[0] عند Offset 0، الثاني A[1] عند Offset 4، والثالث A[2] عند Byte Offset = 2 × 4 = 8 bytes من الـ Base Address اللي في Register $9.',
          latex: '\\&A[2] = \\$9 + 2 \\times 4 = \\$9 + 8',
        },
        {
          title: '2. Choose a Safe Temporary Register (Register Allocation)',
          detail:
            'بنختار Temporary Register وهو $t0 (Register #8) نخزّن فيه القيمة اللي قريناها وناتج الـ add ونتيجة sc، عشان نحافظ على الـ Input Registers ($9 فيه Base Address بتاع الـ Array و $12 فيه القيمة اللي بنجمعها) سليمة لو الـ Retry Loop اضطر يعيد المحاولة.',
        },
        {
          title: '3. Load Linked (ll) and Add',
          detail:
            'التعليمة ll $t0, 8($9) بتعمل Load Linked لقيمة A[2] وبتحط Hardware Reservation (حجز في الهاردوير) على الـ Address ده. بعدها add $t0, $t0, $12 بتجمع محتوى $12 على القيمة جوه Register $t0 من غير ما تلمس Memory لسه.',
          code: 'again: ll  $t0, 8($9)     # load linked A[2]\n       add $t0, $t0, $12  # $t0 = A[2] + $12',
          language: 'mips',
        },
        {
          title: '4. Store Conditional (sc) and Retry Loop',
          detail:
            'التعليمة sc $t0, 8($9) بتعمل Store Conditional: مش بتكتب في Memory غير لو الـ Reservation لسه سليم ومحدش لمس الـ Address من وقت ll؛ وبتكتب في $t0 القيمة 1 لو نجحت أو 0 لو فشلت. بعدها beq $t0, $zero, again بترجّعنا نعيد المحاولة تلقائياً لو sc فشلت.',
          code: '       sc  $t0, 8($9)        # store if atomic; $t0 = 1 (ok) or 0 (fail)\n       beq $t0, $zero, again # retry if another core interfered',
          language: 'mips',
        },
      ],
      pitfalls:
        'أشهر 3 غلطات بيطيروا الدرجة: (1) كتابة lw/sw بدل ll/sc على Multicore system، (2) كتابة Byte Offset = 12 (ده A[3] العنصر الرابع!) أو 3 (ده مش Word-Aligned ومش مضاعف لـ 4!) بدل 8، (3) تعديل $12 نفسه أو نسيان الـ Retry Loop (beq $t0, $zero, again) لو sc فشلت.',
      sourceNote: 'CS331 Midterm Exam — Nov 14, 2026 — Q1(a) [3 marks] · P&H 5th Ed §2.11 p.122.',
    },
    {
      id: 'mid2026-q1b',
      year: 2026,
      examTag: 'Midterm Nov 2026',
      label: 'Q1(b)',
      marks: 3,
      scope: 'in',
      topic: 'ch2-sync',
      groupId: 'mid2026-chain',
      dependsOnId: 'mid2026-q1a',
      parentContext:
        'In Q1(a), we wrote atomic read-modify-write code for the 3rd array element A[2] on a multicore system using ll / add / sc / beq.',
      prompt:
        'If the system is not multicore but the program is multi-processes, would the implementation be different? Explain your answer. [3 marks]',
      questionType: 'rubric',
      rubric: [
        {
          id: 'mid2026-q1b-r1',
          label: 'Clear verdict: NO — the implementation would NOT be different and still requires the exact same ll/sc code',
          marks: 1,
        },
        {
          id: 'mid2026-q1b-r2',
          label: 'Explain the uniprocessor Race Condition / Lost Update caused by an OS Context Switch or Timer Interrupt between load and store',
          marks: 1,
        },
        {
          id: 'mid2026-q1b-r3',
          label: 'Cite the MIPS hardware guarantee (§2.11, p. 122): any Exception or Context Switch invalidates the ll reservation, so sc returns 0 and the loop retries safely',
          marks: 1,
        },
      ],
      modelAnswer:
        'NO, the implementation would NOT be different — the exact same ll/sc code is required.\n\nEven on a single-core (uniprocessor) system, multiple processes sharing memory are interleaved by the operating system via preemptive multitasking (timer interrupts and context switches). If Process 1 executed plain lw/add/sw and a context switch occurred after lw, Process 2 could run, read and modify A[2], and later Process 1 would resume and overwrite A[2] with a stale value (lost update / race condition).\n\nPer Patterson & Hennessy 5th Ed (§2.11, p. 122), MIPS hardware explicitly invalidates the load-linked reservation whenever ANY exception or context switch occurs between ll and sc. Therefore, when Process 1 resumes, its sc fails (sets $t0 = 0), writes nothing to memory, and beq loops back to again to re-read the updated A[2] and complete the update atomically.',
      answerAr:
        'لأ (NO)، الـ implementation مش هيختلف خالص وهنستخدم نفس كود ll/sc بالظبط!\n\nليه؟ حتى على Single-Core Processor (Uniprocessor بنواة واحدة)، الـ Operating System (OS) بيشغّل الـ Multi-Processes بالتبادل عن طريق Preemptive Multitasking (بسبب Timer Interrupts و Context Switches) في أي لحظة. لو استخدمنا lw و sw عادية، ممكن Process 1 تقرأ A[2] وبعدين يحصل Context Switch فـ Process 2 تشتغل وتعدّل A[2]، ولما Process 1 ترجع تكتب القيمة القديمة وتضيع تعديل Process 2 — يعني نفس الـ Race Condition والـ Lost Update!\n\nوحسب الكتاب (P&H 5th Ed §2.11, p. 122)، هاردوير MIPS مصمَّم إن أي Exception أو Context Switch يحصل بين ll و sc يلغي الـ Load-Linked Reservation فوراً؛ فـ sc تفشل وترجّع 0 في $t0 وماتكتبش في Memory، والـ beq يرجّعنا لـ again نقرأ القيمة الأحدث ونكمّل بشكل Atomic بأمان.',
      steps: [
        {
          title: '1. Direct Verdict',
          detail:
            'NO — الـ implementation واحد بالظبط (نفس كود ll / add / sc / beq). طول ما في أكتر من Process أو Thread بيتشاركوا Shared Memory، محتاجين Atomic Synchronization سواء على Multicore أو Single-Core.',
        },
        {
          title: '2. Context-Switch Race Condition Without ll/sc',
          detail:
            'تخيّل A[2] = 30: العملية P1 بتعمل lw فتقرأ 30 → فجأة يحصل Timer Interrupt و OS Context Switch → العملية P2 تشتغل وتزود A[2] لـ 40 → ترجع P1 تكمل جمع 7 على 30 وتعمل sw لـ 37، وبكده تعديل P2 (+10) ضاع بالكامل (Lost Update)!',
        },
        {
          title: '3. How MIPS Hardware Protects Multi-Process Code (§2.11, p. 122)',
          detail:
            'في MIPS R2000 شرط نجاح sc مزدوج: (أ) محدش من الـ Cores التانية كتب في الـ Address ده، و (ب) محصلش أي Exception أو Context Switch بين ll و sc. أول ما يحصل Context Switch، الـ Reservation بيتلغى، فـ sc تفشل ($t0 = 0) والـ Retry Loop يعيد المحاولة على القيمة الجديدة (40 + 7 = 47).',
        },
      ],
      pitfalls:
        'أخطر فخ في الامتحان إن الطالب يقول: "آه يختلف، نستخدم lw و sw عادي عشان مفيش غير Single Core!" — غلط! الـ Multi-Process على Single-Core فيها نفس الـ Race Condition بسبب الـ OS Context Switching.',
      sourceNote: 'CS331 Midterm Exam — Nov 14, 2026 — Q1(b) [3 marks] · P&H 5th Ed §2.11 p.122.',
    },
    {
      id: 'mid2026-q2',
      year: 2026,
      examTag: 'Midterm Nov 2026',
      label: 'Q2',
      marks: 6,
      scope: 'in',
      topic: 'ch2-sync',
      groupId: 'mid2026-chain',
      dependsOnId: 'mid2026-q1a',
      parentContext:
        'Q1(a) MIPS code:\nagain: ll $t0, 8($9)\n       add $t0, $t0, $12\n       sc $t0, 8($9)\n       beq $t0, $zero, again',
      prompt:
        'Write a C program equivalent to the program in Question 1. [6 marks]',
      questionType: 'rubric',
      rubric: [
        {
          id: 'mid2026-q2-r1',
          label: 'Clearly map array A ($9 base address) and integer variable val ($12)',
          marks: 1.5,
        },
        {
          id: 'mid2026-q2-r2',
          label: 'Access the 3rd element A[2] (index 2, NOT 3) and add val to it',
          marks: 1.5,
        },
        {
          id: 'mid2026-q2-r3',
          label: 'Express Atomicity in C via atomic_fetch_add (C11 <stdatomic.h>), a Compare-And-Swap (CAS) retry loop, or a Mutex lock',
          marks: 2,
        },
        {
          id: 'mid2026-q2-r4',
          label: 'Provide a complete, compilable C program (headers, main(), and clear comments)',
          marks: 1,
        },
      ],
      modelAnswer:
        'In C (C11 standard), an atomic read-modify-write on the 3rd element of an integer array (A[2]) corresponding to the ll/sc loop is written using <stdatomic.h> (`atomic_fetch_add(&A[2], val)`) — or equivalently with a CAS retry loop / pthread mutex protecting `A[2] = A[2] + val`. Register mapping: $9 holds base address `A`, $12 holds integer `val`, byte offset `8` maps to index `8 / sizeof(int) = 2` (`A[2]`).',
      modelCode: `#include <stdio.h>
#include <stdatomic.h>

/* Shared array across cores/processes ($9 holds base address A) */
_Atomic int A[5] = {10, 20, 30, 40, 50};

int main(void) {
    int val = 7;  /* Held in register $12 */

    /* Equivalent to the ll / add / sc / beq atomic retry loop in Q1:
     * Atomically executes: A[2] = A[2] + val (3rd element, offset 8 bytes)
     */
    atomic_fetch_add(&A[2], val);

    /* Explicit CAS-loop equivalent mirroring ll/sc retry semantics:
     * int old_val = atomic_load(&A[2]);
     * while (!atomic_compare_exchange_weak(&A[2], &old_val, old_val + val)) {
     *     // retry if another core/process modified A[2]
     * }
     */

    printf("A[2] = %d\\n", atomic_load(&A[2]));
    return 0;
}`,
      modelLanguage: 'c',
      answerAr:
        'عشان تترجم كود Q1 لـ C وتاخد الـ 6 درجات كاملين: أولاً اربط كل Register بالمتغير بتاعه ($9 هو الـ Base Address بتاع Array A، و $12 هو المتغير val، والـ Byte Offset اللي قيمته 8 معناه العنصر A[2]). ثانياً، النقطة الأهم هي تمثيل الـ Atomicity (العملية الذرية) مش مجرد `A[2] += val` عادية؛ عشان كده بنكتب `atomic_fetch_add(&A[2], val)` من مكتبة `<stdatomic.h>` (وممكن توضّح كمان الـ Compare-And-Swap (CAS) Retry Loop بـ `atomic_compare_exchange_weak` أو `pthread_mutex_lock/unlock` اللي بيطابق منطق الـ ll/sc loop).',
      steps: [
        {
          title: '1. Register-to-C Variable Mapping',
          detail: 'كل Register و Offset في Q1 ليه مقابل محدد في C:',
          table: {
            headers: ['MIPS Element in Q1', 'C Equivalent', 'Meaning'],
            rows: [
              ['$9', 'int A[] (base address)', 'Starting address of the array in memory'],
              ['$12', 'int val', 'Integer value added to the array element'],
              ['8($9)', 'A[2]', '3rd element (byte offset 8 / 4 = index 2)'],
              ['ll / add / sc / beq', 'atomic_fetch_add(&A[2], val)', 'Atomic read-modify-write safe across cores/processes'],
            ],
          },
        },
        {
          title: '2. Why Plain A[2] = A[2] + val Is Not Enough',
          detail:
            'السطر العادي `A[2] = A[2] + val` بيترجم غالباً لـ lw / add / sw غير Atomic؛ لكن وجود ll/sc في Q1 معناه إن البرنامج لازم ينفذ Atomic Read-Modify-Write (بـ `atomic_fetch_add` أو CAS Loop أو Mutex).',
        },
        {
          title: '3. Complete, Compilable C Program',
          detail:
            'بنكتب برنامج C كامل فيه `#include <stdatomic.h>` وتعريف `_Atomic int A[]` والمتغير `val` وتنفيذ `atomic_fetch_add(&A[2], val)` مع Comments واضحة تربط كل سطر بكود Q1.',
        },
      ],
      pitfalls:
        'خلي بالك من غلطتين مشهورين: (1) كتابة A[3] بدل A[2] عشان "3rd element" في C هي Index 2! (2) كتابة `A[2] += val;` وبس من غير أي إشارة لـ Atomicity / `<stdatomic.h>` / Mutex، وده ممكن يخسّرك جزء من الـ 6 درجات لأن Q1 كان Multicore بـ ll/sc.',
      sourceNote: 'CS331 Midterm Exam — Nov 14, 2026 — Q2 [6 marks].',
    },
    {
      id: 'mid2026-q3',
      year: 2026,
      examTag: 'Midterm Nov 2026',
      label: 'Q3',
      marks: 6,
      scope: 'in',
      topic: 'ch2-encoding',
      groupId: 'mid2026-chain',
      dependsOnId: 'mid2026-q1a',
      parentContext:
        'Four instructions from Q1(a) to encode into MIPS R2000 Machine Code:\n0x00400000: again: ll   $8, 8($9)\n0x00400004:        add  $8, $8, $12\n0x00400008:        sc   $8, 8($9)\n0x0040000C:        beq  $8, $0, again',
      prompt:
        'Translate the Assembly code of Question 1 to Machine Code for the MIPS R2000. [6 marks]\n\n(The interactive widget below checks encoding the backward branch `beq $t0, $zero, again`; the model answer provides the full Decimal, Binary, and Hex encoding for all 4 instructions.)',
      questionType: 'machinecode',
      machineCode: {
        format: 'I',
        instruction: 'beq $t0, $zero, again   (again = PC - 12, so imm = -4)',
        fields: [
          { name: 'op', bits: 6, expectedDecimal: 4, hint: 'beq opcode' },
          { name: 'rs', bits: 5, expectedDecimal: 8, hint: '$t0 reg #' },
          { name: 'rt', bits: 5, expectedDecimal: 0, hint: '$zero reg #' },
          {
            name: 'imm',
            bits: 16,
            expectedDecimal: -4,
            signed: true,
            hint: 'signed word offset',
          },
        ],
        expectedHex: '0x1100FFFC',
      },
      modelAnswer:
        'Full MIPS R2000 machine code for the 4 instructions of Q1(a) (using $t0 = $8, $zero = $0):\n\n1. ll  $8, 8($9)       [I-format] op=48(110000) rs=9(01001) rt=8(01000) imm=8(0000000000001000) → 0xC1280008\n2. add $8, $8, $12     [R-format] op=0(000000) rs=8(01000) rt=12(01100) rd=8(01000) shamt=0(00000) funct=32(100000) → 0x010C4020\n3. sc  $8, 8($9)       [I-format] op=56(111000) rs=9(01001) rt=8(01000) imm=8(0000000000001000) → 0xE1280008\n4. beq $8, $0, again   [I-format] op=4(000100) rs=8(01000) rt=0(00000) imm=-4(1111111111111100) → 0x1100FFFC\n\nNotice why beq offset = -4 (NOT -3): PC+4 points 1 instruction AFTER beq (at index 4), and `again` is at index 0, so offset = 0 - 4 = -4 words = 0xFFFC.',
      answerAr:
        'الـ Machine Code الكامل للـ 4 instructions: (1) ll بتتبع I-format بـ Opcode = 48 (0x30) و rs = 9 (الـ Base Register) و rt = 8 ($t0) و imm = 8 ← 0xC1280008. (2) add بتتبع R-format بـ op=0, rs=8, rt=12, rd=8, shamt=0, funct=32 ← 0x010C4020. (3) sc بتتبع I-format بـ Opcode = 56 (0x38) و rs = 9 و rt = 8 و imm = 8 ← 0xE1280008. (4) beq بتتبع I-format بـ Opcode = 4 و rs = 8 و rt = 0 مع PC-Relative Offset سالب imm = -4 (لأن PC+4 بعد beq بـ 4 Words من again!) وبنحوله بـ 16-bit Two’s Complement فيطلع 1111111111111100 (0xFFFC) ← 0x1100FFFC.',
      steps: [
        {
          title: '1. Complete Encoding Table for All 4 Instructions (Decimal / Binary / Hex)',
          detail: 'كل Instruction طولها 32 bits بالظبط، وبنطلع الـ Opcode والـ Funct من الـ MIPS Reference Data (Green Sheet):',
          table: {
            headers: ['Instruction', 'Format', 'Fields (Decimal)', 'Binary (32-bit)', 'Hex'],
            rows: [
              [
                'll $8, 8($9)',
                'I',
                'op=48, rs=9, rt=8, imm=8',
                '110000 01001 01000 0000000000001000',
                '0xC1280008',
              ],
              [
                'add $8, $8, $12',
                'R',
                'op=0, rs=8, rt=12, rd=8, sh=0, fn=32',
                '000000 01000 01100 01000 00000 100000',
                '0x010C4020',
              ],
              [
                'sc $8, 8($9)',
                'I',
                'op=56, rs=9, rt=8, imm=8',
                '111000 01001 01000 0000000000001000',
                '0xE1280008',
              ],
              [
                'beq $8, $0, again',
                'I',
                'op=4, rs=8, rt=0, imm=-4',
                '000100 01000 00000 1111111111111100',
                '0x1100FFFC',
              ],
            ],
          },
        },
        {
          title: '2. The rs vs rt Field Order Trap in ll and sc',
          detail:
            'في Memory Instructions زي (lw, sw, ll, sc)، دايماً الـ Register اللي جوه القوسين هو rs (الـ Base Register = $9)، والـ Register اللي بره هو rt ($t0 = $8). لو بدلتهم التشفير هيطلع غلط تماماً.',
        },
        {
          title: '3. Compute the Negative PC-Relative beq Offset (-4, NOT -3)',
          detail:
            'لو افترضنا إن `again` عند Address `0x00400000`، يبقى `beq` عند `0x0040000C`، وبالتالي `PC + 4 = 0x00400010`. في MIPS الـ PC-Relative Branch Offset بيتحسب دايماً من `PC + 4` مش من `PC`:',
          latex: '\\text{imm} = \\frac{\\text{Target} - (PC + 4)}{4} = \\frac{0\\text{x}00400000 - 0\\text{x}00400010}{4} = \\frac{-16}{4} = -4',
        },
        {
          title: '4. Convert -4 to 16-bit Two’s Complement',
          detail:
            'قيمة +4 في 16 bits هي `0000 0000 0000 0100`. نقلب كل الـ Bits (Bitwise NOT): `1111 1111 1111 1011`. نجمع 1: `1111 1111 1111 1100 = 0xFFFC`. ندمج الحقول تطلع التعليمة `0x1100FFFC`.',
          latex: '(-4)_{16\\text{-bit}} = \\text{0xFFFC} \\implies \\text{beq} = \\text{0x1100FFFC}',
        },
      ],
      pitfalls:
        'فخّين مشهورين جداً في Q3: (1) كتابة `imm = -3` بدل `-4` عشان نسيت `PC + 4`! (2) تبديل `rs` و `rt` في `ll` و `sc`، أو نسيان إن Opcode بتاع `ll` = 48 (0x30) و Opcode بتاع `sc` = 56 (0x38).',
      sourceNote: 'CS331 Midterm Exam — Nov 14, 2026 — Q3 [6 marks] · P&H 5th Ed Green Sheet & §2.5, §2.10.',
    },
    {
      id: 'mid2026-q4',
      year: 2026,
      examTag: 'Midterm Nov 2026',
      label: 'Q4',
      marks: 4,
      scope: 'in',
      topic: 'ch1-performance',
      prompt:
        'A program runs in 20 seconds. Upon rewriting or recompiling the program we could reduce the number of machine instructions by 40%. When we ran it on the same computer it executed in 16.8 seconds. Explain how that happened. [4 marks]\n\n(Enter the percentage increase in average CPI, then review the complete mathematical proof and architectural explanation.)',
      questionType: 'numeric',
      answer: 40,
      tolerance: 0.5,
      unit: '%',
      expectFormat: 'percent',
      accept: ['40', '40%', '40.0'],
      diagnoseWrong: [
        {
          value: 1.4,
          tolerance: 0.05,
          message: 'ده الـ Ratio نفسه (CPI_new / CPI_old = 1.40)، يعني نسبة الزيادة (% increase) = (1.40 − 1) × 100 = 40%!',
        },
        {
          value: 20,
          tolerance: 0.5,
          message: 'خلي بالك: 16.8 / 20 = 0.84، لازم نقسم 0.84 على 0.60 مش نطرح! 0.84 ÷ 0.60 = 1.40 يعني زيادة 40% في CPI.',
        },
        {
          value: 16,
          tolerance: 0.5,
          message: '16% ده الانخفاض الكلي في Execution Time (1 − 0.84)، لكن المطلوب هنا نسبة زيادة الـ CPI وهي 40%!',
        },
      ],
      modelAnswer:
        'Because the program runs on the SAME computer, the clock cycle time (Tc) / clock rate (f) is unchanged. From the CPU Performance Equation T = IC × CPI × Tc:\n\n  T_new / T_old = (IC_new / IC_old) × (CPI_new / CPI_old)\n  16.8 / 20 = 0.60 × (CPI_new / CPI_old)\n  0.84 = 0.60 × (CPI_new / CPI_old)\n  CPI_new / CPI_old = 0.84 / 0.60 = 1.40\n\nSo although instruction count (IC) dropped by 40% (which alone would have cut runtime to 0.60 × 20 = 12 s), the average CPI INCREASED by 40%! Overall execution time only fell by 16% (to 16.8 s instead of 12 s).\n\nArchitectural reasons why CPI rose by 40%:\n1. The compiler/programmer replaced many fast, low-CPI instructions (e.g., simple ALU ops) with fewer, more complex higher-CPI instructions (e.g., multiply/divide, floating-point, or extra memory loads/stores).\n2. Worse cache locality (more cache misses) or more pipeline stalls/branch mispredictions increased the average cycles spent per instruction.\n\nLesson (P&H §1.6): Never judge performance by Instruction Count alone — always evaluate the product IC × CPI × Tc.',
      answerAr:
        'بما إن البرنامج اشتغل على نفس الكمبيوتر، يبقى الـ Clock Rate (`f`) والـ Clock Cycle Time (`Tc`) ثابتين متغيروش! لو الـ CPI كان فضل ثابت، تقليل الـ Instruction Count (`IC`) بنسبة 40% كان المفروض ينزّل الـ Execution Time لـ 0.60 × 20 = 12 ثانية بس. لكن الوقت الفعلي نزل لـ 16.8 ثانية (يعني انخفاض 16% بس).\n\nبالتعويض في الـ CPU Performance Equation: 16.8 / 20 = 0.60 × (CPI_new / CPI_old) ⇒ 0.84 / 0.60 = 1.40! يعني الـ Average CPI زاد بنسبة 40% بالظبط!\n\nالأسباب المعمارية (Architectural Reasons): (1) الـ Compiler أو المبرمج بدّل Instructions بسيطة وسريعة (Low CPI زي ALU ops) بـ Instructions أعقد وأبطأ (High CPI زي Multiply/Divide أو Floating-Point أو Memory Load/Store)، أو (2) الكود الجديد عمل Cache Locality أسوأ فزادت الـ Cache Misses أو الـ Pipeline Stalls أو الـ Branch Mispredictions. الدرس الذهبي في §1.6: أوعى تحكم على Performance من Instruction Count لوحده!',
      steps: [
        {
          title: '1. CPU Performance Ratio (Same Computer → Constant Clock Rate)',
          detail: 'عشان الكمبيوتر هو نفسه، الـ Clock Cycle Time (`Tc`) ثابت فبيتختصر من الـ Ratio:',
          latex: '\\frac{T_{\\text{new}}}{T_{\\text{old}}} = \\frac{IC_{\\text{new}}}{IC_{\\text{old}}} \\times \\frac{CPI_{\\text{new}}}{CPI_{\\text{old}}}',
        },
        {
          title: '2. Substitute Given Values (40% IC Reduction → IC_new = 0.60 × IC_old)',
          detail: 'الـ Execution Time نزل من 20 s لـ 16.8 s (نسبة 0.84)، والـ Instruction Count نزل بنسبة 40% (يعني اتبقى 0.60):',
          latex: '\\frac{16.8}{20} = 0.60 \\times \\frac{CPI_{\\text{new}}}{CPI_{\\text{old}}} \\implies 0.84 = 0.60 \\times \\frac{CPI_{\\text{new}}}{CPI_{\\text{old}}}',
        },
        {
          title: '3. Solve for the Percentage Increase in CPI',
          detail: 'نقسم 0.84 على 0.60 يطلع 1.40 بالظبط — يعني الـ Average CPI زاد بنسبة +40%!',
          latex: '\\frac{CPI_{\\text{new}}}{CPI_{\\text{old}}} = \\frac{0.84}{0.60} = 1.40 \\implies \\Delta CPI = +40\\%',
        },
        {
          title: '4. Architectural Explanation (Why Did CPI Increase?)',
          detail:
            '(أ) استبدال عدة Instructions بسيطة (Low CPI) بـ Instructions أعقد (High CPI زي Load/Store أو Multiply/Divide أو Floating-Point). (ب) تغيّر نمط الوصول للـ Memory فزادت الـ Cache Misses أو الـ Pipeline Stalls / Branch Mispredictions، فمتوسط الـ Clock Cycles لكل Instruction زاد.',
        },
      ],
      pitfalls:
        'أوعى في الامتحان تكتب بس "لأن الـ CPI زاد" من غير الإثبات بالأرقام (+40%)! وأوعى تطرح النسب وتقول 40% − 16% = 24% — العلاقة في CPU Performance Equation ضرب وقسمة (0.84 ÷ 0.60 = 1.40) مش طرح!',
      sourceNote: 'CS331 Midterm Exam — Nov 14, 2026 — Q4 [4 marks] · P&H 5th Ed §1.6 p.39–40.',
    },
  ],
}
