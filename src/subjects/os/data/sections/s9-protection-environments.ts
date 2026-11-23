import type { Section } from '../../types'
import { part, t } from './helpers'

/** Chapter 1 — Section 9: Protection & security, computing environments, virtualization, cloud, RTOS, and open source. */
export const protectionEnvironments: Section = {
  id: 'protection-environments',
  order: 9,
  kicker: 'Lesson 09',
  title: 'Protection, Security & Computing Environments',
  shortTitle: 'Protection & Environments',
  examWeight: 'light',
  summary: t(
    'Internal access control (protection) vs attack defense (security), plus computing environments from mobile and P2P to virtualization, cloud models, real-time embedded, and open-source OSs.',
    'التحكم في الصلاحيات (protection) مقابل الدفاع ضد الهجمات (security)، وخريطة بيئات الحوسبة من الموبايل والـ P2P لحد الـ virtualization والـ cloud والـ real-time والـ open source.',
  ),
  tldr: t(
    '==Protection== controls internal resource access while ==security== defends against attacks; a ==virtual machine== abstracts **one** computer’s hardware into **several** environments, and cloud computing extends virtualization into SaaS, PaaS, and IaaS.',
    'الـ ==protection== بيتحكم في الوصول الداخلي أما الـ ==security== فبيدافع ضد الهجمات؛ والـ ==virtual machine== بتجرّد hardware **جهاز واحد** لـ **عدة بيئات**، والـ cloud امتداد للـ virtualization بيقدّم الـ SaaS والـ PaaS والـ IaaS.',
  ),
  estimatedMinutes: 12,
  quizId: 'quiz-protection-environments',
  blocks: [
    part(
      t('Protection & security', 'الحماية والأمن'),
      t(
        '**Protection** governs internal access rights; **security** defends the system against internal and external attacks.',
        'الـ **protection** بينظّم الصلاحيات الداخلية؛ والـ **security** بيدافع عن النظام ضد الهجمات الداخلية والخارجية.',
      ),
    ),
    {
      kind: 'versus',
      left: { title: 'Protection', icon: 'lock', tone: 'cyan', tagline: t('Internal access control', 'تحكم داخلي في الصلاحيات') },
      right: { title: 'Security', icon: 'shield', tone: 'rose', tagline: t('Defense against attacks', 'دفاع ضد الهجمات') },
      rows: [
        { aspect: t('Role', 'الدور'), left: t('==Mechanism controlling access== of processes/users to OS resources', '==آلية للتحكم في وصول== الـ processes والمستخدمين لموارد النظام'), right: t('==Defense against internal and external attacks==', '==الدفاع ضد الهجمات الداخلية والخارجية==') },
        { aspect: t('Examples', 'أمثلة'), left: t('File permissions, memory protection, UID/GID', 'صلاحيات الملفات، حماية الـ memory، الـ UID والـ GID'), right: t('DoS, worms, viruses, identity theft, theft of service', 'حجب الخدمة (DoS)، الـ worms، الفيروسات، سرقة الهوية أو الخدمة') },
      ],
    },
    {
      kind: 'visual',
      id: 'protection',
      title: t('Identity, resources & access decisions', 'الهوية والموارد وقرارات السماح'),
      caption: t('Pick a user and resource to inspect how identity maps to rights.', 'اختار مستخدم ومورد عشان تشوف مطابقة الهوية مع الصلاحيات.'),
    },
    {
      kind: 'flow',
      title: t('User identity & access control', 'الهوية والتحكم في الصلاحيات'),
      steps: [
        { icon: 'user', label: 'User ID (UID/SID)', detail: t('Name + unique number (**one per user**).', 'اسم ورقم فريد (**واحد لكل مستخدم**).'), tone: 'cyan' },
        { icon: 'link', label: 'Bound to objects', detail: t('Attached to **all files & processes** of that user.', 'مربوط بـ **كل ملفات الـ user والـ processes** بتاعته.'), tone: 'violet' },
        { icon: 'users', label: 'Group ID (GID)', detail: t('Groups users for shared access control.', 'بيجمع مستخدمين لإدارة صلاحياتهم معًا.'), tone: 'teal' },
        { icon: 'key', label: 'Privilege escalation', detail: t('Switches to an **effective ID with more rights**.', 'تحول مؤقت لـ **effective ID بصلاحيات أعلى**.'), tone: 'amber' },
      ],
    },

    part(
      t('Computing environments & network models', 'بيئات الحوسبة ونماذج الشبكات'),
      t('From stand-alone PCs and mobile sensors to distributed, client–server, and P2P networks.', 'من الأجهزة التقليدية والموبايل لحد الأنظمة الموزعة والـ client–server والـ P2P.'),
    ),
    {
      kind: 'table',
      caption: t('Traditional, Mobile, and Distributed environments.', 'مقارنة البيئات التقليدية والمحمولة والموزعة.'),
      headers: [t('Environment', 'البيئة'), t('Key Traits', 'الخصائص'), t('Networking & Examples', 'الشبكات والأمثلة')],
      rows: [
        [
          t('**Traditional**', '**التقليدية**'),
          t('Stand-alone PCs now networked; **portals** (web access to internal apps); **thin clients** (web terminals: safer, easier upkeep)', 'أجهزة مستقلة متصلة بالإنترنت؛ **portals** للوصول الداخلي؛ **thin clients** بأمان أعلى وصيانة أسهل'),
          t('Wireless laptops; even home PCs run **firewalls**', 'شبكات لاسلكية؛ وحتى أجهزة البيت فيها **firewalls**'),
        ],
        [
          t('**Mobile**', '**المحمولة**'),
          t('Smartphones/tablets with **GPS, gyroscope, camera/video** enabling **augmented reality (AR)**', 'هواتف وتابلت بمزايا **GPS والـ gyroscope والتصوير** لتطبيقات **الواقع المعزز (AR)**'),
          t('**IEEE 802.11** (Wi-Fi) & cellular; leaders: **iOS** & **Android**', 'واي فاي (**IEEE 802.11**) وخلوي؛ الرائدان **iOS** ثم **Android**'),
        ],
        [
          t('**Distributed**', '**الموزعة**'),
          t('Networked **heterogeneous** machines; **network OS** adds file sharing, messages & **single-system impression**', 'أجهزة منفصلة وممكن **مختلفة**؛ والـ **network OS** يوفّر مشاركة ملفات ورسائل **وإحساس نظام واحد**'),
          t('**TCP/IP** over **LAN** (Local), **WAN** (Wide), **MAN** (Metropolitan), **PAN** (Personal Area Network)', '**TCP/IP** عبر **LAN** (محلية)، **WAN** (واسعة)، **MAN** (حضرية)، **PAN** (شخصية)'),
        ],
      ],
    },
    {
      kind: 'visual',
      id: 'network-models',
      title: t('Client–server vs peer-to-peer', 'الـ Client–server مقابل الـ P2P'),
      caption: t('Fixed roles in client–server; flexible peer roles in P2P.', 'أدوار ثابتة في الـ client–server؛ وأدوار مرنة في الـ P2P.'),
    },
    {
      kind: 'versus',
      title: t('Client–Server vs Peer-to-Peer (P2P)', 'Client–Server مقابل Peer-to-Peer'),
      left: { title: 'Client–server', icon: 'server', tone: 'cyan', tagline: t('Servers answer smart-PC client requests', 'الـ servers ترد على طلبات الـ clients') },
      right: { title: 'Peer-to-peer (P2P)', icon: 'network', tone: 'violet', tagline: t('Every node is an equal peer', 'كل node بتشتغل كـ peer متساوية') },
      rows: [
        { aspect: t('Roles', 'الأدوار'), left: t('Fixed (smart PCs replaced dumb terminals)', 'ثابتة (الـ smart PCs بدلت الـ dumb terminals)'), right: t('Each node acts as client, server, or both', 'كل node تشتغل client أو server أو الاتنين') },
        { aspect: t('Types / Joining', 'الأنواع / الانضمام'), left: t('**Compute-server** (e.g., DB) & **file-server** (store/retrieve files)', '**Compute-server** (قواعد بيانات) مع **file-server** (ملفات)'), right: t('Register with **central lookup service**, or **broadcast** via **discovery protocol**', 'تسجيل في **central lookup service** أو **broadcast** عبر **discovery protocol**') },
        { aspect: t('Examples', 'أمثلة'), left: t('Web, DB, file servers', 'سيرفرات الويب وقواعد البيانات والملفات'), right: t('Napster, Gnutella, VoIP (Skype)', 'Napster، Gnutella، ومكالمات VoIP مثل Skype') },
      ],
      verdict: t('P2P is another model of a distributed system.', 'الـ P2P نموذج تاني من الأنظمة الموزعة (distributed systems).'),
      trap: t(
        'P2P may use a central **lookup** directory to locate peers, but has **no central data server** — every node can serve.',
        'الـ P2P ممكن يستخدم **lookup** مركزي للبحث، بس مفيش **server مركزي** للبيانات — كل node تقدر تخدم.',
      ),
    },

    part(
      t('Virtualization & cloud computing', 'الـ Virtualization والـ Cloud Computing'),
      t('Running guest OSs on shared hardware, extended across the Internet as cloud services.', 'تشغيل أنظمة تشغيل ضيفة فوق hardware مشترك، وامتدادها عبر الإنترنت كـ cloud.'),
    ),
    {
      kind: 'definition',
      term: 'Virtual Machine (Virtualization)',
      definition: t(
        'Abstracts the hardware of ==one single computer== into ==several different execution environments== — letting guest OSs run under a **VMM (Virtual Machine Manager)**.',
        'تجرّد hardware ==كمبيوتر واحد== إلى ==عدة بيئات تشغيل مختلفة== — وتسمح لـ guest OSs تشتغل تحت إدارة **VMM (Virtual Machine Manager)**.',
      ),
      detail: t(
        'VMMs can also run **natively** on bare hardware, acting as the host themselves without a separate host OS.',
        'ويقدر الـ VMM يشتغل **مباشرة على الـ hardware** (natively) ويبقى هو نفسه الـ host بدون host OS تحته.',
      ),
      trap: t(
        'Final-exam trap: a virtual machine turns **ONE** physical computer into **SEVERAL** environments — NEVER several computers into one!',
        'فخ فاينل: الـ virtual machine بتحوّل **جهاز واحد** لـ **عدة بيئات** — مش عدة أجهزة في بيئة واحدة!',
      ),
    },
    {
      kind: 'visual',
      id: 'virtualization-stack',
      title: t('Non-virtual vs VMs vs emulation', 'النظام العادي مقابل الـ VMs والـ emulation'),
      caption: t('Multiple isolated guest kernels sharing one physical machine through a VMM.', 'عدة guest kernels معزولة بتشارك جهاز واحد عبر الـ VMM.'),
    },
    {
      kind: 'versus',
      title: t('Virtualization vs Emulation & Interpretation', 'الـ Virtualization مقابل الـ Emulation والـ Interpretation'),
      left: { title: 'Virtualization', icon: 'layers', tone: 'teal', tagline: t('Same CPU, near-native speed', 'نفس الـ CPU، سرعة قريبة للأصل') },
      right: { title: 'Emulation & Interpretation', icon: 'repeat', tone: 'rose', tagline: t('Different CPU or non-native code, slowest', 'CPU مختلف أو كود غير مترجم، الأبطأ') },
      rows: [
        { aspect: t('Mechanism', 'الآلية'), left: t('Host & guest OSs both **natively compiled** for the same CPU via a VMM', 'الـ host والـ guest مترجمين مباشرة (**natively compiled**) لنفس الـ CPU عبر VMM'), right: t('**Emulation**: source CPU ≠ target CPU (PowerPC → x86). **Interpretation**: translates non-native language code step by step', '**Emulation**: اختلاف نوع الـ CPU (من PowerPC إلى x86). **Interpretation**: تنفيذ لغة غير مترجمة لـ native code سطر بسطر') },
        { aspect: t('Speed', 'السرعة'), left: t('Near native', 'قريبة من سرعة الجهاز الفعلي'), right: t('**Generally the slowest method**', '**عمومًا أبطأ طريقة**') },
      ],
    },
    {
      kind: 'table',
      caption: t(
        '**Cloud computing** (logical extension of virtualization; e.g., Amazon EC2 pay-per-use; OS + VMM + cloud tools + firewalls + load balancers): Deployment & Service models.',
        'الـ **cloud computing** (امتداد للـ virtualization مثل Amazon EC2 بالدفع حسب الاستخدام، مع الـ firewalls والـ load balancers): نماذج النشر والخدمة.',
      ),
      headers: [t('Type', 'النوع'), t('Model', 'النموذج'), t('Provides / Access', 'الوصف'), t('Example', 'مثال')],
      rows: [
        [t('Deploy', 'نشر'), t('**Public**', '**Public** (عامة)'), t('Available over Internet to **anyone paying**', 'متاحة عبر الإنترنت **لأي حد يدفع**'), t('Amazon EC2', 'خدمات Amazon EC2')],
        [t('Deploy', 'نشر'), t('**Private**', '**Private** (خاصة)'), t('Run by one company **for its own use**', 'تشغّلها شركة **لاستخدامها فقط**'), t('Internal data center', 'سحابة داخلية لشركة')],
        [t('Deploy', 'نشر'), t('**Hybrid**', '**Hybrid** (هجينة)'), t('Combines **public & private** components', 'تجمع بين الـ **public والـ private**'), t('Private DB + public web', 'بيانات خاصة + واجهة عامة')],
        [t('Service', 'خدمة'), t('**SaaS**', '**SaaS** (تطبيقات)'), t('Ready **applications** via Internet', '**تطبيقات** جاهزة عبر الإنترنت'), t('Word processor', 'محرر نصوص سحابي')],
        [t('Service', 'خدمة'), t('**PaaS**', '**PaaS** (منصة)'), t('Ready **software stack** for apps', '**Software stack** جاهز للتطبيقات'), t('Database server', 'سيرفر قاعدة بيانات')],
        [t('Service', 'خدمة'), t('**IaaS**', '**IaaS** (بنية)'), t('Raw **servers or storage** via Internet', '**سيرفرات أو تخزين** عبر الإنترنت'), t('Backup storage', 'تخزين للنسخ الاحتياطي')],
      ],
    },

    part(
      t('Real-time embedded & open-source OSs', 'الأنظمة المدمجة بالزمن الحقيقي ومفتوحة المصدر'),
      t('Most prevalent computers on earth, plus OSs distributed as source code.', 'أكتر الكمبيوترات انتشارًا، والأنظمة المتاحة بكودها المصدري.'),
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
            '**Most prevalent** computers (little/no UI; some have no OS). A ==real-time OS== has **well-defined fixed time constraints** — operation is **correct only if constraints are met**.',
            '**أكتر الكمبيوترات انتشارًا** (بواجهة بسيطة أو بدونها، وبعضها بدون OS). والـ ==real-time OS== ليه **قيود زمنية ثابتة** — النتيجة **صح بس لو الوقت اتحقق**.',
          ),
          tone: 'amber',
        },
        {
          icon: 'copyleft',
          title: 'Open-source OSs',
          tag: 'FSF · GPL',
          body: t(
            'Available in **source-code format** (counter to copy protection & **DRM**); started by **FSF** under copyleft **GPL** (e.g., **GNU/Linux**, **BSD UNIX** / Mac OS X core).',
            'متاحة بـ **source code** (ضد حماية النسخ والـ **DRM**)؛ بدأتها **FSF** برخصة copyleft **GPL** (مثل **GNU/Linux**، **BSD UNIX** ونواة Mac OS X).',
          ),
          chips: ['FSF', 'GPL', 'copyleft', 'GNU/Linux', 'BSD'],
          tone: 'teal',
        },
      ],
    },
    {
      kind: 'details',
      title: t('Reference drawer: VM use cases, Cloud request path & Free VMMs', 'مرجع إضافي: استخدامات الـ VMs، مسار طلب الـ Cloud، وبرامج الـ VMM المجانية'),
      badge: 'Reference',
      blocks: [
        {
          kind: 'list',
          title: t('Four VM use cases', 'أربع استخدامات للـ VMs'),
          items: [
            t('Run multiple OSs on one laptop (e.g., Mac OS X host + Windows guest; VMware running WinXP guests on WinXP host).', 'تشغيل عدة أنظمة على جهاز واحد (مثل Mac OS X مع Windows، أو VMware بـ WinXP guests فوق WinXP host).'),
            t('Develop and QA-test apps across multiple OSs without multiple machines.', 'تطوير واختبار (QA) تطبيقات لعدة أنظمة من جهاز واحد.'),
            t('Execute and manage isolated compute environments inside data centers.', 'تشغيل وإدارة بيئات الحوسبة المعزولة داخل مراكز البيانات.'),
          ],
        },
        {
          kind: 'lead',
          text: t(
            '**Cloud request flow:** `Internet → Firewall → Cloud customer interface → Load balancer → VMs, servers & storage (managed by cloud management services)`. **Free VMMs for exploration:** **VMware Player** (free on Windows) and **VirtualBox** (open-source, cross-platform).',
            '**مسار طلب الـ Cloud:** `Internet → Firewall → Cloud customer interface → Load balancer → VMs, servers & storage` تحت إدارة خدمات الـ cloud management. **أدوات VMM مجانية للتجربة:** **VMware Player** (مجاني على Windows) مع **VirtualBox** (مفتوح المصدر لعدة أنظمة).',
          ),
        },
      ],
    },
    {
      kind: 'exam',
      title: t('Final-exam radar: virtual machine abstraction', 'رادار الفاينل: تعريف الـ virtual machine'),
      body: t(
        'One final T/F tests the **fundamental idea behind a virtual machine** — verify the direction (**one** computer into **several** environments). Keep Protection vs Security, SaaS/PaaS/IaaS, and Real-Time OS definitions ready.',
        'سؤال فاينل صح وغلط على **الفكرة الأساسية للـ virtual machine** — راجع الاتجاه (**جهاز واحد** لـ **عدة بيئات**). وخلي تعريفات الـ protection مقابل الـ security وطبقات السحابة والـ real-time OS جاهزة.',
      ),
      refs: ['s11-virtual-machine-tf'],
    },
    {
      kind: 'recap',
      items: [
        t('==Protection== = internal access control (UID, GID, privilege escalation); ==security== = attack defense.', 'الـ ==protection== = تحكم في الصلاحيات (الـ UID والـ GID والـ escalation)؛ والـ ==security== = دفاع ضد الهجمات.'),
        t('Environments: Traditional, Mobile (GPS/AR, iOS/Android), Distributed (LAN/WAN/MAN/PAN, TCP/IP), Client–Server vs P2P.', 'البيئات: التقليدية، المحمولة (GPS/AR)، الموزعة (LAN/WAN/MAN/PAN)، والـ client–server مقابل الـ P2P.'),
        t('==Virtual machine== abstracts **one computer** into **several environments** via a **VMM**; **emulation** translates across CPUs (slowest).', 'الـ ==virtual machine== بتجرّد **جهاز واحد** لـ **عدة بيئات** عبر **VMM**؛ والـ **emulation** بتترجم بين CPUs مختلفة (الأبطأ).'),
        t('**Cloud**: Public / Private / Hybrid; **SaaS** (apps) / **PaaS** (stack) / **IaaS** (servers & storage).', 'الـ **cloud**: عام/خاص/هجين؛ وخدمات **SaaS** (تطبيقات) ثم **PaaS** (منصة) ثم **IaaS** (سيرفرات وتخزين).'),
        t('**Real-time OS**: fixed time constraints; **Open-source**: FSF, copyleft GPL, GNU/Linux, BSD.', 'الـ **real-time OS**: قيود زمنية ثابتة؛ والـ **open source**: الـ FSF ورخصة الـ GPL، ومن أمثلتها GNU/Linux ثم BSD.'),
      ],
    },
  ],
  examFocus: [
    t('Virtualization direction: **one** computer abstracted into **several** execution environments (never reversed).', 'اتجاه الـ virtualization: **جهاز واحد** يتجرّد لـ **عدة بيئات تشغيل** (مش العكس).'),
    t('Contrast **Protection** vs **Security**, **Emulation** (different CPU, slowest) vs **Virtualization**, and **SaaS / PaaS / IaaS**.', 'فرّق بين الـ **Protection** والـ **Security**، والـ **Emulation** مقابل الـ **Virtualization**، والـ **SaaS / PaaS / IaaS**.'),
  ],
  keyTerms: [
    { term: 'Protection', definition: t('Controlling access of processes or users to OS resources.', 'التحكم في وصول الـ processes والمستخدمين لموارد النظام.') },
    { term: 'Security', definition: t('Defense of the system against internal and external attacks.', 'الدفاع عن النظام ضد الهجمات الداخلية والخارجية.') },
    { term: 'Peer-to-peer (P2P)', definition: t('Distributed model where every node acts as client, server, or both.', 'نموذج موزع كل node فيه بتشتغل client أو server أو الاتنين.') },
    { term: 'Virtual machine / VMM', definition: t('Abstracts one computer into several isolated execution environments.', 'تجريد يحوّل جهاز واحد لعدة بيئات تشغيل معزولة عبر الـ VMM.') },
    { term: 'Emulation', definition: t('Translating code across different CPU types — slowest method.', 'ترجمة الكود بين معماريات CPU مختلفة — أبطأ طريقة.') },
    { term: 'SaaS / PaaS / IaaS', definition: t('Apps / software stack / servers & storage delivered as cloud services.', 'تطبيقات (SaaS) / منصة (PaaS) / سيرفرات وتخزين (IaaS) كخدمات سحابية.') },
    { term: 'Real-time OS', definition: t('OS with fixed time constraints; correct only if deadlines are met.', 'نظام بقيود زمنية ثابتة؛ صحيح فقط عند الالتزام بالوقت.') },
  ],
}
