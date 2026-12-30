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
    'Lessons 2–3 decided WHICH page to evict; this lesson decides HOW MANY frames each process gets (minimum, equal, proportional, priority) and WHETHER it can steal frames from other processes (Global vs. Local).',
    'الدرسين اللي فاتوا حدّدوا **أنهي page** تتطرد؛ الدرس ده بيحدّد **كام frame** لكل process (الحد الأدنى، Equal، Proportional، Priority) وهل ينفع تاخد frame من غيرها (**Global** ولا **Local**).',
  ),
  tldr: t(
    '**Frame allocation** decides **how many frames** each process receives (at least the architecture minimum for one instruction to finish, up to total available frames `m`). **Fixed allocation** has TWO forms: **Equal** (`m / n`) and **Proportional** (`a_i = (s_i / S) × m`, rounded so shares **always sum to `m`**!). **Global replacement** picks a victim from **ALL system frames** (higher throughput, more common); **Local replacement** picks **ONLY from the process’s own allocated frames** (consistent timing, isolates thrashing).',
    'الـ **Frame Allocation** بيحدّد **كام frame** لكل process (بحد أدنى من الـ architecture لحد `m`). الـ **Fixed Allocation** نوعين: **Equal** (`m / n`) و **Proportional** (`a_i = (s_i / S) × m` والمجموع لازم يساوي **`m`** بالظبط!). الـ **Global** يختار الـ victim من **كل الـ frames** (throughput أعلى والأكثر استخدامًا)؛ الـ **Local** من **frames الـ process نفسها بس** (أداء أثبت).',
  ),
  blocks: [
    {
      kind: 'lead',
      text: t(
        'With multiple processes sharing RAM, two separate questions arise: **(1) How many frames** does each process get (**Frame Allocation** — bounded below by the architecture minimum needed for one instruction to finish, up to available frames `m`)? **(2) When a process faults**, can it steal a frame from a neighbor or only evict one of its own (**Global vs. Local Replacement**)?',
        'لما كذا process تشارك نفس الـ RAM بنسأل سؤالين منفصلين تمامًا: **(1) كل process تاخد كام frame؟** (**Frame Allocation** — بحد أدنى بيحدده الـ architecture عشان الـ instruction الواحدة تخلص، ولحد `m` المتاحة) و **(2) لما يحصل لها page fault**، ينفع تاخد frame من جارتها ولا من بتوعها بس؟ (**Global vs. Local Replacement**).',
      ),
    },

    part(
      t('1 · Fixed (Equal & Proportional) vs. Priority Allocation', '1 · حساب الـ Equal والـ Proportional بالأرقام خطوة بخطوة'),
      t(
        'Equal allocation is simple (`m / n`), but gives a tiny 10 KB process the same frames as a huge 200 KB process. **Proportional allocation** sizes each share to the process’s virtual size `s_i` — just remember to round so **all shares add up to `m` exactly!**',
        'الـ **Equal** سهل (`m / n`)، بس مش عادل لما process صغيرة تاخد قد process ضخمة! الـ **Proportional** بيدّي كل واحدة على قد حجمها `s_i` — وأهم حاجة بعد التقريب تتأكد إن **مجموع الحصص يساوي `m` بالظبط!**',
      ),
    ),
    {
      kind: 'formula',
      title: t('Fixed Allocation Formulas (Both Equal & Proportional Are Fixed!)', 'معادلات الـ Fixed Allocation (الاتنين Equal و Proportional نوعين من الـ Fixed!)'),
      formulas: [
        {
          expr: 'Equal:  a_i = m / n      |      Proportional:  S = Σ s_i ,   a_i = (s_i / S) × m',
          label: t('Always verify sum check: a_1 + a_2 + … = m (give leftover frames to largest fractions!)', 'دايمًا اعمل فحص المجموع: a_1 + a_2 + … = m (وفرق التقريب يروح لأكبر كسر عشري!)'),
          note: t(
            'Priority allocation works the same way using priorities (or size + priority); on a fault, a high-priority process can replace its own frame or steal from a lower-priority process.',
            'الـ Priority Allocation بنفس الفكرة حسب الأولوية، وعند الـ fault ينفع الـ process الأعلى أولوية تاخد frame من process أقل أولوية.',
          ),
        },
      ],
    },
    {
      kind: 'trace',
      title: t('Worked Allocation Problems — Always Check the Total Equals m!', 'مسائل محلولة خطوة بخطوة — وتأكيد إن المجموع يساوي m'),
      headers: [
        t('Problem', 'المسألة'),
        t('Calculation', 'الحساب خطوة بخطوة'),
        t('Final Shares (Sum Check)', 'الحصص النهائية (فحص المجموع)'),
      ],
      rows: [
        {
          cells: [
            t('**Equal:** `m = 100`, `n = 5` processes', '**Equal:** `m = 100` و `n = 5` عمليات'),
            t('`100 ÷ 5 = 20`', '`100 ÷ 5 = 20`'),
            t('**`20` frames each** (`20 × 5 = 100 ✓`)', '**`20` لكل عملية** (`20 × 5 = 100 ✓`)'),
          ],
        },
        {
          cells: [
            t('**Proportional A:** `m = 64`, `s1 = 10`, `s2 = 127`', '**Proportional أ:** `m = 64` و `s1 = 10, s2 = 127`'),
            t('`S = 137` ⇒ `a1 = (10/137)×64 = 4.67`, `a2 = 59.33`', '`S = 137` ← `a1 = 4.67` و `a2 = 59.33`'),
            t('**`5` and `59`** (`5 + 59 = 64 ✓`)', '**`5` و `59`** (`5 + 59 = 64 ✓`)'),
          ],
        },
        {
          cells: [
            t('**Proportional B:** `m = 128`, `s1 = 30`, `s2 = 215`', '**Proportional ب:** `m = 128` و `s1 = 30, s2 = 215`'),
            t('`S = 245` ⇒ `a1 = (30/245)×128 = 15.67`, `a2 = 112.33`', '`S = 245` ← `a1 = 15.67` و `a2 = 112.33`'),
            t('**`16` and `112`** (`16 + 112 = 128 ✓`)', '**`16` و `112`** (`16 + 112 = 128 ✓`)'),
          ],
          highlight: true,
        },
      ],
    },

    part(
      t('2 · Global vs. Local Page Replacement', '2 · الفرق بين Global و Local Replacement'),
      t(
        'Picture **Process P1** holding frames `F1–F3` and **Process P2** holding `F4–F6`. Now **P1** has a page fault! Think of sharing one fridge with roommates (**Global**) vs. having your own locked shelf (**Local**):',
        'تخيّل **P1** معاها الـ frames `F1–F3` و **P2** معاها `F4–F6`، وحصل لـ **P1** page fault! فكّر فيها زي تلاجة مشتركة مع زمايلك (**Global**) ولا رف مقفول خاص بيك (**Local**):',
      ),
    ),
    {
      kind: 'versus',
      left: { title: 'Global Replacement', icon: 'globe', tone: 'cyan', tagline: t('Victim from ALL system frames', 'الـ victim من كل الـ frames في النظام') },
      right: { title: 'Local Replacement', icon: 'lock', tone: 'violet', tagline: t('Victim ONLY from own frames', 'الـ victim من frames الـ process بس') },
      rows: [
        {
          aspect: t('Who loses a frame when P1 faults?', 'مين يخسر frame لما P1 تعمل fault؟'),
          left: t('Any frame in RAM — **P1 can steal `F4` from P2!** (P1’s frame count grows, P2’s shrinks.)', 'أي frame في الـ RAM — **P1 ممكن تاخد `F4` من P2!** (حصة P1 تكبر وحصة P2 تقل.)'),
          right: t('**ONLY `F1`, `F2`, or `F3`** — P1 can never touch P2’s frames.', '**`F1` أو `F2` أو `F3` بس** — مستحيل تقرب من frames بتاعة P2.'),
        },
        {
          aspect: t('Pros & Trade-offs', 'المميزات والعيوب'),
          left: t('**Greater overall system throughput** (**more common** in real OSs), but a process’s speed varies unpredictably because neighbors can steal its frames.', '**Throughput أعلى للنظام كله** (**الأكثر استخدامًا**)، لكن سرعة الـ process ممكن تتغير فجأة بسبب غيرها.'),
          right: t('**Consistent, predictable per-process timing** and stops a thrashing process from hurting others — but idle frames may sit **underutilized**.', '**أداء ثابت ومتوقع لكل process** وبتعزل الـ thrashing — لكن ممكن frames فاضية تفضل **غير مستغلة**.'),
        },
      ],
    },
    {
      kind: 'visual',
      id: 'frame-allocation-lab',
      title: t('Interactive Proportional / Equal Frame Allocator & Global vs. Local Simulator', 'جرّب حاسبة الـ Proportional والـ Global/Local بالرسم'),
    },
    {
      kind: 'recap',
      items: [
        t('**Frame allocation** sets *how many* frames each process gets (minimum defined by **architecture**, up to `m`).', 'الـ **Frame Allocation** يحدّد *كام* frame لكل process (بحد أدنى من الـ **architecture** وحتى `m`).'),
        t('**Equal** (`m / n`) and **Proportional** (`(s_i / S) × m`) are both **Fixed Allocation** — always verify shares sum to `m`!', '**Equal** (`m / n`) و **Proportional** (`(s_i / S) × m`) الاتنين **Fixed Allocation** — واتأكد دايمًا إن المجموع = `m`!'),
        t('**Global replacement** picks from **all frames** (higher throughput, more common); **Local** picks **only from own frames** (consistent timing).', '**Global** يختار من **كل الـ frames** (throughput أعلى والأشهر)؛ **Local** من **frames الـ process بس** (أداء أثبت).'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Frame-allocation algorithm', definition: t('Policy determining how many physical memory frames are allocated to each process.', 'السياسة اللي بتحدّد كل process تاخد كام frame.') },
    { term: 'Equal allocation', definition: t('Fixed allocation dividing `m` available frames equally among `n` processes (`m / n` each).', 'توزيع `m` frames بالتساوي على `n` processes (`m / n`).') },
    { term: 'Proportional allocation', definition: t('Allocates frames to each process proportionally to its virtual size: `a_i = (s_i / S) × m`.', 'كل process تاخد على قد حجمها: `a_i = (s_i / S) × m`.') },
    { term: 'Priority allocation', definition: t('Proportional allocation using process priorities (or size + priority); allows stealing frames from lower-priority processes.', 'التوزيع حسب الـ priority، وممكن ناخد frame من process أقل أولوية.') },
    { term: 'Global replacement', definition: t('Faulting process selects a victim from the set of ALL frames in memory (greater throughput, more common).', 'الـ victim من كل الـ frames (throughput أعلى والأكثر استخدامًا).') },
    { term: 'Local replacement', definition: t('Faulting process selects a victim ONLY from its own set of allocated frames (consistent per-process execution).', 'الـ victim من frames الـ process نفسها بس (أداء أثبت).') },
  ],
}
