import type { Section } from '../../types'
import { part, t } from './helpers'

/** Chapter 1 — Section 8: Process, memory, file-system, and mass-storage management. */
export const resourceManagement: Section = {
  id: 'resource-management',
  order: 8,
  kicker: 'Lesson 08',
  title: 'Process, Memory & Storage Management',
  shortTitle: 'Process, Memory & Storage',
  examWeight: 'core',
  summary: t(
    'The OS’s three core management duties in Chapter 1: active processes (one PC per thread), RAM management for code and data, and the file abstraction over disks and tertiary storage.',
    'المهام التلاتة الأساسية لإدارة الموارد في شابتر 1: الـ processes النشطة (بـ PC لكل thread)، وإدارة الـ memory للكود والبيانات، وتجريد وسائط التخزين في صورة files وأقراص مُدارة.',
  ),
  tldr: t(
    'A ==process== is an active **program in execution** (one PC per thread); memory management tracks and allocates RAM for code/data, while storage management abstracts media into ==files==, directories, and managed disks.',
    'الـ ==process== هي **برنامج قيد التنفيذ** (ولكل thread فيها PC خاص بيه)؛ وإدارة الـ memory بتتبع وتخصّص الـ RAM للكود والبيانات، وإدارة الـ storage بتجرّد الوسائط لـ ==files== وأقراص مُدارة.',
  ),
  estimatedMinutes: 11,
  quizId: 'quiz-resource-management',
  blocks: [
    part(
      t('Process management', 'إدارة الـ Processes'),
      t(
        'Many user and system processes run concurrently by **multiplexing the CPUs** among processes and threads.',
        'النظام بيشغّل عدد كبير من الـ user والـ system processes معًا عن طريق **تقسيم وقت الـ CPUs (multiplexing)** بين الـ processes والـ threads.',
      ),
    ),
    {
      kind: 'definition',
      term: 'Process',
      definition: t(
        'A ==program in execution== — the active **unit of work** within the system.',
        '==برنامج قيد التنفيذ (program in execution)== — وهو **وحدة العمل النشطة** جوه النظام.',
      ),
    },
    {
      kind: 'versus',
      title: t('Program vs Process', 'البرنامج مقابل العملية'),
      left: { title: 'Program', icon: 'file', tone: 'violet', tagline: t('**Passive** entity on disk', 'كيان **ساكن (passive)** على القرص') },
      right: { title: 'Process', icon: 'play', tone: 'cyan', tagline: t('**Active** entity in execution', 'كيان **نشط (active)** قيد التنفيذ') },
      rows: [
        { aspect: t('State', 'الحالة'), left: t('Static code & data file', 'ملف كود وبيانات ثابت'), right: t('Running code with PC & registers', 'كود شغّال معاه PC ومسجّلات (registers)') },
        { aspect: t('Resources', 'الموارد'), left: t('Disk space only', 'مساحة قرص فقط'), right: t('CPU, memory, I/O, files, init data', 'الـ CPU والـ memory والـ I/O والملفات وبيانات التهيئة') },
        { aspect: t('On exit', 'عند الانتهاء'), left: t('Never runs on its own', 'لا يعمل من تلقاء نفسه'), right: t('Termination **reclaims** reusable resources', 'الانتهاء **يسترجع** الموارد القابلة لإعادة الاستخدام') },
      ],
      verdict: t(
        'One program can spawn many processes (e.g., opening an editor twice creates two processes).',
        'برنامج واحد ممكن يعمل أكتر من process (فتح نفس المحرر مرتين بينشئ اتنين processes).',
      ),
    },
    {
      kind: 'versus',
      title: t('Single-threaded vs Multi-threaded', 'Single-threaded مقابل Multi-threaded'),
      left: { title: 'Single-threaded', icon: 'target', tone: 'amber', tagline: t('**One program counter (PC)**', '**Program counter واحد**') },
      right: { title: 'Multi-threaded', icon: 'split', tone: 'teal', tagline: t('**One PC per thread**', '**PC مستقل لكل thread**') },
      rows: [
        { aspect: t('Execution', 'التنفيذ'), left: t('Executes instructions **sequentially, one at a time**', 'بتنفّذ الأوامر **بالتتابع، واحد ورا التاني**'), right: t('Multiple concurrent paths, each tracking its own next instruction', 'مسارات تنفيذ متعددة، كل thread عارف أمره الجاي بالـ PC بتاعه') },
      ],
    },
    {
      kind: 'cards',
      title: t('Six process-management activities', 'الأنشطة الستة لإدارة الـ processes'),
      columns: 3,
      items: [
        { icon: 'plus', tag: '1', title: 'Create & delete', body: t('Creating and deleting both **user and system** processes.', 'إنشاء وحذف **الـ user والـ system** processes.'), tone: 'cyan' },
        { icon: 'list', tag: '2', title: 'Schedule', body: t('Assigning processes and threads onto CPUs.', 'جدولة الـ processes والـ threads على الـ CPUs.'), tone: 'violet' },
        { icon: 'pause', tag: '3', title: 'Suspend & resume', body: t('Pausing execution temporarily and resuming later.', 'إيقاف الـ process مؤقتًا واستكمالها لاحقًا.'), tone: 'amber' },
        { icon: 'workflow', tag: '4', title: 'Synchronization', body: t('Coordinating shared-data access to prevent corruption.', 'تنسيق الوصول للبيانات المشتركة لمنع التضارب.'), tone: 'teal' },
        { icon: 'send', tag: '5', title: 'Communication', body: t('Enabling safe message/data exchange (IPC).', 'تبادل البيانات والرسائل بين الـ processes بأمان.'), tone: 'rose' },
        { icon: 'lock', tag: '6', title: 'Deadlock handling', body: t('Preventing or breaking circular waits.', 'منع أو فك حالة الجمود (deadlock) الدائرية.'), tone: 'lime' },
      ],
    },

    part(
      t('Memory management', 'إدارة الذاكرة (Memory Management)'),
      t(
        'All data must be in RAM before/after processing and all instructions must be in RAM to execute — keeping multiple programs resident **improves CPU utilization and user response**.',
        'كل البيانات لازم تكون في الـ RAM قبل وبعد المعالجة وكل الأوامر لازم تكون فيها عشان تتنفّذ — وإبقاء عدة برامج في الـ RAM **بيرفع استغلال الـ CPU ويسرّع الاستجابة**.',
      ),
    ),
    {
      kind: 'cards',
      title: t('Three memory-management activities', 'أنشطة إدارة الـ memory التلاتة'),
      columns: 3,
      items: [
        { icon: 'eye', tag: '1', title: 'Keep track', body: t('Track which RAM parts are used **and by whom**.', 'متابعة الأجزاء المستخدمة في الـ RAM **ومين بيستخدمها**.'), tone: 'cyan' },
        { icon: 'refresh', tag: '2', title: 'Decide moves', body: t('Choose which processes/data **move in and out** of RAM.', 'تحديد أنهي processes وبيانات **تدخل وتخرج** من الـ RAM.'), tone: 'violet' },
        { icon: 'package', tag: '3', title: 'Allocate / free', body: t('Allocate and deallocate RAM space **as needed**.', 'تخصيص وتحرير مساحة الـ RAM **حسب الحاجة**.'), tone: 'teal' },
      ],
    },

    part(
      t('Storage & mass-storage management', 'إدارة التخزين والـ Mass Storage'),
      t(
        'The OS hides physical media differences behind a uniform logical unit — the ==file==.',
        'نظام التشغيل بيخفي اختلاف وسائط التخزين ورا وحدة منطقية موحّدة — الـ ==file==.',
      ),
    ),
    {
      kind: 'layers',
      title: t('The file abstraction', 'تجريد الملفات (File Abstraction)'),
      caption: t(
        'The OS implements the ==abstract concept of a file== by managing mass-storage media and their controlling devices.',
        'الـ OS بيطبّق ==المفهوم المجرد للملف (file)== عن طريق إدارة وسائط الـ mass storage والأجهزة المتحكمة فيها.',
      ),
      layers: [
        { label: 'File', icon: 'file', tone: 'cyan', detail: t('Named logical storage unit seen by apps and users.', 'وحدة تخزين منطقية ليها اسم بيشوفها المستخدم.') },
        { label: 'File system', icon: 'folder', tone: 'violet', detail: t('Organizes files in **directories** with **access control**.', 'بينظّم الملفات في **directories** ومعاها **access control**.') },
        {
          label: 'Device (disk or tape drive)',
          icon: 'disk',
          tone: 'amber',
          detail: t('Media vary in speed, capacity, transfer rate, and access: **sequential** (in order, tape) vs **random** (direct jump, disk).', 'تختلف في السرعة والسعة ومعدل النقل والوصول: **تسلسلي (sequential)** كالشريط مقابل **عشوائي (random)** كالقرص.'),
          chips: ['speed', 'capacity', 'transfer rate', 'sequential vs random'],
        },
      ],
    },
    {
      kind: 'cards',
      title: t('File-system management activities', 'أنشطة نظام الملفات'),
      columns: 4,
      items: [
        { icon: 'plus', title: 'Create & delete', body: t('Creating and deleting files and directories.', 'إنشاء وحذف الملفات والمجلدات.'), tone: 'cyan' },
        { icon: 'terminal', title: 'Primitives', body: t('Low-level operations (`open`, `read`, `write`) to manipulate files.', 'أوامر أساسية (`open`، `read`، `write`) للتعامل مع الملفات.'), tone: 'violet' },
        { icon: 'disk', title: 'Mapping', body: t('**Mapping logical files onto secondary storage**.', '**ربط الملفات المنطقية بـ secondary storage**.'), tone: 'amber' },
        { icon: 'archive', title: 'Backup', body: t('Backing up files onto stable (non-volatile) media.', 'نسخ احتياطي على وسائط تخزين ثابتة (non-volatile).'), tone: 'teal' },
      ],
    },
    {
      kind: 'cards',
      title: t('Mass-storage & tertiary-storage management', 'إدارة الـ Mass Storage والـ Tertiary Storage'),
      intro: t(
        'Disks store long-term data — **computer operation speed hinges on the disk subsystem and its algorithms**.',
        'الأقراص بتحفظ البيانات طويلة المدى — **وسرعة تشغيل الكمبيوتر بتعتمد على الـ disk subsystem وخوارزمياته**.',
      ),
      columns: 2,
      items: [
        { icon: 'search', title: 'Free-space management', body: t('Tracking free disk blocks.', 'متابعة الـ disk blocks الفاضية.'), tone: 'cyan' },
        { icon: 'package', title: 'Storage allocation', body: t('Choosing where data blocks sit on disk.', 'تحديد أماكن حفظ الملفات على القرص.'), tone: 'violet' },
        { icon: 'list', title: 'Disk scheduling', body: t('Ordering pending disk I/O requests.', 'ترتيب طلبات القراءة والكتابة المنتظرة.'), tone: 'teal' },
        { icon: 'tape', title: 'Tertiary (Optical & Tape)', tag: 'WORM vs RW', body: t('Slower archival media managed by OS/apps: **WORM** (write once, read many) or **RW** (rewritable).', 'وسائط أرشفة أبطأ (ضوئية وشرائط) بتديرها الـ OS أو التطبيقات: **WORM** (كتابة مرة وقراءة كتير) أو **RW** (قابلة لإعادة الكتابة).'), tone: 'amber' },
      ],
    },
    {
      kind: 'exam',
      title: t('Final-exam radar: process definition & file abstraction', 'رادار الفاينل: تعريف الـ process وتجريد الـ file'),
      body: t(
        'Two final checks live here: a fill-in on the exact definition of a **process** (“program in execution”) and a T/F verifying how the OS implements the abstract concept of a **file** by managing mass-storage media and their controlling devices.',
        'سؤالين فاينل هنا: أكمل مباشر على تعريف الـ **process** («برنامج قيد التنفيذ»)، وصح وغلط على إزاي الـ OS بيطبّق المفهوم المجرد للـ **file** بإدارة وسائط الـ mass storage والأجهزة المتحكمة فيها.',
      ),
      refs: ['s6-process-fill', 's8-file-abstraction-tf'],
    },
    {
      kind: 'recap',
      items: [
        t('==Process== = program in execution (active); program = passive; termination reclaims resources.', 'الـ ==process== = برنامج قيد التنفيذ (نشط)؛ البرنامج ساكن؛ والانتهاء بيسترجع الموارد.'),
        t('Single-threaded = **1 PC**; multi-threaded = **1 PC per thread**; concurrency via CPU multiplexing.', 'الـ single-threaded بـ **PC واحد**؛ والـ multi-threaded بـ **PC لكل thread**؛ والـ concurrency بتقسيم وقت الـ CPU.'),
        t('Process (6): create/delete, schedule, suspend/resume, sync, communicate, deadlock.', 'مهام الـ process (6): إنشاء/حذف، جدولة، إيقاف/استكمال، تزامن، تواصل، ومعالجة الـ deadlock.'),
        t('Memory (3): track usage, decide moves in/out, allocate/deallocate.', 'مهام الـ memory (3): متابعة الاستخدام، تحديد الدخول/الخروج، والتخصيص/التحرير.'),
        t('==File== = logical unit abstracting physical devices; file system (4): create/delete, primitives, mapping, backup.', 'الـ ==file== = وحدة منطقية تجرّد الأجهزة؛ ونظام الملفات (4): إنشاء/حذف، أوامر أساسية، ربط بالتخزين، ونسخ احتياطي.'),
        t('Mass storage (3): free space, allocation, disk scheduling; tertiary (optical/tape) = **WORM** or **RW**.', 'الـ mass storage (3): المساحة الفاضية، التخصيص، جدولة القرص؛ والـ tertiary إما **WORM** أو **RW**.'),
      ],
    },
  ],
  examFocus: [
    t('Fill-in trigger: “A **process** is a program in execution” — active entity vs passive program.', 'مفتاح الأكمل: الـ **process** هي «program in execution» — كيان نشط مقابل البرنامج الساكن.'),
    t('File abstraction T/F: OS implements **files** by managing mass-storage media and their devices.', 'صح وغلط الـ file: الـ OS بيطبّق الملفات بإدارة وسائط الـ mass storage وأجهزتها.'),
  ],
  keyTerms: [
    { term: 'Process', definition: t('A program in execution; the active unit of work.', 'برنامج قيد التنفيذ؛ وحدة العمل النشطة.') },
    { term: 'Program counter', definition: t('Next-instruction pointer; one per thread.', 'مؤشر الأمر الجاي؛ واحد لكل thread.') },
    { term: 'File', definition: t('Logical storage unit abstracting physical media.', 'وحدة تخزين منطقية تجرّد الوسائط الفيزيائية.') },
    { term: 'WORM / RW', definition: t('Write-once read-many vs rewritable tertiary media.', 'وسائط أرشفة للكتابة مرة واحدة (WORM) مقابل قابلة لإعادة الكتابة (RW).') },
  ],
}
