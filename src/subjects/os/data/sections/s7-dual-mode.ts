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
    'How hardware and the OS protect the system from buggy or malicious programs: a hardware mode bit splits user and kernel mode, privileged instructions run only in kernel mode, and a timer prevents infinite loops.',
    'إزاي الـ hardware ونظام التشغيل بيحموا النظام من البرامج المعيوبة أو الخبيثة: mode bit في الـ hardware بيفصل الـ user mode عن الـ kernel mode، والـ privileged instructions بتشتغل في الـ kernel mode بس، والـ timer بيمنع الـ infinite loops.',
  ),
  tldr: t(
    'A hardware ==mode bit== splits execution into **user mode** (`1`) and **kernel mode** (`0`), acting as a rudimentary protection mechanism by restricting ==privileged instructions== to **kernel mode only**; a hardware **timer** guarantees the OS always regains the CPU.',
    'الـ ==mode bit== في الـ hardware بيفصل التشغيل بين **user mode** (`1`) و**kernel mode** (`0`) كآلية حماية أساسية تقصر الـ ==privileged instructions== على **kernel mode فقط**؛ والـ **timer** بيضمن إن الـ OS يستعيد الـ CPU دايمًا.',
  ),
  estimatedMinutes: 12,
  quizId: 'quiz-dual-mode',
  blocks: [
    part(
      t('Why the OS needs hardware protection', 'ليه نظام التشغيل محتاج حماية من الـ hardware؟'),
      t(
        'Operating systems are **interrupt driven** by hardware and handle software **traps/exceptions** (like division by zero or system calls) — while also guarding against **infinite loops** and processes attempting to **modify each other or the operating system**.',
        'أنظمة التشغيل بتشتغل **interrupt driven** وبتتعامل مع الـ **traps** (زي القسمة على صفر أو الـ system calls) — وفي نفس الوقت لازم تحمي النظام من الـ **infinite loops** ومن أي process تحاول **تعدّل في بيانات عملية تانية أو في الـ OS**.',
      ),
    ),

    part(
      t('Dual-mode operation & privileged instructions', 'الـ Dual-mode operation والـ privileged instructions'),
      t(
        '**Dual-mode operation** functions as a **rudimentary form of protection**: by separating restricted **user mode** from unrestricted **kernel mode** and allowing potentially harmful operations only in kernel mode, user programs cannot directly corrupt hardware, other processes, or the OS.',
        'الـ **dual-mode operation** بيعمل كـ **آلية حماية أساسية (rudimentary protection)**: عن طريق فصل **user mode** المقيّد عن **kernel mode** الكامل وقصر العمليات الحساسة على الـ kernel mode فقط، فمفيش برنامج مستخدم يقدر يخرّب الـ hardware أو باقي الـ processes أو الـ OS.',
      ),
    ),
    {
      kind: 'versus',
      title: t('User mode vs Kernel mode', 'وضع المستخدم (User mode) مقابل وضع النواة (Kernel mode)'),
      left: { title: 'User mode', icon: 'user', tone: 'amber', tagline: t('Restricted mode for user applications', 'وضع مقيّد لتطبيقات المستخدم') },
      right: { title: 'Kernel mode', icon: 'shield', tone: 'cyan', tagline: t('Full OS mode (also called system, supervisor, or privileged mode)', 'وضع نظام التشغيل الكامل (ويُسمّى أيضًا system أو supervisor mode)') },
      rows: [
        { aspect: t('Mode bit', 'قيمة الـ mode bit'), left: t('**1** — indicates CPU is executing **user code**', '**1** — معناه الـ CPU بينفّذ **كود مستخدم**'), right: t('**0** — indicates CPU is executing **kernel code**', '**0** — معناه الـ CPU بينفّذ **كود الـ kernel**') },
        { aspect: t('Privileged instructions', 'الأوامر ذات الصلاحية'), left: t('**Forbidden** — hardware treats attempt as illegal and traps to the OS', '**ممنوعة** — الـ hardware يوقفها كأمر غير قانوني ويبعت trap للـ OS'), right: t('==Allowed== — executable **only in kernel mode**', '==مسموحة== — تتنفّذ في **kernel mode فقط**') },
        { aspect: t('Transitions', 'الانتقال بين الوضعين'), left: t('Return from system call/interrupt sets mode bit back to `1`', 'الرجوع من system call أو interrupt يرجّع الـ mode bit إلى `1`'), right: t('**System call, trap, or hardware interrupt** switches mode bit to `0`', '**System call أو trap أو hardware interrupt** يحوّل الـ mode bit إلى `0`') },
      ],
      trap: t(
        'The **mode bit** indicates whether the CPU is running **user code (`1`) or kernel code (`0`)** — NOT whether the current process has been interrupted. And basic dual-mode hardware has **two modes** (“system mode” is just a synonym for kernel mode, not a third mode).',
        'الـ **mode bit** بيوضح هل الـ CPU بينفّذ **كود مستخدم (`1`) ولا كود kernel (`0`)** — مش هل العملية اتقطعت ولا لأ! والتصميم الأساسي فيه **وضعان فقط** (كلمة system mode مرادف لـ kernel mode مش وضع تالت).',
      ),
    },
    {
      kind: 'definition',
      term: 'Privileged instruction',
      definition: t(
        'A machine instruction that could cause harm if misused, designated by hardware as executable ==only in kernel mode== (never in user mode, and never in both).',
        'أمر معالج حساس قد يضر النظام لو استُخدم خطأ، فيقصر الـ hardware تنفيذه على ==kernel mode فقط== (مش في user mode ومش في الاتنين).',
      ),
      detail: t(
        'If a user program tries to execute a privileged instruction, hardware blocks it and **traps to the OS**. To perform a protected task legally, the user program issues a **system call**, which traps into kernel mode so the OS performs it safely and returns to user mode.',
        'لو برنامج مستخدم حاول ينفّذ أمر privileged، الـ hardware بيمنعه ويعمل **trap للـ OS**. وعشان ينفّذ خدمة محمية بشكل شرعي، لازم ينادي **system call** يدخل الـ kernel ينفذها ويرجع تاني لـ user mode.',
      ),
    },
    {
      kind: 'table',
      caption: t(
        'Classic examples of **privileged instructions** and why each is restricted to kernel mode.',
        'أشهر أمثلة الـ **privileged instructions** وليه كل واحدة مقصورة على الـ kernel mode.',
      ),
      headers: [
        t('Category', 'الفئة'),
        t('Examples', 'أمثلة الأوامر'),
        t('Protection Purpose', 'سبب الحماية'),
      ],
      rows: [
        [t('**I/O control**', '**التحكم في الـ I/O**'), t('Direct I/O instructions; editing device-status table', 'تنفيذ I/O مباشر؛ تعديل جدول الأجهزة'), t('Prevents apps from corrupting disks or other users’ files', 'يمنع التطبيقات من إتلاف الأقراص أو ملفات الغير')],
        [t('**Timer control**', '**التحكم في الـ Timer**'), t('Setting, resetting, or disabling the hardware timer', 'ضبط أو تصفير أو تعطيل الـ timer'), t('Prevents a program from cancelling its time limit', 'يمنع أي برنامج من إلغاء حده الزمني واحتكار الـ CPU')],
        [t('**Interrupt control**', '**التحكم في الـ Interrupts**'), t('Enabling or disabling hardware interrupts', 'تفعيل أو تعطيل الـ hardware interrupts'), t('Prevents user code from silencing the OS', 'يمنع كود المستخدم من إسكات الـ OS')],
        [t('**Mode & CPU control**', '**الوضع والـ CPU**'), t('Switching to kernel mode; halting CPU; clearing memory', 'تغيير الـ mode bit؛ إيقاف الـ CPU؛ مسح الـ memory'), t('Prevents seizing privileges or crashing/wiping the system', 'يمنع سرقة صلاحيات الـ kernel أو مسح الذاكرة')],
      ],
    },
    {
      kind: 'visual',
      id: 'dual-mode',
      title: t('User / Kernel boundary crossing & live timer countdown', 'عبور حد User / Kernel وعداد الـ Timer الحي'),
      caption: t(
        'Step through a system call (`mode = 1 → 0 → 1`), a live decrementing timer (`counter → 0`), and a blocked illegal instruction.',
        'تتبّع الـ system call (`mode = 1 → 0 → 1`)، والـ timer وهو بيعد تنازليًا لحد `0`، ومحاولة تنفيذ أمر ممنوع في user mode.',
      ),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: t('Multi-mode CPUs for virtualization', 'تعدد الأوضاع (Multi-mode) للـ Virtualization'),
      body: t(
        'While basic hardware protection uses **two modes** (user & kernel), modern CPUs increasingly support **multi-mode operation** by adding a **Virtual Machine Manager (VMM) mode** dedicated to managing guest virtual machines.',
        'بينما الحماية الأساسية تستخدم **وضعين** (user وkernel)، الـ CPUs الحديثة بتضيف **VMM mode** مخصص لإدارة الـ guest virtual machines (multi-mode operation).',
      ),
    },

    part(
      t('The timer: stopping infinite loops', 'الـ Timer: منع الـ infinite loops واحتكار الـ CPU'),
      t(
        'Dual mode blocks illegal instructions, but cannot stop a user program stuck in a legal **infinite loop** — the **timer** guarantees the OS always regains control.',
        'الـ dual mode بيمنع الأوامر الممنوعة، لكنه لوحده ما يوقفش برنامج عالق في **infinite loop** — هنا الـ **timer** بيضمن رجوع التحكم للـ OS.',
      ),
    ),
    {
      kind: 'flow',
      title: t('How the hardware timer reclaims the CPU', 'إزاي الـ timer بيستعيد الـ CPU'),
      steps: [
        { icon: 'settings', label: 'OS loads timer', detail: t('Before scheduling a process, the OS sets the timer (a **privileged** operation).', 'قبل جدولة الـ process، الـ OS بيضبط الـ timer (أمر **privileged**).'), tone: 'cyan' },
        { icon: 'timer', label: 'Fixed or variable', detail: t('**Fixed**: constant period. **Variable**: fixed-rate clock + OS-initialized **counter**.', '**Fixed**: مدة ثابتة. **Variable**: ساعة ثابتة + **counter** بيحدده الـ OS.'), tone: 'violet' },
        { icon: 'clock', label: 'Clock decrements', detail: t('Every clock tick **decrements the counter** automatically.', 'كل نبضة ساعة **بتنقص الـ counter** تلقائيًا.'), tone: 'amber' },
        { icon: 'bell', label: 'Counter = 0 → IRQ', detail: t('Reaching **zero** raises a timer interrupt into kernel mode.', 'الوصول إلى **صفر** يبعت timer interrupt ويدخل kernel mode.'), tone: 'rose' },
        { icon: 'shield', label: 'OS regains control', detail: t('OS reschedules another process or terminates a runaway program.', 'الـ OS يجدول عملية تانية أو ينهي البرنامج لو تجاوز وقته.'), tone: 'teal' },
      ],
    },
    {
      kind: 'hook',
      title: t('Two locks protecting the machine', 'قفلان يحميان النظام'),
      phrase: 'Dual mode guards the instructions; the timer guards the CPU time.',
    },
    {
      kind: 'recap',
      items: [
        t('Dual mode protects the OS and processes using a hardware ==mode bit== (`1` = user code, `0` = kernel code — two basic modes; “system” is a synonym for kernel).', 'الـ dual mode بيحمي النظام بـ ==mode bit== في الـ hardware (`1` للـ user، و`0` للـ kernel — وضعان أساسيان وsystem مرادف لـ kernel).'),
        t('==Privileged instructions== (I/O, timer, interrupts, mode switch, halt, clear memory) run **only in kernel mode**; user attempts trap to the OS.', 'الـ ==privileged instructions== بتشتغل في **kernel mode فقط**؛ وأي محاولة في user mode بتعمل trap للـ OS.'),
        t('Controlled entry: `user (mode = 1) → system call / trap → kernel (mode = 0) → execute → return (mode = 1)`.', 'الدخول الآمن: `user (mode = 1) → system call / trap → kernel (mode = 0) → execute → return (mode = 1)`.'),
        t('**Timer** (fixed/variable) interrupts when its counter hits `0`, preventing infinite loops and CPU hogging.', 'الـ **timer** بيعمل interrupt لما الـ counter يوصل `0` عشان يمنع الـ infinite loops واحتكار الـ CPU.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Dual-mode operation', definition: t('Hardware split between user mode (1) and kernel mode (0) providing rudimentary OS protection.', 'فصل مدعوم بالـ hardware بين user mode وkernel mode كحماية أساسية للنظام.') },
    { term: 'Mode bit', definition: t('Hardware bit indicating whether the CPU is executing user code (1) or kernel code (0).', 'Bit في الـ hardware يوضح هل الـ CPU ينفّذ كود مستخدم (1) أم كود kernel (0).') },
    { term: 'Privileged instruction', definition: t('Potentially harmful instruction executable only in kernel mode; user attempts trap to the OS.', 'أمر حساس يتنفّذ في kernel mode فقط؛ ومحاولة تنفيذه في user mode تعمل trap.') },
    { term: 'VMM mode', definition: t('Extra hardware mode on multi-mode CPUs dedicated to virtual machine managers.', 'وضع hardware إضافي في الـ multi-mode CPUs مخصص لمدير الأجهزة الافتراضية.') },
    { term: 'Variable timer', definition: t('Fixed-rate clock plus OS-initialized counter that interrupts when decremented to zero.', 'ساعة ثابتة مع counter يضبطه الـ OS ويعمل interrupt عند الوصول لصفر.') },
  ],
}
