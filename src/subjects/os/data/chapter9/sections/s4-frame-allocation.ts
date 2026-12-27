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
  summary: t('Page replacement chooses which page to evict; frame allocation decides how many physical frames each process receives — balancing architecture minimums, equal vs. proportional sizing, priority allocation, and global vs. local replacement scope.', 'الـ page replacement بيختار *أنهي page* تتطرد، والـ **frame allocation** بيحدد *كام frame* لكل process: من حد أدنى بيحدده الـ architecture، لـ equal أو proportional أو priority، والـ Global والـ Local replacement.'),
  tldr: t('The **frame-allocation algorithm** decides **how many frames** each process gets (between an **architecture-defined minimum** like IBM 370 `SS MOVE` = `6` pages and the system total `m`). **Fixed Allocation** splits into **Equal** (`m / n`, e.g., `100 / 5 = 20`) and **Proportional** (`a_i = (s_i / S) × m`, e.g., `m=128, s1=30, s2=215 → a1=16, a2=112`). **Global replacement** selects a victim from **all system frames** (higher throughput, more common); **Local replacement** selects **only from the faulting process’s own allocated frames** (predictable per-process timing).', 'الـ **frame-allocation algorithm** بيحدد **كام frame** لكل process (الحد الأدنى من الـ architecture والأقصى هو كل الـ `m`). الـ **fixed allocation**: equal (`m / n`) أو proportional (`a_i = (s_i / S) × m`). الـ **global replacement** بيختار الـ victim من **كل الـ frames** (throughput أعلى)، والـ **local** من **frames الـ process نفسها بس**.'),
  blocks: [
    {
      kind: 'lead',
      text: t('Virtual memory rests on two separate decisions: the **frame-allocation algorithm** determines **how many frames** to give each process, and the **page-replacement algorithm** determines **which frames** to replace. Giving a process too few frames makes even a single instruction unable to finish.', 'الـ virtual memory فيها قرارين منفصلين: الـ **frame-allocation algorithm** بيقول **كام frame** لكل process، والـ **page-replacement algorithm** بيقول **أنهي frame** نبدّله. ولو process خدت أقل من الحد الأدنى مش هتعرف تكمّل حتى instruction واحدة.'),
    },

    part(
      t('Minimum & Maximum Frames per Process', 'أقل وأكبر عدد frames لكل process'),
      t('Until now we had one process and asked which page to remove. With many processes there is another question: how many frames does each one get? There is a lower limit. One machine instruction can touch several pages (its own code and its data), and all of them must be in RAM at the same time; otherwise it would fault, restart and fault again forever.', 'لحد دلوقتي كان عندنا process واحدة وبنسأل نشيل أنهي page. مع كذا process فيه سؤال تاني: كل واحدة تاخد كام frame؟ فيه حد أدنى. الـ instruction الواحدة ممكن تلمس كذا page (الـ code والـ data بتاعتها)، ولازم كلهم يبقوا في الـ RAM مع بعض. غير كده هتعمل fault وتعيد وتعمل fault تاني للأبد.'),
    ),
    {
      kind: 'cards',
      columns: 2,
      items: [
        {
          icon: 'cpu',
          tone: 'amber',
          title: 'Minimum Frames (Architecture-Defined)',
          body: t('Set strictly by the **computer architecture** (maximum pages referenced by one instruction + indirection levels). Classic example: **IBM 370 `SS MOVE`** needs **6 pages** — `2` for the 6-byte instruction spanning a page boundary, `2` for the *from* operand, and `2` for the *to* operand.', 'بيحدده **الـ architecture** (أقصى عدد pages ممكن instruction واحدة تلمسهم). مثال: الـ **`SS MOVE`** في `IBM 370` محتاجة **6 pages** (`2` للـ instruction + `2` للـ from + `2` للـ to).'),
          chips: ['Defined by architecture', 'IBM 370 SS MOVE = 6'],
        },
        {
          icon: 'layers',
          tone: 'cyan',
          title: 'Maximum Frames & Allocation Families',
          body: t('The **maximum** is the total available frames in the system (after OS frames and any free-frame buffer pool). Two major allocation schemes distribute those frames: **Fixed Allocation** (Equal or Proportional) and **Priority Allocation**.', '**الأقصى** هو كل الـ frames المتاحة في النظام (بعد اللي الـ OS واخده والـ free frames). وفيه طريقتين للتوزيع: **fixed allocation** و **priority allocation**.'),
          chips: ['Max = total available frames', 'Fixed vs. Priority'],
        },
      ],
    },

    part(
      t('Fixed Allocation (Equal vs. Proportional) & Priority Allocation', 'الـ fixed allocation (equal و proportional) والـ priority allocation'),
      t('The simplest way is to give everyone the same number, but then a tiny process has too many frames and a big one too few. So give each process a share according to its size `s_i`: divide it by the total size `S` and multiply by the number of frames `m`. The results are rarely whole numbers, so round them and make sure that **the total is still m**.', 'أسهل طريقة إن كله ياخد نفس العدد، بس كده الـ process الصغيرة معاها زيادة والكبيرة معاها قليل. فندّي كل واحدة على قد حجمها `s_i`: اقسمه على المجموع `S` واضرب في عدد الـ frames وهو `m`. الأرقام غالبًا مش هتطلع صحيحة، فقرّبها وتأكد إن **المجموع لسه m**.'),
    ),
    {
      kind: 'formula',
      title: t('Fixed Equal & Proportional Frame-Allocation Formulas', 'معادلات الـ equal والـ proportional'),
      formulas: [
        {
          expr: 'Equal Allocation:   a_i = m / n',
          label: t('Divide m available frames equally among n processes', 'نقسم الـ m frames بالتساوي على n processes'),
          note: t('Example: 100 frames and 5 processes → 100 / 5 = 20 frames each (remainder kept as free-frame pool).', 'مثال: `100` frames و `5` processes ← `20` لكل واحدة.'),
        },
        {
          expr: 'Proportional Allocation:   S = Σ s_i ,   a_i = (s_i / S) × m',
          label: t('Scale frames to process size s_i (round to nearest integer summing to m)', 'كل process على قد حجمها s_i (وبنقرّب والمجموع يبقى m)'),
          note: t('Example A (m=64, s1=10, s2=127, S=137): a1 ≈ 5, a2 ≈ 59.  Example B (m=128, s1=30, s2=215, S=245): a1 = 15.67 ≈ 16, a2 = 112.33 ≈ 112.', 'مثال A (`m=64, 10/127`): `a1≈5, a2≈59`. مثال B (`m=128, 30/215`): `a1=15.67≈16, a2=112.33≈112`.'),
        },
        {
          expr: 'Priority Allocation:   proportion by priority (or size + priority)',
          label: t('High-priority processes receive more frames', 'الأعلى priority تاخد frames أكتر'),
          note: t('On a fault, P_i replaces one of its own frames OR steals a frame from a lower-priority process.', 'لو P_i حصلها page fault، تاخد من frames بتاعتها أو من process أقل priority.'),
        },
      ],
    },

    part(
      t('Global vs. Local Page Replacement', 'الـ global والـ local replacement'),
      t('When a process has a page fault and no frame is free, somebody must give one up. May it take a frame from another process (**global**), or only from its own frames (**local**)? It is like sharing one fridge with your roommates or having your own shelf: sharing uses the space better, but your neighbour can affect you.', 'لما process يحصلها page fault ومفيش frame فاضي، لازم حد يسيب واحد. ينفع تاخد frame من process تانية (**global**)، ولا من الـ frames بتاعتها بس (**local**)؟ زي تلاجة مشتركة مع زمايلك في السكن أو رف خاص بيك: المشتركة بتستغل المساحة أحسن، بس جارك ممكن يأثر عليك.'),
    ),
    {
      kind: 'versus',
      left: { title: 'Global Replacement', icon: 'globe', tone: 'cyan', tagline: t('Victim chosen from ALL system frames', 'الـ victim من كل الـ frames') },
      right: { title: 'Local Replacement', icon: 'lock', tone: 'violet', tagline: t('Victim chosen ONLY from own frames', 'الـ victim من frames الـ process بس') },
      rows: [
        {
          aspect: t('Victim pool', 'الـ victim منين'),
          left: t('A faulting process selects a replacement frame from the **set of all frames** — it can **take a frame from another process**.', 'الـ process بتختار من **كل الـ frames**، يعني ممكن **تاخد frame من process تانية**.'),
          right: t('Each process selects **only from its own set of allocated frames** — its frame count never changes due to another process.', 'كل process بتختار **من الـ frames بتاعتها بس**، فعددهم مبيتأثرش بحد.'),
        },
        {
          aspect: t('Performance & predictability', 'الأداء'),
          left: t('Execution time of a process can **vary greatly** depending on external paging behavior, but delivers **greater overall system throughput** (therefore **more common**).', 'وقت تنفيذ الـ process **ممكن يتغير كتير** بسبب غيرها، بس الـ **throughput أعلى** في المجمل، وعشان كده **الأكثر استخدامًا**.'),
          right: t('**More consistent per-process performance** and prevents one thrashing process from stealing frames from healthy ones, though some memory may sit **underutilized**.', '**أداء أثبت لكل process**، ولو واحدة عندها thrashing مش هتاخد من غيرها. بس ممكن يبقى فيه **memory مش مستغلة**.'),
        },
      ],
    },
    {
      kind: 'visual',
      id: 'frame-allocation-lab',
      title: t('Interactive Proportional / Equal Frame Allocator & Global vs. Local Simulator', 'جرّب الـ proportional والـ equal، والـ global والـ local'),
    },
    {
      kind: 'recap',
      items: [
        t('**Frame allocation** decides *how many* frames each process receives (bounded below by **architecture minimum**).', 'الـ **frame allocation** بيحدد *كام* frame لكل process، والحد الأدنى من **الـ architecture**.'),
        t('**Fixed Equal** gives `m / n` frames each; **Fixed Proportional** computes `a_i = (s_i / S) × m` rounded to integers summing to `m`.', 'الـ **equal**: `m / n` لكل process. الـ **proportional**: `a_i = (s_i / S) × m`.'),
        t('**Global replacement** picks from **all frames** (higher throughput, more common); **Local replacement** picks **only from the process’s own allocated frames** (consistent timing).', 'الـ **global** بيختار من **كل الـ frames** (throughput أعلى)، والـ **local** من **frames الـ process بس** (أثبت).'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Frame-allocation algorithm', definition: t('Policy determining how many physical memory frames are allocated to each process.', 'بيحدد كل process تاخد كام frame.') },
    { term: 'Equal allocation', definition: t('Fixed allocation dividing `m` available frames equally among `n` processes (`m / n` each).', 'نقسم `m` frames بالتساوي على `n` processes.') },
    { term: 'Proportional allocation', definition: t('Allocates frames to each process proportionally to its virtual size: `a_i = (s_i / S) × m`.', 'كل process على قد حجمها: `a_i = (s_i / S) × m`.') },
    { term: 'Priority allocation', definition: t('Proportional allocation using process priorities (or size + priority); allows stealing frames from lower-priority processes.', 'على حسب الـ priority، وممكن ناخد frame من process أقل.') },
    { term: 'Global replacement', definition: t('Faulting process selects a victim from the set of ALL frames in memory (greater throughput, more common).', 'الـ victim من كل الـ frames (throughput أعلى والأكثر استخدامًا).') },
    { term: 'Local replacement', definition: t('Faulting process selects a victim ONLY from its own set of allocated frames (consistent per-process execution).', 'الـ victim من frames الـ process نفسها بس (أداء أثبت).') },
  ],
}
