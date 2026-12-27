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
      t('A program is a file on the disk; when it runs, it becomes a **process** and needs resources. A **thread** is one line of execution inside a process, and one process can have several. The **program counter (PC)** holds the address of the next instruction. A system runs many processes by **multiplexing the CPUs**, which means sharing CPU time among them.', 'البرنامج ملف على الـ disk، ولما يشتغل بيبقى **process** ومحتاج موارد. الـ **thread** هو خط تنفيذ واحد جوه الـ process، والـ process الواحدة ممكن يبقى فيها كذا thread. والـ **program counter (PC)** فيه عنوان الـ instruction الجاية. والنظام بيشغّل processes كتير بالـ **multiplexing**، يعني بيقسّم وقت الـ CPUs بينهم.'),
    ),
    {
      kind: 'definition',
      term: 'Process',
      definition: t(
        'A ==program in execution== — the active **unit of work** within the system.',
        '==برنامج شغّال (program in execution)==، وهو **وحدة الشغل النشطة** في النظام.',
      ),
    },
    {
      kind: 'versus',
      title: t('Program vs Process', 'الـ Program والـ Process'),
      left: { title: 'Program', icon: 'file', tone: 'violet', tagline: t('**Passive** entity stored on disk', 'كيان **passive** على الـ disk') },
      right: { title: 'Process', icon: 'play', tone: 'cyan', tagline: t('**Active** entity in execution', 'كيان **active** بيتنفّذ') },
      rows: [
        { aspect: t('Resources', 'الموارد'), left: t('Static file on disk', 'ملف ثابت على الـ disk'), right: t('CPU, memory, I/O, files, initialization data', 'الـ CPU، والـ memory، والـ I/O، والملفات، وبيانات التهيئة') },
        { aspect: t('Termination', 'لما تخلص'), left: t('Never runs on its own', 'مبيشتغلش لوحده'), right: t('Termination **reclaims** any reusable resources', 'لما تخلص الـ OS **بيسترجع** أي موارد ينفع تتستخدم تاني') },
      ],
    },
    {
      kind: 'versus',
      title: t('Single-threaded vs Multi-threaded process', 'Single-threaded مقابل Multi-threaded'),
      left: { title: 'Single-threaded', icon: 'target', tone: 'amber', tagline: t('Has **one program counter (PC)**', 'عندها **program counter واحد**') },
      right: { title: 'Multi-threaded', icon: 'split', tone: 'teal', tagline: t('Has ==one program counter per thread==', 'عندها ==program counter مستقل لكل thread==') },
      rows: [
        { aspect: t('Next instruction', 'الـ instruction الجاية'), left: t('One PC tracks sequential execution, one instruction at a time', 'PC واحد، والتنفيذ instruction ورا instruction'), right: t('**Each thread** has its own PC — they do **NOT** share one common PC', '**كل thread** ليه PC خاص بيه، **مش** PC واحد مشترك') },
      ],
      trap: t(
        'A multi-threaded process has **one program counter per thread** — never a single common program counter shared by all threads.',
        'الـ multi-threaded process فيها **PC خاص بكل thread** — مش PC واحد مشترك لكل الـ threads.',
      ),
    },
    {
      kind: 'cards',
      title: t('Six process-management activities', '6 أنشطة لإدارة الـ processes'),
      columns: 3,
      items: [
        { icon: 'plus', tag: '1', title: 'Create & delete', body: t('Creating and deleting **both user and system** processes.', 'إنشاء ومسح **الـ user والـ system processes** الاتنين.'), tone: 'cyan' },
        { icon: 'list', tag: '2', title: 'Schedule', body: t('Scheduling processes and threads onto the CPUs.', 'جدولة الـ processes والـ threads على الـ CPUs.'), tone: 'violet' },
        { icon: 'pause', tag: '3', title: 'Suspend & resume', body: t('Suspending and resuming process execution.', 'نوقف الـ process شوية وبعدين نكمّلها.'), tone: 'amber' },
        { icon: 'workflow', tag: '4', title: 'Synchronization', body: t('Providing mechanisms for process synchronization.', 'طرق للـ synchronization عشان الـ processes متبوّظش data بعض.'), tone: 'teal' },
        { icon: 'send', tag: '5', title: 'Communication', body: t('Providing mechanisms for process communication.', 'طرق عشان الـ processes تكلّم بعضها وتتبادل data.'), tone: 'rose' },
        { icon: 'lock', tag: '6', title: 'Deadlock handling', body: t('Providing mechanisms for deadlock handling.', 'طرق للتعامل مع الـ deadlock.'), tone: 'lime' },
      ],
    },

    part(
      t('Memory management', 'إدارة الذاكرة (Memory Management)'),
      t('The CPU can work only on what is in memory: instructions must be in memory to execute, and data must be in memory before and after processing. But RAM is limited and many processes want it. Memory management decides what stays in RAM, to improve CPU utilization and the response to users.', 'الـ CPU بيشتغل على اللي في الـ memory بس: الأوامر لازم تكون فيها عشان تتنفّذ، والبيانات لازم تكون فيها قبل وبعد المعالجة. بس الـ RAM محدودة و processes كتير عايزاها. إدارة الـ memory بتحدد إيه اللي يفضل في الـ RAM، عشان الـ CPU يفضل مشغول والمستخدم ياخد رد أسرع.'),
    ),
    {
      kind: 'cards',
      title: t('Three memory-management activities', '3 أنشطة لإدارة الـ memory'),
      columns: 3,
      items: [
        { icon: 'eye', tag: '1', title: 'Keep track', body: t('Keep track of which parts of memory are currently used **and by whom**.', 'نتابع أنهي أجزاء من الـ memory مستخدمة **ومين بيستخدمها**.'), tone: 'cyan' },
        { icon: 'refresh', tag: '2', title: 'Decide moves', body: t('Decide which processes (or parts) and data to **move into and out** of memory.', 'نحدد أنهي processes و data **تدخل وتخرج** من الـ memory.'), tone: 'violet' },
        { icon: 'package', tag: '3', title: 'Allocate & free', body: t('Allocate and deallocate memory space **as needed**.', 'ندّي مساحة من الـ memory وناخدها تاني **حسب الحاجة**.'), tone: 'teal' },
      ],
    },

    part(
      t('Storage, file-system & mass-storage management', 'إدارة التخزين ونظام الملفات والـ Mass Storage'),
      t('Disks, SSDs and tapes store data in different ways, but you see the same thing on all of them: files and folders. Hiding the physical details behind a simple idea is called **abstraction**, and here the simple idea is the ==file==. **Mass storage** is the large permanent storage (disks); **tertiary storage** is slower and used for backup and archiving.', 'الـ disk والـ SSD والـ tape بيخزّنوا بطرق مختلفة، بس إنت شايف نفس الحاجة عليهم كلهم: files و folders. إننا نخبّي التفاصيل الفيزيائية ورا فكرة بسيطة ده اسمه **abstraction**، والفكرة البسيطة هنا هي الـ ==file==. الـ **mass storage** هو التخزين الدائم الكبير (disks)، والـ **tertiary storage** أبطأ وبنستخدمه للـ backup والأرشفة.'),
    ),
    {
      kind: 'layers',
      title: t('The file abstraction', 'تجريد الملفات (File Abstraction)'),
      caption: t(
        'The OS implements the ==abstract concept of a file== by managing mass-storage media and the devices that control them.',
        'الـ OS بيطبّق ==المفهوم المجرد للملف (file)== عن طريق إدارة وسائط الـ mass storage والأجهزة المتحكمة فيها.',
      ),
      layers: [
        { label: 'File', icon: 'file', tone: 'cyan', detail: t('Uniform logical storage unit seen by users and programs.', 'وحدة تخزين منطقية بنفس الشكل لكل المستخدمين والبرامج.') },
        { label: 'File system', icon: 'folder', tone: 'violet', detail: t('Organizes files into **directories** and enforces **access control**.', 'بينظّم الملفات في **directories** ويطبّق **access control**.') },
        {
          label: 'Physical media & drives',
          icon: 'disk',
          tone: 'amber',
          detail: t('Devices vary in speed, capacity, transfer rate, and access method: **sequential** (tape) vs **random** (disk).', 'الأجهزة بتختلف في السرعة والسعة والـ transfer rate وطريقة الوصول: **sequential** زي الـ tape أو **random** زي الـ disk.'),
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
          body: t('(1) Create/delete files & directories; (2) primitives to manipulate them; (3) **map files onto secondary storage**; (4) backup onto stable (non-volatile) media.', '(1) إنشاء ومسح الـ files والـ directories؛ (2) أوامر للتعامل معاها؛ (3) **mapping للـ files على الـ secondary storage**؛ (4) backup على تخزين nonvolatile.'),
          tone: 'cyan',
        },
        {
          icon: 'disk',
          tag: 'Mass storage (3)',
          title: 'Disk subsystem',
          body: t('Computer speed hinges on the disk subsystem: (1) **free-space management**; (2) **storage allocation**; (3) **disk scheduling**.', 'سرعة الجهاز بتعتمد على الـ disk subsystem: (1) **free-space management**؛ (2) **storage allocation**؛ (3) **disk scheduling**.'),
          tone: 'violet',
        },
        {
          icon: 'tape',
          tag: 'Tertiary storage',
          title: 'Optical & magnetic tape',
          body: t('Slower archival media managed by the OS or apps: **WORM** (write once, read many) or **RW** (read-write / rewritable).', 'تخزين أبطأ للأرشفة، والـ OS أو الـ apps بيديروه: **WORM** (تكتب مرة وتقرا كتير) أو **RW** (تكتب وتمسح تاني).'),
          tone: 'amber',
        },
      ],
    },
    {
      kind: 'recap',
      items: [
        t('==Process== = active program in execution; single-threaded = **1 PC**, multi-threaded = **1 PC per thread**; OS creates & deletes **both user and system** processes.', 'الـ ==process== برنامج شغّال. الـ single-threaded ليها **PC واحد**، والـ multi-threaded ليها **PC لكل thread**. والـ OS بينشئ ويمسح الـ user والـ system processes.'),
        t('Memory (3): keep track of usage, decide what moves in/out, allocate & deallocate.', 'الـ memory (3): نتابع الاستخدام، نحدد مين يدخل ويخرج، وندّي مساحة وناخدها.'),
        t('==File== = abstract logical unit implemented by managing mass-storage media and controlling devices; mass storage (3): free-space, allocation, disk scheduling.', 'الـ ==file== وحدة منطقية، والـ OS بيعملها بإدارة الـ mass storage والأجهزة بتاعته. والـ mass storage (3): free-space و allocation و disk scheduling.'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Process', definition: t('A program in execution; the active unit of work in a system.', 'برنامج شغّال، وهو وحدة الشغل النشطة في النظام.') },
    { term: 'Program counter', definition: t('Pointer to the next instruction to execute; one per thread in a multi-threaded process.', 'بيشاور على الـ instruction الجاية، وفيه واحد لكل thread.') },
    { term: 'File', definition: t('Logical storage unit abstracting physical mass-storage media and devices.', 'وحدة تخزين منطقية بتخبّي تفاصيل التخزين الفعلي.') },
    { term: 'WORM / RW', definition: t('Write-once read-many vs rewritable tertiary storage media.', 'تخزين بتكتب عليه مرة وتقرا كتير (WORM)، أو تكتب وتمسح تاني (RW).') },
  ],
}
