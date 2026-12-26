import type { Section } from '../../types'
import { part, t } from './helpers'

/** Chapter 1 — Section 4: Device drivers, synchronous/asynchronous I/O, device-status table, DMA, von Neumann, and I/O subsystem. */
export const ioStructure: Section = {
  id: 'io-structure',
  order: 4,
  kicker: 'Lesson 04',
  title: 'I/O Structure, Drivers & DMA',
  shortTitle: 'I/O & DMA',
  summary: t(
    'How software communicates with devices: one device driver per controller behind a uniform kernel interface, synchronous vs asynchronous I/O, the device-status table, high-speed DMA, and buffering/caching/spooling.',
    'إزاي البرامج بتتواصل مع الأجهزة: driver لكل controller ورا واجهة موحّدة للـ kernel، وطريقتين للـ I/O (الـ synchronous والـ asynchronous)، وجدول حالة الأجهزة، والـ DMA للأجهزة السريعة، والفرق بين الـ buffering والـ caching والـ spooling.',
  ),
  tldr: t(
    'Each controller has its own ==device driver== behind a uniform kernel interface; ==synchronous I/O== returns only after completion while ==asynchronous I/O== returns immediately, and ==DMA== moves blocks for high-speed devices with **one interrupt per block**.',
    'كل controller ليه ==device driver== خاص بيه ورا واجهة موحّدة للـ kernel؛ والـ ==synchronous I/O== بيرجع بعد الانتهاء بس أما الـ ==asynchronous I/O== فبيرجع فورًا، والـ ==DMA== بينقل blocks للأجهزة السريعة بـ **interrupt واحد لكل block**.',
  ),
  estimatedMinutes: 13,
  quizId: 'quiz-io-structure',
  blocks: [
    part(
      t('Device controllers & device drivers', 'الـ Device controllers والـ device drivers'),
      t(
        'Operating systems isolate hardware differences by pairing every controller with its own dedicated driver behind one uniform kernel interface.',
        'نظام التشغيل بيعزل اختلافات الأجهزة بتخصيص driver مستقل لكل controller ورا واجهة واحدة موحّدة للـ kernel.',
      ),
    ),
    {
      kind: 'layers',
      title: t('From kernel I/O subsystem down to physical devices', 'من الـ kernel لحد الجهاز الفعلي'),
      layers: [
        { label: 'Kernel I/O subsystem', icon: 'chip', tone: 'cyan', detail: t('Sends uniform read, write, and control calls.', 'بيبعت طلبات قراءة وكتابة وتحكم بنفس الشكل لكل الأجهزة.') },
        { label: 'General device-driver interface', icon: 'link', tone: 'teal', detail: t('One **common interface** implemented by every driver.', '**واجهة مشتركة (common interface)** بيلتزم بيها كل driver.') },
        { label: 'Device drivers', icon: 'code', tone: 'violet', detail: t('==One specific driver per device controller==.', '==Driver مخصص لكل device controller==.'), chips: ['disk driver', 'USB driver', 'graphics driver'] },
        { label: 'Device controllers', icon: 'settings', tone: 'amber', detail: t('Hardware unit with registers and a local buffer.', 'وحدة hardware فيها registers وlocal buffer.'), chips: ['disk controller', 'USB controller', 'graphics adapter'] },
        { label: 'Physical devices', icon: 'disk', tone: 'rose', chips: ['disks', 'mouse', 'keyboard', 'printer', 'monitor'] },
      ],
      trap: t(
        'Operating systems do **NOT** share one common device driver for all controllers — the ==interface== is common, while each controller needs its ==own specific driver==.',
        'نظام التشغيل **معندوش** device driver واحد مشترك لكل الـ controllers — اللي مشترك هو الـ ==interface== بس، أما كل controller فليه ==driver خاص بيه==.',
      ),
    },

    part(
      t('Synchronous vs Asynchronous I/O', 'الـ Synchronous مقابل الـ Asynchronous I/O'),
      t(
        'The entire difference comes down to **when control returns to the user program** after an I/O request starts.',
        'الفرق كله في سؤال واحد: **إمتى التحكم بيرجع لبرنامج المستخدم** بعد ما طلب الـ I/O يبدأ؟',
      ),
    ),
    {
      kind: 'versus',
      left: { title: 'Synchronous I/O', icon: 'hourglass', tone: 'amber', tagline: t('Control returns ==only upon I/O completion==', 'التحكم بيرجع ==بعد انتهاء الـ I/O فقط==') },
      right: { title: 'Asynchronous I/O', icon: 'zap', tone: 'cyan', tagline: t('Control returns ==without waiting== for completion', 'التحكم بيرجع ==فورًا بدون انتظار== الانتهاء') },
      rows: [
        {
          aspect: t('While I/O runs', 'أثناء نقل الـ I/O'),
          left: t(
            'A **wait instruction** idles the CPU until the next interrupt, OR a **wait loop** spins (causing **memory-access contention** over the bus)',
            'إما **wait instruction** توقف الـ CPU في وضع idle لحد الـ interrupt الجاي، أو **wait loop** يلف باستمرار (فيعمل **تزاحم على الـ memory** مع الـ controller)',
          ),
          right: t('User program keeps computing useful work while the device transfers', 'برنامج المستخدم بيكمل شغله عادي والـ CPU بينفّذ حسابات مفيدة أثناء النقل'),
        },
        {
          aspect: t('Outstanding I/O', 'الطلبات المتزامنة'),
          left: t('**At most one** I/O request outstanding at a time', '**طلب I/O واحد بالكتير** في نفس الوقت'),
          right: t('Multiple I/O requests can overlap concurrently', 'أكتر من طلب I/O يقدروا يشتغلوا بالتوازي'),
        },
        {
          aspect: t('Waiting later', 'انتظار النتيجة لاحقًا'),
          left: t('Data is already ready when control returns', 'البيانات بتكون جاهزة بالفعل لما التحكم يرجع'),
          right: t('Program invokes a **system call** to wait when it actually needs the result', 'لما البرنامج يحتاج النتيجة فعلًا، بينادي **system call** يطلب الانتظار'),
        },
        {
          aspect: t('OS tracking', 'المتابعة في الـ OS'),
          left: t('Minimal tracking needed', 'متابعة بسيطة'),
          right: t('Maintains a **device-status table** for all devices', 'بيحفظ **device-status table** لمتابعة كل جهاز'),
        },
      ],
    },
    {
      kind: 'visual',
      id: 'io-methods',
      title: t('Two I/O methods: User vs Kernel swimlanes', 'طريقتا الـ I/O: مسار المستخدم مقابل الـ Kernel'),
      caption: t(
        'Compare the User Process lane side by side: in synchronous I/O the caller stalls until the hardware interrupt returns; in asynchronous I/O it resumes immediately.',
        'قارن مسار الـ User Process: في الـ synchronous العملية بتقف تستنى لحد ما الـ interrupt يرجع؛ أما في الـ asynchronous فبتكمل شغل فورًا.',
      ),
    },

    part(
      t('The device-status table', 'جدول حالة الأجهزة (Device-Status Table)'),
      t(
        'The **device-status table** contains one entry per I/O device recording its **type, address, and state** (idle or busy, plus queued requests). When an interrupt arrives, the OS indexes into this table to check status and update the entry.',
        'الـ **device-status table** فيه صف لكل جهاز بيسجّل **نوعه (type) وعنوانه (address) وحالته (state)** سواء فاضي أو مشغول مع الطابور بتاعه. ولما يوصل interrupt، الـ OS بيدخل على الجدول يفحص الحالة ويحدّث الصف.',
      ),
    ),
    {
      kind: 'visual',
      id: 'device-status',
      title: t('Interactive device-status table', 'جدول الـ device-status التفاعلي'),
      caption: t(
        'Enqueue new requests or trigger completion interrupts to watch busy devices drain their queues and return to idle.',
        'أضف طلبات جديدة أو فعّل interrupt الانتهاء عشان تشوف الأجهزة المشغولة بتخلّص طابورها وترجع لحالة idle.',
      ),
    },

    part(
      t('Direct Memory Access (DMA) & modern computer flow', 'الـ Direct Memory Access (DMA) وبنية الكمبيوتر الحديث'),
      t(
        'Interrupting the CPU for every single byte bottlenecks fast disks and network cards — DMA lets the controller move entire blocks directly to RAM.',
        'مقاطعة الـ CPU عند كل byte بتخنق الأداء مع الأقراص وكروت الشبكة السريعة — والـ DMA بيخلّي الـ controller ينقل blocks كاملة مباشرة للـ RAM.',
      ),
    ),
    {
      kind: 'definition',
      term: 'Direct Memory Access (DMA)',
      definition: t(
        'Used for ==high-speed I/O devices== able to transmit at close to memory speeds: the device controller transfers entire **blocks of data directly between buffer storage and main memory without CPU intervention**.',
        'بيُستخدم مع ==أجهزة الـ I/O عالية السرعة== القريبة من سرعة الـ memory: الـ device controller بينقل **blocks كاملة مباشرة بين الـ buffer والـ main memory من غير تدخل الـ CPU**.',
      ),
      detail: t(
        'Only ==one interrupt is generated per block==, rather than one interrupt per byte.',
        'بيتولّد ==interrupt واحد بس لكل block== بدل interrupt لكل byte.',
      ),
      trap: t(
        'DMA is built for ==high-speed devices== (not slow keyboards) and **saves** CPU cycles rather than consuming them.',
        'الـ DMA للأجهزة ==عالية السرعة== (مش الكيبورد البطيء)، وهدفه **توفير** وقت الـ CPU مش استهلاك دوراته.',
      ),
    },
    {
      kind: 'visual',
      id: 'dma-compare',
      title: t('Interrupt overhead: byte-by-byte I/O vs DMA', 'عدد الـ interrupts: نقل byte-by-byte مقابل DMA'),
      caption: t(
        'The same 16 bytes reach RAM in both modes — DMA collapses 16 CPU interrupts into 1.',
        'نفس الـ 16 byte بيوصلوا للـ RAM في الحالتين — والـ DMA بيختصر 16 interrupt إلى interrupt واحد بس.',
      ),
    },
    {
      kind: 'cards',
      title: t('Modern computer architecture (von Neumann + DMA)', 'معمارية الكمبيوتر الحديث (von Neumann + DMA)'),
      columns: 3,
      items: [
        {
          icon: 'cpu',
          tag: 'CPU (*N)',
          title: 'Thread of execution + cache',
          body: t('Each CPU runs a **thread of execution** backed by its local cache in a continuous **instruction execution cycle** (fetch → decode → execute) with main memory.', 'كل CPU بيشغّل **thread of execution** مدعوم بـ cache خاص في **instruction execution cycle** مستمرة (جلب وفك وتنفيذ) مع الـ memory.'),
          tone: 'cyan',
        },
        {
          icon: 'memory',
          tag: 'Shared RAM',
          title: 'Instructions & data together',
          body: t('Main memory holds both instructions and data; CPU handles **data movement** while DMA controllers stream I/O blocks directly into the same memory.', 'الـ main memory بتحفظ الأوامر والبيانات معًا؛ والـ CPU يتبادل معاها البيانات بينما الـ DMA يضخ blocks الـ I/O مباشرة لنفس الذاكرة.'),
          tone: 'violet',
        },
        {
          icon: 'refresh',
          tag: 'DMA Path',
          title: 'Concurrent block transfer',
          body: t('While CPUs execute instructions, device controllers use **DMA** to transfer blocks over the bus and raise **one interrupt per block**.', 'أثناء تنفيذ الـ CPUs للأوامر، الـ controllers بتنقل الـ blocks عبر الـ **DMA** وتبعت **interrupt واحد لكل block**.'),
          tone: 'teal',
        },
      ],
    },

    part(
      t('The I/O subsystem', 'الـ I/O subsystem'),
      t(
        'One major purpose of an OS is to **hide the peculiarities of hardware devices** from the user — combining the general driver interface, device-specific drivers, and three I/O memory-management techniques.',
        'من أهم أهداف الـ OS إنه **يخفي تفاصيل واختلافات أجهزة الـ hardware** عن المستخدم — عبر واجهة الـ drivers الموحّدة والـ drivers الخاصة وتلات تقنيات لإدارة ذاكرة الـ I/O.',
      ),
    ),
    {
      kind: 'table',
      caption: t(
        'I/O memory management: Buffering vs Caching vs Spooling.',
        'تقنيات إدارة ذاكرة الـ I/O: Buffering مقابل Caching مقابل Spooling.',
      ),
      headers: [
        t('Technique', 'التقنية'),
        t('Core Purpose', 'الوظيفة الأساسية'),
        t('Key Example', 'مثال عملي'),
      ],
      rows: [
        [
          t('**Buffering**', '**الـ Buffering**'),
          t('Storing data **temporarily while it is being transferred** to absorb speed/size mismatches', 'تخزين البيانات **مؤقتًا أثناء نقلها** لتعويض فرق السرعات أو الأحجام'),
          t('Disk or network transfer buffer', 'Buffer لحزم الشبكة أو قراءة القرص'),
        ],
        [
          t('**Caching**', '**الـ Caching**'),
          t('Storing **parts of data in faster storage** for faster repeated access', 'تخزين **أجزاء من البيانات في تخزين أسرع** لتسريع الاستخدام المتكرر'),
          t('RAM caching hot disk blocks', 'تخزين الـ disk blocks المتكررة في الـ RAM'),
        ],
        [
          t('**Spooling**', '**الـ Spooling**'),
          t('**Overlapping the output of one job with the input of other jobs**', '**تداخل مخرجات مهمة مع مدخلات مهام أخرى**'),
          t('Printer queue spooling jobs on disk', 'طابور الطابعة: حفظ مهام الطباعة على القرص'),
        ],
      ],
    },
    {
      kind: 'recap',
      items: [
        t('One ==device driver== per controller behind one **common interface** to the kernel.', 'فيه ==device driver== خاص لكل controller ورا **واجهة مشتركة** واحدة للـ kernel.'),
        t('==Synchronous I/O== waits until completion (max 1 outstanding request); ==Asynchronous I/O== returns immediately and uses a **device-status table**.', 'الـ ==synchronous I/O== بيستنى الانتهاء (طلب واحد بالكتير)؛ والـ ==asynchronous I/O== بيرجع فورًا وبيستخدم **device-status table**.'),
        t('==DMA== serves **high-speed** devices, moving blocks directly to RAM with **one interrupt per block** alongside the CPU instruction execution cycle.', 'الـ ==DMA== للأجهزة **عالية السرعة**، بينقل blocks مباشرة للـ RAM بـ **interrupt واحد لكل block** بالتوازي مع دورة تنفيذ الـ CPU.'),
        t('I/O subsystem hides hardware differences via **buffering** (in transit), **caching** (faster copy), and **spooling** (overlapping job I/O).', 'الـ I/O subsystem بيخفي تفاصيل الأجهزة عبر الـ **buffering** والـ **caching** والـ **spooling**.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Device driver', definition: t('Device-specific software managing one controller behind a uniform kernel interface.', 'برنامج مخصص لـ device controller واحد ورا واجهة موحّدة للـ kernel.') },
    { term: 'Synchronous I/O', definition: t('I/O where control returns to the user program only upon completion.', 'طريقة I/O بيرجع فيها التحكم لبرنامج المستخدم بعد الانتهاء بس.') },
    { term: 'Asynchronous I/O', definition: t('I/O where control returns immediately without waiting for completion.', 'طريقة I/O بيرجع فيها التحكم فورًا بدون انتظار الانتهاء.') },
    { term: 'Device-status table', definition: t('Table recording each I/O device’s type, address, state, and queued requests.', 'جدول بيسجّل نوع وعنوان وحالة وطابور كل جهاز I/O.') },
    { term: 'DMA', definition: t('Direct block transfer between device buffer and RAM for high-speed devices (one interrupt per block).', 'نقل blocks مباشرة بين الـ buffer والـ RAM للأجهزة السريعة بـ interrupt واحد لكل block.') },
    { term: 'Spooling', definition: t('Overlapping the output of one job with the input of other jobs.', 'تداخل مخرجات مهمة مع مدخلات مهام أخرى.') },
  ],
}
