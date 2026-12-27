import type { Question } from '../../types'

export const section11Questions: Question[] = [
  {
    id: 's11-virtual-machine-tf',
    sectionId: 'protection-environments',
    topic: 'Computing environments',
    concept: 'Virtual machine abstraction',
    difficulty: 'stretch',
    type: 'tf',
    origin: 'historical',
    prompt:
      'The fundamental idea behind a virtual machine is to abstract the hardware of different computers into a single execution environment.',
    correct: false,
    sourceRefs: [
      { examId: 'final_2020', question: 'Q1.9' },
      { examId: 'final_2017', question: 'Q1.1' },
    ],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'False. A virtual machine abstracts the hardware of ONE single computer into SEVERAL different execution environments — never different computers into one.',
      ar: 'غلط. الـ virtual machine بتاخد hardware جهاز واحد وتعمل منه كذا بيئة تشغيل. الجملة عكست الاتجاه.',
    },
    optionNotes: {
      true: { en: 'Incorrect: reverses the direction (one computer → several environments).', ar: 'غلط: الاتجاه معكوس.' },
      false: { en: 'Correct: one computer → several environments.', ar: 'صح: جهاز واحد ← عدة بيئات.' },
    },
    takeaway: {
      en: 'Virtual machine = ONE physical machine → SEVERAL isolated execution environments.',
      ar: 'الـ VM = جهاز واحد ← كذا بيئة تشغيل معزولة عن بعض.',
    },
  },
  {
    id: 'c1-security-vs-protection-tf',
    sectionId: 'protection-environments',
    topic: 'Protection and security',
    concept: 'Protection vs Security',
    difficulty: 'core',
    type: 'tf',
    origin: 'historical',
    prompt:
      'Security is any mechanism for controlling the access of processes or users to the resources defined by a computer system.',
    correct: false,
    sourceRefs: [{ examId: 'final_2016', question: 'Q1.9' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'False. That is the exact textbook definition of PROTECTION. Security is the defense of the system against internal and external attacks (such as DoS, worms, viruses, and identity theft).',
      ar: 'غلط. ده تعريف الـ Protection بالظبط! أما الـ Security فهو الدفاع عن النظام ضد الهجمات من جوه ومن برّه (زي الـ viruses والـ DoS وسرقة الهوية).',
    },
    optionNotes: {
      true: { en: 'Incorrect: controlling resource access is Protection, not Security.', ar: 'غلط: التحكم في مين يوصل للـ resources هو Protection.' },
      false: { en: 'Correct: the statement defines Protection, not Security.', ar: 'صح: التعريف ده بتاع الـ Protection مش الـ Security.' },
    },
    takeaway: {
      en: 'Protection = access control; Security = defense against attacks.',
      ar: 'الـ Protection = مين يوصل لإيه، والـ Security = الدفاع ضد الهجمات.',
    },
  },
  {
    id: 'c1-virtualization-app-tf',
    sectionId: 'protection-environments',
    topic: 'Virtualization',
    concept: 'Virtualization definition',
    difficulty: 'core',
    type: 'tf',
    origin: 'historical',
    prompt:
      'Virtualization allows an operating system to run as an applications within other operating system.',
    correct: true,
    sourceRefs: [{ examId: 'final_2016', question: 'Q1.10' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'True. Virtualization allows operating systems (guest OSs) to run as applications within another operating system (host OS) via a Virtual Machine Manager (VMM).',
      ar: 'صح. الـ virtualization بتخلّي نظام تشغيل (guest OS) يشتغل كأنه application جوه نظام تاني (host OS) عن طريق الـ VMM.',
    },
    optionNotes: {
      true: { en: 'Correct: matches the lecture’s exact definition of virtualization.', ar: 'صح: ده تعريف الـ virtualization.' },
      false: { en: 'Incorrect: running guest OSs as applications inside a host OS is core virtualization.', ar: 'غلط: تشغيل OS جوه OS هو أساس الـ virtualization.' },
    },
    takeaway: {
      en: 'Virtualization allows OSs to run as applications within other OSs.',
      ar: 'الـ virtualization بتشغّل OS كأنه application جوه OS تاني.',
    },
  },
  {
    id: 'c1-vm-difficult-tf',
    sectionId: 'protection-environments',
    topic: 'Virtualization',
    concept: 'VM implementation challenge',
    difficulty: 'core',
    type: 'tf',
    origin: 'historical',
    prompt:
      'The virtual machine concept is difficult to implement due to the effort required to provide an exact duplicate to the underlying machine.',
    correct: true,
    sourceRefs: [{ examId: 'final_2019_fall', question: 'Q1.6' }],
    answerStatus: 'official-key',
    explanation: {
      en: 'True. Providing an exact duplicate of the underlying hardware machine (including dual-mode behavior and privileged instructions for each guest OS) requires substantial engineering effort.',
      ar: 'صح. الـ virtual machine صعبة في التنفيذ، لأن لازم ندّي كل guest نسخة طبق الأصل (exact duplicate) من الـ hardware.',
    },
    optionNotes: {
      true: { en: 'Correct: exact duplication of the underlying machine makes VMs difficult to implement.', ar: 'صح: صعب نعمل نسخة طبق الأصل من الجهاز.' },
      false: { en: 'Incorrect: this is a classic textbook fact about virtual machines.', ar: 'غلط: صعوبة تنفيذ الـ VMs حقيقة مذكورة.' },
    },
    takeaway: {
      en: 'VMs are difficult to implement because of providing an exact duplicate of the underlying machine.',
      ar: 'الـ VMs صعبة لأن لازم نعمل نسخة طبق الأصل من الـ hardware.',
    },
  },
]
