import type { Section } from '../../types'
import { part, t } from './helpers'

/** Chapter 1 — Section 7: Operating-system operations, dual-mode protection, privileged instructions, multi-mode, and the timer. */
export const dualMode: Section = {
  id: 'dual-mode',
  order: 7,
  kicker: 'Lesson 07',
  title: 'Dual-Mode Operation & the Timer',
  shortTitle: 'Dual Mode & Timer',
  summary: t(
    'How hardware and the OS stop buggy or malicious programs from wrecking the machine: a hardware mode bit separates user and kernel mode, privileged instructions run only in kernel mode, and a timer breaks infinite loops.',
    'إزاي الـ hardware والـ OS بيمنعوا أي برنامج معطوب أو خبيث من تخريب الجهاز: mode bit في الـ hardware بيفصل الـ user mode عن الـ kernel mode، والـ privileged instructions في الـ kernel mode بس، والـ timer بيكسر الـ infinite loops.',
  ),
  tldr: t(
    'A hardware ==mode bit== splits execution into **two basic modes** — **user mode (`1`)** and **kernel mode (`0`)** — providing rudimentary protection by allowing ==privileged instructions== in **kernel mode only**; a hardware **timer** guarantees the OS always reclaims the CPU.',
    'الـ ==mode bit== في الـ hardware بيفصل التنفيذ لـ **وضعين أساسيين** — **user mode (`1`)** و**kernel mode (`0`)** — وده شكل بسيط من الحماية بيخلي الـ ==privileged instructions== تشتغل في الـ **kernel mode بس**؛ والـ **timer** بيضمن إن الـ OS يسترد الـ CPU دايمًا.',
  ),
  estimatedMinutes: 11,
  quizId: 'quiz-dual-mode',
  blocks: [
    part(
      t('Dual-mode operation: hardware protection in one bit', 'الـ Dual-mode operation: حماية الجهاز بـ bit واحدة'),
      t(
        'Think of a bank vault. Customers walk freely in the lobby (**user mode**, `1`), while only bank staff can open the vault (**kernel mode**, `0`). If a customer wants cash, they ask a teller at the counter (**system call**); if they try to climb into the vault directly, the alarm trips (**trap to the OS**). Because all programs share one CPU, RAM, and disk, the hardware enforces this boundary with a single **mode bit**, making **dual-mode operation a rudimentary form of protection**.',
        'تخيّل خزنة بنك. العملاء يتحركوا براحتهم في الصالة (**user mode**، قيمته `1`)، لكن موظفين البنك بس هم اللي يفتحوا الخزنة (**kernel mode**، قيمته `0`). لو عميل عايز فلوس بيطلبها من الشباك (**system call**)؛ ولو حاول ينط جوه الخزنة بنفسه الإنذار يضرب فورًا (**trap للـ OS**). ولأن كل البرامج بتشارك نفس الـ CPU والـ RAM والـ disk، الـ hardware بيفرض الحد ده بـ **mode bit** واحدة، وعشان كده الـ **dual-mode operation** هو **شكل أساسي من الحماية (rudimentary protection)**.',
      ),
    ),
    {
      kind: 'versus',
      title: t('User mode vs Kernel mode (Two basic modes)', 'الـ User mode مقابل الـ Kernel mode (وضعين بس)'),
      left: { title: 'User mode', icon: 'user', tone: 'amber', tagline: t('Restricted mode for user programs', 'وضع محدود لبرامج المستخدم') },
      right: { title: 'Kernel mode', icon: 'shield', tone: 'cyan', tagline: t('Full OS mode (synonyms: system, supervisor, privileged mode)', 'وضع الـ OS الكامل (واسمه كمان system أو supervisor أو privileged)') },
      rows: [
        {
          aspect: t('Mode bit', 'قيمة الـ mode bit'),
          left: t('**`1`** — CPU is executing **user code**', '**`1`** — الـ CPU بينفّذ **كود مستخدم**'),
          right: t('**`0`** — CPU is executing **kernel code**', '**`0`** — الـ CPU بينفّذ **كود الـ kernel**'),
        },
        {
          aspect: t('Privileged instructions', 'الـ privileged instructions'),
          left: t('**Strictly forbidden** — hardware blocks attempt and **traps to the OS**', '**ممنوعة تمامًا** — الـ hardware يوقفها ويعمل **trap للـ OS**'),
          right: t('==Allowed== — executable **ONLY in kernel mode** (never user, never both)', '==مسموحة== — تتنفّذ في الـ **kernel mode فقط** (مش user ومش الاتنين)'),
        },
        {
          aspect: t('How mode flips', 'إزاي الوضع بيتغيّر'),
          left: t('Returning from a system call or interrupt flips mode bit back to `1`', 'الرجوع من system call أو interrupt يرجّع الـ mode bit لـ `1`'),
          right: t('A **system call, trap, or hardware interrupt** flips mode bit to `0`', 'أي **system call أو trap أو hardware interrupt** يقلب الـ mode bit لـ `0`'),
        },
      ],
      trap: t(
        'Watch two sneaky traps: (1) Basic dual-mode hardware has **TWO modes** — “system mode” is just another name for **kernel mode**, NOT a third mode! (2) The **mode bit** tells whether the CPU is running **user (`1`) or kernel (`0`) code** — NOT whether the process was interrupted.',
        'خد بالك من فخّين مهمين: (1) الـ dual-mode الأساسي فيه **وضعين بس (two modes)** — كلمة «system mode» مجرد اسم تاني للـ **kernel mode**، مش وضع تالت! (2) الـ **mode bit** بيقول الـ CPU بينفّذ **user (`1`) ولا kernel (`0`)** — مش هل العملية اتقطعت ولا لأ!',
      ),
    },
    {
      kind: 'definition',
      term: 'Privileged instruction',
      definition: t(
        'A machine instruction that could cause harm if misused, designated by hardware as executable ==only in kernel mode (`0`)== — never in user mode, and never in both modes.',
        'instruction خطيرة ممكن تضر الجهاز لو اتستخدمت غلط، فالـ hardware بيسمح بتنفيذها ==في الـ kernel mode (`0`) فقط== — أبدًا مش في الـ user mode ومش في الاتنين.',
      ),
      detail: t(
        'If a user program tries to execute one directly, hardware treats it as illegal and **traps to the OS**. To perform a protected operation legally, user code issues a **system call** so the OS verifies permissions, executes it safely in kernel mode (`0`), and returns to user mode (`1`).',
        'لو برنامج مستخدم حاول ينفّذها مباشرة، الـ hardware يعتبرها illegal ويعمل **trap للـ OS**. وعشان يعمل حاجة محمية بشكل سليم، ينادي **system call** عشان الـ OS يتأكد من الصلاحيات وينفّذها بأمان في الـ kernel mode (`0`) وبعدين يرجّعه لـ user mode (`1`).',
      ),
    },
    {
      kind: 'hook',
      title: t('1-question test: Is an instruction privileged?', 'اختبار سؤال واحد: هل الأمر ده privileged؟'),
      phrase: 'Could a buggy or selfish program use this instruction to harm another process or steal OS control? YES → Kernel mode (0) ONLY.',
    },
    {
      kind: 'table',
      caption: t(
        'Core examples of **privileged instructions** and the exact harm each one prevents.',
        'أشهر أمثلة الـ **privileged instructions** والضرر اللي كل واحدة بتمنعه.',
      ),
      headers: [
        t('Category', 'المجموعة'),
        t('Privileged Examples', 'أمثلة للأوامر'),
        t('What It Protects', 'ليه ممنوعة في الـ user mode'),
      ],
      rows: [
        [t('**I/O control**', '**التحكم في الـ I/O**'), t('Direct I/O instructions; modifying device-status table', 'أوامر I/O مباشرة؛ تعديل جدول الأجهزة'), t('Stops apps from reading/corrupting other users’ disk files', 'يمنع البرامج تقرا أو تبوّظ ملفات غيرها على الـ disk')],
        [t('**Timer control**', '**التحكم في الـ Timer**'), t('Setting, resetting, or disabling the hardware timer', 'ضبط أو تصفير أو إيقاف الـ hardware timer'), t('Stops a program from cancelling its own time slice', 'يمنع برنامج يلغي وقته ويحتكر الـ CPU')],
        [t('**Interrupt control**', '**التحكم في الـ Interrupts**'), t('Enabling or disabling hardware interrupts', 'تشغيل أو تعطيل الـ hardware interrupts'), t('Stops user code from silencing the OS', 'يمنع كود المستخدم يسكّت الـ OS')],
        [t('**Mode & CPU control**', '**الوضع والـ CPU**'), t('Switching to kernel mode; halting CPU; clearing memory', 'التحويل لـ kernel mode؛ إيقاف الـ CPU؛ مسح الـ memory'), t('Stops apps from seizing full privileges or crashing the system', 'يمنع أي برنامج ياخد صلاحيات الـ kernel أو يوقّع الجهاز')],
      ],
    },
    {
      kind: 'trace',
      title: t('Worked hardware trace: three real events at the User / Kernel boundary', 'مثال عملي: تتبّع 3 أحداث حقيقية عند حد الـ User / Kernel'),
      headers: [
        t('Event in User App', 'الحدث في برنامج المستخدم'),
        t('Mode Bit Flip', 'تغيّر الـ mode bit'),
        t('What Hardware & OS Do', 'رد فعل الـ hardware والـ OS'),
      ],
      rows: [
        {
          cells: [
            t('**1 · Legal `read("notes.txt")`**', '**1 · طلب سليم `read("notes.txt")`**'),
            t('`1 → 0 → 1`'),
            t('System call traps into kernel (`0`) → OS checks file access & reads disk safely → returns data in user mode (`1`)', 'الـ system call يدخل الـ kernel (`0`) ← الـ OS يراجع الصلاحية ويقرا الملف بأمان ← يرجع بالبيانات لـ user mode (`1`)'),
          ],
        },
        {
          highlight: true,
          cells: [
            t('**2 · Illegal `HLT` or disable interrupts**', '**2 · أمر ممنوع `HLT` أو قفل الـ interrupts**'),
            t('`1 → TRAP → 0`'),
            t('Privileged instruction attempted in user mode (`1`) → hardware **blocks** it immediately & traps to OS to abort the app', 'محاولة تنفيذ أمر privileged في user mode (`1`) ← الـ hardware **يمنعه فورًا** ويعمل trap للـ OS عشان يوقفه'),
          ],
        },
        {
          cells: [
            t('**3 · Legal `while (true) {}` loop**', '**3 · حلقة `while (true) {}` مسموحة**'),
            t('`1 → IRQ → 0`'),
            t('Not illegal, so dual mode allows it — until hardware **timer counter hits `0`** and fires an IRQ returning control to OS (`0`)', 'الأمر مسموح عادي، فالـ dual mode مش هيوقفه — بس **الـ timer counter يوصل `0`** ويبعت IRQ يرجّع التحكم للـ OS (`0`)'),
          ],
        },
      ],
    },
    {
      kind: 'visual',
      id: 'dual-mode',
      title: t('Interactive boundary crossing & live timer countdown', 'تجربة عبور حد User / Kernel وعداد الـ Timer الحي'),
      caption: t(
        'Test all three cases interactively: a legal system call, a blocked privileged instruction, and a timer expiring at zero.',
        'جرّب التلات حالات بنفسك: system call سليم، أمر privileged مرفوض، وtimer بيعد لحد صفر.',
      ),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: t('Multi-mode CPUs for virtualization', 'الـ multi-mode CPUs للـ virtualization'),
      body: t(
        'While basic OS protection uses **two modes** (user and kernel), modern CPUs also support **multi-mode operation** by adding a dedicated **Virtual Machine Manager (VMM) mode** for managing guest virtual machines.',
        'الحماية الأساسية فيها **وضعين بس (two modes)** هما user و kernel، لكن الـ CPUs الحديثة بتدعم **multi-mode operation** بإضافة **VMM mode** مخصوص لإدارة الـ virtual machines.',
      ),
    },

    part(
      t('The hardware timer: stopping infinite loops', 'الـ Hardware Timer: منع الـ infinite loops واحتكار الـ CPU'),
      t(
        'Dual mode blocks dangerous instructions, yet a completely legal `while (true) {}` loop can still hijack the CPU forever — and remember, the OS is also a program: if it does not hold the CPU, it cannot stop a runaway app! So before giving the CPU to any user process, the OS sets a hardware **timer** (like an alarm clock) that interrupts after a fixed or variable time.',
        'الـ dual mode بيمنع الأوامر الخطيرة، لكن حلقة `while (true) {}` قانونية تمامًا وممكن تسرق الـ CPU للأبد — وافتكر إن الـ OS نفسه برنامج، لو الـ CPU مش في إيده مش هيعرف يوقف حد! عشان كده قبل ما يسلّم الـ CPU لأي برنامج بيظبط **hardware timer** (زي المنبّه) يعمل interrupt لما الوقت يخلص.',
      ),
    ),
    {
      kind: 'flow',
      title: t('How the timer guarantees the OS regains control', 'إزاي الـ timer بيضمن إن الـ OS ياخد الـ CPU تاني'),
      steps: [
        { icon: 'settings', label: '1 · OS sets timer', detail: t('Loading the timer is a **privileged** instruction (kernel mode only).', 'ضبط الـ timer عملية **privileged** (في الـ kernel mode بس).'), tone: 'cyan' },
        { icon: 'timer', label: '2 · Fixed or variable', detail: t('**Fixed**: constant interval. **Variable**: fixed-rate clock + OS-loaded **counter**.', '**Fixed**: مدة ثابتة. **Variable**: clock ثابت + **counter** يظبطه الـ OS.'), tone: 'violet' },
        { icon: 'clock', label: '3 · Counter decrements', detail: t('Every clock tick **decrements the counter** automatically.', 'كل نبضة clock **تنقّص الـ counter** تلقائيًا.'), tone: 'amber' },
        { icon: 'bell', label: '4 · Counter = 0 → IRQ', detail: t('Hitting **zero** fires a timer interrupt (`mode bit → 0`).', 'لما يوصل **صفر** يبعت timer interrupt (`mode bit ← 0`).'), tone: 'rose' },
        { icon: 'shield', label: '5 · OS takes over', detail: t('OS switches to another process or terminates a runaway loop.', 'الـ OS ينقل لـ process تانية أو ينهي البرنامج المعلّق.'), tone: 'teal' },
      ],
    },
    {
      kind: 'hook',
      title: t('Two locks protecting every machine', 'قفلين بيحموا كل جهاز'),
      phrase: 'Dual mode guards the instructions; the timer guards the CPU time.',
    },
    {
      kind: 'recap',
      items: [
        t(
          'Dual mode uses a hardware ==mode bit== (`1` = user code, `0` = kernel code — **two basic modes**; “system mode” is a synonym for kernel mode, NOT a third mode).',
          'الـ dual mode شغّال بـ ==mode bit== في الـ hardware (`1` للـ user، `0` للـ kernel — **وضعين أساسيين بس**؛ والـ system mode اسم تاني للـ kernel mode).',
        ),
        t(
          'The mode bit indicates **user vs kernel execution** (never whether a process was interrupted).',
          'الـ mode bit يوضح هل الـ CPU بينفّذ **كود user ولا kernel** (مش هل العملية اتقطعت!).',
        ),
        t(
          '==Privileged instructions== (I/O, timer, interrupts, mode switch, halt, clear memory) run **only in kernel mode (`0`)** — never user mode, never both; user attempts **trap to the OS**.',
          'الـ ==privileged instructions== (I/O، timer، interrupts، mode switch، halt، مسح الـ memory) تتنفّذ في **kernel mode (`0`) فقط** — وأي محاولة في user mode تعمل **trap للـ OS**.',
        ),
        t(
          'The **timer** (fixed or variable counter) fires an interrupt at `0` so no user program can hog the CPU in an infinite loop.',
          'الـ **timer** بيعمل interrupt لما الـ counter يوصل `0` عشان مفيش برنامج يحتكر الـ CPU في infinite loop.',
        ),
      ],
    },
  ],
  keyTerms: [
    { term: 'Dual-mode operation', definition: t('Hardware split between user mode (1) and kernel mode (0) providing rudimentary OS protection.', 'فصل الـ hardware بين user mode (1) و kernel mode (0) كشكل أساسي لحماية النظام.') },
    { term: 'Mode bit', definition: t('Hardware bit indicating whether the CPU is executing user code (1) or kernel code (0).', 'Bit في الـ hardware يوضح هل الـ CPU ينفّذ كود مستخدم (1) أم كود kernel (0).') },
    { term: 'Privileged instruction', definition: t('Potentially harmful instruction executable only in kernel mode; user attempts trap to the OS.', 'أمر خطير يتنفّذ في الـ kernel mode فقط، وأي محاولة في user mode تعمل trap للـ OS.') },
    { term: 'VMM mode', definition: t('Extra hardware mode on multi-mode CPUs dedicated to virtual machine managers.', 'وضع إضافي في الـ multi-mode CPUs لإدارة الـ virtual machines.') },
    { term: 'Variable timer', definition: t('Fixed-rate clock plus OS-initialized counter that interrupts when decremented to zero.', 'clock ثابت مع counter يضبطه الـ OS ويعمل interrupt لما يوصل صفر.') },
  ],
}
