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
  tldr: t(
    'Three classical problems test synchronization schemes with semaphores: **Bounded Buffer** (`mutex = 1`, `empty = n`, `full = 0` — always wait on `empty`/`full` BEFORE `mutex`), **Readers–Writers** (`rw_mutex = 1`, `mutex = 1`, `read_count = 0`; 1st variation prioritizes readers, 2nd prioritizes writers), and **Dining Philosophers** (`chopstick[5] = 1`, deadlock risk & 3 remedies).',
    'تختبر ثلاث مسائل كلاسيكية حلول التزامن بالـ semaphores: **Bounded Buffer** (`mutex = 1` و `empty = n` و `full = 0` مع `wait` على `empty`/`full` قبل `mutex`)، و**Readers–Writers** (`rw_mutex = 1` و `mutex = 1` و `read_count = 0`)، و**Dining Philosophers** (`chopstick[5] = 1` وسبب الـ deadlock والحلول الـ 3 لكسره).',
  ),
  summary: t(
    'The three classical synchronization problems solved with semaphores: Bounded-Buffer (three semaphores & wait-order deadlock trap), Readers–Writers (code, blocking queues, 1st vs 2nd priority variations), and Dining-Philosophers (chopstick[5] code, deadlock, and deadlock-breaking remedies).',
    'المسائل الكلاسيكية الثلاث للتزامن باستخدام الـ semaphores: مسألة Bounded-Buffer وفخ ترتيب الـ wait، ومسألة Readers–Writers وكودها ونسختا الأولوية، ومسألة Dining-Philosophers وكود `chopstick[5]` وسبب الـ deadlock وحلوله.',
  ),
  estimatedMinutes: 17,
  quizId: 'quiz-c5-classic',
  blocks: [
    {
      kind: 'lead',
      text: t(
        'Classical problems of synchronization are used to test newly proposed synchronization schemes: the **Bounded-Buffer Problem**, the **Readers and Writers Problem**, and the **Dining-Philosophers Problem**.',
        'تُستخدم المسائل الكلاسيكية للتزامن لاختبار أي أسلوب تزامن جديد: **مسألة Bounded-Buffer**، و**مسألة Readers–Writers**، و**مسألة Dining-Philosophers**.',
      ),
    },

    part(t('Bounded-buffer (producer–consumer) problem', 'مسألة الـ Bounded Buffer (الـ Producer–Consumer)'), t('n buffers, each capable of holding one item.', 'عدد `n` خانات، تتسع كل خانة لعنصر واحد.')),
    {
      kind: 'stats',
      items: [
        { value: 'mutex = 1', label: t('Binary semaphore protecting exclusive access to the buffer', 'Binary semaphore يحمي الوصول الحصري إلى الـ buffer'), tone: 'violet', icon: 'lock' },
        { value: 'empty = n', label: t('Counting semaphore tracking empty slots (initialized to `n`)', 'Counting semaphore يعدّ الخانات الفارغة (ابتدائياً `n`)'), tone: 'amber', icon: 'inbox' },
        { value: 'full = 0', label: t('Counting semaphore tracking full slots (initialized to `0`)', 'Counting semaphore يعدّ الخانات الممتلئة (ابتدائياً `0`)'), tone: 'teal', icon: 'archive' },
      ],
      trap: t(
        'Why **two** counting semaphores (`empty` AND `full`)? A single counter cannot simultaneously block producers when full and consumers when empty — ==`empty` counts empty slots and `full` counts full slots== (alongside binary `mutex = 1` for mutual exclusion).',
        'لماذا نحتاج ==اثنين من الـ counting semaphores (`empty` و `full`)==؟ لأن عدّادًا واحدًا لا يستطيع إيقاف الـ producer عند الامتلاء وإيقاف الـ consumer عند الفراغ في آن واحد — لذلك يتولى `empty` عدّ الفارغ ويتولى `full` عدّ الممتلئ (مع `mutex = 1` للحماية).',
      ),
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
      caption: t(
        'Always wait on the counting semaphore (`empty` or `full`) **before** `wait(mutex)`. Swapping `wait(mutex)` first causes **deadlock** when the buffer is full (or empty), because the blocked process holds `mutex` and prevents the partner from entering to free/fill a slot.',
        'نفّذ `wait` على العدّاد (`empty` أو `full`) **قبل** `wait(mutex)` دائمًا. تقديم `wait(mutex)` يسبّب **deadlock** فوريًا عند امتلاء الـ buffer (أو فراغه) لأن العملية المتوقفة تظل ممسكةً بـ `mutex` فتمنع الطرف الآخر من الدخول.',
      ),
    },
    {
      kind: 'visual',
      id: 'bounded-buffer-sync',
      title: t('Interactive Bounded-Buffer semaphore workbench', 'معمل الـ Bounded-Buffer بالـ Semaphores التفاعلي'),
      caption: t(
        'Step Producer and Consumer across `mutex`, `empty`, and `full` — then switch to Swapped Order to observe the full-buffer deadlock live.',
        'تتبّع خطوات الـ Producer والـ Consumer مع `mutex` و `empty` و `full`، ثم جرّب الترتيب المعكوس لمشاهدة الـ Deadlock عمليًا.',
      ),
    },

    part(t('Readers–writers problem', 'مسألة الـ Readers–Writers'), t('Shared data set: multiple concurrent readers OR one exclusive writer at a time.', 'مجموعة بيانات مشتركة: قراء متعددون معًا، أو كاتب واحد حصريًا في المرة.')),
    {
      kind: 'versus',
      left: { title: 'Readers', icon: 'book', tone: 'teal', tagline: t('Only read; perform no updates', 'قراءة فقط دون تعديل') },
      right: { title: 'Writers', icon: 'file', tone: 'rose', tagline: t('Can both read and write', 'قراءة وكتابة معًا') },
      rows: [
        {
          aspect: t('Concurrency rule', 'قاعدة التزامن'),
          left: t('Allow **multiple readers** to read at the same time.', 'السماح لـ **عدة قراء** بالقراءة في الوقت نفسه.'),
          right: t('Only **one single writer** can access the shared data at the same time (zero readers).', 'السماح لـ **كاتب واحد فقط** بالوصول للبيانات المشتركة في المرة (دون أي قراء).'),
        },
        {
          aspect: t('Shared data', 'البيانات المشتركة'),
          left: t('Semaphore **`mutex = 1`** (protects `read_count`), integer **`read_count = 0`**, plus **`rw_mutex = 1`** (acquired by **first** reader, released by **last** reader).', 'الـ semaphore **`mutex = 1`** لحماية **`read_count = 0`**، ومعهما **`rw_mutex = 1`** (يغلقه **أول** قارئ ويفتحه **آخر** قارئ).'),
          right: t('Semaphore **`rw_mutex = 1`** only.', 'الـ semaphore **`rw_mutex = 1`** فقط.'),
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
      caption: t(
        'Only the **first** reader (`read_count == 1`) calls `wait(rw_mutex)` (while holding `mutex`), and only the **last** reader (`read_count == 0`) calls `signal(rw_mutex)`. Additional readers enter concurrently without blocking on `rw_mutex`.',
        'فقط **أول** قارئ (`read_count == 1`) يستدعي `wait(rw_mutex)` (أثناء إمساكه بـ `mutex`)، وفقط **آخر** قارئ (`read_count == 0`) يستدعي `signal(rw_mutex)`. أما القراء الإضافيون فيدخلون بالتوازي دون انتظار.',
      ),
    },
    {
      kind: 'visual',
      id: 'readers-writers',
      title: t('Readers–writers interactive simulator', 'محاكي الـ Readers–Writers التفاعلي'),
      caption: t(
        'Dispatch readers and writers in any order and observe live waiting queues on `rw_mutex` and `mutex`.',
        'أرسل قراءً وكتّابًا بأي ترتيب وراقب طوابير الانتظار على `rw_mutex` و `mutex` لحظيًا.',
      ),
    },
    {
      kind: 'cards',
      columns: 2,
      intro: t(
        'Priority variations of Readers–Writers (**both may experience starvation**, leading to further variations; some systems solve this directly in the kernel with **reader–writer locks**):',
        'توجد نسختان للأولوية في مسألة Readers–Writers (**كلتاهما قد تسبّب starvation**؛ وبعض الأنظمة توفّر **reader–writer locks** مباشرةً داخل الـ kernel):',
      ),
      items: [
        {
          icon: 'book',
          tag: 'First variation',
          title: 'Readers priority',
          body: t(
            '==No reader is kept waiting unless a writer has permission to use the shared object== (no writer can write while a reader is reading). **Writers may starve.**',
            '==لا يُنتظَر أي قارئ إلا إذا كان لدى كاتب إذن فعلي لاستخدام البيانات== (لا يكتب كاتب أثناء وجود قارئ). **قد يحدث starvation للكتّاب.**',
          ),
          tone: 'teal',
        },
        {
          icon: 'file',
          tag: 'Second variation',
          title: 'Writers priority',
          body: t(
            '==Once a writer is ready, it performs its write as soon as possible==. **Readers may starve.**',
            '==بمجرد جاهزية الكاتب، ينفّذ الكتابة في أسرع وقت ممكن==. **قد يحدث starvation للقراء.**',
          ),
          tone: 'rose',
        },
      ],
    },

    part(t('Dining-philosophers problem', 'مسألة الـ Dining Philosophers'), t('Five philosophers, a bowl of rice, five single chopsticks, and the deadlock trap.', 'خمسة فلاسفة، وطبق أرز، وخمسة عيدان طعام، وفخ الـ Deadlock.')),
    {
      kind: 'lead',
      text: t(
        'Five philosophers spend their lives alternating between **thinking and eating** around a circular table with five chairs, a bowl of rice in the center, and **five single chopsticks**. A philosopher does not interact with neighbors, picks up **two chopsticks (one at a time)** to eat, and releases both when finished. Representing each chopstick as a semaphore gives `semaphore chopstick[5]`, all initialized to `1`.',
        'خمسة فلاسفة يتناوبون بين **التفكير والأكل** حول طاولة دائرية عليها خمسة كراسي وطبق أرز و**خمسة عيدان طعام (chopsticks)**. يلتقط الفيلسوف **عودين واحدًا تلو الآخر** ليأكل ثم يعيدهما. وبتمثيل كل عود بـ semaphore نحصل على `semaphore chopstick[5]` بقيمة ابتدائية `1` لكل عنصر.',
      ),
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
      caption: t(
        '**What is the problem with this algorithm?** Although no two neighbors can eat simultaneously, it can **deadlock**: if all five philosophers become hungry at once and each grabs `chopstick[i]` (left), all elements of `chopstick` become `0`, and every philosopher blocks forever on `wait(chopstick[(i + 1) % 5])`.',
        '**ما مشكلة هذه الخوارزمية؟** رغم أنها تمنع جارين من الأكل معًا، فإنها قد تقع في **deadlock**: لو جاع الخمسة معًا والتقط كل منهم `chopstick[i]` الأيسر، أصبحت كل القيم `0` وتوقف الجميع إلى الأبد عند `wait(chopstick[(i + 1) % 5])`.',
      ),
    },
    {
      kind: 'visual',
      id: 'dining-philosophers',
      title: t('Simulate the deadlock — and deadlock-free remedies', 'محاكاة الـ Deadlock والحلول الآمنة منه'),
      caption: t(
        'Trigger all five philosophers grabbing their left chopstick to observe deadlock, then switch to Asymmetric (odd L→R, even R→L) or Max 4 Seated.',
        'اجعل الخمسة يلتقطون العود الأيسر لمشاهدة الـ Deadlock، ثم جرّب الترتيب غير المتماثل أو قاعدة 4 فلاسفة كحد أقصى.',
      ),
    },
    {
      kind: 'cards',
      columns: 3,
      intro: t('Three classic **deadlock-breaking remedies** for Dining Philosophers (note: deadlock-free does not automatically guarantee starvation-free):', 'ثلاثة حلول قياسية لكسر **الـ Deadlock** في مسألة Dining Philosophers:'),
      items: [
        {
          icon: 'users',
          tag: 'Remedy 1',
          title: 'At most 4 philosophers',
          body: t('Allow **at most 4 philosophers** to sit simultaneously at the 5-chopstick table so at least one can always acquire both.', 'السماح لـ **4 فلاسفة على الأكثر** بالجلوس معًا حول 5 عيدان، فيضمن أحدهم دائمًا الحصول على العودين.'),
          tone: 'cyan',
        },
        {
          icon: 'lock',
          tag: 'Remedy 2',
          title: 'Pick both inside a critical section',
          body: t('Allow a philosopher to pick up chopsticks **only if both are available** (checking and acquiring both inside a critical section).', 'السماح بالتقاط العيدان **فقط إذا كان الاثنان متاحين معًا** داخل critical section واحد.'),
          tone: 'amber',
        },
        {
          icon: 'split',
          tag: 'Remedy 3',
          title: 'Asymmetric solution (odd / even)',
          body: t('**Odd** philosophers pick **left then right**; **even** philosophers pick **right then left** — breaking the circular wait.', 'الفلاسفة **الفرديون** يلتقطون **اليسار ثم اليمين**، و**الزوجيون** يلتقطون **اليمين ثم اليسار** لكسر دائرة الانتظار.'),
          tone: 'teal',
        },
      ],
    },

    {
      kind: 'recap',
      items: [
        t('**Bounded Buffer:** `mutex = 1`, `empty = n`, `full = 0`. Wait on `empty`/`full` BEFORE `mutex` (swapping causes deadlock).', '**Bounded Buffer:** `mutex = 1` و `empty = n` و `full = 0`، مع `wait` على `empty`/`full` قبل `mutex` لمنع الـ deadlock.'),
        t('**Readers–Writers:** `rw_mutex = 1`, `mutex = 1`, `read_count = 0`. First reader locks `rw_mutex`; last reader unlocks it. 1st variation = readers priority; 2nd = writers ASAP (both may starve).', '**Readers–Writers:** `rw_mutex = 1` و `mutex = 1` و `read_count = 0`؛ أول قارئ يغلق `rw_mutex` وآخر قارئ يفتحه. النسخة الأولى للقراء والثانية للكتّاب.'),
        t('**Dining Philosophers:** `semaphore chopstick[5] = 1`; naive `wait(chopstick[i])` then `wait(chopstick[(i+1)%5])` can **deadlock**; cured by ≤4 seated, atomic pickup in CS, or asymmetric odd (L→R) / even (R→L).', '**Dining Philosophers:** `chopstick[5] = 1`؛ الحل الأساسي معرّض للـ **deadlock** ويُكسر بـ ≤4 فلاسفة أو أخذ العودين معًا أو الترتيب غير المتماثل (فردي L→R وزوجي R→L).'),
      ],
    },
  ],
  keyTerms: [
    { term: 'empty / full', definition: t('Counting semaphores initialized to `n` and `0` tracking empty and full slots in the bounded buffer.', 'اثنان من الـ counting semaphores بقيمتين ابتدائيتين `n` و `0` لعدّ الخانات الفارغة والممتلئة.') },
    { term: 'rw_mutex', definition: t('Binary semaphore (initialized to `1`) shared by writers and collectively by active readers.', 'Binary semaphore (ابتدائيًا `1`) يضمن الوصول الحصري للكاتب أو جماعيًا للقراء.') },
    { term: 'read_count', definition: t('Shared integer (initialized to `0`) counting active readers, protected by `mutex`.', 'عدّاد مشترك (ابتدائيًا `0`) لعدد القراء النشطين محمي بـ `mutex`.') },
    { term: 'Reader–writer lock', definition: t('Kernel-provided synchronization primitive handling concurrent readers and exclusive writers.', 'قفل يوفّره الـ kernel مباشرة لتنظيم القراءة المتزامنة والكتابة الحصرية.') },
    { term: 'chopstick[5]', definition: t('Array of five semaphores initialized to `1` representing the five shared chopsticks.', 'مصفوفة من 5 semaphores قيمتها الابتدائية `1` تمثل العيدان الخمسة المشتركة.') },
  ],
}
