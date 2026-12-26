import type { Section } from '../../types'
import { part, t } from './helpers'

/** Chapter 1 — Section 6: Multiprogramming, job & CPU scheduling, time-sharing, swapping, and virtual memory. */
export const multiprogramming: Section = {
  id: 'multiprogramming',
  order: 6,
  kicker: 'Lesson 06',
  title: 'Multiprogramming & Time-Sharing',
  shortTitle: 'Multiprogramming',
  summary: t(
    'Keeping multiple jobs in memory to maximize CPU utilization, then extending multiprogramming with rapid timer-driven switching so interactive users get sub-second response.',
    'إبقاء عدة jobs في الـ memory لتعظيم استغلال الـ CPU، ثم توسيع الفكرة بتبديل سريع عبر الـ timer عشان المستخدمين التفاعليين ياخدوا استجابة أقل من ثانية.',
  ),
  tldr: t(
    '==Multiprogramming== keeps multiple jobs resident in memory to ==maximize CPU utilization== (always keep a process running), while ==time-sharing (multitasking)== adds rapid **timer-driven** switching for interactive computing with ==response time < 1 second==.',
    'الـ ==multiprogramming== بيحتفظ بعدة jobs في الـ memory لتحقيق ==أقصى استغلال للـ CPU== (وجود عملية شغّالة طول الوقت)، والـ ==time-sharing (multitasking)== امتداد ليه بيبدّل سريعًا بالـ **timer** للحوسبة التفاعلية بزمن استجابة ==أقل من ثانية==.',
  ),
  estimatedMinutes: 12,
  quizId: 'quiz-multiprogramming',
  blocks: [
    part(
      t('Multiprogramming: keeping the CPU busy', 'الـ Multiprogramming: تشغيل الـ CPU بدون توقف'),
      t(
        'A single user cannot keep both the CPU and I/O devices busy at all times — **multiprogramming** is needed for efficiency.',
        'مستخدم واحد ما يقدرش يخلّي الـ CPU وأجهزة الـ I/O مشغولين طول الوقت — وعشان كده الـ **multiprogramming** ضروري للكفاءة.',
      ),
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
      left: { title: 'Uniprogramming', icon: 'user', tone: 'rose', tagline: t('Allows only ==one process execution at a time==', 'يسمح بتنفيذ ==process واحدة فقط في المرة==') },
      right: { title: 'Multiprogramming', icon: 'layers', tone: 'teal', tagline: t('==More than one process resides in memory==', '==أكتر من process مقيمة في الـ memory==') },
      rows: [
        { aspect: t('In memory', 'في الـ memory'), left: t('One user job (+ the OS)', 'برنامج مستخدم واحد فقط (+ الـ OS)'), right: t('A subset of jobs from the job pool resides in memory', 'مجموعة jobs من الـ job pool مقيمة في الـ memory') },
        { aspect: t('During I/O wait', 'أثناء انتظار الـ I/O'), left: t('CPU sits idle', 'الـ CPU بيفضل فاضي (idle)'), right: t('OS switches CPU to another ready job', 'الـ OS بيحوّل الـ CPU لـ job تانية جاهزة') },
        { aspect: t('Objective', 'الهدف'), left: t('Simple single-job execution', 'تنفيذ بسيط لبرنامج واحد'), right: t('==Maximize CPU utilization== — have some process running at all times', '==تعظيم استغلال الـ CPU== — وجود process شغّالة طول الوقت') },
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
      body: t(
        'Keeping programs queued in memory is the **mechanism**; maximizing CPU utilization so the processor always has work is the **objective**.',
        'إبقاء البرامج في الـ memory هو **الوسيلة**؛ أما تعظيم استغلال الـ CPU عشان يفضل شغّال دايمًا فهو **الهدف**.',
      ),
    },

    part(
      t('Time-sharing (multitasking), scheduling & memory extensions', 'الـ Time-sharing والجدولة وامتدادات الـ memory'),
      t(
        '**Time-sharing (multitasking)** is a **logical extension of multiprogramming** in which the CPU switches jobs so frequently — driven by a ==timer interrupt== — that users can interact with each running program (**interactive computing**), keeping ==response time < 1 second==.',
        'الـ **time-sharing (multitasking)** هو **امتداد منطقي للـ multiprogramming** بيبدّل فيه الـ CPU بين الـ jobs بسرعة عالية — عبر ==timer interrupt== — بحيث المستخدمين يتفاعلوا مع برامجهم مباشرة (**interactive computing**) بزمن استجابة ==أقل من ثانية==.',
      ),
    ),
    {
      kind: 'versus',
      title: t('Multiprogramming vs Time-Sharing (Multitasking)', 'الـ Multiprogramming مقابل الـ Time-Sharing'),
      left: { title: 'Multiprogramming', icon: 'layers', tone: 'teal', tagline: t('Switches on wait to keep CPU busy', 'تبديل وقت الانتظار لإشغال الـ CPU') },
      right: { title: 'Time-sharing / Multitasking', icon: 'timer', tone: 'amber', tagline: t('Rapid ==timer-interrupt== switching for interactivity', 'تبديل سريع بـ ==timer interrupt== للاستجابة الفورية') },
      rows: [
        { aspect: t('Primary goal', 'الهدف الأساسي'), left: t('==Maximize CPU utilization==', '==تعظيم استغلال الـ CPU=='), right: t('Keep ==response time short (< 1 second)== for interactive users', 'إبقاء ==زمن الاستجابة قصيرًا (أقل من ثانية)== للتفاعل المباشر') },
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
          body: t('Allows execution of processes **not completely in memory**, removing the limit that programs must fit entirely in physical RAM.', 'تسمح بتنفيذ processes **غير موجودة بالكامل في الـ memory**، فينفع تشغيل برامج أكبر من حجم الـ RAM.'),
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
    { term: 'Multiprogramming', definition: t('Keeping several jobs in memory and switching when one waits to maximize CPU utilization.', 'الاحتفاظ بعدة jobs في الـ memory والتبديل وقت الانتظار لتعظيم استغلال الـ CPU.') },
    { term: 'Uniprogramming', definition: t('System allowing only one process execution at a time.', 'نظام يسمح بتنفيذ process واحدة فقط في الوقت الواحد.') },
    { term: 'Job scheduling', definition: t('Selecting which subset of jobs from the disk job pool is loaded into main memory.', 'اختيار مجموعة الـ jobs من الـ job pool لتحميلها في الـ main memory.') },
    { term: 'CPU scheduling', definition: t('Choosing which ready process in memory executes next on the CPU.', 'اختيار أنهي process جاهزة في الـ memory تتنفّذ على الـ CPU.') },
    { term: 'Time-sharing (multitasking)', definition: t('Logical extension of multiprogramming using rapid timer-driven switching for < 1 s response time.', 'امتداد للـ multiprogramming بتبديل سريع بالـ timer لزمن استجابة أقل من ثانية.') },
    { term: 'Virtual memory', definition: t('Technique allowing execution of processes that are not completely in memory.', 'تقنية تسمح بتنفيذ processes غير موجودة بالكامل في الـ memory.') },
  ],
}
