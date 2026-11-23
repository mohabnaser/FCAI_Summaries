import type { Section } from '../../types'
import { part, t } from './helpers'

/** Chapter 1 — Section 4: Device drivers, synchronous/asynchronous I/O, device-status table, DMA, von Neumann, and I/O subsystem. */
export const ioStructure: Section = {
  id: 'io-structure',
  order: 4,
  kicker: 'Lesson 04',
  title: 'I/O Structure, Drivers & DMA',
  shortTitle: 'I/O & DMA',
  examWeight: 'high',
  summary: t(
    'How programs communicate with hardware devices: one driver per controller behind a common kernel interface, synchronous vs asynchronous I/O, the device-status table, high-speed DMA, and buffering/caching/spooling.',
    'إزاي البرامج بتتواصل مع الأجهزة: driver لكل controller ورا واجهة موحّدة للـ kernel، وطريقتين للـ I/O (الـ synchronous والـ asynchronous)، والـ device-status table، والـ DMA للأجهزة السريعة، والفرق بين الـ buffering والـ caching والـ spooling.',
  ),
  tldr: t(
    'Each controller needs its own ==device driver== behind a uniform kernel interface; ==synchronous I/O== waits for completion while ==asynchronous I/O== returns immediately, and ==DMA== lets high-speed devices transfer blocks directly to RAM with **one interrupt per block**.',
    'كل controller ليه ==device driver== خاص بيه ورا واجهة موحّدة للـ kernel؛ والـ ==synchronous I/O== بيستنى الانتهاء أما الـ ==asynchronous I/O== فبيرجع فورًا، والـ ==DMA== بيخلي الأجهزة السريعة تنقل blocks مباشرة للـ RAM بـ **interrupt واحد لكل block**.',
  ),
  estimatedMinutes: 15,
  quizId: 'quiz-io-structure',
  blocks: [
    part(
      t('Device controllers & device drivers', 'الـ Device controllers والـ device drivers'),
      t(
        'There is a dedicated **device driver for each device controller** to manage I/O and provide a clean interface between the controller and the kernel.',
        'فيه **device driver مخصص لكل device controller** عشان يدير الـ I/O ويوفّر واجهة واضحة بين الـ controller والـ kernel.',
      ),
    ),
    {
      kind: 'layers',
      title: t('From kernel I/O subsystem down to hardware', 'من الـ kernel لحد الجهاز الفعلي'),
      caption: t(
        'The kernel talks to one uniform interface; each driver translates those generic calls into commands for its specific controller.',
        'الـ kernel بيتعامل مع واجهة واحدة موحّدة؛ وكل driver بيترجم الأوامر العامة دي لأوامر خاصة بالـ controller بتاعه.',
      ),
      layers: [
        { label: 'Kernel I/O subsystem', icon: 'chip', tone: 'cyan', detail: t('Issues uniform read, write, and control requests.', 'بيبعت طلبات قراءة وكتابة وتحكم بنفس الشكل لكل الأجهزة.') },
        { label: 'General device-driver interface', icon: 'link', tone: 'teal', detail: t('One **common interface** that every driver implements.', '**واجهة مشتركة (common interface)** كل driver بيلتزم بيها.') },
        { label: 'Device drivers', icon: 'code', tone: 'violet', detail: t('**One driver per device controller** — device-specific software.', '**Driver خاص لكل controller** — كود مخصص لنوع الجهاز.'), chips: ['disk driver', 'USB driver', 'graphics driver'] },
        { label: 'Device controllers', icon: 'settings', tone: 'amber', detail: t('Hardware containing registers and a local buffer.', 'Hardware فيه registers مع local buffer.'), chips: ['disk controller', 'USB controller', 'graphics adapter'] },
        { label: 'Physical devices', icon: 'disk', tone: 'rose', chips: ['disks', 'mouse', 'keyboard', 'printer', 'monitor'] },
      ],
      trap: t(
        'Operating systems do **NOT** have one common device driver for all controllers — the ==interface== is common, while each controller needs its ==own specific driver==.',
        'نظام التشغيل **معندوش** device driver واحد مشترك لكل الـ controllers — اللي مشترك هو الـ ==interface== بس، أما كل controller فليه ==driver خاص بيه==.',
      ),
    },

    part(
      t('Two I/O methods: Synchronous vs Asynchronous', 'طريقتين للـ I/O: Synchronous مقابل Asynchronous'),
      t(
        'The whole distinction comes down to **when control returns to the user program** after an I/O request starts.',
        'الفرق كله في سؤال واحد: **إمتى التحكم يرجع لبرنامج المستخدم** بعد ما عملية الـ I/O تبدأ؟',
      ),
    ),
    {
      kind: 'versus',
      left: { title: 'Synchronous I/O', icon: 'hourglass', tone: 'amber', tagline: t('Control returns ==only upon I/O completion==', 'التحكم بيرجع ==بس بعد انتهاء الـ I/O==') },
      right: { title: 'Asynchronous I/O', icon: 'zap', tone: 'cyan', tagline: t('Control returns ==without waiting== for completion', 'التحكم بيرجع ==فورًا من غير انتظار== الانتهاء') },
      rows: [
        {
          aspect: t('While I/O runs', 'أثناء تنفيذ الـ I/O'),
          left: t(
            'Either a **wait instruction** idles the CPU until the next interrupt, or a **wait loop** spins continuously (fetching loop instructions over the bus, causing **contention for memory access** with the controller)',
            'إما **wait instruction** بتوقف الـ CPU في وضع idle لحد الـ interrupt الجاي، أو **wait loop** بيلف على الفاضي (فبيفضل يسحب instructions من الـ memory ويعمل **تزاحم على الـ memory / memory contention** مع الـ controller)',
          ),
          right: t('The user program keeps executing useful instructions while the device transfers', 'برنامج المستخدم بيكمل شغله عادي والـ CPU بيعمل حسابات مفيدة أثناء نقل الجهاز'),
        },
        {
          aspect: t('Outstanding I/O', 'الطلبات المتزامنة'),
          left: t('**At most one** I/O request outstanding at a time — no simultaneous I/O processing', '**طلب I/O واحد بالكتير** في المرة — مفيش معالجة I/O متزامنة'),
          right: t('Multiple I/O requests can run simultaneously across devices', 'أكتر من طلب I/O يقدروا يشتغلوا بالتوازي على أجهزة مختلفة'),
        },
        {
          aspect: t('Waiting for results', 'انتظار النتيجة لاحقًا'),
          left: t('Already finished when control returns', 'بيكون خلّص بالفعل أول ما التحكم يرجع'),
          right: t(
            'When the program later **actually needs** the I/O data, it invokes a **system call** asking the OS to let it wait for completion',
            'لما البرنامج **يحتاج نتيجة الـ I/O فعلًا** بعد كده، بينادي **system call** يطلب من الـ OS إنه يستنى اكتمال العملية',
          ),
        },
        {
          aspect: t('OS tracking', 'المتابعة في الـ OS'),
          left: t('Minimal bookkeeping needed', 'متابعة بسيطة جدًا'),
          right: t('Requires a **device-status table** tracking every device', 'بيحتاج **device-status table** يتابع حالة كل جهاز'),
        },
      ],
      trap: t(
        'Watch T/F traps: ==synchronous== = waits until I/O completes; ==asynchronous== = returns immediately without waiting.',
        'احذر فخ الصح والغلط: الـ ==synchronous== بيستنى لحد ما الـ I/O يخلص؛ والـ ==asynchronous== بيرجع فورًا من غير انتظار.',
      ),
    },
    {
      kind: 'visual',
      id: 'io-methods',
      title: t('Synchronous vs asynchronous I/O, step by step', 'مقارنة الـ Synchronous والـ Asynchronous I/O خطوة بخطوة'),
      caption: t(
        'Watch the user process lane: it blocks in synchronous I/O but resumes immediately in asynchronous I/O.',
        'راقب مسار الـ user process: بتقف تستنى في الـ synchronous لكنها بتكمل فورًا في الـ asynchronous.',
      ),
    },

    part(
      t('The device-status table', 'جدول حالة الأجهزة (Device-Status Table)'),
      t(
        'To juggle multiple asynchronous I/O requests, the OS tracks every device in one table.',
        'عشان نظام التشغيل يدير كذا طلب asynchronous I/O في نفس الوقت، بيتابع كل جهاز في جدول واحد.',
      ),
    ),
    {
      kind: 'lead',
      text: t(
        'The **device-status table** keeps one entry per I/O device recording its **type, address, and state** (idle or busy, plus queued requests). When an interrupt arrives, the OS **indexes into this table** to inspect device status and **modifies the entry** to record the interrupt.',
        'الـ **device-status table** فيه صف لكل جهاز I/O بيسجّل **نوعه (type) وعنوانه (address) وحالته (state)** سواء فاضي أو مشغول ومعاه الطلبات المنتظرة. ولما يوصل interrupt، الـ OS **بيدخل على الجدول** يعرف حالة الجهاز **ويعدّل الصف** لتسجيل الـ interrupt.',
      ),
    },
    {
      kind: 'visual',
      id: 'device-status',
      title: t('Interactive device-status table', 'جدول الـ device-status التفاعلي'),
      caption: t(
        'Disk unit 3 starts busy with two queued requests (read file xxx, write file yyy). Complete them to watch its state return to idle.',
        'الـ disk unit 3 بيبدأ مشغول وعنده طلبين في الطابور (قراءة file xxx وكتابة file yyy). نفّذهم وشوف حالته بترجع idle.',
      ),
    },

    part(
      t('Direct Memory Access (DMA) & von Neumann flow', 'الـ Direct Memory Access (DMA) وبنية von Neumann'),
      t(
        'Interrupting the CPU for every single byte would crush performance on fast disks and network cards — DMA fixes that.',
        'مقاطعة الـ CPU عند كل byte هتدمّر الأداء مع الأقراص وكروت الشبكة السريعة — والـ DMA هو الحل.',
      ),
    ),
    {
      kind: 'definition',
      term: 'Direct Memory Access (DMA)',
      definition: t(
        'Used for ==high-speed I/O devices== able to transmit information at close to memory speeds: the device controller transfers entire **blocks of data directly between its buffer and main memory without CPU intervention**.',
        'بيُستخدم مع ==أجهزة الـ I/O عالية السرعة== اللي بتنقل بيانات بسرعة قريبة من سرعة الـ memory: الـ device controller بينقل **blocks كاملة مباشرة بين الـ buffer والـ main memory من غير تدخل الـ CPU**.',
      ),
      detail: t(
        'Only ==one interrupt is generated per block==, rather than one interrupt per byte — freeing the CPU to keep executing.',
        'بيتعمل ==interrupt واحد بس لكل block== بدل interrupt لكل byte — وده بيحرّر الـ CPU يكمل تنفيذ البرامج.',
      ),
      trap: t(
        'DMA is built for ==high-speed devices== (disks, network interfaces), **NOT** low-speed devices like keyboards, and it **reduces** CPU copying overhead rather than consuming CPU cycles.',
        'الـ DMA مخصص ==للأجهزة عالية السرعة== (الأقراص وكروت الشبكة)، **مش** للأجهزة البطيئة زي الكيبورد، وهدفه **تقليل** حمل الـ CPU في النسخ مش استهلاك دوراته.',
      ),
    },
    {
      kind: 'visual',
      id: 'dma-compare',
      title: t('Interrupt count: byte-by-byte I/O vs DMA', 'عدد الـ interrupts: نقل byte-by-byte مقابل DMA'),
      caption: t(
        'The same 16 bytes reach RAM in both modes — DMA cuts 16 CPU interrupts down to 1.',
        'نفس الـ 16 byte بيوصلوا للـ RAM في الحالتين — لكن الـ DMA بيختصر 16 interrupt للـ CPU في interrupt واحد بس.',
      ),
    },
    {
      kind: 'flow',
      title: t('Modern von Neumann architecture with DMA', 'بنية von Neumann الحديثة مع الـ DMA'),
      steps: [
        { icon: 'memory', label: 'Shared main memory', detail: t('Holds both **instructions and data** in one memory space.', 'بتخزّن **الـ instructions والـ data معًا** في نفس الذاكرة.'), tone: 'violet' },
        { icon: 'cpu', label: 'CPU execution stream', detail: t('Fetches instructions and operates on data in memory continuously.', 'الـ CPU بيجيب الـ instructions ويعالج البيانات من الـ memory باستمرار.'), tone: 'cyan' },
        { icon: 'send', label: 'CPU starts DMA', detail: t('CPU programs the controller (source, destination, block count) and resumes work.', 'الـ CPU بيبرمج الـ controller (المصدر والوجهة وحجم الـ block) ويرجع يكمل شغله.'), tone: 'amber' },
        { icon: 'refresh', label: 'Concurrent DMA transfer', detail: t('Controller moves the whole block directly between device buffer and shared RAM.', 'الـ controller بينقل الـ block كله مباشرة بين الـ buffer والـ RAM بالتوازي مع الـ CPU.'), tone: 'teal' },
        { icon: 'bell', label: 'Single block interrupt', detail: t('Controller raises **one interrupt** when the full block finishes.', 'الـ controller بيبعت **interrupt واحد** أول ما الـ block كله يخلص.'), tone: 'rose' },
      ],
    },

    part(
      t('The I/O subsystem', 'الـ I/O subsystem'),
      t(
        'One purpose of the OS is to **hide the individuality of hardware devices** from the user — combining a general driver interface, device-specific drivers, and three I/O memory-management techniques.',
        'من أهداف نظام التشغيل إنه **يخفي اختلافات وتفاصيل أجهزة الـ hardware** عن المستخدم — من خلال واجهة الـ drivers الموحّدة، والـ drivers الخاصة بكل جهاز، وتلات تقنيات لإدارة memory الـ I/O.',
      ),
    ),
    {
      kind: 'table',
      caption: t(
        'I/O memory management: Buffering vs Caching vs Spooling.',
        'تقنيات إدارة ذاكرة الـ I/O: الفرق بين الـ Buffering والـ Caching والـ Spooling.',
      ),
      headers: [
        t('Technique', 'التقنية'),
        t('Core Job', 'الوظيفة الأساسية'),
        t('Keeps Separate Copy?', 'هل يحتفظ بنسخة إضافية؟'),
        t('Classic Example', 'مثال عملي'),
      ],
      rows: [
        [
          t('**Buffering**', '**الـ Buffering**'),
          t('Storing data **temporarily while it is being transferred** between devices or speeds', 'تخزين البيانات **مؤقتًا أثناء نقلها** للتعامل مع فرق السرعات أو الأحجام'),
          t('No — holds the single in-transit copy until transfer completes', 'لأ — بيمسك النسخة الوحيدة أثناء النقل لحد ما توصل'),
          t('Disk or network packet transfer buffer', 'Buffer مؤقت لحزم الشبكة أو قراءة القرص'),
        ],
        [
          t('**Caching**', '**الـ Caching**'),
          t('Storing **parts of data in faster storage** to speed up future access', 'تخزين **أجزاء من البيانات في تخزين أسرع** لتسريع الاستخدام المتكرر'),
          t('Yes — keeps a fast copy while original stays in slower store', 'أيوه — نسخة سريعة مع بقاء الأصل في التخزين الأبطأ'),
          t('RAM caching hot disk blocks', 'تخزين الـ disk blocks المتكررة في الـ RAM'),
        ],
        [
          t('**Spooling**', '**الـ Spooling**'),
          t('**Overlapping the output of one job with the input of other jobs**', '**تداخل مخرجات (output) مهمة مع مدخلات (input) مهام أخرى**'),
          t('Queues full job outputs on disk for an exclusive device', 'بيجمع مخرجات كل مهمة كاملة على الـ disk لجهاز واحد'),
          t('Printer queue: multiple print jobs spooled on disk while printer prints one', 'طابور الطابعة: عدة ملفات تتخزن على الـ disk بينما الطابعة تطبع واحد بواحد'),
        ],
      ],
      trap: t(
        '==Spooling ≠ Buffering==: buffering smooths one active data transfer, whereas spooling queues complete jobs (like printer output) so one job’s output overlaps other jobs’ input.',
        'الـ ==spooling غير الـ buffering==: الـ buffering بيمسك البيانات أثناء عملية نقل واحدة، أما الـ spooling فبيرتّب مهام كاملة (زي طابور الطابعة) عشان مخرجات مهمة تتداخل مع مدخلات مهام تانية.',
      ),
    },
    {
      kind: 'exam',
      title: t('Final-exam radar: drivers, sync I/O & DMA', 'رادار الفاينل: الـ drivers والـ sync I/O والـ DMA'),
      body: t(
        'Four final questions target this lesson: two T/F statements (whether one common driver serves all controllers, and when control returns in **synchronous I/O**) plus two DMA items (an MCQ on which device speed class uses DMA, and a fill-in on **one interrupt per block**).',
        'أربع أسئلة فاينل على الدرس ده: جملتين صح وغلط (هل فيه driver واحد لكل الـ controllers، وإمتى التحكم يرجع في الـ **synchronous I/O**) ومعاهم سؤالين على الـ DMA (اختياري على نوع الأجهزة اللي بتستخدمه، وأكمل على **interrupt واحد لكل block**).',
      ),
      refs: ['s9-device-driver-tf', 's9-sync-io-tf', 's9-dma-mcq', 's9-dma-fill'],
    },
    {
      kind: 'recap',
      items: [
        t('One ==device driver== per controller behind one **common interface** to the kernel.', 'فيه ==device driver== مخصص لكل controller ورا **واجهة مشتركة** واحدة للـ kernel.'),
        t('==Synchronous I/O==: control returns **after** completion (wait instruction or memory-contending wait loop; max 1 outstanding request).', 'الـ ==synchronous I/O==: التحكم بيرجع **بعد** الانتهاء (بـ wait instruction أو wait loop بيعمل memory contention؛ وطلب واحد بس في المرة).'),
        t('==Asynchronous I/O==: control returns **immediately**; uses a **device-status table** (type, address, state) and a wait system call when needed.', 'الـ ==asynchronous I/O==: التحكم بيرجع **فورًا**؛ وبيعتمد على **device-status table** (النوع والعنوان والحالة) مع system call لو البرنامج احتاج يستنى.'),
        t('==DMA==: for **high-speed** devices; transfers blocks straight between buffer and memory with **one interrupt per block**.', 'الـ ==DMA==: للأجهزة **عالية السرعة**؛ بينقل blocks مباشرة للـ memory بـ **interrupt واحد لكل block**.'),
        t('I/O subsystem hides hardware differences using **buffering** (during transfer), **caching** (faster copy), and **spooling** (overlapping job I/O).', 'الـ I/O subsystem بيخفي تفاصيل الأجهزة عبر الـ **buffering** (أثناء النقل) والـ **caching** (نسخة أسرع) والـ **spooling** (تداخل مخرجات ومدخلات المهام).'),
      ],
    },
  ],
  examFocus: [
    t('Common **interface** ≠ common **driver**: each device controller requires its own driver.', 'الواجهة (**interface**) هي اللي مشتركة مش الـ **driver**: كل controller ليه driver خاص بيه.'),
    t('Synchronous = wait until I/O finishes; Asynchronous = return immediately without waiting.', 'Synchronous يعني انتظار حتى الانتهاء؛ Asynchronous يعني رجوع فوري بدون انتظار.'),
    t('DMA triggers: **high-speed devices**, direct **block** transfer without CPU copying, **one interrupt per block**.', 'مفاتيح الـ DMA في الفاينل: **أجهزة عالية السرعة**، نقل **blocks** مباشرة بدون نسخ من الـ CPU، مع **interrupt واحد لكل block**.'),
  ],
  keyTerms: [
    { term: 'Device driver', definition: t('Device-specific software managing one controller behind a common kernel interface.', 'برنامج خاص بـ device controller واحد بيقدّم واجهة موحّدة للـ kernel.') },
    { term: 'Synchronous I/O', definition: t('I/O method where control returns to the user program only upon completion.', 'طريقة I/O بيرجع فيها التحكم لبرنامج المستخدم بعد الانتهاء بس.') },
    { term: 'Asynchronous I/O', definition: t('I/O method where control returns immediately without waiting for completion.', 'طريقة I/O بيرجع فيها التحكم فورًا بدون انتظار اكتمال النقل.') },
    { term: 'Device-status table', definition: t('OS table holding each device’s type, address, state, and queued requests.', 'جدول في الـ OS بيسجّل نوع وعنوان وحالة وطلبات كل جهاز I/O.') },
    { term: 'DMA', definition: t('Block transfer directly between buffer and RAM for high-speed devices; one interrupt per block.', 'نقل blocks مباشرة بين الـ buffer والـ RAM للأجهزة السريعة؛ بـ interrupt واحد لكل block.') },
    { term: 'Spooling', definition: t('Overlapping the output of one job with the input of other jobs.', 'تداخل مخرجات مهمة مع مدخلات مهام تانية (زي طابور الطابعة).') },
  ],
}
