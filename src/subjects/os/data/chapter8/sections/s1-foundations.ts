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
  summary: t('Before dividing RAM into partitions, segments, or pages, the CPU and MMU must isolate user processes with base/limit hardware checks and map logical addresses to physical addresses at the right stage.', 'قبل ما نقسّم الـ RAM لـ partitions أو segments أو pages، لازم الـ CPU والـ MMU يعزلوا الـ user processes بمقارنات الـ base/limit، ويحوّلوا الـ logical addresses لـ physical في الوقت الصح.'),
  tldr: t('**Base & limit** registers enforce `base ≤ addr < base + limit` (if `addr < base`, hardware traps immediately without checking the limit). **Logical** (CPU) and **physical** (MMU/RAM) addresses differ **only in execution-time binding**. **Dynamic loading** never loads unused routines; **dynamic linking** defers library linking to execution time via a **stub** (`shared libraries`).', 'الـ **Base & limit** registers بيفرضوا `base ≤ addr < base + limit` (لو `addr < base` يحصل trap على طول من غير ما نبص على الـ limit). الـ **logical** (من الـ CPU) والـ **physical** (اللي بيوصل للـ RAM) **بيختلفوا في الـ execution-time binding بس**. الـ **dynamic loading** مبيحمّلش routines محدش ناداها، والـ **dynamic linking** بيأجّل ربط الـ libraries لوقت الـ execution عن طريق **stub** (`shared libraries`).'),
  blocks: [
    {
      kind: 'lead',
      text: t('A program must be brought from disk into **main memory** and placed within a process to execute. Register access takes one CPU clock (or less), while main memory takes many cycles (causing a **stall**), so fast **cache** sits between them — and hardware **memory protection** keeps processes from touching each other or the OS.', 'البرنامج لازم ييجي من الـ disk للـ **main memory** ويبقى جوه process عشان يشتغل. الـ register بياخد CPU clock واحدة أو أقل، والـ main memory بتاخد cycles كتير (وده بيعمل **stall**)، فبنحط **cache** سريعة في النص. والـ hardware بيعمل **memory protection** عشان الـ processes متلمسش بعض ولا الـ OS.'),
    },

    part(
      t('Hardware protection: Base & Limit registers', 'حماية الـ hardware: الـ Base والـ Limit registers'),
      t('Many processes sit in RAM at the same time, and RAM does not know which byte belongs to whom. A process with a bug could overwrite another process or the OS. So the hardware checks every address in user mode. A **register** is a tiny, very fast storage inside the CPU, and a **trap** means the hardware stops the instruction and hands control to the OS.', 'في الـ RAM فيه كذا process في نفس الوقت، والـ RAM متعرفش كل byte بتاع مين. يعني process فيها bug ممكن تكتب فوق process تانية أو فوق الـ OS. عشان كده الـ hardware بيراجع كل عنوان في الـ user mode. الـ **register** مكان تخزين صغير وسريع جدًا جوه الـ CPU، والـ **trap** يعني الـ hardware يوقف الـ instruction ويسلّم الـ OS.'),
    ),
    {
      kind: 'cards',
      columns: 2,
      items: [
        {
          icon: 'shield',
          tone: 'cyan',
          title: 'Base & Limit Registers',
          body: t('The **base register** holds the smallest legal physical address; the **limit register** specifies the range (size) of legal addresses. Together they protect user processes from each other and from modifying OS code/data.', 'الـ **base register** فيه أصغر physical address مسموح، والـ **limit register** فيه حجم المساحة المسموحة. الاتنين مع بعض بيحموا الـ processes من بعضها ومن إنها تغيّر code أو data بتاعة الـ OS.'),
          chips: ['base = 300040', 'limit = 120900', 'range [300040, 420940)'],
        },
        {
          icon: 'alert',
          tone: 'rose',
          title: 'Two-Gate Hardware Check Order',
          body: t('Gate 1 tests **`address ≥ base`**. If false, hardware **traps immediately** to the OS monitor (addressing error) — it never checks the limit register. Gate 2 tests **`address < base + limit`** (strictly less than).', 'المقارنة الأولى **`address ≥ base`**. لو لأ، الـ hardware بيعمل **trap على طول** للـ OS (addressing error) ومبيبصش على الـ limit أصلًا. المقارنة التانية **`address < base + limit`** (أصغر من، مش أصغر من أو يساوي).'),
          chips: ['≥ base', '< base + limit', 'fail → trap'],
        },
      ],
    },

    part(
      t('Address binding: Compile time, Load time & Execution time', 'الـ address binding: وقت الـ compile والـ load والـ execution'),
      t('Your code uses names such as `total`. The compiler turns the name into a distance, like “14 bytes from the start of the program” (a **relocatable** address). To run, that must become a real place in RAM: if the program starts at `74000`, it is `74014` (an **absolute** address). **Binding** is this conversion, and the question is **when** it happens. Programs waiting on disk to be loaded form the **input queue**.', 'في الـ code بتكتب اسم زي `total`. الـ compiler بيحوّله لمسافة، زي "14 byte من أول البرنامج" (ده **relocatable** address). عشان البرنامج يشتغل لازم تبقى مكان حقيقي في الـ RAM: لو البرنامج بدأ عند `74000` يبقى `74014` (ده **absolute** address). التحويل ده هو الـ **binding**، والسؤال هو بيحصل **إمتى**. والبرامج اللي مستنية على الـ disk عشان تتحمّل اسمها **input queue**.'),
    ),
    {
      kind: 'flow',
      steps: [
        {
          icon: 'code',
          tone: 'violet',
          label: '1. Compile time',
          detail: t('Location known in advance → generates **absolute code**. Must recompile if starting address changes.', 'المكان معروف من الأول ← بيطلع **absolute code**. لو البداية اتغيرت لازم recompile.'),
        },
        {
          icon: 'package',
          tone: 'amber',
          label: '2. Load time',
          detail: t('Location unknown at compile time → generates **relocatable code**; bound when loaded into memory.', 'المكان مش معروف وقت الـ compile ← بيطلع **relocatable code**، والعناوين بتتثبت وقت التحميل في الـ memory.'),
        },
        {
          icon: 'cpu',
          tone: 'teal',
          label: '3. Execution time',
          detail: t('Binding delayed until run time via **MMU hardware** so a process can move during execution.', 'الـ binding بيتأجل لوقت التشغيل عن طريق الـ **MMU hardware**، فالـ process تقدر تتنقل وهي شغالة.'),
        },
      ],
    },

    part(
      t('Logical vs. Physical Address Space & the MMU', 'الـ logical والـ physical address space والـ MMU'),
      t('With execution-time binding, the program keeps using its own addresses starting from 0, wherever it really is in RAM. So there are two addresses for the same byte: the one the CPU sends and the one RAM receives. The **MMU** is the hardware between them. It first checks that the CPU’s address is smaller than the limit, then adds the start of the program, which is kept in the **relocation register**.', 'في الـ execution-time binding، البرنامج بيفضل يستخدم عناوينه هو من أول 0، مهما كان مكانه الحقيقي في الـ RAM. فبقى فيه عنوانين لنفس الـ byte: اللي الـ CPU بيبعته، واللي الـ RAM بتستلمه. الـ **MMU** هي الـ hardware اللي بينهم: بتتأكد الأول إن عنوان الـ CPU أصغر من الـ limit، وبعدين تجمع عليه بداية البرنامج، وهي متسجلة في الـ **relocation register**.'),
    ),
    {
      kind: 'versus',
      left: { title: 'Logical (Virtual) Address', icon: 'cpu', tone: 'cyan', tagline: t('Generated by the CPU', 'الـ CPU هو اللي بيولّده') },
      right: { title: 'Physical Address', icon: 'memory', tone: 'teal', tagline: t('Seen by the memory unit', 'الـ memory unit هي اللي بتشوفه') },
      rows: [
        {
          aspect: t('Who uses it?', 'مين بيستخدمه؟'),
          left: t('The **user program** deals exclusively with logical addresses (relative to 0) and never sees real physical addresses.', 'الـ **user program** بيتعامل مع الـ logical addresses بس (بتبدأ من 0) وعمره ما بيشوف الـ physical الحقيقي.'),
          right: t('The **memory hardware** uses physical addresses computed by the **MMU** to fetch and store data.', 'الـ **memory hardware** بيستخدم الـ physical addresses اللي الـ **MMU** حسبتها عشان يقرا ويكتب.'),
        },
        {
          aspect: t('Compile / Load binding', 'مع الـ compile / load binding'),
          left: t('**Identical** to the physical address.', '**نفس** الـ physical address.'),
          right: t('**Identical** to the logical address.', '**نفس** الـ logical address.'),
        },
        {
          aspect: t('Execution-time binding', 'مع الـ execution-time binding'),
          left: t('**Differs** from physical address; translated dynamically on every reference.', '**مختلف** عن الـ physical، وبيتترجم مع كل reference.'),
          right: t('Computed by MMU: `physical = relocation register + logical` (e.g., `14000 + 346 = 14346`).', 'الـ MMU بتحسبه: `physical = relocation register + logical` (مثال: `14000 + 346 = 14346`).'),
        },
      ],
      trap: t('The **MMU** maps **logical → physical** at run time — never physical → logical. And user programs **never** deal directly with physical addresses.', 'الـ **MMU** بتحوّل من **logical لـ physical** وقت التشغيل، مش العكس. والـ user programs **عمرها** ما بتتعامل مع physical addresses.'),
    },
    {
      kind: 'visual',
      id: 'address-binding-mmu',
      title: t('Interactive MMU relocation gate & binding stages', 'جرّب الـ MMU والـ binding stages'),
    },

    part(
      t('Dynamic Loading vs. Dynamic Linking', 'الـ dynamic loading والـ dynamic linking'),
      t('A **routine** is a function in the program, and **linking** means connecting your program to the library code it calls. Normally all routines are loaded and every program carries its own copy of the library (**static linking**). That wastes RAM in two ways: code that never runs, and repeated copies of the same library. Dynamic loading solves the first, dynamic linking solves the second.', 'الـ **routine** هي function في البرنامج، والـ **linking** هو إنك توصّل برنامجك بالـ library code اللي بيناديه. في العادي كل الـ routines بتتحمّل، وكل برنامج شايل نسخته من الـ library (**static linking**). وده بيضيّع RAM بطريقتين: code عمره ما بيشتغل، ونسخ متكررة من نفس الـ library. الـ dynamic loading بيحل الأولى، والـ dynamic linking بيحل التانية.'),
    ),
    {
      kind: 'versus',
      left: { title: 'Dynamic Loading', icon: 'folder', tone: 'cyan', tagline: t('Load routines only when called', 'حمّل الـ routine لما تتنادى بس') },
      right: { title: 'Dynamic Linking (Shared Libraries)', icon: 'link', tone: 'violet', tagline: t('Link system libraries at execution time', 'اربط الـ system libraries وقت الـ execution') },
      rows: [
        {
          aspect: t('Main advantage', 'الميزة الأساسية'),
          left: t('**Better memory utilization:** an **unused routine is never loaded**, so a program runs without being completely loaded in memory.', '**استغلال أحسن للـ memory:** الـ routine اللي محدش ناداها **مبتتحملش خالص**، فالبرنامج بيشتغل من غير ما يكون كله في الـ memory.'),
          right: t('Multiple processes share **one copy** of system libraries (**shared libraries**), and bug-fix library updates take effect automatically.', 'كذا process بيستخدموا **نسخة واحدة** من الـ system libraries (**shared libraries**)، ولما الـ library تتحدّث الكل بياخد النسخة الجديدة لوحده.'),
        },
        {
          aspect: t('Mechanism', 'بيشتغل إزاي'),
          left: t('All routines stay on disk in relocatable load format; caller checks if loaded before calling.', 'كل الـ routines على الـ disk بصيغة relocatable، واللي بينادي بيشوف الأول هي متحمّلة ولا لأ.'),
          right: t('A small code snippet called a **stub** locates the memory-resident library routine, replaces itself with its address, and executes it.', 'حتة code صغيرة اسمها **stub** بتلاقي مكان الـ library routine في الـ memory، وبتستبدل نفسها بعنوانها، وبتنفّذها.'),
        },
        {
          aspect: t('OS support', 'دعم الـ OS'),
          left: t('**No special OS support required** (implemented via program design; OS may offer helper libraries).', '**مش محتاج دعم خاص من الـ OS** (المبرمج هو اللي بيعمله، والـ OS ممكن يوفّر libraries تساعد).'),
          right: t('Requires **OS support** to check if the routine is in the process’s address space and map shared pages safely.', 'محتاج **دعم من الـ OS** عشان يشوف الـ routine موجودة في memory بتاعة process تانية ولا لأ، ويسمح بالمشاركة بأمان.'),
        },
      ],
    },
    {
      kind: 'recap',
      items: [
        t('**Base + Limit** hardware checks `address ≥ base` first (trap immediately if false), then `address < base + limit`.', 'الـ **Base + Limit** بيقارنوا `address ≥ base` الأول (ولو لأ يبقى trap على طول)، وبعدين `address < base + limit`.'),
        t('**Logical** = generated by CPU; **Physical** = computed by MMU / seen by RAM. They differ only under **execution-time binding**.', 'الـ **logical** الـ CPU بيولّده، والـ **physical** الـ MMU بتحسبه والـ RAM بتشوفه. بيختلفوا مع الـ **execution-time binding** بس.'),
        t('**Dynamic loading** never loads unused routines (no special OS support); **dynamic linking** defers library linking to **execution time** using a **stub** (**shared libraries**).', 'الـ **dynamic loading** مبيحمّلش اللي محدش ناداه (ومش محتاج دعم خاص من الـ OS). الـ **dynamic linking** بيأجّل ربط الـ libraries لوقت الـ **execution** باستخدام **stub** (**shared libraries**).'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Base & Limit registers', definition: t('Hardware register pair defining a process’s legal memory range (`base ≤ addr < base + limit`) for memory protection.', '2 registers بيحددوا المساحة المسموحة للـ process: `base ≤ addr < base + limit`.') },
    { term: 'Logical address', definition: t('Address generated by the CPU (also called virtual address); user programs deal only with logical addresses.', 'العنوان اللي الـ CPU بيولّده (اسمه كمان virtual address)، والبرنامج بيتعامل معاه هو بس.') },
    { term: 'Physical address', definition: t('Actual address seen by the memory unit to fetch and store data.', 'العنوان الفعلي اللي بيوصل للـ memory unit.') },
    { term: 'MMU', definition: t('Memory-Management Unit: hardware device that maps logical addresses to physical addresses at run time.', 'Memory-Management Unit: الـ hardware اللي بيحوّل الـ logical لـ physical وقت التشغيل.') },
    { term: 'Relocation register', definition: t('MMU register whose value is added to every logical address generated by a user process to produce the physical address.', 'register في الـ MMU بيتجمع على كل logical address فيطلع الـ physical.') },
    { term: 'Dynamic loading', definition: t('Loading a routine into memory only when it is called so unused routines are never loaded.', 'تحميل الـ routine لما تتنادى بس، فاللي محدش ناداها مبتتحملش.') },
    { term: 'Dynamic linking', definition: t('Postponing linking of system libraries until execution time using a stub; enables shared libraries.', 'تأجيل الـ linking بتاع الـ libraries لحد الـ execution time باستخدام stub، وده أساس الـ shared libraries.') },
  ],
}
