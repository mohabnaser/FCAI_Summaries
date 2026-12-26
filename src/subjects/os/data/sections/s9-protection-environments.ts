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
      t(
        'Do not swap these two terms: **protection** governs internal access rules, while **security** defends the system against internal and external attacks.',
        'لا تبدّل بين المصطلحين: الـ **protection** بينظّم صلاحيات الوصول الداخلية، أما الـ **security** فبيدافع عن النظام ضد الهجمات الداخلية والخارجية.',
      ),
    ),
    {
      kind: 'versus',
      left: { title: 'Protection', icon: 'lock', tone: 'cyan', tagline: t('Internal access control mechanism', 'آلية داخلية للتحكم في الصلاحيات') },
      right: { title: 'Security', icon: 'shield', tone: 'rose', tagline: t('Defense against internal & external attacks', 'دفاع ضد الهجمات الداخلية والخارجية') },
      rows: [
        { aspect: t('Exact definition', 'التعريف الدقيق'), left: t('==Any mechanism for controlling the access== of processes or users to resources defined by a computer system', '==أي آلية للتحكم في وصول== الـ processes أو المستخدمين لموارد الكمبيوتر'), right: t('==Defense of the system== against internal and external attacks', '==الدفاع عن النظام== ضد الهجمات الداخلية والخارجية') },
        { aspect: t('Examples', 'أمثلة'), left: t('User IDs (UID/SID), Group IDs (GID), privilege escalation (effective ID)', 'أرقام المستخدمين (UID/SID) والمجموعات (GID) ورفع الصلاحيات (effective ID)'), right: t('Denial-of-service (DoS), worms, viruses, identity theft, theft of service', 'حجب الخدمة (DoS)، والـ worms، والفيروسات، وسرقة الهوية أو الخدمة') },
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
      t(
        'Operating systems span traditional PCs, sensor-rich mobile devices, distributed networks, client–server architectures, and peer-to-peer overlays.',
        'أنظمة التشغيل بتغطي الأجهزة التقليدية، والموبايلات المليانة حساسات، والشبكات الموزعة، ونماذج الـ client–server والـ peer-to-peer.',
      ),
    ),
    {
      kind: 'table',
      caption: t('Traditional, Mobile, and Distributed computing environments.', 'مقارنة البيئات التقليدية والمحمولة والموزعة.'),
      headers: [
        t('Environment', 'البيئة'),
        t('Key Characteristics', 'الخصائص الأساسية'),
        t('Networking & Examples', 'الشبكات والأمثلة'),
      ],
      rows: [
        [
          t('**Traditional**', '**التقليدية**'),
          t('Stand-alone PCs now networked; **portals** give web access to internal systems; **thin clients** act as simpler web terminals', 'أجهزة متصلة بالشبكة؛ **portals** للوصول للأنظمة الداخلية؛ و**thin clients** بصيانة أسهل وأمان أعلى'),
          t('Wireless networks; even home PCs run **firewalls**', 'شبكات لاسلكية؛ وحتى الأجهزة المنزلية فيها **firewalls**'),
        ],
        [
          t('**Mobile**', '**المحمولة**'),
          t('Smartphones & tablets with **GPS, gyroscope, camera/video** enabling **augmented reality (AR)**', 'هواتف وتابلت فيها **GPS وgyroscope وكاميرا** لتطبيقات **الواقع المعزز (AR)**'),
          t('**IEEE 802.11** (Wi-Fi) & cellular; leaders: **iOS** and **Android**', 'واي فاي (**IEEE 802.11**) وخلوي؛ أبرز الأنظمة **iOS** و**Android**'),
        ],
        [
          t('**Distributed**', '**الموزعة**'),
          t('Collection of separate, possibly **heterogeneous** networked systems; **network OS** shares files/messages and gives a **single-system impression**', 'أجهزة منفصلة وقد تكون **مختلفة**؛ والـ **network OS** يشارك الملفات والرسائل ويعطي **إحساس نظام واحد**'),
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
      left: { title: 'Client–Server', icon: 'server', tone: 'cyan', tagline: t('Servers answer smart-PC client requests', 'سيرفرات ترد على طلبات الـ clients') },
      right: { title: 'Peer-to-Peer (P2P)', icon: 'network', tone: 'violet', tagline: t('Every node is an equal peer', 'كل node هي peer متساوية') },
      rows: [
        { aspect: t('Types / Joining', 'الأنواع / الانضمام'), left: t('**Compute-server** (runs requests, e.g., DB) & **file-server** (stores/retrieves files)', '**Compute-server** (ينفذ طلبات كقواعد البيانات) و**file-server** (تخزين واسترجاع ملفات)'), right: t('Joins via a **central lookup service**, OR **broadcasts** requests using a **discovery protocol**', 'تنضم عبر **central lookup service** أو ترسل **broadcast** عبر **discovery protocol**') },
        { aspect: t('Examples', 'أمثلة'), left: t('Web, database, and file servers', 'سيرفرات الويب وقواعد البيانات والملفات'), right: t('Napster, Gnutella, VoIP (Skype)', 'Napster وGnutella ومكالمات VoIP مثل Skype') },
      ],
    },

    part(
      t('Virtualization & cloud computing', 'الـ Virtualization والـ Cloud Computing'),
      t(
        '**Virtualization** allows operating systems to **run as applications within other operating systems**, managed by a **Virtual Machine Manager (VMM)**.',
        'الـ **virtualization** بتسمح لأنظمة التشغيل إنها **تشتغل كتطبيقات جوه أنظمة تشغيل تانية** تحت إدارة **Virtual Machine Manager (VMM)**.',
      ),
    ),
    {
      kind: 'definition',
      term: 'Virtual Machine (Virtualization)',
      definition: t(
        'Abstracts the hardware of ==one single computer== into ==several different execution environments== — creating the illusion that each separate environment runs on its own private computer.',
        'تجرّد hardware ==كمبيوتر واحد== إلى ==عدة بيئات تشغيل مختلفة== — وتعطي كل بيئة إحساس إنها شغّالة على جهاز مستقل لوحدها.',
      ),
      detail: t(
        'The virtual machine concept is **difficult to implement** because of the effort required to provide an **exact duplicate of the underlying machine**. VMMs can run hosted on top of a host OS (e.g., VMware, VirtualBox) or **natively** on bare hardware where the VMM acts as the host.',
        'تطبيق مفهوم الـ virtual machine **صعب عمليًا** بسبب المجهود المطلوب لتقديم **نسخة مطابقة تمامًا للجهاز الأصلي (exact duplicate)**. ويقدر الـ VMM يشتغل فوق host OS (مثل VMware وVirtualBox) أو **مباشرة على الـ hardware (natively)**.',
      ),
      trap: t(
        'Watch the direction: a virtual machine turns **ONE** physical computer into **SEVERAL** execution environments — **never** different computers into a single environment.',
        'انتبه للاتجاه: الـ virtual machine بتحوّل **جهاز واحد** لـ **عدة بيئات تشغيل** — **عمرها ما** تدمج عدة أجهزة في بيئة واحدة!',
      ),
    },
    {
      kind: 'visual',
      id: 'virtualization-stack',
      title: t('Non-virtual vs VMs vs Emulation', 'النظام العادي مقابل الـ VMs والـ Emulation'),
      caption: t(
        'Virtualization runs natively compiled guest OSs on the same CPU; emulation translates across different CPUs (slowest).',
        'الـ virtualization بتشغّل أنظمة مترجمة لنفس الـ CPU؛ أما الـ emulation فتترجم بين معالجات مختلفة وهي الأبطأ.',
      ),
    },
    {
      kind: 'versus',
      title: t('Virtualization vs Emulation & Interpretation', 'الـ Virtualization مقابل الـ Emulation والـ Interpretation'),
      left: { title: 'Virtualization', icon: 'layers', tone: 'teal', tagline: t('Same CPU architecture · near-native speed', 'نفس نوع الـ CPU · سرعة قريبة للأصل') },
      right: { title: 'Emulation & Interpretation', icon: 'repeat', tone: 'rose', tagline: t('Different CPU or non-native code · slowest', 'CPU مختلف أو كود غير مترجم · الأبطأ') },
      rows: [
        { aspect: t('Mechanism', 'الآلية'), left: t('Host and guest OSs are **natively compiled** for the same CPU via a VMM', 'الـ host والـ guest مترجمين أصليًا (**natively compiled**) لنفس الـ CPU عبر VMM'), right: t('**Emulation**: source CPU ≠ target CPU (e.g., PowerPC → x86). **Interpretation**: translates non-native code step by step', '**Emulation**: اختلاف الـ CPU (من PowerPC إلى x86)؛ **Interpretation**: ترجمة الكود غير الأصلي خطوة بخطوة') },
        { aspect: t('Speed', 'السرعة'), left: t('Near-native performance', 'أداء قريب جدًا من الجهاز الحقيقي'), right: t('**Generally the slowest method**', '**عمومًا أبطأ طريقة**') },
      ],
    },
    {
      kind: 'visual',
      id: 'cloud-architecture',
      title: t('Cloud computing architecture & service models', 'معمارية الـ Cloud Computing ونماذج الخدمات'),
      caption: t(
        'Cloud computing extends virtualization over the Internet (e.g., Amazon EC2): firewalls protect the boundary, load balancers spread traffic across multiple applications, and cloud management runs in parallel.',
        'الـ cloud computing امتداد للـ virtualization عبر الإنترنت (مثل Amazon EC2): الـ firewalls بتحمي الحدود، والـ load balancers بتوزّع الضغط على التطبيقات، وإدارة السحابة بتشتغل في مسار موازٍ.',
      ),
    },

    part(
      t('Real-time embedded & open-source OSs', 'الأنظمة المدمجة بالزمن الحقيقي ومفتوحة المصدر'),
      t(
        'From the most prevalent computers on Earth to operating systems distributed in source-code format.',
        'من أكتر الكمبيوترات انتشارًا على الأرض لحد أنظمة التشغيل المتاحة بكودها المصدري.',
      ),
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
            '**أكتر الكمبيوترات انتشارًا** (بواجهة محدودة أو بدونها). والـ ==real-time OS== ليه **قيود زمنية ثابتة** — والتشغيل **صحيح فقط لو الوقت اتحقق**.',
          ),
          tone: 'amber',
        },
        {
          icon: 'copyleft',
          title: 'Open-source operating systems',
          tag: 'FSF · GPL',
          body: t(
            'Made available in **source-code format** rather than **closed-source binary** (counter to copy protection & **DRM**); pioneered by the **Free Software Foundation (FSF)** under the copyleft **GPL** (e.g., **GNU/Linux**, **BSD UNIX** / Mac OS X core).',
            'متاحة في صورة **source code** بدل **binary closed-source** (ضد قيود النسخ والـ **DRM**)؛ بدأتها **FSF** برخصة **GPL** (مثل **GNU/Linux**، و**BSD UNIX** ونواة Mac OS X).',
          ),
          chips: ['source code', 'FSF', 'GPL', 'GNU/Linux', 'BSD'],
          tone: 'teal',
        },
      ],
    },
    {
      kind: 'recap',
      items: [
        t('==Protection== controls access of processes/users to resources (UID, GID, privilege escalation); ==security== defends against internal and external attacks.', 'الـ ==protection== بيتحكم في وصول المستخدمين والعمليات للموارد؛ والـ ==security== بيدافع ضد الهجمات الداخلية والخارجية.'),
        t('Client–Server (compute/file servers) vs **P2P** (all equal peers; lookup or broadcast discovery); networks: **LAN, WAN, MAN, PAN**.', 'الـ Client–Server مقابل الـ **P2P** (كل node peer متساوية)؛ والشبكات **LAN وWAN وMAN وPAN**.'),
        t('==Virtualization== lets an OS run as an app inside another OS, abstracting **one** computer into **several** environments (difficult to implement due to exact machine duplication); **emulation** translates across CPUs (slowest).', 'الـ ==virtualization== بتشغّل OS جوه OS بتجريد **جهاز واحد** لـ **عدة بيئات** (وصعبة التطبيق لدقة محاكاة الجهاز)؛ والـ **emulation** الأبطأ.'),
        t('**Cloud**: Public / Private / Hybrid; **SaaS** (apps), **PaaS** (stack), **IaaS** (servers/storage), with firewalls and load balancers.', 'الـ **cloud**: عام أو خاص أو هجين؛ وخدمات **SaaS** (تطبيقات) و**PaaS** (منصة) و**IaaS** (سيرفرات وتخزين).'),
        t('**Real-time OS**: fixed time constraints define correctness; **Open-source**: source code (vs closed binary), FSF, GPL, GNU/Linux, BSD.', 'الـ **real-time OS**: الالتزام بالوقت شرط للصحة؛ والـ **open-source**: كود مصدري (مقابل binary مغلق)، FSF وGPL وGNU/Linux وBSD.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Protection', definition: t('Any mechanism for controlling the access of processes or users to system resources.', 'أي آلية للتحكم في وصول الـ processes أو المستخدمين لموارد النظام.') },
    { term: 'Security', definition: t('Defense of the computer system against internal and external attacks.', 'الدفاع عن النظام ضد الهجمات الداخلية والخارجية.') },
    { term: 'Peer-to-peer (P2P)', definition: t('Distributed model where every node acts as client, server, or both.', 'نموذج موزع كل node فيه تشتغل client أو server أو الاتنين.') },
    { term: 'Virtual machine / VMM', definition: t('Abstracts one single computer into several isolated execution environments.', 'تجريد يحوّل جهاز واحد لعدة بيئات تشغيل معزولة عبر الـ VMM.') },
    { term: 'Emulation', definition: t('Translating code across different CPU architectures — generally the slowest method.', 'ترجمة الكود بين معماريات CPU مختلفة — عمومًا أبطأ طريقة.') },
    { term: 'SaaS / PaaS / IaaS', definition: t('Applications / software stack / servers & storage delivered over the Internet.', 'تطبيقات (SaaS) / منصة برمجية (PaaS) / سيرفرات وتخزين (IaaS) عبر الإنترنت.') },
    { term: 'Real-time OS', definition: t('OS with well-defined fixed time constraints where correctness depends on meeting deadlines.', 'نظام بقيود زمنية ثابتة حيث صحة النتيجة مشروطة بالالتزام بالوقت.') },
  ],
}
