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
    'Four core ideas that launch memory management: protecting processes with base & limit registers, knowing when addresses get bound, translating logical addresses via the MMU, and saving RAM with dynamic loading vs. dynamic linking.',
    '4 أفكار أساسية بنبدأ بيهم الـ Memory Management بأبسط صورة: حماية الـ processes بالـ base والـ limit، إمتى العناوين بتتثبّت (binding)، إزاي الـ MMU بتحوّل الـ logical لـ physical، والفرق بين dynamic loading و dynamic linking.',
  ),
  tldr: t(
    '**Base & limit** protect RAM with `base ≤ addr < base + limit` (`addr < base` traps immediately without checking limit). **Logical** (CPU) and **physical** (RAM) addresses differ **only in execution-time binding** (`physical = relocation + logical`). **Dynamic loading** loads routines only when called (no special OS support); **dynamic linking** shares one library copy at execution time via a **stub** (requires OS support).',
    '**Base & limit** بيحموا الـ RAM بشرط `base ≤ addr < base + limit` (لو `addr < base` يحصل trap فورًا من غير ما نبص على الـ limit). الـ **logical** (من الـ CPU) والـ **physical** (في الـ RAM) **بيختلفوا في الـ execution-time binding بس** (`physical = relocation + logical`). الـ **dynamic loading** بيحمّل الـ routine لما تتنادى بس (من غير دعم خاص من الـ OS)، والـ **dynamic linking** بيشارك نسخة واحدة من الـ library وقت التشغيل بـ **stub** (ومحتاج دعم الـ OS).',
  ),
  blocks: [
    {
      kind: 'lead',
      text: t(
        'A program must sit in **main memory (RAM)** to execute. Registers take 1 CPU clock, while RAM takes many cycles (causing a **stall**), so a fast **cache** sits in between — and hardware protection ensures no process ever corrupts another process or the OS.',
        'أي برنامج لازم يدخل الـ **RAM** عشان يشتغل. الـ registers سريعة جدًا (دورة واحدة)، أما الـ RAM أبطأ وبتعمل **stall** فبنحط **cache** سريعة في النص — والـ hardware بيحمي الـ memory عشان مفيش process تلمس غيرها أو تلمس الـ OS.',
      ),
    },

    part(
      t('1 · Base & Limit Registers (Hardware Protection)', '1 · حماية الـ RAM: الـ Base والـ Limit Registers'),
      t(
        'Imagine several processes sharing RAM at the same time. A buggy process must never read or overwrite its neighbor or the OS — so the CPU guards every user-mode memory access with two hardware registers.',
        'تخيّل إن عندك كذا process قاعدين في الـ RAM مع بعض، وكل واحدة ليها مساحة خاصة بيها. مينفعش process فيها bug تدخل على مساحة غيرها أو تعدّل في الـ OS — عشان كده الـ hardware بيحط حارسين على كل access:',
      ),
    ),
    {
      kind: 'cards',
      columns: 2,
      items: [
        {
          icon: 'shield',
          tone: 'cyan',
          title: 'Base & Limit Registers',
          body: t(
            '• **Base register:** smallest legal physical address (where the process starts).\n• **Limit register:** size/length of the legal range (NOT the end address!).\nTogether they isolate user processes from each other and from OS code/data.',
            '• **Base register:** بداية المساحة المسموحة للـ process.\n• **Limit register:** حجم (طول) المساحة المسموحة — مش عنوان النهاية!\nمع بعض بيحموا الـ processes من بعضها ومن إنها تعدّل في الـ OS.',
          ),
          chips: ['base = 300040', 'limit = 120900', 'allowed: [300040, 420940)'],
        },
        {
          icon: 'alert',
          tone: 'rose',
          title: 'Exact 2-Step Hardware Check',
          body: t(
            '1. Check **`address ≥ base`** — if false, **trap immediately** (hardware NEVER checks the limit!).\n2. Check **`address < base + limit`** (strictly `<`, not `≤`) — if false, **trap** to the OS.',
            '1. هل **`address ≥ base`**؟ لو لأ يحصل **trap فورًا** (الـ hardware مبيبصش على الـ limit أصلًا!).\n2. هل **`address < base + limit`** (أصغر من، مش `≤`)؟ لو لأ يحصل **trap** للـ OS.',
          ),
          chips: ['Step 1: ≥ base', 'Step 2: < base + limit', 'fail → trap'],
        },
      ],
    },
    {
      kind: 'trace',
      title: t('Worked check: base = 300040, limit = 120900 → end = 420940', 'مثال عملي سريع: base = 300040 و limit = 120900 ← النهاية 420940'),
      headers: [
        t('Requested address', 'العنوان المطلوب'),
        t('Check 1: ≥ 300040?', 'فحص 1: هل أكبر أو يساوي 300040؟'),
        t('Check 2: < 420940?', 'فحص 2: هل أقل من 420940؟'),
        t('Result', 'النتيجة'),
      ],
      rows: [
        {
          cells: [t('`300040` / `350000` / `420939`', '`300040` أو `350000` أو `420939`'), t('Yes ✓', 'أيوه ✓'), t('Yes ✓', 'أيوه ✓'), t('**Allowed** (from `300040` to `420939`)', '**مسموح** (من `300040` لحد `420939`)')],
          highlight: true,
        },
        {
          cells: [t('`300039`', '`300039`'), t('**No ✗**', '**لأ ✗**'), t('Not checked!', 'لا يُفحص أصلًا!'), t('**Immediate Trap** (below base)', '**Trap فورًا** (أقل من الـ base)')],
        },
        {
          cells: [t('`420940`', '`420940`'), t('Yes ✓', 'أيوه ✓'), t('**No ✗** (equal!)', '**لأ ✗** (بيساوي النهاية!)'), t('**Trap** (must be strictly `<`)', '**Trap** (الشرط `<` مش `≤`)')],
        },
      ],
    },

    part(
      t('2 · Address Binding (When Does a Relative Address Become Real RAM?)', '2 · الـ Address Binding: إمتى العنوان النسبي بيتحول لعنوان حقيقي؟'),
      t(
        'Programs waiting on disk sit in an **input queue**. Inside your code, a variable is just a distance from the start (e.g., byte `14`). **Binding** converts it into a real RAM address — and the key question is **when** that conversion happens.',
        'البرامج اللي مستنية على الـ disk في الـ **input queue** فيها عناوين نسبية (زي: المتغير على بُعد `14` byte من أول البرنامج). الـ **Binding** هو تحويل العنوان النسبي ده لعنوان حقيقي في الـ RAM — والسؤال المهم: التحويل بيحصل **إمتى**؟',
      ),
    ),
    {
      kind: 'flow',
      steps: [
        {
          icon: 'code',
          tone: 'violet',
          label: '1. Compile time',
          detail: t('Start address known up front → generates **absolute code**. If the start address changes, you must **recompile**.', 'المكان معروف من الأول ← يطلع **absolute code**. لو المكان اتغير لازم **recompile**.'),
        },
        {
          icon: 'package',
          tone: 'amber',
          label: '2. Load time',
          detail: t('Start unknown at compile time → generates **relocatable code**; addresses are fixed when loaded into RAM.', 'المكان مش معروف وقت الـ compile ← يطلع **relocatable code**، والعناوين بتتثبّت وقت التحميل.'),
        },
        {
          icon: 'cpu',
          tone: 'teal',
          label: '3. Execution time',
          detail: t('Delayed until run time via **MMU hardware** → the **ONLY** binding that lets a process **move in RAM while running**.', 'بيتأجل لوقت التشغيل عبر **MMU** ← **النوع الوحيد** اللي بيسمح للـ process **تتحرك في الـ RAM وهي شغالة**.'),
        },
      ],
    },

    part(
      t('3 · Logical vs. Physical Address & the MMU', '3 · العنوان المنطقي والفيزيائي ووحدة الـ MMU'),
      t(
        'In Part 1, addresses were already physical so hardware checked `base ≤ addr < base + limit`. With execution-time binding, the CPU starts every process at logical `0` (**logical address space** = all logical addresses a process generates; **physical address space** = all mapped RAM addresses). The **MMU (Memory-Management Unit)** checks `logical < limit` and adds the **relocation register** (= base) to adjust addresses at runtime and protect process spaces.',
        'في الجزء 1 كانت العناوين physical جاهزة فبنفحص `base ≤ addr < base + limit`. مع الـ execution-time binding الـ CPU بيبدأ كل process من `0` (**logical address space** = كل العناوين اللي الـ CPU بيولّدها، و **physical address space** = كل العناوين الحقيقية في الـ RAM)، ووحدة الـ **MMU** تفحص `logical < limit` وتجمع الـ **relocation register** (= base) لتعديل العنوان وقت التشغيل وحماية المساحات.',
      ),
    ),
    {
      kind: 'formula',
      title: t('MMU Dynamic Relocation (Check first, then add!)', 'قاعدة الـ MMU (قارن الأول وبعدين اجمع!)'),
      formulas: [
        {
          expr: '1) logical < limit   →   2) physical = relocation + logical',
          label: t('Example: `logical = 346`, `limit = 1000`, `relocation = 14000`', 'مثال: الـ CPU طلب `logical = 346`، ومعانا `limit = 1000` و `relocation = 14000`'),
          note: t('`346 < 1000` ✓ → `14000 + 346 = 14346`. CPU sent `346`, RAM accesses `14346`!', 'أولًا `346 < 1000` ✓ ← نجمع `14000 + 346 = 14346`. الـ CPU طلب `346` لكن الـ RAM فتحت `14346`!'),
        },
      ],
    },
    {
      kind: 'versus',
      left: { title: 'Logical (Virtual) Address', icon: 'cpu', tone: 'cyan', tagline: t('Generated by the CPU', 'الـ CPU بيولّده') },
      right: { title: 'Physical Address', icon: 'memory', tone: 'teal', tagline: t('Seen by RAM (computed by MMU)', 'الـ RAM بتشوفه (تحسبه الـ MMU)') },
      rows: [
        {
          aspect: t('Who uses it?', 'مين بيتعامل معاه؟'),
          left: t('**User programs** deal ONLY with logical addresses (relative to `0`) and never see real physical addresses.', '**برنامج المستخدم** بيتعامل مع الـ logical بس وعمره ما بيشوف الـ physical الحقيقي.'),
          right: t('**Memory hardware (RAM)** uses physical addresses to actually fetch and store data.', '**الـ RAM** بتستخدم الـ physical address عشان تقرا وتكتب فعليًا.'),
        },
        {
          aspect: t('Compile / Load binding', 'Compile / Load binding'),
          left: t('**Identical** to the physical address.', '**نفس** الـ physical address.'),
          right: t('**Identical** to the logical address.', '**نفس** الـ logical address.'),
        },
        {
          aspect: t('Execution-time binding', 'Execution-time binding'),
          left: t('**Differs** from physical address; translated dynamically on every reference.', '**مختلف** عن الـ physical وبيتترجم عند كل access.'),
          right: t('Computed by MMU: `relocation + logical` (protects process spaces alongside `limit`).', 'تحسبه الـ MMU بالجمع `relocation + logical` (ومع الـ `limit` بيحموا المساحة).'),
        },
      ],
      trap: t(
        'The **MMU** always maps **logical → physical** (never physical → logical), and user programs **never** handle physical addresses directly.',
        'الـ **MMU** دايمًا بتحوّل من **logical إلى physical** (مش العكس أبدًا)، وبرنامج المستخدم عمره ما يتعامل مع physical addresses.',
      ),
    },
    {
      kind: 'visual',
      id: 'address-binding-mmu',
      title: t('Interactive MMU relocation gate & binding stages', 'جرّب بوابة الـ MMU ومراحل الـ Binding بنفسك'),
    },

    part(
      t('4 · Dynamic Loading vs. Dynamic Linking', '4 · الفرق بين Dynamic Loading و Dynamic Linking'),
      t(
        'Both save RAM, but they solve two totally different problems: **Dynamic Loading** avoids loading functions you never call (e.g., 10 functions in a program, only 3 used), while **Dynamic Linking** lets 5 programs share **one single copy** of the same library (**shared libraries**).',
        'الاتنين بيوفروا RAM لكن كل واحد بيحل مشكلة مختلفة: تخيّل برنامج فيه 10 functions استخدمنا منهم 3 بس ← ده **Dynamic Loading** (متحمّلش اللي محدش ناداه). وتخيّل 5 برامج كلهم بيستخدموا نفس الـ library ← ده **Dynamic Linking** (كلهم يشاركوا نسخة واحدة اسمها **Shared Libraries**).',
      ),
    ),
    {
      kind: 'versus',
      left: { title: 'Dynamic Loading', icon: 'folder', tone: 'cyan', tagline: t('Load routines only when called', 'حمّل الـ routine لما تتنادى بس') },
      right: { title: 'Dynamic Linking (Shared Libraries)', icon: 'link', tone: 'violet', tagline: t('Link libraries at execution time', 'اربط الـ libraries وقت التشغيل') },
      rows: [
        {
          aspect: t('Main benefit', 'الميزة الأساسية'),
          left: t('An **unused routine is never loaded**, so a program executes without being completely loaded in RAM.', 'أي routine محدش ناداها **مبتتحمّلش خالص**، فالبرنامج يشتغل من غير ما يتحمّل كله في الـ RAM.'),
          right: t('Multiple processes share **one in-memory copy** (**shared libraries**), and library updates apply automatically.', 'كذا process يشاركوا **نسخة واحدة** (**shared libraries**)، وأي تحديث للـ library بيسمّع عند الكل.'),
        },
        {
          aspect: t('How it works', 'بتشتغل إزاي؟'),
          left: t('Routines stay on disk in relocatable format; caller checks if loaded before calling.', 'الـ routines على الـ disk بصيغة relocatable، وعند الاستدعاء نتأكد هل متحمّلة ولا نحمّلها.'),
          right: t('Linking is deferred until **execution time** via a small code snippet called a **stub** that locates the library and replaces itself with its address.', 'الربط بيتأجل لوقت الـ **execution** عبر حتة code صغيرة اسمها **stub** بتلاقي الـ library وتستبدل نفسها بعنوانها.'),
        },
        {
          aspect: t('OS support', 'دعم الـ OS'),
          left: t('**No special OS support required** (handled by program design).', '**مش محتاج دعم خاص من الـ OS** (بيتعمل في تصميم البرنامج).'),
          right: t('**Requires OS support** to safely map one shared library into multiple process address spaces.', '**محتاج دعم من الـ OS** عشان يربط نسخة واحدة بين كذا process بأمان.'),
        },
      ],
      trap: t(
        'Do not confuse **Dynamic Loading** with **Virtual Memory (Ch. 9)**: Dynamic loading lets a program run without loading unused routines; allowing a program **larger than physical memory** is the signature advantage of **Virtual Memory**!',
        'متلخبطش بين **Dynamic Loading** و **Virtual Memory (Ch. 9)**: الـ Dynamic Loading بيخلّي البرنامج يشتغل من غير ما يحمّل الـ routines اللي مش مستخدمة؛ لكن تشغيل برنامج **أكبر من حجم الـ RAM** هو ميزة الـ **Virtual Memory**!',
      ),
    },
    {
      kind: 'recap',
      items: [
        t('**Base + Limit:** check `addr ≥ base` first (trap immediately if false), then `addr < base + limit`.', '**Base + Limit:** افحص `addr ≥ base` الأول (لو لأ ← trap فورًا)، وبعدين `addr < base + limit`.'),
        t('**Binding:** Compile (`absolute`), Load (`relocatable`), Execution (`MMU` — lets process move while running, logical ≠ physical).', '**Binding:** في الـ Compile (`absolute`)، الـ Load (`relocatable`)، الـ Execution (`MMU` — الوحيد اللي ينقل الـ process وهي شغالة).'),
        t('**MMU** maps **logical (CPU) → physical (RAM)** via `relocation + logical`.', 'الـ **MMU** تحوّل من **logical (CPU) إلى physical (RAM)** بجمع `relocation + logical`.'),
        t('**Dynamic loading** = never load unused routines (no special OS support); **Dynamic linking** = share libraries at **execution time** via a **stub** (needs OS support).', '**Dynamic loading** = تحميل الـ routine عند الحاجة (بلا دعم خاص من الـ OS)؛ **Dynamic linking** = مشاركة الـ libraries وقت الـ **execution** بـ **stub** (محتاج الـ OS).'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Base & Limit registers', definition: t('Hardware register pair defining a process’s legal memory range (`base ≤ addr < base + limit`) for memory protection.', 'سجلّان في الـ hardware بيحددوا المساحة المسموحة للـ process (`base ≤ addr < base + limit`) لحماية الـ memory.') },
    { term: 'Logical address', definition: t('Address generated by the CPU (also called virtual address); user programs deal only with logical addresses.', 'العنوان اللي الـ CPU بيولّده (اسمه كمان virtual address)، وبرنامج المستخدم بيتعامل معاه هو بس.') },
    { term: 'Physical address', definition: t('Actual address seen by the memory unit to fetch and store data.', 'العنوان الحقيقي اللي الـ RAM بتتعامل معاه عشان تقرا وتكتب.') },
    { term: 'MMU', definition: t('Memory-Management Unit: hardware device that maps logical addresses to physical addresses at run time.', 'وحدة الـ hardware اللي بتحوّل العنوان من logical إلى physical وقت التشغيل.') },
    { term: 'Relocation register', definition: t('MMU register whose value is added to every logical address generated by a user process to produce the physical address.', 'register في الـ MMU بيتجمع على كل logical address عشان يطلع الـ physical address.') },
    { term: 'Dynamic loading', definition: t('Loading a routine into memory only when it is called so unused routines are never loaded.', 'تحميل الـ routine في الـ RAM لما تتنادى بس، فاللي محدش ناداها مبتتحمّلش.') },
    { term: 'Dynamic linking', definition: t('Postponing linking of system libraries until execution time using a stub; enables shared libraries.', 'تأجيل ربط الـ libraries لوقت التنفيذ باستخدام stub، وده أساس الـ shared libraries.') },
  ],
}
