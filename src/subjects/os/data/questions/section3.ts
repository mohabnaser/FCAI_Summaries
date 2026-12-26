import type { Question } from '../../types'

export const section3Questions: Question[] = [
  {
    id: 's3-multiprocessor-tf',
    sectionId: 'system-architecture',
    topic: 'Computer-system architecture',
    concept: 'Multiprocessor organization',
    difficulty: 'core',
    type: 'tf',
    origin: 'historical',
    prompt:
      'Multiprocessor systems have two or more processors in close communication, sharing the computer bus with separate clock, memory, and peripheral devices.',
    correct: false,
    sourceRefs: [{ examId: 'final_2020', question: 'Q1.2' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'False. Multiprocessors share the computer bus and usually also share the clock, memory, and peripheral devices — not separate ones.',
      ar: 'غلط. الـ multiprocessor systems بتشارك الـ computer bus وغالبًا بتشارك كمان الـ clock والـ memory والـ peripheral devices — مش منفصلين.',
    },
    optionNotes: {
      true: { en: 'Incorrect: multiprocessors share bus, clock, memory, and peripherals.', ar: 'غلط: الموارد دي مشتركة مش منفصلة.' },
      false: { en: 'Correct: “separate clock, memory, and peripheral devices” makes it false.', ar: 'صح: كلمة separate هي اللي بتخلي الجملة غلط.' },
    },
    takeaway: {
      en: 'Multiprocessors share the bus, clock, memory, and peripherals.',
      ar: 'الـ multiprocessors بتشارك الـ bus والـ clock والـ memory والـ peripherals.',
    },
  },
  {
    id: 'c1-amp-most-common-tf',
    sectionId: 'system-architecture',
    topic: 'Computer-system architecture',
    concept: 'SMP vs AMP',
    difficulty: 'core',
    type: 'tf',
    origin: 'historical',
    prompt: 'Most common multiple-processor system uses asymmetric multiprocessing.',
    correct: false,
    sourceRefs: [{ examId: 'final_2016', question: 'Q1.2' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'False. The most common multiple-processor systems use symmetric multiprocessing (SMP), where all processors are equal peers performing all OS tasks.',
      ar: 'غلط. النوع الأكثر شيوعًا في أنظمة المعالجات المتعددة هو Symmetric Multiprocessing (SMP) مش asymmetric.',
    },
    optionNotes: {
      true: { en: 'Incorrect: asymmetric (boss–worker) is less common than SMP.', ar: 'غلط: الـ asymmetric أقل شيوعًا.' },
      false: { en: 'Correct: Symmetric Multiprocessing (SMP) is the most common.', ar: 'صح: الـ SMP هو الأكثر شيوعًا.' },
    },
    takeaway: {
      en: 'Most common multiprocessor design = Symmetric Multiprocessing (SMP).',
      ar: 'النوع الأكثر شيوعًا = Symmetric Multiprocessing (SMP).',
    },
  },
  {
    id: 'c1-multiprocessor-multicore-essay',
    sectionId: 'system-architecture',
    topic: 'Computer-system architecture',
    concept: 'Multiprocessors vs Multicore',
    difficulty: 'stretch',
    type: 'short',
    origin: 'historical',
    prompt:
      'Within the past several years, multiprocessor systems have begun to dominate the landscape of computing. What are the advantages of using multiprocessors? What are the main types of multiprocessor systems? What is the difference between multiprocessor systems and multicore systems? Which of them are the more efficient?',
    parts: [
      {
        id: 'advantages',
        label: { en: '3 advantages of multiprocessors', ar: 'المميزات التلاتة للـ multiprocessors' },
        placeholder: '1) Throughput  2) Economy of scale  3) Reliability...',
      },
      {
        id: 'types',
        label: { en: '2 main types of multiprocessor systems', ar: 'النوعان الأساسيان للـ multiprocessors' },
        placeholder: 'Asymmetric (AMP) vs Symmetric (SMP)...',
      },
      {
        id: 'diff',
        label: { en: 'Difference: multiprocessor vs multicore', ar: 'الفرق بين الـ multiprocessor والـ multicore' },
        placeholder: 'Separate chips vs multiple computing cores on a single chip...',
      },
      {
        id: 'efficient',
        label: { en: 'Which is more efficient and why?', ar: 'أيهما أكثر كفاءة ولماذا؟' },
        placeholder: 'Multicore — because on-chip communication is faster than between-chip...',
      },
    ],
    modelAnswer:
      '- **3 Advantages:** (1) **Increased throughput** (more work in less time), (2) **Economy of scale** (cheaper via shared peripherals/storage/power), (3) **Increased reliability** (one CPU failure slows the system instead of halting it — graceful degradation / fault tolerance).\n- **2 Types:** **Asymmetric (AMP)** (boss–worker; each processor has a specific task) and **Symmetric (SMP)** (most common; all processors are peers performing all OS tasks).\n- **Difference:** **Multicore** places multiple computing cores on a **single chip**, whereas multi-chip multiprocessors use **separate single-core chips**.\n- **More efficient:** **Multicore**, because **on-chip communication is faster** than between-chip communication (and uses less power).',
    rubric: [
      {
        id: 'adv-throughput',
        partId: 'advantages',
        required: true,
        label: { en: 'Advantage 1: Increased throughput', ar: 'الميزة 1: زيادة الـ throughput' },
        anyOf: ['throughput', 'more work', 'faster'],
      },
      {
        id: 'adv-economy',
        partId: 'advantages',
        required: true,
        label: { en: 'Advantage 2: Economy of scale (lower cost)', ar: 'الميزة 2: Economy of scale (توفير التكلفة)' },
        anyOf: ['economy', 'cost', 'cheap*', 'scale'],
      },
      {
        id: 'adv-reliability',
        partId: 'advantages',
        required: true,
        label: { en: 'Advantage 3: Increased reliability (graceful degradation / fault tolerance)', ar: 'الميزة 3: زيادة الاعتمادية (reliability)' },
        anyOf: ['reliab*', 'graceful', 'fault toleran*', 'fail*'],
      },
      {
        id: 'type-amp',
        partId: 'types',
        required: true,
        label: { en: 'Type 1: Asymmetric multiprocessing (AMP)', ar: 'النوع 1: Asymmetric (AMP)' },
        anyOf: ['asymmetric', 'amp', 'boss', 'master'],
      },
      {
        id: 'type-smp',
        partId: 'types',
        required: true,
        label: { en: 'Type 2: Symmetric multiprocessing (SMP)', ar: 'النوع 2: Symmetric (SMP)' },
        anyOf: ['symmetric', 'smp', 'peer*'],
      },
      {
        id: 'diff-chip',
        partId: 'diff',
        required: true,
        label: { en: 'Multicore puts multiple cores on a single chip', ar: 'الـ multicore يضع عدة cores على شريحة واحدة' },
        anyOf: ['single chip', 'one chip', 'same chip', 'on chip'],
      },
      {
        id: 'eff-multicore',
        partId: 'efficient',
        required: true,
        label: { en: 'Multicore is more efficient (faster on-chip communication)', ar: 'الـ multicore أكفأ لأن التواصل داخل الشريحة أسرع' },
        allOf: [
          ['multicore', 'multi core'],
          ['on chip', 'same chip', 'faster', 'communication', 'power'],
        ],
      },
    ],
    keywordGroups: [
      { label: '3 advantages', patterns: ['throughput', 'economy', 'reliability'] },
      { label: 'AMP & SMP', patterns: ['asymmetric', 'symmetric'] },
      { label: 'multicore on single chip', patterns: ['single chip', 'one chip'] },
      { label: 'multicore more efficient', patterns: ['multicore', 'on chip'] },
    ],
    passRatio: 0.85,
    sourceRefs: [{ examId: 'final_2019_fall', question: 'Q2' }],
    answerStatus: 'official-key',
    explanation: {
      en: 'This 8-mark question checks 4 clean points: (1) T·E·R advantages (throughput, economy of scale, reliability); (2) AMP vs SMP; (3) multicore = multiple cores on one chip; (4) multicore is more efficient because on-chip communication is faster than between-chip communication.',
      ar: 'السؤال ده من 8 درجات وبيتصحح على 4 نقط واضحة: (1) المميزات التلاتة (Throughput، Economy of scale، Reliability)؛ (2) النوعين AMP وSMP؛ (3) الـ multicore يعني عدة cores على شريحة واحدة؛ (4) الـ multicore أكفأ لأن التواصل داخل الشريحة أسرع من التواصل بين الشرائح.',
    },
    takeaway: {
      en: 'T·E·R advantages + AMP/SMP + Multicore = single chip (more efficient: faster on-chip communication).',
      ar: 'المميزات التلاتة + AMP/SMP + الـ multicore على شريحة واحدة وأكفأ بسبب سرعة التواصل داخل الشريحة.',
    },
  },
]
