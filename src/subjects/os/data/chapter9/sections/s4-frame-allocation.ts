import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

export const section4FrameAllocation: Section = {
  id: 'c9-frame-allocation',
  chapterId: 'chapter-9',
  order: 4,
  kicker: 'Lesson 04',
  title: 'Allocation of Frames & Global vs. Local Replacement',
  shortTitle: 'Frame Allocation',
  estimatedMinutes: 14,
  quizId: 'quiz-c9-frame-allocation',
  summary: t(
    'Page replacement chooses which page to evict; frame allocation decides how many physical frames each process receives — balancing architecture minimums, equal vs. proportional sizing, priority allocation, and global vs. local replacement scope.',
    'خوارزمية الاستبدال تحدّد *أي صفحة* تُطرَد، بينما **تخصيص الإطارات (`Frame Allocation`)** يحدّد *كم إطارًا* تأخذ كل عملية — بين الحد الأدنى المعماري، والتخصيص المتساوي أو النسبي، والأولوية، ونطاق الاستبدال العام (`Global`) مقابل المحلي (`Local`).',
  ),
  tldr: t(
    'The **frame-allocation algorithm** decides **how many frames** each process gets (between an **architecture-defined minimum** like IBM 370 `SS MOVE` = `6` pages and the system total `m`). **Fixed Allocation** splits into **Equal** (`m / n`, e.g., `100 / 5 = 20`) and **Proportional** (`a_i = (s_i / S) × m`, e.g., `m=128, s1=30, s2=215 → a1=16, a2=112`). **Global replacement** selects a victim from **all system frames** (higher throughput, more common); **Local replacement** selects **only from the faulting process’s own allocated frames** (predictable per-process timing).',
    'تحدّد **خوارزمية تخصيص الإطارات** **عدد الإطارات** الممنوح لكل عملية (بين حد أدنى تفرضه المعمارية وحد أقصى هو إجمالي `m`). يشمل **التخصيص الثابت** التساوي (`m / n`) والتناسب (`a_i = (s_i / S) × m`). وفي **Global replacement** تُختار الضحية من **كل إطارات النظام** (أعلى إنتاجية)، بينما في **Local replacement** تُختار **من إطارات العملية نفسها فقط**.',
  ),
  blocks: [
    {
      kind: 'lead',
      text: t(
        'Virtual memory rests on two separate decisions: the **frame-allocation algorithm** determines **how many frames** to give each process, and the **page-replacement algorithm** determines **which frames** to replace. Giving a process too few frames makes even a single instruction unable to finish.',
        'تقوم الذاكرة الافتراضية على قرارين منفصلين: **خوارزمية تخصيص الإطارات** تحدّد **كم إطارًا** لكل عملية، و**خوارزمية استبدال الصفحات** تحدّد **أي إطار** يُستبدَل. وإذا حصلت العملية على إطارات أقل من الحد الأدنى فلن تتمكن حتى من إكمال تعليمة واحدة.',
      ),
    },

    part(
      t('Minimum & Maximum Frames per Process', 'الحد الأدنى والأقصى للإطارات لكل عملية'),
      t(
        'Every process needs at least enough frames to hold all pages touched by a single machine instruction before restarting would loop infinitely.',
        'تحتاج كل عملية حدًا أدنى من الإطارات يكفي لاحتواء كل الصفحات التي تمسّها تعليمة واحدة وإلا ستدخل في حلقة أخطاء لا تنتهي.',
      ),
    ),
    {
      kind: 'cards',
      columns: 2,
      items: [
        {
          icon: 'cpu',
          tone: 'amber',
          title: 'Minimum Frames (Architecture-Defined)',
          body: t(
            'Set strictly by the **computer architecture** (maximum pages referenced by one instruction + indirection levels). Classic example: **IBM 370 `SS MOVE`** needs **6 pages** — `2` for the 6-byte instruction spanning a page boundary, `2` for the *from* operand, and `2` for the *to* operand.',
            'يحدّده **عتاد المعمارية** (أقصى عدد صفحات تمسّها تعليمة واحدة). مثال كلاسيكي: تعليمة **`SS MOVE`** في `IBM 370` تتطلب **6 صفحات** (`2` للتعليمة + `2` للمصدر + `2` للهدف).',
          ),
          chips: ['Defined by architecture', 'IBM 370 SS MOVE = 6'],
        },
        {
          icon: 'layers',
          tone: 'cyan',
          title: 'Maximum Frames & Allocation Families',
          body: t(
            'The **maximum** is the total available frames in the system (after OS frames and any free-frame buffer pool). Two major allocation schemes distribute those frames: **Fixed Allocation** (Equal or Proportional) and **Priority Allocation**.',
            '**الحد الأقصى** هو إجمالي الإطارات المتاحة في النظام (بعد إطارات النظام ومجمّع الإطارات الحرة). وتُوزَّع الإطارات وفق مخططين رئيسيين: **التخصيص الثابت (`Fixed`)** و**تخصيص الأولوية (`Priority`)**.',
          ),
          chips: ['Max = total available frames', 'Fixed vs. Priority'],
        },
      ],
    },

    part(
      t('Fixed Allocation (Equal vs. Proportional) & Priority Allocation', 'التخصيص الثابت (المتساوي والنسبي) وتخصيص الأولوية'),
      t(
        'Equal allocation is trivial, yet wastes frames on tiny processes while starving large ones. **Proportional allocation** scales each process’s share dynamically to its virtual size.',
        'التخصيص المتساوي بسيط لكنه يهدر إطارات على العمليات الصغيرة ويخنق الكبيرة؛ لذا يوزّع **التخصيص النسبي (`Proportional`)** الإطارات بنسبة حجم كل عملية.',
      ),
    ),
    {
      kind: 'formula',
      title: t('Fixed Equal & Proportional Frame-Allocation Formulas', 'معادلات التخصيص المتساوي والنسبي للإطارات'),
      formulas: [
        {
          expr: 'Equal Allocation:   a_i = m / n',
          label: t('Divide m available frames equally among n processes', 'قسمة m إطارًا بالتساوي على n عملية'),
          note: t('Example: 100 frames and 5 processes → 100 / 5 = 20 frames each (remainder kept as free-frame pool).', 'مثال: `100` إطار و `5` عمليات ← `20` إطارًا لكل عملية.'),
        },
        {
          expr: 'Proportional Allocation:   S = Σ s_i ,   a_i = (s_i / S) × m',
          label: t('Scale frames to process size s_i (round to nearest integer summing to m)', 'توزيع الإطارات بنسبة حجم العملية s_i (مع التقريب ليكون المجموع m)'),
          note: t('Example A (m=64, s1=10, s2=127, S=137): a1 ≈ 5, a2 ≈ 59.  Example B (m=128, s1=30, s2=215, S=245): a1 = 15.67 ≈ 16, a2 = 112.33 ≈ 112.', 'مثال أ (`m=64, 10/127`): `a1≈5, a2≈59`. مثال ب (`m=128, 30/215`): `a1=15.67≈16, a2=112.33≈112`.'),
        },
        {
          expr: 'Priority Allocation:   proportion by priority (or size + priority)',
          label: t('High-priority processes receive more frames', 'العمليات الأعلى أولوية تحصل على إطارات أكثر'),
          note: t('On a fault, P_i replaces one of its own frames OR steals a frame from a lower-priority process.', 'عند خطأ صفحة يمكن لـ P_i الاستبدال من إطاراتها أو أخذ إطار من عملية أقل أولوية.'),
        },
      ],
    },

    part(
      t('Global vs. Local Page Replacement', 'الاستبدال العام (Global) مقابل الاستبدال المحلي (Local)'),
      t(
        'Once frames are allocated, a crucial policy decision sets **whose frames** are eligible to become victims on a page fault.',
        'بعد توزيع الإطارات، يحدّد هذا القرار الحاسم **أي إطارات** يجوز اختيار الضحية منها عند حدوث page fault.',
      ),
    ),
    {
      kind: 'versus',
      left: { title: 'Global Replacement', icon: 'globe', tone: 'cyan', tagline: t('Victim chosen from ALL system frames', 'الضحية من كل إطارات النظام') },
      right: { title: 'Local Replacement', icon: 'lock', tone: 'violet', tagline: t('Victim chosen ONLY from own frames', 'الضحية من إطارات العملية نفسها فقط') },
      rows: [
        {
          aspect: t('Victim pool', 'نطاق اختيار الضحية'),
          left: t('A faulting process selects a replacement frame from the **set of all frames** — it can **take a frame from another process**.', 'تختار العملية إطارًا بديلًا من **مجموعة كل الإطارات** — أي يمكنها **أخذ إطار من عملية أخرى**.'),
          right: t('Each process selects **only from its own set of allocated frames** — its frame count never changes due to another process.', 'تختار العملية الضحية **من إطاراتها المخصَّصة لها فقط** — فلا يتأثر عدد إطاراتها بأي عملية أخرى.'),
        },
        {
          aspect: t('Performance & predictability', 'الأداء والاستقرار'),
          left: t('Execution time of a process can **vary greatly** depending on external paging behavior, but delivers **greater overall system throughput** (therefore **more common**).', 'قد **يتفاوت زمن تنفيذ العملية** بسبب سلوك العمليات الأخرى، لكنه يحقق **إنتاجية إجمالية أعلى (`throughput`)** ولذلك هو **الأكثر شيوعًا**.'),
          right: t('**More consistent per-process performance** and prevents one thrashing process from stealing frames from healthy ones, though some memory may sit **underutilized**.', '**أداء أكثر ثباتًا لكل عملية** ويمنع انتقال عدوى الـ thrashing بين العمليات، لكنه قد يترك بعض الذاكرة **غير مستغل بالكامل**.'),
        },
      ],
    },
    {
      kind: 'visual',
      id: 'frame-allocation-lab',
      title: t('Interactive Proportional / Equal Frame Allocator & Global vs. Local Simulator', 'حاسبة التخصيص النسبي والمتساوي ومحاكي Global مقابل Local'),
    },
    {
      kind: 'recap',
      items: [
        t('**Frame allocation** decides *how many* frames each process receives (bounded below by **architecture minimum**).', '**تخصيص الإطارات** يحدّد *عدد* الإطارات لكل عملية، وحدّه الأدنى تفرضه **المعمارية**.'),
        t('**Fixed Equal** gives `m / n` frames each; **Fixed Proportional** computes `a_i = (s_i / S) × m` rounded to integers summing to `m`.', '**التساوي** يعطي `m / n` لكل عملية، و**النسبي** يحسب `a_i = (s_i / S) × m`.'),
        t('**Global replacement** picks from **all frames** (higher throughput, more common); **Local replacement** picks **only from the process’s own allocated frames** (consistent timing).', '**Global** يختار من **كل الإطارات** (أعلى إنتاجية)، و **Local** يختار من **إطارات العملية نفسها فقط** (ثبات أكبر).'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Frame-allocation algorithm', definition: t('Policy determining how many physical memory frames are allocated to each process.', 'الخوارزمية التي تحدّد عدد الإطارات الفيزيائية المخصَّصة لكل عملية.') },
    { term: 'Equal allocation', definition: t('Fixed allocation dividing `m` available frames equally among `n` processes (`m / n` each).', 'تخصيص ثابت يقسّم `m` إطارًا بالتساوي على `n` عملية.') },
    { term: 'Proportional allocation', definition: t('Allocates frames to each process proportionally to its virtual size: `a_i = (s_i / S) × m`.', 'توزيع الإطارات بنسبة حجم كل عملية وفق المعادلة `a_i = (s_i / S) × m`.') },
    { term: 'Priority allocation', definition: t('Proportional allocation using process priorities (or size + priority); allows stealing frames from lower-priority processes.', 'توزيع نسبي حسب الأولوية يسمح بأخذ إطارات من العمليات الأقل أولوية.') },
    { term: 'Global replacement', definition: t('Faulting process selects a victim from the set of ALL frames in memory (greater throughput, more common).', 'اختيار الضحية من كل إطارات الذاكرة (إنتاجية أعلى وأكثر شيوعًا).') },
    { term: 'Local replacement', definition: t('Faulting process selects a victim ONLY from its own set of allocated frames (consistent per-process execution).', 'اختيار الضحية من إطارات العملية المخصَّصة لها فقط (أداء أكثر ثباتًا).') },
  ],
}
