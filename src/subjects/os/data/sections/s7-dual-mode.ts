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
  tldr: t('A hardware ==mode bit== splits execution into **user mode** (`1`) and **kernel mode** (`0`), acting as a rudimentary protection mechanism by restricting ==privileged instructions== to **kernel mode only**; a hardware **timer** guarantees the OS always regains the CPU.', 'الـ ==mode bit== في الـ hardware بيفصل بين **user mode** (`1`) و**kernel mode** (`0`)، وده شكل بسيط من الحماية: الـ ==privileged instructions== بتشتغل في الـ **kernel mode بس**. والـ **timer** بيضمن إن الـ OS ياخد الـ CPU تاني دايمًا.'),
  estimatedMinutes: 12,
  quizId: 'quiz-dual-mode',
  blocks: [
    part(
      t('Why the OS needs hardware protection', 'ليه نظام التشغيل محتاج حماية من الـ hardware؟'),
      t('All programs share the same CPU, memory and devices, so one bad program could harm everyone. The OS gets control through interrupts: it is **interrupt driven** by hardware and handles software **traps/exceptions** (like division by zero or system calls). But it cannot watch every instruction by itself. It needs the hardware to stop programs that run in an **infinite loop** or try to **modify each other or the operating system**.', 'كل البرامج بتستخدم نفس الـ CPU والـ memory والأجهزة، فبرنامج واحد وحش ممكن يضر الكل. الـ OS بياخد التحكم عن طريق الـ interrupts: هو **interrupt driven** وبيتعامل مع الـ **traps/exceptions** (زي القسمة على صفر أو الـ system calls). بس ما يقدرش يراقب كل instruction بنفسه، فمحتاج الـ hardware يوقف أي برنامج داخل في **infinite loop** أو بيحاول **يعدّل في process تانية أو في الـ OS**.'),
    ),

    part(
      t('Dual-mode operation & privileged instructions', 'الـ Dual-mode operation والـ privileged instructions'),
      t('Some instructions are dangerous, such as controlling a device or stopping the CPU. The CPU needs a way to know who is asking: a user program or the OS. The hardware keeps one bit for this, the **mode bit**. In **user mode** dangerous instructions are refused; in **kernel mode** everything is allowed. **Dual-mode operation** is therefore a **rudimentary form of protection**. A program that needs such a service asks the OS with a **system call**.', 'فيه instructions خطيرة، زي التحكم في جهاز أو إيقاف الـ CPU. فالـ CPU محتاج يعرف مين اللي بيطلب: برنامج مستخدم ولا الـ OS؟ الـ hardware بيحتفظ بـ bit واحدة لكده، الـ **mode bit**. في الـ **user mode** الحاجات الخطيرة مرفوضة، وفي الـ **kernel mode** كله مسموح. عشان كده الـ **dual-mode operation** هو **شكل بسيط من الحماية (rudimentary protection)**. ولو برنامج محتاج خدمة من دي بيطلبها من الـ OS بـ **system call**.'),
    ),
    {
      kind: 'versus',
      title: t('User mode vs Kernel mode', 'الـ User mode والـ Kernel mode'),
      left: { title: 'User mode', icon: 'user', tone: 'amber', tagline: t('Restricted mode for user applications', 'وضع محدود لبرامج المستخدم') },
      right: { title: 'Kernel mode', icon: 'shield', tone: 'cyan', tagline: t('Full OS mode (also called system, supervisor, or privileged mode)', 'وضع الـ OS وفيه كل الصلاحيات (واسمه كمان system أو supervisor أو privileged mode)') },
      rows: [
        { aspect: t('Mode bit', 'الـ mode bit'), left: t('**1** — indicates CPU is executing **user code**', '**1** — معناه الـ CPU بينفّذ **كود مستخدم**'), right: t('**0** — indicates CPU is executing **kernel code**', '**0** — معناه الـ CPU بينفّذ **كود الـ kernel**') },
        { aspect: t('Privileged instructions', 'الـ privileged instructions'), left: t('**Forbidden** — hardware treats attempt as illegal and traps to the OS', '**ممنوعة**: الـ hardware بيعتبرها illegal ويعمل trap للـ OS'), right: t('==Allowed== — executable **only in kernel mode**', '==مسموحة==: بتتنفّذ في الـ **kernel mode بس**') },
        { aspect: t('Transitions', 'إمتى بنتنقل'), left: t('Return from system call/interrupt sets mode bit back to `1`', 'لما نرجع من system call أو interrupt الـ mode bit بيرجع `1`'), right: t('**System call, trap, or hardware interrupt** switches mode bit to `0`', 'أي **system call أو trap أو hardware interrupt** بيخلّي الـ mode bit يبقى `0`') },
      ],
      trap: t(
        'The **mode bit** indicates whether the CPU is running **user code (`1`) or kernel code (`0`)** — NOT whether the current process has been interrupted. And basic dual-mode hardware has **two modes** (“system mode” is just a synonym for kernel mode, not a third mode).',
        'الـ **mode bit** بيوضح هل الـ CPU بينفّذ **كود مستخدم (`1`) ولا كود kernel (`0`)** — مش هل العملية اتقطعت ولا لأ! والتصميم الأساسي فيه **two modes بس** (الـ system mode اسم تاني للـ kernel mode، مش mode تالت).',
      ),
    },
    {
      kind: 'definition',
      term: 'Privileged instruction',
      definition: t(
        'A machine instruction that could cause harm if misused, designated by hardware as executable ==only in kernel mode== (never in user mode, and never in both).',
        'instruction ممكن تضر النظام لو استُخدمت غلط، فالـ hardware بينفّذها ==في الـ kernel mode بس== (مش في الـ user mode ومش في الاتنين).',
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
        'أشهر الـ **privileged instructions** وليه كل واحدة في الـ kernel mode بس.',
      ),
      headers: [
        t('Category', 'النوع'),
        t('Examples', 'أمثلة'),
        t('Protection Purpose', 'ليه ممنوعة'),
      ],
      rows: [
        [t('**I/O control**', '**التحكم في الـ I/O**'), t('Direct I/O instructions; editing device-status table', 'I/O مباشر، أو تعديل الـ device-status table'), t('Prevents apps from corrupting disks or other users’ files', 'عشان الـ apps متبوّظش الـ disk أو ملفات غيرها')],
        [t('**Timer control**', '**التحكم في الـ Timer**'), t('Setting, resetting, or disabling the hardware timer', 'ضبط الـ timer أو تصفيره أو قفله'), t('Prevents a program from cancelling its time limit', 'عشان مفيش برنامج يلغي وقته وياخد الـ CPU لوحده')],
        [t('**Interrupt control**', '**التحكم في الـ Interrupts**'), t('Enabling or disabling hardware interrupts', 'تشغيل أو قفل الـ hardware interrupts'), t('Prevents user code from silencing the OS', 'عشان الـ user code ميسكّتش الـ OS')],
        [t('**Mode & CPU control**', '**الوضع والـ CPU**'), t('Switching to kernel mode; halting CPU; clearing memory', 'التحويل للـ kernel mode، إيقاف الـ CPU، مسح الـ memory'), t('Prevents seizing privileges or crashing/wiping the system', 'عشان محدش ياخد صلاحيات الـ kernel أو يوقّع النظام')],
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
      title: t('Multi-mode CPUs for virtualization', 'الـ multi-mode CPUs للـ virtualization'),
      body: t(
        'While basic hardware protection uses **two modes** (user & kernel), modern CPUs increasingly support **multi-mode operation** by adding a **Virtual Machine Manager (VMM) mode** dedicated to managing guest virtual machines.',
        'الحماية الأساسية فيها **two modes** (user و kernel)، بس الـ CPUs الحديثة بتزوّد **VMM mode** لإدارة الـ guest virtual machines، وده اسمه **multi-mode operation**.',
      ),
    },

    part(
      t('The timer: stopping infinite loops', 'الـ Timer: منع الـ infinite loops واحتكار الـ CPU'),
      t('Dual mode blocks illegal instructions, but `while(true)` is completely legal and could keep the CPU forever. The OS is also a program: if it does not have the CPU, it cannot stop anyone. So before it gives the CPU away, it sets a hardware **timer**, like an alarm clock, that interrupts when the time is over and returns control to the OS.', 'الـ dual mode بيمنع الـ instructions الممنوعة، بس `while(true)` مسموحة عادي وممكن تاخد الـ CPU للأبد. والـ OS نفسه برنامج: لو الـ CPU مش معاه، مش هيقدر يوقف حد. عشان كده قبل ما يسلّم الـ CPU بيظبط **timer** في الـ hardware، زي المنبّه، يعمل interrupt لما الوقت يخلص ويرجّع التحكم للـ OS.'),
    ),
    {
      kind: 'flow',
      title: t('How the hardware timer reclaims the CPU', 'إزاي الـ timer بيستعيد الـ CPU'),
      steps: [
        { icon: 'settings', label: 'OS loads timer', detail: t('Before scheduling a process, the OS sets the timer (a **privileged** operation).', 'قبل ما الـ process تاخد الـ CPU، الـ OS بيظبط الـ timer (عملية **privileged**).'), tone: 'cyan' },
        { icon: 'timer', label: 'Fixed or variable', detail: t('**Fixed**: constant period. **Variable**: fixed-rate clock + OS-initialized **counter**.', '**Fixed**: مدة ثابتة. **Variable**: ساعة ثابتة + **counter** بيحدده الـ OS.'), tone: 'violet' },
        { icon: 'clock', label: 'Clock decrements', detail: t('Every clock tick **decrements the counter** automatically.', 'كل نبضة ساعة **بتنقص الـ counter** تلقائيًا.'), tone: 'amber' },
        { icon: 'bell', label: 'Counter = 0 → IRQ', detail: t('Reaching **zero** raises a timer interrupt into kernel mode.', 'لما يوصل **صفر** بيحصل timer interrupt وندخل الـ kernel mode.'), tone: 'rose' },
        { icon: 'shield', label: 'OS regains control', detail: t('OS reschedules another process or terminates a runaway program.', 'الـ OS يدّي الـ CPU لـ process تانية، أو ينهي البرنامج اللي مش راضي يقف.'), tone: 'teal' },
      ],
    },
    {
      kind: 'hook',
      title: t('Two locks protecting the machine', 'قفلين بيحموا الجهاز'),
      phrase: 'Dual mode guards the instructions; the timer guards the CPU time.',
    },
    {
      kind: 'recap',
      items: [
        t('Dual mode protects the OS and processes using a hardware ==mode bit== (`1` = user code, `0` = kernel code — two basic modes; “system” is a synonym for kernel).', 'الـ dual mode بيحمي النظام بـ ==mode bit== في الـ hardware (`1` للـ user، و`0` للـ kernel — two modes بس، والـ system اسم تاني للـ kernel).'),
        t('==Privileged instructions== (I/O, timer, interrupts, mode switch, halt, clear memory) run **only in kernel mode**; user attempts trap to the OS.', 'الـ ==privileged instructions== بتشتغل في **kernel mode فقط**؛ وأي محاولة في user mode بتعمل trap للـ OS.'),
        t('Controlled entry: `user (mode = 1) → system call / trap → kernel (mode = 0) → execute → return (mode = 1)`.', 'الدخول الآمن: `user (mode = 1) → system call / trap → kernel (mode = 0) → execute → return (mode = 1)`.'),
        t('**Timer** (fixed/variable) interrupts when its counter hits `0`, preventing infinite loops and CPU hogging.', 'الـ **timer** بيعمل interrupt لما الـ counter يوصل `0` عشان يمنع الـ infinite loops واحتكار الـ CPU.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Dual-mode operation', definition: t('Hardware split between user mode (1) and kernel mode (0) providing rudimentary OS protection.', 'الـ hardware بيفصل بين user mode (1) و kernel mode (0)، وده شكل بسيط من الحماية.') },
    { term: 'Mode bit', definition: t('Hardware bit indicating whether the CPU is executing user code (1) or kernel code (0).', 'Bit في الـ hardware يوضح هل الـ CPU ينفّذ كود مستخدم (1) أم كود kernel (0).') },
    { term: 'Privileged instruction', definition: t('Potentially harmful instruction executable only in kernel mode; user attempts trap to the OS.', 'instruction خطيرة بتتنفّذ في الـ kernel mode بس، ولو اتجربت في الـ user mode بيحصل trap.') },
    { term: 'VMM mode', definition: t('Extra hardware mode on multi-mode CPUs dedicated to virtual machine managers.', 'mode زيادة في الـ multi-mode CPUs للـ virtual machine manager.') },
    { term: 'Variable timer', definition: t('Fixed-rate clock plus OS-initialized counter that interrupts when decremented to zero.', 'clock ثابت ومعاه counter الـ OS بيظبطه، وبيعمل interrupt لما يوصل صفر.') },
  ],
}
