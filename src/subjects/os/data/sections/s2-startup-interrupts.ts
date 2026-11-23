import type { Section } from '../../types'
import { part, t } from './helpers'

/** Chapter 1 — Section 2: Computer startup (bootstrap), system organization, interrupts, traps, and interrupt vector. */
export const startupInterrupts: Section = {
  id: 'startup-interrupts',
  order: 2,
  kicker: 'Lesson 02',
  title: 'Startup, Organization & Interrupts',
  shortTitle: 'Startup & Interrupts',
  examWeight: 'high',
  summary: t(
    'Follow the machine from power-on to a running kernel, see how CPUs and device controllers share a common bus, and master interrupts and traps — the event mechanism that drives every OS.',
    'تابع الكمبيوتر من لحظة التشغيل لحد ما الـ kernel يشتغل، وشوف إزاي الـ CPU والـ device controllers بيشاركوا bus واحد، وافهم الـ interrupts والـ traps اللي بتحرّك نظام التشغيل كله.',
  ),
  tldr: t(
    'At power-on, the ==bootstrap program== (stored in ROM/EPROM **firmware**) initializes hardware and loads the kernel (**system boot**); once running, the OS is ==interrupt driven== via hardware interrupts and software-generated **traps/exceptions**.',
    'عند التشغيل، الـ ==bootstrap program== (المتخزن كـ **firmware** في ROM أو EPROM) بيهيّئ الـ hardware ويحمّل الـ kernel (**system boot**)؛ وبعدها الـ OS بيبقى ==interrupt driven== عبر الـ hardware interrupts والـ **traps/exceptions** المولّدة من الـ software.',
  ),
  estimatedMinutes: 15,
  quizId: 'quiz-startup-interrupts',
  blocks: [
    part(
      t('Computer startup (System Boot)', 'بدء تشغيل الكمبيوتر (System Boot)'),
      t(
        'When power comes on, RAM is empty — a small program stored in nonvolatile hardware must initialize the machine and bring the kernel in.',
        'أول ما الكهربا توصل بتكون الـ RAM فاضية — فلازم برنامج صغير متخزن في hardware ثابت يهيّئ الجهاز ويحمّل الـ kernel.',
      ),
    ),
    {
      kind: 'flow',
      title: t('From power-on to a running kernel', 'من التشغيل لحد ما الـ kernel يشتغل'),
      steps: [
        { icon: 'power', label: 'Power on or reboot', detail: t('The CPU starts executing at a fixed firmware address.', 'الـ CPU بيبدأ التنفيذ من عنوان ثابت جوه الـ firmware.'), tone: 'amber' },
        { icon: 'chip', label: 'Bootstrap program runs', detail: t('Stored in **ROM or EPROM** — generally known as **firmware**.', 'متخزن في **ROM أو EPROM** — ومعروف باسم **firmware**.'), tone: 'violet' },
        { icon: 'settings', label: 'Initialize the system', detail: t('Initializes **CPU registers, device controllers, and memory contents**.', 'بيهيّئ **CPU registers والـ device controllers ومحتوى الـ memory**.'), tone: 'cyan' },
        { icon: 'search', label: 'Locate & load the kernel', detail: t('Locates the OS kernel on storage and loads it into main memory.', 'بيلاقي الـ kernel على التخزين ويحمّله في الـ main memory.'), tone: 'teal' },
        { icon: 'play', label: 'Start the kernel', detail: t('Transfers execution to the kernel — the OS now runs the machine.', 'بينقل التنفيذ للـ kernel — ومن اللحظة دي الـ OS بيتحكم في الجهاز.'), tone: 'lime' },
      ],
      caption: t(
        'The entire process of loading the OS into main memory and starting its execution is called ==system boot== (booting).',
        'العملية كلها — تحميل نظام التشغيل في الـ main memory وبدء تنفيذه — اسمها ==system boot== (أو booting).',
      ),
    },
    {
      kind: 'definition',
      term: 'Bootstrap program',
      definition: t(
        'The ==initial program== loaded when a computer is powered up or rebooted. It initializes all aspects of the system, then **locates and loads the OS kernel** into memory and starts its execution.',
        '==أول برنامج== بيتحمّل عند تشغيل الكمبيوتر أو عمل reboot. بيهيّئ كل أجزاء النظام، وبعدين **يلاقي الـ kernel ويحمّله** في الـ memory ويبدأ تشغيله.',
      ),
      detail: t(
        'Typically stored in **ROM or EPROM** (**firmware**). Although **bootloader** is a common synonym, exams specifically prefer the textbook term **bootstrap program**.',
        'بيتخزن عادة في **ROM أو EPROM** (**firmware**). ورغم إن **bootloader** مرادف شائع، الامتحان بيفضّل مصطلح الكتاب الدقيق **bootstrap program**.',
      ),
      trap: t(
        'Do not confuse the **kernel** with the **bootstrap**: the ==bootstrap program== lives in ROM/EPROM (firmware) and loads the kernel from disk; **system boot** is the overall process (not system generation).',
        'متلخبطش بين الـ **kernel** والـ **bootstrap**: الـ ==bootstrap program== هو اللي في ROM/EPROM (firmware) وهو اللي بيحمّل الـ kernel من الـ disk؛ وعملية التحميل والتشغيل كلها اسمها **system boot** (مش system generation).',
      ),
    },

    part(
      t('Computer-system organization & operation', 'تنظيم وتشغيل نظام الكمبيوتر'),
      t(
        'One or more CPUs and device controllers — such as a **disk controller** (disks), **USB controller** (mouse, keyboard, printer), and **graphics adapter** (monitor) — connect through a **common bus** to **shared memory**, executing in parallel and **competing for memory cycles**.',
        'واحد أو أكتر من الـ CPUs ومعاهم device controllers — زي **الـ disk controller** (للأقراص)، **والـ USB controller** (للماوس والكيبورد والطابعة)، **والـ graphics adapter** (للشاشة) — بيتوصلوا عبر **common bus** بـ **memory مشتركة**، وبيشتغلوا بالتوازي **ويتنافسوا على memory cycles**.',
      ),
    ),
    {
      kind: 'visual',
      id: 'system-organization',
      title: t('One disk read over the common bus', 'عملية قراءة من الـ disk عبر الـ common bus'),
      caption: t(
        'Watch where data temporarily waits (the controller’s local buffer) and who signals completion (the controller, via an interrupt).',
        'لاحظ البيانات بتستنى فين مؤقتًا (الـ local buffer بتاع الـ controller) ومين بيعلن الانتهاء (الـ controller عن طريق interrupt).',
      ),
    },
    {
      kind: 'cards',
      title: t('Computer-system operation in six core rules', 'ست قواعد أساسية لتشغيل النظام'),
      columns: 3,
      items: [
        { icon: 'split', title: 'Concurrent execution', body: t('I/O devices and the CPU can execute **concurrently**.', 'أجهزة الـ I/O والـ CPU يقدروا يشتغلوا **في نفس الوقت (concurrently)**.'), tone: 'cyan' },
        { icon: 'settings', title: 'One controller per type', body: t('Each device controller is **in charge of a particular device type**.', 'كل device controller **مسؤول عن نوع جهاز معيّن**.'), tone: 'violet' },
        { icon: 'inbox', title: 'Local buffer', body: t('Each device controller has its own **local buffer**.', 'كل device controller عنده **local buffer** خاص بيه.'), tone: 'teal' },
        { icon: 'refresh', title: 'CPU moves data', body: t('The CPU moves data between **main memory and local buffers**.', 'الـ CPU بينقل البيانات بين الـ **main memory والـ local buffers**.'), tone: 'amber' },
        { icon: 'disk', title: 'Device → local buffer', body: t('Actual I/O transfers data from the **device to the controller’s local buffer**.', 'نقل الـ I/O الفعلي بيكون من **الجهاز إلى الـ local buffer بتاع الـ controller**.'), tone: 'rose' },
        { icon: 'zap', title: 'Done = interrupt', body: t('The controller informs the CPU that its operation finished **by raising an interrupt**.', 'الـ controller بيبلّغ الـ CPU إنه خلص **عن طريق عمل interrupt**.'), tone: 'lime' },
      ],
    },

    part(
      t('Interrupts, traps & the interrupt vector', 'الـ Interrupts والـ traps وجدول الـ interrupt vector'),
      t(
        'Between events the OS does nothing — hardware interrupts and software traps are what wake it up: **an operating system is interrupt driven**.',
        'بين الأحداث نظام التشغيل مش بيعمل حاجة — الـ hardware interrupts والـ software traps هما اللي بيصحّوه: **نظام التشغيل interrupt driven**.',
      ),
    ),
    {
      kind: 'definition',
      term: 'Interrupt',
      definition: t(
        'A signal that transfers control to the appropriate **interrupt service routine (ISR)** through the ==interrupt vector==, which holds the addresses of all service routines.',
        'إشارة بتنقل التحكم لـ **interrupt service routine (ISR)** المناسب عن طريق الـ ==interrupt vector== اللي بيحفظ عناوين كل الـ service routines.',
      ),
      detail: t(
        'The interrupt architecture must **save the address of the interrupted instruction** so execution resumes cleanly after the ISR finishes.',
        'معمارية الـ interrupt لازم **تحفظ عنوان الـ instruction اللي اتقطعت** عشان التنفيذ يرجع يكمل من نفس النقطة بالظبط بعد انتهاء الـ ISR.',
      ),
    },
    {
      kind: 'versus',
      title: t('Hardware interrupt vs Trap / Exception', 'الـ Hardware interrupt مقابل الـ Trap / Exception'),
      left: { title: 'Hardware interrupt', icon: 'zap', tone: 'cyan', tagline: t('Raised by a hardware device controller', 'صادر من جهاز hardware / controller') },
      right: { title: 'Trap / Exception', icon: 'bug', tone: 'rose', tagline: t('A ==software-generated== interrupt', 'Interrupt ==مولّد من الـ software==') },
      rows: [
        { aspect: t('Raised by', 'المصدر'), left: t('A device controller / hardware signal', 'الـ device controller أو إشارة hardware'), right: t('The executing program (software)', 'البرنامج الشغّال نفسه (software)') },
        { aspect: t('Cause', 'السبب'), left: t('An external device needs service or finished I/O', 'جهاز خارجي محتاج خدمة أو خلّص نقل I/O'), right: t('An **error** or a **user request** for an OS service', '**خطأ (error)** أو **طلب مستخدم** لخدمة من الـ OS') },
        { aspect: t('Examples', 'أمثلة'), left: t('Disk transfer complete; key pressed; timer tick', 'انتهاء قراءة disk؛ ضغطة مفتاح؛ نبضة timer'), right: t('Division by zero; invalid memory access; a **system call**', 'القسمة على صفر؛ وصول غير مصرح للـ memory؛ أو **system call**') },
      ],
      trap: t(
        'A ==trap/exception== is ALWAYS **software-generated** (never hardware-generated and not merely “user-generated”, since errors trigger traps too).',
        'الـ ==trap/exception== دايمًا **software-generated** — عمره ما يكون hardware-generated، ومش بس user-generated لأن أخطاء البرامج بتعمل traps هي كمان.',
      ),
    },
    {
      kind: 'flow',
      title: t('Interrupt handling in four steps', 'معالجة الـ interrupt في أربع خطوات'),
      steps: [
        { icon: 'archive', label: 'Save CPU state', detail: t('The OS preserves CPU state by storing **registers and the program counter (PC)**.', 'الـ OS بيحفظ حالة الـ CPU بتخزين الـ **registers والـ program counter (PC)**.'), tone: 'amber' },
        { icon: 'search', label: 'Identify interrupt type', detail: t('Determine which interrupt occurred via **polling** or a **vectored interrupt system**.', 'تحديد نوع الـ interrupt إما بالـ **polling** أو بالـ **vectored interrupt system**.'), tone: 'violet' },
        { icon: 'code', label: 'Run the ISR', detail: t('Separate segments of code determine the exact action for each interrupt type.', 'كود منفصل (ISR) بينفّذ الإجراء المطلوب لكل نوع interrupt.'), tone: 'cyan' },
        { icon: 'refresh', label: 'Restore & resume', detail: t('Reload saved registers and PC so the interrupted program continues.', 'استرجاع الـ registers والـ PC المحفوظين عشان البرنامج المقطوع يكمل.'), tone: 'teal' },
      ],
    },
    {
      kind: 'versus',
      title: t('Identifying the source: Polling vs Vectored Interrupts', 'تحديد مصدر الـ interrupt: Polling مقابل Vectored'),
      left: { title: 'Polling', icon: 'search', tone: 'amber', tagline: t('Check each device in turn', 'يسأل كل جهاز بالدور') },
      right: { title: 'Vectored interrupt system', icon: 'list', tone: 'teal', tagline: t('Direct table lookup by IRQ number', 'قفزة مباشرة بالعنوان من الجدول') },
      rows: [
        { aspect: t('How it works', 'آلية العمل'), left: t('OS checks device status flags one by one to find who interrupted', 'الـ OS بيمر على status flags بتاعة الأجهزة واحد ورا التاني عشان يعرف مين عمل interrupt'), right: t('Interrupt supplies an index into the ==interrupt vector== holding the ISR address', 'الـ interrupt بيبعت رقم فهرس يدخل مباشرة على الـ ==interrupt vector== لجلب عنوان الـ ISR') },
        { aspect: t('Speed', 'السرعة'), left: t('Slower — scales with number of devices', 'أبطأ — الوقت بيزيد كل ما عدد الأجهزة يزيد'), right: t('Fast — constant-time jump straight to the handler', 'سريع جدًا — قفزة فورية ومباشرة للـ handler') },
      ],
      verdict: t(
        '**An operating system is interrupt driven** — devices interrupt the CPU when ready instead of forcing the OS to poll in a continuous busy loop.',
        '**نظام التشغيل interrupt driven** — الأجهزة هي اللي بتنبه الـ CPU لما تخلص، مش الـ OS اللي بيلف عليها في loop باستمرار.',
      ),
      trap: t(
        'Do not confuse polling with how an OS runs: the OS is ==interrupt driven==; polling is only one method for identifying which device raised an interrupt.',
        'متلخبطش بين الـ polling وطريقة عمل النظام: الـ OS شغال ==interrupt driven==؛ والـ polling مجرد طريقة بطيئة لتحديد أنهي جهاز بعت الـ interrupt.',
      ),
    },
    {
      kind: 'table',
      caption: t(
        'Concrete example of an **Interrupt Vector** table — the hardware uses the IRQ number to jump straight to the right ISR.',
        'مثال عملي لجدول الـ **Interrupt Vector** — الـ hardware بيستخدم رقم الـ IRQ عشان ينط فورًا للـ ISR المناسب.',
      ),
      headers: [t('IRQ #', 'رقم الـ IRQ'), t('Device / Source', 'الجهاز / المصدر'), t('Vector Entry (ISR Address)', 'عنوان الـ ISR في الجدول'), t('Routine Action', 'وظيفة الـ Routine')],
      rows: [
        [t('IRQ 0'), t('System Timer', 'مؤقّت النظام (Timer)'), t('`0x0020` → `timer_isr()`', '`0x0020` إلى `timer_isr()`'), t('Update clock / decrement time slice', 'تحديث الساعة وتقليل الـ time slice')],
        [t('IRQ 1'), t('Keyboard Controller', 'متحكم الكيبورد (Keyboard)'), t('`0x0024` → `kbd_isr()`', '`0x0024` إلى `kbd_isr()`'), t('Read keystroke from local buffer', 'قراءة المفتاح من الـ local buffer')],
        [t('IRQ 14'), t('Disk Controller', 'متحكم القرص (Disk)'), t('`0x0058` → `disk_isr()`', '`0x0058` إلى `disk_isr()`'), t('Mark I/O complete & wake waiting process', 'تسجيل انتهاء الـ I/O وتنبيه الـ process المنتظرة')],
      ],
    },

    part(
      t('The interrupt timeline', 'الـ Interrupt timeline'),
      t(
        'CPU execution and I/O device transfers overlap in time.',
        'تنفيذ الـ CPU ونقل بيانات الأجهزة بيتداخلوا مع بعض في الزمن.',
      ),
    ),
    {
      kind: 'visual',
      id: 'interrupt-timeline',
      title: t('Interrupt timeline: CPU keeps working while the device transfers', 'الـ Interrupt timeline: الـ CPU بيكمل شغله والجهاز بينقل'),
      caption: t(
        'The CPU pauses only during the brief interrupt-processing slices; the long data transfer runs concurrently inside the device.',
        'الـ CPU بيقف بس خلال لحظات معالجة الـ interrupt القصيرة؛ أما النقل الطويل فبيتم بالتوازي جوه الجهاز.',
      ),
    },
    {
      kind: 'exam',
      title: t('Final-exam radar: bootstrap, system boot & traps', 'رادار الفاينل: الـ bootstrap والـ system boot والـ traps'),
      body: t(
        'High-yield section with five final questions. Know the exact course term for the initial power-up program that locates and loads the kernel, the name of the overall loading-and-starting process (vs system generation), and the exact definition of a **trap/exception** (software-generated, caused by an error or a user request).',
        'سكشن مهم جدًا عليه خمس أسئلة فاينل. احفظ بدقة اسم أول برنامج بيشتغل عند فتح الجهاز ويحمّل الـ kernel، واسم عملية التحميل والتشغيل كلها (وقارنها بـ system generation)، وتعريف الـ **trap/exception** (software-generated بسبب خطأ أو طلب مستخدم).',
      ),
      refs: ['s2-bootstrap-mcq', 's2-bootstrap-fill', 's2-system-boot', 's2-trap-mcq', 's2-trap-fill'],
    },
    {
      kind: 'recap',
      items: [
        t('==Bootstrap program== (in ROM/EPROM firmware): initializes registers, controllers, and memory, then locates and loads the kernel (**system boot**).', 'الـ ==bootstrap program== (كـ firmware في ROM/EPROM): بيهيّئ الـ registers والـ controllers والـ memory، وبعدين يحمّل الـ kernel (**system boot**).'),
        t('CPUs and device controllers share a common bus and memory, executing concurrently and competing for memory cycles.', 'الـ CPUs والـ device controllers بيشاركوا bus واحدة وذاكرة مشتركة، وبيشتغلوا بالتوازي ويتنافسوا على memory cycles.'),
        t('Data path: `device → controller local buffer`, then CPU moves data between buffer and main memory; controller signals completion with an interrupt.', 'مسار البيانات: `device → controller local buffer`، وبعدها الـ CPU بينقلها للـ main memory؛ والـ controller بيعلن الانتهاء بـ interrupt.'),
        t('==Trap / exception== = software-generated interrupt caused by an error (e.g., divide by zero) or user request (system call).', 'الـ ==trap / exception== = interrupt مولّد من الـ software بسبب خطأ (مثل القسمة على صفر) أو طلب مستخدم (system call).'),
        t('Handling sequence: `save registers + PC → identify (polling or vectored) → run ISR → restore & resume`.', 'خطوات المعالجة: `save registers + PC → identify (polling or vectored) → run ISR → restore & resume`.'),
      ],
    },
  ],
  examFocus: [
    t('Use **bootstrap program** (not generic “boot program” or “initializer”) for the initial power-up program that locates and loads the kernel.', 'استخدم مصطلح **bootstrap program** بدقة لأول برنامج عند التشغيل، وميّزه عن **system boot** (العملية الكاملة لتحميل وتشغيل الـ OS).'),
    t('**Trap / exception** = software-generated interrupt (caused by an error or a user request/system call) — contrast directly with hardware device interrupts.', 'الـ **trap / exception** = interrupt مولّد من الـ software (بسبب خطأ أو system call) — عكس الـ hardware interrupt اللي بييجي من جهاز.'),
    t('Interrupt vector stores ISR addresses for direct lookup; interrupt handling always preserves CPU registers and PC first.', 'الـ interrupt vector بيخزّن عناوين الـ ISRs للقفز المباشر؛ وأول خطوة في المعالجة دايمًا حفظ الـ registers والـ PC.'),
  ],
  keyTerms: [
    { term: 'Bootstrap program', definition: t('Initial program run at power-up; initializes hardware and loads the kernel.', 'أول برنامج بيشتغل عند التشغيل؛ بيهيّئ الـ hardware ويحمّل الـ kernel.') },
    { term: 'Firmware', definition: t('Software stored in nonvolatile ROM/EPROM, such as the bootstrap.', 'Software متخزن في ROM أو EPROM ثابتة زي الـ bootstrap.') },
    { term: 'System boot', definition: t('Process of loading the OS kernel into main memory and starting its execution.', 'عملية تحميل الـ kernel في الـ main memory وبدء تشغيله.') },
    { term: 'Device controller', definition: t('Hardware unit managing one device type, equipped with a local buffer.', 'وحدة hardware مسؤولة عن نوع جهاز واحد وعندها local buffer.') },
    { term: 'Interrupt vector', definition: t('Table holding the memory addresses of all interrupt service routines.', 'جدول بيحتفظ بعناوين الذاكرة لكل الـ interrupt service routines.') },
    { term: 'Trap / exception', definition: t('Software-generated interrupt caused by an error or a user request.', 'Interrupt مولّد من الـ software بسبب خطأ أو طلب مستخدم.') },
    { term: 'Polling', definition: t('Identifying an interrupt source by checking devices sequentially.', 'تحديد مصدر الـ interrupt بفحص الأجهزة واحد ورا التاني.') },
  ],
}
