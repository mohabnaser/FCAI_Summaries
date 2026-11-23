import type { Question } from '../../types'
export const section1Questions: Question[] = [
  {
    id: 's1-kernel-not-true',
    sectionId: 'os-intro',
    topic: 'Operating system definition',
    concept: 'Kernel vs. full operating system',
    difficulty: 'core',
    type: 'mcq',
    origin: 'historical',
    prompt: 'Which one of the following is not true?',
    options: [
      { id: 'a', text: 'The kernel is the program that constitutes the central core of the operating system.' },
      { id: 'b', text: 'The kernel is the first part of the operating system to load into memory during booting.' },
      {
        id: 'c',
        text: 'The kernel is made of various modules which cannot be loaded into the running operating system.',
      },
      { id: 'd', text: 'The kernel remains in the memory during the entire computer session.' },
    ],
    correct: 'c',
    sourceRefs: [
      { examId: 'final_2023', question: 'Q2.31' },
      { examId: 'final_nodate', question: 'Q2.31' },
    ],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'Option (c) is false. Modern kernels are commonly modular: loadable kernel modules can be inserted and removed while the system is running (for example, Linux `.ko` modules and Windows drivers). The other three statements describe the kernel correctly: it is the central core, it is loaded during boot, and it stays resident.',
      ar: 'الجملة الغلط هي (c). أنظمة التشغيل الحديثة غالبًا بتستخدم modular kernel، يعني نقدر نحمّل modules جديدة ونشيلها والنظام شغّال، زي الـ drivers في Linux و Windows. أما باقي الجمل فصح: الـ kernel فعلًا هو النواة الأساسية (central core)، بيتحمّل أثناء الـ boot، وبيفضل مقيم (resident) في الـ memory طول الجلسة.',
    },
    optionNotes: {
      a: { en: 'True. The kernel is the core program that manages the system.', ar: 'صح: الـ kernel هو البرنامج الأساسي اللي بيدير النظام.' },
      b: { en: 'True. The bootstrap loads the kernel early in the boot sequence.', ar: 'صح: الـ bootstrap بيحمّل الـ kernel في بداية عملية الـ boot.' },
      c: {
        en: 'False — this is the exception. Loadable kernel modules can be added to a running kernel.',
        ar: 'غلط: الـ loadable kernel modules بتقدر تتحمّل والـ kernel شغّال عادي.',
      },
      d: { en: 'True. The kernel remains memory-resident while the computer is running.', ar: 'صح: الـ kernel بيفضل موجود في الـ memory طول ما الجهاز شغّال.' },
    },
    takeaway: {
      en: 'Do not confuse “the operating system” with “everything shipped on the installation media.” The kernel is the always-resident core; modules, system programs, and applications are separate layers.',
      ar: 'متخلطش بين الـ OS وكل البرامج اللي بتيجي معاه. الـ kernel هو النواة اللي دايمًا موجودة في الـ memory؛ والـ modules والـ system programs والـ applications طبقات منفصلة.',
    },
    hint: { en: 'Think about Linux device drivers and loadable modules.', ar: 'افتكر الـ device drivers والـ loadable modules في Linux.' },
  },
  {
    id: 's1-kernel-fill',
    sectionId: 'os-intro',
    topic: 'Operating system definition',
    concept: 'The kernel',
    difficulty: 'core',
    type: 'fill',
    origin: 'historical',
    prompt: 'The one program running at all times on a computer is called a {{1}}.',
    blanks: [
      {
        id: 'b1',
        label: 'Blank 1',
        accepted: ['kernel', 'the kernel', 'operating system kernel', 'os kernel'],
      },
    ],
    sourceRefs: [{ examId: 'final_nodate2', question: 'Q1.1' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'The kernel is the one program that runs at all times. Everything else is either a system program shipped with the operating system or an application program. This is the textbook’s working definition, not a universal legal definition.',
      ar: 'الـ kernel هو البرنامج الوحيد اللي بيشتغل طول الوقت. أي حاجة تانية بتكون إما system program جاي مع الـ OS أو application program. ده تعريف عملي من الكتاب، مش تعريف رسمي واحد متفق عليه عالميًا.',
    },
    takeaway: {
      en: 'Kernel = always-running core. System programs and applications are not the kernel.',
      ar: 'الـ kernel هو النواة اللي دايمًا شغّالة، مش كل البرامج اللي بتتثبت مع الـ OS.',
    },
  },
]
