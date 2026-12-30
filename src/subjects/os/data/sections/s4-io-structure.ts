import type { Section } from '../../types'
import { part, t } from './helpers'

/** Chapter 1 — Section 4: Device drivers, synchronous/asynchronous I/O, DMA, and I/O subsystem reference. */
export const ioStructure: Section = {
  id: 'io-structure',
  order: 4,
  kicker: 'Lesson 04',
  title: 'I/O Structure, Drivers & DMA',
  shortTitle: 'I/O & DMA',
  summary: t(
    'Three pillars of OS I/O: one dedicated device driver per controller behind a common kernel interface, synchronous vs asynchronous I/O timing, and Direct Memory Access (DMA) for high-speed devices.',
    'التلات أعمدة الأساسية للـ I/O: device driver خاص لكل controller ورا واجهة واحدة للـ kernel، والفرق الزمني بين الـ synchronous والـ asynchronous I/O، والـ DMA للأجهزة السريعة.',
  ),
  tldr: t(
    'Each controller needs its **own device driver** behind one **common kernel interface**; ==synchronous I/O== waits until completion while ==asynchronous I/O== returns immediately, and ==DMA== moves whole blocks for **high-speed** devices with **one interrupt per block**.',
    'كل controller ليه ==device driver خاص بيه== ورا **واجهة موحّدة** للـ kernel؛ والـ ==synchronous I/O== بيستنى يخلص أما الـ ==asynchronous I/O== بيرجع فورًا، والـ ==DMA== بينقل blocks كاملة للأجهزة **السريعة** بـ **interrupt واحد لكل block**.',
  ),
  estimatedMinutes: 10,
  quizId: 'quiz-io-structure',
  blocks: [
    part(
      t('Device controllers & device drivers', 'الـ Device controllers والـ device drivers'),
      t(
        'Think of **wall sockets and power adapters**. Every charger speaks the same standard wall-plug interface on one side, yet each laptop or phone still needs its own specific adapter for its voltage. In an OS, the kernel talks to one **uniform driver interface**, while each hardware controller still needs its **own dedicated device driver**.',
        'تخيّل **فيشة الكهرباء والشواحن**. كل الشواحن بتركب في نفس الفيشة الموحّدة، بس اللابتوب والموبايل والسماعة كل واحد محتاج شاحنه المخصّص. في نظام التشغيل، الـ kernel بيكلم **واجهة موحّدة (common interface)**، لكن كل device controller لسه محتاج **device driver خاص بيه** يفهم لغته.',
      ),
    ),
    {
      kind: 'layers',
      title: t('From kernel I/O subsystem down to physical devices', 'من الـ kernel لحد الجهاز الفعلي'),
      layers: [
        { label: 'Kernel I/O subsystem', icon: 'chip', tone: 'cyan', detail: t('Sends uniform `read`, `write`, and control calls.', 'بيبعت أوامر `read` و `write` بنفس الشكل لكل الأجهزة.') },
        { label: 'Uniform device-driver interface', icon: 'link', tone: 'teal', detail: t('One **common interface** that every driver implements.', '**واجهة واحدة مشتركة (common interface)** بيلتزم بيها كل driver.') },
        { label: 'Device drivers', icon: 'code', tone: 'violet', detail: t('==One specific driver per device controller==.', '==Driver مخصص لكل device controller==.'), chips: ['disk driver', 'USB driver', 'GPU driver'] },
        { label: 'Device controllers', icon: 'settings', tone: 'amber', detail: t('Hardware unit with registers and a local buffer.', 'وحدة hardware فيها registers وlocal buffer.'), chips: ['disk controller', 'USB controller'] },
        { label: 'Physical devices', icon: 'disk', tone: 'rose', chips: ['disks', 'mouse', 'keyboard', 'printer'] },
      ],
      trap: t(
        'Operating systems do **NOT** use one common device driver for all controllers — the **interface** is common, while **each controller has its own specific driver**.',
        'الـ OS **معندوش** device driver واحد مشترك لكل الـ controllers — اللي مشترك هو الـ **interface** بس، إنما **كل controller ليه driver خاص بيه**.',
      ),
    },

    part(
      t('Synchronous vs Asynchronous I/O', 'الـ Synchronous مقابل الـ Asynchronous I/O'),
      t(
        'Suppose your program needs two independent things: a **`5 ms` disk read** and **`3 ms` of pure CPU math**. With **synchronous I/O**, control returns only when the disk finishes (`5 ms` idle wait + `3 ms` math = **`8 ms`**). With **asynchronous I/O**, control returns **immediately**, so the CPU finishes the `3 ms` math *while* the disk transfers (total = **`5 ms`**)!',
        'افترض برنامجك محتاج يعمل حاجتين مستقلين: **قراءة من الـ disk بتاخد `5 ms`** و**حسابات على الـ CPU بتاخد `3 ms`**. في الـ **synchronous I/O** التحكم مبيرجعش إلا لما الـ disk يخلص (`5 ms` انتظار + `3 ms` حسابات = **`8 ms`**). أما في الـ **asynchronous I/O** التحكم بيرجع **فورًا** فالـ CPU يخلّص الـ `3 ms` أثناء القراءة والكل يخلص في **`5 ms`** بس!',
      ),
    ),
    {
      kind: 'versus',
      left: { title: 'Synchronous I/O', icon: 'hourglass', tone: 'amber', tagline: t('Control returns ==only upon I/O completion==', 'التحكم بيرجع ==بعد ما الـ I/O يخلص بس==') },
      right: { title: 'Asynchronous I/O', icon: 'zap', tone: 'cyan', tagline: t('Control returns ==immediately without waiting==', 'التحكم بيرجع ==فورًا من غير انتظار==') },
      rows: [
        {
          aspect: t('While device transfers', 'والجهاز بينقل البيانات'),
          left: t('A **wait instruction** idles the CPU until the interrupt, OR a **wait loop** spins and causes **memory-bus contention**', 'يا **wait instruction** تجمّد الـ CPU لحد الـ interrupt، يا **wait loop** يلف على الفاضي ويعمل **زحمة على الـ bus**'),
          right: t('User program keeps computing useful work while I/O runs concurrently', 'برنامج المستخدم يكمّل حسابات مفيدة والـ I/O شغّال بالتوازي'),
        },
        {
          aspect: t('Concurrent requests', 'الطلبات المفتوحة معًا'),
          left: t('**At most one** I/O request outstanding at a time', '**طلب I/O واحد بالكتير** في نفس الوقت'),
          right: t('Multiple I/O requests can overlap (tracked by the **device-status table**)', 'أكتر من طلب I/O شغّالين مع بعض (ويتابعهم الـ **device-status table**)'),
        },
        {
          aspect: t('Getting the result', 'استلام النتيجة'),
          left: t('Data is already ready the moment control returns', 'البيانات جاهزة بالفعل أول ما التحكم يرجع'),
          right: t('Program calls a **system call** to wait only when it actually needs the data', 'البرنامج ينادي **system call** يستنى بس لما يحتاج البيانات فعلًا'),
        },
      ],
    },
    {
      kind: 'visual',
      id: 'io-methods',
      title: t('Two I/O methods: User vs Kernel timeline', 'طريقتا الـ I/O: مسار المستخدم مقابل الـ Kernel'),
      caption: t(
        'Compare the top User Process lane: synchronous stalls until the interrupt arrives; asynchronous resumes right away.',
        'قارن مسار الـ User Process: في الـ synchronous بيقف يستنى الـ interrupt؛ في الـ asynchronous بيكمّل شغل فورًا.',
      ),
    },

    part(
      t('Direct Memory Access (DMA)', 'الـ Direct Memory Access (DMA)'),
      t(
        'Without DMA, the CPU handles **one interrupt per byte** and copies every byte itself. That is harmless for a slow keyboard, yet completely impossible for a fast disk or SSD. With **DMA**, the device controller streams an entire **block** straight between its buffer and main memory **without CPU intervention** — while the CPU continues its normal fetch-decode-execute cycle — and raises **only one interrupt per block**.',
        'من غير DMA، الـ CPU بياخد **interrupt مع كل byte** وينقله بنفسه. ده مش أزمة مع كيبورد بطيء، لكنه مستحيل تمامًا مع disk أو SSD سريع! مع الـ **DMA**، الـ device controller بينقل **block كاملة** مباشرة بين الـ buffer بتاعه والـ main memory **من غير تدخل الـ CPU** — والـ CPU يكمّل شغله عادي — ويبعت **interrupt واحد بس لكل block**.',
      ),
    ),
    {
      kind: 'definition',
      term: 'Direct Memory Access (DMA)',
      definition: t(
        'Used for ==high-speed I/O devices== able to transmit close to memory speeds: the device controller transfers entire **blocks directly between buffer storage and main memory without CPU intervention**, generating ==only one interrupt per block==.',
        'بيُستخدم مع ==أجهزة الـ I/O عالية السرعة== القريبة من سرعة الـ memory: الـ device controller بينقل **blocks كاملة مباشرة بين الـ buffer والـ main memory من غير تدخل الـ CPU**، ويبعت ==interrupt واحد بس لكل block==.',
      ),
      trap: t(
        'DMA is designed for ==high-speed devices== (not slow keyboards) and **saves** CPU cycles rather than consuming them.',
        'الـ DMA معمول للأجهزة ==عالية السرعة== (مش الكيبورد البطيء)، و**بيوفّر** وقت الـ CPU مش بيستهلكه!',
      ),
    },
    {
      kind: 'trace',
      title: t('Why DMA is mandatory for fast devices (assuming 2 µs per interrupt)', 'ليه الـ DMA ضروري للأجهزة السريعة (بفرض كل interrupt بياخد 2 µs)'),
      headers: [
        t('Device & Mode', 'الجهاز والطريقة'),
        t('Transfer Rate', 'معدل النقل'),
        t('Interrupts / sec', 'عدد الـ interrupts / ثانية'),
        t('CPU Time Spent', 'وقت الـ CPU الضائع'),
      ],
      rows: [
        {
          cells: [
            t('**Keyboard (per-byte)**', '**كيبورد (byte-by-byte)**'),
            t('10 B/s'),
            t('10'),
            t('`0.002%` — tiny, no DMA needed', '`0.002%` — تافه، مش محتاج DMA'),
          ],
        },
        {
          cells: [
            t('**Fast Disk (per-byte)**', '**Disk سريع (byte-by-byte)**'),
            t('100 MB/s'),
            t('100,000,000'),
            t('**200 CPU-s/s — IMPOSSIBLE!**', '**200 ثانية CPU في الثانية — مستحيل!**'),
          ],
        },
        {
          highlight: true,
          cells: [
            t('**Fast Disk (4 KB DMA)**', '**Disk سريع (DMA بـ 4 KB)**'),
            t('100 MB/s'),
            t('~24,414'),
            t('**~4.9% CPU** — 95% stays free!', '**~4.9% بس** — و95% من الـ CPU فاضي لشغلك!'),
          ],
        },
      ],
    },
    {
      kind: 'visual',
      id: 'dma-compare',
      title: t('Interactive DMA lab: per-byte interrupts vs DMA block transfer', 'تجربة الـ DMA: interrupt لكل byte مقابل نقل block كامل'),
      caption: t(
        'Watch the same 16 bytes reach RAM: per-byte interrupts stall the CPU 16 times, while DMA interrupts just once.',
        'شوف نفس الـ 16 byte وهم رايحين للـ RAM: الطريقة العادية تقاطع الـ CPU 16 مرة، والـ DMA يقطعه مرة واحدة بس.',
      ),
    },
    {
      kind: 'details',
      badge: 'Optional reference',
      title: t('Device-status table & I/O memory techniques (Buffering, Caching, Spooling)', 'مرجع إضافي: جدول حالة الأجهزة والـ Buffering والـ Caching والـ Spooling'),
      blocks: [
        {
          kind: 'prose',
          body: [
            t(
              'When asynchronous I/O allows many requests at once, the OS tracks every device’s **type, address, and state** (idle/busy + waiting queue) inside a **device-status table**. The I/O subsystem also hides hardware quirks using three temporary-storage techniques:',
              'لما الـ asynchronous I/O يسمح بطلبات كتير مع بعض، الـ OS بيتابع **نوع وعنوان وحالة** كل جهاز في **device-status table**. وكمان الـ I/O subsystem بيخبّي تفاصيل الأجهزة بـ 3 تقنيات للتخزين المؤقت:',
            ),
          ],
        },
        {
          kind: 'visual',
          id: 'device-status',
          title: t('Interactive device-status table', 'جدول الـ device-status التفاعلي'),
          caption: t(
            'Enqueue requests or fire completion interrupts to watch busy devices drain their queues.',
            'أضف طلبات أو فعّل interrupt الانتهاء وشوف الأجهزة وهي تخلّص طابورها.',
          ),
        },
        {
          kind: 'table',
          caption: t(
            'Ask WHY data is held temporarily: speed mismatch (Buffering), reuse (Caching), or device queue overlap (Spooling).',
            'اسأل ليه بنخزّن مؤقتًا: فرق سرعة (Buffering)، ولا إعادة استخدام (Caching)، ولا طابور جهاز (Spooling).',
          ),
          headers: [
            t('Technique', 'التقنية'),
            t('Core Purpose', 'الوظيفة'),
            t('Example', 'مثال'),
          ],
          rows: [
            [t('**Buffering**', '**Buffering**'), t('Hold data **temporarily during transfer** to absorb speed/size mismatches', 'تخزين مؤقت **أثناء النقل** لعلاج فرق السرعة أو الحجم'), t('Network / disk transfer buffer', 'Buffer للشبكة أو القرص')],
            [t('**Caching**', '**Caching**'), t('Keep **parts of data in faster storage** for fast repeated access', 'تخزين **نسخة في مكان أسرع** لاستخدام متكرر'), t('RAM caching hot disk blocks', 'تخزين disk blocks في الـ RAM')],
            [t('**Spooling**', '**Spooling**'), t('**Overlap output of one job with input of other jobs**', '**تداخل output بتاع job مع input بتاع jobs تانية**'), t('Printer spool queue on disk', 'طابور الطابعة على الـ disk')],
          ],
        },
      ],
    },
    {
      kind: 'recap',
      items: [
        t(
          'One **specific device driver per controller** behind one **common kernel interface** — never one shared driver for all controllers.',
          'فيه **device driver خاص لكل controller** ورا **واجهة مشتركة واحدة** للـ kernel — مش driver واحد لكل الأجهزة.',
        ),
        t(
          '==Synchronous I/O== waits until completion (max 1 outstanding I/O); ==Asynchronous I/O== returns immediately so the CPU keeps working.',
          'الـ ==synchronous I/O== يستنى يخلص (طلب واحد بالكتير)؛ والـ ==asynchronous I/O== يرجع فورًا والـ CPU يكمّل شغله.',
        ),
        t(
          '==DMA== serves **high-speed** devices, moving blocks directly between buffer and RAM **without CPU intervention** and raising ==one interrupt per block==.',
          'الـ ==DMA== للأجهزة **السريعة**، بينقل blocks مباشرة بين الـ buffer والـ RAM **من غير تدخل الـ CPU** بـ ==interrupt واحد لكل block==.',
        ),
      ],
    },
  ],
  keyTerms: [
    { term: 'Device driver', definition: t('Device-specific software managing one controller behind a uniform kernel interface.', 'برنامج خاص بـ device controller واحد، ورا interface موحّدة للـ kernel.') },
    { term: 'Synchronous I/O', definition: t('I/O where control returns to the user program only upon completion.', 'طريقة I/O بيرجع فيها التحكم للبرنامج بعد ما النقل يخلص بس.') },
    { term: 'Asynchronous I/O', definition: t('I/O where control returns immediately without waiting for completion.', 'طريقة I/O بيرجع فيها التحكم فورًا من غير انتظار.') },
    { term: 'DMA', definition: t('Direct block transfer between device buffer and RAM for high-speed devices (one interrupt per block).', 'نقل blocks مباشرة بين الـ buffer والـ RAM للأجهزة السريعة بـ interrupt واحد لكل block.') },
    { term: 'Device-status table', definition: t('Table recording each I/O device’s type, address, state, and queued requests.', 'جدول بيسجّل نوع وعنوان وحالة وطابور كل جهاز I/O.') },
  ],
}
