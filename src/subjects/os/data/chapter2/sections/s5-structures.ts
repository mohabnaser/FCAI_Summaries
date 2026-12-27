import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

/** Chapter 2, Lesson 5: OS structures — simple, UNIX, layered, microkernel, loadable modules, hybrid (Mac OS X, iOS, Android). */
export const structures: Section = {
  id: 'c2-structures',
  chapterId: 'chapter-2',
  order: 5,
  kicker: 'Lesson 05',
  title: 'Operating-System Structures',
  shortTitle: 'OS Structures',
  tldr: t('Five OS structures: **Simple** (MS-DOS), **Layered** (==Layer 0 = hardware==, ==Layer N = user interface==; layers interact downward), **Microkernel** (user-space services via ==message passing==), **Loadable Kernel Modules** (dynamically loaded, no message passing), and **Hybrid** — ==Linux, Solaris, Windows, and Mac OS X are ALL hybrids==.', '5 طرق لتنظيم الـ OS: **Simple** (MS-DOS)، و **Layered** (==Layer 0 = hardware== و==Layer N = user interface==، وكل layer بتتعامل مع اللي تحتها)، و **Microkernel** (الخدمات في الـ user space وبتتكلم بـ ==message passing==)، و **Loadable Kernel Modules** (بتتحمّل والنظام شغّال ومن غير message passing)، و **Hybrid**. و==Linux و Solaris و Windows و Mac OS X كلهم hybrid==.'),
  summary: t('How large operating systems partition complexity into components: simple, traditional UNIX, layered, microkernel, loadable kernel modules, and modern hybrid/mobile architectures.', 'أنظمة التشغيل الكبيرة متنظمة من جوه إزاي: simple، والـ UNIX القديم، و layered، و microkernel، و loadable modules، والـ hybrid والموبايل.'),
  estimatedMinutes: 17,
  quizId: 'quiz-c2-structures',
  blocks: [
    part(
      t('Five ways to structure an OS', '5 طرق لتنظيم الـ OS'),
      t('An OS is a huge program, so its parts must be organized. The structure answers two questions: which parts run inside the kernel, and how do the parts talk to each other? Code in the kernel is fast to call but an error there can crash everything; code in **user space** is safer, but reaching it costs more time. Five classic structures answer this differently.', 'الـ OS برنامج ضخم، فأجزاؤه لازم تبقى منظمة. الـ structure بيجاوب على سؤالين: أنهي أجزاء جوه الـ kernel؟ والأجزاء بتكلّم بعضها إزاي؟ الـ code اللي جوه الـ kernel الوصول له سريع، بس غلطة فيه ممكن توقّع كل حاجة. واللي في الـ **user space** أأمن، بس الوصول له بياخد وقت أطول. وفيه 5 structures مشهورة، كل واحد بيجاوب بطريقة.'),
    ),
    {
      kind: 'visual',
      id: 'os-structure-explorer',
      title: t('Interactive structure explorer (7 diagrams)', 'اتفرج على الـ structures (7 رسومات)'),
      caption: t('Switch tabs to inspect MS-DOS, UNIX, Layered, Microkernel, Solaris Modules, Mac OS X, and iOS/Android.', 'بدّل بين MS-DOS و UNIX و Layered و Microkernel و Solaris و Mac OS X و iOS/Android.'),
    },
    {
      kind: 'cards',
      title: t('Simple structure: MS-DOS vs traditional UNIX', 'الـ simple structure: MS-DOS، والـ UNIX القديم'),
      columns: 2,
      items: [
        {
          icon: 'boxes',
          tag: 'Simple',
          title: 'MS-DOS',
          body: t('Started small and grew beyond its original scope — built for **most functionality in the least space**; not divided into modules. Levels (`application` → `resident system` → `MS-DOS drivers` → `ROM BIOS drivers`) are **not well separated**, so both apps and resident system programs can call ROM BIOS drivers directly.', 'معمول عشان يدّي **أكبر عدد features في أقل مساحة**، ومش متقسم modules. مستوياته (`application` → `resident system` → `MS-DOS drivers` → `ROM BIOS drivers`) **مش مفصولة كويس**، فالـ applications والـ resident system programs يقدروا ينادوا الـ ROM BIOS drivers مباشرة.'),
          tone: 'rose',
        },
        {
          icon: 'terminal',
          tag: 'Beyond simple',
          title: 'Traditional UNIX',
          body: t('Limited by hardware; **two separable parts**: **systems programs** (`shells, compilers, libraries`) and **the kernel** (everything below the syscall interface and above hardware: terminal/character I/O, file system/block I/O, CPU scheduling, paging & virtual memory in one level) — **beyond simple, not fully layered**.', 'كان محدود بالـ hardware، ومتقسم **جزئين**: **systems programs** (shells و compilers و libraries) و **الـ kernel** (كل حاجة تحت الـ system-call interface وفوق الـ hardware في مستوى واحد). **أحسن من الـ simple بس مش layered بالكامل**.'),
          tone: 'teal',
        },
      ],
    },

    part(
      t('Layered approach & microkernel', 'الـ layered والـ microkernel'),
      t('Both designs try to control complexity. The **layered** design stacks the OS like floors, and each floor may use only the floors below it. The **microkernel** design keeps only the most necessary parts in the kernel and moves the rest to user space as normal programs. Those programs cannot call each other directly, so they send messages (**message passing**).', 'الاتنين بيحاولوا يبسّطوا الموضوع. الـ **layered** بيرتّب الـ OS زي أدوار العمارة، وكل دور يستخدم اللي تحته بس. والـ **microkernel** بيسيب أهم حاجات بس في الـ kernel، وينقل الباقي للـ user space كبرامج عادية. والبرامج دي متقدرش تنادي بعض مباشرة، فبتبعت رسايل (**message passing**).'),
    ),
    {
      kind: 'layers',
      title: t('Layered approach (Layer 0 … Layer N)', 'الـ layered approach (Layer 0 … Layer N)'),
      axis: { top: 'Layer N (UI)', bottom: 'Layer 0 (HW)' },
      layers: [
        { label: 'Layer N — user interface', tone: 'amber', icon: 'user', detail: t('==Highest / topmost== (outermost) layer.', 'الـ layer ==اللي فوق خالص (outermost)==.') },
        { label: '⋮', tone: 'violet', detail: t('Intermediate OS layers.', 'layers في النص.') },
        { label: 'Layer 1', tone: 'cyan', detail: t('Uses **only Layer 0**.', 'بتستخدم **Layer 0 بس**.') },
        { label: 'Layer 0 — hardware', tone: 'rose', icon: 'cpu', detail: t('==Bottom== (central) layer.', 'الـ layer ==اللي تحت خالص==.') },
      ],
      caption: t('Each layer is built on top of lower layers and **interacts downward** by calling functions and services of **only lower-level layers**.', 'كل layer مبنية فوق اللي تحتها، و**بتتعامل معاها**، وبتستخدم functions وخدمات **الـ layers اللي تحتها بس**.'),
      trap: t('Two key layered-approach facts: ==Bottom Layer (0) = hardware== and ==Topmost / Highest Layer (N) = user interface==; layers **DO interact** (each layer calls lower layers — claims that layers do not interact are false).', 'معلومتين مهمين: ==Layer 0 (تحت) = hardware== و==Layer N (فوق) = user interface==. والـ layers **بتتعامل مع بعضها** لتحت (لو حد قال إنها مبتتعاملش يبقى غلط).'),
    },
    {
      kind: 'compare',
      left: {
        title: 'Layered benefits',
        points: [
          t('**Simplicity of construction and debugging** — each layer is verified using only lower layers.', '**سهل يتبني ويتعمله debugging**: كل layer بتتجرب على أساس إن اللي تحتها سليم.'),
        ],
      },
      right: {
        title: 'Layered trade-offs',
        points: [
          t('**Difficult to cleanly define** layer boundaries (avoiding circular dependencies).', '**صعب نحدد الـ layers** ومين فوق مين.'),
          t('**Performance overhead** as a request passes across multiple layers.', '**Performance overhead**: الطلب بيعدّي على كذا layer.'),
        ],
      },
    },
    {
      kind: 'layers',
      title: t('Microkernel structure', 'الـ microkernel'),
      layers: [
        { label: 'User mode', tone: 'amber', icon: 'user', chips: ['Application Program', 'File System', 'Device Driver'], detail: t('Moves nonessential components out of the kernel into user space.', 'بينقل الحاجات اللي مش أساسية من الـ kernel للـ user space.') },
        { label: 'Message passing ⇅', tone: 'violet', icon: 'send', detail: t('User modules talk via ==message passing==.', 'الـ user modules بتكلّم بعض بـ ==message passing==.') },
        { label: 'Kernel mode — microkernel', tone: 'cyan', icon: 'chip', chips: ['Interprocess Communication', 'memory management', 'CPU scheduling'] },
        { label: 'Hardware', tone: 'rose', icon: 'cpu' },
      ],
      caption: t('**Mach** is a classic microkernel; **Mac OS X kernel (Darwin)** is partly based on Mach.', '**Mach** مثال مشهور، والـ kernel بتاع **Mac OS X (Darwin)** مبني جزئيًا عليه.'),
      trap: t('Microkernel user modules communicate via ==message passing== — NOT shared memory.', 'الـ modules في الـ microkernel بتكلّم بعض بـ ==message passing==، مش shared memory.'),
    },
    {
      kind: 'compare',
      left: {
        title: 'Microkernel benefits',
        points: [
          t('**Easier to extend** a microkernel.', '**أسهل نزوّد عليه**.'),
          t('**Easier to port** the OS to new architectures.', '**أسهل ننقل الـ OS (port)** لـ architecture جديدة.'),
          t('**More reliable** (less code runs in kernel mode).', '**أكثر reliability**، لأن الـ code اللي في الـ kernel mode أقل.'),
          t('**More secure**.', '**أكثر أمانًا (secure)**.'),
        ],
      },
      right: {
        title: 'Microkernel detriment',
        points: [
          t('**Performance overhead** of user-space to kernel-space communication.', '**Performance overhead** بسبب الكلام الكتير بين الـ user space والـ kernel space.'),
        ],
      },
    },

    part(
      t('Loadable kernel modules', 'الـ loadable kernel modules'),
      t('Layers are organized but strict, and a microkernel is safe but slow because of messages. Modules try to take the good side of both. A **module** is a part of the kernel that can be added while the system is running, for example a driver when you plug in a new device. It works inside the kernel, so it is called directly. Most modern OSs (**Linux, Solaris**) use **loadable kernel modules**.', 'الـ layers منظمة بس مقيّدة، والـ microkernel آمن بس بطيء بسبب الرسايل. الـ modules بتحاول تاخد الحلو من الاتنين. الـ **module** جزء من الـ kernel ينفع يتضاف والنظام شغّال، زي driver لما توصّل جهاز جديد. وهو بيشتغل جوه الـ kernel، فبنناديه مباشرة. معظم الأنظمة الحديثة (**Linux و Solaris**) بتستخدم **loadable kernel modules**.'),
    ),
    {
      kind: 'cards',
      columns: 4,
      items: [
        { icon: 'boxes', title: 'Object-oriented', body: t('Uses an **OO approach**.', 'بيستخدم **object-oriented approach**.'), tone: 'cyan' },
        { icon: 'puzzle', title: 'More flexible than layers', body: t('Each component is separate and **any module can call any other module**.', 'كل جزء منفصل، و**أي module يقدر ينادي أي module تاني**.'), tone: 'violet' },
        { icon: 'zap', title: 'Faster than microkernels', body: t('Talks over **known interfaces** with **no message-passing overhead**.', 'بيتكلموا من خلال **interfaces معروفة** و**من غير message passing**.'), tone: 'teal' },
        { icon: 'plus', title: 'Loadable as needed', body: t('==Dynamically loadable within the running kernel==.', '==بتتحمّل جوه الـ kernel والنظام شغّال (dynamically loadable)==.'), tone: 'amber' },
      ],
      trap: t('Loadable kernel modules **CAN be loaded dynamically into a running kernel** — any claim that kernel modules cannot be loaded into a running OS is false.', 'الـ loadable kernel modules **بتتحمّل جوه الـ kernel والنظام شغّال**. أي جملة بتقول إنها مينفعش تتحمّل وقت التشغيل يبقى غلط.'),
    },
    {
      kind: 'details',
      title: t('Solaris modular approach: 7 modules around the core kernel', 'Solaris: 7 modules حوالين الـ core kernel'),
      badge: 'Reference',
      blocks: [
        {
          kind: 'layers',
          caption: t('All seven independent modules attach directly to the central **core Solaris kernel** over defined interfaces.', 'الـ 7 modules كلهم متوصلين مباشرة بالـ **core Solaris kernel** من خلال interfaces معروفة.'),
          layers: [
            {
              label: '7 Loadable Solaris Modules',
              tone: 'cyan',
              icon: 'puzzle',
              detail: t('Each plugs into the core dynamically as needed.', 'كل module بيتركّب على الـ core لما نحتاجه.'),
              chips: [
                'scheduling classes',
                'file systems',
                'loadable system calls',
                'executable formats',
                'STREAMS modules',
                'device and bus drivers',
                'miscellaneous modules',
              ],
            },
            {
              label: 'Core Solaris Kernel',
              tone: 'amber',
              icon: 'chip',
              detail: t('Central hub connecting every surrounding module.', 'الـ core اللي في النص وموصّل كل الـ modules.'),
            },
          ],
        },
      ],
    },

    part(
      t('Hybrid & mobile systems', 'الـ hybrid والموبايل'),
      t('Each pure structure is good at one thing and weak at another. **Most modern operating systems are not one pure model**: a **hybrid** combines several to get performance, security and usability together. **Monolithic** means that the whole kernel runs as one large program in one address space, which is fast.', 'كل structure لوحده قوي في حاجة وضعيف في حاجة. عشان كده **معظم الأنظمة الحديثة مش نموذج واحد صافي**: الـ **hybrid** بيجمع كذا واحد عشان ياخد السرعة والأمان وسهولة الاستخدام مع بعض. و **monolithic** يعني الـ kernel كله برنامج واحد كبير في address space واحد، وده سريع.'),
    ),
    {
      kind: 'cards',
      columns: 3,
      items: [
        {
          icon: 'terminal',
          tag: 'Monolithic + modular',
          title: 'Linux & Solaris',
          body: t('Kernel in kernel address space (**monolithic**) + **loadable modules** for dynamic functionality.', 'الـ kernel في address space واحد (**monolithic**) ومعاه **loadable modules** بتزوّد functions والنظام شغّال.'),
          tone: 'teal',
        },
        {
          icon: 'monitor',
          tag: 'Monolithic + microkernel',
          title: 'Windows',
          body: t('**Mostly monolithic** + **microkernel** for different subsystem personalities.', '**معظمه monolithic** ومعاه **microkernel** لـ subsystem personalities مختلفة.'),
          tone: 'cyan',
        },
        {
          icon: 'laptop',
          tag: 'Hybrid + layered',
          title: 'Apple Mac OS X',
          body: t('**Aqua** GUI → app environments (**Java, Cocoa, Quicktime, BSD**) → kernel (**Mach** + **BSD** + **I/O kit** + loadable **kernel extensions**).', '**Aqua** GUI، تحتها application environments (**Java و Cocoa و Quicktime و BSD**)، وتحتها الـ kernel (**Mach** و **BSD** و **I/O kit** و **kernel extensions**).'),
          tone: 'violet',
        },
      ],
      trap: t('==Linux, Solaris, Windows, and Mac OS X are ALL hybrid operating systems== — modern production OSs combine structures rather than sticking to one pure design.', '==Linux و Solaris و Windows و Mac OS X كلهم hybrid==. معظم الأنظمة الحديثة بتجمع أكتر من model.'),
    },
    {
      kind: 'versus',
      title: t('Mobile OS stacks: iOS vs Android', 'أنظمة الموبايل: iOS و Android'),
      left: { title: 'iOS', icon: 'phone', tone: 'cyan', tagline: t('Apple (iPhone & iPad)', 'من Apple (iPhone و iPad)') },
      right: { title: 'Android', icon: 'phone', tone: 'teal', tagline: t('Open Handset Alliance (Google) · Open Source', 'من Open Handset Alliance (Google) · open source') },
      rows: [
        {
          aspect: t('Kernel base', 'الـ kernel'),
          left: t('Based on **Mac OS X** (**Core OS**); cannot run OS X apps natively (**ARM vs Intel**)', 'مبني على **Mac OS X** (**Core OS**)، ومبيشغّلش برامج OS X مباشرة (**ARM و Intel** مختلفين)'),
          right: t('Modified **Linux kernel** (process, memory, device-driver + **power management**)', '**Linux kernel متعدّل** (process و memory و drivers، ومعاهم **power management**)'),
        },
        {
          aspect: t('Stack (top → bottom)', 'الـ stack من فوق لتحت'),
          left: t('`Cocoa Touch → Media Services → Core Services → Core OS`', 'بالترتيب: `Cocoa Touch → Media Services → Core Services → Core OS`'),
          right: t('`Application Framework → Libraries + Android Runtime (Core Libraries + Dalvik VM) → Linux kernel`', 'بالترتيب: `Application Framework → Libraries + Android Runtime (Core Libraries + Dalvik VM) → Linux kernel`'),
        },
        {
          aspect: t('Apps & services', 'الـ apps والخدمات'),
          left: t('**Objective-C** + Cocoa Touch; **Media Services** (graphics, audio, video); **Core Services** (cloud, databases)', '**Objective-C** مع Cocoa Touch، و **Media Services** (graphics و audio و video)، و **Core Services** (cloud و databases)'),
          right: t('**Java + Android API** → compiled to **Java bytecode** → translated to executable for **Dalvik VM** (+ **Core Libraries**); Libraries: **webkit**, **SQLite**, multimedia, **openGL**, **surface manager**, smaller **libc**', '**Java + Android API** ← بيتحوّل **Java bytecode** ← وبعدين executable للـ **Dalvik VM** (ومعاه **Core Libraries**). والـ libraries: **webkit** و **SQLite** و multimedia و **openGL** و **surface manager** و **libc** أصغر'),
        },
      ],
      verdict: t('Android uses a stack similar to iOS: app framework on top, services/runtime in the middle, kernel at the bottom.', 'الـ stack بتاع Android شبه iOS: فوق الـ app framework، وفي النص الخدمات والـ runtime، وتحت الـ kernel.'),
    },
    {
      kind: 'table',
      caption: t('Five structures at a glance', 'الـ 5 structures في جدول'),
      headers: [
        t('Structure', 'الـ structure'),
        t('Core idea', 'الفكرة'),
        t('Example', 'مثال'),
        t('Trade-off', 'الميزة / العيب'),
      ],
      rows: [
        [t('Simple', 'Simple'), t('Most features in least space; weak separation', 'أكبر features في أقل مساحة، والفصل ضعيف'), t('MS-DOS'), t('Small & fast / fragile', 'صغير وسريع / أي غلطة توقّعه')],
        [t('Traditional UNIX', 'UNIX القديم'), t('System programs + one large kernel', 'system programs و kernel واحد كبير'), t('Original UNIX', 'أول UNIX'), t('Beyond simple, not fully layered', 'أحسن من الـ simple، ومش layered بالكامل')],
        [t('Layered', 'Layered'), t('Each layer uses only lower layers (0 = HW, N = UI)', 'كل layer بتستخدم اللي تحتها بس (0 = HW و N = UI)'), t('Layer 0 … N'), t('Easy debugging / hard boundaries & overhead', 'debugging سهل / تحديد الـ layers صعب و overhead')],
        [t('Microkernel', 'Microkernel'), t('Minimal kernel + user-space services via messages', 'kernel صغير، والخدمات في الـ user space بالرسايل'), t('Mach, Darwin'), t('Extensible, secure / comm overhead', 'سهل تزوّد عليه وآمن / overhead في التواصل')],
        [t('Modules', 'Modules'), t('Core + dynamically loadable modules', 'core و modules بتتحمّل والنظام شغّال'), t('Linux, Solaris'), t('More flexible than layers, faster than microkernel', 'أمرن من الـ layers وأسرع من الـ microkernel')],
        [t('Hybrid', 'Hybrid'), t('Combines multiple models', 'بيجمع أكتر من model'), t('Linux, Windows, Mac OS X'), t('Balances speed, security, usability', 'توازن بين السرعة والأمان والسهولة')],
      ],
    },
    {
      kind: 'recap',
      items: [
        t('Five structures: Simple (MS-DOS), Layered (0 = HW … N = UI), Microkernel (Mach), Modules (Linux/Solaris), Hybrid.', 'الـ 5 structures: Simple (MS-DOS)، و Layered (0 = HW … N = UI)، و Microkernel (Mach)، و Modules (Linux/Solaris)، و Hybrid.'),
        t('Traditional UNIX = systems programs + one big kernel (“beyond simple, not fully layered”).', 'الـ UNIX القديم = systems programs + kernel واحد كبير (أحسن من الـ simple ومش layered بالكامل).'),
        t('Microkernel: user-space services talking via **message passing** (reliable/secure/portable, but communication overhead).', 'الـ microkernel: خدمات في الـ user space بتتكلم بـ **message passing** (reliable و secure و portable، بس فيه overhead في التواصل).'),
        t('Loadable kernel modules use an OO approach, load dynamically as needed, allow any module to call another, and avoid message-passing overhead.', 'الـ loadable kernel modules بتستخدم OO approach وبتتحمّل والنظام شغّال، من غير overhead الـ message passing.'),
        t('**All four are hybrids**: Linux/Solaris, Windows, Mac OS X; Android runtime = **Core Libraries + Dalvik VM**.', '**كلهم hybrid**: Linux و Solaris و Windows و Mac OS X. والـ Android runtime فيه **Core Libraries + Dalvik VM**.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Layered approach', definition: t('OS levels interacting downward using only lower layers; 0 = hardware, N = UI.', 'layers كل واحدة بتستخدم اللي تحتها بس؛ 0 للـ hardware و N للـ UI.') },
    { term: 'Microkernel', definition: t('Minimal kernel with user-space services communicating via message passing.', 'kernel صغير، والخدمات في الـ user space بتتكلم بـ message passing.') },
    { term: 'Loadable kernel module', definition: t('Separate component loaded dynamically into the kernel over known interfaces.', 'جزء منفصل بيتحمّل جوه الـ kernel والنظام شغّال، من خلال interfaces معروفة.') },
    { term: 'Hybrid system', definition: t('OS combining structures (Linux, Solaris, Windows, Mac OS X).', 'نظام بيجمع أكتر من structure (Linux و Solaris و Windows و Mac OS X).') },
    { term: 'Darwin', definition: t('Mac OS X kernel, partly based on Mach plus BSD UNIX.', 'الـ kernel بتاع Mac OS X، مبني جزئيًا على Mach ومعاه BSD UNIX.') },
    { term: 'Dalvik VM & Core Libraries', definition: t('Android runtime components running translated Java bytecode on modified Linux.', 'جزئين الـ Android runtime، بيشغّلوا الـ Java bytecode المتحوّل فوق Linux متعدّل.') },
  ],
}
