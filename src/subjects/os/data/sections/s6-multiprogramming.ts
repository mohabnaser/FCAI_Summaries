import type { Section } from '../../types'
import { part, t } from './helpers'

/** Chapter 1 — Section 6: Multiprogramming, job vs CPU scheduling, degree of multiprogramming, time-sharing, swapping, virtual memory. */
export const multiprogramming: Section = {
  id: 'multiprogramming',
  order: 6,
  kicker: 'Lesson 06',
  title: 'Multiprogramming & Time-Sharing',
  shortTitle: 'Multiprogramming',
  examWeight: 'high',
  summary: t(
    'The #1 highest-yield Chapter 1 topic on finals: keeping multiple jobs in memory to maximize CPU utilization, then switching rapidly via a timer so interactive users get < 1 second response.',
    'أهم وأكتر سكشن بيتكرر في فاينل شابتر 1: إبقاء عدة jobs في الـ memory لتعظيم استغلال الـ CPU، وبعدين التبديل السريع بالـ timer عشان المستخدمين التفاعليين ياخدوا استجابة أقل من ثانية.',
  ),
  tldr: t(
    '==Multiprogramming== keeps multiple jobs resident in memory to ==maximize CPU utilization== (**degree** = processes in memory), while ==time-sharing (multitasking)== extends it with rapid **timer-driven** switching so interactive response stays ==< 1 second==.',
    'الـ ==multiprogramming== بيحتفظ بعدة jobs في الـ memory عشان يحقق ==أقصى استغلال للـ CPU== (**الدرجة** = عدد الـ processes في الـ memory)، والـ ==time-sharing (multitasking)== امتداد منطقي ليه بيبدّل بسرعة بالـ **timer** عشان الاستجابة التفاعلية تفضل ==أقل من ثانية==.',
  ),
  estimatedMinutes: 16,
  quizId: 'quiz-multiprogramming',
  blocks: [
    part(
      t('Multiprogramming: keeping the CPU busy', 'الـ Multiprogramming: تشغيل الـ CPU بدون توقف'),
      t(
        'Multiprogramming is **needed for efficiency** because a single user cannot keep both the CPU and I/O devices busy at all times.',
        'الـ multiprogramming **ضروري للكفاءة** لأن مستخدم واحد ما يقدرش يخلّي الـ CPU وأجهزة الـ I/O مشغولين طول الوقت.',
      ),
    ),
    {
      kind: 'lead',
      text: t(
        'A program alternates between computing and waiting for I/O. With only one job in RAM (**uniprogramming**), the CPU sits idle during every I/O wait. **Multiprogramming** organizes jobs (code and data) so a **subset of the job pool** stays resident in memory — whenever the running job waits, the OS switches the CPU to another ready job.',
        'أي برنامج بيفضل يتناوب بين الحساب وانتظار الـ I/O. لو فيه برنامج واحد بس في الـ RAM (**uniprogramming**)، الـ CPU بيقعد فاضي في كل انتظار. أما الـ **multiprogramming** فبينظّم الـ jobs (كود وبيانات) بحيث **جزء من الـ job pool** يفضل مقيم في الـ memory — وأول ما الـ job الشغالة تستنى I/O، الـ OS بيحوّل الـ CPU فورًا لـ job تانية جاهزة.',
      ),
    },
    {
      kind: 'visual',
      id: 'multiprogramming',
      title: t('Uniprogramming vs multiprogramming: watch the idle gaps vanish', 'Uniprogramming مقابل multiprogramming: شوف فترات الـ idle بتختفي'),
      caption: t(
        'On one CPU, only one job executes at any instant — multiprogramming simply fills I/O wait gaps with another resident job.',
        'على CPU واحد، job واحدة بس بتتنفّذ في أي لحظة — والـ multiprogramming ببساطة بيملى فترات انتظار الـ I/O بشغل job تانية مقيمة في الـ memory.',
      ),
    },
    {
      kind: 'flow',
      title: t('How multiprogramming organizes jobs', 'إزاي الـ multiprogramming بينظّم الـ jobs'),
      steps: [
        { icon: 'archive', label: 'Job pool (on disk)', detail: t('All jobs (code and data) waiting to enter the system.', 'كل الـ jobs (كود وبيانات) المنتظرة الدخول للنظام على الـ disk.'), tone: 'violet' },
        { icon: 'list', label: 'Job scheduling', detail: t('Selects a subset of jobs from the pool to load into RAM.', 'بيختار مجموعة من الـ jobs من الـ pool عشان تتحمّل في الـ RAM.'), tone: 'amber' },
        { icon: 'memory', label: 'Resident in memory', detail: t('Multiple jobs reside in memory alongside the OS.', 'كذا job بتبقى موجودة في الـ memory جنب نظام التشغيل.'), tone: 'teal' },
        { icon: 'cpu', label: 'CPU runs one job', detail: t('The CPU always has a ready job to execute.', 'الـ CPU دايمًا عنده job جاهزة للتنفيذ.'), tone: 'cyan' },
        { icon: 'refresh', label: 'Wait → OS switches', detail: t('When a job waits (e.g., for I/O), the OS switches the CPU to another job.', 'لما job تضطر تستنى (زي I/O)، الـ OS بيحوّل الـ CPU لـ job تانية.'), tone: 'rose' },
      ],
    },
    {
      kind: 'layers',
      title: t('Memory layout for a multiprogrammed system', 'توزيع الـ memory في نظام multiprogrammed'),
      axis: { top: '0', bottom: '512M' },
      caption: t(
        'Multiple jobs sit resident in main memory simultaneously alongside the operating system.',
        'عدة jobs مقيمة في الـ main memory في نفس الوقت جنب نظام التشغيل.',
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
        { aspect: t('In memory', 'في الـ memory'), left: t('One user job (+ the OS)', 'برنامج مستخدم واحد فقط (+ الـ OS)'), right: t('Several jobs reside in memory simultaneously', 'عدة jobs موجودة في الـ memory في نفس الوقت') },
        { aspect: t('During I/O wait', 'أثناء انتظار الـ I/O'), left: t('CPU sits idle', 'الـ CPU بيفضل فاضي (idle)'), right: t('OS switches CPU to another ready job', 'الـ OS بيبدّل الـ CPU لـ job تانية جاهزة') },
        { aspect: t('CPU utilization', 'استغلال الـ CPU'), left: t('Low', 'منخفض'), right: t('==Maximized==', '==أقصى استغلال ممكن==') },
      ],
      trap: t(
        'In multiprogramming on a **single CPU**, the processor does **NOT** execute two processes at the exact same instant — multiple processes **reside in memory** and CPU execution is **interleaved** (one runs while others wait).',
        'في الـ multiprogramming على **CPU واحد**، المعالج **مش** بينفّذ اتنين processes في نفس اللحظة — الصح إن أكتر من process **مقيمة في الـ memory** والـ CPU بيبدّل بينهم بالتتابع (interleaved).',
      ),
    },
    {
      kind: 'hook',
      title: t('Objective of multiprogramming (tested in 4/4 finals!)', 'هدف الـ multiprogramming (متكرر في 4 من 4 فاينلز!)'),
      phrase: 'Maximize CPU utilization — have some process running at all times.',
      body: t(
        'Both phrasings appear in final MCQs and T/F questions. Having programs waiting in a ready queue is part of the **mechanism**, never the objective — and watch for the “minimize” reversal trap!',
        'الصياغتين دول بييجوا نصًا في الـ MCQ والصح والغلط. وجود برامج منتظرة في ready queue ده جزء من **الآلية** مش الهدف — وانتبه لفخ عكس الكلمة إلى minimize!',
      ),
    },
    {
      kind: 'definition',
      term: 'Degree of multiprogramming',
      definition: t(
        'The ==number of processes currently in memory==.',
        '==عدد الـ processes الموجودة حاليًا في الـ memory==.',
      ),
      detail: t(
        'Controlled by the long-term / job scheduler (detailed in Chapter 3).',
        'بيتحكم فيها الـ job / long-term scheduler (بتتشرح بالتفصيل في Chapter 3).',
      ),
      trap: t(
        'Degree of multiprogramming is **NOT** the ready-queue length, **NOT** the I/O-queue length, and **NOT** processes executed per unit time (throughput) — it is strictly the ==number of processes in memory==.',
        'الـ degree of multiprogramming **مش** عدد اللي في الـ ready queue، **ومش** الـ I/O queue، **ومش** معدل التنفيذ (throughput) — هي تحديدًا ==عدد الـ processes في الـ memory==.',
      ),
    },

    part(
      t('Time-sharing (multitasking), scheduling & memory extensions', 'الـ Time-sharing والجدولة وامتدادات الـ memory'),
      t(
        '**Time-sharing (multitasking)** is a **logical extension of multiprogramming** where the CPU switches jobs so frequently — typically driven by a ==timer interrupt== — that users can interact with each running program (**interactive computing**), keeping ==response time < 1 second==.',
        'الـ **time-sharing (multitasking)** هو **امتداد منطقي للـ multiprogramming** بيبدّل فيه الـ CPU بين الـ jobs بسرعة عالية — غالبًا عن طريق ==timer interrupt== — بحيث كل مستخدم يتفاعل مع برنامجه وهو شغال (**interactive computing**) بزمن استجابة ==أقل من ثانية==.',
      ),
    ),
    {
      kind: 'versus',
      title: t('Multiprogramming vs Time-Sharing (Multitasking)', 'الـ Multiprogramming مقابل الـ Time-Sharing'),
      left: { title: 'Multiprogramming', icon: 'layers', tone: 'teal', tagline: t('Switch on wait to keep CPU busy', 'تبديل وقت الانتظار لإشغال الـ CPU') },
      right: { title: 'Time-sharing / Multitasking', icon: 'timer', tone: 'amber', tagline: t('Timer-driven rapid switching for users', 'تبديل سريع بالـ timer للاستجابة التفاعلية') },
      rows: [
        { aspect: t('Primary goal', 'الهدف الأساسي'), left: t('==Maximize CPU utilization==', '==تعظيم استغلال الـ CPU=='), right: t('Short ==response time (< 1 second)== for interactive users', '==زمن استجابة قصير (أقل من ثانية)== للمستخدمين التفاعليين') },
        { aspect: t('Switching mechanism', 'آلية التبديل'), left: t('Switches among resident jobs when one waits (e.g., for I/O)', 'بيبدّل بين الـ jobs لما واحدة تستنى (مثلًا للـ I/O)'), right: t('Switches very frequently using a ==timer interrupt==', 'بيبدّل بشكل متكرر وسريع باستخدام ==timer interrupt==') },
        { aspect: t('User experience', 'تجربة المستخدم'), left: t('Not necessarily interactive; each user may not interact live', 'مش بالضرورة تفاعلي مع المستخدم أثناء التشغيل'), right: t('Interactive computing — each user has at least one executing program in memory (a **process**)', 'حوسبة تفاعلية — كل مستخدم عنده على الأقل برنامج شغال في الـ memory (**process**)') },
        { aspect: t('Relationship', 'العلاقة'), left: t('The foundational switching model', 'الأساس الذي يُبنى عليه التبديل'), right: t('A **logical extension** of multiprogramming', '**امتداد منطقي** للـ multiprogramming') },
      ],
    },
    {
      kind: 'versus',
      title: t('Two levels of scheduling: Job Scheduling vs CPU Scheduling', 'مستويان للجدولة: Job Scheduling مقابل CPU Scheduling'),
      left: { title: 'Job Scheduling', icon: 'archive', tone: 'violet', tagline: t('`Disk (job pool) → Main memory`', 'من الـ job pool على الـ disk إلى الـ RAM') },
      right: { title: 'CPU Scheduling', icon: 'cpu', tone: 'cyan', tagline: t('`Ready in memory → CPU`', 'من الجاهزين في الـ memory إلى الـ CPU') },
      rows: [
        { aspect: t('Question answered', 'السؤال اللي بتجاوبه'), left: t('Which subset of jobs from the disk **job pool** gets loaded into memory?', 'أنهي مجموعة jobs من الـ **job pool** تتحمّل جوه الـ memory؟'), right: t('When several jobs in memory are **ready to run**, which one gets the CPU next?', 'لو كذا job في الـ memory **جاهزة للتشغيل**، أنهي واحدة تاخد الـ CPU دلوقتي؟') },
        { aspect: t('Effect', 'التأثير'), left: t('Sets the **degree of multiprogramming**', 'بتحدد الـ **degree of multiprogramming**'), right: t('Shares CPU cycles fairly and rapidly among ready processes', 'بتوزّع وقت الـ CPU بسرعة وعدالة بين الـ processes الجاهزة') },
      ],
    },
    {
      kind: 'versus',
      title: t('When processes do not all fit in RAM: Swapping vs Virtual Memory', 'لما الـ processes متكفيش في الـ RAM: Swapping مقابل Virtual Memory'),
      left: { title: 'Swapping', icon: 'repeat', tone: 'violet', tagline: t('Move whole processes in and out', 'إدخال وإخراج processes كاملة') },
      right: { title: 'Virtual memory', icon: 'layers', tone: 'cyan', tagline: t('Run processes ==not completely in memory==', 'تشغيل processes ==مش كاملة في الـ memory==') },
      rows: [
        { aspect: t('How it works', 'آلية العمل'), left: t('Moves entire processes in and out between main memory and disk so each gets a turn to run', 'بيدخّل ويطلّع الـ processes كاملة بين الـ memory والـ disk عشان تاخد دورها في التشغيل'), right: t('Loads only the needed parts so processes can execute even when **not completely in memory**', 'بيحمّل الأجزاء المطلوبة بس بحيث الـ process تتنفّذ حتى لو **مش موجودة بالكامل في الـ memory**') },
        { aspect: t('Program size limit', 'حد حجم البرنامج'), left: t('A running process must still fit in physical RAM', 'الـ process الشغالة لازم حجمها يدخل في الـ RAM'), right: t('Programs can be **larger** than physical RAM', 'ينفع تشغيل برامج **أكبر** من حجم الـ RAM الفعلي') },
      ],
    },
    {
      kind: 'exam',
      title: t('Final-exam radar: #1 cluster in Chapter 1 (8 final Qs)', 'رادار الفاينل: أكبر تجمع أسئلة في شابتر 1 (8 أسئلة فاينل)'),
      body: t(
        'Eight final-exam questions come from this single section across all four distinct papers. Expect two MCQ variations plus a T/F on the **objective of multiprogramming**, an MCQ on what holds true **in** a multiprogramming environment, the exact definition of **degree of multiprogramming**, the term for one-process-at-a-time systems (**uniprogramming**), an MCQ contrasting multiprogramming vs **time-sharing** (watch for the timer interrupt!), and a fill-in on which time must stay short in time-sharing.',
        'تمن أسئلة فاينل كاملة بتيجي من السكشن ده عبر كل الامتحانات الأربعة. توقع صياغتين MCQ وسؤال صح وغلط على **هدف الـ multiprogramming**، وسؤال على إيه اللي صح **في** بيئة multiprogramming، وتعريف **degree of multiprogramming**، واسم أنظمة تشغيل process واحدة (**uniprogramming**)، وسؤال الفرق بين الـ multiprogramming والـ **time-sharing** (دور على الـ timer interrupt!)، وسؤال أكمل على الزمن اللي لازم يبقى قصير في الـ time-sharing.',
      ),
      refs: [
        's4-objective-multiprogramming',
        's4-degree-mcq',
        's4-multiprogramming-env',
        's4-timesharing-f23',
        's4-objective-tf',
        's4-uniprogramming',
        's4-objective-f20',
        's4-response-fill',
      ],
    },
    {
      kind: 'recap',
      items: [
        t('Single user cannot keep CPU and I/O busy — **multiprogramming** keeps multiple jobs resident and switches on wait.', 'مستخدم واحد ما يشغّلش الـ CPU والـ I/O طول الوقت — الـ **multiprogramming** بيبقي عدة jobs في الـ memory ويبدّل وقت الانتظار.'),
        t('Flow: `job pool → job scheduling → subset in memory → CPU scheduling → switch on wait`.', 'المسار: `job pool → job scheduling → subset in memory → CPU scheduling → switch on wait`.'),
        t('Objective = ==maximize CPU utilization== / ==have some process running at all times== (never minimize!).', 'الهدف = ==أقصى استغلال للـ CPU== / ==وجود process شغالة طول الوقت== (مش تقليل!).'),
        t('==Degree of multiprogramming== = number of processes in memory; **uniprogramming** = only one process execution at a time.', 'الـ ==degree of multiprogramming== = عدد الـ processes في الـ memory؛ والـ **uniprogramming** = تنفيذ process واحدة فقط في المرة.'),
        t('==Time-sharing (multitasking)== = multiprogramming + rapid **timer-driven** switching for interactive computing (**response time < 1 s**).', 'الـ ==time-sharing (multitasking)== = multiprogramming + تبديل سريع بالـ **timer** للحوسبة التفاعلية (**response time أقل من ثانية**).'),
        t('**Swapping** moves whole processes in/out; **virtual memory** executes processes **not completely in memory**.', 'الـ **swapping** بيدخّل ويطلّع processes كاملة؛ والـ **virtual memory** بتشغّل processes **مش موجودة بالكامل في الـ memory**.'),
      ],
    },
  ],
  examFocus: [
    t('Two valid final phrasings for multiprogramming’s objective: **maximize CPU utilization** OR **have some process running at all times**.', 'احفظ الصياغتين الصريحتين لهدف الـ multiprogramming: **maximize CPU utilization** أو **have some process running at all times**.'),
    t('**Time-sharing** adds frequent switching via a **timer interrupt** so **response time** stays short (`< 1 s`).', 'الـ **time-sharing** بيضيف تبديل متكرر بـ **timer interrupt** عشان الـ **response time** يفضل قصير (`< 1 s`).'),
    t('**Job scheduling** picks jobs from disk into RAM; **CPU scheduling** picks a ready job in RAM for the CPU.', 'الـ **job scheduling** بتختار من الـ disk للـ RAM؛ والـ **CPU scheduling** بتختار من الجاهزين في الـ RAM للـ CPU.'),
  ],
  keyTerms: [
    { term: 'Multiprogramming', definition: t('Keeping several jobs in memory and switching when one waits to maximize CPU utilization.', 'الاحتفاظ بعدة jobs في الـ memory والتبديل وقت الانتظار لتعظيم استغلال الـ CPU.') },
    { term: 'Uniprogramming', definition: t('System allowing only one process execution at a time.', 'نظام يسمح بتنفيذ process واحدة فقط في الوقت الواحد.') },
    { term: 'Degree of multiprogramming', definition: t('Total number of processes currently resident in main memory.', 'العدد الإجمالي للـ processes المقيمة حاليًا في الـ main memory.') },
    { term: 'Job scheduling', definition: t('Selecting which subset of jobs from the disk job pool enters main memory.', 'اختيار مجموعة الـ jobs من الـ job pool اللي هتتحمّل في الـ main memory.') },
    { term: 'CPU scheduling', definition: t('Choosing which ready process in memory runs next on the CPU.', 'اختيار أنهي process جاهزة في الـ memory تاخد الـ CPU دلوقتي.') },
    { term: 'Time-sharing (multitasking)', definition: t('Timer-driven rapid switching among jobs so users interact with < 1 s response time.', 'تبديل سريع بالـ timer بين الـ jobs ليتفاعل المستخدمون بزمن استجابة أقل من ثانية.') },
    { term: 'Virtual memory', definition: t('Technique allowing execution of processes that are not completely in memory.', 'تقنية تسمح بتنفيذ processes غير موجودة بالكامل في الـ memory.') },
  ],
}
