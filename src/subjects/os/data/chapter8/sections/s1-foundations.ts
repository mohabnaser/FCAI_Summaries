import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

export const section1Foundations: Section = {
  id: 'c8-foundations',
  chapterId: 'chapter-8',
  order: 1,
  kicker: 'Lesson 01',
  title: 'Memory Foundations, Binding & Dynamic Linking',
  shortTitle: 'Foundations & Binding',
  estimatedMinutes: 15,
  quizId: 'quiz-c8-foundations',
  summary: t(
    'Before dividing RAM into partitions, segments, or pages, the CPU and MMU must isolate user processes with base/limit hardware checks and map logical addresses to physical addresses at the right stage.',
    'قبل تقسيم الذاكرة إلى قطاعات أو مقاطع أو صفحات، يجب أن يعزل المعالج ووحدة الـ MMU عمليات المستخدم عبر سجلّي `base` و `limit`، وأن تترجم العناوين المنطقية إلى فيزيائية في المرحلة المناسبة.',
  ),
  tldr: t(
    '**Base & limit** registers enforce `base ≤ addr < base + limit` (if `addr < base`, hardware traps immediately without checking the limit). **Logical** (CPU) and **physical** (MMU/RAM) addresses differ **only in execution-time binding**. **Dynamic loading** never loads unused routines; **dynamic linking** defers library linking to execution time via a **stub** (`shared libraries`).',
    'يفرض سجلّا **Base & Limit** النطاق `base ≤ addr < base + limit` (إذا كان `addr < base` يطلق العتاد `trap` فورًا دون فحص الـ limit). يختلف العنوان **المنطقي** (من الـ CPU) عن **الفيزيائي** (من الـ MMU) **فقط في ربط وقت التنفيذ**. **التحميل الديناميكي** لا يحمّل الدوال غير المستخدمة؛ و**الربط الديناميكي** يؤجّل ربط المكتبات لوقت التنفيذ عبر **stub** (`shared libraries`).',
  ),
  blocks: [
    {
      kind: 'lead',
      text: t(
        'A program must be brought from disk into **main memory** and placed within a process to execute. Register access takes one CPU clock (or less), while main memory takes many cycles (causing a **stall**), so fast **cache** sits between them — and hardware **memory protection** keeps processes from touching each other or the OS.',
        'لا يعمل أي برنامج إلا بعد نقله من القرص إلى **الذاكرة الرئيسية** داخل عملية. الوصول للسجلّات يستغرق دورة معالج واحدة أو أقل، بينما تسبب الذاكرة الرئيسية تأخيرًا (**stall**)، لذلك يقف الـ **cache** بينهما — وتضمن **حماية الذاكرة** عزل العمليات ونظام التشغيل.',
      ),
    },

    part(
      t('Hardware protection: Base & Limit registers', 'حماية العتاد: سجلّا الـ Base والـ Limit'),
      t(
        'Every memory access generated in user mode is verified by hardware comparators before touching physical RAM.',
        'كل وصول للذاكرة في وضع المستخدم يُفحص بدوائر مقارنة في العتاد قبل لمس الذاكرة الفيزيائية.',
      ),
    ),
    {
      kind: 'cards',
      columns: 2,
      items: [
        {
          icon: 'shield',
          tone: 'cyan',
          title: 'Base (Relocation) & Limit Registers',
          body: t(
            'The **base register** holds the smallest legal physical address; the **limit register** specifies the range (size) of legal addresses. Together they protect user processes from each other and from modifying OS code/data.',
            'يحمل سجل **base** أصغر عنوان فيزيائي مسموح، ويحدّد سجل **limit** طول النطاق القانوني. معًا يحميان عمليات المستخدم من بعضها ومن تعديل كود وبيانات نظام التشغيل.',
          ),
          chips: ['base = 300040', 'limit = 120900', 'range [300040, 420940)'],
        },
        {
          icon: 'alert',
          tone: 'rose',
          title: 'Two-Gate Hardware Check Order',
          body: t(
            'Gate 1 tests **`address ≥ base`**. If false, hardware **traps immediately** to the OS monitor (addressing error) — it never checks the limit register. Gate 2 tests **`address < base + limit`** (strictly less than).',
            'البوابة الأولى تفحص **`address ≥ base`**؛ فإذا فشلت تطلق **`trap` فوريًا** ولا تنتقل لفحص الـ limit أصلًا. البوابة الثانية تفحص **`address < base + limit`** (أصغر تمامًا).',
          ),
          chips: ['≥ base', '< base + limit', 'fail → trap'],
        },
      ],
    },

    part(
      t('Address binding: Compile time, Load time & Execution time', 'ربط العناوين: وقت الترجمة، التحميل، والتنفيذ'),
      t(
        'Programs waiting on disk form an **input queue**. Symbolic source addresses become relocatable addresses in the compiler, then absolute physical addresses at one of three binding times.',
        'تنتظر البرامج على القرص في **input queue**. تتحول العناوين الرمزية في الكود إلى عناوين قابلة للنقل بعد الترجمة، ثم إلى عناوين مطلقة في إحدى ثلاث مراحل.',
      ),
    ),
    {
      kind: 'flow',
      steps: [
        {
          icon: 'code',
          tone: 'violet',
          label: '1. Compile time',
          detail: t('Location known in advance → generates **absolute code**. Must recompile if starting address changes.', 'الموقع معروف مسبقًا ← ينتج **absolute code**. أي تغيير في البداية يتطلب إعادة ترجمة.'),
        },
        {
          icon: 'package',
          tone: 'amber',
          label: '2. Load time',
          detail: t('Location unknown at compile time → generates **relocatable code**; bound when loaded into memory.', 'الموقع مجهول عند الترجمة ← ينتج **relocatable code** ويُربط عند التحميل.'),
        },
        {
          icon: 'cpu',
          tone: 'teal',
          label: '3. Execution time',
          detail: t('Binding delayed until run time via **MMU hardware** so a process can move during execution.', 'يتأجل الربط للحظة التشغيل عبر عتاد **MMU** ما يسمح بنقل العملية أثناء التنفيذ.'),
        },
      ],
    },

    part(
      t('Logical vs. Physical Address Space & the MMU', 'فضاء العناوين المنطقي مقابل الفيزيائي ووحدة الـ MMU'),
      t(
        'Separating what the CPU generates from what RAM sees is central to all modern memory management.',
        'الفصل بين ما يولّده المعالج وما تراه الذاكرة الفيزيائية هو حجر الأساس في كل أنظمة إدارة الذاكرة الحديثة.',
      ),
    ),
    {
      kind: 'versus',
      left: { title: 'Logical (Virtual) Address', icon: 'cpu', tone: 'cyan', tagline: t('Generated by the CPU', 'يولّده المعالج (CPU)') },
      right: { title: 'Physical Address', icon: 'memory', tone: 'teal', tagline: t('Seen by the memory unit', 'تراه وحدة الذاكرة (RAM)') },
      rows: [
        {
          aspect: t('Who uses it?', 'من يتعامل معه؟'),
          left: t('The **user program** deals exclusively with logical addresses (relative to 0) and never sees real physical addresses.', '**برنامج المستخدم** يتعامل مع العناوين المنطقية فقط (نسبةً للصفر) ولا يرى العنوان الفيزيائي الحقيقي أبدًا.'),
          right: t('The **memory hardware** uses physical addresses computed by the **MMU** to fetch and store data.', '**عتاد الذاكرة** يستخدم العناوين الفيزيائية التي تحسبها وحدة **MMU** للقراءة والكتابة.'),
        },
        {
          aspect: t('Compile / Load binding', 'ربط الترجمة / التحميل'),
          left: t('**Identical** to the physical address.', '**متطابق** مع العنوان الفيزيائي.'),
          right: t('**Identical** to the logical address.', '**متطابق** مع العنوان المنطقي.'),
        },
        {
          aspect: t('Execution-time binding', 'ربط وقت التنفيذ'),
          left: t('**Differs** from physical address; translated dynamically on every reference.', '**يختلف** عن العنوان الفيزيائي ويُترجم لحظيًا عند كل مرجع.'),
          right: t('Computed by MMU: `physical = relocation register + logical` (e.g., `14000 + 346 = 14346`).', 'تحسبه الـ MMU بالمعادلة `physical = relocation + logical` (مثال: `14000 + 346 = 14346`).'),
        },
      ],
      trap: t(
        'The **MMU** maps **logical → physical** at run time — never physical → logical. And user programs **never** deal directly with physical addresses.',
        'وحدة **MMU** تترجم من **منطقي إلى فيزيائي** وقت التشغيل (وليس العكس)، وبرنامج المستخدم **لا** يتعامل أبدًا مع العناوين الفيزيائية.',
      ),
    },
    {
      kind: 'visual',
      id: 'address-binding-mmu',
      title: t('Interactive MMU relocation gate & binding stages', 'بوابة الـ MMU التفاعلية ومراحل ربط العناوين'),
    },

    part(
      t('Dynamic Loading vs. Dynamic Linking', 'التحميل الديناميكي مقابل الربط الديناميكي'),
      t(
        'Both postpone work until execution time, but they solve two completely different problems.',
        'كلاهما يؤجّل العمل إلى وقت التنفيذ، لكن كلًا منهما يحل مشكلة مختلفة تمامًا.',
      ),
    ),
    {
      kind: 'versus',
      left: { title: 'Dynamic Loading', icon: 'folder', tone: 'cyan', tagline: t('Load routines only when called', 'تحميل الدوال عند استدعائها فقط') },
      right: { title: 'Dynamic Linking (Shared Libraries)', icon: 'link', tone: 'violet', tagline: t('Link system libraries at execution time', 'ربط مكتبات النظام وقت التشغيل') },
      rows: [
        {
          aspect: t('Main advantage', 'الميزة الأساسية'),
          left: t('**Better memory utilization:** an **unused routine is never loaded**, so a program runs without being completely loaded in memory.', '**استغلال أفضل للذاكرة:** الدالة غير المستخدمة **لا تُحمَّل أبدًا**، فيعمل البرنامج دون تحميله بالكامل في الذاكرة.'),
          right: t('Multiple processes share **one copy** of system libraries (**shared libraries**), and bug-fix library updates take effect automatically.', 'تتشارك عدة عمليات **نسخة واحدة** من مكتبات النظام (**shared libraries**)، وتُحدَّث المكتبات تلقائيًا دون إعادة ربط.'),
        },
        {
          aspect: t('Mechanism', 'آلية التنفيذ'),
          left: t('All routines stay on disk in relocatable load format; caller checks if loaded before calling.', 'تبقى كل الدوال على القرص بصيغة `relocatable` ويُفحص وجودها عند الاستدعاء.'),
          right: t('A small code snippet called a **stub** locates the memory-resident library routine, replaces itself with its address, and executes it.', 'قطعة كود صغيرة تُسمى **stub** تحدّد موقع الدالة في الذاكرة ثم تستبدل نفسها بعنوانها وتنفّذها.'),
        },
        {
          aspect: t('OS support', 'دعم نظام التشغيل'),
          left: t('**No special OS support required** (implemented via program design; OS may offer helper libraries).', '**لا يتطلب دعمًا خاصًا من نظام التشغيل** (يُنفَّذ بتصميم البرنامج وقد تساعد مكتبات النظام).'),
          right: t('Requires **OS support** to check if the routine is in the process’s address space and map shared pages safely.', 'يتطلب **دعمًا من نظام التشغيل** للتحقق من صلاحية الوصول وربط المكتبة المشتركة.'),
        },
      ],
    },
    {
      kind: 'recap',
      items: [
        t('**Base + Limit** hardware checks `address ≥ base` first (trap immediately if false), then `address < base + limit`.', 'عتاد **Base + Limit** يفحص `address ≥ base` أولًا (`trap` فوري عند الفشل)، ثم `address < base + limit`.'),
        t('**Logical** = generated by CPU; **Physical** = computed by MMU / seen by RAM. They differ only under **execution-time binding**.', '**المنطقي** يولّده المعالج، و**الفيزيائي** تحسبه الـ MMU وتراه الذاكرة؛ ويختلفان فقط في **execution-time binding**.'),
        t('**Dynamic loading** never loads unused routines (no special OS support); **dynamic linking** defers library linking to **execution time** using a **stub** (**shared libraries**).', '**Dynamic loading** لا يحمّل الدوال غير المستخدمة؛ و **Dynamic linking** يؤجّل ربط المكتبات لوقت **التنفيذ** عبر **stub** (**shared libraries**).'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Base & Limit registers', definition: t('Hardware register pair defining a process’s legal memory range (`base ≤ addr < base + limit`) for memory protection.', 'زوج سجلّات في العتاد يحدّد نطاق الذاكرة المسموح للعملية لحماية الذاكرة.') },
    { term: 'Logical address', definition: t('Address generated by the CPU (also called virtual address); user programs deal only with logical addresses.', 'العنوان الذي يولّده المعالج (يُسمى أيضًا العنوان الافتراضي) ويتعامل معه برنامج المستخدم فقط.') },
    { term: 'Physical address', definition: t('Actual address seen by the memory unit to fetch and store data.', 'العنوان الفعلي الذي تراه وحدة الذاكرة لقراءة وتخزين البيانات.') },
    { term: 'MMU', definition: t('Memory-Management Unit: hardware device that maps logical addresses to physical addresses at run time.', 'وحدة إدارة الذاكرة: جهاز عتادي يترجم العناوين المنطقية إلى فيزيائية وقت التشغيل.') },
    { term: 'Relocation register', definition: t('MMU register whose value is added to every logical address generated by a user process to produce the physical address.', 'سجل في الـ MMU تُضاف قيمته إلى كل عنوان منطقي لإنتاج العنوان الفيزيائي.') },
    { term: 'Dynamic loading', definition: t('Loading a routine into memory only when it is called so unused routines are never loaded.', 'تحميل الدالة في الذاكرة عند استدعائها فقط حتى لا تُحمَّل الدوال غير المستخدمة.') },
    { term: 'Dynamic linking', definition: t('Postponing linking of system libraries until execution time using a stub; enables shared libraries.', 'تأجيل ربط مكتبات النظام حتى وقت التنفيذ باستخدام `stub`، وهو أساس المكتبات المشتركة.') },
  ],
}
