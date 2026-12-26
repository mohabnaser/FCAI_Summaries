import type { Section } from '../../types'
import { part, t } from './helpers'

/** Chapter 1 — Section 8: Process, memory, file-system, and mass-storage management. */
export const resourceManagement: Section = {
  id: 'resource-management',
  order: 8,
  kicker: 'Lesson 08',
  title: 'Process, Memory & Storage Management',
  shortTitle: 'Process, Memory & Storage',
  summary: t(
    'The OS’s three core management domains: active processes (one PC per thread), RAM allocation for code and data, and the logical file abstraction over mass and tertiary storage.',
    'المجالات التلاتة الأساسية لإدارة الموارد في شابتر 1: الـ processes النشطة (بـ PC مستقل لكل thread)، وإدارة الـ memory للكود والبيانات، وتجريد وسائط التخزين في صورة files وأقراص مُدارة.',
  ),
  tldr: t(
    'A ==process== is an active **program in execution** (multi-threaded processes keep **one PC per thread**, not a shared PC); memory management tracks and allocates RAM, while storage management abstracts media into ==files==, directories, and managed disks.',
    'الـ ==process== هي **برنامج قيد التنفيذ** (وفي الـ multi-threaded لكل thread الـ PC الخاص بيه مش مشترك)؛ وإدارة الـ memory بتتبع وتخصّص الـ RAM، وإدارة التخزين بتجرّد الوسائط لـ ==files== وأقراص مُدارة.',
  ),
  estimatedMinutes: 10,
  quizId: 'quiz-resource-management',
  blocks: [
    part(
      t('Process management', 'إدارة الـ Processes'),
      t(
        'A system runs many user and system processes concurrently by **multiplexing the CPUs** among processes and threads.',
        'النظام بيشغّل عدد كبير من الـ user والـ system processes بالتوازي عبر **تقسيم وقت الـ CPUs (multiplexing)** بين الـ processes والـ threads.',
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
      left: { title: 'Program', icon: 'file', tone: 'violet', tagline: t('**Passive** entity stored on disk', 'كيان **ساكن (passive)** على القرص') },
      right: { title: 'Process', icon: 'play', tone: 'cyan', tagline: t('**Active** entity in execution', 'كيان **نشط (active)** قيد التنفيذ') },
      rows: [
        { aspect: t('Resources', 'الموارد'), left: t('Static file on disk', 'ملف ثابت على القرص'), right: t('CPU, memory, I/O, files, initialization data', 'الـ CPU، والـ memory، والـ I/O، والملفات، وبيانات التهيئة') },
        { aspect: t('Termination', 'عند الانتهاء'), left: t('Never runs on its own', 'لا يعمل من تلقاء نفسه'), right: t('Termination **reclaims** any reusable resources', 'الانتهاء **يسترجع** الموارد القابلة لإعادة الاستخدام') },
      ],
    },
    {
      kind: 'versus',
      title: t('Single-threaded vs Multi-threaded process', 'Single-threaded مقابل Multi-threaded'),
      left: { title: 'Single-threaded', icon: 'target', tone: 'amber', tagline: t('Has **one program counter (PC)**', 'عندها **program counter واحد**') },
      right: { title: 'Multi-threaded', icon: 'split', tone: 'teal', tagline: t('Has ==one program counter per thread==', 'عندها ==program counter مستقل لكل thread==') },
      rows: [
        { aspect: t('Next instruction', 'الأمر التالي'), left: t('One PC tracks sequential execution, one instruction at a time', 'PC واحد يتتبع التنفيذ التسلسلي أمرًا تلو الآخر'), right: t('**Each thread** has its own PC — they do **NOT** share one common PC', '**كل thread** ليه PC خاص بيه يحدد أمره الجاي — **مش** PC واحد مشترك') },
      ],
      trap: t(
        'A multi-threaded process has **one program counter per thread** — never a single common program counter shared by all threads.',
        'الـ multi-threaded process فيها **PC خاص بكل thread** — مش PC واحد مشترك لكل الـ threads.',
      ),
    },
    {
      kind: 'cards',
      title: t('Six process-management activities', 'الأنشطة الستة لإدارة الـ processes'),
      columns: 3,
      items: [
        { icon: 'plus', tag: '1', title: 'Create & delete', body: t('Creating and deleting **both user and system** processes.', 'إنشاء وحذف **الـ user والـ system processes معًا**.'), tone: 'cyan' },
        { icon: 'list', tag: '2', title: 'Schedule', body: t('Scheduling processes and threads onto the CPUs.', 'جدولة الـ processes والـ threads على الـ CPUs.'), tone: 'violet' },
        { icon: 'pause', tag: '3', title: 'Suspend & resume', body: t('Suspending and resuming process execution.', 'إيقاف العملية مؤقتًا واستكمالها لاحقًا.'), tone: 'amber' },
        { icon: 'workflow', tag: '4', title: 'Synchronization', body: t('Providing mechanisms for process synchronization.', 'توفير آليات لتزامن العمليات ومنع تضارب البيانات.'), tone: 'teal' },
        { icon: 'send', tag: '5', title: 'Communication', body: t('Providing mechanisms for process communication.', 'توفير آليات لتواصل وتبادل البيانات بين العمليات.'), tone: 'rose' },
        { icon: 'lock', tag: '6', title: 'Deadlock handling', body: t('Providing mechanisms for deadlock handling.', 'توفير آليات للتعامل مع الـ deadlock.'), tone: 'lime' },
      ],
    },

    part(
      t('Memory management', 'إدارة الذاكرة (Memory Management)'),
      t(
        'All data must be in memory before and after processing, and all instructions must be in memory to execute — memory management decides what lives in RAM to optimize CPU utilization and response.',
        'كل البيانات لازم تكون في الـ memory قبل وبعد المعالجة وكل الأوامر لازم تكون فيها للتنفيذ — وإدارة الـ memory بتحدد إيه اللي يفضل في الـ RAM لرفع استغلال الـ CPU وسرعة الاستجابة.',
      ),
    ),
    {
      kind: 'cards',
      title: t('Three memory-management activities', 'أنشطة إدارة الـ memory التلاتة'),
      columns: 3,
      items: [
        { icon: 'eye', tag: '1', title: 'Keep track', body: t('Keep track of which parts of memory are currently used **and by whom**.', 'متابعة الأجزاء المستخدمة حاليًا في الـ RAM **ومين بيستخدمها**.'), tone: 'cyan' },
        { icon: 'refresh', tag: '2', title: 'Decide moves', body: t('Decide which processes (or parts) and data to **move into and out** of memory.', 'تحديد أنهي عمليات وبيانات **تدخل وتخرج** من الـ RAM.'), tone: 'violet' },
        { icon: 'package', tag: '3', title: 'Allocate & free', body: t('Allocate and deallocate memory space **as needed**.', 'تخصيص وتحرير مساحة الـ RAM **حسب الحاجة**.'), tone: 'teal' },
      ],
    },

    part(
      t('Storage, file-system & mass-storage management', 'إدارة التخزين ونظام الملفات والـ Mass Storage'),
      t(
        'The OS provides a uniform, logical view of storage by abstracting physical media into ==files==.',
        'نظام التشغيل بيقدّم رؤية منطقية موحّدة للتخزين بتجريد الوسائط الفيزيائية في صورة ==ملفات (files)==.',
      ),
    ),
    {
      kind: 'layers',
      title: t('The file abstraction', 'تجريد الملفات (File Abstraction)'),
      caption: t(
        'The OS implements the ==abstract concept of a file== by managing mass-storage media and the devices that control them.',
        'الـ OS بيطبّق ==المفهوم المجرد للملف (file)== عن طريق إدارة وسائط الـ mass storage والأجهزة المتحكمة فيها.',
      ),
      layers: [
        { label: 'File', icon: 'file', tone: 'cyan', detail: t('Uniform logical storage unit seen by users and programs.', 'وحدة تخزين منطقية موحّدة بيشوفها المستخدمون والبرامج.') },
        { label: 'File system', icon: 'folder', tone: 'violet', detail: t('Organizes files into **directories** and enforces **access control**.', 'بينظّم الملفات في **directories** ويطبّق **access control**.') },
        {
          label: 'Physical media & drives',
          icon: 'disk',
          tone: 'amber',
          detail: t('Devices vary in speed, capacity, transfer rate, and access method: **sequential** (tape) vs **random** (disk).', 'الأجهزة تختلف في السرعة والسعة ومعدل النقل وطريقة الوصول: **تسلسلي (sequential)** كالشريط مقابل **عشوائي (random)** كالقرص.'),
          chips: ['speed', 'capacity', 'transfer rate', 'sequential vs random'],
        },
      ],
    },
    {
      kind: 'cards',
      title: t('File-system, mass-storage & tertiary duties', 'مهام نظام الملفات والـ Mass وTertiary Storage'),
      columns: 3,
      items: [
        {
          icon: 'folder',
          tag: 'File system (4)',
          title: 'Files & directories',
          body: t('(1) Create/delete files & directories; (2) primitives to manipulate them; (3) **map files onto secondary storage**; (4) backup onto stable (non-volatile) media.', '(1) إنشاء وحذف الملفات والمجلدات؛ (2) أوامر التعامل معاها؛ (3) **ربط الملفات بالتخزين الثانوي**؛ (4) النسخ الاحتياطي على وسائط ثابتة.'),
          tone: 'cyan',
        },
        {
          icon: 'disk',
          tag: 'Mass storage (3)',
          title: 'Disk subsystem',
          body: t('Computer speed hinges on the disk subsystem: (1) **free-space management**; (2) **storage allocation**; (3) **disk scheduling**.', 'سرعة الجهاز بتعتمد على الـ disk subsystem: (1) **إدارة المساحة الفاضية**؛ (2) **تخصيص التخزين**؛ (3) **جدولة القرص**.'),
          tone: 'violet',
        },
        {
          icon: 'tape',
          tag: 'Tertiary storage',
          title: 'Optical & magnetic tape',
          body: t('Slower archival media managed by the OS or apps: **WORM** (write once, read many) or **RW** (read-write / rewritable).', 'وسائط أرشفة أبطأ: **WORM** (تُكتب مرة وتُقرأ كثيرًا) أو **RW** (قابلة لإعادة الكتابة).'),
          tone: 'amber',
        },
      ],
    },
    {
      kind: 'recap',
      items: [
        t('==Process== = active program in execution; single-threaded = **1 PC**, multi-threaded = **1 PC per thread**; OS creates & deletes **both user and system** processes.', 'الـ ==process== برنامج قيد التنفيذ؛ الـ single-threaded بـ **PC واحد** والـ multi-threaded بـ **PC لكل thread**؛ والـ OS ينشئ ويحذف الـ user والـ system processes معًا.'),
        t('Memory (3): keep track of usage, decide what moves in/out, allocate & deallocate.', 'الـ memory (3): متابعة الاستخدام، تحديد الدخول والخروج، التخصيص والتحرير.'),
        t('==File== = abstract logical unit implemented by managing mass-storage media and controlling devices; mass storage (3): free-space, allocation, disk scheduling.', 'الـ ==file== وحدة منطقية يطبّقها الـ OS بإدارة وسائط الـ mass storage وأجهزتها؛ والـ mass storage (3): المساحة الفاضية، والتخصيص، وجدولة القرص.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Process', definition: t('A program in execution; the active unit of work in a system.', 'برنامج قيد التنفيذ؛ وحدة العمل النشطة في النظام.') },
    { term: 'Program counter', definition: t('Pointer to the next instruction to execute; one per thread in a multi-threaded process.', 'مؤشر التعليمة التالية للتنفيذ؛ واحد مستقل لكل thread.') },
    { term: 'File', definition: t('Logical storage unit abstracting physical mass-storage media and devices.', 'وحدة تخزين منطقية تجرّد وسائط التخزين الفيزيائية وأجهزتها.') },
    { term: 'WORM / RW', definition: t('Write-once read-many vs rewritable tertiary storage media.', 'وسائط أرشفة للكتابة مرة واحدة (WORM) مقابل قابلة لإعادة الكتابة (RW).') },
  ],
}
