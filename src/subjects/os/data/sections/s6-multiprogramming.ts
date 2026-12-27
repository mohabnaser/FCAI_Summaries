import type { Section } from '../../types'
import { part, t } from './helpers'

/** Chapter 1 — Section 6: Multiprogramming, job & CPU scheduling, time-sharing, swapping, and virtual memory. */
export const multiprogramming: Section = {
  id: 'multiprogramming',
  order: 6,
  kicker: 'Lesson 06',
  title: 'Multiprogramming & Time-Sharing',
  shortTitle: 'Multiprogramming',
  summary: t('Keeping multiple jobs in memory to maximize CPU utilization, then extending multiprogramming with rapid timer-driven switching so interactive users get sub-second response.', 'نخلّي كذا job في الـ memory عشان الـ CPU يفضل مشغول، وبعدين نبدّل بسرعة بالـ timer عشان كل مستخدم ياخد رد في أقل من ثانية.'),
  tldr: t(
    '==Multiprogramming== keeps multiple jobs resident in memory to ==maximize CPU utilization== (always keep a process running), while ==time-sharing (multitasking)== adds rapid **timer-driven** switching for interactive computing with ==response time < 1 second==.',
    'الـ ==multiprogramming== بيحتفظ بعدة jobs في الـ memory لتحقيق ==أقصى استغلال للـ CPU== (وجود عملية شغّالة طول الوقت)، والـ ==time-sharing (multitasking)== امتداد ليه بيبدّل سريعًا بالـ **timer** للحوسبة التفاعلية بزمن استجابة ==أقل من ثانية==.',
  ),
  estimatedMinutes: 12,
  quizId: 'quiz-multiprogramming',
  blocks: [
    part(
      t('Multiprogramming: keeping the CPU busy', 'الـ Multiprogramming: تشغيل الـ CPU بدون توقف'),
      t('A **job** is a program waiting to run or running. Every program sometimes stops to wait for I/O, and with only one program in memory the CPU then does nothing. A single user cannot keep both the CPU and I/O devices busy at all times, so **multiprogramming** keeps several jobs in memory: when one waits, the CPU works on another.', 'الـ **job** هو برنامج مستني يشتغل أو شغّال. كل برنامج بيقف أحيانًا يستنى I/O، ولو هو الوحيد في الـ memory الـ CPU بيقعد فاضي. مستخدم واحد ما يقدرش يخلّي الـ CPU وأجهزة الـ I/O مشغولين طول الوقت، فالـ **multiprogramming** بيخلّي كذا job في الـ memory: لما واحدة تستنى، الـ CPU يشتغل على التانية.'),
    ),
    {
      kind: 'lead',
      text: t(
        'Every program alternates between CPU work and I/O waits. In **uniprogramming** (allowing only one process execution at a time), the CPU sits idle during every I/O wait. **Multiprogramming** organizes jobs (code and data) so a **subset of total jobs** from the **job pool** stays resident in memory via **job scheduling** — whenever the running job waits, the OS switches the CPU to another job.',
        'كل برنامج بيتناوب بين شغل الـ CPU وانتظار الـ I/O. في الـ **uniprogramming** (تشغيل process واحدة بس في المرة)، الـ CPU بيفضل فاضي في كل انتظار. أما الـ **multiprogramming** فبينظّم الـ jobs (كود وبيانات) بحيث **جزء من الـ job pool** يفضل في الـ memory عبر **job scheduling** — وأول ما الـ job الشغالة تستنى، الـ OS بيحوّل الـ CPU فورًا لـ job تانية.',
      ),
    },
    {
      kind: 'visual',
      id: 'multiprogramming',
      title: t('Uniprogramming vs Multiprogramming vs Time-Sharing', 'مقارنة الـ Uniprogramming والـ Multiprogramming والـ Time-Sharing'),
      caption: t(
        'Compare all three execution modes on one CPU: uniprogramming leaves idle gaps, multiprogramming fills wait gaps, and time-sharing slices CPU time with timer ticks for fast response.',
        'قارن التلات أنماط على CPU واحد: الـ uniprogramming بيترك فراغات idle، والـ multiprogramming بيملاها، والـ time-sharing بيقسّم وقت الـ CPU بالـ timer لاستجابة سريعة.',
      ),
    },
    {
      kind: 'layers',
      title: t('Memory layout for a multiprogrammed system', 'توزيع الـ memory في نظام multiprogrammed'),
      axis: { top: '0', bottom: '512M' },
      caption: t(
        'Multiple jobs reside in main memory simultaneously alongside the operating system.',
        'عدة jobs موجودة في الـ main memory في نفس الوقت جنب نظام التشغيل.',
      ),
      layers: [
        { label: 'operating system', tone: 'cyan', icon: 'chip' },
        { label: 'job 1', tone: 'violet' },
        { label: 'job 2', tone: 'amber' },
        { label: 'job 3', tone: 'teal' },
        { label: 'job 4', tone: 'rose' },
      ],
    },
    {
      kind: 'versus',
      title: t('Uniprogramming vs Multiprogramming', 'الـ Uniprogramming مقابل الـ Multiprogramming'),
      left: { title: 'Uniprogramming', icon: 'user', tone: 'rose', tagline: t('Allows only ==one process execution at a time==', 'بيشغّل ==process واحدة بس في المرة==') },
      right: { title: 'Multiprogramming', icon: 'layers', tone: 'teal', tagline: t('==More than one process resides in memory==', '==أكتر من process موجودين في الـ memory==') },
      rows: [
        { aspect: t('In memory', 'في الـ memory'), left: t('One user job (+ the OS)', 'برنامج مستخدم واحد بس (+ الـ OS)'), right: t('A subset of jobs from the job pool resides in memory', 'مجموعة jobs من الـ job pool مقيمة في الـ memory') },
        { aspect: t('During I/O wait', 'وقت انتظار الـ I/O'), left: t('CPU sits idle', 'الـ CPU بيفضل فاضي (idle)'), right: t('OS switches CPU to another ready job', 'الـ OS بيحوّل الـ CPU لـ job تانية جاهزة') },
        { aspect: t('Objective', 'الهدف'), left: t('Simple single-job execution', 'تنفيذ بسيط لبرنامج واحد'), right: t('==Maximize CPU utilization== — have some process running at all times', '==أقصى استغلال للـ CPU==: دايمًا فيه process شغّالة') },
      ],
      trap: t(
        'On a **single CPU**, multiprogramming does **NOT** execute two processes at the exact same instant — multiple processes **reside in memory** and CPU execution switches among them. And the objective is to **maximize** (never minimize!) CPU utilization.',
        'على **CPU واحد**، الـ multiprogramming **مش** بينفّذ عمليتين في نفس اللحظة — الصح إن أكتر من process **مقيمة في الـ memory** والـ CPU بيبدّل بينهم. وهدفه **تعظيم (maximize)** استغلال الـ CPU مش تقليله!',
      ),
    },
    {
      kind: 'hook',
      title: t('Core objective of multiprogramming', 'الهدف الأساسي للـ multiprogramming'),
      phrase: 'Maximize CPU utilization — have some process running at all times.',
      body: t('Keeping programs queued in memory is the **mechanism**; maximizing CPU utilization so the processor always has work is the **objective**.', 'إننا نسيب البرامج في الـ memory دي **الوسيلة**، إنما **الهدف** إن الـ CPU يفضل مشغول طول الوقت.'),
    },

    part(
      t('Time-sharing (multitasking), scheduling & memory extensions', 'الـ Time-sharing والجدولة وامتدادات الـ memory'),
      t('Multiprogramming switches only when a job waits, so one long calculation could make everyone else wait. **Time-sharing (multitasking)** is its **logical extension**: a ==timer interrupt== also forces a switch after a short time. The CPU moves between jobs so quickly that users can interact with their programs (**interactive computing**), with ==response time < 1 second==. **Response time** is the wait between your request and the first reaction.', 'الـ multiprogramming بيبدّل بس لما job تستنى، فلو واحدة عندها حسابات طويلة الكل هيستناها. الـ **time-sharing (multitasking)** هو **الامتداد المنطقي** ليه: فيه ==timer interrupt== بيجبر الـ CPU يبدّل بعد وقت قصير. التبديل سريع لدرجة إن كل مستخدم بيتفاعل مع برنامجه (**interactive computing**) والـ ==response time أقل من ثانية==. والـ **response time** هو الوقت من طلبك لحد أول رد.'),
    ),
    {
      kind: 'versus',
      title: t('Multiprogramming vs Time-Sharing (Multitasking)', 'الـ Multiprogramming مقابل الـ Time-Sharing'),
      left: { title: 'Multiprogramming', icon: 'layers', tone: 'teal', tagline: t('Switches on wait to keep CPU busy', 'بيبدّل وقت الانتظار عشان الـ CPU يفضل مشغول') },
      right: { title: 'Time-sharing / Multitasking', icon: 'timer', tone: 'amber', tagline: t('Rapid ==timer-interrupt== switching for interactivity', 'بيبدّل بسرعة بالـ ==timer interrupt== عشان الرد يبقى سريع') },
      rows: [
        { aspect: t('Primary goal', 'الهدف الأساسي'), left: t('==Maximize CPU utilization==', '==أقصى استغلال للـ CPU=='), right: t('Keep ==response time short (< 1 second)== for interactive users', 'الـ ==response time يفضل قصير (أقل من ثانية)== عشان المستخدم يتفاعل') },
        { aspect: t('Switching trigger', 'سبب التبديل'), left: t('Switches among processes when the running one waits (e.g., for I/O)', 'بيبدّل بين العمليات لما العملية الشغالة تضطر تستنى (زي I/O)'), right: t('Switches rapidly among processes using a ==timer interrupt==', 'بيبدّل سريعًا بين العمليات باستخدام ==timer interrupt==') },
        { aspect: t('User model', 'تجربة المستخدم'), left: t('Batch/non-interactive OK; user may not interact live', 'مش شرط تفاعلي أثناء التشغيل'), right: t('Interactive computing — each user has at least one executing program in memory (a **process**)', 'حوسبة تفاعلية — كل مستخدم ليه برنامج شغّال في الـ memory (**process**)') },
      ],
    },
    {
      kind: 'cards',
      title: t('Key supporting concepts (introduced here, detailed in later chapters)', 'مفاهيم مساعدة أساسية'),
      columns: 3,
      items: [
        {
          icon: 'cpu',
          tag: 'Scheduling',
          title: 'Job vs CPU scheduling',
          body: t('**Job scheduling** selects which jobs from the disk job pool load into RAM; **CPU scheduling** chooses which ready job in RAM runs next on the CPU.', 'الـ **job scheduling** بيختار الـ jobs اللي تدخل من الـ disk للـ RAM؛ والـ **CPU scheduling** بيختار أنهي job جاهزة في الـ RAM تاخد الـ CPU.'),
          tone: 'cyan',
        },
        {
          icon: 'repeat',
          tag: 'RAM limit',
          title: 'Swapping',
          body: t('If processes do not all fit in memory, **swapping** moves whole processes in and out between RAM and disk so each can run.', 'لو الـ processes ما كفّتش في الـ RAM، الـ **swapping** بيدخّل ويطلّع عمليات كاملة بين الـ RAM والـ disk.'),
          tone: 'violet',
        },
        {
          icon: 'layers',
          tag: 'Partial load',
          title: 'Virtual memory',
          body: t('Allows execution of processes **not completely in memory**, removing the limit that programs must fit entirely in physical RAM.', 'بتخلّي processes تشتغل وهي **مش كلها في الـ memory**، فينفع نشغّل برامج أكبر من الـ RAM.'),
          tone: 'teal',
        },
      ],
    },
    {
      kind: 'recap',
      items: [
        t('**Uniprogramming** runs one process at a time; ==multiprogramming== keeps multiple jobs in memory and switches on wait to **maximize CPU utilization**.', 'الـ **uniprogramming** يشغّل عملية واحدة في المرة؛ والـ ==multiprogramming== يحتفظ بعدة jobs في الـ memory ويبدّل وقت الانتظار لـ **تعظيم استغلال الـ CPU**.'),
        t('Flow: `job pool → job scheduling → subset in memory → CPU scheduling → switch on wait`.', 'المسار: `job pool → job scheduling → subset in memory → CPU scheduling → switch on wait`.'),
        t('==Time-sharing (multitasking)== extends multiprogramming with rapid **timer-interrupt** switching so interactive ==response time stays short (< 1 s)==.', 'الـ ==time-sharing (multitasking)== امتداد بـ **timer interrupt** سريع عشان الـ ==response time يفضل قصيرًا (< 1 s)==.'),
        t('**Swapping** moves whole processes in/out of RAM; **virtual memory** executes processes **not completely in memory**.', 'الـ **swapping** ينقل عمليات كاملة؛ والـ **virtual memory** تشغّل عمليات **مش موجودة بالكامل في الـ memory**.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Multiprogramming', definition: t('Keeping several jobs in memory and switching when one waits to maximize CPU utilization.', 'كذا job في الـ memory، ونبدّل وقت الانتظار عشان الـ CPU يفضل مشغول.') },
    { term: 'Uniprogramming', definition: t('System allowing only one process execution at a time.', 'process واحدة بس بتشتغل في المرة.') },
    { term: 'Job scheduling', definition: t('Selecting which subset of jobs from the disk job pool is loaded into main memory.', 'اختيار الـ jobs اللي تدخل الـ main memory من الـ job pool.') },
    { term: 'CPU scheduling', definition: t('Choosing which ready process in memory executes next on the CPU.', 'اختيار أنهي process جاهزة في الـ memory تتنفّذ على الـ CPU.') },
    { term: 'Time-sharing (multitasking)', definition: t('Logical extension of multiprogramming using rapid timer-driven switching for < 1 s response time.', 'امتداد للـ multiprogramming بتبديل سريع بالـ timer، والرد أقل من ثانية.') },
    { term: 'Virtual memory', definition: t('Technique allowing execution of processes that are not completely in memory.', 'بتشغّل processes مش كلها في الـ memory.') },
  ],
}
