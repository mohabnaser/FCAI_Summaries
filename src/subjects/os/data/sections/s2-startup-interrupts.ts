import type { Section } from '../../types'
import { part, t } from './helpers'

/** Chapter 1 — Section 2: Computer startup (bootstrap), system organization, interrupts, traps, and interrupt vector. */
export const startupInterrupts: Section = {
  id: 'startup-interrupts',
  order: 2,
  kicker: 'Lesson 02',
  title: 'Startup, Organization & Interrupts',
  shortTitle: 'Startup & Interrupts',
  summary: t(
    'How a computer starts from power-on to a running kernel, how CPUs and device controllers share a common bus, and how hardware interrupts and software traps drive every OS.',
    'إزاي الكمبيوتر بيبدأ من لحظة التشغيل لحد ما الـ kernel يشتغل، وإزاي الـ CPU والـ device controllers بيشاركوا bus واحدة، وإزاي الـ hardware interrupts والـ software traps بيحرّكوا نظام التشغيل.',
  ),
  tldr: t(
    'At power-on, the ==bootstrap program== (stored in **ROM/EPROM firmware**, never RAM) initializes hardware and loads the kernel (**system boot**); once running, the OS is ==interrupt driven== via hardware interrupts and software-generated **traps**.',
    'عند التشغيل، الـ ==bootstrap program== (المتخزن كـ **firmware** في ROM أو EPROM، مش في RAM) بيهيّئ الـ hardware ويحمّل الـ kernel (**system boot**)؛ وبعدها الـ OS بيشتغل بنظام ==interrupt driven== عبر الـ hardware interrupts والـ **traps** البرمجية.',
  ),
  estimatedMinutes: 12,
  quizId: 'quiz-startup-interrupts',
  blocks: [
    part(
      t('Computer startup (System Boot)', 'بدء تشغيل الكمبيوتر (System Boot)'),
      t('A program must be in RAM to run, but RAM is **volatile**: it loses everything when power is off. So at power-on RAM is empty and the OS is still on the disk. A small program stored in **firmware** (memory that keeps its content without power) must start first, prepare the hardware, and load the kernel into RAM.', 'أي برنامج لازم يبقى في الـ RAM عشان يشتغل، بس الـ RAM **volatile**، يعني بتتمسح لما الكهربا تقطع. فأول ما تفتح الجهاز الـ RAM فاضية والـ OS لسه على الـ disk. فلازم برنامج صغير متخزن في **firmware** (memory بتحتفظ باللي فيها من غير كهربا) يبدأ الأول، ويجهّز الـ hardware، ويحمّل الـ kernel في الـ RAM.'),
    ),
    {
      kind: 'flow',
      title: t('From power-on to a running kernel', 'من التشغيل لحد ما الـ kernel يشتغل'),
      steps: [
        { icon: 'power', label: 'Power on or reboot', detail: t('CPU begins executing at a fixed firmware address.', 'الـ CPU يبدأ التنفيذ من عنوان ثابت في الـ firmware.'), tone: 'amber' },
        { icon: 'chip', label: 'Bootstrap program', detail: t('Stored in **ROM or EPROM** (nonvolatile **firmware**).', 'متخزن في **ROM أو EPROM** (يعني **firmware** ثابت).'), tone: 'violet' },
        { icon: 'settings', label: 'Initialize system', detail: t('Initializes **CPU registers, device controllers, and memory contents**.', 'بيهيّئ **CPU registers والـ device controllers ومحتوى الـ memory**.'), tone: 'cyan' },
        { icon: 'search', label: 'Locate & load kernel', detail: t('Locates the OS kernel on disk and loads it into main memory.', 'بيلاقي الـ kernel على الـ disk ويحمّله في الـ main memory.'), tone: 'teal' },
        { icon: 'play', label: 'Start kernel', detail: t('Transfers control to the kernel — **system boot** is complete.', 'بينقل التحكم للـ kernel — وبكده تكتمل عملية الـ **system boot**.'), tone: 'lime' },
      ],
    },
    {
      kind: 'definition',
      term: 'Bootstrap program',
      definition: t(
        'The ==initial program== run when a computer is powered up or rebooted. Stored in **ROM or EPROM (firmware)**, it initializes all aspects of the system, **locates the OS kernel, loads it into main memory**, and starts its execution.',
        '==أول برنامج== بيشتغل عند تشغيل الكمبيوتر أو إعادة تشغيله. متخزن في **ROM أو EPROM (firmware)**، بيهيّئ كل أجزاء النظام، **يلاقي الـ kernel ويحمّله في الـ main memory**، ويبدأ تشغيله.',
      ),
      trap: t(
        'The ==bootstrap program== lives in **ROM/EPROM (firmware)** — **never** in volatile RAM. The overall process of loading and starting the OS is called ==system boot==.',
        'الـ ==bootstrap program== متخزن في **ROM أو EPROM (firmware)** — **مستحيل** يكون في الـ RAM المتطايرة. والعملية الكاملة لتحميل وتشغيل النظام اسمها ==system boot==.',
      ),
    },

    part(
      t('Computer-system organization & operation', 'تنظيم وتشغيل نظام الكمبيوتر'),
      t('A **device controller** is the small hardware unit that runs one type of device, such as the disk or USB. It has a **local buffer**, a small memory for data on its way in or out. The CPUs and controllers are connected by a **common bus** (shared wires) to **shared memory**. They all work at the same time, so they **compete for memory cycles**.', 'الـ **device controller** وحدة hardware صغيرة بتشغّل نوع واحد من الأجهزة، زي الـ disk أو الـ USB. وعنده **local buffer**، وهو memory صغيرة للبيانات وهي داخلة أو خارجة. الـ CPUs والـ controllers متوصلين بـ **common bus** (أسلاك مشتركة) على **memory مشتركة**. وكلهم شغّالين في نفس الوقت، فـ**بيتنافسوا على دورات الـ memory**.'),
    ),
    {
      kind: 'visual',
      id: 'system-organization',
      title: t('One disk read over the common bus', 'عملية قراءة من القرص عبر الـ common bus'),
      caption: t(
        'Follow how data lands in the controller’s local buffer first and how an interrupt notifies the CPU upon completion.',
        'تابع إزاي البيانات بتوصل للـ local buffer بتاع الـ controller الأول وإزاي الـ interrupt بينبّه الـ CPU عند الانتهاء.',
      ),
    },
    {
      kind: 'cards',
      title: t('Six rules of computer-system operation', 'ست قواعد أساسية لتشغيل النظام'),
      columns: 3,
      items: [
        { icon: 'split', title: 'Concurrent execution', body: t('I/O devices and the CPU execute **concurrently**.', 'أجهزة الـ I/O والـ CPU بيشتغلوا **في نفس الوقت (concurrently)**.'), tone: 'cyan' },
        { icon: 'settings', title: 'Dedicated controllers', body: t('Each device controller manages a **particular device type**.', 'كل device controller مسؤول عن **نوع جهاز معيّن**.'), tone: 'violet' },
        { icon: 'inbox', title: 'Local buffer', body: t('Each device controller contains its own **local buffer**.', 'كل device controller عنده **local buffer** خاص بيه.'), tone: 'teal' },
        { icon: 'refresh', title: 'Two-way CPU transfer', body: t('CPU moves data **to and from** main memory and local buffers (**both directions**).', 'الـ CPU بينقل البيانات **في الاتجاهين** بين الـ main memory والـ local buffers (قراءة وكتابة).'), tone: 'amber' },
        { icon: 'disk', title: 'Device ↔ local buffer', body: t('Actual I/O transfers data between the **device and the controller’s local buffer**.', 'الـ I/O الفعلي بينقل البيانات بين **الجهاز والـ local buffer بتاع الـ controller**.'), tone: 'rose' },
        { icon: 'zap', title: 'Interrupt on finish', body: t('Controller informs the CPU that an operation finished by **raising an interrupt**.', 'الـ controller بيبلّغ الـ CPU بانتهاء العملية عبر **رفع interrupt**.'), tone: 'lime' },
      ],
      trap: t(
        'The CPU moves data in **both directions** (main memory ↔ local buffers) — never “only from main memory to local buffers”.',
        'الـ CPU بينقل البيانات في **الاتجاهين** (من وإلى الـ main memory والـ local buffers) — مش في اتجاه واحد بس.',
      ),
    },

    part(
      t('Interrupts, traps & the interrupt vector', 'الـ Interrupts والـ traps والـ interrupt vector'),
      t('While a device works, the CPU should not keep asking “are you finished?”. That repeated asking is **polling**, and it wastes time. Instead the device sends a signal when it is done: an **interrupt**. The CPU pauses its program, runs a small function for that event (the **ISR**), then goes back. To return to the right place it saves the **program counter (PC)**, the register holding the address of the next instruction. This is why an **operating system is interrupt driven**.', 'والجهاز شغّال، مش منطقي الـ CPU يفضل يسأله «خلصت؟ خلصت؟». السؤال المتكرر ده اسمه **polling** وبيضيّع وقت. بدل كده الجهاز بيبعت إشارة لما يخلص، ودي الـ **interrupt**. الـ CPU بيوقف البرنامج، ويشغّل function صغيرة للحدث ده (الـ **ISR**)، وبعدين يرجع يكمّل. وعشان يرجع لنفس المكان بيحفظ الـ **program counter (PC)**، وهو register فيه عنوان الـ instruction الجاية. عشان كده بنقول إن **نظام التشغيل interrupt driven**.'),
    ),
    {
      kind: 'definition',
      term: 'Interrupt',
      definition: t(
        'A signal that transfers control to the appropriate **interrupt service routine (ISR)** through the ==interrupt vector== (table of ISR addresses), while **saving the address of the interrupted instruction** so execution resumes cleanly.',
        'إشارة بتنقل التحكم إلى الـ **interrupt service routine (ISR)** المناسب عبر جدول الـ ==interrupt vector== (اللي بيحفظ عناوين كل الـ ISRs)، مع **حفظ عنوان الـ instruction اللي اتقطعت** عشان البرنامج يكمّل من نفس المكان.',
      ),
    },
    {
      kind: 'versus',
      title: t('Hardware interrupt vs Trap / Exception', 'الـ Hardware interrupt مقابل الـ Trap / Exception'),
      left: { title: 'Hardware interrupt', icon: 'zap', tone: 'cyan', tagline: t('Hardware-generated change of flow', 'إشارة جاية من الـ hardware') },
      right: { title: 'Trap / Exception', icon: 'bug', tone: 'rose', tagline: t('==Software-generated== interrupt', 'Interrupt ==طالع من الـ software==') },
      rows: [
        { aspect: t('Source', 'المصدر'), left: t('External hardware / device controller over the bus', 'الـ hardware الخارجي أو الـ device controller عبر الـ bus'), right: t('Executing software instruction', 'الـ instruction اللي بتتنفّذ دلوقتي (software)') },
        { aspect: t('Cause', 'السبب'), left: t('I/O completion, keystroke, timer tick — avoids polling', 'انتهاء I/O، أو ضغطة مفتاح، أو نبضة timer — لتفادي الـ polling'), right: t('An **error** (e.g., divide by zero, invalid memory) OR a **user request** for an OS service', '**خطأ برمجي** (زي القسمة على صفر) أو **طلب متعمّد من المستخدم** لخدمة من الـ OS') },
        { aspect: t('Purposely triggered?', 'بيحصل عن قصد؟'), left: t('Triggered asynchronously by hardware events', 'بيحصل تلقائيًا بسبب أحداث الـ hardware'), right: t('**Yes** — user programs purposely generate traps via ==system calls== to invoke OS routines', '**أيوه**: برامج المستخدم بتعمل traps عن قصد بالـ ==system calls== عشان تطلب خدمات من الـ OS') },
      ],
      trap: t(
        'A ==trap/exception== is always **software-generated** — caused either by an error or purposely by a user program making a **system call**.',
        'الـ ==trap / exception== دايمًا **software-generated** — بيحصل إما بسبب خطأ برمجي أو بشكل مقصود لما البرنامج ينادي **system call**.',
      ),
    },
    {
      kind: 'flow',
      title: t('Interrupt handling in four steps', 'معالجة الـ interrupt في أربع خطوات'),
      steps: [
        { icon: 'archive', label: 'Save CPU state', detail: t('Preserve **registers and the program counter (PC)**.', 'نحفظ الـ **registers والـ program counter (PC)**.'), tone: 'amber' },
        { icon: 'search', label: 'Identify source', detail: t('Find which device interrupted via **polling** or a **vectored interrupt system**.', 'نعرف مين اللي بعت: بالـ **polling** أو بالـ **vectored interrupt system**.'), tone: 'violet' },
        { icon: 'code', label: 'Run the ISR', detail: t('Execute the dedicated service routine for that interrupt type.', 'نشغّل الـ ISR الخاص بنوع الـ interrupt ده.'), tone: 'cyan' },
        { icon: 'refresh', label: 'Restore & resume', detail: t('Reload saved registers and PC to resume the interrupted program.', 'نرجّع الـ registers والـ PC، والبرنامج اللي وقف يكمّل.'), tone: 'teal' },
      ],
    },
    {
      kind: 'cards',
      title: t('Handling multiple interrupts & identifying sources', 'التعامل مع تعدد الـ interrupts وتحديد المصدر'),
      columns: 3,
      items: [
        {
          icon: 'list',
          tag: 'Lookup · Fast',
          title: 'Vectored interrupts',
          body: t('The interrupt supplies an index straight into the ==interrupt vector== for an instant jump to the ISR.', 'الـ interrupt بيبعت رقم فهرس يدخل مباشرة على جدول الـ ==interrupt vector== للقفز الفوري للـ ISR.'),
          tone: 'teal',
        },
        {
          icon: 'search',
          tag: 'Lookup · Slow',
          title: 'Polling',
          body: t('The OS checks device status flags sequentially until it finds who interrupted (slower as devices grow).', 'الـ OS بيفحص الأجهزة واحد ورا التاني لحد ما يعرف مين بعت الـ interrupt (أبطأ مع كثرة الأجهزة).'),
          tone: 'amber',
        },
        {
          icon: 'shield',
          tag: 'Multiple Interrupts',
          title: 'Disabling or prioritizing',
          body: t('To handle **multiple interrupts**, one approach is to **disable all interrupts while an interrupt is being processed** (pending ones wait until re-enabled); another assigns **priorities** so higher-priority interrupts preempt lower ones.', 'للتعامل مع **أكتر من interrupt في نفس الوقت**، في أسلوبين: **تعطيل كل الـ interrupts أثناء معالجة الـ interrupt الحالي** (والباقي يستنى)، أو تحديد **أولويات (priorities)** عشان الأعلى يقطع الأقل.'),
          tone: 'violet',
        },
      ],
    },
    {
      kind: 'table',
      caption: t('Example **Interrupt Vector** entries mapping IRQ numbers to service routines. The addresses are from a real PC and are only an illustration, not something to memorize.', 'مثال على الـ **Interrupt Vector**: كل IRQ وعنوان الـ ISR بتاعه. الأرقام من PC حقيقي للتوضيح بس، مش للحفظ.'),
      headers: [
        t('IRQ', 'رقم الـ IRQ'),
        t('Device', 'الجهاز'),
        t('Vector → Handler', 'العنوان والـ handler'),
        t('ISR Action', 'الـ ISR بيعمل إيه'),
      ],
      rows: [
        [t('IRQ 0'), t('System Timer', 'الـ system timer'), t('`0x0020 → timer_isr()`'), t('Update clock / decrement time slice', 'يحدّث الساعة ويقلّل الـ time slice')],
        [t('IRQ 1'), t('Keyboard Controller', 'الـ keyboard controller'), t('`0x0024 → kbd_isr()`'), t('Read keystroke from local buffer', 'يقرا المفتاح من الـ local buffer')],
        [t('IRQ 14'), t('Disk Controller', 'الـ disk controller'), t('`0x01D8 → disk_isr()`'), t('Mark I/O complete & wake waiter', 'يسجّل إن الـ I/O خلص ويصحّي اللي مستني')],
      ],
    },

    part(
      t('The interrupt timeline', 'الخط الزمني للـ Interrupt'),
      t('The figure has two lines: one for the CPU and one for the I/O device. Read it from left to right as time passes. The CPU starts the I/O and goes back to the user program while the device transfers the data. It stops only for a short moment when the interrupt arrives.', 'الرسمة فيها خطين: واحد للـ CPU وواحد لجهاز الـ I/O، واقراها من الشمال لليمين مع مرور الوقت. الـ CPU بيبدأ الـ I/O ويرجع لبرنامج المستخدم، والجهاز بينقل البيانات في نفس الوقت. والـ CPU بيقف لحظة صغيرة بس لما الـ interrupt يوصل.'),
    ),
    {
      kind: 'visual',
      id: 'interrupt-timeline',
      title: t('Interrupt timeline: CPU execution vs I/O transfer', 'الـ Interrupt timeline: عمل الـ CPU بالتوازي مع نقل الـ I/O'),
      caption: t(
        'The CPU handles brief interrupt slices only when I/O starts or completes; the data transfer itself runs inside the device.',
        'الـ CPU بيتوقف بس خلال لحظات معالجة الـ interrupt القصيرة؛ أما نقل البيانات نفسه فبيتم جوه الجهاز.',
      ),
    },
    {
      kind: 'recap',
      items: [
        t('==Bootstrap program== (in ROM/EPROM firmware, never RAM) initializes hardware and loads the kernel (**system boot**).', 'الـ ==bootstrap program== (في ROM/EPROM مش RAM) بيهيّئ الـ hardware ويحمّل الـ kernel (**system boot**).'),
        t('CPU and I/O devices run **concurrently**; CPU transfers data **both ways** between RAM and local buffers; controller signals finish via an interrupt.', 'الـ CPU وأجهزة الـ I/O بيشتغلوا **بالتوازي**؛ والـ CPU بينقل البيانات في **الاتجاهين** بين الـ RAM والـ buffers؛ والـ controller يعلن الانتهاء بـ interrupt.'),
        t('==Interrupt== = hardware signal (avoids polling); ==Trap / Exception== = software-generated interrupt (error or purposeful **system call**).', 'الـ ==interrupt== إشارة hardware تغني عن الـ polling؛ والـ ==trap== إشارة software بسبب خطأ أو **system call** متعمّد.'),
        t('Handling: save registers & PC → identify (vectored / polling) → run ISR → restore; multiple interrupts handled by **disabling interrupts** or using priorities.', 'المعالجة: نحفظ الـ registers والـ PC، نعرف المصدر، نشغّل الـ ISR، ونرجّع كل حاجة. ولو فيه كذا interrupt: يا نعطّل الباقي مؤقتًا يا نستخدم priorities.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Bootstrap program', definition: t('Initial firmware program in ROM/EPROM that initializes hardware and loads the OS kernel.', 'أول برنامج في ROM/EPROM بيهيّئ الـ hardware ويحمّل الـ kernel.') },
    { term: 'Firmware', definition: t('Nonvolatile software stored in ROM or EPROM, such as the bootstrap program.', 'برنامج متخزن بشكل دائم في ROM أو EPROM زي الـ bootstrap.') },
    { term: 'System boot', definition: t('Process of loading the OS into main memory and starting its execution.', 'تحميل الـ kernel في الـ main memory وتشغيله.') },
    { term: 'Device controller', definition: t('Hardware unit managing one device type, equipped with a local buffer.', 'وحدة hardware مسؤولة عن نوع جهاز واحد وعندها local buffer.') },
    { term: 'Interrupt vector', definition: t('Table holding the memory addresses of all interrupt service routines (ISRs).', 'جدول فيه عناوين كل الـ interrupt service routines.') },
    { term: 'Trap / exception', definition: t('Software-generated interrupt caused by an error or a user request (system call).', 'interrupt طالع من الـ software بسبب خطأ أو طلب خدمة (system call).') },
  ],
}
