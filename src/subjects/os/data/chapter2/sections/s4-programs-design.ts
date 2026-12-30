import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

/** Chapter 2, Lesson 4: system programs, policy vs mechanism separation, plus goals & languages reference. */
export const programsDesign: Section = {
  id: 'c2-programs-design',
  chapterId: 'chapter-2',
  order: 4,
  kicker: 'Lesson 04',
  title: 'System Programs, Policy & Mechanism',
  shortTitle: 'Programs & Design',
  tldr: t(
    '**System programs** bundle system calls into a convenient environment for program development and execution — defining ==most users’ view of the OS== (from thin wrappers to complex tools). Separating ==Policy (WHAT)== from ==Mechanism (HOW)== gives ==maximum flexibility== when policies change later.',
    'الـ **system programs** بتجمع system calls في بيئة مريحة لتطوير وتشغيل البرامج — وهي ==اللي معظم المستخدمين شايفينه من الـ OS== (من واجهات بسيطة لأدوات معقدة). وفصل ==الـ Policy (هنعمل إيه)== عن ==الـ Mechanism (هنعمله إزاي)== بيدّي ==أقصى مرونة (maximum flexibility)== لو القرار اتغير بعدين.',
  ),
  summary: t(
    'Why users see system programs instead of raw system calls, how daemons differ from apps, and how separating Policy (WHAT) from Mechanism (HOW) unlocks maximum OS flexibility.',
    'ليه المستخدمين بيشوفوا الـ system programs مش الـ system calls، والفرق بين الـ daemons والتطبيقات، وإزاي فصل الـ Policy عن الـ Mechanism بيدّي النظام أقصى مرونة.',
  ),
  estimatedMinutes: 10,
  quizId: 'quiz-c2-programs-design',
  blocks: [
    part(
      t('System programs: what users actually see', 'الـ System Programs: الوجه الحقيقي للـ OS قدام المستخدم'),
      t(
        'Where does Mona’s `cp` command live? It is **not** the kernel, and it is **not** a web browser — it is a **system program**! System programs ship with the OS and ==provide a convenient environment for program development and execution== so users do not have to write their own programs for everyday tasks. Some are **simple user interfaces to system calls** (like `cp` or `ls`), while others are **considerably more complex** (like compilers, linkers, and debuggers).',
        'برنامج `cp` اللي Mona استخدمته ده تصنيفه إيه؟ هو **مش** الـ kernel، و**مش** تطبيق زي المتصفح — هو **system program**! الـ system programs بتيجي مع النظام و==بتوفّر بيئة مريحة لتطوير وتشغيل البرامج== بدل ما المستخدم يكتب برامج للمهام المتكررة. بعضها مجرد **واجهة بسيطة لـ system calls** (زي `cp` و`ls`)، وبعضها **معقد جدًا** (زي الـ compilers والـ linkers والـ debuggers).',
      ),
    ),
    {
      kind: 'versus',
      title: t('System calls vs System programs', 'الـ System Calls مقابل الـ System Programs'),
      left: { title: 'System calls', icon: 'chip', tone: 'cyan', tagline: t('Programming interface to the kernel', 'الواجهة البرمجية للـ kernel') },
      right: { title: 'System programs', icon: 'package', tone: 'violet', tagline: t('Ready tools built on top of syscalls', 'أدوات جاهزة مبنية فوق الـ system calls') },
      rows: [
        {
          aspect: t('Core purpose', 'الهدف الأساسي'),
          left: t('Allow **user-level processes to request OS services** (usually via an API)', 'تمكّن **البرامج من طلب خدمات من الـ OS** (غالبًا عبر API)'),
          right: t('Provide a ==convenient environment for program development and execution== (bundles of useful system calls)', 'توفّر ==بيئة مريحة لتطوير وتشغيل البرامج== (مجموعات جاهزة من الـ system calls)'),
        },
        {
          aspect: t('Complexity range', 'درجة التعقيد'),
          left: t('Low-level kernel operations (`open`, `read`, `fork`)', 'عمليات أساسية في الـ kernel (`open` و `read` و `fork`)'),
          right: t('==Some are simple user interfaces to system calls; others are considerably more complex==', '==بعضها مجرد واجهات بسيطة للـ system calls، وبعضها معقد جدًا== (زي الـ compilers)'),
        },
        {
          aspect: t('Who sees them?', 'مين بيشوفهم؟'),
          left: t('Hidden beneath APIs & system programs', 'مخفية تحت الـ APIs والـ system programs'),
          right: t('==Most users’ view of the OS is defined by system programs==, NOT raw system calls', '==رؤية معظم المستخدمين للـ OS متحددة بالـ system programs== مش الـ system calls'),
        },
      ],
    },
    {
      kind: 'cards',
      title: t('Background services (Daemons) vs Application programs', 'الخدمات الخلفية (Daemons) مقابل التطبيقات (Applications)'),
      columns: 2,
      items: [
        {
          icon: 'settings',
          tag: 'Daemons · User context',
          title: 'Background services (daemons)',
          body: t(
            'Launch automatically at **boot time** (some run from boot to shutdown — e.g., disk checking, error logging, printing). Crucially, daemons run in ==user context, NOT kernel context==!',
            'بتشتغل تلقائيًا وقت **الـ boot** (وبعضها يفضل شغّال لحد ما تقفل الجهاز — زي فحص الـ disk والطباعة وتسجيل الأخطاء). والأهم إنها شغّالة في ==user context مش kernel context==!',
          ),
          chips: ['boot time', 'user context'],
          tone: 'teal',
        },
        {
          icon: 'app',
          tag: 'Not part of OS',
          title: 'Application programs',
          body: t(
            'Listed next to system-program categories, yet **not typically considered part of the OS** (web browsers, games, word processors) — launched by user click, command, or touch.',
            'تُذكر جنب فئات الـ system programs لكنها **في العادي مش جزء من الـ OS** (المتصفحات والألعاب وبرامج الكتابة) — وبيشغّلها المستخدم بنفسه.',
          ),
          chips: ['browsers', 'games', 'user-launched'],
          tone: 'amber',
        },
      ],
    },

    part(
      t('Policy vs Mechanism: the golden design rule', 'فصل الـ Policy عن الـ Mechanism: القاعدة الذهبية في التصميم'),
      t(
        'Picture your college lecture hall’s **smart card-reader door**. The door hardware that scans a card and clicks open or stays locked is the **mechanism (HOW)**. The dean’s rule saying *“only 3rd-year students may enter today”* is the **policy (WHAT)**. Next week, if the dean decides to let 2nd-year students in too, do you tear down the door and install a new one? **NO!** You change **one rule** while the door mechanism stays untouched!',
        'تخيّل **باب المدرج اللي بيفتح بكارت**. الجهاز اللي بيقرا الكارت ويفتح أو يقفل القفل هو الـ **mechanism (إزاي — HOW)**. وقرار العميد إن *«طلبة تالتة بس يدخلوا النهاردة»* هو الـ **policy (إيه — WHAT)**. الأسبوع الجاي لو العميد قرّر يدخّل طلبة تانية كمان، هل هنكسّر الباب ونركّب باب جديد؟ **لأ طبعًا!** هنغيّر **قاعدة واحدة بس** والباب (الـ mechanism) يفضل زي ما هو!',
      ),
    ),
    {
      kind: 'versus',
      title: t('Policy vs Mechanism', 'الـ Policy مقابل الـ Mechanism'),
      left: { title: 'Policy', icon: 'target', tone: 'violet', tagline: t('Decides ==WHAT== will be done', 'بتقرر هنعمل ==إيه (WHAT)==') },
      right: { title: 'Mechanism', icon: 'settings', tone: 'teal', tagline: t('Determines ==HOW== to do it', 'بيحدد هنعمله ==إزاي (HOW)==') },
      rows: [
        {
          aspect: t('Core role', 'الدور الأساسي'),
          left: t('Policies decide ==what will be done== (rules, quotas, priorities)', 'الـ policy بتقرر ==هنعمل إيه== (القواعد والأولويات والمدد)'),
          right: t('Mechanisms determine ==how to do something== (the reusable engine/tool)', 'الـ mechanism بيحدد ==هنعمله إزاي== (الأداة اللي بتنفّذ)'),
        },
        {
          aspect: t('Classic timer example', 'مثال الـ Timer المشهور'),
          left: t('Deciding **how long** to set the timer (`10 ms` for lab vs `50 ms` for batch server) — changing 1 number!', 'تحديد **مدة الـ timer** (`10 ms` للمعمل ولا `50 ms` للسيرفر) — بتغيّر رقم واحد بس!'),
          right: t('The **timer hardware construct** that counts down and interrupts at `0` — 0 lines changed!', '**الـ timer نفسه** اللي بيعد تنازليًا ويعمل interrupt عند `0` — مفيش ولا سطر اتغيّر!'),
        },
        {
          aspect: t('Primary benefit of separation', 'الفايدة الأساسية للفصل'),
          left: t('==Maximum flexibility== if policy decisions need to be changed later', '==أقصى مرونة (maximum flexibility)== لو قرارات الـ policy اتغيرت بعدين'),
          right: t('Reuses the same proven kernel mechanism across every policy change', 'نفس الـ mechanism في الـ kernel يخدم أي سياسة جديدة من غير إعادة كتابة'),
        },
      ],
      trap: t(
        'Never swap them: ==Policy = WHAT== will be done, ==Mechanism = HOW== to do it! And the primary benefit of separating them is ==maximum flexibility== when policy decisions change later — **NOT** simpler code, fewer syscalls, or faster speed.',
        'أوعى تعكسهم: ==Policy = WHAT== و==Mechanism = HOW==! والفايدة الأساسية لفصلهم هي ==أقصى مرونة (maximum flexibility)== لو القرار اتغير بعدين — **مش** تبسيط الكود ولا تقليل الـ system calls ولا السرعة!',
      ),
    },
    {
      kind: 'trace',
      title: t('1-question test: “If the admin changes their mind tomorrow, does THIS change?” → Policy!', 'اختبار سؤال واحد: «لو الإدارة غيّرت رأيها بكرة، هل ده اللي هيتغيّر؟» ← Policy!'),
      headers: [
        t('Statement', 'الجملة'),
        t('Policy or Mechanism?', 'Policy ولا Mechanism؟'),
        t('Why?', 'ليه؟'),
      ],
      rows: [
        {
          cells: [
            t('Switching the CPU from one process to another', 'تحويل الـ CPU من process لتانية'),
            t('**Mechanism**', '**Mechanism**'),
            t('Reusable capability (HOW)', 'قدرة وأداة ثابتة (HOW)'),
          ],
        },
        {
          highlight: true,
          cells: [
            t('Interactive apps run before background batch jobs', 'البرامج التفاعلية تشتغل قبل الـ batch jobs'),
            t('**Policy**', '**Policy**'),
            t('Admin preference that can change anytime (WHAT)', 'قرار وأولوية ممكن تتغيّر في أي وقت (WHAT)'),
          ],
        },
        {
          cells: [
            t('Checking UID/GID bits before opening a file', 'فحص الـ UID/GID قبل فتح أي ملف'),
            t('**Mechanism**', '**Mechanism**'),
            t('How permission enforcement works (HOW)', 'طريقة تطبيق الفحص نفسها (HOW)'),
          ],
        },
        {
          highlight: true,
          cells: [
            t('Raise max open files per student from `100` to `200`', 'رفع الحد الأقصى للملفات المفتوحة من `100` إلى `200`'),
            t('**Policy**', '**Policy**'),
            t('A number/rule — changing it touches 0 mechanism code (WHAT)', 'رقم وقرار — تغييره مبيلمسش كود الـ mechanism (WHAT)'),
          ],
        },
      ],
    },
    {
      kind: 'visual',
      id: 'policy-mechanism-lab',
      title: t('Interactive Policy vs Mechanism lab', 'جرّب فصل الـ Policy عن الـ Mechanism'),
      caption: t(
        'Swap policies across Timer, Scheduling, and Access Control and verify that the underlying kernel mechanism never changes.',
        'غيّر الـ policy في الـ timer والـ scheduling والـ access control وشوف الـ mechanism جوه الـ kernel ثابت مبيتغيرش.',
      ),
    },
    {
      kind: 'details',
      badge: 'Optional reference',
      title: t('Six system-program categories, Design goals & Implementation languages', 'مرجع إضافي: الفئات الست للـ system programs وأهداف التصميم ولغات كتابة الـ OS'),
      blocks: [
        {
          kind: 'cards',
          columns: 2,
          items: [
            {
              icon: 'folder',
              tag: '6 Categories',
              title: 'System-program categories',
              body: t(
                '**(1) File management** (create/copy/delete) · **(2) Status info** (date, memory, logs, **registry**) · **(3) File modification** (text editors) · **(4) Language support** (compilers, assemblers, debuggers) · **(5) Loading & execution** (loaders, linkage editors) · **(6) Communications** (virtual connections).',
                '**(1) إدارة الملفات** · **(2) معلومات الحالة والـ registry** · **(3) تعديل الملفات (text editors)** · **(4) دعم اللغات (compilers/debuggers)** · **(5) الـ loaders والـ linkage editors** · **(6) الـ communications**.',
              ),
              tone: 'cyan',
            },
            {
              icon: 'code',
              tag: 'Goals & Languages',
              title: 'User/System goals & OS languages',
              body: t(
                '**User goals:** convenient, easy to learn, **reliable**, safe, fast. **System goals:** easy to design/implement/maintain, flexible, **reliable**, error-free, efficient (*only **reliable** is shared*). **Languages:** lowest levels in **assembly** (fastest, not portable), main OS body in **C** (portable, slightly slower), system programs in **C/C++/Python/shell**.',
                '**User goals:** مريح، سهل، **reliable**، آمن، سريع. **System goals:** سهل التصميم والصيانة، مرن، **reliable**، بلا أخطاء، فعّال (**reliable** هي الصفة المشتركة). **اللغات:** أوطى مستوى **assembly**، قلب النظام **C** (سهل النقل/portable)، والـ system programs بـ **C/C++/Python/shell**.',
              ),
              tone: 'violet',
            },
          ],
        },
      ],
    },
    {
      kind: 'recap',
      items: [
        t('**System programs** provide a convenient environment for program development & execution — from thin syscall interfaces to complex tools — and define **most users’ view of the OS**.', 'الـ **system programs** بيئة مريحة لتطوير وتشغيل البرامج (من واجهات بسيطة لأدوات معقدة) وهي **اللي معظم المستخدمين بيشوفوا منه الـ OS**.'),
        t('Background services (**daemons**) start at boot but execute in **user context**, NOT kernel context.', 'الـ **daemons** بتبدأ وقت الـ boot لكنها شغّالة في **user context** مش kernel context.'),
        t('==Policy = WHAT== will be done · ==Mechanism = HOW== to do it (timer = mechanism, timer duration = policy).', '==Policy = WHAT== (هنعمل إيه) · ==Mechanism = HOW== (هنعمله إزاي) — والـ timer mechanism ومدته policy.'),
        t('Separating policy from mechanism yields ==maximum flexibility== if policy decisions change later.', 'فصل الـ policy عن الـ mechanism بيدّي ==أقصى مرونة (maximum flexibility)== لو القرارات اتغيرت بعدين.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'System programs', definition: t('Software providing a convenient environment for program development and execution.', 'برامج بتوفّر بيئة مريحة لتطوير وتشغيل البرامج.') },
    { term: 'Daemon', definition: t('Background service launched at boot time that runs in user context.', 'خدمة خلفية تبدأ وقت الـ boot وتعمل في الـ user context.') },
    { term: 'Policy', definition: t('Design decision specifying WHAT will be done (changes across sites and over time).', 'قرار تصميمي يحدد هنعمل إيه (WHAT)، وبيتغير مع الوقت.') },
    { term: 'Mechanism', definition: t('Reusable implementation specifying HOW to do something.', 'الأداة القابلة لإعادة الاستخدام اللي بتحدد هنعمله إزاي (HOW).') },
  ],
}
