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
  tldr: t('A **process** is an active program in execution (whereas a program is a passive executable file on disk). Its address space has four sections (**text, data, heap ↑, stack ↓**), it moves across **five states** (`new`, `ready`, `running`, `waiting`, `terminated`), and the OS tracks it in a kernel data structure called the **PCB**.', 'الـ **process** برنامج active بيتنفّذ (والبرنامج نفسه file passive على الـ disk). الـ memory بتاعتها 4 أجزاء (**text و data و heap ↑ و stack ↓**)، وبتتنقل بين **5 states**، والـ OS بيتابعها في data structure في الـ kernel اسمها **PCB**.'),
  summary: t('Passive programs vs active processes, the four process memory regions (text, data, heap, stack), the five process states and legal transitions, and the Process Control Block (PCB).', 'الفرق بين الـ program والـ process، والـ 4 أجزاء في الـ memory (text و data و heap و stack)، والـ 5 states وإزاي بنتنقل بينهم، والـ PCB فيه إيه.'),
  estimatedMinutes: 14,
  quizId: 'quiz-c3-process-concept',
  crossRefQuestionIds: ['s6-process-fill'],
  blocks: [
    {
      kind: 'lead',
      text: t('A ==process== is a **program in execution** — the basis of all computation, whose execution must progress in a **sequential fashion**. Batch systems refer to **jobs**, while time-shared systems refer to **user programs or tasks**; the terms **job** and **process** are used almost interchangeably.', 'الـ ==process== هي **برنامج بيتنفّذ (program in execution)**، والتنفيذ لازم يبقى **sequential**. في الـ batch systems اسمها **jobs**، وفي الـ time-shared اسمها **user programs / tasks**. وكلمة **job** و **process** تقريبًا بنفس المعنى.'),
    },

    part(t('Program vs process', 'الـ program والـ process'),
      t('From Chapter 1: a program is a file, and running it needs resources. The difference is like a recipe and cooking: the recipe on paper does nothing (**passive**), while cooking is an activity with a current step and ingredients on the table (**active**). Two people can cook from the same recipe, just as one program can run as several processes.', 'من Chapter 1: البرنامج file، ولما نشغّله بيحتاج موارد. الفرق زي الوصفة والطبيخ: الوصفة ورقة مبتعملش حاجة (**passive**)، إنما الطبيخ شغل بيحصل، وفيه خطوة إنت واقف عندها ومكونات على الترابيزة (**active**). واتنين ممكن يطبخوا من نفس الوصفة، زي ما برنامج واحد ممكن يشتغل كذا process.')),
    {
      kind: 'versus',
      left: { title: 'Program', icon: 'file', tone: 'violet', tagline: t('Passive entity on disk', 'حاجة passive على الـ disk') },
      right: { title: 'Process', icon: 'play', tone: 'cyan', tagline: t('Active entity in memory', 'حاجة active في الـ memory') },
      rows: [
        {
          aspect: t('State & location', 'هي إيه وفين'),
          left: t('**Passive entity** stored on disk (executable file)', '**Passive**: محفوظة على الـ disk كـ executable file'),
          right: t('**Active entity** loaded into main memory and executing', '**Active**: متحمّلة في الـ main memory وبتتنفّذ'),
        },
        {
          aspect: t('Contents', 'جواها إيه'),
          left: t('Static instructions only', 'instructions ثابتة بس'),
          right: t('Program code **plus current activity** (program counter, processor registers), stack, data, and heap', 'الـ code **ومعاه اللي بيحصل دلوقتي** (program counter و processor registers) و stack و data و heap'),
        },
        {
          aspect: t('Multiplicity', 'العدد'),
          left: t('One executable program file on disk …', 'executable file واحد على الـ disk …'),
          right: t('… can be **several separate processes** (e.g., multiple users executing the same program)', '… ممكن يشتغل كـ **كذا process منفصلة** في نفس الوقت'),
        },
      ],
      verdict: t('A program **becomes a process when its executable file is loaded into memory** — started via GUI mouse clicks, command-line entry of its name, etc.', 'البرنامج **بيبقى process لما الـ executable file يتحمّل في الـ memory**، سواء دوست عليه في الـ GUI أو كتبت اسمه في الـ command line.'),
    },

    part(
      t('A process in memory', 'الـ process في الـ memory'),
      t('When a process is loaded it gets its own range of addresses, from `0` up to `max`. Different kinds of data live for different times, so the range has four sections. A **local variable** lives only while its function runs; a **global variable** lives as long as the program; memory from `malloc` lives until you free it. The CPU registers and program counter are outside these four sections (`max → 0`).', 'لما process تتحمّل بتاخد مساحة عناوين خاصة بيها من `0` لـ `max`. البيانات أنواع، وكل نوع عمره مختلف، عشان كده المساحة 4 أجزاء. الـ **local variable** عايش طول ما الـ function شغّالة بس، والـ **global variable** عايش طول ما البرنامج شغّال، واللي جاي من `malloc` عايش لحد ما تعمله free. والـ CPU registers والـ program counter بره الأربع أجزاء دول (`max → 0`).'),
    ),
    {
      kind: 'layers',
      title: t('Process address space layout', 'شكل الـ address space بتاع الـ process'),
      axis: { top: 'max', bottom: '0' },
      layers: [
        {
          label: 'Stack ↓',
          icon: 'layers',
          tone: 'cyan',
          detail: t('Contains ==temporary data==: **function parameters, return addresses, and local variables**. Grows **downward** from high memory.', 'فيه ==temporary data==: **function parameters و return addresses و local variables**. بيكبر **لتحت** من العناوين الكبيرة.'),
        },
        {
          label: 'Free space',
          tone: 'violet',
          detail: t('Unallocated gap shared between **Stack (`↓`)** and **Heap (`↑`)** so both can grow dynamically toward each other.', 'مساحة فاضية بين الـ **Stack (`↓`)** والـ **Heap (`↑`)** عشان الاتنين يكبروا ناحية بعض.'),
        },
        {
          label: 'Heap ↑',
          icon: 'boxes',
          tone: 'amber',
          detail: t('Contains memory **dynamically allocated during run time** (e.g., `malloc` / `new`). Grows **upward**.', 'فيه الـ memory اللي **بتتحجز والبرنامج شغّال** (زي `malloc` أو `new`). بيكبر **لفوق**.'),
        },
        {
          label: 'Data section',
          icon: 'database',
          tone: 'teal',
          detail: t('Contains **global variables**.', 'فيه الـ **global variables**.'),
        },
        {
          label: 'Text section',
          icon: 'code',
          tone: 'rose',
          detail: t('Contains the **program code** (typically read-only and shareable across processes running the same program).', 'فيه **الـ code بتاع البرنامج** (غالبًا read-only، وممكن processes بنفس البرنامج تشترك فيه).'),
        },
      ],
      caption: t('Outside these four memory sections: **current activity** (program counter and processor registers) resides in the CPU while executing and is saved in the PCB when paused.', 'بره الأربع أجزاء: **اللي بيحصل دلوقتي** (الـ program counter والـ processor registers) بيبقى في الـ CPU وهي شغّالة، وبيتحفظ في الـ PCB لما تقف.'),
      trap: t('The **stack** holds ONLY temporary call data (function parameters, return addresses, local variables). It never holds ==global variables== (they are in `data`), and the OS keeps the process’s own ==PID== in the `PCB`, not on the stack.', 'الـ **stack** فيه temporary data بس (function parameters و return addresses و local variables). مفيهوش ==global variables== (دول في الـ `data`)، والـ ==PID== بتاع الـ process الـ OS شايله في الـ `PCB` مش في الـ stack.'),
    },
    {
      kind: 'visual',
      id: 'process-memory',
      title: t('Where does it live?', 'كل حاجة مكانها فين؟'),
      caption: t('Classify each item into its exact address-space section (Stack, Heap, Data, Text) or outside user memory in the OS PCB.', 'حط كل حاجة في مكانها: Stack أو Heap أو Data أو Text، أو بره في الـ PCB.'),
    },

    part(
      t('Five process states', 'الـ 5 process states'),
      t('A CPU core runs one process at a time, but many processes exist. So as a process executes, it **changes state**. For any process ask one question: what is it missing? If only the CPU is missing, it is **ready**. If it needs something to happen first, such as a disk read, it is **waiting**, and giving it the CPU would not help.', 'الـ core الواحد بيشغّل process واحدة في المرة، بس فيه processes كتير. عشان كده الـ process **بتتنقل بين states**. لأي process اسأل سؤال واحد: ناقصها إيه؟ لو ناقصها الـ CPU بس تبقى **ready**. لو لازم حاجة تحصل الأول، زي قراءة من الـ disk، تبقى **waiting**، وساعتها حتى لو اديتها الـ CPU مش هتستفيد.'),
    ),
    {
      kind: 'cards',
      columns: 3,
      intro: t('On a **single-core processor**, ==at most one process== can be in the **running** state at any instant, while many processes may be **ready** or **waiting** simultaneously.', 'على **core واحد**، ==process واحدة بالكتير== بتبقى **running** في أي لحظة، وممكن كتير يبقوا **ready** أو **waiting**.'),
      items: [
        {
          icon: 'plus',
          tag: 'state 1',
          title: 'new',
          body: t('The process is being **created**.', 'الـ process لسه **بتتعمل**.'),
          tone: 'violet',
        },
        {
          icon: 'hourglass',
          tag: 'state 2',
          title: 'ready',
          body: t('Loaded in memory and ==waiting to be assigned to a processor==.', 'في الـ memory و==مستنية الـ CPU==.'),
          tone: 'amber',
        },
        {
          icon: 'cpu',
          tag: 'state 3',
          title: 'running',
          body: t('Instructions are **being executed** on the CPU.', 'الـ instructions بتاعتها **بتتنفّذ** على الـ CPU.'),
          tone: 'cyan',
        },
        {
          icon: 'pause',
          tag: 'state 4',
          title: 'waiting',
          body: t('==Waiting for some event to occur== (such as I/O completion or signal). The device performs the I/O while the process waits.', '==مستنية حاجة تحصل== (زي I/O يخلص أو signal يوصل). الـ device بيعمل الـ I/O والـ process مستنية.'),
          tone: 'rose',
        },
        {
          icon: 'check',
          tag: 'state 5',
          title: 'terminated',
          body: t('The process has **finished execution**.', 'الـ process **خلصت**.'),
          tone: 'teal',
        },
      ],
      trap: t('Three key state distinctions: (1) **ready** waits for the ==CPU==, whereas **waiting** waits for an ==event/I/O==. (2) On a **time-slice interrupt**, `running → ready` — NEVER `waiting`. (3) After I/O completes, `waiting → ready` — NEVER straight to `running`.', '3 فروق مهمة: (1) الـ **ready** مستنية ==الـ CPU==، والـ **waiting** مستنية ==event أو I/O==. (2) لما الـ **time slice** يخلص (interrupt) بنروح `running → ready` مش `waiting`. (3) لما الـ I/O يخلص بنروح `waiting → ready`، مش `running` على طول أبدًا.'),
    },
    {
      kind: 'table',
      caption: t('Legal transitions in the process-state diagram', 'الانتقالات المسموحة بين الـ states'),
      headers: [t('Transition', 'الانتقال'), t('Trigger event', 'بيحصل لما')],
      rows: [
        [t('`new → ready`', 'من `new` لـ `ready`'), t('**admitted** — OS admits the newly created process into memory', '**admitted**: الـ OS يقبلها في الـ memory')],
        [t('`ready → running`', 'من `ready` لـ `running`'), t('**scheduler dispatch** — short-term scheduler assigns the CPU', '**scheduler dispatch**: الـ short-term scheduler يدّيها الـ CPU')],
        [t('`running → ready`', 'من `running` لـ `ready`'), t('**interrupt** — e.g., timer/time-slice expiration', '**interrupt**: زي الـ timer أو الـ time slice يخلص')],
        [t('`running → waiting`', 'من `running` لـ `waiting`'), t('**I/O or event wait** — process waits until the event occurs', '**I/O or event wait**: الـ process تستنى I/O أو event')],
        [t('`waiting → ready`', 'من `waiting` لـ `ready`'), t('**I/O or event completion** — event done; returns to ready queue', '**I/O or event completion**: الـ I/O يخلص، وترجع للـ ready queue')],
        [t('`running → terminated`', 'من `running` لـ `terminated`'), t('**exit** — normal completion, fatal error, or aborted', '**exit**: خلصت عادي، أو fatal error، أو abort')],
      ],
    },
    {
      kind: 'visual',
      id: 'process-states',
      title: t('Drive a process through the state diagram', 'حرّك process بين الـ states'),
      caption: t('Trigger legal transitions (`admitted`, `scheduler dispatch`, `interrupt`, `I/O or event wait`, `I/O or event completion`, `exit`) and track the active state and queue.', 'جرّب الانتقالات المسموحة، وشوف الـ process في أنهي state وأنهي queue في كل خطوة.'),
    },

    part(
      t('Process Control Block (PCB)', 'الـ Process Control Block (PCB)'),
      t('A process can be stopped in the middle of its work and continue later as if nothing happened. That is possible only if the OS writes down everything about it before stopping it. The place where it writes is the **PCB**: one record per process, kept by the OS kernel.', 'الـ process ممكن تتوقف في نص شغلها وتكمّل بعدين كأن مفيش حاجة حصلت. ده مش هينفع غير لو الـ OS كتب كل حاجة عنها قبل ما يوقفها. المكان اللي بيكتب فيه هو الـ **PCB**: سجل لكل process، والـ kernel هو اللي محتفظ بيه.'),
    ),
    {
      kind: 'cards',
      columns: 4,
      intro: t('The ==Process Control Block (PCB)== is a **kernel data structure** storing all attributes of a process so the OS can suspend and resume it seamlessly:', 'الـ ==Process Control Block (PCB)== هو **data structure في الـ kernel** فيها كل المعلومات عن الـ process، عشان الـ OS يقدر يوقفها ويكمّلها من نفس المكان:'),
      items: [
        {
          icon: 'signal',
          title: 'Process state',
          body: t('Current state: `new`, `ready`, `running`, `waiting`, or `terminated`.', 'الـ state دلوقتي: `new` أو `ready` أو `running` أو `waiting` أو `terminated`.'),
          tone: 'cyan',
        },
        {
          icon: 'key',
          title: 'Process number (PID)',
          body: t('Unique ==process identifier (PID)== used by the OS to identify the process.', 'رقم فريد، ==PID==، بنعرف بيه الـ process.'),
          tone: 'violet',
        },
        {
          icon: 'target',
          title: 'Program counter (PC)',
          body: t('Location of the **next instruction** to execute.', 'عنوان **الـ instruction الجاية**.'),
          tone: 'amber',
        },
        {
          icon: 'chip',
          title: 'CPU registers',
          body: t('Contents of all process-centric registers saved when interrupted.', 'كل الـ registers بتاعة الـ process وقت ما وقفت.'),
          tone: 'rose',
        },
        {
          icon: 'list',
          title: 'CPU-scheduling info',
          body: t('Priorities and **scheduling queue pointers**.', 'الـ priorities والـ **scheduling queue pointers**.'),
          tone: 'teal',
        },
        {
          icon: 'memory',
          title: 'Memory-management info',
          body: t('**Memory limits** and memory allocated to the process.', 'الـ **memory limits** والـ memory المحجوزة ليها.'),
          tone: 'lime',
        },
        {
          icon: 'clock',
          title: 'Accounting info',
          body: t('**CPU used**, **clock time elapsed since start**, and **time limits**.', '**CPU used**، والوقت من ساعة ما بدأت، والـ **time limits**.'),
          tone: 'amber',
        },
        {
          icon: 'folder',
          title: 'I/O status info',
          body: t('I/O devices allocated to the process and its **list of open files**.', 'الـ I/O devices المحجوزة ليها و**ليستة الـ open files**.'),
          tone: 'cyan',
        },
      ],
      trap: t('The PCB is a passive ==data structure== that **stores** process information — it does NOT execute instructions, allocate resources, or send messages; the OS performs those actions using the PCB.', 'الـ PCB مجرد ==data structure== **بتخزّن** معلومات. هي نفسها مبتنفّذش instructions ولا بتوزّع موارد، الـ OS هو اللي بيستخدمها عشان يعمل ده.'),
    },

    {
      kind: 'recap',
      items: [
        t('Program = passive executable file on disk; Process = active program in execution loaded in memory.', 'الـ program = executable file passive على الـ disk، والـ process = active وبتتنفّذ في الـ memory.'),
        t('Address space (`max → 0`): `Stack ↓` (params, return addr, locals), free space, `Heap ↑` (dynamic), `Data` (globals), `Text` (code).', 'الـ address space (`max → 0`): `Stack ↓` (parameters و return addresses و locals)، فراغ، `Heap ↑` (dynamic)، `Data` (globals)، `Text` (الـ code).'),
        t('5 states: `new`, `ready` (waiting for CPU), `running` (at most 1 per core), `waiting` (waiting for event/I/O), `terminated`.', '5 states: `new` و `ready` (مستنية CPU) و `running` (واحدة بالكتير لكل core) و `waiting` (مستنية event/I/O) و `terminated`.'),
        t('Time-slice interrupt → `running → ready`; I/O completion → `waiting → ready`.', 'الـ time slice خلص → `running → ready`. والـ I/O خلص → `waiting → ready`.'),
        t('PCB = kernel data structure storing state, PID, PC, registers, scheduling info, memory limits, accounting info, and I/O status (open files).', 'الـ PCB = data structure في الـ kernel فيها state و PID و PC و registers و scheduling و memory limits و accounting و I/O و open files.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Process', definition: t('A program in execution; an active entity residing in memory.', 'برنامج بيتنفّذ؛ حاجة active محمّلة في الـ memory.') },
    { term: 'Text section', definition: t('The program code of a process.', 'الـ code بتاع البرنامج.') },
    { term: 'Stack', definition: t('Temporary data: function parameters, return addresses, and local variables.', 'بيانات مؤقتة: function parameters و return addresses و local variables.') },
    { term: 'Heap', definition: t('Memory dynamically allocated during run time.', 'memory بتتحجز والبرنامج شغّال.') },
    { term: 'Ready state', definition: t('Waiting in memory to be assigned to a processor.', 'جاهزة في الـ memory ومستنية الـ CPU.') },
    { term: 'Waiting state', definition: t('Waiting for some event (such as I/O completion) to occur.', 'مستنية حاجة تحصل، زي إن I/O يخلص.') },
    { term: 'PCB', definition: t('Kernel data structure storing state, PID, PC, registers, scheduling, memory limits, accounting, and I/O status.', 'data structure في الـ kernel فيها الـ state والـ PID والـ PC والـ registers و scheduling info و memory limits و accounting و I/O status.') },
  ],
}
