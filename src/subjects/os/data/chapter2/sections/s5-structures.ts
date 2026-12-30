import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

/** Chapter 2, Lesson 5: OS structures — simple, traditional UNIX, layered, microkernel, loadable modules, hybrid & mobile reference. */
export const structures: Section = {
  id: 'c2-structures',
  chapterId: 'chapter-2',
  order: 5,
  kicker: 'Lesson 05',
  title: 'Operating-System Structures',
  shortTitle: 'OS Structures',
  tldr: t(
    'Five OS structures: **Simple** (MS-DOS), **Layered** (==Layer 0 = hardware==, ==Layer N = user interface==; layers DO interact downward), **Microkernel** (user-space services via ==message passing==), **Loadable Modules** (dynamically loaded into a running kernel, no message passing), and **Hybrid** — ==Linux, Solaris, Windows, and Mac OS X are ALL hybrids==.',
    'خمس هياكل لتنظيم الـ OS: **Simple** (MS-DOS)، و**Layered** (==Layer 0 = hardware== و==Layer N = user interface==، والـ layers بتتعامل لتحت)، و**Microkernel** (خدمات في الـ user space عبر ==message passing==)، و**Loadable Modules** (تتحمّل والنظام شغّال بدون message passing)، و**Hybrid** — و==Linux و Solaris و Windows و Mac OS X كلهم hybrid==.',
  ),
  summary: t(
    'How five OS architectures trade speed against safety — traced by counting real mode crossings for one file read — plus why every major modern OS is a hybrid.',
    'إزاي الهياكل الخمسة للـ OS بتوازن بين السرعة والأمان — بتتبّع عدد مرات عبور الـ mode bit لقراءة ملف واحد — وليه كل الأنظمة الحديثة hybrid.',
  ),
  estimatedMinutes: 13,
  quizId: 'quiz-c2-structures',
  blocks: [
    part(
      t('The core trade-off: Simple & Traditional UNIX', 'المعادلة الأساسية: Simple و Traditional UNIX'),
      t(
        'A modern kernel has millions of lines of code. Suppose the **printer driver** hits a bug: does only the printer restart, or does your entire laptop blue-screen? Every OS structure answers **two questions**: *(1) Which parts run inside kernel mode (`0`) vs user mode (`1`)?* and *(2) How do parts talk to each other?* Running inside the kernel is **fast** (plain function calls), yet one bug can crash the whole machine; moving services to **user space** is **safer**, yet crossing the mode boundary costs extra time.',
        'الـ kernel الحديث فيه ملايين السطور. لو **driver الطابعة** فيه غلطة: هل الطابعة بس اللي تقف ولا اللابتوب كله يضرب شاشة زرقا؟ كل هيكل OS بيجاوب على **سؤالين**: *(1) أنهي أجزاء شغّالة في kernel mode (`0`) وأنهي في user mode (`1`)؟* و*(2) إزاي الأجزاء بتكلّم بعض؟* الشغل جوه الـ kernel **سريع** (نداء مباشر)، بس غلطة واحدة توقّع الجهاز كله؛ أما النقل للـ **user space** فـ **أأمن**، لكنه أغلى في الوقت.',
      ),
    ),
    {
      kind: 'cards',
      title: t('1 · Simple structure (MS-DOS) vs Traditional UNIX', '1 · الـ Simple Structure (MS-DOS) مقابل Traditional UNIX'),
      columns: 2,
      items: [
        {
          icon: 'boxes',
          tag: 'Simple Structure',
          title: 'MS-DOS (No well-defined structure)',
          body: t(
            'Started small and grew beyond its original scope — built for **most functionality in the least space**, **not divided into modules**. Levels are **not well separated**: user apps can bypass MS-DOS and call **ROM BIOS drivers** directly, leaving the whole machine unprotected.',
            'بدأ صغير وكبر عن حجمه الأصلي — اتبنى عشان يدّي **أكبر ميزات في أقل مساحة** ومش متقسّم modules. مستوياته **مش مفصولة كويس**، فتطبيقات المستخدم تقدر تنادي **ROM BIOS drivers** مباشرة، فأي غلطة توقّع الجهاز كله.',
          ),
          chips: ['MS-DOS', 'weak separation'],
          tone: 'rose',
        },
        {
          icon: 'terminal',
          tag: 'Beyond Simple',
          title: 'Traditional UNIX (One big protected kernel)',
          body: t(
            'Two separable parts: **system programs** (shells, compilers, libraries) and **one large kernel** holding file systems, CPU scheduling, I/O, and memory in a single level below the syscall interface — **beyond simple, yet not fully layered**.',
            'جزئين مفصولين: **system programs** (shells و compilers) و**kernel واحد كبير** شايل الملفات والجدولة والـ I/O والـ memory في مستوى واحد تحت الـ system-call interface — **أحسن من الـ simple، بس مش layered بالكامل**.',
          ),
          chips: ['2 parts', 'beyond simple'],
          tone: 'teal',
        },
      ],
    },

    part(
      t('2 · Layered approach & 3 · Microkernel', '2 · الـ Layered Approach و 3 · الـ Microkernel'),
      t(
        'To tame a giant monolithic kernel, engineers tried two clean ideas. The **layered approach** stacks the OS like building floors (`Layer 0` → `Layer N`) where every floor calls **only floors below it**. The **microkernel** strips the kernel down to the bare minimum (IPC, basic memory, CPU scheduling) and moves file systems and device drivers out into **user space**, where they talk strictly via ==message passing==.',
        'عشان نسيطر على ضخامة الـ kernel، المهندسين جرّبوا فكرتين. الـ **layered approach** بيرتّب الـ OS زي أدوار عمارة (`Layer 0` ← `Layer N`) بحيث كل دور ينادي **الأدوار اللي تحته بس**. والـ **microkernel** بيسيب الأساسيات بس في الـ kernel وينقل الـ file system والـ drivers برّه للـ **user space**، ويكلموا بعض حصريًا عبر ==message passing==.',
      ),
    ),
    {
      kind: 'layers',
      title: t('2 · Layered approach (Layer 0 … Layer N)', '2 · الـ Layered Approach (من Layer 0 إلى Layer N)'),
      axis: { top: 'Layer N (UI)', bottom: 'Layer 0 (HW)' },
      layers: [
        { label: 'Layer N — user interface', tone: 'amber', icon: 'user', detail: t('==Topmost / highest== (outermost) layer.', 'الطبقة ==العليا / الأخيرة (topmost / highest)==.') },
        { label: '⋮ Intermediate OS layers', tone: 'violet', detail: t('Each layer uses **only lower-level layers** — simplifies construction & debugging, though defining clean boundaries is hard and crossing layers adds overhead.', 'كل طبقة تستخدم **الطبقات اللي تحتها بس** — تسهل البناء والـ debugging، بس صعب ترسم حدودها وفيها overhead.') },
        { label: 'Layer 0 — hardware', tone: 'rose', icon: 'cpu', detail: t('==Bottom== (innermost) layer.', 'الطبقة ==السفلى (bottom)==.') },
      ],
      trap: t(
        'Lock in both rules: ==Bottom Layer (0) = hardware== and ==Topmost / Highest Layer (N) = user interface==. And layers **DO interact** (downward with lower layers) — any claim that layers “do not interact” is **false**!',
        'ثبّت القاعدتين دول: ==Layer 0 (تحت) = hardware== و==Layer N (فوق) = user interface==. والـ layers **بتتفاعل مع بعض** (لتحت مع الطبقات الأقل) — أي جملة تقول إنها «لا تتفاعل» **غلط**!',
      ),
    },
    {
      kind: 'layers',
      title: t('3 · Microkernel structure (Mach / Darwin)', '3 · الـ Microkernel (زي Mach و Darwin)'),
      layers: [
        { label: 'User mode (isolated services)', tone: 'amber', icon: 'user', chips: ['App', 'File System', 'Device Driver'], detail: t('Nonessential services run as normal user processes — a faulty driver cannot crash the kernel! (**More reliable, secure, easier to extend & port**.)', 'الخدمات غير الأساسية شغّالة كعمليات عادية في user mode — فلو driver وقع، الـ kernel مبيقعش! (**أكثر reliability وأمانًا وأسهل في التوسيع والنقل**.)') },
        { label: 'Message passing ⇅', tone: 'violet', icon: 'send', detail: t('User modules communicate via ==message passing== — the one drawback is **communication performance overhead**.', 'تتواصل عبر ==message passing== — والعيب الوحيد هو **performance overhead** في الرسائل.') },
        { label: 'Kernel mode — minimal microkernel', tone: 'cyan', icon: 'chip', chips: ['IPC', 'memory', 'CPU scheduling'] },
        { label: 'Hardware', tone: 'rose', icon: 'cpu' },
      ],
      trap: t(
        'Microkernel user services talk via ==message passing== (NOT shared memory) — trading **extra communication overhead** for **higher reliability, security, and extensibility**.',
        'خدمات الـ microkernel بتتكلم عبر ==message passing== (مش shared memory) — بتدفع **overhead في التواصل** مقابل **reliability وأمان وسهولة توسيع**.',
      ),
    },

    part(
      t('4 · Loadable Kernel Modules & 5 · Hybrid Systems', '4 · الـ Loadable Kernel Modules و 5 · الـ Hybrid Systems'),
      t(
        'What if you want the clean modularity of layers AND the speed of direct calls without microkernel message overhead? Modern kernels (**Linux, Solaris**) use **Loadable Kernel Modules (LKMs)**: an object-oriented core kernel where independent modules (drivers, file systems) are ==dynamically loaded into the running kernel== on demand, and **any module can call any other** directly! In practice, **almost every major real-world OS is a Hybrid** mixing multiple models.',
        'طب لو عايز تنظيم الـ layers + سرعة النداء المباشر من غير بطء رسائل الـ microkernel؟ الأنظمة الحديثة (**Linux و Solaris**) بتستخدم **Loadable Kernel Modules (LKMs)**: قلب kernel object-oriented تقدر تحمّل عليه modules (زي drivers أو file systems) ==ديناميكيًا والنظام شغّال==، و**أي module ينادي أي module تاني** مباشرة من غير message passing! وفي الواقع **كل الأنظمة الكبيرة الحديثة Hybrid** بتدمج أكتر من نموذج مع بعض.',
      ),
    ),
    {
      kind: 'cards',
      title: t('4 · Loadable Kernel Modules (LKMs) & 5 · Hybrid Systems', '4 · الـ Loadable Modules و 5 · الـ Hybrid Systems'),
      columns: 2,
      items: [
        {
          icon: 'puzzle',
          tag: '4 · Modules (LKM)',
          title: 'Loadable Kernel Modules (Linux, Solaris)',
          body: t(
            'Uses an **object-oriented approach**: core kernel + separate modules **dynamically loaded into the running kernel** as needed. **More flexible than layers** (any module calls any other) and **faster than microkernels** (known interfaces, **no message-passing overhead**).',
            'بأسلوب **object-oriented**: core kernel + modules منفصلة **تتحمّل ديناميكيًا جوه الـ kernel وهو شغّال**. **أمرن من الـ layers** (أي module ينادي أي module) و**أسرع من الـ microkernel** (بلا message passing).',
          ),
          chips: ['dynamically loadable', 'no message passing'],
          tone: 'cyan',
        },
        {
          icon: 'layers',
          tag: '5 · Hybrid Systems',
          title: 'Hybrid: Linux, Solaris, Windows & Mac OS X',
          body: t(
            'Combines multiple models for **performance, security, and usability**: **Linux & Solaris** = monolithic + loadable modules; **Windows** = mostly monolithic + microkernel subsystems; **Mac OS X** = layered/hybrid (Aqua + Cocoa over Mach + BSD + I/O Kit + kernel extensions).',
            'بيجمع أكتر من نموذج لتحقيق **الأداء والأمان وسهولة الاستخدام**: **Linux و Solaris** (monolithic + loadable modules)، **Windows** (أغلبه monolithic + microkernel)، و**Mac OS X** (hybrid + layered فوق Mach و BSD).',
          ),
          chips: ['Linux', 'Windows', 'Mac OS X', 'ALL hybrid'],
          tone: 'violet',
        },
      ],
      trap: t(
        'Two favorite traps: (1) Loadable kernel modules **CAN be loaded dynamically into a running OS** (claiming they “cannot be loaded into a running OS” is **false**!). (2) ==Linux, Solaris, Windows, and Mac OS X are ALL hybrid operating systems==.',
        'فخّين مشهورين: (1) الـ loadable kernel modules **تقدر تتحمّل ديناميكيًا والنظام شغّال** (فأي جملة تنفي ده **غلط**!). (2) ==Linux و Solaris و Windows و Mac OS X كلهم hybrid==.',
      ),
    },

    part(
      t('Comparing all five structures on one disk read', 'مقارنة الهياكل الخمسة على قراءة ملف واحد'),
      t(
        'Instead of memorizing vague adjectives, trace **Mona’s `cp` reading one block** across every design and count how many times execution crosses the **user ↔ kernel mode boundary** (ignoring hardware interrupts common to all):',
        'بدل ما تحفظ صفات نظرية، تتبّع **عملية قراءة block واحد في `cp`** على كل هيكل وعدّ كام مرة بنعدّي حد **الـ user ↔ kernel mode**:',
      ),
    ),
    {
      kind: 'trace',
      title: t('Worked trace: one file-block read across every OS structure', 'تتبّع عملي: قراءة block واحد عبر كل الهياكل (بفرض 1 µs لكل عبور)'),
      headers: [
        t('Structure', 'الهيكل'),
        t('Request Path & Crossings', 'مسار الطلب وعدد العبور'),
        t('If Driver Has a Bug', 'لو الـ driver فيه غلطة'),
        t('Example', 'مثال'),
      ],
      rows: [
        {
          cells: [
            t('**Simple**', '**Simple**'),
            t('App calls ROM BIOS directly — **`0` protected crossings**', 'البرنامج ينادي الـ ROM BIOS مباشرة — **`0` حماية**'),
            t('Whole machine unprotected', 'الجهاز كله مكشوف ومعرّض للانهيار'),
            t('**MS-DOS**'),
          ],
        },
        {
          cells: [
            t('**Traditional UNIX**', '**Traditional UNIX**'),
            t('App → kernel (FS → driver direct calls) → app — **`2` crossings**', 'App ← kernel (نداء مباشر) ← app — **`2` عبور**'),
            t('Driver runs in kernel mode (`0`) → crashes OS', 'الـ driver في kernel mode (`0`) ← يوقّع النظام'),
            t('Original UNIX', 'UNIX الأصلي'),
          ],
        },
        {
          cells: [
            t('**Layered**', '**Layered**'),
            t('App → Layer N → … → Layer 0 → back — **`2` crossings + layer hops**', 'يمشي عبر الأدوار لتحت ويرجع — **`2` عبور + قفزات بين الطبقات**'),
            t('Easier to debug/locate; still in kernel', 'سهل تلاقي الغلطة (debugging)، بس لسه في الـ kernel'),
            t('`Layer 0..N`'),
          ],
        },
        {
          highlight: true,
          cells: [
            t('**Microkernel**', '**Microkernel**'),
            t('App → FS → driver → FS → app = **4 messages = `8` crossings** (`4×` overhead!)', '4 رسائل عبر الـ kernel = **`8` عبور** (`4×` وقت أكتر!)'),
            t('Driver is in **user mode (`1`)** → **kernel survives!**', 'الـ driver في **user mode (`1`)** ← **الـ kernel يفضل سليم!**'),
            t('**Mach, Darwin**'),
          ],
        },
        {
          cells: [
            t('**Loadable Modules**', '**Loadable Modules**'),
            t('Loaded into kernel on demand; direct calls — **`2` crossings (no messages)**', 'يتحمّل في الـ kernel وقت الحاجة وبنداء مباشر — **`2` عبور فقط**'),
            t('Module runs in kernel space (`0`) → OS still at risk', 'الـ module شغّال في kernel space (`0`) ← نفس خطر الـ monolithic'),
            t('**Linux, Solaris**'),
          ],
        },
        {
          cells: [
            t('**Hybrid**', '**Hybrid**'),
            t('Combines monolithic speed + modular/microkernel flexibility', 'يجمع سرعة الـ monolithic + مرونة الـ modules والـ microkernel'),
            t('Balances performance, security, and usability', 'توازن عملي بين الأداء والأمان وسهولة الاستخدام'),
            t('**Linux, Windows, Mac OS X**'),
          ],
        },
      ],
    },
    {
      kind: 'visual',
      id: 'os-structure-explorer',
      title: t('Synthesis lab: interactive structure explorer (7 diagrams)', 'مختبر المراجعة: استكشف الـ 7 رسومات التفاعلية'),
      caption: t(
        'Now that you know every structure, step through the layer legality tester, microkernel message counter, and commercial OS diagrams.',
        'دلوقتي بعد ما فهمت كل هيكل، جرّب اختبار قانونية الـ layers وعدّاد رسائل الـ microkernel والرسومات الحقيقية.',
      ),
    },
    {
      kind: 'details',
      badge: 'Optional reference',
      title: t('Solaris 7 modules & Mobile OS stacks (iOS vs Android)', 'مرجع إضافي: الـ 7 modules في Solaris وتركيب iOS و Android'),
      blocks: [
        {
          kind: 'layers',
          title: t('Solaris modular approach (7 loadable modules)', 'الـ 7 modules في Solaris'),
          layers: [
            {
              label: '7 Loadable Solaris Modules',
              tone: 'cyan',
              icon: 'puzzle',
              chips: ['scheduling classes', 'file systems', 'loadable syscalls', 'executable formats', 'STREAMS', 'device/bus drivers', 'misc'],
            },
            { label: 'Core Solaris Kernel', tone: 'amber', icon: 'chip' },
          ],
        },
        {
          kind: 'versus',
          title: t('Mobile OS stacks: iOS vs Android', 'تركيب أنظمة الموبايل: iOS مقابل Android'),
          left: { title: 'iOS (Apple)', icon: 'phone', tone: 'cyan', tagline: t('Based on Mac OS X (Core OS · ARM)', 'مبني على Mac OS X (ARM)') },
          right: { title: 'Android (Google · Open Source)', icon: 'phone', tone: 'teal', tagline: t('Modified Linux kernel + power management', 'Linux kernel متعدّل + إدارة طاقة') },
          rows: [
            {
              aspect: t('Layers (top → bottom)', 'الطبقات (فوق ← تحت)'),
              left: t('**Cocoa Touch** → **Media Services** → **Core Services** → **Core OS**', '**Cocoa Touch** ← **Media Services** ← **Core Services** ← **Core OS**'),
              right: t('**App Framework** → **Libraries + Android Runtime (Core Libraries + Dalvik VM)** → **Linux kernel**', '**App Framework** ← **Libraries + Android Runtime (Core Libraries + Dalvik VM)** ← **Linux kernel**'),
            },
            {
              aspect: t('Apps & runtime', 'التطبيقات والـ runtime'),
              left: t('**Objective-C** + Cocoa Touch; cannot run Intel OS X apps natively', '**Objective-C** مع Cocoa Touch؛ لا يشغّل تطبيقات Intel OS X مباشرة'),
              right: t('**Java + Android API** → bytecode → **Dalvik VM** *(replaced by ART in modern Android; keep Dalvik for course definitions)*; SQLite, WebKit, OpenGL', '**Java + Android API** ← **Dalvik VM** *(اتبدّل لاحقًا بـ ART، بس التزم بـ Dalvik في تعريفات المنهج)*؛ مع SQLite و WebKit و OpenGL'),
            },
          ],
        },
      ],
    },
    {
      kind: 'recap',
      items: [
        t('Five OS structures: **Simple** (MS-DOS), **Layered** (0 = HW … N = UI), **Microkernel** (Mach), **Modules** (Linux/Solaris), **Hybrid**.', 'الهياكل الخمسة: **Simple** (MS-DOS)، **Layered** (0 = HW … N = UI)، **Microkernel** (Mach)، **Modules** (Linux/Solaris)، **Hybrid**.'),
        t('**Layered**: ==Layer 0 = hardware==, ==Layer N = user interface==, and layers **DO interact downward**.', '**Layered**: ==Layer 0 = hardware==، ==Layer N = user interface==، والـ layers **تتفاعل لتحت**.'),
        t('**Microkernel**: moves nonessential services to **user space** talking via ==message passing== (more reliable/secure, but communication overhead).', '**Microkernel**: الخدمات في **user space** عبر ==message passing== (أأمن وأسهل توسيعًا، بس فيه overhead في التواصل).'),
        t('**Loadable kernel modules**: **CAN be loaded dynamically into a running kernel** with direct calls (no message passing). **Linux, Solaris, Windows, and Mac OS X are ALL hybrids**.', '**Loadable modules**: **تتحمّل ديناميكيًا والنظام شغّال** بدون message passing. و**Linux و Solaris و Windows و Mac OS X كلهم hybrid**.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Layered approach', definition: t('OS stacked into levels interacting downward; Layer 0 = hardware, Layer N = user interface.', 'طبقات تتفاعل لتحت فقط؛ Layer 0 = hardware و Layer N = user interface.') },
    { term: 'Microkernel', definition: t('Minimal kernel moving nonessential services to user space communicating via message passing.', 'kernel مصغّر ينقل الخدمات غير الأساسية للـ user space عبر message passing.') },
    { term: 'Loadable kernel module', definition: t('Component dynamically loaded into a running kernel over known interfaces without message passing.', 'مكوّن يتحمّل ديناميكيًا جوه الـ kernel وهو شغّال عبر interfaces معروفة بدون message passing.') },
    { term: 'Hybrid system', definition: t('Modern OS combining multiple models (Linux, Solaris, Windows, Mac OS X).', 'نظام حديث يجمع أكتر من هيكل (Linux و Solaris و Windows و Mac OS X).') },
  ],
}
