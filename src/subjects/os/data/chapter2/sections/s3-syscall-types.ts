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
  tldr: t(
    'Every system call falls into **6 functional families** (`P-F-D-I-C-P`). Master the Windows vs UNIX equivalents — especially UNIX ==fork()== (create) / ==exit()== (terminate) / `wait()`, the two IPC models (**shared memory** & **message passing** with ==send()== & ==receive()==), and the C-library call chain `printf()` → `write()`.',
    'كل الـ system calls تتوزّع على **6 فئات وظيفية** (`P-F-D-I-C-P`). ثبّت مقابلات Windows وUNIX — خصوصًا ==fork()== للإنشاء و==exit()== للإنهاء و`wait()`، ونموذجَي الـ IPC (**shared memory** و**message passing** بعمليتَي ==send()== و==receive()==)، ومسار مكتبة C: `printf()` → `write()`.',
  ),
  summary: t(
    'Six functional families of system calls, their matching Windows and UNIX names, the two interprocess communication models, and how a standard C library call triggers a kernel system call.',
    'الفئات الست للـ system calls، وأسماؤها المقابلة في Windows وUNIX، ونموذجا التواصل بين العمليات (IPC)، وكيفية انتقال دالة مكتبة C إلى system call داخل الـ kernel.',
  ),
  estimatedMinutes: 15,
  quizId: 'quiz-c2-syscall-types',
  blocks: [
    part(
      t('Six families of system calls', 'ست عائلات من الـ system calls'),
      t(
        'Operating-system calls divide into six functional categories.',
        'تنقسم كل الـ system calls إلى ست فئات وظيفية رئيسية.',
      ),
    ),
    {
      kind: 'hook',
      title: t('Remember the six categories in order', 'احفظ الفئات الست بالترتيب'),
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
            '**دورة الحياة:** `end` و`abort`؛ `load` و`execute`؛ إنشاء وإنهاء العملية. **الخصائص والمزامنة:** قراءة وتعديل الخصائص؛ انتظار وقت أو حدث؛ **locks** للبيانات المشتركة. **الذاكرة والـ debug:** حجز وتحرير الذاكرة؛ **dump memory عند الخطأ**؛ **debugger** للتنفيذ خطوة بخطوة.',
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
            '**إدارة الملف:** إنشاء وحذف وفتح وإغلاق الملف. **البيانات والخصائص:** قراءة وكتابة وتغيير الموضع (`reposition`) وقراءة وتعديل خصائص الملف.',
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
            '**الحجز والربط:** طلب وتحرير الجهاز والربط والفصل المنطقي (`attach/detach`). **البيانات والخصائص:** قراءة وكتابة وتغيير الموضع وخصائص الجهاز.',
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
            '**الوقت والنظام:** قراءة وتعديل الوقت والتاريخ وبيانات النظام. **الخصائص:** قراءة وتعديل خصائص العملية أو الملف أو الجهاز.',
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
            '**الاتصالات:** إنشاء وحذف الاتصال ونقل الحالة وربط الأجهزة البعيدة. **نموذجان:** **message passing** (عمليتا ==send وreceive== لاسم host أو process من client لـ server) و**shared memory** (إنشاء والوصول لمناطق ذاكرة مشتركة).',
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
            '**التحكم في الوصول للموارد**، قراءة وتعديل الصلاحيات، والسماح أو منع وصول المستخدمين.',
          ),
          chips: ['chmod()', 'umask()', 'chown()'],
          tone: 'lime',
        },
      ],
    },

    part(
      t('Windows and UNIX, side by side', 'مقارنة Windows وUNIX جنبًا إلى جنب'),
      t(
        'The same six categories expressed in Windows and UNIX system-call vocabularies.',
        'نفس الفئات الست بأسماء الدوال المقابلة في نظامي Windows وUNIX.',
      ),
    ),
    {
      kind: 'table',
      caption: t('Examples of Windows and UNIX system calls', 'أمثلة الـ system calls في Windows وUNIX'),
      headers: [
        t('Category', 'الفئة'),
        t('Windows', 'نظام Windows'),
        t('UNIX', 'نظام UNIX'),
      ],
      rows: [
        [
          t('Process control', 'التحكم بالعمليات'),
          t('`CreateProcess()` · `ExitProcess()` · `WaitForSingleObject()`'),
          t('`fork()` · `exit()` · `wait()`'),
        ],
        [
          t('File manipulation', 'إدارة الملفات'),
          t('`CreateFile()` · `ReadFile()` · `WriteFile()` · `CloseHandle()`'),
          t('`open()` · `read()` · `write()` · `close()`'),
        ],
        [
          t('Device manipulation', 'إدارة الأجهزة'),
          t('`SetConsoleMode()` · `ReadConsole()` · `WriteConsole()`'),
          t('`ioctl()` · `read()` · `write()`'),
        ],
        [
          t('Information maintenance', 'صيانة المعلومات'),
          t('`GetCurrentProcessID()` · `SetTimer()` · `Sleep()`'),
          t('`getpid()` · `alarm()` · `sleep()`'),
        ],
        [
          t('Communication', 'التواصل (IPC)'),
          t('`CreatePipe()` · `CreateFileMapping()` · `MapViewOfFile()`'),
          t('`pipe()` · `shmget()` · `mmap()`'),
        ],
        [
          t('Protection', 'الحماية والصلاحيات'),
          t('`SetFileSecurity()` · `InitializeSecurityDescriptor()` · `SetSecurityDescriptorGroup()`'),
          t('`chmod()` · `umask()` · `chown()`'),
        ],
      ],
      trap: t(
        'UNIX process-control rule: ==fork()== **creates** a new process, ==exit()== **terminates** it, and `wait()` waits for a child. Do not confuse them with `exec()`, which loads a new program into an existing process (neither creating nor terminating one).',
        'قاعدة الـ process control في UNIX: دالة ==fork()== **تنشئ** process جديدة، و==exit()== **تنهيها**، و`wait()` تنتظر الـ child — ولا تخلط بينها وبين `exec()` التي تستبدل البرنامج داخل process قائمة فقط.',
      ),
    },
    {
      kind: 'visual',
      id: 'syscall-classifier',
      title: t('Sort the system call: which family is it?', 'تدريب تفاعلي: صنّف الـ system call لفئتها'),
      caption: t(
        'Pick a call and match its category; each answer reveals its exact counterpart on the other OS.',
        'صنّف كل دالة لفئتها الوظيفية لتظهر لك الدالة المقابلة لها في النظام الآخر.',
      ),
    },

    part(
      t('Two models of interprocess communication (IPC)', 'نموذجا التواصل بين العمليات (IPC)'),
      t(
        'The two fundamental IPC models are ==message passing== and ==shared memory==.',
        'النموذجان الأساسيان للتواصل بين العمليات (IPC) هما ==message passing== و==shared memory==.',
      ),
    ),
    {
      kind: 'versus',
      left: { title: 'Message passing', icon: 'send', tone: 'rose', tagline: t('The OS carries the messages', 'الـ OS ينقل الرسائل') },
      right: { title: 'Shared memory', icon: 'memory', tone: 'violet', tagline: t('Processes share a memory region', 'العمليات تتشارك منطقة ذاكرة') },
      rows: [
        {
          aspect: t('Operations', 'العمليات'),
          left: t('==send()== and ==receive()== messages to a host name or process name', 'عمليتا ==send()== و==receive()== لاسم host أو اسم process'),
          right: t('**Create** and **gain access to** shared memory regions', '**إنشاء والوصول إلى** مناطق ذاكرة مشتركة'),
        },
        {
          aspect: t('Who moves data', 'من ينقل البيانات'),
          left: t('Packets are moved **by the OS**', 'الحزم ينقلها **الـ OS نفسه**'),
          right: t('Processes read and write the shared region directly', 'العمليات تقرأ وتكتب في المنطقة المشتركة مباشرة'),
        },
        {
          aspect: t('Typical use', 'الاستخدام الشائع'),
          left: t('**Client to server**; same computer or across a network', 'من **client إلى server**؛ على نفس الجهاز أو عبر الشبكة'),
          right: t('Cooperating processes on the **same computer**', 'العمليات المتعاونة على **نفس الجهاز**'),
        },
        {
          aspect: t('UNIX calls', 'دوال UNIX'),
          left: t('`pipe()`', 'مثالها: `pipe()`'),
          right: t('`shmget()`, `mmap()`', 'أمثلتها: `shmget()` و`mmap()`'),
        },
      ],
      verdict: t(
        'Chapter 3 builds on these two models with direct/indirect naming, mailboxes, and buffering.',
        'في Chapter 3 نتوسّع في هذين النموذجين بتفاصيل التسمية المباشرة وغير المباشرة والـ mailboxes والـ buffering.',
      ),
      trap: t(
        'Message-passing IPC provides the two operations ==send()== and ==receive()== — never `read`/`write` (file/device operations) and never `delete`.',
        'عمليتا الـ message passing (IPC) هما ==send()== و==receive()== فقط — وليستا `read`/`write` (عمليات ملفات وأجهزة) ولا `delete`.',
      ),
    },

    part(
      t('Standard C library example: printf() → write()', 'مثال مكتبة C القياسية: `printf() → write()`'),
      t(
        'A library function call executes in user mode and invokes a kernel system call underneath.',
        'دالة المكتبة (library call) تعمل في user mode ثم تنادي system call في الـ kernel تحت الكواليس.',
      ),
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
      caption: t(
        'The C program calls `printf()` in user mode; the standard C library formats the string and traps into the kernel via the `write()` system call.',
        'برنامج C ينادي `printf()` في user mode؛ ومكتبة C القياسية تنسّق النص ثم تعبر للـ kernel عبر الـ system call المسماة `write()`.',
      ),
    },
    {
      kind: 'flow',
      title: t('How printf("Greetings") reaches the kernel', 'كيف تصل `printf("Greetings")` إلى الـ kernel'),
      steps: [
        {
          icon: 'code',
          label: 'printf("Greetings")',
          detail: t('C program calls a **library function** in user mode.', 'برنامج C ينادي **دالة مكتبة** في user mode.'),
          tone: 'cyan',
        },
        {
          icon: 'book',
          label: 'Standard C library',
          detail: t('Formats the output string, then invokes the kernel system call.', 'تنسّق النص المطلوب ثم تستدعي الـ system call المناسبة.'),
          tone: 'violet',
        },
        {
          icon: 'shield',
          label: 'write() system call',
          detail: t('Crosses into **kernel mode** so the OS performs the actual output.', 'تعبر إلى **kernel mode** ليقوم الـ OS بالإخراج الفعلي.'),
          tone: 'amber',
        },
        {
          icon: 'refresh',
          label: 'Return',
          detail: t('Control and status return back up through the library to `main()`.', 'يرجع التحكم والحالة عبر المكتبة إلى `main()`.'),
          tone: 'teal',
        },
      ],
      trap: t(
        '==printf()== is a **standard C library function**, NOT a system call — the library invokes the ==write()== system call underneath.',
        'دالة ==printf()== هي **دالة مكتبة C** وليست system call؛ المكتبة هي التي تستدعي الـ system call ==write()==.',
      ),
    },
    {
      kind: 'recap',
      items: [
        t('Six families: **P**rocess, **F**ile, **D**evice, **I**nformation, **C**ommunications, **P**rotection.', 'الفئات الست: Process، File، Device، Information، Communications، Protection.'),
        t('UNIX process control: `fork()` (create), `exit()` (terminate), `wait()`; Windows: `CreateProcess()`, `ExitProcess()`, `WaitForSingleObject()`.', 'التحكم بالعمليات في UNIX: `fork()` و`exit()` و`wait()`؛ وفي Windows: `CreateProcess()` و`ExitProcess()` و`WaitForSingleObject()`.'),
        t('UNIX protection calls: `chmod()`, `umask()`, `chown()`; UNIX device control: `ioctl()`.', 'دوال الحماية في UNIX: `chmod()` و`umask()` و`chown()`؛ والتحكم بالأجهزة: `ioctl()`.'),
        t('Two IPC models: **shared memory** and **message passing** (with operations `send()` and `receive()`).', 'نموذجا الـ IPC: **shared memory** و**message passing** (بعمليتَي `send()` و`receive()`).'),
        t('Call chain: `printf() → Standard C library → write() system call → kernel`.', 'مسار التنفيذ: `printf() → Standard C library → write() system call → kernel`.'),
      ],
    },
  ],
  keyTerms: [
    {
      term: 'Process control',
      definition: t('System calls to create, terminate, load, execute, wait, debug, and lock processes.', 'فئة الـ system calls المسؤولة عن إنشاء وإنهاء وتحميل وتنفيذ وانتظار وتصحيح وقفل العمليات.'),
    },
    {
      term: 'fork() & exit()',
      definition: t('UNIX system calls that create (fork) and terminate (exit) a process.', 'دالتا الـ system call في UNIX لإنشاء عملية (`fork()`) وإنهائها (`exit()`).'),
    },
    {
      term: 'Message passing',
      definition: t('IPC model where processes exchange messages via send() and receive() moved by the OS.', 'نموذج IPC تتبادل فيه العمليات رسائل عبر `send()` و`receive()` وينقلها الـ OS.'),
    },
    {
      term: 'Shared memory',
      definition: t('IPC model where cooperating processes create and access a common memory region.', 'نموذج IPC تنشئ فيه العمليات منطقة ذاكرة مشتركة وتقرأ وتكتب منها مباشرة.'),
    },
    {
      term: 'ioctl()',
      definition: t('UNIX device-manipulation system call (Windows uses SetConsoleMode/ReadConsole/WriteConsole).', 'دالة الـ system call للتحكم بالأجهزة في UNIX.'),
    },
    {
      term: 'chmod()',
      definition: t('UNIX protection system call for changing resource access permissions.', 'دالة الحماية في UNIX لتعديل صلاحيات الوصول للموارد.'),
    },
  ],
}
