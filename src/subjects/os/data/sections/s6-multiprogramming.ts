import type { Section } from '../../types'
import { part, t } from './helpers'

/** Chapter 1 — Section 6: Multiprogramming, uniprogramming vs uniprocessing, and time-sharing (multitasking). */
export const multiprogramming: Section = {
  id: 'multiprogramming',
  order: 6,
  kicker: 'Lesson 06',
  title: 'Multiprogramming & Time-Sharing',
  shortTitle: 'Multiprogramming',
  summary: t(
    'How multiprogramming eliminates idle CPU gaps to maximize CPU utilization, and how time-sharing adds rapid timer-interrupt switching for short interactive response times under 1 second.',
    'إزاي الـ multiprogramming بيلغي فترات فراغ الـ CPU عشان يرفع استغلاله لأقصى حد، وإزاي الـ time-sharing بيزوّد تبديل سريع بالـ timer interrupt عشان الرد التفاعلي يفضل أقل من ثانية.',
  ),
  tldr: t(
    '==Multiprogramming== keeps multiple jobs resident in memory and switches on wait to ==maximize CPU utilization== (always keep a process running); ==time-sharing (multitasking)== adds rapid **timer-interrupt** switching so interactive ==response time stays short (under 1 second)==.',
    'الـ ==multiprogramming== بيحط كذا job في الـ memory ويبدّل وقت الانتظار لتحقيق ==أقصى استغلال للـ CPU== (دايمًا فيه process شغّالة)؛ والـ ==time-sharing (multitasking)== بيزوّد تبديل سريع بالـ **timer interrupt** عشان ==الـ response time يفضل قصير (أقل من ثانية)==.',
  ),
  estimatedMinutes: 10,
  quizId: 'quiz-multiprogramming',
  blocks: [
    part(
      t('Multiprogramming: eliminating idle CPU gaps', 'الـ Multiprogramming: إنهاء وقت فراغ الـ CPU'),
      t(
        'A single program never keeps the CPU busy 100% of the time — it computes for a moment, then stops to wait for a slow disk or network read. In **uniprogramming** (only one process executing at a time), the CPU sits idle during every I/O wait. **Multiprogramming** keeps a **subset of jobs** from the **job pool** resident in memory simultaneously so the instant one job waits, the OS switches the CPU to another ready job.',
        'مفيش برنامج واحد يقدر يشغّل الـ CPU طول الوقت — البرنامج بيحسب شوية وبعدين يقف يستنى الـ disk أو الشبكة. في الـ **uniprogramming** (تشغيل process واحدة بس في المرة)، الـ CPU بيقعد فاضي في كل انتظار. أما الـ **multiprogramming** فبيخلّي **مجموعة jobs** من الـ **job pool** موجودين في الـ memory مع بعض، وأول ما واحدة تستنى الـ I/O، الـ OS يحوّل الـ CPU فورًا لواحدة تانية جاهزة.',
      ),
    ),
    {
      kind: 'trace',
      title: t('Worked 2-job trace: Jobs A & B each need CPU 4 s → I/O 4 s → CPU 4 s', 'مثال عملي بـ 2 jobs: كل واحدة محتاجة CPU 4 s ← I/O 4 s ← CPU 4 s'),
      headers: [
        t('Mode (1 CPU)', 'النظام (على CPU واحد)'),
        t('How Jobs A & B run', 'الجدول الزمني'),
        t('Total Time', 'الوقت الكلي'),
        t('CPU Utilization & Response', 'استغلال الـ CPU والرد'),
      ],
      rows: [
        {
          cells: [
            t('**Uniprogramming**', '**Uniprogramming**'),
            t('Run A (`12 s`, CPU idle `4 s`), then B (`12 s`, CPU idle `4 s`)', 'نشغّل A (`12 s` منهم `4 s` فراغ)، وبعدين B (`12 s` منهم `4 s` فراغ)'),
            t('`24 s`'),
            t('**67%** busy (`16/24`) — `8 s` wasted idle!', '**67%** بس (`16/24`) — `8 s` ضايعين فاضي!'),
          ],
        },
        {
          highlight: true,
          cells: [
            t('**Multiprogramming**', '**Multiprogramming**'),
            t('While A waits on I/O (`t = 4..8`), CPU runs B; while B waits, CPU finishes A', 'وأثناء انتظار A للـ I/O (`t = 4..8`) الـ CPU يشغّل B، وأثناء انتظار B يكمّل A'),
            t('`16 s`'),
            t('**100%** busy (`16/16`) — zero idle gaps!', '**100%** مشغول (`16/16`) — مفيش أي فراغ!'),
          ],
        },
        {
          cells: [
            t('**Time-Sharing (`q = 2 s`)**', '**Time-Sharing (`q = 2 s`)**'),
            t('Timer forces switches every `2 s`: `A (0–2)` → `B (2–4)` → `A (4–6)`…', 'الـ timer يبدّل كل `2 s`: `A (0–2)` ← `B (2–4)` ← `A (4–6)`…'),
            t('`16 s`'),
            t('**100%** busy AND B responds at **`t = 2 s`**!', '**100%** مشغول وكمان B تاخد أول رد عند **`t = 2 s`**!'),
          ],
        },
      ],
    },
    {
      kind: 'visual',
      id: 'multiprogramming',
      title: t('Interactive simulator: Uniprogramming vs Multiprogramming vs Time-Sharing', 'محاكي: Uniprogramming مقابل Multiprogramming مقابل Time-Sharing'),
      caption: t(
        'Watch the CPU lane across all three modes on a single CPU: uniprogramming leaves gaps, multiprogramming fills them, and time-sharing slices CPU time with timer ticks.',
        'راقب شريط الـ CPU في التلات أنظمة على CPU واحد: الـ uniprogramming يسيب فراغات، والـ multiprogramming يملاها، والـ time-sharing يقسّم الوقت بالـ timer.',
      ),
    },
    {
      kind: 'layers',
      title: t('Memory layout in a multiprogrammed system', 'شكل الـ memory في نظام multiprogrammed'),
      axis: { top: '0', bottom: '512M' },
      caption: t(
        'More than one process resides in main memory at the same time alongside the operating system.',
        'أكتر من process موجودين في الـ main memory في نفس الوقت جنب الـ OS.',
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
      left: { title: 'Uniprogramming', icon: 'user', tone: 'rose', tagline: t('Allows only ==one process execution at a time==', 'بيسمح بتشغيل ==process واحدة بس في المرة==') },
      right: { title: 'Multiprogramming', icon: 'layers', tone: 'teal', tagline: t('==More than one process resides in memory==', '==أكتر من process مقيمة في الـ memory==') },
      rows: [
        {
          aspect: t('In RAM', 'في الـ RAM'),
          left: t('One user job (+ the OS)', 'برنامج مستخدم واحد بس (+ الـ OS)'),
          right: t('A subset of jobs from the job pool resides in memory simultaneously', 'مجموعة jobs من الـ job pool موجودة في الـ memory مع بعض'),
        },
        {
          aspect: t('During I/O wait', 'وقت انتظار الـ I/O'),
          left: t('CPU sits idle doing nothing', 'الـ CPU يقعد فاضي مبيعملش حاجة'),
          right: t('OS switches the single CPU to another ready job', 'الـ OS بيحوّل الـ CPU لـ job تانية جاهزة'),
        },
        {
          aspect: t('Objective', 'الهدف الأساسي'),
          left: t('Simple one-at-a-time execution', 'تنفيذ بسيط لبرنامج واحد'),
          right: t('==Maximize CPU utilization== — have some process running at all times', '==أقصى استغلال للـ CPU (maximize)== — دايمًا فيه process شغّالة'),
        },
      ],
      trap: t(
        'Watch three classic traps: (1) On a **single CPU**, multiprogramming means **more than one process resides in memory** and the CPU **switches** among them — NOT literally executing two simultaneously. (2) Objective = **maximize** (never minimize!) CPU utilization. (3) **Uniprogramming** = 1 process at a time; **uniprocessing** = 1 CPU.',
        'خد بالك من 3 فخاخ مشهورة: (1) على **CPU واحد**، الـ multiprogramming معناه **أكتر من process في الـ memory** والـ CPU **بيبدّل** بينهم — مش بيشغّل اتنين في نفس اللحظة. (2) الهدف **maximize** استغلال الـ CPU مش minimize أبدًا. (3) **uniprogramming** = process واحدة في المرة، أما **uniprocessing** = CPU واحد.',
      ),
    },
    {
      kind: 'hook',
      title: t('Objective vs Mechanism', 'الهدف مقابل الوسيلة'),
      phrase: 'Mechanism = multiple jobs in memory · Objective = maximize CPU utilization (always keep a process running).',
    },

    part(
      t('Time-sharing (multitasking): fast interactive response', 'الـ Time-sharing (Multitasking): رد سريع وتفاعلي'),
      t(
        'Suppose `Job A` runs **`10 seconds` of pure heavy math** with zero I/O, while `Job B` is your text editor waiting to display one letter you typed. Plain **multiprogramming** never switches off `Job A` until it waits — so your editor freezes for 10 full seconds! **Time-sharing (multitasking)** solves this as the **logical extension** of multiprogramming: a ==timer interrupt== forces rapid switching among processes so every user gets interactive feedback with ==short response time (under 1 second)==.',
        'افترض إن `Job A` بتعمل **حسابات ثقيلة لمدة `10 ثواني`** من غير أي I/O، و`Job B` هو محرر النصوص مستني يعرض حرف إنت كتبته. الـ **multiprogramming** العادي مش هيبدّل لأن `Job A` مبتستناش I/O — فالكيبورد هيتجمّد 10 ثواني! عشان كده **الـ time-sharing (multitasking)** هو **الامتداد المنطقي** ليه: فيه ==timer interrupt== بيجبر الـ CPU يبدّل بسرعة بين الـ processes، فكل مستخدم يتفاعل فورًا بـ ==response time قصير (أقل من ثانية)==.',
      ),
    ),
    {
      kind: 'versus',
      title: t('Multiprogramming vs Time-Sharing (Multitasking)', 'الـ Multiprogramming مقابل الـ Time-Sharing'),
      left: { title: 'Multiprogramming', icon: 'layers', tone: 'teal', tagline: t('Switches on wait to keep CPU busy', 'يبدّل عند الانتظار لتشغيل الـ CPU') },
      right: { title: 'Time-sharing / Multitasking', icon: 'timer', tone: 'amber', tagline: t('Rapid ==timer-interrupt== switching for interactivity', 'تبديل سريع بـ ==timer interrupt== للتفاعل') },
      rows: [
        {
          aspect: t('Primary goal', 'الهدف الأساسي'),
          left: t('==Maximize CPU utilization== (always keep a process running)', '==أقصى استغلال للـ CPU== (دايمًا فيه process شغّالة)'),
          right: t('Keep ==response time short (under 1 second)== — never long!', 'تكون مدة الـ ==response time قصيرة (أقل من ثانية)== — أبدًا مش طويلة!'),
        },
        {
          aspect: t('How it switches', 'آلية التبديل'),
          left: t('Switches among resident processes on a single CPU when one waits (e.g., for I/O)', 'يبدّل بين الـ processes في الـ memory على CPU واحد لما واحدة تستنى I/O'),
          right: t('Shares the CPU rapidly among processes by using a ==timer interrupt==', 'يشارك الـ CPU بسرعة بين الـ processes باستخدام ==timer interrupt=='),
        },
        {
          aspect: t('User experience', 'تجربة المستخدم'),
          left: t('Non-interactive batch jobs are fine', 'مناسب للـ batch jobs من غير تفاعل مباشر'),
          right: t('**Interactive computing** — each user interacts directly with executing programs (**processes**)', '**حوسبة تفاعلية** — كل مستخدم بيتفاعل مباشرة مع برامجه الشغّالة (**processes**)'),
        },
      ],
    },
    {
      kind: 'details',
      badge: 'Preview · Later chapters',
      title: t('Supporting ideas: Job/CPU scheduling, Swapping & Virtual Memory', 'مفاهيم مساعدة (هتتشرح بالتفصيل في شباتر لاحقة): Scheduling و Swapping و Virtual Memory'),
      blocks: [
        {
          kind: 'cards',
          columns: 2,
          items: [
            {
              icon: 'cpu',
              tag: 'Scheduling',
              title: 'Job scheduling vs CPU scheduling',
              body: t(
                '**Job scheduling** selects which jobs move from the disk **job pool** into RAM; **CPU scheduling** picks which ready process in RAM runs next on the CPU.',
                'الـ **job scheduling** يختار أنهي jobs تدخل من الـ **job pool** على الـ disk للـ RAM؛ والـ **CPU scheduling** يختار أنهي process جاهزة في الـ RAM تاخد الـ CPU.',
              ),
              tone: 'cyan',
            },
            {
              icon: 'layers',
              tag: 'Memory limits',
              title: 'Swapping vs Virtual memory',
              body: t(
                'If processes exceed RAM, **swapping** moves whole processes between RAM and disk. **Virtual memory** goes further by executing processes **not completely in memory**, allowing programs larger than physical RAM.',
                'لو الـ processes أكبر من الـ RAM، الـ **swapping** يدخّل ويطلّع عمليات كاملة بين الـ RAM والـ disk. والـ **virtual memory** بتشغّل processes وهي **مش موجودة بالكامل في الـ RAM**.',
              ),
              tone: 'violet',
            },
          ],
        },
      ],
    },
    {
      kind: 'recap',
      items: [
        t(
          '**Uniprogramming** = 1 process at a time (**uniprocessing** = 1 CPU); ==multiprogramming== keeps **more than one process resident in memory** and switches when one waits.',
          'الـ **uniprogramming** = عملية واحدة في المرة (والـ **uniprocessing** = CPU واحد)؛ والـ ==multiprogramming== يخلي **أكتر من process في الـ memory** ويبدّل وقت الانتظار.',
        ),
        t(
          'Multiprogramming objective = ==maximize CPU utilization== — have some process running at all times (never minimize!).',
          'هدف الـ multiprogramming هو ==تعظيم استغلال الـ CPU (maximize)== — دايمًا فيه process شغّالة (مش minimize أبدًا!).',
        ),
        t(
          '==Time-sharing (multitasking)== extends multiprogramming with rapid ==timer-interrupt== switching so interactive ==response time stays short (under 1 s)==.',
          'الـ ==time-sharing (multitasking)== امتداد للـ multiprogramming بتبديل سريع عبر ==timer interrupt== عشان ==الـ response time يفضل قصير (أقل من ثانية)==.',
        ),
      ],
    },
  ],
  keyTerms: [
    { term: 'Multiprogramming', definition: t('Keeping multiple jobs resident in memory and switching when one waits to maximize CPU utilization.', 'الاحتفاظ بعدة jobs في الـ memory والتبديل وقت الانتظار لتعظيم استغلال الـ CPU.') },
    { term: 'Uniprogramming', definition: t('System allowing only one process execution at a time (distinct from uniprocessing = one CPU).', 'نظام يشغّل process واحدة بس في المرة (مختلف عن uniprocessing = CPU واحد).') },
    { term: 'Time-sharing (multitasking)', definition: t('Logical extension of multiprogramming using rapid timer-interrupt switching for short interactive response time (< 1 s).', 'امتداد للـ multiprogramming بتبديل سريع بالـ timer interrupt لضمان response time قصير أقل من ثانية.') },
    { term: 'Response time', definition: t('Time from submitting a user request until the first reaction — must be short in time-sharing.', 'الوقت من إرسال الطلب لحد أول رد — لازم يكون قصير في الـ time-sharing.') },
    { term: 'Virtual memory', definition: t('Technique allowing execution of processes that are not completely in memory.', 'تقنية تسمح بتشغيل processes غير موجودة بالكامل في الـ memory.') },
  ],
}
