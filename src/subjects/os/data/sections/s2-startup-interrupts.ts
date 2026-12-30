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
    'How a dead machine wakes up and loads the kernel (bootstrap in ROM/EPROM), how CPU and device controllers work concurrently over a common bus, and how hardware interrupts vs software traps drive the entire OS.',
    'إزاي الجهاز المقفول بيصحى ويحمّل الـ kernel (الـ bootstrap في ROM/EPROM)، وإزاي الـ CPU والـ controllers بيشتغلوا في نفس الوقت على bus مشتركة، والفرق الواضح بين الـ hardware interrupt والـ software trap.',
  ),
  tldr: t(
    'At power-on, the ==bootstrap program== (in **ROM/EPROM firmware**, never RAM) initializes hardware and loads the kernel (**system boot**); once running, CPU and I/O run **concurrently** and the OS is ==interrupt driven== via hardware interrupts and software-generated **traps**.',
    'أول ما تفتح الجهاز، الـ ==bootstrap program== (في **ROM/EPROM firmware** مش RAM أبدًا) بيجهّز الـ hardware ويحمّل الـ kernel (**system boot**)؛ وبعدها الـ CPU والـ I/O بيشتغلوا **في نفس الوقت**، والـ OS كله ==interrupt driven== عن طريق الـ hardware interrupts والـ **traps** البرمجية.',
  ),
  estimatedMinutes: 11,
  quizId: 'quiz-startup-interrupts',
  blocks: [
    part(
      t('Computer startup (System Boot)', 'إزاي الكمبيوتر بيبدأ (System Boot)'),
      t(
        'Here is the chicken-and-egg problem at power-on: the CPU can only execute programs sitting in **RAM**, yet RAM is **volatile** — when power is off, RAM is completely blank and the OS is still sitting on the disk. So a tiny starter program must live in **nonvolatile firmware** (ROM or EPROM) so it survives power-off, wakes up the hardware, and pulls the OS kernel from disk into RAM.',
        'في لحظة الضغط على زرار الباور في مشكلة ظريفة: الـ CPU مبيعرفش يشغّل إلا البرامج الموجودة في الـ **RAM**، لكن الـ RAM **volatile** — يعني أول ما الكهربا تفصل بتتمسح تمامًا والـ OS لسه قاعد على الـ disk! عشان كده لازم برنامج صغير أوي يكون متخزن في **firmware ثابت (ROM أو EPROM)** مبيتمسحش، يصحّي الـ hardware ويسحب الـ kernel من الـ disk للـ RAM.',
      ),
    ),
    {
      kind: 'flow',
      title: t('From power button to a running kernel', 'من زرار الباور لحد ما الـ kernel يشتغل'),
      steps: [
        { icon: 'power', label: 'Power on / reboot', detail: t('CPU starts at a fixed firmware address.', 'الـ CPU يبدأ من عنوان ثابت في الـ firmware.'), tone: 'amber' },
        { icon: 'chip', label: 'Bootstrap program', detail: t('Lives in **ROM or EPROM** (nonvolatile **firmware**).', 'متخزن في **ROM أو EPROM** (**firmware** ثابت).'), tone: 'violet' },
        { icon: 'settings', label: 'Initialize hardware', detail: t('Sets up **CPU registers, device controllers, and memory**.', 'بيجهّز **الـ registers والـ controllers والـ memory**.'), tone: 'cyan' },
        { icon: 'search', label: 'Locate & load kernel', detail: t('Finds the OS kernel on disk and loads it into RAM.', 'بيلاقي الـ kernel على الـ disk ويحمّله في الـ RAM.'), tone: 'teal' },
        { icon: 'play', label: 'Start kernel', detail: t('Jumps to kernel code — **system boot** is done.', 'يسلّم التحكم للـ kernel — كده الـ **system boot** خلص.'), tone: 'lime' },
      ],
    },
    {
      kind: 'definition',
      term: 'Bootstrap program',
      definition: t(
        'The ==initial program== executed at power-up or reboot. Stored in **ROM or EPROM (firmware)**, it initializes all aspects of the system, **locates the OS kernel, loads it into main memory**, and starts its execution.',
        '==أول برنامج== بيشتغل عند فتح الكمبيوتر أو عمل restart. متخزن في **ROM أو EPROM (firmware)**، بيهيّئ كل أجزاء النظام، **يلاقي الـ kernel ويحمّله في الـ main memory**، ويبدأ تشغيله.',
      ),
      trap: t(
        'The ==bootstrap program== is stored in **ROM/EPROM (firmware)** — **never** in volatile RAM. And the full startup sequence is called ==system boot== (not system generation).',
        'الـ ==bootstrap program== متخزن في **ROM/EPROM (firmware)** — **مستحيل** يكون في الـ RAM. وعملية تحميل وتشغيل النظام اسمها ==system boot== (مش system generation).',
      ),
    },

    part(
      t('Computer-system organization & operation', 'إزاي الـ CPU والـ devices بيشتغلوا مع بعض'),
      t(
        'Inside the machine, one or more **CPUs** and several **device controllers** (one per device type: disk, USB, graphics) plug into a **common bus** leading to **shared memory**. Because everyone shares that bus, CPUs and controllers work **at the same time** and **compete for memory cycles**.',
        'جوه الجهاز، الـ **CPU** (أو أكتر) ومعاه عدة **device controllers** (واحد لكل نوع جهاز: disk أو USB أو شاشة) كلهم متوصلين بـ **common bus** رايح لـ **memory مشتركة**. ولأن الكل شغّال **في نفس الوقت**، الـ CPUs والـ controllers **بيتنافسوا على دورات الـ memory**.',
      ),
    ),
    {
      kind: 'visual',
      id: 'system-organization',
      title: t('One disk read over the common bus', 'رحلة قراءة من الـ disk عبر الـ common bus'),
      caption: t(
        'Notice the two hops: the disk fills the controller’s local buffer, and an interrupt tells the CPU when data is ready.',
        'لاحظ إن النقل مرحلتين: الـ disk بيملا الـ local buffer بتاع الـ controller، والـ interrupt يبلّغ الـ CPU لما البيانات تجهز.',
      ),
    },
    {
      kind: 'cards',
      title: t('Four rules of computer-system operation', 'أربع قواعد بتحكم شغل الجهاز'),
      columns: 2,
      items: [
        {
          icon: 'split',
          tag: 'Rule 1',
          title: 'Concurrent CPU & I/O',
          body: t(
            'I/O devices and the CPU execute **concurrently** — the CPU does not freeze while a disk spins.',
            'أجهزة الـ I/O والـ CPU بيشتغلوا **في نفس الوقت (concurrently)** — الـ CPU مبيوقفش يستنى الـ disk.',
          ),
          tone: 'cyan',
        },
        {
          icon: 'settings',
          tag: 'Rule 2',
          title: 'Dedicated controller + local buffer',
          body: t(
            'Each **device controller** manages **one specific device type** and owns a private **local buffer**; actual I/O moves data between the **device and that local buffer**.',
            'كل **device controller** مسؤول عن **نوع جهاز واحد** وعنده **local buffer** خاص بيه؛ والنقل الفعلي بيتم بين **الجهاز والـ local buffer ده**.',
          ),
          tone: 'violet',
        },
        {
          icon: 'refresh',
          tag: 'Rule 3',
          title: 'Two-way CPU transfer',
          body: t(
            'The CPU moves data **both ways** — **to and from** main memory and local buffers (reading AND writing).',
            'الـ CPU بينقل البيانات **في الاتجاهين** — **من وإلى** الـ main memory والـ local buffers (قراءة وكتابة).',
          ),
          tone: 'amber',
        },
        {
          icon: 'zap',
          tag: 'Rule 4',
          title: 'Interrupt on completion',
          body: t(
            'When an operation finishes, the controller informs the CPU by **raising an interrupt**.',
            'أول ما العملية تخلص، الـ controller بيبلّغ الـ CPU عن طريق **رفع interrupt**.',
          ),
          tone: 'teal',
        },
      ],
      trap: t(
        'Watch the wording: the CPU transfers data **between** main memory and local buffers in **both directions** — **never** “only from main memory to local buffers”.',
        'ركّز في الاتجاه: الـ CPU بينقل البيانات في **الاتجاهين** بين الـ main memory والـ local buffers — **مش** في اتجاه واحد بس.',
      ),
    },

    part(
      t('Interrupts vs Traps: why they exist and how they differ', 'الـ Interrupts والـ Traps: ليه موجودين والفرق بينهم'),
      t(
        'Think of ordering food at a busy restaurant. You do **not** stand at the kitchen window asking “is it ready?” every second — that wasted checking is **polling**. Instead you take a buzzer, sit down, and keep studying until the buzzer rings (**interrupt**). That is the **purpose of interrupts**: let the CPU do useful work instead of polling slow devices, making modern operating systems **interrupt driven**.',
        'تخيّل إنك طلبت أكل في مطعم زحمة. مش هتفضل واقف عند المطبخ تسأل «خلص؟ خلص؟» كل ثانية — السؤال المتكرر اللي بيضيّع وقت ده اسمه **polling**. بدل كده بتاخد الجرس وتقعد تكمّل شغلك، ولما الأكل يجهز الجرس يرن (**interrupt**). ده **الهدف من الـ interrupts**: يخلّي الـ CPU يعمل شغل مفيد بدل ما يضيّع وقته في الـ polling، وعشان كده نظام التشغيل اسمه **interrupt driven**.',
      ),
    ),
    {
      kind: 'definition',
      term: 'Interrupt',
      definition: t(
        'A signal that transfers control to the matching **interrupt service routine (ISR)** through the ==interrupt vector== (table of ISR addresses), while **saving the address of the interrupted instruction** so execution resumes cleanly.',
        'إشارة بتنقل التحكم للـ **interrupt service routine (ISR)** المناسب عبر جدول الـ ==interrupt vector== (فيه عناوين كل الـ ISRs)، مع **حفظ عنوان الـ instruction اللي اتقطعت** عشان نرجع نكمّل من نفس النقطة.',
      ),
    },
    {
      kind: 'versus',
      title: t('Hardware interrupt vs Software Trap / Exception', 'الـ Hardware interrupt مقابل الـ Software Trap'),
      left: { title: 'Hardware interrupt', icon: 'zap', tone: 'cyan', tagline: t('Hardware-generated signal from a device', 'إشارة طالعة من الـ hardware') },
      right: { title: 'Trap / Exception', icon: 'bug', tone: 'rose', tagline: t('==Software-generated== interrupt from code', 'Interrupt ==طالع من الـ software==') },
      rows: [
        {
          aspect: t('Who triggers it?', 'مين بيولّده؟'),
          left: t('External **hardware / device controller** sending a signal over the system bus', '**الـ hardware الخارجي / device controller** عبر الـ bus'),
          right: t('The **executing software instruction** inside the CPU itself', '**الـ instruction البرمجية** اللي الـ CPU بينفّذها دلوقتي'),
        },
        {
          aspect: t('Why it happens', 'السبب'),
          left: t('I/O completion, keystroke, or timer tick — **avoids polling**', 'انتهاء I/O، ضغطة كيبورد، أو نبضة timer — عشان **نتجنب الـ polling**'),
          right: t('Either a **program error** (divide by zero, invalid memory) OR a **user request** for an OS service', 'إما **خطأ برمجي** (القسمة على صفر، عنوان memory غلط) أو **طلب متعمّد** لخدمة من الـ OS'),
        },
        {
          aspect: t('Purposely generated?', 'ينفع يتعمل عن قصد؟'),
          left: t('Occurs asynchronously when hardware finishes an event', 'بيحصل تلقائيًا لما حدث في الـ hardware يخلص'),
          right: t('**Yes!** User programs **purposely** generate traps via ==system calls== to invoke OS services safely', '**أيوه!** برامج المستخدم بتعمل traps **عن قصد** عبر ==system calls== عشان تطلب خدمات من الـ OS بأمان'),
        },
      ],
      trap: t(
        'A ==trap/exception== is always **software-generated** — caused either by an error OR **purposely** by a user program invoking a **system call**.',
        'الـ ==trap / exception== دايمًا **software-generated** — بيحصل إما بسبب خطأ أو **عن قصد** لما برنامج مستخدم ينادي **system call**.',
      ),
    },
    {
      kind: 'trace',
      title: t('Worked trace: three real events inside the CPU', 'مثال عملي: تتبّع 3 أحداث حقيقية جوه الـ CPU'),
      headers: [
        t('Event', 'الحدث'),
        t('What happened at PC', 'اللي حصل عند الـ PC'),
        t('Type', 'النوع'),
        t('What the CPU & OS do', 'الـ CPU والـ OS بيعملوا إيه'),
      ],
      rows: [
        {
          cells: [
            t('**Disk read finishes**', '**الـ disk خلّص قراءة**'),
            t('App is at `PC = 1012` doing math; disk IRQ arrives', 'البرنامج واقف عند `PC = 1012` بيحسب؛ ووصل IRQ من الـ disk'),
            t('**Hardware interrupt**', '**Hardware interrupt**'),
            t('Save `PC = 1012` + registers → jump via **interrupt vector** to `disk_isr()` → restore `1012` & resume', 'احفظ `PC = 1012` والـ registers ← اقفز عبر **interrupt vector** إلى `disk_isr()` ← رجّع `1012` وكمّل'),
          ],
        },
        {
          cells: [
            t('**Divide by zero**', '**قسمة على صفر**'),
            t('App executes `x = 10 / 0` at `PC = 2040`', 'البرنامج نفّذ `x = 10 / 0` عند `PC = 2040`'),
            t('**Software trap (error)**', '**Software trap (خطأ)**'),
            t('CPU traps immediately into OS → OS catches illegal operation and handles/terminates app', 'الـ CPU يعمل trap فورًا للـ OS ← الـ OS يتصرف أو ينهي البرنامج'),
          ],
        },
        {
          highlight: true,
          cells: [
            t('**App calls `read()`**', '**البرنامج نادى `read()`**'),
            t('App needs a file at `PC = 3008` and runs trap instruction', 'البرنامج عايز يقرا ملف عند `PC = 3008` فبينفّذ أمر trap عن قصد'),
            t('**Purposeful trap (system call)**', '**Trap متعمّد (system call)**'),
            t('Traps into kernel → OS reads file safely on app’s behalf → returns data at `PC = 3012`', 'يدخل الـ kernel ← الـ OS يقرا الملف بأمان بالنيابة عنه ← يرجّع البيانات عند `PC = 3012`'),
          ],
        },
      ],
    },
    {
      kind: 'hook',
      title: t('1-second test: Interrupt or Trap?', 'اختبار ثانية واحدة: Interrupt ولا Trap؟'),
      phrase: 'Would it still happen if the CPU were running a different instruction? YES → Hardware Interrupt · NO → Software Trap.',
      body: t(
        'A keystroke or disk finish happens regardless of what line of code you are on (**interrupt**). A divide-by-zero or `read()` system call happens **only** because of that exact instruction (**trap**).',
        'ضغطة الكيبورد أو انتهاء الـ disk هتحصل مهما كان السطر اللي شغّال (**interrupt**). أما القسمة على صفر أو `read()` فتحصل **بس** بسبب السطر ده بالذات (**trap**).',
      ),
    },

    part(
      t('Handling interrupts, multiple interrupts & the timeline', 'معالجة الـ interrupt وتعدد الـ interrupts والخط الزمني'),
      t(
        'When an interrupt hits, the CPU follows **four clean steps** so the paused program never loses its place — and the OS also needs a clear policy when a **second interrupt** arrives while the first ISR is still running.',
        'لما interrupt يوصل، الـ CPU بيمشي على **أربع خطوات ثابتة** عشان البرنامج اللي وقف ميتلخبطش — وكمان الـ OS لازم يكون عنده قاعدة واضحة لو **interrupt تاني** وصل قبل ما الأولاني يخلص.',
      ),
    ),
    {
      kind: 'flow',
      title: t('Four steps of interrupt handling', 'أربع خطوات لمعالجة أي interrupt'),
      steps: [
        { icon: 'archive', label: '1 · Save state', detail: t('Save **registers and program counter (PC)**.', 'نحفظ الـ **registers والـ program counter (PC)**.'), tone: 'amber' },
        { icon: 'search', label: '2 · Identify source', detail: t('Jump via **vectored interrupt** or scan via **polling**.', 'نعرف المصدر بالـ **vectored interrupt** أو الـ **polling**.'), tone: 'violet' },
        { icon: 'code', label: '3 · Run ISR', detail: t('Execute the matching interrupt service routine.', 'نشغّل الـ ISR الخاص بالجهاز ده.'), tone: 'cyan' },
        { icon: 'refresh', label: '4 · Restore & resume', detail: t('Reload registers & PC so the paused app continues.', 'نرجّع الـ registers والـ PC والبرنامج يكمّل طبيعي.'), tone: 'teal' },
      ],
    },
    {
      kind: 'cards',
      title: t('Finding the source & handling multiple interrupts', 'تحديد المصدر والتعامل مع تعدد الـ interrupts'),
      columns: 2,
      items: [
        {
          icon: 'list',
          tag: 'Identify Source',
          title: 'Vectored interrupts vs Polling',
          body: t(
            '**Vectored (fast):** the interrupt supplies an index straight into the ==interrupt vector== to jump directly to its ISR. **Polling (slow):** the OS checks device status flags one by one until it finds who interrupted.',
            '**Vectored (سريع):** الـ interrupt بيجيب رقم فهرس يدخلك مباشرة على جدول الـ ==interrupt vector== للـ ISR. **Polling (بطيء):** الـ OS يلف يسأل الأجهزة واحد ورا التاني مين اللي بعت.',
          ),
          chips: ['vectored = direct', 'polling = scan'],
          tone: 'teal',
        },
        {
          icon: 'shield',
          tag: 'Multiple Interrupts',
          title: 'Disable during ISR vs Priorities',
          body: t(
            'Two clean ways to handle **multiple interrupts**: **(1) disable all interrupts while an interrupt is being processed** (new ones stay pending until re-enabled), or **(2) assign priorities** so an urgent interrupt preempts a lower-priority ISR.',
            'فيه طريقتين للتعامل مع **أكتر من interrupt مع بعض**: **(1) تعطيل كل الـ interrupts أثناء معالجة الـ interrupt الحالي** (والجديد يستنى لحد ما نفتحهم تاني)، أو **(2) نظام أولويات (priorities)** يخلي الأهم يقطع الأقل أهمية.',
          ),
          chips: ['disable interrupts', 'priorities'],
          tone: 'violet',
        },
      ],
    },
    {
      kind: 'visual',
      id: 'interrupt-timeline',
      title: t('Interrupt timeline: CPU execution alongside I/O transfer', 'الخط الزمني: الـ CPU شغّال بالتوازي مع الـ I/O'),
      caption: t(
        'Read left to right: the CPU runs user code while the device transfers data, pausing only for the brief interrupt slices.',
        'اقرا من الشمال لليمين: الـ CPU بينفّذ كود المستخدم والجهاز بينقل البيانات في نفس الوقت، والـ CPU بيقف بس للحظات معالجة الـ interrupt القصيرة.',
      ),
    },
    {
      kind: 'recap',
      items: [
        t(
          '==Bootstrap program== (in **ROM/EPROM firmware**, never RAM) initializes registers/controllers/memory and loads the kernel (**system boot**).',
          'الـ ==bootstrap program== (في **ROM/EPROM firmware** مش RAM) بيهيّئ الـ hardware ويحمّل الـ kernel (**system boot**).',
        ),
        t(
          'CPU and I/O devices run **concurrently**; CPU transfers data **both ways** (RAM ↔ local buffers); controller signals finish via an interrupt.',
          'الـ CPU والـ I/O شغّالين **بالتوازي**؛ والـ CPU بينقل في **الاتجاهين** (RAM ↔ local buffers)؛ والـ controller يعلن الانتهاء بـ interrupt.',
        ),
        t(
          '==Hardware interrupt== = signal from device controller (avoids polling); ==Trap / Exception== = **software-generated** interrupt (error OR purposeful **system call**).',
          'الـ ==hardware interrupt== إشارة من جهاز بتغني عن الـ polling؛ والـ ==trap== إشارة **software** بسبب خطأ أو **system call** متعمّد.',
        ),
        t(
          'Handling: save registers & PC → identify (vectored / polling) → run ISR → restore. **Multiple interrupts**: disable while servicing OR use priorities.',
          'المعالجة: احفظ الـ registers والـ PC ← حدد المصدر ← شغّل الـ ISR ← رجّع الحالة. ومع تعدد الـ interrupts: **عطّل الباقي مؤقتًا** أو استخدم **priorities**.',
        ),
      ],
    },
  ],
  keyTerms: [
    { term: 'Bootstrap program', definition: t('Initial firmware program in ROM/EPROM that initializes hardware and loads the OS kernel.', 'أول برنامج في ROM/EPROM بيهيّئ الـ hardware ويحمّل الـ kernel.') },
    { term: 'Firmware', definition: t('Nonvolatile software stored in ROM or EPROM, such as the bootstrap program.', 'برنامج متخزن بشكل دائم في ROM أو EPROM زي الـ bootstrap.') },
    { term: 'System boot', definition: t('Process of loading the OS into main memory and starting its execution.', 'عملية تحميل الـ kernel في الـ main memory وتشغيله.') },
    { term: 'Device controller', definition: t('Hardware unit managing one device type, equipped with a local buffer.', 'وحدة hardware مسؤولة عن نوع جهاز واحد وعندها local buffer.') },
    { term: 'Interrupt vector', definition: t('Table holding the memory addresses of all interrupt service routines (ISRs).', 'جدول فيه عناوين كل الـ interrupt service routines.') },
    { term: 'Trap / exception', definition: t('Software-generated interrupt caused by an error or a purposeful user request (system call).', 'interrupt طالع من الـ software بسبب خطأ أو طلب خدمة متعمّد (system call).') },
  ],
}
