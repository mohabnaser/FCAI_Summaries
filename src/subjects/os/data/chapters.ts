import type { ChapterId, ChapterMeta, LText, Question, Quiz, Section } from '../types'
import { chapterMeta as chapter1Meta, resolveSectionId, sections as chapter1Sections } from './sections'
import { chapter2Meta, chapter2Sections } from './chapter2'
import { chapter3Meta, chapter3Sections } from './chapter3'
import { chapter5Meta, chapter5Sections } from './chapter5'
import { chapter6Meta, chapter6Sections } from './chapter6'
import { chapter8Meta, chapter8Sections } from './chapter8'
import { chapter9Meta, chapter9Sections } from './chapter9'
import {
  chapter1Questions,
  chapter2Questions,
  chapter3Questions,
  chapter5Questions,
  chapter6Questions,
  chapter8Questions,
  chapter9Questions,
} from './questions'
import {
  chapter1SectionQuizzes,
  chapter2FinalAssessmentQuiz,
  chapter2SectionQuizzes,
  chapter3FinalAssessmentQuiz,
  chapter3SectionQuizzes,
  chapter5FinalAssessmentQuiz,
  chapter5SectionQuizzes,
  chapter6FinalAssessmentQuiz,
  chapter6SectionQuizzes,
  chapter8FinalAssessmentQuiz,
  chapter8SectionQuizzes,
  chapter9FinalAssessmentQuiz,
  chapter9SectionQuizzes,
  finalAssessmentQuiz,
} from './quizzes'
import {
  chapter1Coverage,
  chapter2Coverage,
  chapter3Coverage,
  chapter5Coverage,
  chapter6Coverage,
  chapter8Coverage,
  chapter9Coverage,
  type ChapterCoverage,
} from './coverage'
import { cheatSheetGroups, highYieldTraps, type CheatSheetGroup } from './cheatsheet'
import { chapter2CheatSheetGroups, chapter2HighYieldTraps } from './chapter2/cheatsheet'
import { chapter3CheatSheetGroups, chapter3HighYieldTraps } from './chapter3/cheatsheet'
import { chapter5CheatSheetGroups, chapter5HighYieldTraps } from './chapter5/cheatsheet'
import { chapter6CheatSheetGroups, chapter6HighYieldTraps } from './chapter6/cheatsheet'
import { chapter8CheatSheetGroups, chapter8HighYieldTraps } from './chapter8/cheatsheet'
import { chapter9CheatSheetGroups, chapter9HighYieldTraps } from './chapter9/cheatsheet'
import { osPath } from '../paths'

/** Fallback per-chapter final-night checklists used if a chapter's metadata does not define one. */
const defaultChecklists: Record<ChapterId, LText[]> = {
  'chapter-1': [
    {
      en: 'OS = intermediary + resource allocator + control program. Kernel = the one program running at all times.',
      ar: 'الـ OS وسيط و resource allocator و control program؛ والـ kernel هو البرنامج الوحيد الشغال طول الوقت.',
    },
    {
      en: 'Bootstrap lives in ROM/EPROM firmware; interrupts (hardware) and traps/exceptions (software) transfer control to the OS.',
      ar: 'الـ bootstrap متخزن في ROM/EPROM firmware، والـ interrupts (hardware) والـ traps (software) هما اللي بيوصلوا التحكم للـ OS.',
    },
    {
      en: 'Main memory is the only large storage the CPU accesses directly; caching copies to faster storage; DMA moves blocks with one interrupt per block.',
      ar: 'الـ main memory هي الوسط التخزيني الكبير الوحيد اللي الـ CPU بيوصله مباشرة؛ والـ caching بينسخ لمستوى أسرع؛ والـ DMA بينقل blocks بـ interrupt واحد لكل block.',
    },
    {
      en: 'Multiprocessors (SMP/AMP) share bus, clock, memory, and peripherals; multi-core puts cores on one chip; clusters join complete systems.',
      ar: 'أنظمة الـ multiprocessor بتتشارك الـ bus والـ clock والـ memory والأجهزة؛ الـ multi-core على شريحة واحدة؛ والـ cluster بتربط أجهزة كاملة.',
    },
    {
      en: 'Multiprogramming maximizes CPU utilization; time-sharing adds rapid timer-driven switching with response time < 1 s.',
      ar: 'الـ multiprogramming هدفها تعظيم استغلال الـ CPU، والـ time-sharing بتضيف تبديل سريع بالـ timer بزمن استجابة < 1 s.',
    },
    {
      en: 'Dual mode (user=1, kernel=0) + timer + privileged instructions protect the OS from runaway or malicious user code.',
      ar: 'الـ dual mode (user=1 و kernel=0) مع الـ timer والـ privileged instructions هما ثلاثي حماية الـ OS.',
    },
    {
      en: 'Virtual machine abstracts the hardware of one computer into several execution environments; protection is internal, security is external.',
      ar: 'الـ virtual machine بتفصل hardware جهاز واحد لعدة بيئات تشغيل؛ الـ protection داخلي والـ security ضد الهجمات الخارجية.',
    },
  ],
  'chapter-2': [
    {
      en: '6 user-helpful OS services (UI, Program execution, I/O, File system, Communications, Error detection) vs 3 system-efficiency services (Resource allocation, Accounting, Protection & security).',
      ar: '6 خدمات لمساعدة المستخدم مقابل 3 خدمات لكفاءة النظام (Resource allocation، Accounting، Protection & security).',
    },
    {
      en: 'Command interpreter (shell) gets and executes the next user-specified command; it is NOT an API.',
      ar: 'الـ command interpreter (shell) وظيفته يستقبل وينفّذ الأمر اللي بعده من المستخدم، ومش API.',
    },
    {
      en: 'Programs call a high-level API (Win32, POSIX, Java) for portability; the system-call interface indexes the kernel table via a trap.',
      ar: 'البرامج بتنادي API عشان الـ portability، والـ system-call interface بتترجمها لرقم في جدول الـ kernel عبر trap.',
    },
    {
      en: '3 parameter-passing methods: registers (fastest, limited count), block/table in memory (address passed in register), and stack (program pushes, OS pops).',
      ar: '3 طرق لتمرير الـ parameters: عبر registers (الأسرع بس محدودة)، أو block في الـ memory (عنوانه في register)، أو stack (البرنامج يعمل push والـ OS يعمل pop).',
    },
    {
      en: 'Process control: fork() creates, exit() terminates, exec() loads a new program; IPC message passing uses send() and receive().',
      ar: 'في الـ process control: الدالة fork() بتنشئ، و exit() بتنهي، و exec() بتبدّل البرنامج؛ وفي الـ message passing العمليات الأساسية send() و receive().',
    },
    {
      en: 'Separating Policy (WHAT to do) from Mechanism (HOW to do it) gives maximum flexibility.',
      ar: 'فصل الـ policy (إيه يتعمل) عن الـ mechanism (إزاي يتعمل) بيدي أقصى مرونة (maximum flexibility).',
    },
    {
      en: 'Microkernels communicate via message passing; loadable kernel modules load at runtime; Windows, Linux, Solaris, and macOS are all hybrid systems.',
      ar: 'الـ microkernel بيتواصل بالـ message passing؛ الـ loadable modules بتتحمّل وقت التشغيل؛ وكل الأنظمة الحديثة (Windows, Linux, Solaris, macOS) hybrid.',
    },
  ],
  'chapter-3': [
    {
      en: 'Process memory layout: Text (code), Data (globals), Heap (dynamic), Stack (temporary locals, params, return addresses — NOT PID or globals).',
      ar: 'توزيع memory الـ process: الـ Text للكود، والـ Data للـ globals، والـ Heap للتخصيص الديناميكي، والـ Stack للبيانات المؤقتة (مش للـ PID ولا الـ globals).',
    },
    {
      en: '5 process states: new → ready → running → terminated (plus waiting for I/O/event). After I/O finishes or a time slice expires, a process goes to ready (never straight to running).',
      ar: '5 حالات للـ process: من new → ready → running → terminated ومعاهم waiting. بعد انتهاء الـ I/O أو الـ time slice بترجع لحالة ready (عمرها ما تروح running مباشرة).',
    },
    {
      en: 'Long-term scheduler controls the degree of multiprogramming (invoked rarely, sometimes only when a process leaves); short-term scheduler picks from the ready queue every few ms.',
      ar: 'الـ long-term scheduler بيتحكم في الـ degree of multiprogramming وبيشتغل نادرًا؛ والـ short-term scheduler بيختار من الـ ready queue بسرعة عالية جدًا.',
    },
    {
      en: 'I/O-bound = many short CPU bursts; CPU-bound = few very long CPU bursts. Context switch (process/task switch) saves/restores PCB state and is pure overhead.',
      ar: 'الـ I/O-bound عندها CPU bursts قصيرة وكتيرة، والـ CPU-bound عندها CPU bursts طويلة وقليلة؛ والـ context switch بيحفظ ويسترجع الـ PCB وهو pure overhead.',
    },
    {
      en: 'n sequential fork() calls produce 2^n processes; child gets return value 0, parent gets child PID. Termination happens via exit(), parent abort(), or fatal error.',
      ar: 'استدعاء fork() عدد n مرة متتالية ينتج 2^n process؛ الابن يستلم 0 والأب يستلم PID الابن. الإنهاء يكون بـ exit() أو abort() أو fatal error.',
    },
    {
      en: 'Direct IPC names the process explicitly; Indirect IPC uses mailboxes/ports. Zero-capacity buffering = no buffering (sender waits); blocking send + blocking receive = rendezvous.',
      ar: 'الـ direct IPC بتسمّي الـ process صراحةً، والـ indirect بتستخدم mailboxes/ports؛ والـ zero capacity معناها بدون buffering، والـ blocking send + receive اسمها rendezvous.',
    },
    {
      en: 'Client–server IPC: Sockets (IP:port, TCP vs UDP), RPC (client stub + marshalling across separate machines), Pipes (ordinary parent–child vs named FIFO), RMI (Java stub & skeleton).',
      ar: 'اتصال الـ client–server: الـ Sockets (IP:port)، والـ RPC (client stub مع marshalling بين أجهزة منفصلة)، والـ Pipes (ordinary مقابل named)، والـ RMI في Java.',
    },
  ],
  'chapter-5': [
    {
      en: 'Race condition: final value of shared data depends on execution order. Critical-section solution requires Mutual Exclusion, Progress, and Bounded Waiting (NOT Priority Inversion).',
      ar: 'الـ race condition بتحصل لما النتيجة النهائية لبيانات مشتركة تعتمد على ترتيب التنفيذ؛ شروط الحل التلاتة هي Mutual Exclusion، و Progress، و Bounded Waiting (الـ Priority Inversion مش منهم).',
    },
    {
      en: 'Peterson’s software solution satisfies all 3 requirements for 2 processes using flag[2] and turn.',
      ar: 'حل Peterson البرمجي بيحقق الشروط التلاتة لـ 2 processes باستخدام flag[2] مع turn.',
    },
    {
      en: 'test_and_set() and compare_and_swap() execute atomically (non-interruptible). Simple TAS/CAS locks satisfy Mutual Exclusion & Progress, while Bounded-Waiting TAS adds waiting[n] for all 3.',
      ar: 'أوامر test_and_set() و compare_and_swap() بتتنفذ atomic غير قابلة للمقاطعة؛ القفل البسيط يحقق شرطين بس، والـ Bounded-Waiting TAS بيضيف waiting[n] لتحقيق التلاتة.',
    },
    {
      en: 'Spinlocks use busy waiting (wasting CPU cycles on single-core), while blocking semaphores place waiting processes into a waiting queue.',
      ar: 'الـ spinlock بيستخدم busy waiting (بيهدر CPU cycles)، أما الـ semaphore اللي فيه waiting queue فبيعمل block بدون busy waiting.',
    },
    {
      en: 'With a waiting queue: wait() decrements S->value first and blocks if S->value < 0; signal() increments first and wakes one process if S->value <= 0. |S->value| when negative = blocked count.',
      ar: 'مع الـ waiting queue: دالة wait() بتنقص S->value وتعمل block لو < 0، ودالة signal() بتزود وتصحّي واحدة لو <= 0، والقيمة السالبة معناها عدد الـ processes المنتظرة.',
    },
    {
      en: 'Semaphore misuse: signal() then wait() breaks Mutual Exclusion; wait() then wait() causes Deadlock.',
      ar: 'سوء استخدام الـ semaphore: تنفيذ signal() قبل wait() بيكسر الـ Mutual Exclusion، وتكرار wait() مرتين بيعمل Deadlock.',
    },
    {
      en: 'Bounded-Buffer uses 2 counting semaphores (empty=n, full=0) + mutex=1 (never lock mutex before empty!). Dining Philosophers deadlock is cured by ≤4 philosophers, picking both in CS, or asymmetric odd/even order.',
      ar: 'مشكلة الـ Bounded-Buffer بتستخدم empty و full و mutex (ممنوع wait(mutex) قبل wait(empty))؛ والـ Deadlock بتاع الفلاسفة بيتحل بـ 4 فلاسفة أو أخذ العصايتين في CS أو ترتيب غير متماثل.',
    },
  ],
  'chapter-6': [
    {
      en: '4 scheduling decision points: (1) running → waiting, (2) running → ready, (3) waiting → ready, (4) terminates. Nonpreemptive uses only (1) & (4); preemptive uses all 4.',
      ar: '4 نقاط قرار للـ scheduling: الـ nonpreemptive بيستخدم (1) و(4) فقط، والـ preemptive بيستخدم الأربعة.',
    },
    {
      en: 'Core formulas: TAT = Finish − Arrival, WT = TAT − Burst = Finish − Arrival − Burst, RT = FirstStart − Arrival. Warning: Start − Arrival equals WT ONLY in nonpreemptive schedules!',
      ar: 'المعادلات الأساسية: TAT = Finish − Arrival، والـ WT = Finish − Arrival − Burst، والـ RT = FirstStart − Arrival. تحذير: Start − Arrival تساوي WT في الـ nonpreemptive بس!',
    },
    {
      en: 'FCFS suffers from the convoy effect (NEVER starvation). SJF/SRTF gives minimum average waiting time (optimal), can starve long jobs, and SRTF preempts only on strict <.',
      ar: 'الـ FCFS فيه convoy effect وعمره ما يعمل starvation؛ الـ SJF/SRTF بيدي أقل متوسط WT (optimal) بس ممكن يعمل starvation للعمليات الطويلة، والـ SRTF بيعمل preempt على < فقط.',
    },
    {
      en: 'Priority scheduling suffers from starvation (indefinite blocking); Aging solves it by gradually raising priority over time.',
      ar: 'الـ Priority scheduling مشكلتها الـ starvation، والحل هو الـ Aging برفع أولوية الـ process المنتظرة تدريجيًا.',
    },
    {
      en: 'Round Robin optimizes Response Time for interactive systems; if q → ∞ it degrades to FCFS, if q → 0 context-switch overhead dominates. Always verify the arrival vs preempted tie rule!',
      ar: 'الـ Round Robin ممتاز في الـ Response Time؛ لو q → ∞ بيبقى FCFS ولو صغير جدًا الـ context-switch overhead بيزيد، وخلي بالك دايمًا من قاعدة التعادل في الـ queue.',
    },
    {
      en: 'MLQ permanently assigns processes by memory size, priority, or process type (can starve lower queues); MLFQ allows movement between queues and uses aging to prevent starvation.',
      ar: 'في MLQ التوزيع ثابت (حسب الـ memory size أو الـ priority أو نوع الـ process)، أما MLFQ فبيسمح بالتنقل بين الـ queues والترقية بالـ aging.',
    },
    {
      en: '4 evaluation methods (essay!): Deterministic modeling, Queueing models (Little’s Law: n = λ × W), Simulations, and Implementation.',
      ar: 'الأربع طرق لتقييم الـ scheduling (سؤال Essay مهم!): Deterministic modeling، والـ Queueing models (قانون Little: n = λ × W)، والـ Simulations، والـ Implementation.',
    },
  ],
  'chapter-8': chapter8Meta.checklist ?? [],
  'chapter-9': chapter9Meta.checklist ?? [],
}

/** Everything a chapter needs: one registry entry per chapter, no per-chapter page code. */
export interface ChapterBundle {
  meta: ChapterMeta
  /** Route prefix for chapter-scoped tools, e.g. `/chapter/chapter-2`. */
  path: string
  sections: Section[]
  totalEstimatedMinutes: number
  ownedQuestions: Question[]
  sectionQuizzes: Quiz[]
  finalAssessment: Quiz
  cheatSheet: { groups: CheatSheetGroup[]; traps: LText[] }
  coverage: ChapterCoverage
}

function bundle(
  meta: ChapterMeta,
  sections: Section[],
  ownedQuestions: Question[],
  sectionQuizzes: Quiz[],
  finalAssessment: Quiz,
  cheatSheet: ChapterBundle['cheatSheet'],
  coverage: ChapterCoverage,
): ChapterBundle {
  const resolvedMeta: ChapterMeta = meta.checklist?.length
    ? meta
    : { ...meta, checklist: defaultChecklists[meta.id] }
  return {
    meta: resolvedMeta,
    path: osPath(`/chapter/${meta.id}`),
    sections,
    totalEstimatedMinutes: sections.reduce((total, section) => total + section.estimatedMinutes, 0),
    ownedQuestions,
    sectionQuizzes,
    finalAssessment,
    cheatSheet,
    coverage,
  }
}

export const chapters: ChapterBundle[] = [
  bundle(
    chapter1Meta,
    chapter1Sections,
    chapter1Questions,
    chapter1SectionQuizzes,
    finalAssessmentQuiz,
    { groups: cheatSheetGroups, traps: highYieldTraps },
    chapter1Coverage,
  ),
  bundle(
    chapter2Meta,
    chapter2Sections,
    chapter2Questions,
    chapter2SectionQuizzes,
    chapter2FinalAssessmentQuiz,
    { groups: chapter2CheatSheetGroups, traps: chapter2HighYieldTraps },
    chapter2Coverage,
  ),
  bundle(
    chapter3Meta,
    chapter3Sections,
    chapter3Questions,
    chapter3SectionQuizzes,
    chapter3FinalAssessmentQuiz,
    { groups: chapter3CheatSheetGroups, traps: chapter3HighYieldTraps },
    chapter3Coverage,
  ),
  bundle(
    chapter5Meta,
    chapter5Sections,
    chapter5Questions,
    chapter5SectionQuizzes,
    chapter5FinalAssessmentQuiz,
    { groups: chapter5CheatSheetGroups, traps: chapter5HighYieldTraps },
    chapter5Coverage,
  ),
  bundle(
    chapter6Meta,
    chapter6Sections,
    chapter6Questions,
    chapter6SectionQuizzes,
    chapter6FinalAssessmentQuiz,
    { groups: chapter6CheatSheetGroups, traps: chapter6HighYieldTraps },
    chapter6Coverage,
  ),
  bundle(
    chapter8Meta,
    chapter8Sections,
    chapter8Questions,
    chapter8SectionQuizzes,
    chapter8FinalAssessmentQuiz,
    { groups: chapter8CheatSheetGroups, traps: chapter8HighYieldTraps },
    chapter8Coverage,
  ),
  bundle(
    chapter9Meta,
    chapter9Sections,
    chapter9Questions,
    chapter9SectionQuizzes,
    chapter9FinalAssessmentQuiz,
    { groups: chapter9CheatSheetGroups, traps: chapter9HighYieldTraps },
    chapter9Coverage,
  ),
]

export const chaptersById = new Map(chapters.map((chapter) => [chapter.meta.id, chapter]))

export function getChapter(id: ChapterId | string): ChapterBundle {
  return chaptersById.get(id as ChapterId) ?? chapters[0]
}

/** Every section of every chapter, in chapter then section order. Section IDs are globally unique. */
export const allSections: Section[] = chapters.flatMap((chapter) => chapter.sections)
export const allSectionsById = new Map(allSections.map((section) => [section.id, section]))

const sectionChapter = new Map<string, ChapterBundle>()
for (const chapter of chapters) for (const section of chapter.sections) sectionChapter.set(section.id, chapter)

export function chapterOfSection(sectionId: string): ChapterBundle | undefined {
  return sectionChapter.get(resolveSectionId(sectionId))
}

export function findSection(sectionId: string): Section | undefined {
  return allSectionsById.get(resolveSectionId(sectionId))
}

/**
 * The section of `chapter` a question belongs to: its owner section if that is in the
 * chapter, otherwise the chapter section that cross-references it.
 */
export function sectionInChapter(chapter: ChapterBundle, question: Question): Section | undefined {
  return (
    chapter.sections.find((section) => section.id === question.sectionId) ??
    chapter.sections.find((section) => section.crossRefQuestionIds?.includes(question.id))
  )
}

export const allQuizzes: Quiz[] = chapters.flatMap((chapter) => [...chapter.sectionQuizzes, chapter.finalAssessment])

/** The chapter a quiz belongs to (section and final quizzes). */
export function chapterOfQuiz(quizId: string): ChapterBundle | undefined {
  return chapters.find(
    (chapter) => chapter.finalAssessment.id === quizId || chapter.sectionQuizzes.some((quiz) => quiz.id === quizId),
  )
}

export { resolveSectionId }
