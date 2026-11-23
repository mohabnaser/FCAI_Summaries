import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

/** Chapter 2, Lesson 3: six categories of system calls, Windows vs UNIX examples, IPC models, C library example. */
export const syscallTypes: Section = {
  id: 'c2-syscall-types',
  chapterId: 'chapter-2',
  order: 3,
  kicker: 'Lesson 03',
  title: 'Types of System Calls',
  shortTitle: 'Types of System Calls',
  examWeight: 'high',
  tldr: t(
    'The **#1 most-tested lesson in Chapter 2**. Lock in the **6 families** (`P-F-D-I-C-P`), UNIX process calls ==fork()== (create) / ==exit()== (terminate) / `wait()`, the two IPC models (**shared memory** & **message passing**), message-passing ops ==send()== & ==receive()==, and `printf()` (C library) → `write()` (syscall).',
    'الـ **#1** في Chapter 2 في الفاينل: ثبّت الـ **6 فئات** (`P-F-D-I-C-P`)، وأوامر UNIX للـ process وهي ==fork()== للإنشاء و ==exit()== للإنهاء و `wait()`، وموديلَي الـ IPC (**shared memory** و **message passing**)، وعمليتَي الـ message passing هما ==send()== و ==receive()==، وإن `printf()` دالة مكتبة بتنادي `write()`.',
  ),
  summary: t(
    'Six families of system calls, their matching Windows and UNIX names, the two interprocess communication models, and how a standard C library call triggers a kernel system call.',
    'الست عائلات بتوع الـ system calls، وأساميهم المقابلة في Windows و UNIX، وموديلَي التواصل بين الـ processes، وإزاي دالة مكتبة C بتوصل للـ kernel عبر system call.',
  ),
  estimatedMinutes: 16,
  quizId: 'quiz-c2-syscall-types',
  blocks: [
    part(
      t('Six families of system calls', 'ست عائلات من الـ system calls'),
      t(
        'Every operating-system call falls into one of six functional categories.',
        'المحاضرة بتقسّم كل الـ system calls إلى ست فئات وظيفية رئيسية.',
      ),
    ),
    {
      kind: 'hook',
      title: t('Remember the six categories in order', 'احفظ الست فئات بالترتيب'),
      phrase: 'Please Find Devices In Cozy Places.',
      letters: [
        { letter: 'P', word: 'Process control' },
        { letter: 'F', word: 'File management' },
        { letter: 'D', word: 'Device management' },
        { letter: 'I', word: 'Information maintenance' },
        { letter: 'C', word: 'Communications' },
        { letter: 'P', word: 'Protection' },
      ],
    },
    {
      kind: 'cards',
      columns: 2,
      items: [
        {
          icon: 'play',
          tag: 'P · Process',
          title: 'Process control',
          body: t(
            '**Lifecycle:** `end`, `abort`; `load`, `execute`; `create / terminate process`. **Attributes & sync:** `get / set attributes`; `wait for time`; `wait / signal event`; **locks** for shared data. **Memory & debug:** `allocate / free memory`; **dump memory if error**; **debugger** (single-step execution).',
            '**دورة الحياة:** `end` و `abort`؛ `load` و `execute`؛ إنشاء وإنهاء الـ process. **الخصائص والمزامنة:** قراءة وتعديل الخصائص؛ انتظار وقت أو حدث وإرسال إشارة؛ **locks** للبيانات المشتركة. **الذاكرة والـ debug:** حجز وتحرير الـ memory؛ **dump memory عند الخطأ**؛ **debugger** للتنفيذ خطوة بخطوة.',
          ),
          chips: ['fork()', 'exit()', 'wait()'],
          tone: 'cyan',
        },
        {
          icon: 'file',
          tag: 'F · File',
          title: 'File management',
          body: t(
            '**Lifecycle:** `create / delete file`; `open / close file`. **Data & metadata:** `read`, `write`, `reposition`; `get / set file attributes`.',
            '**إدارة الملف:** إنشاء وحذف الملف؛ فتح وإغلاق الملف. **البيانات والخصائص:** قراءة، وكتابة، وتغيير الموضع (`reposition`)؛ قراءة وتعديل خصائص الملف.',
          ),
          chips: ['open()', 'read()', 'write()', 'close()'],
          tone: 'teal',
        },
        {
          icon: 'printer',
          tag: 'D · Device',
          title: 'Device management',
          body: t(
            '**Allocation:** `request / release device`; **logically attach or detach** devices. **Data & metadata:** `read`, `write`, `reposition`; `get / set device attributes`.',
            '**الحجز والربط:** طلب وتحرير الجهاز؛ **الربط والفصل المنطقي (logically attach/detach)**. **البيانات والخصائص:** قراءة، وكتابة، وتغيير الموضع؛ قراءة وتعديل خصائص الجهاز.',
          ),
          chips: ['ioctl()', 'read()', 'write()'],
          tone: 'violet',
        },
        {
          icon: 'clock',
          tag: 'I · Info',
          title: 'Information maintenance',
          body: t(
            '**Clock & system:** `get / set time or date`; `get / set system data`. **Attributes:** `get / set process, file, or device attributes`.',
            '**الوقت والنظام:** قراءة وتعديل الوقت والتاريخ؛ قراءة وتعديل بيانات النظام (`system data`). **الخصائص:** قراءة وتعديل خصائص الـ process أو الملف أو الجهاز.',
          ),
          chips: ['getpid()', 'alarm()', 'sleep()'],
          tone: 'amber',
        },
        {
          icon: 'send',
          tag: 'C · Comms',
          title: 'Communications',
          body: t(
            '**Connections:** `create / delete connection`; transfer status info; attach/detach remote devices. **Two models:** **message passing** (==send / receive== to host or process name, client to server) and **shared memory** (`create` & gain access to memory regions).',
            '**الاتصالات:** إنشاء وحذف الاتصال؛ نقل معلومات الحالة؛ ربط وفصل الأجهزة البعيدة. **موديلان:** **message passing** (عمليتا ==send و receive== لاسم host أو process من client لـ server) و **shared memory** (إنشاء والوصول لمناطق ذاكرة مشتركة).',
          ),
          chips: ['pipe()', 'shmget()', 'mmap()'],
          tone: 'rose',
        },
        {
          icon: 'lock',
          tag: 'P · Protection',
          title: 'Protection',
          body: t(
            '**Control access to resources**; `get / set permissions`; `allow / deny user access`.',
            '**التحكم في الوصول للموارد**؛ قراءة وتعديل الصلاحيات (`permissions`)؛ السماح أو منع وصول المستخدمين.',
          ),
          chips: ['chmod()', 'umask()', 'chown()'],
          tone: 'lime',
        },
      ],
    },

    part(
      t('Windows and UNIX, side by side', 'مقارنة Windows و UNIX جنبًا إلى جنب'),
      t(
        'The same six jobs expressed in two OS vocabularies.',
        'نفس الست مهام بأسماء مختلفة في نظامي Windows و UNIX.',
      ),
    ),
    {
      kind: 'table',
      caption: t('Examples of Windows and UNIX system calls', 'أمثلة الـ system calls في Windows و UNIX'),
      headers: [
        t('Category', 'الفئة'),
        t('Windows', 'نظام Windows'),
        t('UNIX', 'نظام UNIX'),
      ],
      rows: [
        [
          t('Process control', 'التحكم في الـ processes'),
          t('CreateProcess() · ExitProcess() · WaitForSingleObject()'),
          t('fork() · exit() · wait()'),
        ],
        [
          t('File manipulation', 'التعامل مع الملفات'),
          t('CreateFile() · ReadFile() · WriteFile() · CloseHandle()'),
          t('open() · read() · write() · close()'),
        ],
        [
          t('Device manipulation', 'التعامل مع الأجهزة'),
          t('SetConsoleMode() · ReadConsole() · WriteConsole()'),
          t('ioctl() · read() · write()'),
        ],
        [
          t('Information maintenance', 'إدارة المعلومات'),
          t('GetCurrentProcessID() · SetTimer() · Sleep()'),
          t('getpid() · alarm() · sleep()'),
        ],
        [
          t('Communication', 'التواصل (IPC)'),
          t('CreatePipe() · CreateFileMapping() · MapViewOfFile()'),
          t('pipe() · shmget() · mmap()'),
        ],
        [
          t('Protection', 'الحماية والصلاحيات'),
          t('SetFileSecurity() · InitializeSecurityDescriptor() · SetSecurityDescriptorGroup()'),
          t('chmod() · umask() · chown()'),
        ],
      ],
      trap: t(
        'UNIX process-control trap: ==fork()== **creates** a new process, ==exit()== **terminates** it, and `wait()` waits for a child. Do NOT pick `exec()` — `exec()` replaces the program inside an existing process (it neither creates nor terminates).',
        'فخ الـ process control في UNIX: دالة ==fork()== **تنشئ** process جديدة، و ==exit()== **تنهيها**، و `wait()` بتنتظر الـ child. إياك تختار `exec()` — هي بتستبدل البرنامج جوه process موجودة ومش بتنشئ ولا بتنهي.',
      ),
    },
    {
      kind: 'visual',
      id: 'syscall-classifier',
      title: t('Sort the system call: which family is it?', 'تدريب سريع: صنّف الـ system call لعيلتها'),
      caption: t(
        'Pick a call and match its category; each answer reveals its counterpart on the other OS.',
        'اختار أي call وصنّفها؛ والإجابة هتوريك كمان المقابل بتاعها في النظام التاني.',
      ),
    },

    part(
      t('Two models of interprocess communication (IPC)', 'موديلا التواصل بين الـ processes (IPC)'),
      t(
        'The two fundamental IPC models are ==message passing== and ==shared memory==.',
        'المحاضرة بتحدد موديلين أساسيين للتواصل بين الـ processes (IPC): ==message passing== و ==shared memory==.',
      ),
    ),
    {
      kind: 'versus',
      left: { title: 'Message passing', icon: 'send', tone: 'rose', tagline: t('The OS carries the messages', 'الـ OS بينقل الرسائل') },
      right: { title: 'Shared memory', icon: 'memory', tone: 'violet', tagline: t('Processes share a memory region', 'الـ processes تشارك منطقة ذاكرة') },
      rows: [
        {
          aspect: t('Operations', 'العمليات'),
          left: t('==send()== and ==receive()== messages to a host name or process name', 'عمليتا ==send()== و ==receive()== لاسم host أو اسم process'),
          right: t('**Create** and **gain access to** shared memory regions', '**إنشاء والوصول إلى** مناطق ذاكرة مشتركة'),
        },
        {
          aspect: t('Who moves data', 'من ينقل البيانات'),
          left: t('Packets are moved **by the OS**', 'الـ packets بينقلها **الـ OS نفسه**'),
          right: t('Processes read and write the shared region directly', 'الـ processes بتقرا وتكتب في المنطقة المشتركة بنفسها'),
        },
        {
          aspect: t('Typical use', 'الاستخدام الشائع'),
          left: t('**Client to server**; same computer or across a network', 'من **client إلى server**؛ على نفس الجهاز أو عبر الشبكة'),
          right: t('Cooperating processes on the **same computer**', 'الـ processes المتعاونة على **نفس الجهاز**'),
        },
        {
          aspect: t('UNIX calls', 'دوال UNIX'),
          left: t('`pipe()`', 'مثالها: `pipe()`'),
          right: t('`shmget()`, `mmap()`', 'أمثلتها: `shmget()` و `mmap()`'),
        },
      ],
      verdict: t(
        'Chapter 3 builds on these two models with direct/indirect naming, mailboxes, and buffering.',
        'في Chapter 3 هنتوسع في الموديلين دول بالتفصيل: الـ direct مقابل الـ indirect، والـ mailboxes، والـ buffering.',
      ),
      trap: t(
        'The two message-passing IPC operations tested in finals are ==send()== and ==receive()== — NEVER `read`/`write` (those belong to files and devices) and NEVER `delete`.',
        'العمليتان المقررتان في الـ message passing (IPC) هما ==send()== و ==receive()== فقط — وليستا `read`/`write` (دي عمليات ملفات وأجهزة) وليستا `delete`.',
      ),
    },

    part(
      t('Standard C library example: printf() → write()', 'مثال مكتبة C القياسية: `printf() → write()`'),
      t(
        'A library function call runs in user mode and invokes a system call underneath.',
        'دالة المكتبة (library call) بتشتغل في الـ user mode وتنادي system call تحت الكواليس.',
      ),
    ),
    {
      kind: 'flow',
      title: t('How printf("Greetings") reaches the kernel', 'إزاي `printf("Greetings")` بتوصل للـ kernel'),
      steps: [
        {
          icon: 'code',
          label: 'printf("Greetings")',
          detail: t('C program (`#include <stdio.h>`) calls a **library function** in user mode.', 'برنامج الـ C (بملف `<stdio.h>`) بينادي **دالة مكتبة** في الـ user mode.'),
          tone: 'cyan',
        },
        {
          icon: 'book',
          label: 'Standard C library',
          detail: t('Formats the output string, then invokes the kernel system call.', 'تنسّق النص المطلوب ثم تنادي الـ system call المناسبة.'),
          tone: 'violet',
        },
        {
          icon: 'shield',
          label: 'write() system call',
          detail: t('Crosses into **kernel mode** so the OS performs the actual output.', 'تنتقل إلى **kernel mode** عشان الـ OS ينفّذ الإخراج الفعلي.'),
          tone: 'amber',
        },
        {
          icon: 'refresh',
          label: 'Return',
          detail: t('Control and status return back up through the library to `main()`.', 'التحكم والحالة بيرجعوا عبر المكتبة إلى `main()`.'),
          tone: 'teal',
        },
      ],
      trap: t(
        '==printf()== is a **standard C library call**, NOT a system call. The library translates it into the ==write()== system call.',
        'دالة ==printf()== هي **دالة مكتبة C (library call)** ومش system call. المكتبة هي اللي بتنادي الـ system call ==write()==.',
      ),
    },
    {
      kind: 'exam',
      title: t('Final exam radar: highest-frequency Chapter 2 topic', 'رادار الفاينل: أكثر موضوع متكرر في Chapter 2'),
      body: t(
        'Seven final questions appear across every past paper: three on which UNIX system calls **create** and **terminate** a process (with swapped option orders), two on the **two IPC models** (MCQ + fill-in), and two on the **two IPC message-passing operations** (with different distractors).',
        'سبع أسئلة فاينل متكررة في كل الامتحانات السابقة: ثلاثة بيسألوا أنهي system calls في UNIX **بتنشئ** و **بتنهي** process (بترتيب اختيارات متبدل)، وسؤالان عن **موديلَي الـ IPC** (MCQ و fill-in)، وسؤالان عن **عمليتَي الـ message passing** باختيارات مضللة مختلفة.',
      ),
      refs: [
        'c2-fork-create',
        'c2-fork-create-2020',
        'c2-fork-exit',
        'c2-ipc-models-mcq',
        'c2-ipc-models-fill',
        'c2-ipc-operations-2024',
        'c2-ipc-operations-2020',
      ],
    },
    {
      kind: 'recap',
      items: [
        t('Six families: **P**rocess, **F**ile, **D**evice, **I**nformation, **C**ommunications, **P**rotection.', 'الست فئات: Process، File، Device، Information، Communications، Protection.'),
        t('UNIX process control: `fork()` (create), `exit()` (terminate), `wait()`; Windows: `CreateProcess()`, `ExitProcess()`, `WaitForSingleObject()`.', 'التحكم في الـ processes: في UNIX هي `fork()` و `exit()` و `wait()`؛ وفي Windows هي `CreateProcess()` و `ExitProcess()` و `WaitForSingleObject()`.'),
        t('UNIX protection calls: `chmod()`, `umask()`, `chown()`; UNIX device control: `ioctl()`.', 'دوال الحماية في UNIX هي `chmod()` و `umask()` و `chown()`؛ والتحكم في الأجهزة `ioctl()`.'),
        t('Two IPC models: **shared memory** and **message passing** (with operations `send()` and `receive()`).', 'موديلا الـ IPC هما **shared memory** و **message passing** (بعمليتي `send()` و `receive()`).'),
        t('Call chain: `printf() → Standard C library → write() system call → kernel`.', 'مسار التنفيذ: `printf() → Standard C library → write() system call → kernel`.'),
      ],
    },
  ],
  examFocus: [
    t('UNIX: fork() creates a process, exit() terminates it, wait() waits — never confuse with exec().', 'في UNIX: دالة fork() بتنشئ process و exit() بتنهيها و wait() بتنتظر — إياك تخلط بينهم وبين exec().'),
    t('IPC models = shared memory & message passing; message-passing operations = send() & receive().', 'موديلا الـ IPC هما shared memory و message passing؛ وعمليات الـ message passing هما send() و receive().'),
    t('printf() is a C library call in user mode that invokes the write() system call in kernel mode.', 'دالة printf() دالة مكتبة في الـ user mode بتنادي الـ system call المسماة write() في الـ kernel mode.'),
  ],
  keyTerms: [
    {
      term: 'Process control',
      definition: t('System calls to create, terminate, load, execute, wait, debug, and lock processes.', 'فئة الـ system calls المسؤولة عن إنشاء وإنهاء وتحميل وتنفيذ وانتظار وتصحيح وقفل الـ processes.'),
    },
    {
      term: 'fork() & exit()',
      definition: t('UNIX system calls that create (fork) and terminate (exit) a process.', 'دالتا الـ system call في UNIX لإنشاء process (`fork()`) وإنهائها (`exit()`).'),
    },
    {
      term: 'Message passing',
      definition: t('IPC model where processes exchange messages via send() and receive() moved by the OS.', 'موديل IPC بتتبادل فيه الـ processes رسائل عبر `send()` و `receive()` والـ OS بينقلها.'),
    },
    {
      term: 'Shared memory',
      definition: t('IPC model where cooperating processes create and access a common memory region.', 'موديل IPC بتنشئ فيه الـ processes منطقة ذاكرة مشتركة وتقرا وتكتب منها مباشرة.'),
    },
    {
      term: 'ioctl()',
      definition: t('UNIX device-manipulation system call (Windows uses SetConsoleMode/ReadConsole/WriteConsole).', 'الـ system call الخاصة بالتحكم في الأجهزة في UNIX.'),
    },
    {
      term: 'chmod()',
      definition: t('UNIX protection system call for changing resource access permissions.', 'دالة الحماية في UNIX لتغيير صلاحيات الوصول للموارد.'),
    },
  ],
}
