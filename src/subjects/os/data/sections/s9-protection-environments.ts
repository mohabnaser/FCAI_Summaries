import type { Section } from '../../types'
import { part, t } from './helpers'

/** Chapter 1 — Section 9: Protection & security, computing environments, virtualization, cloud, RTOS, and open source. */
export const protectionEnvironments: Section = {
  id: 'protection-environments',
  order: 9,
  kicker: 'Lesson 09',
  title: 'Protection, Security & Computing Environments',
  shortTitle: 'Protection & Environments',
  summary: t(
    'Internal access control (protection) vs attack defense (security), network models (client–server & P2P), virtualization vs emulation, parallel cloud architecture, real-time embedded systems, and open-source OSs.',
    'التحكم الداخلي في الصلاحيات (protection) مقابل الدفاع ضد الهجمات (security)، ونماذج الشبكات (client–server وP2P)، والـ virtualization والـ cloud والأنظمة المدمجة ومفتوحة المصدر.',
  ),
  tldr: t(
    '==Protection== controls access of processes/users to resources while ==security== defends against attacks; ==virtualization== lets an OS run as an app within another OS by abstracting **one** computer into **several** environments, and ==cloud computing== extends virtualization into SaaS, PaaS, and IaaS.',
    'الـ ==protection== بيتحكم في وصول المستخدمين والـ processes للموارد أما الـ ==security== فبيدافع ضد الهجمات؛ والـ ==virtualization== بتشغّل OS كتطبيق جوه OS تاني بتجريد **جهاز واحد** لـ **عدة بيئات**، والـ ==cloud== امتداد ليها بخدمات SaaS وPaaS وIaaS.',
  ),
  estimatedMinutes: 12,
  quizId: 'quiz-protection-environments',
  blocks: [
    part(
      t('Protection vs Security', 'الحماية (Protection) مقابل الأمن (Security)'),
      t('Think of a building. The rule that your card opens only your office is **protection**: it controls who can use what inside. The guard who stops thieves is **security**: it defends against attacks. A system can have good protection and still be attacked, for example when someone steals a password. Attacks can come from **inside or outside**.', 'تخيل مبنى شركة. إن الكارت بتاعك يفتح مكتبك إنت بس، ده **protection**: بينظّم مين يستخدم إيه جوه. والحارس اللي بيمنع الحرامية ده **security**: بيدافع ضد الهجمات. وممكن الـ protection يبقى كويس والنظام برضه يتهاجم، زي لما حد يسرق الـ password. والهجمات ممكن تيجي من **جوه أو من بره**.'),
    ),
    {
      kind: 'versus',
      left: { title: 'Protection', icon: 'lock', tone: 'cyan', tagline: t('Internal access control mechanism', 'التحكم في الصلاحيات من جوه') },
      right: { title: 'Security', icon: 'shield', tone: 'rose', tagline: t('Defense against internal & external attacks', 'دفاع ضد الهجمات من جوه ومن بره') },
      rows: [
        { aspect: t('Exact definition', 'التعريف الدقيق'), left: t('==Any mechanism for controlling the access== of processes or users to resources defined by a computer system', '==أي طريقة بتتحكم في وصول== الـ processes أو المستخدمين لموارد الكمبيوتر'), right: t('==Defense of the system== against internal and external attacks', '==الدفاع عن النظام== ضد الهجمات من جوه ومن بره') },
        { aspect: t('Examples', 'أمثلة'), left: t('User IDs (UID/SID), Group IDs (GID), privilege escalation (effective ID)', 'الـ User IDs (UID/SID) والـ Group IDs (GID) والـ privilege escalation (effective ID)'), right: t('Denial-of-service (DoS), worms, viruses, identity theft, theft of service', 'Denial-of-service (DoS) و worms و viruses و identity theft و theft of service') },
      ],
      trap: t(
        'Controlling access of processes or users to resources is ==protection== — **not** security.',
        'التحكم في وصول الـ processes أو المستخدمين لموارد النظام هو ==protection== — **مش** security.',
      ),
    },
    {
      kind: 'visual',
      id: 'protection',
      title: t('Identity, resources & access control (UNIX example)', 'الهوية والموارد وقرارات الصلاحيات (مثال عملي)'),
      caption: t(
        'Inspect how UID, GID, and privilege escalation (effective ID) decide whether an operation is allowed.',
        'جرّب اختيار مستخدم ومورد عشان تشوف إزاي الـ UID والـ GID والـ effective ID بيحددوا السماح أو الرفض.',
      ),
    },

    part(
      t('Computing environments & network models', 'بيئات الحوسبة ونماذج الشبكات'),
      t('An operating system is designed for where it will run: a PC, a phone with sensors, or many computers in a network. When computers work over a network, the question is who provides the service. In **client–server** one side asks and the other answers. In **peer-to-peer** any computer (a **node**) can do both.', 'نظام التشغيل بيتصمّم حسب المكان اللي هيشتغل فيه: PC، أو موبايل فيه sensors، أو أجهزة كتير على network. ولما الأجهزة تشتغل مع بعض على network، السؤال: مين بيقدّم الخدمة؟ في الـ **client–server** طرف بيطلب وطرف بيرد. في الـ **peer-to-peer** أي جهاز (اسمه **node**) ممكن يعمل الاتنين.'),
    ),
    {
      kind: 'table',
      caption: t('Traditional, Mobile, and Distributed computing environments.', 'الـ Traditional والـ Mobile والـ Distributed.'),
      headers: [
        t('Environment', 'البيئة'),
        t('Key Characteristics', 'أهم الصفات'),
        t('Networking & Examples', 'الشبكات والأمثلة'),
      ],
      rows: [
        [
          t('**Traditional**', '**Traditional**'),
          t('Stand-alone PCs now networked; **portals** give web access to internal systems; **thin clients** are simpler web terminals that are easier to maintain and more secure', 'أجهزة كانت لوحدها وبقت على network؛ الـ **portals** بتفتح الأنظمة الداخلية من الـ web؛ والـ **thin clients** أجهزة أبسط، صيانتها أسهل وأمانها أعلى'),
          t('Wireless networks; even home PCs run **firewalls**', 'شبكات wireless، وحتى أجهزة البيت فيها **firewalls**'),
        ],
        [
          t('**Mobile**', '**Mobile**'),
          t('Smartphones & tablets with **GPS, gyroscope, camera/video** enabling **augmented reality (AR)**', 'موبايلات وتابلت فيها **GPS و gyroscope وكاميرا**، وده بيسمح بالـ **augmented reality (AR)**'),
          t('**IEEE 802.11** (Wi-Fi) & cellular; leaders: **iOS** and **Android**', 'واي فاي (**IEEE 802.11**) وخلوي؛ أبرز الأنظمة **iOS** و**Android**'),
        ],
        [
          t('**Distributed**', '**Distributed**'),
          t('Collection of separate, possibly **heterogeneous** networked systems; **network OS** shares files/messages and gives a **single-system impression**', 'أجهزة منفصلة وممكن تكون **مختلفة (heterogeneous)** على network؛ والـ **network OS** بيشارك الملفات والرسائل ويخليهم **كأنهم نظام واحد**'),
          t('**TCP/IP** over **LAN** (Local), **WAN** (Wide), **MAN** (Metropolitan), **PAN** (Personal)', '**TCP/IP** عبر **LAN** (محلية)، و**WAN** (واسعة)، و**MAN** (حضرية)، و**PAN** (شخصية)'),
        ],
      ],
    },
    {
      kind: 'visual',
      id: 'network-models',
      title: t('Client–Server vs Peer-to-Peer (P2P)', 'نموذج الـ Client–Server مقابل الـ Peer-to-Peer'),
      caption: t(
        'Compare fixed server/client roles (compute-server & file-server) against P2P where any node acts as client, server, or both.',
        'قارن الأدوار الثابتة في الـ client–server (سيرفر حسابات أو ملفات) مع الـ P2P اللي كل node فيه تشتغل client أو server أو الاتنين.',
      ),
    },
    {
      kind: 'versus',
      title: t('Client–Server vs Peer-to-Peer (P2P)', 'Client–Server مقابل Peer-to-Peer'),
      left: { title: 'Client–Server', icon: 'server', tone: 'cyan', tagline: t('Servers answer smart-PC client requests', 'الـ servers بترد على طلبات الـ clients') },
      right: { title: 'Peer-to-Peer (P2P)', icon: 'network', tone: 'violet', tagline: t('Every node is an equal peer', 'كل node هي peer متساوية') },
      rows: [
        { aspect: t('Types / Joining', 'الأنواع / الانضمام'), left: t('**Compute-server** (runs requests, e.g., DB) & **file-server** (stores/retrieves files)', '**Compute-server** (بينفّذ طلبات زي الـ DB) و **file-server** (بيخزّن ويرجّع files)'), right: t('Joins via a **central lookup service**, OR **broadcasts** requests using a **discovery protocol**', 'بتدخل عن طريق **central lookup service**، أو تبعت **broadcast** بـ **discovery protocol**') },
        { aspect: t('Examples', 'أمثلة'), left: t('Web, database, and file servers', 'سيرفرات الويب وقواعد البيانات والملفات'), right: t('Napster, Gnutella, VoIP (Skype)', 'Napster وGnutella ومكالمات VoIP مثل Skype') },
      ],
    },

    part(
      t('Virtualization & cloud computing', 'الـ Virtualization والـ Cloud Computing'),
      t('An OS normally controls the whole machine. **Virtualization** lets operating systems **run as applications within other operating systems**, for example Linux in a window on Windows. The OS inside is the **guest**, the one outside is the **host**, and the software that manages the guests is the **Virtual Machine Manager (VMM)**. **Cloud computing** uses the same idea to rent computing over the Internet.', 'في العادي الـ OS بيتحكم في الجهاز كله. الـ **virtualization** بتخلّي أنظمة تشغيل **تشتغل كـ applications جوه أنظمة تانية**، زي Linux في window جوه Windows. الـ OS اللي جوه اسمه **guest**، واللي بره اسمه **host**، والبرنامج اللي بيدير الـ guests اسمه **Virtual Machine Manager (VMM)**. والـ **cloud computing** بيستخدم نفس الفكرة عشان تأجّر كمبيوتر عن طريق الإنترنت.'),
    ),
    {
      kind: 'definition',
      term: 'Virtual Machine (Virtualization)',
      definition: t(
        'Abstracts the hardware of ==one single computer== into ==several different execution environments== — creating the illusion that each separate environment runs on its own private computer.',
        'بتحوّل الـ hardware بتاع ==كمبيوتر واحد== لـ ==كذا بيئة تشغيل مختلفة==، وكل بيئة فاكرة إنها على جهاز لوحدها.',
      ),
      detail: t(
        'The virtual machine concept is **difficult to implement** because of the effort required to provide an **exact duplicate of the underlying machine**. VMMs can run hosted on top of a host OS (e.g., VMware, VirtualBox) or **natively** on bare hardware where the VMM acts as the host.',
        'فكرة الـ virtual machine **صعبة في التنفيذ**، لأن لازم تقدّم **نسخة طبق الأصل من الجهاز (exact duplicate)**. والـ VMM ممكن يشتغل فوق host OS (زي VMware و VirtualBox) أو **مباشرة على الـ hardware (natively)**.',
      ),
      trap: t(
        'Watch the direction: a virtual machine turns **ONE** physical computer into **SEVERAL** execution environments — **never** different computers into a single environment.',
        'خد بالك من الاتجاه: الـ virtual machine بتحوّل **جهاز واحد** لـ **كذا بيئة**، و**عمرها ما** بتدمج كذا جهاز في بيئة واحدة.',
      ),
    },
    {
      kind: 'visual',
      id: 'virtualization-stack',
      title: t('Non-virtual vs VMs vs Emulation', 'النظام العادي مقابل الـ VMs والـ Emulation'),
      caption: t(
        'Virtualization runs natively compiled guest OSs on the same CPU; emulation translates across different CPUs (slowest).',
        'الـ virtualization بتشغّل أنظمة معمولة لنفس الـ CPU، والـ emulation بتترجم بين CPUs مختلفة وهي الأبطأ.',
      ),
    },
    {
      kind: 'versus',
      title: t('Virtualization vs Emulation & Interpretation', 'الـ Virtualization مقابل الـ Emulation والـ Interpretation'),
      left: { title: 'Virtualization', icon: 'layers', tone: 'teal', tagline: t('Same CPU architecture · near-native speed', 'نفس نوع الـ CPU · سرعة قريبة من الأصل') },
      right: { title: 'Emulation & Interpretation', icon: 'repeat', tone: 'rose', tagline: t('Different CPU or non-native code · slowest', 'CPU مختلف أو code مش native · الأبطأ') },
      rows: [
        { aspect: t('Mechanism', 'بتشتغل إزاي'), left: t('Host and guest OSs are **natively compiled** for the same CPU via a VMM', 'الـ host والـ guest الاتنين **natively compiled** لنفس الـ CPU، والـ VMM بيديرهم'), right: t('**Emulation**: source CPU ≠ target CPU (e.g., PowerPC → x86). **Interpretation**: translates non-native code step by step', '**Emulation**: الـ CPU مختلف (زي PowerPC ← x86). **Interpretation**: بنترجم الـ non-native code خطوة بخطوة') },
        { aspect: t('Speed', 'السرعة'), left: t('Near-native performance', 'أداء قريب جدًا من الجهاز الأصلي'), right: t('**Generally the slowest method**', '**عمومًا أبطأ طريقة**') },
      ],
    },
    {
      kind: 'visual',
      id: 'cloud-architecture',
      title: t('Cloud computing architecture & service models', 'شكل الـ cloud computing وأنواع الخدمات'),
      caption: t(
        'Cloud computing extends virtualization over the Internet (e.g., Amazon EC2): firewalls protect the boundary, load balancers spread traffic across multiple applications, and cloud management runs in parallel.',
        'الـ cloud computing امتداد للـ virtualization عبر الإنترنت (مثل Amazon EC2): الـ firewalls بتحمي الحدود، والـ load balancers بتوزّع الضغط على التطبيقات، والـ cloud management بيشتغل بالتوازي.',
      ),
    },

    part(
      t('Real-time embedded & open-source OSs', 'الـ Real-time embedded والـ open-source OSs'),
      t('An **embedded** computer is one built inside another product, such as a car, a washing machine or a medical device. Some of them must answer within a fixed time: an airbag that opens late is a failure, even if the calculation is right. **Source code** is the program text that people can read and change; a **binary** is the compiled form that only the machine runs.', 'الـ **embedded** computer هو كمبيوتر جوه منتج تاني، زي عربية أو غسالة أو جهاز طبي. وبعضهم لازم يرد في وقت محدد: الـ airbag لو فتحت متأخر يبقى فشل، حتى لو الحساب صح. والـ **source code** هو نص البرنامج اللي الناس تقدر تقراه وتعدّله، والـ **binary** هو الشكل المترجم اللي الجهاز بس بيشغّله.'),
    ),
    {
      kind: 'cards',
      columns: 2,
      items: [
        {
          icon: 'car',
          title: 'Real-time embedded systems',
          tag: 'RTOS',
          body: t(
            '**Most prevalent** form of computers (little or no UI; some run without an OS). A ==real-time OS== has **well-defined fixed time constraints** — processing is **correct only if constraints are met**.',
            '**أكتر الكمبيوترات انتشارًا** (واجهة قليلة أو مفيش، وبعضها من غير OS). والـ ==real-time OS== ليه **وقت محدد وثابت**، والنتيجة **صح بس لو طلعت في الوقت**.',
          ),
          tone: 'amber',
        },
        {
          icon: 'copyleft',
          title: 'Open-source operating systems',
          tag: 'FSF · GPL',
          body: t(
            'Made available in **source-code format** rather than **closed-source binary** (counter to copy protection & **DRM**); pioneered by the **Free Software Foundation (FSF)** under the copyleft **GPL** (e.g., **GNU/Linux**, **BSD UNIX** / Mac OS X core).',
            'بتتوزع كـ **source code** بدل **closed-source binary** (عكس الـ copy protection والـ **DRM**). بدأتها الـ **FSF** برخصة **GPL** (زي **GNU/Linux** و **BSD UNIX** وهو أساس Mac OS X).',
          ),
          chips: ['source code', 'FSF', 'GPL', 'GNU/Linux', 'BSD'],
          tone: 'teal',
        },
      ],
    },
    {
      kind: 'recap',
      items: [
        t('==Protection== controls access of processes/users to resources (UID, GID, privilege escalation); ==security== defends against internal and external attacks.', 'الـ ==protection== بيتحكم في وصول الـ processes والمستخدمين للموارد (UID و GID و privilege escalation)، والـ ==security== بيدافع ضد الهجمات من جوه ومن بره.'),
        t('Client–Server (compute/file servers) vs **P2P** (all equal peers; lookup or broadcast discovery); networks: **LAN, WAN, MAN, PAN**.', 'الـ Client–Server مقابل الـ **P2P** (كل node peer متساوية)؛ والشبكات **LAN وWAN وMAN وPAN**.'),
        t('==Virtualization== lets an OS run as an app inside another OS, abstracting **one** computer into **several** environments (difficult to implement due to exact machine duplication); **emulation** translates across CPUs (slowest).', 'الـ ==virtualization== بتشغّل OS كـ app جوه OS تاني، وبتحوّل **جهاز واحد** لـ **كذا بيئة** (وصعبة في التنفيذ لأنها نسخة طبق الأصل من الجهاز). والـ **emulation** بتترجم بين CPUs وهي الأبطأ.'),
        t('**Cloud**: Public / Private / Hybrid; **SaaS** (apps), **PaaS** (stack), **IaaS** (servers/storage), with firewalls and load balancers.', 'الـ **cloud**: Public أو Private أو Hybrid، والخدمات **SaaS** (applications) و **PaaS** (software stack) و **IaaS** (servers وتخزين)، ومعاهم firewalls و load balancers.'),
        t('**Real-time OS**: fixed time constraints define correctness; **Open-source**: source code (vs closed binary), FSF, GPL, GNU/Linux, BSD.', 'الـ **real-time OS**: النتيجة صح بس لو في وقتها. والـ **open-source**: source code (مش closed binary)، و FSF و GPL و GNU/Linux و BSD.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Protection', definition: t('Any mechanism for controlling the access of processes or users to system resources.', 'أي طريقة بتتحكم في وصول الـ processes أو المستخدمين لموارد النظام.') },
    { term: 'Security', definition: t('Defense of the computer system against internal and external attacks.', 'الدفاع عن النظام ضد الهجمات من جوه ومن بره.') },
    { term: 'Peer-to-peer (P2P)', definition: t('Distributed model where every node acts as client, server, or both.', 'كل node ممكن تبقى client أو server أو الاتنين.') },
    { term: 'Virtual machine / VMM', definition: t('Abstracts one single computer into several isolated execution environments.', 'بتحوّل جهاز واحد لكذا بيئة معزولة عن بعض، والـ VMM بيديرهم.') },
    { term: 'Emulation', definition: t('Translating code across different CPU architectures — generally the slowest method.', 'ترجمة الـ code بين CPUs مختلفة، وعمومًا أبطأ طريقة.') },
    { term: 'SaaS / PaaS / IaaS', definition: t('Applications / software stack / servers & storage delivered over the Internet.', 'applications (SaaS) / software stack (PaaS) / servers وتخزين (IaaS) عن طريق الإنترنت.') },
    { term: 'Real-time OS', definition: t('OS with well-defined fixed time constraints where correctness depends on meeting deadlines.', 'OS ليه وقت محدد وثابت، والنتيجة صح بس لو طلعت في الوقت.') },
  ],
}
