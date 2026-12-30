import type { Section } from '../../types'
import { part, t } from './helpers'

/** Chapter 1 — Section 5: Single-processor, multiprocessor (AMP/SMP), multi-core, and clustered systems reference. */
export const systemArchitecture: Section = {
  id: 'system-architecture',
  order: 5,
  kicker: 'Lesson 05',
  title: 'Computer-System Architecture',
  shortTitle: 'System Architecture',
  summary: t(
    'How modern computers scale beyond one CPU: multiprocessor systems sharing bus and memory (AMP vs SMP), and why placing multiple cores on a single chip (multicore) beats separate single-core chips.',
    'إزاي الكمبيوتر بيتوسّع لأكتر من CPU: الـ multiprocessors اللي بتشارك الـ bus والـ memory (AMP مقابل SMP)، وليه وضع كذا core على chip واحدة (multicore) أكفأ من chips منفصلة.',
  ),
  tldr: t(
    '==Multiprocessors== link 2+ CPUs **sharing the bus, clock, memory, and peripherals** (3 advantages: throughput, economy of scale, reliability; **SMP** is the most common); ==multicore== puts cores on **one chip** and is **more efficient** because **on-chip communication is faster**.',
    'الـ ==multiprocessors== فيها معالجين أو أكتر **بيشاركوا الـ bus والـ clock والـ memory والـ peripherals** (3 مميزات: الأداء والتوفير والاعتمادية؛ و**SMP** هو الأكثر شيوعًا)؛ والـ ==multicore== بيجمعهم على **شريحة واحدة** وهو **أكفأ** لأن **التواصل جوه الشريحة أسرع**.',
  ),
  estimatedMinutes: 9,
  quizId: 'quiz-system-architecture',
  blocks: [
    part(
      t('Multiprocessor systems: shared hardware & three advantages', 'الـ Multiprocessor systems: الهاردوير المشترك و3 مميزات'),
      t(
        'Every architecture in this lesson answers **three quick questions**: *(1) How many general-purpose CPUs?* *(2) Are they equal peers or boss-worker?* *(3) Are they on separate chips or one chip?* A single-CPU machine still has tiny **special-purpose processors** (disk or keyboard controllers) that cannot run user programs. When we add **two or more general-purpose CPUs** inside one machine, we get a **multiprocessor system**.',
        'كل معمارية في الدرس ده بتجاوب على **3 أسئلة بس**: *(1) كام CPU عام؟* *(2) كلهم زي بعض ولا boss و workers؟* *(3) على chips منفصلة ولا chip واحدة؟* حتى الجهاز اللي فيه CPU واحد بيكون فيه **special-purpose processors** صغيرة (زي controller الـ disk أو الكيبورد) مبتشغّلش برامج مستخدم. لما نحط **معالجين عامّين أو أكتر** في نفس الجهاز يبقى اسمه **multiprocessor system**.',
      ),
    ),
    {
      kind: 'definition',
      term: 'Multiprocessor system',
      definition: t(
        'Two or more processors in close communication, ==sharing the computer bus — and usually the clock, memory, and peripheral devices==.',
        'اتنين processors أو أكتر شغّالين مع بعض، ==بيشاركوا الـ computer bus، وغالبًا الـ clock والـ memory والـ peripheral devices==.',
      ),
      trap: t(
        'Multiprocessors **share** the bus, clock, memory, and peripherals — they do **NOT** keep separate clocks, memories, and peripherals per CPU.',
        'الـ multiprocessors **بتشارك** الـ bus والـ clock والـ memory والـ peripherals — **مش** منفصلين لكل معالج.',
      ),
    },
    {
      kind: 'steps',
      title: t('Three advantages of multiprocessors — T · E · R', 'التلات مميزات للـ multiprocessors — T · E · R'),
      steps: [
        {
          title: t('1 · Increased throughput (more work in less time)', '1 · زيادة الـ throughput (شغل أكتر في وقت أقل)'),
          body: t(
            'Adding CPUs finishes more jobs per hour — though `N` CPUs deliver slightly **less than `N×`** speedup because coordinating shared hardware has small overhead (e.g., 4 CPUs rated at 100 jobs/hr each finish **~360 jobs/hr**, not 400).',
            'زيادة الـ CPUs بتخلّص شغل أكتر في الساعة — بس الزيادة بتكون **أقل شوية من `N×`** عشان وقت التنسيق بينهم (مثلًا 4 CPUs قدرة كل واحد 100 job/hr يخلّصوا **~360 job/hr** مش 400).',
          ),
        },
        {
          title: t('2 · Economy of scale (cheaper than separate computers)', '2 · التوفير (Economy of scale)'),
          body: t(
            'Costs **less** than buying multiple independent single-CPU machines because the CPUs **share peripherals, mass storage, and power supplies**.',
            '**أرخص** من شراء كذا جهاز منفصل، لأن الـ CPUs **بتشارك الـ peripherals والـ disk والـ power supply**.',
          ),
        },
        {
          title: t('3 · Increased reliability (surviving CPU failure)', '3 · اعتمادية أعلى (Increased reliability)'),
          body: t(
            'If 1 CPU in our 4-CPU machine dies, the system does **not** crash: continuing at reduced speed (`360 → 270 jobs/hr`) is ==graceful degradation==; adding redundant hardware so it stays at full `360 jobs/hr` is ==fault tolerance==.',
            'لو CPU من الأربعة وقع، الجهاز **مش بيقف**: لو كمّل بسرعة أقل (`360 ← 270 job/hr`) ده اسمه ==graceful degradation==؛ ولو فيه بديل احتياطي يخلّيه يكمّل بنفس الـ `360 job/hr` ده اسمه ==fault tolerance==.',
          ),
        },
      ],
    },
    {
      kind: 'visual',
      id: 'multiprocessor',
      title: t('Architecture explorer: AMP, SMP, dual-core & clusters', 'مستكشف المعماريات: AMP و SMP و dual-core و clusters'),
      caption: t(
        'Open the SMP tab and disable CPUs one by one to see graceful degradation live.',
        'افتح تبويب الـ SMP واقفل الـ CPUs واحد ورا التاني عشان تشوف الـ graceful degradation بعينك.',
      ),
    },
    {
      kind: 'versus',
      title: t('Two types of multiprocessors: AMP vs SMP', 'نوعين الـ multiprocessors: AMP مقابل SMP'),
      left: { title: 'Asymmetric (AMP)', icon: 'list', tone: 'amber', tagline: t('Boss–worker: each CPU has one assigned job', 'boss و workers: كل CPU ليه وظيفة محددة') },
      right: { title: 'Symmetric (SMP) — Most common', icon: 'boxes', tone: 'cyan', tagline: t('All CPUs are equal peers running all OS tasks', 'الأكثر شيوعًا: كل الـ CPUs متساويين (peers)') },
      rows: [
        {
          aspect: t('Control model', 'طريقة التحكم'),
          left: t('One **boss** CPU controls and schedules work for **worker** CPUs', 'معالج واحد **boss** يوزّع الشغل على الـ **workers**'),
          right: t('**No boss–worker**; every CPU performs **all tasks** within the OS', '**مفيش boss و workers**؛ كل CPU يقدر يعمل **كل مهام** الـ OS'),
        },
        {
          aspect: t('Per-CPU hardware', 'هاردوير كل معالج'),
          left: t('Private **registers** and **cache** per CPU, sharing one physical RAM', 'كل CPU ليه **registers** و**cache** خاصين، والـ RAM مشتركة'),
          right: t('Same: private **registers** and **cache** per CPU, sharing one physical RAM', 'نفس الكلام: **registers** و**cache** خاصين، والـ RAM مشتركة'),
        },
        {
          aspect: t('Prevalence', 'الانتشار'),
          left: t('Less common today', 'أقل انتشارًا'),
          right: t('==The most common== multiprocessor architecture', '==الأكثر شيوعًا== في الأنظمة الحديثة'),
        },
      ],
      trap: t(
        'The **most common** multiprocessor design is ==Symmetric Multiprocessing (SMP)== — **not** asymmetric multiprocessing (AMP).',
        'النظام **الأكثر شيوعًا** هو ==Symmetric Multiprocessing (SMP)== — **مش** الـ asymmetric.',
      ),
    },

    part(
      t('Multiprocessor (multi-chip) vs Multicore (single-chip)', 'الـ Multiprocessor مقابل الـ Multicore: مين الأكفأ وليه؟'),
      t(
        'Think of two chefs working in **separate kitchens across the hall** (separate single-core chips) versus **two chefs sharing one kitchen counter** (a **multicore** chip). A **core** is the computing engine; placing multiple cores on **one single chip** means every multicore system is a multiprocessor, yet it wins decisively on speed and energy.',
        'تخيّل طباخين شغّالين في **مطبخين منفصلين بينهم طرقة** (chips منفصلة كل واحدة فيها core واحد) مقابل **طباخين واقفين على نفس الكاونتر** (chip واحدة **multicore**). الـ **core** هو المحرك اللي بينفّذ الأوامر؛ ولما نحط كذا core على **شريحة واحدة (single chip)** فالتواصل بينهم بيبقى أسرع بكتير وبطاقة أقل.',
      ),
    ),
    {
      kind: 'versus',
      title: t('Multiple single-core chips vs Multicore single chip', 'كذا chip منفصلة مقابل chip واحدة multicore'),
      left: { title: 'Multi-chip multiprocessor', icon: 'cpu', tone: 'violet', tagline: t('Multiple separate processor chips on the board', 'كذا processor chip منفصلين على اللوحة') },
      right: { title: 'Multicore chip (More efficient)', icon: 'chip', tone: 'cyan', tagline: t('Multiple computing cores on ==one single chip==', 'كذا core على ==شريحة واحدة== (الأكفأ)') },
      rows: [
        {
          aspect: t('Physical layout', 'الشكل الفعلي'),
          left: t('Several separate single-core processor chips', 'كذا processor chip منفصلين، كل chip فيها core واحد'),
          right: t('Multiple computing cores integrated onto **one single chip** (e.g., dual-core, quad-core)', 'كذا computing core مدمجين على **chip واحدة** (زي dual-core و quad-core)'),
        },
        {
          aspect: t('Communication speed', 'سرعة التواصل'),
          left: t('**Between-chip** signals cross the motherboard — **slower**', 'الإشارات بتمشي **بين chips مختلفة** على اللوحة — **أبطأ**'),
          right: t('**On-chip communication is much faster** with lower latency', '**التواصل جوه نفس الـ chip أسرع بكتير** وبوقت انتظار أقل'),
        },
        {
          aspect: t('Power & efficiency', 'الطاقة والكفاءة'),
          left: t('Uses **more power** and costs more board space', 'بيستهلك **طاقة أكبر** ومساحة وتكلفة أعلى'),
          right: t('==More efficient==: faster on-chip communication and **significantly less power**', '==أكثر كفاءة==: تواصل أسرع جوه الشريحة و**استهلاك طاقة أقل بكتير**'),
        },
      ],
    },
    {
      kind: 'details',
      badge: 'Optional reference',
      title: t('UMA/NUMA, Blade servers & Clustered systems', 'مرجع إضافي: UMA/NUMA والـ Blade servers والـ Clustered systems'),
      blocks: [
        {
          kind: 'cards',
          columns: 2,
          items: [
            {
              icon: 'scale',
              tag: 'Memory & Servers',
              title: 'UMA, NUMA & Blade servers',
              body: t(
                '**UMA (Uniform Memory Access):** every CPU reaches any RAM address in the **same time**. **NUMA (Non-Uniform):** local RAM is faster than remote RAM attached to another CPU. **Blade servers:** multiple independent multiprocessor boards housed inside **one chassis**.',
                '**UMA:** كل CPU بيوصل لأي مكان في الـ RAM في **نفس الوقت**. **NUMA:** الـ local RAM أسرع من الـ remote RAM بتاعة CPU تاني. **Blade servers:** عدة أنظمة multiprocessor مستقلة جوه **chassis واحد**.',
              ),
              tone: 'violet',
            },
            {
              icon: 'server',
              tag: 'Multiple Machines',
              title: 'Clustered systems (SAN & High Availability)',
              body: t(
                'Links **multiple independent computers** (usually sharing storage over a **SAN**) for **high availability**. **Asymmetric clustering:** one node runs apps while another stays in **hot-standby**. **Symmetric clustering:** all nodes run apps and monitor each other (uses **DLM** to prevent conflicts; supports **HPC**).',
                'بتربط **أجهزة كمبيوتر مستقلة** (غالبًا بتخزين مشترك عبر **SAN**) لتحقيق **high availability**. **Asymmetric:** جهاز شغّال والتاني **hot-standby**. **Symmetric:** كل الأجهزة شغّالة وتراقب بعض (بـ **DLM** لمنع التعارض وتدعم **HPC**).',
              ),
              tone: 'teal',
            },
          ],
        },
      ],
    },
    {
      kind: 'recap',
      items: [
        t(
          '==Multiprocessors== link 2+ CPUs **sharing the bus, clock, memory, and peripherals**; 3 advantages (**T·E·R**): **throughput**, **economy of scale**, **reliability** (graceful degradation vs fault tolerance).',
          'الـ ==multiprocessors== فيها معالجين أو أكتر **بيشاركوا الـ bus والـ clock والـ memory والـ peripherals**؛ و3 مميزات: **throughput**، **economy of scale**، **reliability** (graceful degradation و fault tolerance).',
        ),
        t(
          'Two types: **AMP** (boss–worker) vs ==SMP== (all equal peers running all OS tasks — **most common**).',
          'نوعين: **AMP** (boss و workers) مقابل ==SMP== (الكل peers متساويين — **الأكثر شيوعًا**).',
        ),
        t(
          '==Multicore== puts multiple cores on **one single chip** — **more efficient** than multiple single-core chips because **on-chip communication is faster** and uses **less power**.',
          'الـ ==multicore== بيحط كذا core على **شريحة واحدة** — **أكثر كفاءة** من الـ chips المنفصلة لأن **التواصل جوه الشريحة أسرع** وبيستهلك **طاقة أقل**.',
        ),
      ],
    },
  ],
  keyTerms: [
    { term: 'Multiprocessor system', definition: t('Two or more processors sharing the bus, clock, memory, and peripherals.', 'معالجان أو أكتر بيشتركوا في الـ bus والـ clock والـ memory والـ peripherals.') },
    { term: 'SMP', definition: t('Symmetric multiprocessing: most common type where all processors are equal peers running all OS tasks.', 'الأكثر شيوعًا: كل الـ processors متساويين (peers) وبيقوموا بكل مهام الـ OS.') },
    { term: 'AMP', definition: t('Asymmetric multiprocessing: boss–worker model where each processor has a specific assigned task.', 'نموذج boss و workers: كل processor ليه مهمة محددة.') },
    { term: 'Multicore', definition: t('Multiple computing cores on one chip; faster on-chip communication and lower power than multi-chip systems.', 'كذا core على شريحة واحدة؛ تواصل أسرع وطاقة أقل من الشرائح المنفصلة.') },
    { term: 'Graceful degradation', definition: t('Surviving a hardware failure at reduced capacity proportional to remaining hardware.', 'استمرار النظام بعد عطل بقدرة أقل تتناسب مع الـ hardware السليم.') },
    { term: 'Fault tolerance', definition: t('Continuing full operation despite a hardware failure.', 'استمرار النظام بكامل قدرته رغم عطل جزء منه.') },
  ],
}
