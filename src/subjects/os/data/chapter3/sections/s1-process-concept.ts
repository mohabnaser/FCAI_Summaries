import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

/** Chapter 3, Lesson 1: process concept, memory layout, five process states, and PCB. */
export const processConcept: Section = {
  id: 'c3-process-concept',
  chapterId: 'chapter-3',
  order: 1,
  kicker: 'Lesson 01',
  title: 'The Process: Memory, States & PCB',
  shortTitle: 'The Process',
  tldr: t(
    'A **process** is an active program in execution (whereas a program is a passive executable file on disk). Its address space has four sections (**text, data, heap ↑, stack ↓**), it moves across **five states** (`new`, `ready`, `running`, `waiting`, `terminated`), and the OS tracks it in a kernel data structure called the **PCB**.',
    'الـ **process** هي برنامج نشط (active) قيد التنفيذ (بينما البرنامج ملف ساكن passive على القرص). تنقسم ذاكرتها لأربع مناطق (**text و data و heap ↑ و stack ↓**)، وتتنقل بين **5 حالات**، ويتابعها نظام التشغيل في هيكل بيانات بالـ kernel اسمه **PCB**.',
  ),
  summary: t(
    'Passive programs vs active processes, the four process memory regions (text, data, heap, stack), the five process states and legal transitions, and the Process Control Block (PCB).',
    'الفرق بين البرنامج والـ process، ومناطق الذاكرة الأربع (text و data و heap و stack)، وحالات الـ process الخمس وقواعد الانتقال بينها، ومحتويات الـ Process Control Block (PCB).',
  ),
  estimatedMinutes: 14,
  quizId: 'quiz-c3-process-concept',
  crossRefQuestionIds: ['s6-process-fill'],
  blocks: [
    {
      kind: 'lead',
      text: t(
        'A ==process== is a **program in execution** — the basis of all computation, whose execution must progress in a **sequential fashion**. Batch systems refer to **jobs**, while time-shared systems refer to **user programs or tasks**; the terms **job** and **process** are used almost interchangeably.',
        'الـ ==process== هي **برنامج قيد التنفيذ (program in execution)** — وأساس كل العمليات الحسابية، ويجب أن يسير تنفيذها **بشكل متسلسل (sequential)**. تُسمّى في أنظمة الـ batch باسم **jobs** وفي أنظمة الـ time-sharing باسم **user programs / tasks**، ويُستخدم المصطلحان **job** و **process** تقريبًا بالتبادل.',
      ),
    },

    part(t('Program vs process', 'الفرق بين الـ Program والـ Process')),
    {
      kind: 'versus',
      left: { title: 'Program', icon: 'file', tone: 'violet', tagline: t('Passive entity on disk', 'كيان ساكن (passive) على القرص') },
      right: { title: 'Process', icon: 'play', tone: 'cyan', tagline: t('Active entity in memory', 'كيان نشط (active) في الذاكرة') },
      rows: [
        {
          aspect: t('State & location', 'الطبيعة والمكان'),
          left: t('**Passive entity** stored on disk (executable file)', '**كيان ساكن (passive)** محفوظ على القرص كملف تنفيذي'),
          right: t('**Active entity** loaded into main memory and executing', '**كيان نشط (active)** محمّل في الذاكرة الرئيسية وقيد التنفيذ'),
        },
        {
          aspect: t('Contents', 'المحتوى'),
          left: t('Static instructions only', 'تعليمات ثابتة فقط'),
          right: t('Program code **plus current activity** (program counter, processor registers), stack, data, and heap', 'الكود **بالإضافة للنشاط الحالي** (program counter و processor registers) و stack و data و heap'),
        },
        {
          aspect: t('Multiplicity', 'التعدد'),
          left: t('One executable program file on disk …', 'ملف برنامج واحد على القرص …'),
          right: t('… can be **several separate processes** (e.g., multiple users executing the same program)', '… يمكن أن يُشغَّل في صورة **عدة عمليات منفصلة** في وقت واحد'),
        },
      ],
      verdict: t(
        'A program **becomes a process when its executable file is loaded into memory** — started via GUI mouse clicks, command-line entry of its name, etc.',
        'يتحوّل البرنامج إلى **process** بمجرد **تحميل ملفه التنفيذي في الذاكرة** — عبر النقر في الـ GUI أو كتابة اسمه في سطر الأوامر.',
      ),
    },

    part(
      t('A process in memory', 'توزيع الـ Process في الذاكرة'),
      t('Four address-space sections (`max → 0`) plus current CPU activity.', 'أربع مناطق في مساحة العناوين (`max → 0`) إلى جانب النشاط الحالي داخل الـ CPU.'),
    ),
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
            'Contains ==temporary data==: **function parameters, return addresses, and local variables**. Grows **downward** from high memory.',
            'يحتوي على ==البيانات المؤقتة (temporary data)==: **function parameters و return addresses و local variables**، وينمو **للأسفل** من العناوين العالية.',
          ),
        },
        {
          label: 'Free space',
          tone: 'violet',
          detail: t(
            'Unallocated gap shared between **Stack (`↓`)** and **Heap (`↑`)** so both can grow dynamically toward each other.',
            'مساحة فارغة مشتركة بين الـ **Stack (`↓`)** والـ **Heap (`↑`)** لينمو كل منهما ديناميكيًا نحو الآخر.',
          ),
        },
        {
          label: 'Heap ↑',
          icon: 'boxes',
          tone: 'amber',
          detail: t(
            'Contains memory **dynamically allocated during run time** (e.g., `malloc` / `new`). Grows **upward**.',
            'يحتوي على الذاكرة **المخصّصة ديناميكيًا وقت التشغيل** (مثل `malloc` أو `new`)، وينمو **للأعلى**.',
          ),
        },
        {
          label: 'Data section',
          icon: 'database',
          tone: 'teal',
          detail: t(
            'Contains **global variables**.',
            'يحتوي على **المتغيرات العامة (global variables)**.',
          ),
        },
        {
          label: 'Text section',
          icon: 'code',
          tone: 'rose',
          detail: t(
            'Contains the **program code** (typically read-only and shareable across processes running the same program).',
            'يحتوي على **كود البرنامج** (غالبًا للقراءة فقط وقابل للمشاركة بين العمليات التي تشغّل نفس البرنامج).',
          ),
        },
      ],
      caption: t(
        'Outside these four memory sections: **current activity** (program counter and processor registers) resides in the CPU while executing and is saved in the PCB when paused.',
        'خارج هذه المناطق الأربع: **النشاط الحالي** (program counter و processor registers) يكون في الـ CPU وقت التنفيذ ويُحفَظ في الـ PCB عند التوقف.',
      ),
      trap: t(
        'The **stack** holds ONLY temporary call data (function parameters, return addresses, local variables) — NEVER ==global variables== (`data` section) and NEVER the process ==PID== (`PCB`).',
        'الـ **stack** يحمل البيانات المؤقتة للاستدعاءات فقط (function parameters و return addresses و local variables) — ولا يحمل أبدًا ==global variables== (في الـ `data`) ولا ==PID== (في الـ `PCB`).',
      ),
    },
    {
      kind: 'visual',
      id: 'process-memory',
      title: t('Where does it live?', 'أين يُخزَّن كل عنصر؟'),
      caption: t(
        'Classify each item into its exact address-space section (Stack, Heap, Data, Text) or outside user memory in the OS PCB.',
        'صنّف كل عنصر في منطقته الصحيحة داخل الذاكرة (Stack أو Heap أو Data أو Text) أو خارجها في الـ PCB.',
      ),
    },

    part(
      t('Five process states', 'حالات الـ Process الخمس'),
      t('As a process executes, it changes state.', 'أثناء تنفيذ العملية تتغير حالتها تبعًا للأحداث.'),
    ),
    {
      kind: 'cards',
      columns: 3,
      intro: t(
        'On a **single-core processor**, ==at most one process== can be in the **running** state at any instant, while many processes may be **ready** or **waiting** simultaneously.',
        'على **معالج أحادي النواة (single-core)**، توجد ==عملية واحدة على الأكثر== في حالة **running** في أي لحظة، بينما قد توجد عمليات كثيرة في حالتَي **ready** أو **waiting** معًا.',
      ),
      items: [
        {
          icon: 'plus',
          tag: 'state 1',
          title: 'new',
          body: t('The process is being **created**.', 'العملية قيد **الإنشاء**.'),
          tone: 'violet',
        },
        {
          icon: 'hourglass',
          tag: 'state 2',
          title: 'ready',
          body: t('Loaded in memory and ==waiting to be assigned to a processor==.', 'موجودة في الذاكرة و==تنتظر تخصيص معالج (CPU)== لها.'),
          tone: 'amber',
        },
        {
          icon: 'cpu',
          tag: 'state 3',
          title: 'running',
          body: t('Instructions are **being executed** on the CPU.', 'تعليماتها **قيد التنفيذ** فعليًا على الـ CPU.'),
          tone: 'cyan',
        },
        {
          icon: 'pause',
          tag: 'state 4',
          title: 'waiting',
          body: t('==Waiting for some event to occur== (such as I/O completion or signal). The device performs the I/O while the process waits.', '==تنتظر وقوع حدث ما== (مثل اكتمال I/O أو إشارة)؛ فالجهاز ينفّذ الـ I/O بينما العملية منتظرة.'),
          tone: 'rose',
        },
        {
          icon: 'check',
          tag: 'state 5',
          title: 'terminated',
          body: t('The process has **finished execution**.', 'العملية **أنهت التنفيذ**.'),
          tone: 'teal',
        },
      ],
      trap: t(
        'Three key state distinctions: (1) **ready** waits for the ==CPU==, whereas **waiting** waits for an ==event/I/O==. (2) On a **time-slice interrupt**, `running → ready` — NEVER `waiting`. (3) After I/O completes, `waiting → ready` — NEVER straight to `running`.',
        'ثلاثة تمييزات مهمة في الحالات: (1) **ready** تنتظر الـ ==CPU==، أما **waiting** فتنتظر ==حدثًا أو I/O==. (2) عند انتهاء الـ **time slice** (interrupt) يكون الانتقال `running → ready` وليس `waiting`. (3) بعد اكتمال الـ I/O يكون الانتقال `waiting → ready` ولا تعود أبدًا إلى `running` مباشرة.',
      ),
    },
    {
      kind: 'table',
      caption: t('Legal transitions in the process-state diagram', 'الانتقالات القانونية في مخطط حالات الـ Process'),
      headers: [t('Transition', 'الانتقال'), t('Trigger event', 'الحدث المُسبّب')],
      rows: [
        [t('`new → ready`', 'من `new` إلى `ready`'), t('**admitted** — OS admits the newly created process into memory', '**admitted** — قبول العملية الجديدة في الذاكرة')],
        [t('`ready → running`', 'من `ready` إلى `running`'), t('**scheduler dispatch** — short-term scheduler assigns the CPU', '**scheduler dispatch** — تخصيص الـ CPU للعملية')],
        [t('`running → ready`', 'من `running` إلى `ready`'), t('**interrupt** — e.g., timer/time-slice expiration', '**interrupt** — مثل انتهاء الـ time slice')],
        [t('`running → waiting`', 'من `running` إلى `waiting`'), t('**I/O or event wait** — process waits until the event occurs', '**I/O or event wait** — توقف العملية بانتظار I/O أو حدث')],
        [t('`waiting → ready`', 'من `waiting` إلى `ready`'), t('**I/O or event completion** — event done; returns to ready queue', '**I/O or event completion** — اكتمال الحدث والعودة للـ ready queue')],
        [t('`running → terminated`', 'من `running` إلى `terminated`'), t('**exit** — normal completion, fatal error, or aborted', '**exit** — انتهاء طبيعي أو خطأ قاتل أو إلغاء')],
      ],
    },
    {
      kind: 'visual',
      id: 'process-states',
      title: t('Drive a process through the state diagram', 'حرّك الـ Process داخل مخطط الحالات'),
      caption: t(
        'Trigger legal transitions (`admitted`, `scheduler dispatch`, `interrupt`, `I/O or event wait`, `I/O or event completion`, `exit`) and track the active state and queue.',
        'جرّب الانتقالات القانونية وتابع الحالة النشطة والطابور الذي توجد به العملية في كل خطوة.',
      ),
    },

    part(
      t('Process Control Block (PCB)', 'سجل التحكم في العملية — PCB'),
      t('Information associated with each process, maintained by the OS kernel.', 'هيكل البيانات الذي يحتفظ به نظام التشغيل لكل عملية.'),
    ),
    {
      kind: 'cards',
      columns: 4,
      intro: t(
        'The ==Process Control Block (PCB)== is a **kernel data structure** storing all attributes of a process so the OS can suspend and resume it seamlessly:',
        'الـ ==Process Control Block (PCB)== هو **هيكل بيانات (data structure) داخل الـ kernel** يحفظ كل معلومات العملية ليتمكن النظام من إيقافها واستئنافها من نفس النقطة:',
      ),
      items: [
        {
          icon: 'signal',
          title: 'Process state',
          body: t('Current state: `new`, `ready`, `running`, `waiting`, or `terminated`.', 'الحالة الحالية للعملية (`new`, `ready`, `running`, `waiting`, `terminated`).'),
          tone: 'cyan',
        },
        {
          icon: 'key',
          title: 'Process number (PID)',
          body: t('Unique ==process identifier (PID)== used by the OS to identify the process.', 'الرقم التعريفي الفريد ==PID== لتمييز العملية وإدارتها.'),
          tone: 'violet',
        },
        {
          icon: 'target',
          title: 'Program counter (PC)',
          body: t('Location of the **next instruction** to execute.', 'عنوان **التعليمة التالية** المطلوب تنفيذها.'),
          tone: 'amber',
        },
        {
          icon: 'chip',
          title: 'CPU registers',
          body: t('Contents of all process-centric registers saved when interrupted.', 'محتوى كل الـ registers الخاصة بالعملية عند توقفها.'),
          tone: 'rose',
        },
        {
          icon: 'list',
          title: 'CPU-scheduling info',
          body: t('Priorities and **scheduling queue pointers**.', 'الأولويات ومؤشرات طوابير الجدولة (scheduling queue pointers).'),
          tone: 'teal',
        },
        {
          icon: 'memory',
          title: 'Memory-management info',
          body: t('**Memory limits** and memory allocated to the process.', '**حدود الذاكرة (memory limits)** والذاكرة المخصصة للعملية.'),
          tone: 'lime',
        },
        {
          icon: 'clock',
          title: 'Accounting info',
          body: t('**CPU used**, **clock time elapsed since start**, and **time limits**.', '**وقت الـ CPU المستخدم**، والوقت المنقضي منذ البدء، وحدود الوقت (**time limits**).'),
          tone: 'amber',
        },
        {
          icon: 'folder',
          title: 'I/O status info',
          body: t('I/O devices allocated to the process and its **list of open files**.', 'أجهزة الـ I/O المخصصة للعملية و**قائمة الملفات المفتوحة**.'),
          tone: 'cyan',
        },
      ],
      trap: t(
        'The PCB is a passive ==data structure== that **stores** process information — it does NOT execute instructions, allocate resources, or send messages; the OS performs those actions using the PCB.',
        'الـ PCB هو ==هيكل بيانات (data structure)== **يحفظ** معلومات العملية فقط — لا ينفّذ تعليمات ولا يخصّص موارد بنفسه، بل يعتمد عليه الـ OS للقيام بذلك.',
      ),
    },

    {
      kind: 'recap',
      items: [
        t('Program = passive executable file on disk; Process = active program in execution loaded in memory.', 'البرنامج كيان ساكن (passive) على القرص؛ والـ Process كيان نشط (active) قيد التنفيذ في الذاكرة.'),
        t('Address space (`max → 0`): `Stack ↓` (params, return addr, locals), free space, `Heap ↑` (dynamic), `Data` (globals), `Text` (code).', 'مساحة الذاكرة (`max → 0`): `Stack ↓` (معاملات وعناوين رجوع ومتغيرات محلية)، فراغ، `Heap ↑` (تخصيص ديناميكي)، `Data` (متغيرات عامة)، `Text` (الكود).'),
        t('5 states: `new`, `ready` (waiting for CPU), `running` (at most 1 per core), `waiting` (waiting for event/I/O), `terminated`.', '5 حالات: `new` و`ready` (تنتظر CPU) و`running` (واحدة على الأكثر لكل core) و`waiting` (تنتظر حدث/I/O) و`terminated`.'),
        t('Time-slice interrupt → `running → ready`; I/O completion → `waiting → ready`.', 'انتهاء الشريحة الزمنية ينقلها `running → ready`؛ واكتمال الـ I/O ينقلها `waiting → ready`.'),
        t('PCB = kernel data structure storing state, PID, PC, registers, scheduling info, memory limits, accounting info, and I/O status (open files).', 'الـ PCB هيكل بيانات في الـ kernel يحفظ الحالة والـ PID والـ PC والـ registers والجدولة وحدود الذاكرة والمحاسبة وحالة الـ I/O والملفات المفتوحة.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Process', definition: t('A program in execution; an active entity residing in memory.', 'برنامج قيد التنفيذ؛ كيان نشط محمّل في الذاكرة.') },
    { term: 'Text section', definition: t('The program code of a process.', 'كود البرنامج الخاص بالعملية.') },
    { term: 'Stack', definition: t('Temporary data: function parameters, return addresses, and local variables.', 'البيانات المؤقتة: معاملات الدوال، عناوين الرجوع، والمتغيرات المحلية.') },
    { term: 'Heap', definition: t('Memory dynamically allocated during run time.', 'ذاكرة تُخصَّص ديناميكيًا وقت التشغيل.') },
    { term: 'Ready state', definition: t('Waiting in memory to be assigned to a processor.', 'جاهزة في الذاكرة وتنتظر تخصيص معالج لها.') },
    { term: 'Waiting state', definition: t('Waiting for some event (such as I/O completion) to occur.', 'تنتظر وقوع حدث ما مثل اكتمال عملية I/O.') },
    { term: 'PCB', definition: t('Kernel data structure storing state, PID, PC, registers, scheduling, memory limits, accounting, and I/O status.', 'هيكل بيانات في الـ kernel يحفظ الحالة والـ PID والـ PC والـ registers ومعلومات الجدولة وحدود الذاكرة والمحاسبة وحالة الـ I/O.') },
  ],
}
