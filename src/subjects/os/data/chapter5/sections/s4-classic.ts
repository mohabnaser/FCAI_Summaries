import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

/** Chapter 5, Lesson 4: Classic synchronization problems — Bounded-Buffer, Readers–Writers, and Dining-Philosophers. */
export const classic: Section = {
  id: 'c5-classic',
  chapterId: 'chapter-5',
  order: 4,
  kicker: 'Lesson 04',
  title: 'Classic Problems of Synchronization',
  shortTitle: 'Classic Problems',
  tldr: t('Three classical problems test synchronization schemes with semaphores: **Bounded Buffer** (`mutex = 1`, `empty = n`, `full = 0` — always wait on `empty`/`full` BEFORE `mutex`), **Readers–Writers** (`rw_mutex = 1`, `mutex = 1`, `read_count = 0`; 1st variation prioritizes readers, 2nd prioritizes writers), and **Dining Philosophers** (`chopstick[5] = 1`, deadlock risk & 3 remedies).', '3 مسائل مشهورة بنجرّب بيها حلول الـ semaphores: **Bounded Buffer** (`mutex = 1` و `empty = n` و `full = 0`، والـ `wait` على `empty`/`full` قبل `mutex`)، و **Readers–Writers** (`rw_mutex = 1` و `mutex = 1` و `read_count = 0`)، و **Dining Philosophers** (`chopstick[5] = 1` والـ deadlock و3 حلول ليه).'),
  summary: t('The three classical synchronization problems solved with semaphores: Bounded-Buffer (three semaphores & wait-order deadlock trap), Readers–Writers (code, blocking queues, 1st vs 2nd priority variations), and Dining-Philosophers (chopstick[5] code, deadlock, and deadlock-breaking remedies).', 'الـ 3 مسائل بالـ semaphores: الـ bounded buffer وترتيب الـ wait، والـ readers–writers بالـ code والنسختين، والـ dining philosophers بـ `chopstick[5]` والـ deadlock وحلوله.'),
  estimatedMinutes: 17,
  quizId: 'quiz-c5-classic',
  blocks: [
    {
      kind: 'lead',
      text: t('Classical problems of synchronization are used to test newly proposed synchronization schemes: the **Bounded-Buffer Problem**, the **Readers and Writers Problem**, and the **Dining-Philosophers Problem**.', 'المسائل دي بنجرّب بيها أي طريقة synchronization جديدة: الـ **Bounded-Buffer** والـ **Readers–Writers** والـ **Dining-Philosophers**.'),
    },

    part(t('Bounded-buffer (producer–consumer) problem', 'الـ bounded buffer (producer–consumer)'), t('This is the shelf between the cook and the waiter from Chapter 3, now with semaphores. There are `n` buffers and each holds one item. Ask what each side must wait for: the producer needs an **empty** place, the consumer needs a **full** one, and only one of them may touch the shelf at a time. That gives three semaphores: `empty`, `full` and `mutex`.', 'ده الرف اللي بين الطباخ والويتر في Chapter 3، بس المرة دي بالـ semaphores. عندنا `n` buffers وكل واحد بيشيل item واحد. اسأل كل طرف مستني إيه: الـ producer محتاج مكان **فاضي**، والـ consumer محتاج مكان **مليان**، ومينفعش غير واحد يلمس الرف في المرة. يبقى 3 semaphores: `empty` و `full` و `mutex`.')),
    {
      kind: 'stats',
      items: [
        { value: 'mutex = 1', label: t('Binary semaphore protecting exclusive access to the buffer', 'binary semaphore بيحمي الوصول للـ buffer'), tone: 'violet', icon: 'lock' },
        { value: 'empty = n', label: t('Counting semaphore tracking empty slots (initialized to `n`)', 'counting semaphore بيعدّ الخانات الفاضية (بيبدأ بـ `n`)'), tone: 'amber', icon: 'inbox' },
        { value: 'full = 0', label: t('Counting semaphore tracking full slots (initialized to `0`)', 'counting semaphore بيعدّ الخانات المليانة (بيبدأ بـ `0`)'), tone: 'teal', icon: 'archive' },
      ],
      trap: t('Why **two** counting semaphores (`empty` AND `full`)? A single counter cannot simultaneously block producers when full and consumers when empty — ==`empty` counts empty slots and `full` counts full slots== (alongside binary `mutex = 1` for mutual exclusion).', 'ليه محتاجين ==2 counting semaphores (`empty` و `full`)==؟ لأن واحد بس مش هيقدر يوقف الـ producer لما الـ buffer يتملى ويوقف الـ consumer لما يفضى. فـ `empty` بيعدّ الفاضي و `full` بيعدّ المليان (و `mutex = 1` للحماية).'),
    },
    {
      kind: 'code',
      title: 'Bounded-Buffer Producer & Consumer with semaphores',
      language: 'c',
      code: `/* Shared: semaphore mutex = 1, full = 0, empty = n; */

/* Producer */
do {
    /* produce an item in next_produced */
    wait(empty);       /* 1. wait for an empty slot FIRST */
    wait(mutex);       /* 2. lock buffer access           */
    /* add next_produced to the buffer */
    signal(mutex);     /* 3. unlock buffer access         */
    signal(full);      /* 4. increment full-slot count    */
} while (true);

/* Consumer */
do {
    wait(full);        /* 1. wait for a full slot FIRST   */
    wait(mutex);       /* 2. lock buffer access           */
    /* remove an item from buffer to next_consumed */
    signal(mutex);     /* 3. unlock buffer access         */
    signal(empty);     /* 4. increment empty-slot count   */
    /* consume the item in next consumed */
} while (true);`,
      caption: t('Always wait on the counting semaphore (`empty` or `full`) **before** `wait(mutex)`. Swapping `wait(mutex)` first causes **deadlock** when the buffer is full (or empty), because the blocked process holds `mutex` and prevents the partner from entering to free/fill a slot.', 'دايمًا اعمل `wait` على العدّاد (`empty` أو `full`) **قبل** `wait(mutex)`. لو عكستهم والـ buffer مليان (أو فاضي) هيحصل **deadlock**: الـ process واقفة وهي ماسكة الـ `mutex`، فالطرف التاني مش عارف يدخل.'),
    },
    {
      kind: 'visual',
      id: 'bounded-buffer-sync',
      title: t('Interactive Bounded-Buffer semaphore workbench', 'جرّب الـ bounded buffer بالـ semaphores'),
      caption: t('Step Producer and Consumer across `mutex`, `empty`, and `full` — then switch to Swapped Order to observe the full-buffer deadlock live.', 'امشي مع الـ producer والـ consumer و `mutex` و `empty` و `full`، وبعدين اعكس الترتيب وشوف الـ deadlock.'),
    },

    part(t('Readers–writers problem', 'الـ readers–writers'), t('Think of a notice board. Many people can read it together because reading changes nothing. But while someone is writing on it, nobody else should read or write. So the rule is: **many readers together, or one writer alone**. The trick is to treat all readers as one group: the first to arrive locks the board for the group, and the last to leave opens it.', 'تخيل لوحة إعلانات. ناس كتير تقدر تقرا مع بعض لأن القراءة مبتغيّرش حاجة. بس لو حد بيكتب عليها، محدش يقرا ولا يكتب. يبقى القاعدة: **readers كتير مع بعض، أو writer واحد لوحده**. والفكرة إننا نعتبر الـ readers مجموعة واحدة: أول واحد يوصل يقفل للمجموعة كلها، وآخر واحد يخرج هو اللي يفتح.')),
    {
      kind: 'versus',
      left: { title: 'Readers', icon: 'book', tone: 'teal', tagline: t('Only read; perform no updates', 'بيقروا بس ومبيغيّروش حاجة') },
      right: { title: 'Writers', icon: 'file', tone: 'rose', tagline: t('Can both read and write', 'بيقروا ويكتبوا') },
      rows: [
        {
          aspect: t('Concurrency rule', 'القاعدة'),
          left: t('Allow **multiple readers** to read at the same time.', '**كذا reader** ينفع يقروا مع بعض.'),
          right: t('Only **one single writer** can access the shared data at the same time (zero readers).', '**writer واحد بس** في المرة (ومن غير أي readers).'),
        },
        {
          aspect: t('Shared data', 'الـ shared data'),
          left: t('Semaphore **`mutex = 1`** (protects `read_count`), integer **`read_count = 0`**, plus **`rw_mutex = 1`** (acquired by **first** reader, released by **last** reader).', 'الـ **`mutex = 1`** بيحمي **`read_count = 0`**، ومعاه **`rw_mutex = 1`** (**أول** reader بيقفله و**آخر** reader بيفتحه).'),
          right: t('Semaphore **`rw_mutex = 1`** only.', 'الـ **`rw_mutex = 1`** بس.'),
        },
      ],
    },
    {
      kind: 'code',
      title: 'Readers–Writers semaphore solution',
      language: 'c',
      code: `/* Shared data: Data set; semaphore rw_mutex = 1, mutex = 1; int read_count = 0; */

/* Writer */
do {
    wait(rw_mutex);         /* exclusive access for writing */
    /* writing is performed */
    signal(rw_mutex);
} while (true);

/* Reader */
do {
    wait(mutex);
    read_count++;
    if (read_count == 1)
        wait(rw_mutex);     /* FIRST reader locks writers out */
    signal(mutex);

    /* reading is performed */

    wait(mutex);
    read_count--;
    if (read_count == 0)
        signal(rw_mutex);   /* LAST reader unlocks writers */
    signal(mutex);
} while (true);`,
      caption: t('Only the **first** reader (`read_count == 1`) calls `wait(rw_mutex)` (while holding `mutex`), and only the **last** reader (`read_count == 0`) calls `signal(rw_mutex)`. Additional readers enter concurrently without blocking on `rw_mutex`.', '**أول** reader بس (`read_count == 1`) بينادي `wait(rw_mutex)` (وهو ماسك `mutex`)، و**آخر** reader بس (`read_count == 0`) بينادي `signal(rw_mutex)`. واللي في النص بيدخلوا على طول.'),
    },
    {
      kind: 'visual',
      id: 'readers-writers',
      title: t('Readers–writers interactive simulator', 'جرّب الـ readers–writers'),
      caption: t('Dispatch readers and writers in any order and observe live waiting queues on `rw_mutex` and `mutex`.', 'دخّل readers و writers بأي ترتيب، وشوف مين مستني على `rw_mutex` ومين على `mutex`.'),
    },
    {
      kind: 'cards',
      columns: 2,
      intro: t('Priority variations of Readers–Writers (**both may experience starvation**, leading to further variations; some systems solve this directly in the kernel with **reader–writer locks**):', 'فيه نسختين حسب الأولوية (**والاتنين ممكن يعملوا starvation**، وفيه kernels بتقدّم **reader–writer locks** جاهزة):'),
      items: [
        {
          icon: 'book',
          tag: 'First variation',
          title: 'Readers priority',
          body: t('==No reader is kept waiting unless a writer has permission to use the shared object== (no writer can write while a reader is reading). **Writers may starve.**', '==مفيش reader بيستنى إلا لو writer خد الإذن فعلًا== (ومفيش writer يكتب طول ما فيه reader). **ممكن الـ writers يحصلهم starvation.**'),
          tone: 'teal',
        },
        {
          icon: 'file',
          tag: 'Second variation',
          title: 'Writers priority',
          body: t('==Once a writer is ready, it performs its write as soon as possible==. **Readers may starve.**', '==أول ما writer يبقى جاهز يكتب بأسرع ما يمكن==. **ممكن الـ readers يحصلهم starvation.**'),
          tone: 'rose',
        },
      ],
    },

    part(t('Dining-philosophers problem', 'الـ dining philosophers'), t('This story shows what happens when each process needs **two** resources at the same time. Five philosophers sit around a table with one chopstick between each two neighbours, so there are only five, and each needs two to eat. If everyone takes one and waits for the second, nobody can continue. That is a **deadlock**: a circle in which each one waits for the next.', 'القصة دي بتوضّح إيه اللي بيحصل لما كل process محتاجة **2 resources** في نفس الوقت. 5 philosophers حوالين ترابيزة، وبين كل اتنين chopstick واحدة، يعني فيه 5 بس، وكل واحد محتاج 2 عشان ياكل. لو كل واحد خد واحدة ومستني التانية، محدش هيكمّل. ده الـ **deadlock**: دايرة كل واحد فيها مستني اللي جنبه.')),
    {
      kind: 'lead',
      text: t('Five philosophers spend their lives alternating between **thinking and eating** around a circular table with five chairs, a bowl of rice in the center, and **five single chopsticks**. A philosopher does not interact with neighbors, picks up **two chopsticks (one at a time)** to eat, and releases both when finished. Representing each chopstick as a semaphore gives `semaphore chopstick[5]`, all initialized to `1`.', '5 philosophers بين **التفكير والأكل** حوالين ترابيزة فيها 5 كراسي وطبق رز و**5 chopsticks**. كل واحد بياخد **2 chopsticks واحدة ورا التانية**، ياكل، ويرجّعهم. كل chopstick هي semaphore، يعني `semaphore chopstick[5]` وكله بيبدأ بـ `1`.'),
    },
    {
      kind: 'code',
      title: 'Structure of Philosopher i using semaphores',
      language: 'c',
      code: `/* Shared data: Bowl of rice (data set); semaphore chopstick[5] = {1, 1, 1, 1, 1}; */

do {
    wait(chopstick[i]);               /* pick up left chopstick  */
    wait(chopstick[(i + 1) % 5]);     /* pick up right chopstick */

    // eat

    signal(chopstick[i]);             /* release left chopstick  */
    signal(chopstick[(i + 1) % 5]);   /* release right chopstick */

    // think
} while (TRUE);`,
      caption: t('**What is the problem with this algorithm?** Although no two neighbors can eat simultaneously, it can **deadlock**: if all five philosophers become hungry at once and each grabs `chopstick[i]` (left), all elements of `chopstick` become `0`, and every philosopher blocks forever on `wait(chopstick[(i + 1) % 5])`.', '**إيه المشكلة في الـ algorithm ده؟** بيمنع اتنين جيران ياكلوا مع بعض، بس ممكن يعمل **deadlock**: لو الخمسة جاعوا مع بعض وكل واحد خد `chopstick[i]` اللي على شماله، كله بقى `0` والكل واقف للأبد عند `wait(chopstick[(i + 1) % 5])`.'),
    },
    {
      kind: 'visual',
      id: 'dining-philosophers',
      title: t('Simulate the deadlock — and deadlock-free remedies', 'شوف الـ deadlock وجرّب الحلول'),
      caption: t('Trigger all five philosophers grabbing their left chopstick to observe deadlock, then switch to Asymmetric (odd L→R, even R→L) or Max 4 Seated.', 'خلّي الخمسة ياخدوا اللي على الشمال وشوف الـ deadlock، وبعدين جرّب الـ asymmetric أو 4 philosophers بالكتير.'),
    },
    {
      kind: 'cards',
      columns: 3,
      intro: t('Three classic **deadlock-breaking remedies** for Dining Philosophers (note: deadlock-free does not automatically guarantee starvation-free):', '3 حلول مشهورة للـ **deadlock** في الـ dining philosophers:'),
      items: [
        {
          icon: 'users',
          tag: 'Remedy 1',
          title: 'At most 4 philosophers',
          body: t('Allow **at most 4 philosophers** to sit simultaneously at the 5-chopstick table so at least one can always acquire both.', '**4 philosophers بالكتير** يقعدوا على 5 chopsticks، فأكيد واحد هيلاقي 2.'),
          tone: 'cyan',
        },
        {
          icon: 'lock',
          tag: 'Remedy 2',
          title: 'Pick both inside a critical section',
          body: t('Allow a philosopher to pick up chopsticks **only if both are available** (checking and acquiring both inside a critical section).', 'ياخد الـ chopsticks **بس لو الاتنين فاضيين**، وياخدهم في critical section.'),
          tone: 'amber',
        },
        {
          icon: 'split',
          tag: 'Remedy 3',
          title: 'Asymmetric solution (odd / even)',
          body: t('**Odd** philosophers pick **left then right**; **even** philosophers pick **right then left** — breaking the circular wait.', 'الـ philosophers **الفردي** ياخدوا **شمال وبعدين يمين**، والـ **زوجي** **يمين وبعدين شمال**، فالدايرة تتكسر.'),
          tone: 'teal',
        },
      ],
    },

    {
      kind: 'recap',
      items: [
        t('**Bounded Buffer:** `mutex = 1`, `empty = n`, `full = 0`. Wait on `empty`/`full` BEFORE `mutex` (swapping causes deadlock).', '**Bounded Buffer:** `mutex = 1` و `empty = n` و `full = 0`، والـ `wait` على `empty`/`full` قبل `mutex` عشان الـ deadlock (اللي بيحصل لو الـ buffer مليان أو فاضي).'),
        t('**Readers–Writers:** `rw_mutex = 1`, `mutex = 1`, `read_count = 0`. First reader locks `rw_mutex`; last reader unlocks it. 1st variation = readers priority; 2nd = writers ASAP (both may starve).', '**Readers–Writers:** `rw_mutex = 1` و `mutex = 1` و `read_count = 0`. أول reader بيقفل `rw_mutex` وآخر واحد بيفتحه. النسخة الأولى للـ readers والتانية للـ writers، والاتنين ممكن فيهم starvation.'),
        t('**Dining Philosophers:** `semaphore chopstick[5] = 1`; naive `wait(chopstick[i])` then `wait(chopstick[(i+1)%5])` can **deadlock**; cured by ≤4 seated, atomic pickup in CS, or asymmetric odd (L→R) / even (R→L).', '**Dining Philosophers:** `chopstick[5] = 1`. الحل العادي ممكن يعمل **deadlock**، وبيتحل بـ ≤4 philosophers، أو ياخد الاتنين مع بعض في CS، أو asymmetric (الفردي L→R والزوجي R→L).'),
      ],
    },
  ],
  keyTerms: [
    { term: 'empty / full', definition: t('Counting semaphores initialized to `n` and `0` tracking empty and full slots in the bounded buffer.', '2 counting semaphores بيبدأوا بـ `n` و `0`، وبيعدّوا الخانات الفاضية والمليانة.') },
    { term: 'rw_mutex', definition: t('Binary semaphore (initialized to `1`) shared by writers and collectively by active readers.', 'binary semaphore (بيبدأ بـ `1`): writer واحد لوحده، أو مجموعة readers.') },
    { term: 'read_count', definition: t('Shared integer (initialized to `0`) counting active readers, protected by `mutex`.', 'counter مشترك (بيبدأ بـ `0`) لعدد الـ readers، وبيحميه `mutex`.') },
    { term: 'Reader–writer lock', definition: t('Kernel-provided synchronization primitive handling concurrent readers and exclusive writers.', 'lock جاهز من الـ kernel: كذا reader مع بعض، أو writer لوحده.') },
    { term: 'chopstick[5]', definition: t('Array of five semaphores initialized to `1` representing the five shared chopsticks.', 'array فيها 5 semaphores بيبدأوا بـ `1`، واحد لكل chopstick.') },
  ],
}
