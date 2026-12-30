import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

/** Chapter 2, Lesson 6: debugging (core vs crash dump), OS generation (SYSGEN), and system boot. */
export const debugBoot: Section = {
  id: 'c2-debug-boot',
  chapterId: 'chapter-2',
  order: 6,
  kicker: 'Lesson 06',
  title: 'Debugging, SYSGEN & System Boot',
  shortTitle: 'Debugging & Boot',
  tldr: t(
    '**Core dump** captures failed **process** memory; **crash dump** captures **kernel** memory. **SYSGEN** configures and builds a hardware-specific, more efficient kernel once, whereas ==system boot== loads and starts the OS at every power-on via the ==bootstrap loader== in **ROM/EEPROM** (never RAM).',
    'الـ **core dump** يحفظ memory الـ **process** اللي وقعت؛ والـ **crash dump** يحفظ memory الـ **kernel**. والـ **SYSGEN** يظبط ويبني kernel أكفأ للـ hardware مرة واحدة، أما الـ ==system boot== فيحمّل الـ OS ويشغّله عند كل تشغيل عبر ==bootstrap loader== في **ROM/EEPROM** (مش RAM أبدًا).',
  ),
  summary: t(
    'How to distinguish core dump from crash dump, how SYSGEN builds a hardware-specific kernel vs how System Boot loads it at power-on, and how one-step vs two-step (GRUB) booting works.',
    'الفرق السريع بين الـ core dump والـ crash dump، والفرق بين الـ SYSGEN (بناء kernel للجهاز) والـ System Boot (تحميله وتشغيله)، وإزاي الـ boot بيشتغل على خطوة أو خطوتين (GRUB).',
  ),
  estimatedMinutes: 9,
  quizId: 'quiz-c2-debug-boot',
  crossRefQuestionIds: [
    's2-system-boot',
    's2-bootstrap-mcq',
    's2-bootstrap-fill',
    'c1-bootstrap-ram-tf',
    'c1-bootstrap-locate-tf',
  ],
  blocks: [
    part(
      t('SYSGEN vs System Boot: the calendar test', 'الـ SYSGEN مقابل الـ System Boot: اختبار النتيجة'),
      t(
        'Picture a university server on a **calendar**. In **September**, the brand-new server arrives with its exact CPU, RAM size, and disk controllers → **SYSGEN (System Generation)** reads that specific hardware configuration and **builds a custom, more efficient kernel** ONCE. Every **morning at 9 AM** when you press the power button → **System Boot** uses the tiny **bootstrap loader** in ROM/EEPROM to **load that kernel into RAM and start it**!',
        'تخيّل سيرفر الجامعة على **التقويم**. في **سبتمبر**، السيرفر الجديد وصل بمواصفاته الدقيقة (الـ CPU وحجم الـ RAM وأجهزته) ← برنامج **SYSGEN (System Generation)** يقرا تفاصيل الـ hardware دي و**يبني kernel مخصّص وأكفأ للجهاز** مرة واحدة. وبعدها **كل يوم الصبح الساعة 9** لما تدوس زرار الباور ← **System Boot** يستخدم الـ **bootstrap loader** اللي في ROM/EEPROM عشان **يحمّل الـ kernel في الـ RAM ويشغّله**!',
      ),
    ),
    {
      kind: 'definition',
      term: 'SYSGEN (Operating System Generation)',
      definition: t(
        'A program that obtains information concerning the ==specific hardware configuration== of a computer site (CPU, memory, devices, options) to configure and build a **system-specific, more efficient kernel** than one general-purpose kernel.',
        'برنامج بيجمع معلومات عن ==المواصفات الدقيقة للـ hardware== في الجهاز (CPU وmemory وأجهزة وoptions) عشان يبني **kernel مخصوص وأكفأ** من kernel واحد عام لكل الأجهزة.',
      ),
    },
    {
      kind: 'versus',
      title: t('SYSGEN vs System Boot', 'الـ SYSGEN مقابل الـ System Boot'),
      left: { title: 'SYSGEN (System Generation)', icon: 'settings', tone: 'amber', tagline: t('Configure & **build** a tuned kernel', 'يظبط و**يبني** kernel مخصّص') },
      right: { title: 'System Boot', icon: 'power', tone: 'cyan', tagline: t('==Load & start== the OS in RAM', '==يحمّل ويشغّل== الـ OS في الـ RAM') },
      rows: [
        {
          aspect: t('Core action', 'الوظيفة الأساسية'),
          left: t('Reads specific **hardware configuration** → generates **more efficient** system-specific kernel code', 'يقرا **مواصفات الـ hardware** ← يبني كود kernel **أكفأ** للجهاز ده'),
          right: t('==Starts the computer by loading the kernel into main memory== and starting execution', '==يبدأ تشغيل الجهاز بتحميل الـ kernel في الـ main memory== وتشغيله'),
        },
        {
          aspect: t('When it happens', 'بيحصل إمتى؟'),
          left: t('Once during setup / when hardware changes', 'مرة واحدة وقت التنزيل أو لما تغيّر هاردوير'),
          right: t('Every single power-on or reboot', 'كل مرة تفتح الجهاز أو تعمل restart'),
        },
      ],
      trap: t(
        'Never mix them up: **SYSGEN = configure & build** a hardware-specific kernel; ==System Boot = load & start== the OS at power-on!',
        'أوعى تخلطهم: **SYSGEN = يظبط ويبني** kernel للـ hardware؛ أما ==System Boot = يحمّل ويشغّل== النظام عند فتح الجهاز!',
      ),
    },

    part(
      t('The System Boot sequence (ROM / EEPROM & GRUB)', 'خطوات الـ System Boot (ROM / EEPROM و GRUB)'),
      t(
        'Remember from Chapter 1: when power turns on, RAM is completely blank, so the CPU always jumps to **one fixed memory location** inside **nonvolatile firmware ROM/EEPROM**. There sits the **bootstrap loader** — a tiny piece of code whose job is to **locate the kernel, load it into main memory, and start it**. Because ROM is small and hard to rewrite, large systems use a **two-step boot**: ROM loads a fixed **boot block** from disk, which then loads a full menu loader like **GRUB**.',
        'افتكر من شابتر 1: أول ما الكهربا تيجي الـ RAM فاضية تمامًا، فالـ CPU بيبدأ دايمًا من **عنوان ثابت واحد** جوه **firmware ROM/EEPROM** مبيتمسحش. وهناك قاعد الـ **bootstrap loader** — حتة كود صغيرة شغلتها **تلاقي الـ kernel وتحمّله في الـ RAM وتشغّله**. ولأن الـ ROM صغيرة وصعب تتعدل، الأنظمة الكبيرة بتعمل **boot على خطوتين**: الـ ROM يحمّل **boot block** من مكان ثابت على الـ disk، وهو اللي يحمّل loader كامل زي **GRUB**.',
      ),
    ),
    {
      kind: 'visual',
      id: 'boot-sequence',
      title: t('Interactive boot sequence: 1-step ROM vs 2-step GRUB', 'محاكي الـ boot: خطوة واحدة من ROM مقابل خطوتين مع GRUB'),
      caption: t(
        'Compare one-step ROM booting against two-step disk boot-block booting, then pick a kernel from the GRUB menu.',
        'قارن الـ boot على خطوة واحدة مع الـ boot على خطوتين، واختار kernel من قائمة GRUB.',
      ),
    },
    {
      kind: 'cards',
      columns: 2,
      items: [
        {
          icon: 'chip',
          tag: 'ROM / EEPROM · Never RAM',
          title: 'Bootstrap loader / program',
          body: t(
            'Small firmware code stored in **ROM or EEPROM** (**never** volatile RAM) at a **fixed memory location** that ==locates the kernel, loads it into main memory, and starts it==.',
            'كود صغير في **ROM أو EEPROM** (**مستحيل** في الـ RAM) عند **عنوان ثابت**، شغلته ==يلاقي الـ kernel ويحمّله في الـ RAM ويشغّله==.',
          ),
          chips: ['ROM / EEPROM', 'loads kernel'],
          tone: 'cyan',
        },
        {
          icon: 'disk',
          tag: 'Two-step Boot',
          title: 'Boot block & GRUB',
          body: t(
            'ROM loads a fixed **boot block** on disk, which loads the full loader — e.g., **GRUB**, letting you choose the kernel from **multiple disks, versions, and options**.',
            'الـ ROM يحمّل **boot block** ثابت من الـ disk، وهو يحمّل الـ loader الكامل زي **GRUB** اللي يخليك تختار الـ kernel من **كذا disk و version و options**.',
          ),
          chips: ['boot block', 'GRUB'],
          tone: 'violet',
        },
      ],
      trap: t(
        'Terminology bridge: Chapter 1 calls it the **bootstrap program** (in ROM/EPROM firmware — exact name used in classic definitions), while Chapter 2 calls it the **bootstrap loader** (in ROM/EEPROM). Both refer to the same initial firmware code — and it **NEVER** lives in RAM!',
        'جسر المصطلحات: شابتر 1 بيسمّيه **bootstrap program** (في ROM/EPROM)، وشابتر 2 بيسمّيه **bootstrap loader** (في ROM/EEPROM). الاتنين نفس الكود الأوّلي في الـ firmware — و**مستحيل** يكون متخزن في الـ RAM!',
      ),
    },

    part(
      t('Debugging: Core Dump vs Crash Dump', 'الـ Debugging: الفرق بين Core Dump و Crash Dump'),
      t(
        'When Mona’s `cp` program crashes (an **application failure**), everything else keeps working, and the OS saves a snapshot of **`cp`’s memory** — a **core dump**. If a faulty kernel driver takes down the **entire operating system**, the OS saves a snapshot of **kernel memory** — a **crash dump**.',
        'لو برنامج `cp` بتاع Mona وقع (**application failure**)، باقي الجهاز شغّال عادي والـ OS يحفظ صورة من **memory بتاعة `cp` بس** — ده **core dump**. أما لو driver معطوب وقّع **الـ OS كله**، فالجهاز يحفظ صورة من **memory الـ kernel** — وده **crash dump**.',
      ),
    ),
    {
      kind: 'table',
      caption: t('Error artifacts: just ask WHO crashed — an application or the OS kernel?', 'ملفات الأعطال: اسأل سؤال واحد بس — مين اللي وقع، تطبيق ولا الـ kernel؟'),
      headers: [
        t('Artifact', 'الملف'),
        t('Who Failed?', 'مين اللي وقع؟'),
        t('What It Saves', 'بيحفظ إيه؟'),
      ],
      rows: [
        [t('**Log files**', '**Log files**'), t('Ongoing errors during operation', 'أخطاء مستمرة أثناء التشغيل'), t('Error records generated by the OS', 'سجلات الأخطاء اللي الـ OS بيكتبها')],
        [t('**Core dump**', '**Core dump**'), t('An **application / process**', '**تطبيق / process**'), t('==Memory of the failed process==', '==memory الـ process اللي وقعت==')],
        [t('**Crash dump**', '**Crash dump**'), t('The **operating system (kernel)**', '**الـ OS / الـ kernel نفسه**'), t('==Kernel memory==', '==memory الـ kernel==')],
      ],
      trap: t(
        'Never swap the two dumps: ==Core dump = process memory== (application crash), ==Crash dump = kernel memory== (OS crash).',
        'أوعى تبدّل بينهم: ==Core dump = memory الـ process== (تطبيق وقع)، و==Crash dump = memory الـ kernel== (النظام نفسه وقع).',
      ),
    },
    {
      kind: 'details',
      badge: 'Optional reference',
      title: t('Performance tuning tools (Bottlenecks, top, Trace listings & Profiling)', 'مرجع إضافي: تحسين الأداء (Bottlenecks و top و Trace listings و Profiling)'),
      blocks: [
        {
          kind: 'cards',
          columns: 2,
          items: [
            {
              icon: 'gauge',
              tag: 'Monitoring',
              title: 'Bottlenecks & live metrics',
              body: t(
                '**Performance tuning** improves speed by removing **bottlenecks**; the OS displays live behavior via tools like **`top`** (UNIX/Linux) or **Windows Task Manager**.',
                'الـ **performance tuning** بيحسّن السرعة بإزالة الـ **bottlenecks**، والنظام يعرض الأداء لحظيًا بـ **`top`** أو **Windows Task Manager**.',
              ),
              tone: 'teal',
            },
            {
              icon: 'trending',
              tag: 'Analysis',
              title: 'Trace listings & Profiling',
              body: t(
                '**Trace listings** record system events for later inspection; **profiling** periodically samples the **instruction pointer** to find statistical hotspots.',
                'الـ **trace listings** تسجّل أحداث النظام لتحليلها لاحقًا؛ والـ **profiling** ياخد عينات دورية من الـ **instruction pointer** عشان يعرف الوقت بيضيع فين.',
              ),
              tone: 'amber',
            },
          ],
        },
      ],
    },
    {
      kind: 'recap',
      items: [
        t('**SYSGEN (System Generation)** reads specific hardware configuration once to build a **more efficient, system-specific kernel**.', 'الـ **SYSGEN (System Generation)** يقرا مواصفات الـ hardware مرة واحدة ويبني **kernel مخصّص وأكفأ**.'),
        t('==System Boot== starts the computer by loading the kernel into RAM via the **bootstrap program / loader** in **ROM/EEPROM** (never RAM!).', 'الـ ==system boot== يحمّل الـ kernel في الـ RAM ويشغّله عبر **bootstrap program / loader** في **ROM/EEPROM** (مش RAM أبدًا!).'),
        t('Two-step boot: **ROM** → fixed disk **boot block** → full loader like **GRUB** (multiple disks, kernel versions, options).', 'الـ boot على خطوتين: **ROM** ← **boot block** ثابت على الـ disk ← loader كامل زي **GRUB**.'),
        t('**Core dump** = failed **process** memory; **Crash dump** = **kernel** memory on OS failure.', 'الـ **core dump** = memory الـ **process**؛ والـ **crash dump** = memory الـ **kernel**.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'SYSGEN', definition: t('System Generation program that reads specific hardware config to build a tuned, more efficient kernel.', 'برنامج يقرأ مواصفات الـ hardware ويبني kernel مخصّص وأكفأ للجهاز.') },
    { term: 'Bootstrap loader', definition: t('Small ROM/EEPROM code (bootstrap program) that locates the kernel, loads it into RAM, and starts it.', 'كود صغير في ROM/EEPROM يلاقي الـ kernel ويحمّله في الـ RAM ويشغّله.') },
    { term: 'GRUB', definition: t('Common bootstrap loader letting you choose a kernel across multiple disks, versions, and options.', 'bootstrap loader مشهور يخليك تختار الـ kernel من كذا disk و version و options.') },
    { term: 'Core dump', definition: t('File capturing the memory of a failed application process.', 'ملف يحفظ memory الـ process لما تطبيق يقع.') },
    { term: 'Crash dump', definition: t('File containing kernel memory captured after an operating-system failure.', 'ملف يحفظ memory الـ kernel لما نظام التشغيل يقع.') },
  ],
}
