import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

/** Process concept, memory layout, five process states, and the Process Control Block (PCB). */
export const processConcept: Section = {
  id: 'c3-process-concept',
  chapterId: 'chapter-3',
  order: 1,
  kicker: 'Lesson 01',
  title: 'The Process: Memory, States & PCB',
  shortTitle: 'The Process',
  examWeight: 'high',
  tldr: t(
    'A process is an active program in execution with four memory regions (text, data, heap, stack), moves across five states (new, ready, running, waiting, terminated), and is tracked by the OS in a kernel data structure called the PCB.',
    'الـ process هي برنامج نشط في حالة تنفيذ متقسّم في الذاكرة لأربع مناطق (الـ text، والـ data، والـ heap، والـ stack)، وبتتنقل بين 5 حالات، والـ OS بيتابع كل تفاصيلها داخل data structure اسمها الـ PCB.',
  ),
  summary: t(
    'A process is a program in execution. This lesson covers passive programs vs active processes, the four memory regions (text, data, heap, stack), the five process states with legal transitions, and every field stored inside the Process Control Block (PCB).',
    'الـ process هي برنامج شغّال فعليًا. الدرس ده بيغطي الفرق بين الـ program والـ process، ومناطق الذاكرة الأربعة (الـ text والـ data والـ heap والـ stack)، والحالات الخمسة وقواعد الانتقال بينها، وكل البيانات المحفوظة داخل الـ Process Control Block (PCB).',
  ),
  estimatedMinutes: 14,
  quizId: 'quiz-c3-process-concept',
  crossRefQuestionIds: ['s6-process-fill'],
  blocks: [
    {
      kind: 'lead',
      text: t(
        'A ==process== is a **program in execution** — the basis of all computation, whose execution must progress in a **sequential fashion**. Textbooks use **job** and **process** almost interchangeably: batch systems run jobs, while time-shared systems run user programs or tasks.',
        'الـ ==process== هي **برنامج في حالة تنفيذ** — وهي أساس كل العمليات الحسابية، ولازم تنفيذها يمشي **بشكل متسلسل (sequential)**. وفي أنظمة التشغيل بنستخدم مصطلح **job** ومصطلح **process** بمعنى متقارب جدًا: أنظمة الـ batch بتشغّل jobs، وأنظمة الـ time-sharing بتشغّل user programs أو tasks.',
      ),
    },

    part(t('Program vs process', 'الفرق بين الـ Program والـ Process')),
    {
      kind: 'versus',
      left: { title: 'Program', icon: 'file', tone: 'violet', tagline: t('Passive entity on disk', 'كيان ساكن (passive) على الـ disk') },
      right: { title: 'Process', icon: 'play', tone: 'cyan', tagline: t('Active entity in memory', 'كيان نشط (active) في الذاكرة') },
      rows: [
        {
          aspect: t('Location', 'المكان'),
          left: t('Stored on **disk** as an executable file', 'متخزّن على الـ **disk** في صورة executable file'),
          right: t('Loaded into **main memory** and executing', 'متحمّل داخل الـ **main memory** وشغّال فعليًا'),
        },
        {
          aspect: t('Contents', 'المحتوى'),
          left: t('Static instructions only', 'كود وتعليمات ثابتة بس'),
          right: t('Code **plus current activity**: program counter, registers, stack, data, and heap', 'الكود **ومعاه الـ current activity**: الـ program counter، والـ registers، والـ stack، والـ data، والـ heap'),
        },
        {
          aspect: t('Multiplicity', 'التعدد'),
          left: t('One program file on disk …', 'ملف برنامج واحد على الـ disk …'),
          right: t('… can spawn **several separate processes** (e.g. multiple users running the same browser or editor)', '… ممكن يشتغل منه **كذا process منفصلة** (زي أكتر من مستخدم فاتحين نفس المتصفح في وقت واحد)'),
        },
      ],
      verdict: t(
        'A program **becomes a process when its executable file is loaded into memory** — launched via a GUI click, command-line entry, or system call.',
        'الـ program **بيتحوّل إلى process أول ما الـ executable file بتاعه يتحمّل في الذاكرة** — سواء بالضغط عليه في الـ GUI أو بكتابة اسمه في الـ command line.',
      ),
    },

    part(t('A process in memory', 'توزيع الـ Process في الذاكرة'), t('Four address-space regions plus CPU current activity.', 'أربع مناطق داخل مساحة العناوين، إلى جانب الـ current activity في الـ CPU.')),
    {
      kind: 'layers',
      title: t('Process address space layout', 'تخطيط مساحة الذاكرة للـ Process'),
      axis: { top: 'max', bottom: '0' },
      layers: [
        {
          label: 'Stack ↓',
          icon: 'layers',
          tone: 'cyan',
          detail: t(
            'Holds ==temporary data==: **function parameters, return addresses, and local variables**. Grows **downward** from high addresses as functions are called.',
            'بيشيل ==الداتا المؤقتة (temporary data)==: **الـ function parameters، والـ return addresses، والـ local variables**. وبيكبر **لتحت** من العناوين العالية مع كل استدعاء لدالة.',
          ),
        },
        {
          label: 'Shared free space',
          tone: 'violet',
          detail: t(
            'Dynamic gap shared between Stack (↓) and Heap (↑) so neither wastes fixed space while the other grows; memory runs out only if they collide.',
            'مساحة فاضية مشتركة بين الـ Stack (بيكبر لتحت) والـ Heap (بيكبر لفوق) عشان مفيش واحد يهدر مساحة ثابتة على حساب التاني، ومبتخلصش إلا لو اتقابلوا.',
          ),
        },
        {
          label: 'Heap ↑',
          icon: 'boxes',
          tone: 'amber',
          detail: t(
            'Memory **dynamically allocated during run time** (e.g. `malloc` / `new`). Grows **upward** into the free gap.',
            'ذاكرة بتتحجز **ديناميكيًا وقت التشغيل** (زي `malloc` أو `new`). وبيكبر **لفوق** جوه المساحة الفاضية.',
          ),
        },
        {
          label: 'Data section',
          icon: 'database',
          tone: 'teal',
          detail: t(
            'Stores **global variables** (and static variables). Separate per process.',
            'بيخزّن **الـ global variables** (والـ static variables)، ولكل process نسخة مستقلة منه.',
          ),
        },
        {
          label: 'Text section',
          icon: 'code',
          tone: 'rose',
          detail: t(
            'Holds the **program code**. Typically **read-only**, so multiple processes running the same program can share one text section while keeping separate data, heap, and stack.',
            'بيشيل **كود البرنامج** نفسه، وغالبًا بيكون **للقراءة فقط (read-only)** عشان لو كذا process بتشغّل نفس البرنامج يقدروا يشاركوا نفس الـ text section مع الاحتفاظ بمناطق الـ data والـ heap والـ stack المستقلة لكل واحدة.',
          ),
        },
      ],
      caption: t(
        'Not inside memory regions: the **current activity** (program counter and CPU registers) lives in the CPU while running and is saved in the PCB when paused.',
        'الـ **current activity** (الـ program counter والـ CPU registers) مش جزء من مناطق الذاكرة الأربعة؛ بتكون داخل الـ CPU وقت التنفيذ وبتتحفظ في الـ PCB لما الـ process تقف.',
      ),
      trap: t(
        'Exam favorite: the **stack** contains ONLY temporary call data (parameters, return addresses, local variables) — NEVER ==global variables== (those live in the **data section**) and NEVER a child’s ==PID== (identity lives in the **PCB**).',
        'فخ بيتكرر كل سنة: الـ **stack** فيه داتا الاستدعاء المؤقتة بس (الـ parameters، والـ return addresses، والـ local variables) — عمره ما فيه ==global variables== (مكانها الـ **data section**) ولا ==PID== (مكانه في الـ **PCB**).',
      ),
    },
    {
      kind: 'visual',
      id: 'process-memory',
      title: t('Where does it live?', 'كل عنصر مكانه فين؟'),
      caption: t(
        'Place each item into the right region (or outside the address space in the PCB) to lock in stack vs data vs heap vs PCB.',
        'حط كل عنصر في مكانه الصح (أو برّه الـ address space جوه الـ PCB) عشان تثبّت الفرق بين الـ stack والـ data والـ heap والـ PCB.',
      ),
    },

    part(t('Five process states', 'حالات الـ Process الخمسة'), t('As a process executes, it changes state.', 'أثناء التنفيذ، حالة الـ process بتتغير حسب الأحداث.')),
    {
      kind: 'cards',
      columns: 3,
      intro: t(
        'On a **single-core processor**, ==at most one process== can be in the **running** state at any instant, while many processes may be **ready** or **waiting** at the same time.',
        'على **processor بنواة واحدة (single-core)**، ==process واحدة بالكتير== تقدر تكون في حالة **running** في أي لحظة، بينما ممكن يكون فيه عشرات في حالة **ready** أو **waiting** في نفس الوقت.',
      ),
      items: [
        {
          icon: 'plus',
          tag: 'state 1',
          title: 'new',
          body: t('The process is being **created**.', 'الـ process لسه **بتتنشأ**.'),
          tone: 'violet',
        },
        {
          icon: 'hourglass',
          tag: 'state 2',
          title: 'ready',
          body: t('Loaded in memory and ==waiting to be assigned to a processor== (scheduled to run after some execution).', 'جاهزة في الذاكرة و==مستنية يتخصصلها الـ CPU== عشان تشتغل (أو تكمّل تنفيذها).'),
          tone: 'amber',
        },
        {
          icon: 'cpu',
          tag: 'state 3',
          title: 'running',
          body: t('Instructions are **currently being executed** on the CPU.', 'التعليمات بتاعتها **بتتنفّذ فعليًا** على الـ CPU دلوقتي.'),
          tone: 'cyan',
        },
        {
          icon: 'pause',
          tag: 'state 4',
          title: 'waiting',
          body: t('==Unable to run until some event occurs== (e.g. I/O completion or signal). Note: the **device** performs the I/O; the process simply waits.', '==مش قادرة تشتغل لحد ما حدث معيّن يخلص== (زي اكتمال I/O أو إشارة). خلي بالك: **الجهاز** هو اللي بينفّذ الـ I/O، أما الـ process فبتستنى بس.'),
          tone: 'rose',
        },
        {
          icon: 'check',
          tag: 'state 5',
          title: 'terminated',
          body: t('The process has **finished execution** and awaits resource cleanup.', 'الـ process **خلصت تنفيذ** ومستنية تحرير مواردها.'),
          tone: 'teal',
        },
      ],
      trap: t(
        'Three state traps: (1) **ready** waits for the ==CPU==, while **waiting** waits for an ==event/I/O== (the process itself is NOT doing I/O). (2) When a **time slice expires** (interrupt), `running → ready` — NEVER `waiting`. (3) After I/O finishes, `waiting → ready` — NEVER straight to `running` (it must wait for scheduler dispatch).',
        'تلات فخاخ في الحالات: (1) حالة **ready** مستنية الـ ==CPU==، أما **waiting** فمستنية ==حدث أو اكتمال I/O== (الـ process نفسها مش بتعمل الـ I/O، الجهاز هو اللي بيعمله). (2) لما الـ **time slice يخلص** (interrupt)، الانتقال بيكون `running → ready` مش `waiting`. (3) بعد انتهاء الـ I/O، الانتقال بيكون `waiting → ready` مش على `running` مباشرة (لازم تستنى الـ scheduler dispatch).',
      ),
    },
    {
      kind: 'table',
      caption: t('Legal transitions in the process-state diagram', 'الانتقالات المسموحة في مخطط حالات الـ Process'),
      headers: [t('Transition', 'الانتقال'), t('Trigger event', 'الحدث المُسبّب')],
      rows: [
        [t('`new → ready`', 'من `new` إلى `ready`'), t('**admitted** — OS admits the created process into main memory', '**admitted** — الـ OS بيقبل الـ process الجديدة في الذاكرة')],
        [t('`ready → running`', 'من `ready` إلى `running`'), t('**scheduler dispatch** — short-term scheduler assigns the CPU', '**scheduler dispatch** — الـ short-term scheduler بيدّيها الـ CPU')],
        [t('`running → ready`', 'من `running` إلى `ready`'), t('**interrupt** — timer/time slice expired or higher-priority preemption', '**interrupt** — انتهاء الـ time slice أو مقاطعة بأولوية أعلى')],
        [t('`running → waiting`', 'من `running` إلى `waiting`'), t('**I/O or event wait** — process blocks until the event completes', '**I/O or event wait** — الـ process بتتوقف لحد ما الحدث يخلص')],
        [t('`waiting → ready`', 'من `waiting` إلى `ready`'), t('**I/O or event completion** — event done; back to ready queue', '**I/O or event completion** — الحدث خلص فبترجع للـ ready queue')],
        [t('`running → terminated`', 'من `running` إلى `terminated`'), t('**exit** — normal completion, fatal error, or aborted', '**exit** — إنهاء طبيعي أو خطأ قاتل أو إلغاء')],
      ],
    },
    {
      kind: 'visual',
      id: 'process-states',
      title: t('Drive a process through the state diagram', 'حرّك الـ Process داخل الـ State Diagram'),
      caption: t(
        'Trigger each event and watch which state and queue the process lands in. Only legal transitions are enabled.',
        'اضغط على الأحداث وشوف الـ process بتتنقل لأنهي حالة وأنهي queue. الانتقالات القانونية بس هي اللي مفعّلة.',
      ),
    },

    part(t('Process Control Block (PCB)', 'سجل التحكم في العملية — PCB'), t('The per-process kernel data structure.', 'الـ data structure اللي الـ kernel بيحتفظ بيها لكل process.')),
    {
      kind: 'cards',
      columns: 4,
      intro: t(
        'The ==PCB== (also called a Task Control Block) is a **kernel data structure** storing all information associated with a process so the OS can pause and resume it cleanly:',
        'الـ ==PCB== هو **data structure داخل الـ kernel** بتخزّن كل المعلومات الخاصة بكل process عشان الـ OS يقدر يوقفها ويرجّعها تكمّل من نفس النقطة بالظبط:',
      ),
      items: [
        {
          icon: 'signal',
          title: 'Process state',
          body: t('Current state: `new`, `ready`, `running`, `waiting`, or `terminated`.', 'الحالة الحالية: `new` أو `ready` أو `running` أو `waiting` أو `terminated`.'),
          tone: 'cyan',
        },
        {
          icon: 'key',
          title: 'Process number (PID)',
          body: t('Unique ==process identifier (PID)== used by the OS to identify and manage the process.', 'الرقم التعريفي الفريد ==PID== اللي الـ OS بيستخدمه للتعرف على الـ process وإدارتها.'),
          tone: 'violet',
        },
        {
          icon: 'target',
          title: 'Program counter (PC)',
          body: t('Address of the **next instruction** to execute for this process.', 'عنوان **التعليمة الجاية** اللي الـ process دي المفروض تنفّذها.'),
          tone: 'amber',
        },
        {
          icon: 'chip',
          title: 'CPU registers',
          body: t('Saved contents of all process-centric registers (accumulators, index, stack pointers, status).', 'محتوى كل الـ registers الخاصة بالـ process وقت إيقافها عشان ترجع زي ما كانت.'),
          tone: 'rose',
        },
        {
          icon: 'list',
          title: 'CPU-scheduling info',
          body: t('Process priority, pointers to scheduling queues, and scheduling parameters.', 'أولوية الـ process ومؤشرات الـ scheduling queues ومعاملات الجدولة.'),
          tone: 'teal',
        },
        {
          icon: 'memory',
          title: 'Memory-management info',
          body: t('Memory allocated to the process: **base/limit registers, page tables, or segment tables**.', 'معلومات الذاكرة المخصصة للـ process: **الـ base والـ limit registers، أو الـ page tables، أو الـ segment tables**.'),
          tone: 'lime',
        },
        {
          icon: 'clock',
          title: 'Accounting info',
          body: t('Amount of CPU and real time used, time limits, and account/process numbers.', 'كمية وقت الـ CPU المستخدم، والوقت الفعلي المنقضي، وحدود الوقت المسموحة.'),
          tone: 'amber',
        },
        {
          icon: 'folder',
          title: 'I/O status info',
          body: t('List of I/O devices allocated to the process and its **list of open files**.', 'قائمة أجهزة الـ I/O المخصصة للـ process **وقائمة الملفات المفتوحة**.'),
          tone: 'cyan',
        },
      ],
      trap: t(
        'The PCB is a passive ==data structure== that **stores** process attributes — it does NOT execute instructions, issue hardware commands, allocate resources, or send IPC messages; the OS performs those actions using the PCB.',
        'الـ PCB عبارة عن ==data structure== **بتخزّن** بيانات الـ process بس — مش بيدّي أوامر للـ hardware ولا بيحجز موارد ولا بيبعت رسائل؛ الـ OS هو اللي بيعمل الحاجات دي بالاعتماد على بيانات الـ PCB.',
      ),
    },

    {
      kind: 'exam',
      title: t('Final exam radar: stack exclusions, states & PCB', 'رادار الفاينل: محتوى الـ Stack، الحالات، والـ PCB'),
      body: t(
        'Eight final-exam items cluster on four recurring checks: defining a process as a program in execution; spotting what does **not** belong on the process stack (Watch both the globals distractor and the PID distractor!); distinguishing **ready** vs **waiting** and where an expired time slice sends a running process; and knowing what a **PCB** is and what it stores.',
        'تمن أسئلة فاينل بتركّز على أربع نقط متكررة: تعريف الـ process كبرنامج في حالة تنفيذ؛ وتمييز إيه اللي **مش** موجود داخل الـ stack (انتبه لفخ الـ global variables وفخ الـ PID)؛ والفرق الدقيق بين **ready** وحالة **waiting** والانتقال عند انتهاء الـ time slice؛ وماهية الـ **PCB** والغرض منه.',
      ),
      refs: [
        'c3-stack-not-global',
        'c3-stack-not-pid',
        'c3-waiting-state',
        'c3-ready-state',
        'c3-timeslice-ready-fill',
        'c3-pcb-purpose',
        'c3-pcb-data-structure',
        's6-process-fill',
      ],
    },
    {
      kind: 'recap',
      items: [
        t('Program = passive file on disk; Process = active program loaded in memory with sequential execution.', 'الـ Program كيان ساكن على الـ disk؛ أما الـ Process فكيان نشط في الذاكرة وتنفيذها متسلسل.'),
        t('Address space: `Stack ↓` (params, return addr, locals), `Heap ↑` (dynamic), `Data` (globals), `Text` (read-only shared code).', 'مناطق الذاكرة: `Stack ↓` (الـ parameters والـ return addresses والـ locals)، و`Heap ↑` (حجز ديناميكي)، و`Data` (الـ globals)، و`Text` (الكود القابل للمشاركة).'),
        t('5 states: `new`, `ready` (wants CPU), `running` (at most 1 per core), `waiting` (blocked on event), `terminated`.', 'الخمس حالات: `new`، و`ready` (مستنية الـ CPU)، و`running` (واحدة بالكتير لكل core)، و`waiting` (مستنية حدث)، و`terminated`.'),
        t('Time slice expired → `running → ready`; I/O completion → `waiting → ready`.', 'انتهاء الـ time slice ينقلها `running → ready`؛ واكتمال الـ I/O ينقلها `waiting → ready`.'),
        t('PCB = kernel data structure storing state, PID, PC, registers, scheduling, memory (page/segment tables), accounting, and I/O status.', 'الـ PCB هو data structure في الـ kernel بتخزّن الحالة، والـ PID، والـ PC، والـ registers، والجدولة، والذاكرة (page/segment tables)، والـ accounting، وحالة الـ I/O.'),
      ],
    },
  ],
  examFocus: [
    t('Stack holds ONLY function parameters, return addresses, and local variables — never global variables (Data) or PIDs (PCB).', 'الـ stack بيشيل الـ function parameters والـ return addresses والـ local variables بس — أبدًا مش global variables (مكانها الـ Data) ولا PIDs (مكانها الـ PCB).'),
    t('Ready waits for the CPU; waiting waits for an event (the device performs I/O); an expired time slice moves running → ready.', 'حالة ready مستنية الـ CPU؛ وحالة waiting مستنية حدث (والجهاز هو اللي بينفّذ الـ I/O)؛ وانتهاء الـ time slice ينقلها `running → ready`.'),
    t('The PCB is a kernel data structure that stores a process’s state, PID, PC, registers, memory, scheduling, and open-files info.', 'الـ PCB عبارة عن data structure في الـ kernel بتخزّن حالة الـ process والـ PID والـ PC والـ registers وباقي خصائصها.'),
  ],
  keyTerms: [
    { term: 'Process', definition: t('A program in execution; an active entity residing in memory.', 'برنامج في حالة تنفيذ؛ كيان نشط موجود في الذاكرة.') },
    { term: 'Text section', definition: t('The read-only program code of a process, shareable across instances.', 'كود البرنامج الخاص بالـ process، غالبًا للقراءة فقط وقابل للمشاركة بين النسخ.') },
    { term: 'Stack', definition: t('Temporary call data: function parameters, return addresses, and local variables.', 'داتا مؤقتة لاستدعاءات الدوال: الـ function parameters، والـ return addresses، والـ local variables.') },
    { term: 'Heap', definition: t('Memory dynamically allocated during run time.', 'ذاكرة يتم حجزها ديناميكيًا وقت التشغيل.') },
    { term: 'Ready state', definition: t('Waiting in memory to be assigned to a processor.', 'جاهزة في الذاكرة ومستنية يتخصصلها الـ CPU.') },
    { term: 'Waiting state', definition: t('Unable to run until some event (such as I/O completion) occurs.', 'غير قادرة على التشغيل حتى يكتمل حدث معيّن مثل انتهاء عملية I/O.') },
    { term: 'PCB', definition: t('Kernel data structure storing state, PID, PC, registers, scheduling, memory, accounting, and I/O status.', 'Data structure في الـ kernel بتخزّن الحالة والـ PID والـ PC والـ registers ومعلومات الجدولة والذاكرة والـ accounting والـ I/O.') },
  ],
}
