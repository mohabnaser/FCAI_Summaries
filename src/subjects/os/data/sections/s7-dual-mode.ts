import type { Section } from '../../types'
import { part, t } from './helpers'

/** Chapter 1 — Section 7: Operating-system operations, dual-mode protection, privileged instructions, multi-mode, and the timer. */
export const dualMode: Section = {
  id: 'dual-mode',
  order: 7,
  kicker: 'Lesson 07',
  title: 'Dual-Mode Operation & the Timer',
  shortTitle: 'Dual Mode & Timer',
  examWeight: 'high',
  summary: t(
    'How the OS protects itself from buggy or malicious programs: a hardware mode bit enforces user vs kernel mode, privileged instructions execute only in kernel mode, and a timer prevents infinite loops.',
    'إزاي نظام التشغيل بيحمي نفسه من البرامج المعيوبة أو الخبيثة: mode bit في الـ hardware بيفصل الـ user mode عن الـ kernel mode، والـ privileged instructions بتشتغل في الـ kernel mode بس، والـ timer بيمنع الـ infinite loops.',
  ),
  tldr: t(
    'A hardware ==mode bit== splits execution into **user mode** (`1`) and **kernel mode** (`0`) so ==privileged instructions== run **only in kernel mode**; system calls/traps enter the kernel safely, and a **fixed or variable timer** ensures the OS always regains the CPU.',
    'الـ ==mode bit== في الـ hardware بيفصل التشغيل بين **user mode** (`1`) والـ **kernel mode** (`0`) عشان الـ ==privileged instructions== تتنفّذ في **kernel mode بس**؛ والـ system calls والـ traps بتدخل الـ kernel بأمان، والـ **timer** بيضمن رجوع الـ CPU للـ OS.',
  ),
  estimatedMinutes: 13,
  quizId: 'quiz-dual-mode',
  blocks: [
    part(
      t('What the OS must defend against', 'التهديدات اللي لازم نظام التشغيل يحمي منها'),
      t(
        'Operating systems are **interrupt driven by hardware** and react to software events — while also isolating misbehaving processes.',
        'أنظمة التشغيل بتشتغل **interrupt driven بالـ hardware** وبتتعامل مع أحداث الـ software — وفي نفس الوقت لازم تعزل أي process بتتصرف غلط.',
      ),
    ),
    {
      kind: 'cards',
      columns: 3,
      items: [
        {
          icon: 'zap',
          tag: 'hardware',
          title: 'Hardware interrupts',
          body: t('Devices signal the CPU when I/O completes or needs service.', 'الأجهزة بتنبّه الـ CPU لما الـ I/O يخلص أو تحتاج خدمة.'),
          tone: 'cyan',
        },
        {
          icon: 'bug',
          tag: 'software',
          title: 'Exceptions / traps',
          body: t('Software **errors** (e.g., **division by zero**) or **user requests** for OS services (system calls).', '**أخطاء** برمجية (زي **القسمة على صفر**) أو **طلبات مستخدم** لخدمات الـ OS (system calls).'),
          tone: 'amber',
        },
        {
          icon: 'alert',
          tag: 'process problems',
          title: 'Misbehaving processes',
          body: t('An **infinite loop**, or processes **modifying each other or the operating system**.', 'برنامج يعلق في **infinite loop**، أو processes **تعدّل في بيانات بعض أو في نظام التشغيل**.'),
          tone: 'rose',
        },
      ],
    },

    part(
      t('Dual-mode operation & privileged instructions', 'الـ Dual-mode operation والـ privileged instructions'),
      t(
        'Dual-mode operation **allows the OS to protect itself and other system components** using hardware enforcement.',
        'الـ dual-mode operation **بيخلي نظام التشغيل يحمي نفسه وباقي مكونات النظام** بدعم مباشر من الـ hardware.',
      ),
    ),
    {
      kind: 'versus',
      title: t('User mode vs Kernel mode', 'وضع المستخدم (User mode) مقابل وضع النواة (Kernel mode)'),
      left: { title: 'User mode', icon: 'user', tone: 'amber', tagline: t('Restricted environment for user applications', 'بيئة مقيّدة لتشغيل تطبيقات المستخدم') },
      right: { title: 'Kernel mode', icon: 'shield', tone: 'cyan', tagline: t('Unrestricted OS mode (also called system, supervisor, or privileged mode)', 'وضع نظام التشغيل الكامل (ويُسمّى أيضًا system أو supervisor أو privileged mode)') },
      rows: [
        { aspect: t('Mode bit', 'قيمة الـ mode bit'), left: t('**1** (hardware-provided bit)', '**1** (متوفرة من الـ hardware)'), right: t('**0** (hardware-provided bit)', '**0** (متوفرة من الـ hardware)') },
        { aspect: t('Code executed', 'الكود اللي بيتنفّذ'), left: t('User application code', 'كود تطبيقات المستخدم (user code)'), right: t('Operating-system kernel code', 'كود نواة نظام التشغيل (kernel code)') },
        { aspect: t('Privileged instructions', 'الأوامر ذات الصلاحية'), left: t('**Forbidden** — hardware treats any attempt as illegal and traps to the OS', '**ممنوعة** — الـ hardware بيعتبر أي محاولة غير قانونية ويبعت trap للـ OS'), right: t('==Allowed== — the **only** mode that may execute them', '==مسموحة== — الوضع **الوحيد** اللي يقدر ينفّذها') },
        { aspect: t('How entered', 'طريقة الدخول'), left: t('Return from a system call or interrupt resets mode bit to 1', 'الرجوع من system call أو interrupt بيرجّع الـ mode bit إلى 1'), right: t('A **system call, trap, or hardware interrupt** sets mode bit to 0', '**System call أو trap أو hardware interrupt** بيحوّل الـ mode bit إلى 0') },
      ],
      trap: t(
        'User code **cannot** directly flip the mode bit to `0` — only a ==system call, trap, or hardware interrupt== lets the **hardware** switch execution into kernel mode.',
        'كود المستخدم **مبيقدرش** يغيّر الـ mode bit إلى `0` بنفسه — بس الـ ==system call أو الـ trap أو الـ hardware interrupt== هو اللي بيخلي الـ **hardware** يحوّل الوضع لـ kernel mode.',
      ),
    },
    {
      kind: 'definition',
      term: 'Privileged instruction',
      definition: t(
        'A machine instruction that could cause harm if misused, designated by hardware as executable ==only in kernel mode==.',
        'أمر معالج حساس ممكن يضر النظام لو استُخدم غلط، فـ الـ hardware بيقصر تنفيذه على ==kernel mode فقط==.',
      ),
      detail: t(
        'If user code attempts a privileged instruction, hardware blocks it and **traps to the OS**.',
        'لو برنامج مستخدم حاول ينفّذ أمر privileged، الـ hardware بيوقفه ويبعت **trap لنظام التشغيل**.',
      ),
    },
    {
      kind: 'table',
      caption: t(
        'Essay-ready checklist of **privileged instructions** (great examples for the Dual-Mode written question).',
        'قائمة جاهزة لأسئلة المقال: أهم أمثلة الـ **privileged instructions**.',
      ),
      headers: [t('Category', 'الفئة'), t('Privileged Instruction Examples', 'أمثلة الأوامر ذات الصلاحية'), t('Why Restricted?', 'ليه مقصورة على الـ kernel؟')],
      rows: [
        [t('**I/O & Devices**', '**الـ I/O والأجهزة**'), t('Direct I/O instructions; modifying the device-status table', 'تنفيذ I/O مباشر؛ تعديل الـ device-status table'), t('Prevents user apps from corrupting disks or other users’ files', 'تمنع التطبيقات من إتلاف الأقراص أو ملفات مستخدمين تانيين')],
        [t('**Timer control**', '**التحكم في الـ Timer**'), t('Setting, resetting, or disabling the hardware timer', 'ضبط أو تصفير أو تعطيل الـ timer'), t('Prevents a program from turning off its own time limit', 'تمنع أي برنامج إنه يلغي الحد الزمني بتاعه ويحتكر الـ CPU')],
        [t('**Interrupt control**', '**التحكم في الـ Interrupts**'), t('Enabling or disabling hardware interrupts', 'تشغيل أو تعطيل الـ hardware interrupts'), t('Prevents a user process from silencing the OS and hardware', 'تمنع أي process إنها تسكّت الـ OS وتمنعه يستلم التحكم')],
        [t('**Mode & CPU control**', '**الوضع وتحكم الـ CPU**'), t('Changing the mode bit; halting the CPU; clearing memory', 'تغيير الـ mode bit؛ إيقاف الـ CPU؛ مسح الـ memory'), t('Prevents user code from seizing kernel privileges or crashing the system', 'تمنع كود المستخدم من سرقة صلاحيات الـ kernel أو إيقاف الجهاز')],
        [t('**Memory protection**', '**حماية الـ Memory**'), t('Modifying base/limit or memory-protection registers', 'تعديل registers حماية الـ memory (زي base/limit)'), t('Prevents processes from reading or overwriting other processes or the OS', 'تمنع الـ processes من قراءة أو الكتابة فوق بعضها أو فوق الـ OS')],
      ],
    },
    {
      kind: 'visual',
      id: 'dual-mode',
      title: t('Mode transitions: system call, timer & illegal instruction', 'تحولات الـ mode: الـ system call والـ timer وأمر غير مسموح'),
      caption: t(
        'Trace the full system-call cycle: `user process (mode = 1) → system call traps to kernel (mode = 0) → execute service → return resets mode = 1`.',
        'تابع دورة الـ system call الكاملة: `user process (mode = 1) → system call traps to kernel (mode = 0) → execute service → return resets mode = 1`.',
      ),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: t('Two basic modes — plus multi-mode for VMs', 'وضعان أساسيان — مع multi-mode للـ VMs فقط'),
      body: t(
        'Basic dual-mode protection has ==exactly two modes==: **user mode** and **kernel mode** (“system mode” is just a synonym for kernel mode, **not** a third mode!). Modern CPUs increasingly support **multi-mode operation** by adding a **Virtual Machine Manager (VMM) mode** specifically for running guest virtual machines.',
        'نموذج الحماية الأساسي فيه ==وضعين اتنين بالظبط==: **user mode** والـ **kernel mode** (ومصطلح «system mode» مجرد مرادف لـ kernel mode، **مش** وضع ثالث!). لكن الـ CPUs الحديثة بتدعم بشكل متزايد **multi-mode operation** بإضافة **VMM mode** مخصوص لإدارة الـ guest virtual machines.',
      ),
    },

    part(
      t('The timer: stopping infinite loops', 'الـ Timer: منع الـ infinite loops واحتكار الـ CPU'),
      t(
        'Dual mode blocks illegal instructions, but cannot stop a user program stuck in a legal **infinite loop** — the hardware **timer** guarantees the OS always gets control back.',
        'الـ dual mode بيمنع الأوامر الممنوعة، لكنه لوحده ما يوقفش برنامج عالق في **infinite loop** بأوامر عادية — هنا بيجي دور الـ **timer** اللي بيضمن إن الـ OS يستعيد الـ CPU مهما حصل.',
      ),
    ),
    {
      kind: 'flow',
      title: t('How the timer protects CPU time', 'إزاي الـ timer بيحمي وقت الـ CPU'),
      steps: [
        { icon: 'settings', label: 'Set before scheduling', detail: t('Before scheduling a process, the OS loads the timer (a **privileged** operation).', 'قبل جدولة أي process، الـ OS بيضبط الـ timer (ودي عملية **privileged**).'), tone: 'cyan' },
        { icon: 'timer', label: 'Fixed vs Variable timer', detail: t('**Fixed timer**: interrupts at a constant interval. **Variable timer**: fixed-rate clock + OS-initialized **counter** for any chosen period.', '**Fixed timer**: بيعمل interrupt كل مدة ثابتة. **Variable timer**: ساعة بمعدل ثابت + **counter** بيضبطه الـ OS لأي مدة مطلوبة.'), tone: 'violet' },
        { icon: 'clock', label: 'Clock decrements counter', detail: t('Every tick of the physical clock **decrements the counter** automatically.', 'كل نبضة من الساعة الفيزيائية **بتقلل الـ counter** تلقائيًا.'), tone: 'amber' },
        { icon: 'bell', label: 'Counter = 0 → interrupt', detail: t('When the counter reaches **zero**, hardware generates a timer interrupt.', 'أول ما الـ counter يوصل **صفر**، الـ hardware بيبعت timer interrupt.'), tone: 'rose' },
        { icon: 'shield', label: 'OS regains control', detail: t('Hardware switches to kernel mode; the OS reschedules or **terminates a program exceeding its allotted time**.', 'الـ hardware بيحوّل لـ kernel mode؛ والـ OS يعمل reschedule أو **ينهي البرنامج لو عدّى الوقت المتاح ليه**.'), tone: 'teal' },
      ],
      trap: t(
        'The timer is not just for time-sharing — it prevents infinite loops and CPU hogging in any OS, and **setting the timer is itself privileged** so user code cannot disable it.',
        'الـ timer مش بس للـ time-sharing — وظيفته الأساسية منع الـ infinite loops واحتكار الـ CPU في أي نظام، **وضبط الـ timer نفسه أمر privileged** عشان مفيش برنامج يقفله.',
      ),
    },
    {
      kind: 'hook',
      title: t('Two locks protecting the machine', 'قفلين بيحموا الجهاز'),
      phrase: 'Dual mode guards the instructions; the timer guards the CPU time.',
    },
    {
      kind: 'exam',
      title: t('Final-exam radar: modes, privileges & essay blueprint', 'رادار الفاينل: الأوضاع والصلاحيات وسؤال المقال'),
      body: t(
        'Three final items appear across three papers: two T/F traps (one claiming hardware has three basic modes by separating “system” from “kernel”, and one reversing which mode executes privileged instructions), plus a full **written question** asking you to explain dual-mode operation (**why**, **how**, **privileged instructions**, and **examples** — include the **timer** for a complete answer).',
        'تلات أسئلة فاينل متكررة عبر تلات امتحانات: جملتين صح وغلط (واحدة بتفصل system mode عن kernel mode كوضع ثالث، وواحدة بتعكس الوضع المسموح فيه للـ privileged instructions)، مع **سؤال مقالي كامل** عن الـ dual-mode operation (**ليه**، **وإزاي**، **وتعريف privileged instructions**، **وأمثلة** — وضيف دور الـ **timer** عشان الإجابة تبقى كاملة).',
      ),
      refs: ['s5-three-modes-tf', 's5-privileged-tf', 's5-dual-mode-short'],
    },
    {
      kind: 'recap',
      items: [
        t('Dual mode lets the OS protect itself and other components using a hardware ==mode bit== (`1` = user, `0` = kernel).', 'الـ dual mode بيخلي الـ OS يحمي نفسه وباقي المكونات عن طريق ==mode bit== في الـ hardware (`1` = user، و`0` = kernel).'),
        t('Basic design has **two modes** (user & kernel — “system mode” is a synonym for kernel); multi-mode CPUs add **VMM mode** for guest VMs.', 'التصميم الأساسي فيه **وضعين فقط** (الـ user والـ kernel — و«system mode» مرادف لـ kernel)؛ والـ multi-mode CPUs بتضيف **VMM mode** للـ guest VMs.'),
        t('==Privileged instructions== execute **only in kernel mode** (I/O, timer, interrupts, mode bit, memory protection).', 'الـ ==privileged instructions== بتتنفّذ في **kernel mode بس** (الـ I/O والـ timer والـ interrupts والـ mode bit وحماية الـ memory).'),
        t('Controlled transition: `system call / trap → kernel mode (0) → return resets user mode (1)`.', 'الانتقال المتحكم فيه: `system call / trap → kernel mode (0) → return resets user mode (1)`.'),
        t('**Timer** (fixed or variable): OS sets counter before scheduling; clock decrements it to `0`, raising an interrupt so the OS regains control.', 'الـ **timer** (ثابت أو متغير): الـ OS بيضبط الـ counter قبل الجدولة؛ والساعة بتقلله لحد `0` فيحصل interrupt يرجّع التحكم للـ OS.'),
      ],
    },
  ],
  examFocus: [
    t('Four-step essay template: (1) define user/kernel mode + hardware mode bit; (2) **why** — protect OS & processes; (3) **how** — system call/trap to kernel, return to user; (4) **privileged instructions** + 4 examples + **timer**.', 'قالب إجابة سؤال المقال في 4 خطوات: (1) تعريف user/kernel والـ mode bit؛ (2) **ليه** (الحماية)؛ (3) **إزاي** (system call/trap والرجوع)؛ (4) **privileged instructions** + 4 أمثلة + دور الـ **timer**.'),
    t('T/F trap #1: “system mode” is a synonym for kernel mode, NOT a third basic mode.', 'فخ صح وغلط #1: «system mode» مرادف لـ kernel mode مش وضع ثالث منفصل.'),
    t('T/F trap #2: privileged instructions execute **only in kernel mode** (never user mode).', 'فخ صح وغلط #2: الـ privileged instructions بتتنفّذ في **kernel mode بس** (أبدًا مش user mode).'),
  ],
  keyTerms: [
    { term: 'Dual-mode operation', definition: t('Hardware split between user mode and kernel mode to protect the OS and system components.', 'فصل مدعوم بالـ hardware بين الـ user mode والـ kernel mode لحماية نظام التشغيل والمكونات.') },
    { term: 'Mode bit', definition: t('Hardware bit indicating whether the CPU is currently running user code (1) or kernel code (0).', 'Bit في الـ hardware بيحدد هل الـ CPU شغال حاليًا user code (1) ولا kernel code (0).') },
    { term: 'Privileged instruction', definition: t('Instruction executable only in kernel mode; illegal attempts in user mode trap to the OS.', 'أمر معالج يتنفّذ في kernel mode بس؛ ومحاولة تنفيذه في user mode بتعمل trap للـ OS.') },
    { term: 'VMM mode', definition: t('Extra hardware mode on multi-mode CPUs dedicated to virtual machine managers.', 'وضع hardware إضافي في الـ multi-mode CPUs مخصص لـ virtual machine managers.') },
    { term: 'Variable timer', definition: t('Fixed-rate clock plus OS-initialized counter that interrupts when decremented to zero.', 'ساعة ثابتة المعدل مع counter بيضبطه الـ OS ويعمل interrupt لما يوصل صفر.') },
  ],
}
