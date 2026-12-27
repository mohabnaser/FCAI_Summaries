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
  tldr: t('Every system call falls into **6 functional families** (`P-F-D-I-C-P`). Master the Windows vs UNIX equivalents — especially UNIX ==fork()== (create) / ==exit()== (terminate) / `wait()`, the two IPC models (**shared memory** & **message passing** with ==send()== & ==receive()==), and the C-library call chain `printf()` → `write()`.', 'كل الـ system calls **6 أنواع** (`P-F-D-I-C-P`). اعرف المقابل في Windows و UNIX، خصوصًا ==fork()== للإنشاء و==exit()== للإنهاء و `wait()`. والـ IPC نوعين: **shared memory** و **message passing** (بـ ==send()== و==receive()==). وآخر حاجة مسار الـ C library: `printf()` → `write()`.'),
  summary: t('Six functional families of system calls, their matching Windows and UNIX names, the two interprocess communication models, and how a standard C library call triggers a kernel system call.', 'الـ 6 أنواع للـ system calls، وأساميها في Windows و UNIX، ونوعين الـ IPC، وإزاي C library function بتبقى system call.'),
  estimatedMinutes: 15,
  quizId: 'quiz-c2-syscall-types',
  blocks: [
    part(
      t('Six families of system calls', '6 أنواع من الـ system calls'),
      t('There are hundreds of system calls, but each one acts on a certain kind of thing: a process, a file, a device, system information, communication, or permissions. So operating-system calls divide into **six functional categories**. To classify a call, ask what it acts on.', 'فيه مئات الـ system calls، بس كل واحدة بتشتغل على نوع معيّن: process، أو file، أو device، أو معلومات عن النظام، أو communication، أو permissions. عشان كده بنقسمهم **6 أنواع**. وعشان تصنّف أي call اسأل: هي بتشتغل على إيه؟'),
    ),
    {
      kind: 'hook',
      title: t('Remember the six categories in order', 'احفظ الـ 6 أنواع بالترتيب'),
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
          body: t('**Lifecycle:** `end`, `abort`; `load`, `execute`; `create / terminate process`. **Attributes & sync:** `get / set attributes`; `wait for time`; `wait / signal event`; **locks** for shared data. **Memory & debug:** `allocate / free memory`; **dump memory if error**; **debugger** (single-step execution).', '**حياة الـ process:** `end` و `abort`، `load` و `execute`، إنشاء وإنهاء process. **الـ attributes والـ sync:** قراءة وتعديل الـ attributes، انتظار وقت أو event، و **locks** للـ data المشتركة. **الـ memory والـ debug:** حجز وتحرير memory، و **dump memory لو حصل خطأ**، و **debugger** يمشي خطوة بخطوة.'),
          chips: ['fork()', 'exit()', 'wait()'],
          tone: 'cyan',
        },
        {
          icon: 'file',
          tag: 'F · File',
          title: 'File management',
          body: t('**Lifecycle:** `create / delete file`; `open / close file`. **Data & metadata:** `read`, `write`, `reposition`; `get / set file attributes`.', '**الـ file نفسه:** إنشاء ومسح وفتح وقفل. **الـ data والـ attributes:** قراءة وكتابة و `reposition`، وقراءة وتعديل الـ file attributes.'),
          chips: ['open()', 'read()', 'write()', 'close()'],
          tone: 'teal',
        },
        {
          icon: 'printer',
          tag: 'D · Device',
          title: 'Device management',
          body: t('**Allocation:** `request / release device`; **logically attach or detach** devices. **Data & metadata:** `read`, `write`, `reposition`; `get / set device attributes`.', '**الحجز والتوصيل:** `request / release` للـ device، و `attach / detach` منطقيًا. **الـ data والـ attributes:** قراءة وكتابة و reposition والـ device attributes.'),
          chips: ['ioctl()', 'read()', 'write()'],
          tone: 'violet',
        },
        {
          icon: 'clock',
          tag: 'I · Info',
          title: 'Information maintenance',
          body: t('**Clock & system:** `get / set time or date`; `get / set system data`. **Attributes:** `get / set process, file, or device attributes`.', '**الوقت والنظام:** قراءة وتعديل الوقت والتاريخ و system data. **الـ attributes:** بتاعة process أو file أو device.'),
          chips: ['getpid()', 'alarm()', 'sleep()'],
          tone: 'amber',
        },
        {
          icon: 'send',
          tag: 'C · Comms',
          title: 'Communications',
          body: t('**Connections:** `create / delete connection`; transfer status info; attach/detach remote devices. **Two models:** **message passing** (==send / receive== to host or process name, client to server) and **shared memory** (`create` & gain access to memory regions).', '**الـ connections:** إنشاء ومسح connection، ونقل status information، وتوصيل remote devices. **نوعين:** **message passing** (==send و receive== لـ host name أو process name، من client لـ server) و **shared memory** (إنشاء مناطق memory مشتركة والوصول ليها).'),
          chips: ['pipe()', 'shmget()', 'mmap()'],
          tone: 'rose',
        },
        {
          icon: 'lock',
          tag: 'P · Protection',
          title: 'Protection',
          body: t('**Control access to resources**; `get / set permissions`; `allow / deny user access`.', '**التحكم في الوصول للموارد**، قراءة وتعديل الـ permissions، والسماح أو المنع للـ users.'),
          chips: ['chmod()', 'umask()', 'chown()'],
          tone: 'lime',
        },
      ],
    },

    part(
      t('Windows and UNIX, side by side', 'Windows و UNIX جنب بعض'),
      t('Windows and UNIX offer the same six kinds of service under different names. Windows names are long and describe the action (`CreateProcess()`), while UNIX names are short (`fork()`). In UNIX, a process that creates another is the **parent** and the new one is the **child**.', 'Windows و UNIX بيقدّموا نفس الستة أنواع بس بأسامي مختلفة. أسامي Windows طويلة وبتوصف اللي بيحصل (`CreateProcess()`)، وأسامي UNIX قصيرة (`fork()`). وفي UNIX، الـ process اللي بتعمل process تانية اسمها **parent**، والجديدة اسمها **child**.'),
    ),
    {
      kind: 'table',
      caption: t('Examples of Windows and UNIX system calls', 'أمثلة system calls في Windows و UNIX'),
      headers: [
        t('Category', 'النوع'),
        t('Windows', 'Windows'),
        t('UNIX', 'UNIX'),
      ],
      rows: [
        [
          t('Process control', 'Process control'),
          t('`CreateProcess()` · `ExitProcess()` · `WaitForSingleObject()`'),
          t('`fork()` · `exit()` · `wait()`'),
        ],
        [
          t('File manipulation', 'File manipulation'),
          t('`CreateFile()` · `ReadFile()` · `WriteFile()` · `CloseHandle()`'),
          t('`open()` · `read()` · `write()` · `close()`'),
        ],
        [
          t('Device manipulation', 'Device manipulation'),
          t('`SetConsoleMode()` · `ReadConsole()` · `WriteConsole()`'),
          t('`ioctl()` · `read()` · `write()`'),
        ],
        [
          t('Information maintenance', 'Information maintenance'),
          t('`GetCurrentProcessID()` · `SetTimer()` · `Sleep()`'),
          t('`getpid()` · `alarm()` · `sleep()`'),
        ],
        [
          t('Communication', 'Communication'),
          t('`CreatePipe()` · `CreateFileMapping()` · `MapViewOfFile()`'),
          t('`pipe()` · `shmget()` · `mmap()`'),
        ],
        [
          t('Protection', 'Protection'),
          t('`SetFileSecurity()` · `InitializeSecurityDescriptor()` · `SetSecurityDescriptorGroup()`'),
          t('`chmod()` · `umask()` · `chown()`'),
        ],
      ],
      trap: t('UNIX process-control rule: ==fork()== **creates** a new process, ==exit()== **terminates** it, and `wait()` waits for a child. Do not confuse them with `exec()`, which loads a new program into an existing process (neither creating nor terminating one).', 'في UNIX: ==fork()== **بتنشئ** process جديدة، و==exit()== **بتنهيها**، و `wait()` بتستنى الـ child. ومتلخبطش بينهم وبين `exec()`، دي بتغيّر البرنامج جوه process موجودة أصلًا بس.'),
    },
    {
      kind: 'visual',
      id: 'syscall-classifier',
      title: t('Sort the system call: which family is it?', 'صنّف الـ system call: من أنهي نوع؟'),
      caption: t('Pick a call and match its category; each answer reveals its exact counterpart on the other OS.', 'اختار call وحدد نوعها، وهيطلعلك المقابل ليها في النظام التاني.'),
    },

    part(
      t('Two models of interprocess communication (IPC)', 'نوعين الـ interprocess communication'),
      t('Processes cannot see each other’s memory, so two processes that work together need help from the OS. This is **interprocess communication (IPC)**, and it has two fundamental models. ==Message passing== is like sending letters through the post office: the OS carries each one. ==Shared memory== is like a shared whiteboard: the OS sets it up once, then both sides read and write directly.', 'الـ processes مبتشوفش memory بعضها، فلو اتنين عايزين يشتغلوا مع بعض محتاجين مساعدة الـ OS. ده اسمه **interprocess communication (IPC)** وليه طريقتين أساسيتين. الـ ==message passing== زي الجوابات في البوسطة: الـ OS بينقل كل واحد. والـ ==shared memory== زي سبورة مشتركة: الـ OS بيجهّزها مرة، وبعدها الطرفين بيقروا ويكتبوا عليها مباشرة.'),
    ),
    {
      kind: 'versus',
      left: { title: 'Message passing', icon: 'send', tone: 'rose', tagline: t('The OS carries the messages', 'الـ OS بينقل الرسايل') },
      right: { title: 'Shared memory', icon: 'memory', tone: 'violet', tagline: t('Processes share a memory region', 'الـ processes بتشترك في حتة memory') },
      rows: [
        {
          aspect: t('Operations', 'الـ operations'),
          left: t('==send()== and ==receive()== messages to a host name or process name', '==send()== و==receive()== لـ host name أو process name'),
          right: t('**Create** and **gain access to** shared memory regions', '**إنشاء** مناطق memory مشتركة و**الوصول** ليها'),
        },
        {
          aspect: t('Who moves data', 'مين بينقل الـ data'),
          left: t('Packets are moved **by the OS**', 'الـ packets **الـ OS** هو اللي بينقلها'),
          right: t('Processes read and write the shared region directly', 'الـ processes بتقرا وتكتب في المنطقة المشتركة بنفسها'),
        },
        {
          aspect: t('Typical use', 'بنستخدمه فين'),
          left: t('**Client to server**; same computer or across a network', 'من **client لـ server**، على نفس الجهاز أو على network'),
          right: t('Cooperating processes on the **same computer**', 'processes بتتعاون على **نفس الجهاز**'),
        },
        {
          aspect: t('UNIX calls', 'UNIX calls'),
          left: t('`pipe()`', 'مثال: `pipe()`'),
          right: t('`shmget()`, `mmap()`', 'زي `shmget()` و `mmap()`'),
        },
      ],
      verdict: t('Chapter 3 builds on these two models with direct/indirect naming, mailboxes, and buffering.', 'في Chapter 3 هنكمّل على النوعين دول: direct و indirect communication والـ mailboxes والـ buffering.'),
      trap: t('Message-passing IPC provides the two operations ==send()== and ==receive()== — never `read`/`write` (file/device operations) and never `delete`.', 'الـ operations بتاعة الـ message passing هي ==send()== و==receive()==، مش `read`/`write` (دول للـ files والـ devices) ولا `delete`.'),
    },

    part(
      t('Standard C library example: printf() → write()', 'مثال من الـ C library: `printf() → write()`'),
      t('A **library function** is ordinary code that comes ready with the language and runs in user mode, like `printf()`. A **system call** runs in the kernel. `printf()` can prepare the text by itself, but it cannot reach the screen, so at the end it uses the system call `write()`.', 'الـ **library function** هي code عادي جاي جاهز مع اللغة وبيشتغل في الـ user mode، زي `printf()`. والـ **system call** بتشتغل في الـ kernel. الـ `printf()` تقدر تجهّز النص لوحدها، بس متقدرش توصل للشاشة، فبتستخدم في الآخر الـ system call اللي اسمها `write()`.'),
    ),
    {
      kind: 'code',
      title: 'Standard C library call invoking a kernel system call',
      language: 'c',
      code: `#include <stdio.h>

int main() {
    ...
    printf("Greetings");   // user-mode C library call → invokes write() syscall
    ...
    return 0;
}`,
      caption: t('The C program calls `printf()` in user mode; the standard C library formats the string and traps into the kernel via the `write()` system call.', 'برنامج C بينادي `printf()` في الـ user mode، والـ C library بتجهّز النص وتدخل الـ kernel بالـ system call اللي اسمها `write()`.'),
    },
    {
      kind: 'flow',
      title: t('How printf("Greetings") reaches the kernel', 'إزاي printf("Greetings") بتوصل للـ kernel'),
      steps: [
        {
          icon: 'code',
          label: 'printf("Greetings")',
          detail: t('C program calls a **library function** in user mode.', 'برنامج C بينادي **library function** في الـ user mode.'),
          tone: 'cyan',
        },
        {
          icon: 'book',
          label: 'Standard C library',
          detail: t('Formats the output string, then invokes the kernel system call.', 'بتجهّز النص وبعدين تنادي الـ system call المناسبة.'),
          tone: 'violet',
        },
        {
          icon: 'shield',
          label: 'write() system call',
          detail: t('Crosses into **kernel mode** so the OS performs the actual output.', 'بندخل الـ **kernel mode** والـ OS هو اللي بيطبع فعلًا.'),
          tone: 'amber',
        },
        {
          icon: 'refresh',
          label: 'Return',
          detail: t('Control and status return back up through the library to `main()`.', 'التحكم والـ status بيرجعوا عن طريق الـ library لـ `main()`.'),
          tone: 'teal',
        },
      ],
      trap: t('==printf()== is a **standard C library function**, NOT a system call — the library invokes the ==write()== system call underneath.', '==printf()== دي **C library function** مش system call. الـ library هي اللي بتنادي الـ system call ==write()==.'),
    },
    {
      kind: 'recap',
      items: [
        t('Six families: **P**rocess, **F**ile, **D**evice, **I**nformation, **C**ommunications, **P**rotection.', 'الـ 6 أنواع: **P**rocess و **F**ile و **D**evice و **I**nformation و **C**ommunications و **P**rotection.'),
        t('UNIX process control: `fork()` (create), `exit()` (terminate), `wait()`; Windows: `CreateProcess()`, `ExitProcess()`, `WaitForSingleObject()`.', 'الـ process control في UNIX: `fork()` و `exit()` و `wait()`. وفي Windows: `CreateProcess()` و `ExitProcess()` و `WaitForSingleObject()`.'),
        t('UNIX protection calls: `chmod()`, `umask()`, `chown()`; UNIX device control: `ioctl()`.', 'الـ protection في UNIX: `chmod()` و `umask()` و `chown()`. والـ device control: `ioctl()`.'),
        t('Two IPC models: **shared memory** and **message passing** (with operations `send()` and `receive()`).', 'نوعين IPC: **shared memory** و **message passing** (بـ `send()` و `receive()`).'),
        t('Call chain: `printf() → Standard C library → write() system call → kernel`.', 'الطريق: `printf() → Standard C library → write() system call → kernel`.'),
      ],
    },
  ],
  keyTerms: [
    {
      term: 'Process control',
      definition: t('System calls to create, terminate, load, execute, wait, debug, and lock processes.', 'الـ system calls بتاعة إنشاء وإنهاء وتحميل وتنفيذ وانتظار و debugging و locking للـ processes.'),
    },
    {
      term: 'fork() & exit()',
      definition: t('UNIX system calls that create (fork) and terminate (exit) a process.', 'في UNIX: `fork()` بتنشئ process و `exit()` بتنهيها.'),
    },
    {
      term: 'Message passing',
      definition: t('IPC model where processes exchange messages via send() and receive() moved by the OS.', 'IPC بـ `send()` و `receive()`، والـ OS بينقل الرسايل.'),
    },
    {
      term: 'Shared memory',
      definition: t('IPC model where cooperating processes create and access a common memory region.', 'IPC فيه حتة memory مشتركة، والـ processes بتقرا وتكتب فيها مباشرة.'),
    },
    {
      term: 'ioctl()',
      definition: t('UNIX device-manipulation system call (Windows uses SetConsoleMode/ReadConsole/WriteConsole).', 'الـ system call بتاعة الـ device control في UNIX.'),
    },
    {
      term: 'chmod()',
      definition: t('UNIX protection system call for changing resource access permissions.', 'الـ protection call في UNIX اللي بتغيّر الـ permissions.'),
    },
  ],
}
