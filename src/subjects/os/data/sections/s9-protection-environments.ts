import type { Section } from '../../types'
import { part, t } from './helpers'

/** Chapter 1 — Section 9: Protection vs security, virtualization & virtual machines, plus computing-environments reference. */
export const protectionEnvironments: Section = {
  id: 'protection-environments',
  order: 9,
  kicker: 'Lesson 09',
  title: 'Protection, Security & Virtualization',
  shortTitle: 'Protection & Virtualization',
  summary: t(
    'Two crisp distinctions at the close of Chapter 1: internal access control (protection) vs attack defense (security), and how virtualization turns ONE physical machine into SEVERAL isolated environments.',
    'فرْقين أساسيين في ختام شابتر 1: التحكم الداخلي في الصلاحيات (protection) مقابل الدفاع ضد الهجمات (security)، وإزاي الـ virtualization بتحوّل جهاز واحد لعدة بيئات تشغيل معزولة.',
  ),
  tldr: t(
    '==Protection== is any mechanism controlling access of processes/users to system resources while ==security== defends against internal and external attacks; ==virtualization== lets an OS run **as an application inside another OS** by abstracting **ONE** computer into **SEVERAL** environments (difficult to implement due to exact machine duplication).',
    'الـ ==protection== هو أي آلية بتتحكم في وصول المستخدمين والـ processes للموارد أما الـ ==security== فبيدافع ضد الهجمات؛ والـ ==virtualization== بتشغّل OS **كتطبيق جوه OS تاني** بتجريد **جهاز واحد** لـ **عدة بيئات** (وصعبة في التنفيذ لأنها تتطلب نسخة طبق الأصل من الجهاز).',
  ),
  estimatedMinutes: 8,
  quizId: 'quiz-protection-environments',
  blocks: [
    part(
      t('Protection vs Security', 'الـ Protection مقابل الـ Security'),
      t(
        'Picture an office building. Your **keycard** only unlocks *your* room and refuses anyone else’s — that internal rulebook is **protection**. The **security guard and cameras** stopping thieves and break-ins from outside or inside is **security**. Even with strong protection rules, a system can still be attacked if someone steals a password!',
        'تخيّل مبنى شركة. **الكارت بتاعك** بيفتح مكتبك إنت بس وبيمنع أي موظف تاني يدخل — تنظيم الصلاحيات الداخلي ده اسمه **protection**. أما **أفراد الأمن والكاميرات** اللي بيمنعوا الهجمات والسرقة من جوه أو من بره فده اسمه **security**. وحتى لو الـ protection قوي، ممكن النظام يتهاجم لو حد سرق الـ password!',
      ),
    ),
    {
      kind: 'versus',
      left: { title: 'Protection', icon: 'lock', tone: 'cyan', tagline: t('Internal access-control mechanism', 'التحكم الداخلي في الصلاحيات') },
      right: { title: 'Security', icon: 'shield', tone: 'rose', tagline: t('Defense against internal & external attacks', 'الدفاع ضد الهجمات من جوه ومن بره') },
      rows: [
        {
          aspect: t('Exact definition', 'التعريف الدقيق'),
          left: t('==Any mechanism for controlling the access== of processes or users to the resources defined by a computer system', '==أي آلية بتتحكم في وصول== الـ processes أو المستخدمين للموارد المعرّفة في نظام الكمبيوتر'),
          right: t('==Defense of the system== against internal and external attacks', '==الدفاع عن النظام== ضد الهجمات الداخلية والخارجية'),
        },
        {
          aspect: t('Tools / Examples', 'الأدوات / الأمثلة'),
          left: t('User IDs (`UID` / `SID`), Group IDs (`GID`), and temporary privilege escalation (`setuid`)', 'أرقام المستخدمين (`UID` / `SID`)، والمجموعات (`GID`)، ورفع الصلاحيات المؤقت (`setuid`)'),
          right: t('Defending against DoS attacks, worms, viruses, identity theft, and theft of service', 'الدفاع ضد هجمات DoS، والـ worms، والـ viruses، وسرقة الهوية، وسرقة الخدمة'),
        },
      ],
      trap: t(
        'Controlling access of processes or users to resources is ==Protection== — **NOT** Security! Never mix up the two definitions.',
        'التحكم في وصول الـ processes أو المستخدمين للموارد هو ==Protection== — **مش** Security! أوعى تخلط التعريفين.',
      ),
    },
    {
      kind: 'details',
      badge: 'Interactive lab',
      title: t('Try UNIX access control (UID, GID & setuid privilege escalation)', 'جرّب بنفسك: مثال تفاعلي على صلاحيات UID و GID و setuid'),
      blocks: [
        {
          kind: 'visual',
          id: 'protection',
          title: t('Identity, resources & access control (UNIX example)', 'الهوية والموارد وقرارات الصلاحيات'),
          caption: t(
            'Pick a user, file, and action to watch how UID, GID, and setuid determine access.',
            'اختار مستخدم وملف وعملية وشوف إزاي الـ UID والـ GID والـ setuid بيقرروا السماح أو الرفض.',
          ),
        },
      ],
    },

    part(
      t('Virtualization & Virtual Machines', 'الـ Virtualization والـ Virtual Machines'),
      t(
        'Suppose you own **one single Windows laptop**, yet for your coursework you need both **Ubuntu Linux** and **Kali Linux** running safely at the same time. With **virtualization**, you install a **Virtual Machine Manager (VMM)** like VirtualBox or VMware — and suddenly Ubuntu and Kali (**guest OSs**) run **as applications inside Windows (host OS)**, each believing it owns a private computer!',
        'افترض إن معاك **لابتوب واحد عليه Windows**، بس محتاج تشغّل عليه **Ubuntu** و**Kali Linux** مع بعض بأمان عشان الكلية. بالـ **virtualization** بتنزّل **Virtual Machine Manager (VMM)** زي VirtualBox أو VMware — وتلاقي Ubuntu وKali (**guest OSs**) شغّالين **كتطبيقات (applications) جوه Windows (host OS)**، وكل واحد فاكر إنه على جهاز لوحده!',
      ),
    ),
    {
      kind: 'definition',
      term: 'Virtualization & Virtual Machine (VM)',
      definition: t(
        '**Virtualization** is a technology that allows operating systems to ==run as applications within other operating systems==. A **virtual machine** abstracts the hardware of ==one single computer== into ==several different execution environments==.',
        'الـ **virtualization** تقنية بتسمح لأنظمة التشغيل إنها ==تشتغل كتطبيقات (applications) جوه أنظمة تشغيل تانية==. والـ **virtual machine** بتجرّد هاردوير ==كمبيوتر واحد== لـ ==عدة بيئات تشغيل مختلفة==.',
      ),
      detail: t(
        'Why is the virtual-machine concept **difficult to implement**? Because of the huge engineering effort required to provide an ==exact duplicate of the underlying machine== (every guest OS expects full hardware, dual-mode behavior, and its own privileged instructions).',
        'وليه فكرة الـ virtual machine **صعبة في التنفيذ**؟ بسبب المجهود الكبير المطلوب لتقديم ==نسخة طبق الأصل من الجهاز الفعلي (exact duplicate)== — لأن كل guest OS متوقع يتحكم في hardware كامل وdual mode وأوامر privileged خاصة بيه.',
      ),
      trap: t(
        'Watch the direction: a virtual machine abstracts **ONE** physical computer into **SEVERAL** execution environments — **never** “different computers into a single environment”!',
        'ركّز في الاتجاه: الـ virtual machine بتحوّل **جهاز واحد** لـ **عدة بيئات تشغيل** — **أبدًا مش** «أجهزة مختلفة لبيئة واحدة»!',
      ),
    },
    {
      kind: 'visual',
      id: 'virtualization-stack',
      title: t('Non-virtual vs Virtual Machines vs Emulation', 'النظام العادي مقابل الـ VMs مقابل الـ Emulation'),
      caption: t(
        'Virtualization runs guest OSs compiled for the **same CPU** (near-native speed); **emulation** translates across **different CPUs** and is generally the **slowest** method.',
        'الـ virtualization بتشغّل أنظمة معمول لها compile على **نفس الـ CPU** بسرعة قريبة من الأصل؛ أما الـ **emulation** فبتترجم بين **CPUs مختلفة** وهي **الأبطأ** عمومًا.',
      ),
    },
    {
      kind: 'versus',
      title: t('Virtualization vs Emulation', 'الـ Virtualization مقابل الـ Emulation'),
      left: { title: 'Virtualization', icon: 'layers', tone: 'teal', tagline: t('Same CPU architecture · near-native speed', 'نفس نوع الـ CPU · سرعة قريبة من الأصلي') },
      right: { title: 'Emulation & Interpretation', icon: 'repeat', tone: 'rose', tagline: t('Different CPU or non-native code · slowest', 'CPU مختلف أو كود غير أصلي · الأبطأ') },
      rows: [
        {
          aspect: t('How it works', 'بتشتغل إزاي'),
          left: t('Host and guest OSs are **natively compiled** for the **same CPU** under a **VMM** (hosted or bare-metal)', 'الـ host والـ guest الاتنين **natively compiled** لنفس الـ **CPU** تحت إدارة **VMM**'),
          right: t('**Emulation:** source CPU ≠ target CPU (e.g., PowerPC → x86). **Interpretation:** translates code step by step', '**Emulation:** نوع الـ CPU مختلف (زي PowerPC ← x86). **Interpretation:** ترجمة الكود خطوة بخطوة'),
        },
        {
          aspect: t('Performance', 'الأداء'),
          left: t('Near-native speed', 'أداء قريب جدًا من الجهاز الأصلي'),
          right: t('**Generally the slowest method**', '**عمومًا أبطأ طريقة**'),
        },
      ],
    },
    {
      kind: 'details',
      badge: 'Optional survey',
      title: t('Computing environments survey: Networks, Cloud, RTOS & Open-Source OSs', 'جولة سريعة (مرجع): الشبكات والـ Cloud والـ RTOS وأنظمة Open-Source'),
      blocks: [
        {
          kind: 'table',
          caption: t('Traditional, Mobile, and Distributed environments.', 'بيئات الحوسبة: Traditional و Mobile و Distributed.'),
          headers: [t('Environment', 'البيئة'), t('Key Traits', 'أهم الصفات'), t('Networking & Examples', 'الشبكات والأمثلة')],
          rows: [
            [
              t('**Traditional**', '**Traditional**'),
              t('Networked PCs, web **portals**, and easier-to-secure **thin clients**', 'أجهزة متصلة بشبكة، **portals**، و**thin clients** أسهل في التأمين والصيانة'),
              t('Wireless LANs + home **firewalls**', 'شبكات wireless و**firewalls** حتى في البيت'),
            ],
            [
              t('**Mobile**', '**Mobile**'),
              t('Phones/tablets with **GPS, gyroscope, camera** enabling **AR**', 'موبايلات وتابلت فيها **GPS وgyroscope وكاميرا** للـ **AR**'),
              t('**IEEE 802.11** (Wi-Fi) & cellular; **iOS** and **Android**', 'واي فاي (**IEEE 802.11**) وخلوي؛ **iOS** و**Android**'),
            ],
            [
              t('**Distributed**', '**Distributed**'),
              t('Separate networked machines giving a **single-system impression** via a **network OS**', 'أجهزة منفصلة على شبكة بـ **network OS** يدي انطباع **نظام واحد**'),
              t('**TCP/IP** over **LAN, WAN, MAN, PAN**', '**TCP/IP** عبر **LAN و WAN و MAN و PAN**'),
            ],
          ],
        },
        {
          kind: 'visual',
          id: 'network-models',
          title: t('Client–Server vs Peer-to-Peer (P2P)', 'نموذج Client–Server مقابل Peer-to-Peer (P2P)'),
          caption: t(
            'Client–Server separates compute/file servers from clients; in P2P every node can act as client, server, or both (via central lookup or broadcast discovery).',
            'في Client–Server الأدوار ثابتة (compute أو file server)؛ أما في P2P فكل node تشتغل client أو server أو الاتنين.',
          ),
        },
        {
          kind: 'visual',
          id: 'cloud-architecture',
          title: t('Cloud computing architecture (Public / Private / Hybrid · SaaS / PaaS / IaaS)', 'الـ Cloud Computing وأنواع الخدمات'),
          caption: t(
            'Extends virtualization over the Internet: **SaaS** (apps), **PaaS** (software stack), **IaaS** (servers/storage), protected by firewalls and load balancers.',
            'امتداد للـ virtualization عبر الإنترنت: **SaaS** (تطبيقات)، **PaaS** (بيئة تطوير)، **IaaS** (سيرفرات وتخزين)، مع firewalls و load balancers.',
          ),
        },
        {
          kind: 'cards',
          columns: 2,
          items: [
            {
              icon: 'car',
              tag: 'RTOS',
              title: 'Real-time embedded systems',
              body: t(
                '**Most prevalent** computers (cars, appliances; little/no UI). A **real-time OS** has **well-defined fixed time constraints** — processing is correct **only** if deadlines are met.',
                '**أكتر الكمبيوترات انتشارًا** (عربيات وأجهزة منزلية؛ واجهة قليلة أو معدومة). الـ **real-time OS** ليه **وقت ثابت محدد**، والنتيجة صح **بس** لو طلعت في وقتها.',
              ),
              tone: 'amber',
            },
            {
              icon: 'copyleft',
              tag: 'FSF · GPL',
              title: 'Open-source operating systems',
              body: t(
                'Distributed in **source-code format** instead of **closed-source binary** (counter to DRM); led by **FSF** under copyleft **GPL** (**GNU/Linux**, **BSD UNIX**).',
                'بتتوزع كـ **source code** بدل **closed-source binary**؛ بدأتها **FSF** برخصة **GPL** (زي **GNU/Linux** و**BSD UNIX**).',
              ),
              tone: 'teal',
            },
          ],
        },
      ],
    },
    {
      kind: 'recap',
      items: [
        t(
          '==Protection== = mechanism controlling access of processes/users to system resources (`UID`/`GID`); ==Security== = defense against internal and external attacks.',
          'الـ ==protection== بيتحكم في وصول المستخدمين والـ processes للموارد (`UID`/`GID`)؛ والـ ==security== دفاع ضد الهجمات الداخلية والخارجية.',
        ),
        t(
          '==Virtualization== allows an OS to **run as an application within another OS** via a VMM (same CPU, near-native speed).',
          'الـ ==virtualization== بتخلّي OS **يشتغل كتطبيق جوه OS تاني** عن طريق VMM (نفس الـ CPU، سرعة قريبة من الأصلي).',
        ),
        t(
          'A **virtual machine** abstracts **ONE** single computer into **SEVERAL** execution environments (never different computers into one) — and is **difficult to implement** due to providing an **exact duplicate** of the underlying machine.',
          'الـ **virtual machine** بتحوّل **جهاز واحد** لـ **عدة بيئات تشغيل** (أبدًا مش أجهزة مختلفة لبيئة واحدة) — و**صعبة في التنفيذ** عشان لازم تقدّم **نسخة طبق الأصل (exact duplicate)** من الجهاز الفعلي.',
        ),
      ],
    },
  ],
  keyTerms: [
    { term: 'Protection', definition: t('Any mechanism for controlling the access of processes or users to system resources.', 'أي آلية للتحكم في وصول الـ processes أو المستخدمين لموارد النظام.') },
    { term: 'Security', definition: t('Defense of the computer system against internal and external attacks.', 'الدفاع عن نظام الكمبيوتر ضد الهجمات الداخلية والخارجية.') },
    { term: 'Virtualization', definition: t('Technology allowing operating systems to run as applications within other operating systems.', 'تقنية تسمح لأنظمة التشغيل بالعمل كتطبيقات داخل أنظمة تشغيل أخرى.') },
    { term: 'Virtual machine / VMM', definition: t('Abstracts one single computer into several isolated execution environments; difficult due to exact machine duplication.', 'يجرّد جهازًا واحدًا إلى عدة بيئات معزولة؛ صعب التنفيذ بسبب الحاجة لنسخة طبق الأصل من الجهاز.') },
    { term: 'Emulation', definition: t('Translating code across different CPU architectures — generally the slowest method.', 'ترجمة الكود بين معماريات CPU مختلفة — وعمومًا هي أبطأ طريقة.') },
  ],
}
