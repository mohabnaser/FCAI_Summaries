import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

/** Chapter 2, Lesson 3: six categories of system calls, UNIX vs Windows essentials, IPC models, C library printf -> write. */
export const syscallTypes: Section = {
  id: 'c2-syscall-types',
  chapterId: 'chapter-2',
  order: 3,
  kicker: 'Lesson 03',
  title: 'Types of System Calls',
  shortTitle: 'Types of System Calls',
  tldr: t(
    'Every system call belongs to **6 functional families** (`P-F-D-I-C-P`). Lock in UNIX process control (==fork()== creates, ==exit()== terminates, `wait()` waits), the **two IPC models** (**shared memory** & **message passing** with ==send()== & ==receive()==), and `printf()` (C library) → `write()` (system call).',
    'كل الـ system calls متقسّمة **6 عائلات** (`P-F-D-I-C-P`). ثبّت كويس أوامر UNIX للـ processes (==fork()== تنشئ، ==exit()== تنهي، و`wait()` تستنى)، ونموذجَي الـ **IPC** (**shared memory** و**message passing** بعمليتَي ==send()== و==receive()==)، ومسار `printf()` (مكتبة C) ← `write()` (system call).',
  ),
  summary: t(
    'The six functional families of system calls, the core UNIX vs Windows names (especially fork/exit), the two IPC models and their exact operations, and how C library functions call the kernel.',
    'العائلات الست للـ system calls، أهم أسامي UNIX مقابل Windows (خصوصًا fork و exit)، ونموذجا الـ IPC وعملياتهم بالظبط، وإزاي دوال مكتبة C بتنادي الـ kernel.',
  ),
  estimatedMinutes: 11,
  quizId: 'quiz-c2-syscall-types',
  blocks: [
    part(
      t('Six families of system calls (P-F-D-I-C-P)', 'العائلات الست للـ System Calls'),
      t(
        'Look back at Mona’s `cp notes.txt copy.txt`: `open()`, `read()`, `write()`, and `close()` act on **files**; prompting the keyboard/screen uses **devices**; ending the program is **process control**. Across any OS, every system call falls into **six clean families** — just ask *what object* the call acts on!',
        'ارجع لأمر Mona `cp notes.txt copy.txt`: أوامر `open()` و `read()` و `write()` و `close()` بتشتغل على **ملفات**؛ الشاشة والكيبورد **أجهزة**؛ وإنهاء البرنامج **تحكم في الـ process**. وفي أي OS كل الـ system calls بتتوزّع على **6 عائلات بس** — اسأل بس الأمر بيشتغل على إيه!',
      ),
    ),
    {
      kind: 'hook',
      title: t('Six categories in order', 'احفظ الست عائلات بالترتيب'),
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
            'Create, terminate (`end`/`abort`), `load`/`execute`, `wait` for time or events, allocate/free memory, locks for shared data, and debug/dump on error.',
            'إنشاء وإنهاء (`end`/`abort`)، تحميل وتشغيل، انتظار وقت أو حدث، حجز وتحرير memory، وأقفال (locks) للبيانات المشتركة وdebugging.',
          ),
          chips: ['fork()', 'exit()', 'wait()'],
          tone: 'cyan',
        },
        {
          icon: 'file',
          tag: 'F · File',
          title: 'File management',
          body: t(
            'Create, delete, `open`, `close`, `read`, `write`, `reposition`, and get/set file attributes.',
            'إنشاء ومسح وفتح وقفل وقراءة وكتابة وتحريك المؤشر (`reposition`) وخصائص الملف.',
          ),
          chips: ['open()', 'read()', 'write()', 'close()'],
          tone: 'teal',
        },
        {
          icon: 'printer',
          tag: 'D · Device',
          title: 'Device management',
          body: t(
            'Request/release devices, logically attach/detach, `read`, `write`, `reposition`, and get/set device attributes.',
            'حجز وتحرير الأجهزة، توصيل وفصل منطقي، قراءة وكتابة وخصائص الجهاز.',
          ),
          chips: ['ioctl()', 'read()', 'write()'],
          tone: 'violet',
        },
        {
          icon: 'clock',
          tag: 'I · Info',
          title: 'Information maintenance',
          body: t(
            'Get/set time, date, system data, and process/file/device attributes.',
            'قراءة وتعديل الوقت والتاريخ وبيانات النظام وخصائص الـ processes والملفات.',
          ),
          chips: ['getpid()', 'alarm()', 'sleep()'],
          tone: 'amber',
        },
        {
          icon: 'send',
          tag: 'C · Comms',
          title: 'Communications (IPC)',
          body: t(
            'Create/delete connections, transfer status, and exchange data via **message passing** (==send / receive==) or **shared memory**.',
            'إنشاء ومسح اتصالات، وتبادل البيانات بـ **message passing** (==send / receive==) أو **shared memory**.',
          ),
          chips: ['pipe()', 'shmget()', 'mmap()'],
          tone: 'rose',
        },
        {
          icon: 'lock',
          tag: 'P · Protection',
          title: 'Protection',
          body: t(
            'Control resource access: get/set permissions and allow/deny user access.',
            'التحكم في صلاحيات الوصول للموارد: تعديل الـ permissions والسماح أو المنع للمستخدمين.',
          ),
          chips: ['chmod()', 'umask()', 'chown()'],
          tone: 'lime',
        },
      ],
    },

    part(
      t('UNIX process control: fork() & exit()', 'التحكم في الـ Processes في UNIX: fork() و exit()'),
      t(
        'Picture a **fork in the road**: one lane splits cleanly into two! That is why UNIX named its process-creation call **`fork()`** — one **parent** process splits to create a brand-new **child** process. When a process finishes, it calls **`exit()`** to terminate, while the parent can call **`wait()`** to pause until the child finishes.',
        'تخيّل **شوكة في الطريق (fork)**: طريق واحد بيتفرّع لاتنين! عشان كده في UNIX سمّوا أمر إنشاء process جديدة **`fork()`** — عملية **parent** واحدة تتفرّع وتعمل **child** جديدة. ولما العملية تخلص بتنادي **`exit()`** عشان تنتهي، والـ parent يقدر ينادي **`wait()`** عشان يستنى الـ child.',
      ),
    ),
    {
      kind: 'table',
      caption: t('Core UNIX vs Windows calls to know cold (full 36-call reference is tucked below).', 'أهم أوامر UNIX مقابل Windows (والجدول الكامل موجود في الدرج المرجعي تحت).'),
      headers: [
        t('Task', 'المهمة'),
        t('UNIX System Call', 'في UNIX'),
        t('Windows Equivalent', 'المقابل في Windows'),
      ],
      rows: [
        [t('**Create a new process**', '**إنشاء process جديدة**'), t('==`fork()`=='), t('`CreateProcess()`')],
        [t('**Terminate a process**', '**إنهاء process**'), t('==`exit()`=='), t('`ExitProcess()`')],
        [t('**Wait for child process**', '**انتظار الـ child**'), t('`wait()`'), t('`WaitForSingleObject()`')],
        [t('**Open / read / write / close file**', '**فتح وقراءة وكتابة وقفل ملف**'), t('`open()`, `read()`, `write()`, `close()`'), t('`CreateFile()`, `ReadFile()`, `WriteFile()`, `CloseHandle()`')],
      ],
      trap: t(
        'In UNIX: ==`fork()`== creates a process (NOT `new`, `create`, or `spawn`) and ==`exit()`== terminates it! Never confuse them with **`exec()`** — `exec()` only loads a new program into an *existing* process.',
        'في UNIX: ==`fork()`== هي اللي بتنشئ process (مش `new` ولا `create` ولا `spawn`)، و==`exit()`== هي اللي بتنهيها! وأوعى تخلط مع **`exec()`** — دي بس بتبدّل البرنامج جوه process موجودة أصلًا.',
      ),
    },
    {
      kind: 'visual',
      id: 'syscall-classifier',
      title: t('Interactive classifier: match each system call to its family', 'جرّب تصنّف الـ system calls بنفسك'),
      caption: t(
        'Pick the category for each call and instantly see its exact counterpart on the other OS.',
        'اختار عائلة كل call وشوف فورًا المقابل ليها في النظام التاني.',
      ),
    },
    {
      kind: 'details',
      badge: 'Full reference table',
      title: t('Complete Windows vs UNIX system-call reference (all 6 families)', 'الجدول المرجعي الكامل: أسماء كل الـ system calls في Windows و UNIX'),
      blocks: [
        {
          kind: 'table',
          headers: [t('Category', 'العائلة'), t('Windows', 'Windows'), t('UNIX', 'UNIX')],
          rows: [
            [t('Process control', 'Process control'), t('`CreateProcess()` · `ExitProcess()` · `WaitForSingleObject()`'), t('`fork()` · `exit()` · `wait()`')],
            [t('File manipulation', 'File manipulation'), t('`CreateFile()` · `ReadFile()` · `WriteFile()` · `CloseHandle()`'), t('`open()` · `read()` · `write()` · `close()`')],
            [t('Device manipulation', 'Device manipulation'), t('`SetConsoleMode()` · `ReadConsole()` · `WriteConsole()`'), t('`ioctl()` · `read()` · `write()`')],
            [t('Information maintenance', 'Information maintenance'), t('`GetCurrentProcessID()` · `SetTimer()` · `Sleep()`'), t('`getpid()` · `alarm()` · `sleep()`')],
            [t('Communication', 'Communication'), t('`CreatePipe()` · `CreateFileMapping()` · `MapViewOfFile()`'), t('`pipe()` · `shmget()` · `mmap()`')],
            [t('Protection', 'Protection'), t('`SetFileSecurity()` · `InitializeSecurityDescriptor()` · `SetSecurityDescriptorGroup()`'), t('`chmod()` · `umask()` · `chown()`')],
          ],
        },
      ],
    },

    part(
      t('Two models of Interprocess Communication (IPC)', 'نموذجا التواصل بين العمليات (IPC)'),
      t(
        'Suppose you want to pass notes to a classmate. You have **two choices**: **(1)** hand sealed letters to a courier (**message passing** — the OS carries every message), OR **(2)** write on a **shared whiteboard** you can both see (**shared memory** — the OS sets up the shared RAM region once, then both processes read and write directly).',
        'تخيّل عايز توصل معلومة لزميلك. قدامك **طريقتين بس**: **(1)** تدي الجواب لموظف البوسطة يوصّله (**message passing** — الـ OS هو اللي بينقل كل رسالة)، أو **(2)** تكتب على **سبورة مشتركة** إنتوا الاتنين شايفينها (**shared memory** — الـ OS يجهّز منطقة RAM مشتركة مرة واحدة، وبعدين العمليتين يقروا ويكتبوا فيها مباشرة).',
      ),
    ),
    {
      kind: 'versus',
      left: { title: 'Message passing', icon: 'send', tone: 'rose', tagline: t('The OS carries messages between processes', 'الـ OS ينقل الرسايل بين الـ processes') },
      right: { title: 'Shared memory', icon: 'memory', tone: 'violet', tagline: t('Processes share one memory region', 'الـ processes تشترك في منطقة memory واحدة') },
      rows: [
        {
          aspect: t('Core operations', 'العمليات الأساسية'),
          left: t('==`send()`== and ==`receive()`== messages (to a host name or process name)', '==`send()`== و ==`receive()`== رسايل لاسم جهاز أو process'),
          right: t('**Create** and **gain access to** shared memory regions', '**إنشاء** منطقة memory مشتركة و**الوصول** ليها'),
        },
        {
          aspect: t('Who moves data?', 'مين بينقل البيانات؟'),
          left: t('Packets are moved **by the OS kernel**', 'الـ **OS kernel** هو اللي بينقل الـ packets'),
          right: t('Processes read and write directly at RAM speed (needs sync later in Ch 5)', 'الـ processes بتقرا وتكتب مباشرة بسرعة الـ RAM (بتحتاج synchronization في شابتر 5)'),
        },
        {
          aspect: t('Best fit', 'الأفضل فين'),
          left: t('**Client–server** on one machine OR across a **network** (no shared RAM)', '**Client–server** على نفس الجهاز أو عبر **شبكة** (مفيش RAM مشتركة)'),
          right: t('High-volume cooperating processes on the **same computer**', 'عمليات متعاونة بتبعت بيانات كتير على **نفس الجهاز**'),
        },
        {
          aspect: t('UNIX examples', 'أمثلة UNIX'),
          left: t('`pipe()`', 'مثال: `pipe()`'),
          right: t('`shmget()`, `mmap()`', 'أمثلة: `shmget()` و `mmap()`'),
        },
      ],
      trap: t(
        'Two exact rules: (1) The two IPC models are ==Shared Memory== and ==Message Passing== (not semaphores/mutexes or signals/sockets). (2) Message-passing operations are strictly ==`send()` and `receive()`== — **never** `read`/`write` (those are file/device calls) and **never** `delete`!',
        'قاعدتين ثابتتين: (1) نموذجا الـ IPC هما ==Shared Memory== و==Message Passing== بس. (2) عمليات الـ message passing هما ==`send()` و `receive()`== فقط — **أبدًا مش** `read`/`write` ولا `delete`!',
      ),
    },

    part(
      t('Standard C library example: printf() → write()', 'مثال مكتبة C القياسية: printf() ← write()'),
      t(
        'A **library function** (like `printf()` or `strlen()`) is normal code running in **user mode**. `strlen()` never needs the OS because it only counts bytes in your own memory — zero system calls! `printf()` formats your string in user mode, then calls the **`write()` system call** underneath because only the kernel may write to the screen.',
        'الـ **library function** (زي `printf()` أو `strlen()`) كود عادي شغّال في **user mode**. دالة `strlen()` مش محتاجة الـ OS أصلًا لأنها بتعد حروف في الـ memory بتاعتك — 0 system calls! أما `printf()` فتنسّق النص في user mode، وبعدين تنادي **`write()` system call** من تحت لأن الـ kernel بس هو اللي يطبع على الشاشة.',
      ),
    ),
    {
      kind: 'flow',
      title: t('How printf("Greetings") reaches the screen', 'إزاي printf("Greetings") بتوصل للشاشة'),
      steps: [
        { icon: 'code', label: '1 · printf()', detail: t('User code calls a **C library function** in user mode.', 'كودك ينادي **C library function** في user mode.'), tone: 'cyan' },
        { icon: 'book', label: '2 · C library', detail: t('Formats the string, then invokes `write()`.', 'تنسّق النص وبعدين تنادي `write()`.'), tone: 'violet' },
        { icon: 'shield', label: '3 · write() syscall', detail: t('Traps into **kernel mode** (`1 → 0`) to write output.', 'تدخل **kernel mode** (`1 → 0`) عشان الـ OS يطبع.'), tone: 'amber' },
        { icon: 'refresh', label: '4 · Return', detail: t('Returns status back to `main()` (`0 → 1`).', 'ترجّع الحالة لـ `main()` (`0 → 1`).'), tone: 'teal' },
      ],
      trap: t(
        '==`printf()`== is a **standard C library function**, **NOT** a system call — it invokes the ==`write()`== system call underneath!',
        'دالة ==`printf()`== هي **C library function** ومش system call — هي بس بتنادي الـ system call ==`write()`== من تحت!',
      ),
    },
    {
      kind: 'recap',
      items: [
        t('Six families (`P-F-D-I-C-P`): **P**rocess, **F**ile, **D**evice, **I**nformation, **C**ommunications, **P**rotection.', 'الست عائلات (`P-F-D-I-C-P`): Process، File، Device، Information، Communications، Protection.'),
        t('UNIX process control: ==`fork()`== (create), ==`exit()`== (terminate), `wait()` (wait for child) — never confuse with `exec()`.', 'في UNIX: ==`fork()`== تنشئ، ==`exit()`== تنهي، و`wait()` تستنى (مختلفة عن `exec()`).'),
        t('Two IPC models: ==Shared Memory== and ==Message Passing==; message-passing operations are strictly ==`send()` & `receive()`==.', 'نموذجا الـ IPC: ==Shared Memory== و==Message Passing==؛ وعمليات الرسائل هما ==`send()` و `receive()`== فقط.'),
        t('`printf()` is a user-mode **C library function** that invokes the kernel **`write()` system call** underneath.', 'دالة `printf()` هي **C library function** في user mode وتنادي **`write()` system call** في الـ kernel.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'fork() & exit()', definition: t('UNIX system calls that create (fork) and terminate (exit) a process.', 'في UNIX: `fork()` تنشئ process و `exit()` تنهيها.') },
    { term: 'Message passing', definition: t('IPC model where processes exchange messages via send() and receive() carried by the OS.', 'نموذج IPC بتبادل رسائل عبر `send()` و `receive()` ينقلها الـ OS.') },
    { term: 'Shared memory', definition: t('IPC model where cooperating processes create and access a common RAM region directly.', 'نموذج IPC تتشارك فيه العمليات منطقة RAM واحدة مباشرة.') },
    { term: 'ioctl()', definition: t('UNIX device-manipulation system call.', 'أمر التحكم في الأجهزة (device manipulation) في UNIX.') },
    { term: 'chmod()', definition: t('UNIX protection system call for changing access permissions.', 'أمر تغيير الصلاحيات (protection) في UNIX.') },
  ],
}
