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
    'What a running process really is (active vs passive program, one PC per thread, user & system processes) and how the OS abstracts physical storage media into the uniform concept of a file.',
    'الفرق الحقيقي بين البرنامج والـ process (active مقابل passive، وPC لكل thread، وإنشاء ومسح user و system processes) وإزاي الـ OS بيحوّل أجهزة التخزين لمفهوم الـ file المجرّد.',
  ),
  tldr: t(
    'A **program** is ==passive== while a ==process== is an **active program in execution** (multi-threaded processes keep **one PC per thread**, never one shared PC; the OS creates/deletes **both user and system** processes); storage management implements the ==abstract concept of a file== over physical mass-storage media.',
    'الـ **program** كيان ==passive== أما الـ ==process== فـ **برنامج شغّال (active)** (وفي الـ multi-threaded لكل thread الـ PC بتاعه مش مشترك؛ والـ OS بينشئ ويمسح **الـ user والـ system processes**)؛ وإدارة التخزين بتطبّق ==المفهوم المجرّد للملف (file)== فوق أجهزة الـ mass storage.',
  ),
  estimatedMinutes: 8,
  quizId: 'quiz-resource-management',
  crossRefQuestionIds: ['c3-process-passive-tf'],
  blocks: [
    part(
      t('Process management: Program vs Process & Threads', 'إدارة الـ Processes: الفرق بين Program و Process والـ Threads'),
      t(
        'Picture `chrome.exe` sitting untouched on your SSD — that is a **program** (a **passive** file). The moment you double-click it, it loads into RAM with CPU time and memory and becomes a **process** (an **active** entity). Now open **two tabs** inside Chrome: Thread 1 plays a video at `PC = 0x4012` while Thread 2 lets you type notes at `PC = 0x7A08`. Because each thread executes its own line of code independently, **each thread MUST have its own Program Counter (PC)**!',
        'تخيّل ملف `chrome.exe` قاعد على الـ SSD ومحدش فتحه — ده **program** (ملف **passive**). أول ما تضغط عليه دبل كليك، بيتحمّل في الـ RAM وياخد CPU وmemory ويبقى **process** (كيان **active**). ودلوقتي افتح **تابّين** جوه Chrome: الـ Thread الأول بيشغّل فيديو عند `PC = 0x4012` والـ Thread التاني بتكتب فيه عند `PC = 0x7A08`. ولأن كل thread ماشي في سطوره لوحده، **لازم كل thread يكون ليه Program Counter (PC) مستقل بيه**!',
      ),
    ),
    {
      kind: 'definition',
      term: 'Process',
      definition: t(
        'A ==program in execution== — the **active** unit of work within a computer system.',
        '==برنامج قيد التنفيذ (program in execution)== — وهو وحدة الشغل **النشطة (active)** في النظام.',
      ),
    },
    {
      kind: 'versus',
      title: t('Program vs Process', 'الـ Program مقابل الـ Process'),
      left: { title: 'Program', icon: 'file', tone: 'violet', tagline: t('==Passive== entity stored on disk', 'كيان ==passive== مخزّن على الـ disk') },
      right: { title: 'Process', icon: 'play', tone: 'cyan', tagline: t('==Active== entity in execution', 'كيان ==active== قيد التنفيذ') },
      rows: [
        {
          aspect: t('State & resources', 'الحالة والموارد'),
          left: t('Static executable file sitting on disk (e.g., `chrome.exe`)', 'ملف تنفيذي ثابت على الـ disk (زي `chrome.exe`)'),
          right: t('Active in RAM with CPU, memory, I/O, files, and initialization data', 'شغّال في الـ RAM ومعاه CPU وmemory وI/O وملفات وبيانات تهيئة'),
        },
        {
          aspect: t('When finished', 'لما تخلص'),
          left: t('Never runs by itself', 'مبيشتغلش لوحده'),
          right: t('Termination **reclaims** all reusable resources back to the OS', 'الإنهاء **بيسترجع** كل الموارد القابلة لإعادة الاستخدام للـ OS'),
        },
      ],
      trap: t(
        'Never swap the labels: **Program = passive**, **Process = active** (never “process is passive while program is active”!).',
        'أوعى تعكسهم: **Program = passive**، و**Process = active** (أبدًا مش العكس!).',
      ),
    },
    {
      kind: 'versus',
      title: t('Single-threaded vs Multi-threaded process', 'Single-threaded مقابل Multi-threaded'),
      left: { title: 'Single-threaded', icon: 'target', tone: 'amber', tagline: t('Has **one program counter (PC)**', 'عندها **program counter واحد**') },
      right: { title: 'Multi-threaded', icon: 'split', tone: 'teal', tagline: t('Has ==one program counter per thread==', 'عندها ==program counter مستقل لكل thread==') },
      rows: [
        {
          aspect: t('Tracking next instruction', 'تتبّع الأمر القادم'),
          left: t('One PC points to the next instruction sequentially', 'PC واحد بيشاور على الـ instruction الجاية بالتتابع'),
          right: t('**Each thread** keeps its own independent PC (e.g., `0x4012` vs `0x7A08`) — **never** one common PC', '**كل thread** ليه PC خاص بيه (زي `0x4012` و `0x7A08`) — **مش** PC واحد مشترك'),
        },
      ],
      trap: t(
        'A multi-threaded process has **one program counter per thread** — **never** a single common program counter shared by all threads.',
        'الـ multi-threaded process فيها **PC خاص بكل thread** — **مستحيل** يكون فيها PC واحد مشترك للكل.',
      ),
    },
    {
      kind: 'cards',
      title: t('OS process-management responsibilities', 'مسؤوليات الـ OS في إدارة الـ Processes'),
      columns: 2,
      items: [
        {
          icon: 'plus',
          tag: 'Lifecycle',
          title: 'Create, delete, schedule & pause',
          body: t(
            'The OS is responsible for **creating and deleting both user and system processes**, **scheduling** processes/threads onto CPUs, and **suspending and resuming** processes.',
            'الـ OS مسؤول عن **إنشاء ومسح كل من الـ user والـ system processes**، و**جدولة** الـ processes والـ threads على الـ CPUs، و**إيقافها مؤقتًا واستئنافها**.',
          ),
          chips: ['user & system processes', 'schedule', 'suspend/resume'],
          tone: 'cyan',
        },
        {
          icon: 'workflow',
          tag: 'Coordination',
          title: 'Synchronization, IPC & deadlocks',
          body: t(
            'Provides mechanisms for **process synchronization** (preventing data corruption), **process communication**, and **deadlock handling**.',
            'بيوفّر آليات لـ **process synchronization** (منع تضارب البيانات)، و**التواصل بين العمليات**، والتعامل مع الـ **deadlock**.',
          ),
          chips: ['synchronization', 'communication', 'deadlock'],
          tone: 'violet',
        },
      ],
    },

    part(
      t('Storage management: the abstract concept of a file', 'إدارة التخزين: المفهوم المجرّد للملف (File)'),
      t(
        'Whether your notes sit on a spinning magnetic HDD, a flash SSD, a USB stick, or an optical DVD, your code still runs the exact same simple call: `open("notes.txt")`. That uniform logical view is **abstraction**: the OS **implements the abstract concept of a file by managing mass-storage media and the devices that control them**.',
        'سواء ملفك متخزن على HDD بيلف، أو SSD فلاش، أو فلاشة USB، أو اسطوانة DVD، برنامجك بينادي نفس الأمر البسيط: `open("notes.txt")`. الشكل المنطقي الموحّد ده هو الـ **abstraction**: الـ OS **بيطبّق المفهوم المجرّد للملف (file) عن طريق إدارة وسائط الـ mass storage والأجهزة اللي بتتحكم فيها**.',
      ),
    ),
    {
      kind: 'layers',
      title: t('How the OS creates the file abstraction', 'إزاي الـ OS بيبني تجريد الملف (File Abstraction)'),
      caption: t(
        'Users and apps see clean files and directories while the OS handles physical sectors, controllers, and access methods underneath.',
        'المستخدم والبرامج بيشوفوا files و directories بسيطة، وتحتهم الـ OS بيدير الـ sectors والـ controllers وطرق الوصول الفيزيائية.',
      ),
      layers: [
        { label: 'File (Logical unit)', icon: 'file', tone: 'cyan', detail: t('Uniform logical storage unit seen by users and programs (`open`, `read`, `write`).', 'وحدة تخزين منطقية موحّدة قدام المستخدم والبرامج (`open` و `read` و `write`).') },
        { label: 'File system', icon: 'folder', tone: 'violet', detail: t('Organizes files into **directories** and enforces **access control**.', 'بينظّم الملفات في **directories** ويطبّق **access control**.') },
        {
          label: 'Mass-storage media & controllers',
          icon: 'disk',
          tone: 'amber',
          detail: t('Physical devices varying in speed, capacity, transfer rate, and access method (**sequential** tape vs **random** disk).', 'أجهزة فيزيائية بتختلف في السرعة والسعة والـ transfer rate وطريقة الوصول (**sequential** زي الـ tape أو **random** زي الـ disk).'),
          chips: ['HDD', 'SSD', 'sequential vs random'],
        },
      ],
    },
    {
      kind: 'details',
      badge: 'Optional reference',
      title: t('Memory, File-System, Mass-Storage & Tertiary checklists', 'مرجع إضافي: مهام الـ Memory والـ File System والـ Mass و Tertiary Storage'),
      blocks: [
        {
          kind: 'cards',
          columns: 2,
          items: [
            {
              icon: 'memory',
              tag: 'Memory (3 duties)',
              title: 'Memory management',
              body: t(
                'CPU runs only what is in RAM. The OS: **(1)** tracks which memory parts are used and by whom, **(2)** decides which processes/data move in and out, and **(3)** allocates and deallocates space as needed.',
                'الـ CPU بينفّذ اللي في الـ RAM بس. والـ OS: **(1)** يتابع مين مستخدم أنهي جزء، **(2)** يحدد مين يدخل ويخرج، و**(3)** يخصّص ويحرّر المساحات حسب الحاجة.',
              ),
              tone: 'cyan',
            },
            {
              icon: 'folder',
              tag: 'Storage duties',
              title: 'File-system, Mass & Tertiary storage',
              body: t(
                '**File system:** create/delete files & dirs, manipulate them, **map files onto secondary storage**, backup. **Mass storage (disk):** free-space management, storage allocation, disk scheduling. **Tertiary (archival):** **WORM** (write once, read many) or **RW** (rewritable).',
                '**File system:** إنشاء ومسح files/dirs، و**mapping على الـ secondary storage**، وbackup. **Mass storage:** إدارة المساحة الفاضية والتخصيص وجدولة الـ disk. **Tertiary:** وسائط **WORM** (تكتب مرة وتقرا كتير) أو **RW** (قابلة لإعادة الكتابة).',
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
        t(
          '**Program** = passive file on disk; ==Process== = **active program in execution** (never swap them!).',
          'الـ **program** ملف passive على الـ disk؛ والـ ==process== **برنامج شغّال (active)** (أوعى تعكسهم!).',
        ),
        t(
          'Single-threaded = **1 PC**; multi-threaded = **1 PC per thread** (never 1 shared common PC); OS creates & deletes **both user and system** processes.',
          'الـ single-threaded ليها **PC واحد**، والـ multi-threaded ليها **PC لكل thread** (مش مشترك)؛ والـ OS بينشئ ويمسح **الـ user والـ system processes**.',
        ),
        t(
          'The OS implements the ==abstract concept of a file== by managing mass-storage media and the devices that control them.',
          'الـ OS بيطبّق ==المفهوم المجرّد للملف (file)== عن طريق إدارة وسائط الـ mass storage والأجهزة اللي بتتحكم فيها.',
        ),
      ],
    },
  ],
  keyTerms: [
    { term: 'Process', definition: t('A program in execution; the active unit of work in a system (program = passive).', 'برنامج قيد التنفيذ، وهو وحدة الشغل النشطة في النظام (الـ program هو الـ passive).') },
    { term: 'Program counter', definition: t('Pointer to the next instruction to execute; one independent PC per thread in a multi-threaded process.', 'مؤشر للـ instruction الجاية؛ لكل thread واحد مستقل في الـ multi-threaded process.') },
    { term: 'File', definition: t('Uniform logical storage unit implemented by managing physical mass-storage media and devices.', 'وحدة تخزين منطقية موحّدة يبنيها الـ OS فوق إدارة وسائط وأجهزة الـ mass storage.') },
    { term: 'WORM / RW', definition: t('Write-once read-many vs rewritable tertiary storage media.', 'تخزين أرشفة يُكتب عليه مرة ويُقرأ كثيرًا (WORM) أو قابل لإعادة الكتابة (RW).') },
  ],
}
