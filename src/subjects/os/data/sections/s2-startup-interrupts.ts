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
      t(
        'When power comes on, RAM is empty — a small program stored in nonvolatile firmware must initialize the hardware and load the kernel into memory.',
        'أول ما الكهربا توصل بتكون الـ RAM فاضية — فلازم برنامج صغير متخزن في firmware ثابت يهيّئ الـ hardware ويحمّل الـ kernel في الـ memory.',
      ),
    ),
    {
      kind: 'flow',
      title: t('From power-on to a running kernel', 'من التشغيل لحد ما الـ kernel يشتغل'),
      steps: [
        { icon: 'power', label: 'Power on or reboot', detail: t('CPU begins executing at a fixed firmware address.', 'الـ CPU يبدأ التنفيذ من عنوان ثابت في الـ firmware.'), tone: 'amber' },
        { icon: 'chip', label: 'Bootstrap program', detail: t('Stored in **ROM or EPROM** (nonvolatile **firmware**).', 'متخزن في **ROM أو EPROM** (يعني **firmware** ثابت).'), tone: 'violet' },
        { icon: 'settings', label: 'Initialize system', detail: t('Initializes **CPU registers, device controllers, and memory contents**.', 'بيهيّئ **CPU registers والـ device controllers ومحتوى الـ memory**.'), tone: 'cyan' },
        { icon: 'search', label: 'Locate & load kernel', detail: t('Locates the OS kernel on disk and loads it into main memory.', 'بيلاقي الـ kernel على التخزين ويحمّله في الـ main memory.'), tone: 'teal' },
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
      t(
        'One or more CPUs and device controllers (disk controller, USB controller, graphics adapter) connect via a **common bus** to **shared memory**, executing concurrently and **competing for memory cycles**.',
        'واحد أو أكتر من الـ CPUs ومعاهم device controllers (مثل disk controller وUSB controller وgraphics adapter) بيتوصلوا عبر **common bus** بـ **memory مشتركة**، وبيشتغلوا بالتوازي **ويتنافسوا على دورات الـ memory**.',
      ),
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
      t(
        'An **operating system is interrupt driven** — interrupts signal the CPU whenever hardware needs attention or software triggers an event, eliminating wasteful constant device polling.',
        '**نظام التشغيل interrupt driven** — الـ interrupts بتنبه الـ CPU لما الـ hardware يخلص أو الـ software يحتاج خدمة، وده بيغني عن الـ polling المستمر للأجهزة.',
      ),
    ),
    {
      kind: 'definition',
      term: 'Interrupt',
      definition: t(
        'A signal that transfers control to the appropriate **interrupt service routine (ISR)** through the ==interrupt vector== (table of ISR addresses), while **saving the address of the interrupted instruction** so execution resumes cleanly.',
        'إشارة بتنقل التحكم إلى الـ **interrupt service routine (ISR)** المناسب عبر جدول الـ ==interrupt vector== (اللي بيحفظ عناوين كل الـ ISRs)، مع **حفظ عنوان التعليمة اللي اتقطعت** عشان التنفيذ يكمل بعدها بدون خلل.',
      ),
    },
    {
      kind: 'versus',
      title: t('Hardware interrupt vs Trap / Exception', 'الـ Hardware interrupt مقابل الـ Trap / Exception'),
      left: { title: 'Hardware interrupt', icon: 'zap', tone: 'cyan', tagline: t('Hardware-generated change of flow', 'إشارة صادرة من الـ hardware') },
      right: { title: 'Trap / Exception', icon: 'bug', tone: 'rose', tagline: t('==Software-generated== interrupt', 'Interrupt ==مولّد من الـ software==') },
      rows: [
        { aspect: t('Source', 'المصدر'), left: t('External hardware / device controller over the bus', 'الـ hardware الخارجي أو الـ device controller عبر الـ bus'), right: t('Executing software instruction', 'التعليمة البرمجية الشغّالة حاليًا (software)') },
        { aspect: t('Cause', 'السبب'), left: t('I/O completion, keystroke, timer tick — avoids polling', 'انتهاء I/O، أو ضغطة مفتاح، أو نبضة timer — لتفادي الـ polling'), right: t('An **error** (e.g., divide by zero, invalid memory) OR a **user request** for an OS service', '**خطأ برمجي** (زي القسمة على صفر) أو **طلب متعمّد من المستخدم** لخدمة من الـ OS') },
        { aspect: t('Purposely triggered?', 'هل يُولّد عمدًا؟'), left: t('Triggered asynchronously by hardware events', 'بيحصل تلقائيًا بسبب أحداث الـ hardware'), right: t('**Yes** — user programs purposely generate traps via ==system calls== to invoke OS routines', '**نعم** — برامج المستخدم بتولّد traps عمدًا عبر الـ ==system calls== لطلب خدمات الـ OS') },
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
        { icon: 'archive', label: 'Save CPU state', detail: t('Preserve **registers and the program counter (PC)**.', 'حفظ الـ **registers والـ program counter (PC)**.'), tone: 'amber' },
        { icon: 'search', label: 'Identify source', detail: t('Find which device interrupted via **polling** or a **vectored interrupt system**.', 'تحديد المصدر إما بـ **polling** أو بـ **vectored interrupt system**.'), tone: 'violet' },
        { icon: 'code', label: 'Run the ISR', detail: t('Execute the dedicated service routine for that interrupt type.', 'تنفيذ كود الـ ISR المخصص لنوع الـ interrupt ده.'), tone: 'cyan' },
        { icon: 'refresh', label: 'Restore & resume', detail: t('Reload saved registers and PC to resume the interrupted program.', 'استرجاع الـ registers والـ PC عشان البرنامج المقطوع يكمل.'), tone: 'teal' },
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
      caption: t(
        'Example **Interrupt Vector** entries mapping IRQ numbers to service routines.',
        'مثال عملي لجدول الـ **Interrupt Vector** لربط أرقام الـ IRQ بدوال المعالجة.',
      ),
      headers: [
        t('IRQ', 'رقم الـ IRQ'),
        t('Device', 'الجهاز'),
        t('Vector → Handler', 'العنوان والدالة'),
        t('ISR Action', 'وظيفة الـ ISR'),
      ],
      rows: [
        [t('IRQ 0'), t('System Timer', 'مؤقّت النظام'), t('`0x0020 → timer_isr()`'), t('Update clock / decrement time slice', 'تحديث الساعة وتقليل الـ time slice')],
        [t('IRQ 1'), t('Keyboard Controller', 'متحكم الكيبورد'), t('`0x0024 → kbd_isr()`'), t('Read keystroke from local buffer', 'قراءة المفتاح من الـ local buffer')],
        [t('IRQ 14'), t('Disk Controller', 'متحكم القرص'), t('`0x0058 → disk_isr()`'), t('Mark I/O complete & wake waiter', 'تسجيل انتهاء الـ I/O وتنبيه المنتظر')],
      ],
    },

    part(
      t('The interrupt timeline', 'الخط الزمني للـ Interrupt'),
      t(
        'Watch how CPU execution and I/O device transfers overlap in time for a single user process.',
        'شوف إزاي تنفيذ الـ CPU ونقل بيانات جهاز الـ I/O بيتداخلوا في الزمن لـ user process واحدة.',
      ),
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
        t('Handling: save registers & PC → identify (vectored / polling) → run ISR → restore; multiple interrupts handled by **disabling interrupts** or using priorities.', 'المعالجة: حفظ registers وPC ثم تحديد المصدر وتنفيذ الـ ISR والاسترجاع؛ وتعدد الـ interrupts بيتعالج بتعطيل الـ interrupts مؤقتًا أو بالأولويات.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Bootstrap program', definition: t('Initial firmware program in ROM/EPROM that initializes hardware and loads the OS kernel.', 'أول برنامج في ROM/EPROM بيهيّئ الـ hardware ويحمّل الـ kernel.') },
    { term: 'Firmware', definition: t('Nonvolatile software stored in ROM or EPROM, such as the bootstrap program.', 'برنامج متخزن بشكل دائم في ROM أو EPROM زي الـ bootstrap.') },
    { term: 'System boot', definition: t('Process of loading the OS into main memory and starting its execution.', 'عملية تحميل نظام التشغيل في الـ main memory وبدء تشغيله.') },
    { term: 'Device controller', definition: t('Hardware unit managing one device type, equipped with a local buffer.', 'وحدة hardware مسؤولة عن نوع جهاز واحد وعندها local buffer.') },
    { term: 'Interrupt vector', definition: t('Table holding the memory addresses of all interrupt service routines (ISRs).', 'جدول بيحفظ عناوين الذاكرة لكل الـ interrupt service routines.') },
    { term: 'Trap / exception', definition: t('Software-generated interrupt caused by an error or a user request (system call).', 'Interrupt مولّد من الـ software بسبب خطأ أو طلب خدمة (system call).') },
  ],
}
