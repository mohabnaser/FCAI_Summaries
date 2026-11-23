import type { ChapterMeta, Section } from '../../types'
import { servicesInterfaces } from './sections/s1-services-interfaces'
import { systemCalls } from './sections/s2-system-calls'
import { syscallTypes } from './sections/s3-syscall-types'
import { programsDesign } from './sections/s4-programs-design'
import { structures } from './sections/s5-structures'
import { debugBoot } from './sections/s6-debug-boot'

/**
 * Chapter 2 covers six sections following the lecture progression:
 *
 *  1 Services & interfaces ....... services, CLI, GUI, touchscreen
 *  2 System calls & API .......... API, read(), implementation, parameter passing
 *  3 Types of system calls ....... six families, Windows/UNIX, C library
 *  4 Programs & design ........... system programs, goals, policy/mechanism, languages
 *  5 OS structures ............... simple, UNIX, layered, microkernel, modules, hybrid
 *  6 Debugging & boot ............ debugging, tuning, SYSGEN, system boot
 */
export const chapter2Sections: Section[] = [
  servicesInterfaces,
  systemCalls,
  syscallTypes,
  programsDesign,
  structures,
  debugBoot,
].sort((a, b) => a.order - b.order)

export const chapter2Meta: ChapterMeta = {
  id: 'chapter-2',
  number: '02',
  title: 'Operating-System Structures',
  shortTitle: 'OS Structures',
  subtitle:
    'Services, interfaces, system calls, system programs, design principles and the structures real operating systems use — through to boot.',
  lede: {
    en: 'Operating-system services, user and programming interfaces, system calls and their types, system programs, design and implementation, operating-system structures, debugging, and system boot.',
    ar: 'خدمات نظام التشغيل وواجهاته، الـ system calls والـ API وطرق تمرير الـ parameters، الـ system programs، فصل الـ policy عن الـ mechanism، هياكل أنظمة التشغيل الحديثة، والـ debugging والـ boot.',
  },
  checklist: [
    {
      en: 'Services split cleanly: 6 user-helpful (UI, execution, I/O, files, comms, error detection) vs 3 system-efficiency (resource allocation, accounting, protection & security).',
      ar: 'خدمات الـ OS مجموعتين: 6 بتساعد المستخدم (UI، execution، I/O، files، comms، error detection) و 3 لكفاءة النظام (resource allocation، accounting، protection & security).',
    },
    {
      en: 'Command interpreter (shell) gets and executes the next user command; GUI wins on ease and intuitiveness, CLI wins on scripting and speed.',
      ar: 'الـ command interpreter (الـ shell) بياخد الأمر التالي من المستخدم وينفّذه؛ الـ GUI أسهل وأوضح، والـ CLI أسرع للخبير وأفضل في الـ scripting.',
    },
    {
      en: 'Programs reach system calls through a high-level API (Win32, POSIX, Java API); the system-call interface indexes into a kernel table by number.',
      ar: 'البرامج بتوصل للـ system calls عبر API عالية المستوى (Win32، POSIX، Java API)، والـ system-call interface بيحوّل الرقم للروتين المناسب في الـ kernel.',
    },
    {
      en: 'Three parameter-passing methods: registers (simplest, limited), memory block/table with address in register (Linux/Solaris), and stack push/pop (block & stack have no size limit).',
      ar: 'طرق تمرير الـ parameters تلاتة: الـ registers (محدودة)، block/table في الـ memory وعنوانه في register (Linux و Solaris)، والـ stack (push من البرنامج و pop من الـ OS) — والاتنين الأخيرين بلا حد للعدد أو الطول.',
    },
    {
      en: 'UNIX process control: `fork()` creates, `exit()` terminates, `wait()` waits; IPC has two models (shared memory, message passing) and message passing uses `send()` + `receive()`.',
      ar: 'في UNIX: `fork()` بتنشئ و `exit()` بتنهي و `wait()` بتستنى؛ والـ IPC موديلين (shared memory و message passing) وعمليات الرسايل هي `send()` و `receive()`.',
    },
    {
      en: 'Separating policy (WHAT) from mechanism (HOW) gives maximum flexibility; system programs range from thin syscall wrappers to complex tools.',
      ar: 'فصل الـ policy (ماذا نعمل) عن الـ mechanism (كيف نعمله) بيدّي أقصى مرونة (maximum flexibility)؛ والـ system programs بتتدرّج من واجهات بسيطة لأدوات معقدة.',
    },
    {
      en: 'Layered OS: Layer 0 = hardware, Layer N = user interface; microkernels talk via message passing; Linux, Windows, and Mac OS X are all hybrid systems.',
      ar: 'في الـ layered approach: الطبقة 0 هي الـ hardware والطبقة N هي الـ user interface؛ والـ microkernel بيتواصل بـ message passing؛ و Linux و Windows و Mac OS X كلهم hybrid.',
    },
  ],
  slideCount: 51,
  sourceFile: 'chapter2.md',
  sourceLabel: 'Operating System Concepts, 9th ed. · Chapter 2 · Dr. Khaled Wassif',
  theme: 'bloom',
}

/** A 15-question final-exam paper sampling every Chapter 2 section (no unscored items). */
export const chapter2FinalAssessmentQuestionIds = [
  // 1 · Services & interfaces
  'c2-services-user-tf',
  'c2-gui-vs-cli',
  'c2-command-interpreter-2024',
  // 2 · System calls & API
  'c2-api-fill',
  'c2-system-calls-essay',
  // 3 · Types of system calls
  'c2-fork-create-2020',
  'c2-fork-exit',
  'c2-ipc-models-mcq',
  'c2-ipc-operations-2024',
  // 4 · Programs & design
  'c2-system-programs-tf',
  'c2-policy-mechanism-benefit',
  // 5 · OS structures (incl. Chapter 1 modular-kernel cross-ref)
  'c2-layered-2024',
  'c2-hybrid',
  's1-kernel-not-true',
  // 6 · Debugging & boot (Chapter 1 implementation, cross-referenced)
  's2-system-boot',
]
