import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

/** Classic synchronization problems: bounded buffer, readers–writers, and dining philosophers. */
export const classic: Section = {
  id: 'c5-classic',
  chapterId: 'chapter-5',
  order: 4,
  kicker: 'Lesson 04',
  title: 'Classic Problems of Synchronization',
  shortTitle: 'Classic Problems',
  examWeight: 'core',
  tldr: t(
    'Three benchmark synchronization problems solved with semaphores: Bounded Buffer (two counting semaphores empty=n & full=0 plus mutex=1 — never lock mutex first!), Readers–Writers (rw_mutex=1, mutex=1, read_count=0; first variation favors readers and may starve writers), and Dining Philosophers (chopstick[5]=1 deadlocks unless broken by ≤4 seated, atomic pickup, or asymmetric order).',
    'تلات مشاكل كلاسيكية لاختبار حلول الـ synchronization بالـ semaphores: الـ Bounded Buffer (`empty=n` و`full=0` و`mutex=1` — أوعى تقفل `mutex` قبل `empty`/`full`!)، والـ Readers–Writers (`rw_mutex=1` و`mutex=1` و`read_count=0` والنسخة الأولى بتفضّل الـ readers)، والـ Dining Philosophers (مع 3 حلول قياسية لكسر الـ deadlock).',
  ),
  summary: t(
    'The three classical synchronization benchmarks: Bounded-Buffer (why two counting semaphores are needed and the mutex-ordering deadlock trap), Readers–Writers (variable aliases, two-case blocking trace, first vs second variation), and Dining Philosophers (the deadlock and its three standard solutions).',
    'التلات مشاكل الكلاسيكية للـ synchronization: مشكلة الـ Bounded Buffer (ليه محتاجين اتنين counting semaphores وفخ عكس ترتيب `wait(mutex)`)، ومشكلة الـ Readers–Writers (مسميات المتغيرات، وتتبع حالتَي التعليق، والنسخة الأولى مقابل التانية)، ومشكلة الـ Dining Philosophers والـ 3 حلول القياسية لمنع الـ deadlock.',
  ),
  estimatedMinutes: 17,
  quizId: 'quiz-c5-classic',
  blocks: [
    {
      kind: 'lead',
      text: t(
        'Operating-system designers test every newly proposed synchronization scheme against **three classical benchmark problems**: the **Bounded-Buffer** problem, the **Readers–Writers** problem, and the **Dining-Philosophers** problem.',
        'مصممو أنظمة التشغيل بيختبروا أي أسلوب synchronization جديد على **3 مشاكل كلاسيكية قياسية**: مشكلة الـ **Bounded Buffer**، ومشكلة الـ **Readers–Writers**، ومشكلة الـ **Dining Philosophers**.',
      ),
    },

    part(t('Bounded-buffer (producer–consumer) problem', 'مشكلة الـ Bounded Buffer (الـ Producer–Consumer)'), t('n buffers, each capable of holding one item.', 'عندنا `n` خانات، كل خانة بتشيل عنصر واحد.')),
    {
      kind: 'stats',
      items: [
        { value: 'mutex = 1', label: t('Binary semaphore protecting buffer access (1 process inside at a time)', 'Binary semaphore بيحمي الـ buffer (process واحدة بس بتعدّل فيه في المرة)'), tone: 'violet', icon: 'lock' },
        { value: 'empty = n', label: t('Counting semaphore tracking empty slots (all `n` empty at start)', 'Counting semaphore بيعدّ الخانات الفاضية (كل الـ `n` فاضيين في البداية)'), tone: 'amber', icon: 'inbox' },
        { value: 'full = 0', label: t('Counting semaphore tracking full slots (`0` full at start)', 'Counting semaphore بيعدّ الخانات المليانة (`0` في البداية)'), tone: 'teal', icon: 'archive' },
      ],
      trap: t(
        'Why **two** counting semaphores (`empty` AND `full`) instead of one? A single counter cannot simultaneously block the producer when full AND block the consumer when empty — ==`empty` blocks the producer at 0, while `full` blocks the consumer at 0== (plus `mutex = 1` for buffer mutual exclusion).',
        'ليه بنحتاج ==اتنين counting semaphores (`empty` و`full`)== مش واحد بس؟ لأن semaphore واحد ميقدرش يوقّف الـ producer لما يتملي ويوقّف الـ consumer لما يفضى في نفس الوقت — فـ `empty` بيوقّف الـ producer عند 0 و`full` بيوقّف الـ consumer عند 0 (مع `mutex = 1` لحماية الـ buffer).',
      ),
    },
    {
      kind: 'code',
      title: 'Producer & consumer with semaphores',
      language: 'c',
      code: `/* Producer */
do {
    /* produce an item in next_produced */
    wait(empty);       /* 1. wait for a free slot FIRST */
    wait(mutex);       /* 2. lock the buffer            */
    /* add next_produced to the buffer */
    signal(mutex);     /* 3. unlock the buffer          */
    signal(full);      /* 4. announce one more full slot */
} while (true);

/* Consumer */
do {
    wait(full);        /* 1. wait for a full slot FIRST */
    wait(mutex);       /* 2. lock the buffer            */
    /* remove an item from buffer to next_consumed */
    signal(mutex);     /* 3. unlock the buffer          */
    signal(empty);     /* 4. announce one more free slot */
    /* consume the item in next_consumed */
} while (true);`,
      caption: t(
        'The counting semaphores (`empty`, `full`) coordinate availability; the binary `mutex` only guards the short buffer update.',
        'الـ counting semaphores (`empty` مع `full`) بينظّموا الإتاحة، والـ `mutex` بيحمي لحظة الإضافة أو الحذف من الـ buffer فقط.',
      ),
      trap: t(
        'Classic **Bounded-Buffer Deadlock Trap**: NEVER swap `wait(mutex)` before `wait(empty)` (or `wait(full)`)! If the buffer is full and the producer locks `mutex` first then blocks on `wait(empty)`, the consumer cannot pass `wait(mutex)` to consume an item → ==instant deadlock==!',
        'فخ **Deadlock شهير في الـ Bounded Buffer**: أوعى تبدّل `wait(mutex)` قبل `wait(empty)` (أو قبل `wait(full)`)! لو الـ buffer مليان والـ producer قفل `mutex` الأول وبعدين اتعلّق عند `wait(empty)`، الـ consumer مش هيقدر يعدّي `wait(mutex)` عشان يفضّي خانة، فيحدث ==deadlock فوري==!',
      ),
    },

    part(t('Readers–writers problem', 'مشكلة الـ Readers–Writers'), t('Shared data set: many concurrent readers OR one exclusive writer.', 'بيانات مشتركة: كذا reader يقروا مع بعض، أو writer واحد بس يكتب لوحده.')),
    {
      kind: 'versus',
      left: { title: 'Readers', icon: 'book', tone: 'teal', tagline: t('Read only; no updates', 'قراءة فقط بدون تعديل') },
      right: { title: 'Writers', icon: 'file', tone: 'rose', tagline: t('Both read and write', 'قراءة وكتابة معًا') },
      rows: [
        {
          aspect: t('Concurrency rule', 'قاعدة التزامن'),
          left: t('**Multiple readers** can read the shared data simultaneously.', '**أكتر من reader** يقدروا يقروا في نفس اللحظة.'),
          right: t('**Only one writer** at a time, with **zero active readers**.', '**writer واحد فقط** في المرة، **وبدون أي reader** شغّال.'),
        },
        {
          aspect: t('Semaphores used', 'الـ Semaphores المستخدمة'),
          left: t('`mutex` (guards `read_count`) and `rw_mutex` (locked by **first** reader, released by **last** reader).', 'قفل `mutex` (لحماية `read_count`) وقفل `rw_mutex` (بيحجزه **أول** reader وبيسيبه **آخر** reader).'),
          right: t('`rw_mutex` only.', 'قفل `rw_mutex` فقط.'),
        },
      ],
      verdict: t(
        'Shared variables & common exam aliases: semaphore **`rw_mutex = 1`** (also named **`writeBlock`**), semaphore **`mutex = 1`**, and integer **`read_count = 0`** (also named **`readCount`**).',
        'المتغيرات المشتركة ومرادفاتها في الامتحانات: الـ semaphore **`rw_mutex = 1`** (بيتسمى برضه **`writeBlock`**)، والـ semaphore **`mutex = 1`**، وعدّاد **`read_count = 0`** (بيتسمى برضه **`readCount`**).',
      ),
    },
    {
      kind: 'code',
      title: 'First Readers–Writers solution (readers preference)',
      language: 'c',
      code: `/* Writer */
do {
    wait(rw_mutex);         /* wait for exclusive access */
    /* writing is performed */
    signal(rw_mutex);
} while (true);

/* Reader */
do {
    wait(mutex);
    read_count++;
    if (read_count == 1)
        wait(rw_mutex);     /* FIRST reader locks writers out (while holding mutex!) */
    signal(mutex);

    /* reading is performed */

    wait(mutex);
    read_count--;
    if (read_count == 0)
        signal(rw_mutex);   /* LAST reader releases writers */
    signal(mutex);
} while (true);`,
      caption: t(
        'Readers hold `rw_mutex` **collectively as a group**: only the first reader (`read_count == 1`) calls `wait(rw_mutex)` and only the last (`read_count == 0`) calls `signal(rw_mutex)`.',
        'الـ readers بيمسكوا `rw_mutex` **كمجموعة واحدة**: أول reader بس (`read_count == 1`) بيعمل `wait(rw_mutex)`، وآخر reader بس (`read_count == 0`) بيعمل `signal(rw_mutex)`.',
      ),
      trap: t(
        'Not every reader waits on `rw_mutex` — ONLY the **first** reader does (and it does so while holding `mutex`), and ONLY the **last** reader signals `rw_mutex`.',
        'مش كل reader بيعمل `wait` على `rw_mutex` — **الأول** بس هو اللي بيعمله (وهو ماسك `mutex`)، **والأخير** بس هو اللي بيعمل `signal` لـ `rw_mutex`.',
      ),
    },
    {
      kind: 'trace',
      title: t('Two key Readers–Writers blocking scenarios', 'تتبّع أهم حالتَي تعليق (Blocking) في الـ Readers–Writers'),
      headers: [t('Scenario', 'السيناريو'), t('Active state', 'الحالة الحالية'), t('Where arrivals block & why', 'مكان التعلّق والسبب')],
      rows: [
        {
          highlight: true,
          cells: [
            t('**Case 1:** 3 readers (`R1, R2, R3`) arrive while a writer writes', '**الحالة 1:** وصول 3 readers (`R1, R2, R3`) أثناء كتابة writer'),
            t('Writer holds `rw_mutex = 0`; `mutex = 1`, `read_count = 0`', 'الـ writer ماسك `rw_mutex = 0`، و`mutex = 1` و`read_count = 0`'),
            t('`R1` takes `mutex`, sets `read_count = 1`, and **blocks on `rw_mutex`** (still holding `mutex`). Then `R2` and `R3` **block on `mutex`** until the writer finishes and `R1` releases `mutex`.', 'أول قارئ `R1` ياخد `mutex` ويخلي `read_count = 1` ويتعلّق على **`rw_mutex`** (وهو لسه ماسك `mutex`). وبالتالي `R2` مع `R3` يتعلّقوا على **`mutex`** لحد ما الـ writer يخلص و`R1` يسيب `mutex`.'),
          ],
        },
        {
          highlight: true,
          cells: [
            t('**Case 2:** A new writer arrives while readers are reading', '**الحالة 2:** وصول writer جديد أثناء قراءة readers'),
            t('Readers hold `rw_mutex = 0`; `read_count > 0`, `mutex = 1`', 'الـ readers ماسكين `rw_mutex = 0`، و`read_count > 0` و`mutex = 1`'),
            t('The writer **blocks on `rw_mutex`**. Meanwhile newly arriving readers skip `wait(rw_mutex)` (since `read_count > 0`) and keep reading — the writer wakes only when the **last reader** drops `read_count` to `0` and calls `signal(rw_mutex)`.', 'الـ writer يتعلّق على **`rw_mutex`**. وفي نفس الوقت أي reader جديد بيدخل يقرأ عادي (لأن `read_count > 0`) — والـ writer مبيصحاش غير لما **آخر reader** يوصل `read_count` إلى `0` ويعمل `signal(rw_mutex)`.'),
          ],
        },
      ],
    },
    {
      kind: 'visual',
      id: 'readers-writers',
      title: t('Readers–writers interactive simulator', 'محاكي الـ Readers–Writers التفاعلي'),
      caption: t(
        'Send readers and writers in any order and observe which semaphore (`rw_mutex` or `mutex`) blocks each arriving process in real time.',
        'ابعت readers مع writers بأي ترتيب وشوف لحظيًا كل عملية بتتعلّق على أنهي semaphore (`rw_mutex` ولا `mutex`).',
      ),
    },
    {
      kind: 'cards',
      columns: 2,
      intro: t('Priority variations of the Readers–Writers problem (both can cause starvation; modern OS kernels often provide dedicated **reader–writer locks**):', 'نسختان أساسيتان لمشكلة الـ Readers–Writers حسب الأولوية (والاتنين ممكن يسببوا starvation، وعشان كده كتير من الأنظمة بتوفّر **reader–writer locks** جاهزة في الـ kernel):'),
      items: [
        {
          icon: 'book',
          tag: 'readers priority',
          title: 'First variation',
          body: t(
            '==No reader is kept waiting unless a writer has already obtained permission== to use the shared object (readers have priority; no writer writes while a reader reads). **Writers may suffer starvation.**',
            '==مفيش reader بيستنى إلا لو writer واخد الإذن فعلًا== لاستخدام البيانات (الأولوية للـ readers، وممنوع writer يكتب وطول ما فيه reader بيقرأ). والنتيجة إن **الـ writers ممكن يحصلهم starvation**.',
          ),
          tone: 'teal',
        },
        {
          icon: 'file',
          tag: 'writers priority',
          title: 'Second variation',
          body: t(
            '==Once a writer is ready, it performs its write as soon as possible== (new readers must wait if a writer is queued). **Readers may suffer starvation.**',
            '==أول ما الـ writer يبقى جاهز، بيكتب في أسرع وقت ممكن== (وأي reader جديد بيستنى لو فيه writer واقف في الطابور). والنتيجة إن **الـ readers ممكن يحصلهم starvation**.',
          ),
          tone: 'rose',
        },
      ],
    },

    part(t('Dining-philosophers problem', 'مشكلة الـ Dining Philosophers'), t('Five philosophers, five shared chopsticks, and how to break the deadlock.', 'خمس فلاسفة وخمس chopsticks مشتركة، وإزاي نكسر الـ deadlock.')),
    {
      kind: 'lead',
      text: t(
        'Five philosophers alternate between **thinking and eating** around a circular table with one bowl of rice and **five single chopsticks** (`semaphore chopstick[5]`, each initialized to `1`). A philosopher must pick up **two chopsticks (one at a time)** to eat, then put both down.',
        'خمس فلاسفة بيقضّوا وقتهم بين **التفكير والأكل** حول طاولة دائرية عليها طبق رز و**5 chopsticks** (`semaphore chopstick[5]`، كل واحد قيمته الأولية `1`). عشان الفيلسوف ياكل لازم يمسك **اتنين chopsticks (واحدة واحدة)**، ولما يخلص يسيب الاتنين.',
      ),
    },
    {
      kind: 'code',
      title: 'Naive structure of Philosopher i (prone to deadlock)',
      language: 'c',
      code: `/* shared: semaphore chopstick[5] = {1, 1, 1, 1, 1}; */
do {
    wait(chopstick[i]);               /* pick up left chopstick  */
    wait(chopstick[(i + 1) % 5]);     /* pick up right chopstick */

    /* eat for a while */

    signal(chopstick[i]);             /* put down left chopstick  */
    signal(chopstick[(i + 1) % 5]);   /* put down right chopstick */

    /* think for a while */
} while (true);`,
      caption: t(
        'Guarantees no two neighbors eat simultaneously — **but deadlocks** if all five philosophers become hungry at once and each picks up `chopstick[i]` (left), leaving every `chopstick[(i + 1) % 5]` held forever.',
        'الكود ده بيضمن إن مفيش جارين ياكلوا في نفس الوقت — **لكنه يقع في deadlock** لو الخمس فلاسفة جاعوا معًا وكل واحد مسك الشمال `chopstick[i]`، فساعتها الكل هيستنى اليمين للأبد.',
      ),
    },
    {
      kind: 'visual',
      id: 'dining-philosophers',
      title: t('Simulate the deadlock — and the asymmetric fix', 'جرّب الـ Deadlock — والحل غير المتماثل'),
      caption: t(
        'Trigger all five philosophers grabbing their left chopstick to see the circular deadlock, then test the deadlock-free asymmetric strategy.',
        'خلّي الخمسة يمسكوا الشمال مع بعض عشان تشوف الـ deadlock الدائري، وبعدين جرّب الحل الـ asymmetric اللي بيكسر الدائرة.',
      ),
    },
    {
      kind: 'cards',
      columns: 3,
      intro: t('Three standard **deadlock-free** remedies for Dining Philosophers (note: deadlock-free does not automatically guarantee starvation-free):', 'التلات حلول القياسية لمنع الـ **deadlock** في مشكلة الـ Dining Philosophers (ملحوظة: منع الـ deadlock لا يضمن تلقائيًا منع الـ starvation):'),
      items: [
        {
          icon: 'users',
          tag: 'Remedy 1',
          title: 'At most 4 philosophers',
          body: t('Allow **at most 4 philosophers** to sit simultaneously at the 5-chopstick table — guaranteeing at least one can always acquire both chopsticks.', 'السماح لـ **4 فلاسفة بالكتير** يقعدوا على الطاولة في نفس الوقت — وده يضمن إن واحد على الأقل يلاقي الاتنين chopsticks فاضيين.'),
          tone: 'cyan',
        },
        {
          icon: 'lock',
          tag: 'Remedy 2',
          title: 'Pick both in a critical section',
          body: t('Allow a philosopher to pick up chopsticks **only if both are available** (checking and grabbing both inside a critical section).', 'السماح للفيلسوف يمسك الـ chopsticks **فقط لو الاتنين متاحين معًا** (الفحص والأخذ داخل critical section واحد).'),
          tone: 'amber',
        },
        {
          icon: 'split',
          tag: 'Remedy 3',
          title: 'Asymmetric solution (odd/even)',
          body: t('**Odd** philosophers pick up **left then right**; **even** philosophers pick up **right then left** — breaking the circular wait.', 'الفلاسفة **الفرديين** يمسكوا **الشمال ثم اليمين**؛ والفلاسفة **الزوجيين** يمسكوا **اليمين ثم الشمال** — وده بيكسر دائرة الانتظار.'),
          tone: 'teal',
        },
      ],
    },

    {
      kind: 'exam',
      title: t('Final exam radar: counting semaphores & priority variations', 'رادار الفاينل: الـ Counting Semaphores ونسخ الأولوية'),
      body: t(
        'Two final-exam MCQs directly test this lesson: identifying how semaphores coordinate the producer–consumer (bounded-buffer) problem via separate empty/full counting semaphores, and distinguishing the priority rule of the first Readers–Writers variation from the second.',
        'سؤالين MCQ في الفاينل بيختبروا الدرس ده مباشرة: إزاي بنستخدم الـ semaphores لحل مشكلة الـ producer–consumer (عن طريق عدّ الخانات الفاضية والمليانة)، والفرق بين قاعدة الأولوية في النسخة الأولى من الـ Readers–Writers مقابل النسخة التانية.',
      ),
      refs: ['c5-producer-consumer-semaphores', 'c5-readers-writers-first'],
    },
    {
      kind: 'recap',
      items: [
        t('Bounded buffer: `mutex = 1`, `empty = n`, `full = 0`. Producer waits on `empty` then `mutex`; consumer waits on `full` then `mutex` (swapping `wait(mutex)` first deadlocks!).', 'الـ Bounded buffer: `mutex = 1` و`empty = n` و`full = 0`. لازم ننتظر على `empty`/`full` الأول وبعدين `mutex` (لو عكست يحصل deadlock!).'),
        t('Readers–writers: `rw_mutex` (`writeBlock`) = `1`, `mutex = 1`, `read_count` (`readCount`) = `0`. First reader locks `rw_mutex`; last reader unlocks it.', 'الـ Readers–writers: `rw_mutex` (`writeBlock`) = `1` و`mutex = 1` و`read_count` (`readCount`) = `0`. أول reader يقفل `rw_mutex` وآخر reader يفتحه.'),
        t('First variation = readers priority (writers may suffer starvation); Second variation = writers ASAP (readers may suffer starvation).', 'النسخة الأولى: أولوية الـ readers (الـ writers ممكن يحصلهم starvation)؛ والتانية: أولوية الـ writers (الـ readers ممكن يحصلهم starvation).'),
        t('Dining philosophers: `chopstick[5] = 1`; naive pickup deadlocks. Three remedies: ≤4 seated, pick both atomically in CS, or asymmetric odd/even pickup.', 'الـ Dining philosophers: `chopstick[5] = 1`؛ والأخذ المباشر يعمل deadlock. الحلول التلاتة: 4 فلاسفة بالكتير، أو أخذ الاتنين في CS، أو الترتيب غير المتماثل (فردي/زوجي).'),
      ],
    },
  ],
  examFocus: [
    t('Producer–consumer uses two counting semaphores (`empty = n`, `full = 0`) plus binary `mutex = 1` — always wait on `empty`/`full` before `mutex`.', 'حل الـ producer–consumer يستخدم اتنين counting semaphores (`empty = n` و`full = 0`) مع `mutex = 1` — ودايمًا نعمل `wait` على `empty`/`full` قبل `mutex`.'),
    t('Readers–writers first variation gives priority to readers (no writer writes while any reader is reading), which can cause writer starvation.', 'النسخة الأولى من الـ readers–writers بتدّي الأولوية للـ readers (ممنوع writer يكتب أثناء وجود reader)، وممكن يحصل للـ writers starvation.'),
  ],
  keyTerms: [
    { term: 'empty / full', definition: t('Counting semaphores tracking free (`n`) and filled (`0`) slots in the bounded buffer.', 'اتنين counting semaphores لعدّ الخانات الفاضية (`n`) والمليانة (`0`) في الـ bounded buffer.') },
    { term: 'rw_mutex (writeBlock)', definition: t('Semaphore granting exclusive access to one writer or collectively to all active readers.', 'Semaphore بيدّي وصول حصري لـ writer واحد أو لمجموعة الـ readers النشطين معًا.') },
    { term: 'read_count (readCount)', definition: t('Shared integer counting active readers, updated strictly under `mutex`.', 'عدّاد مشترك لعدد الـ readers النشطين حاليًا ويُعدّل فقط تحت حماية `mutex`.') },
    { term: 'Reader–writer lock', definition: t('Kernel-provided lock built directly to handle concurrent readers and exclusive writers.', 'قفل بيوفّره الـ kernel مباشرة لتنظيم القراءة المتزامنة والكتابة الحصرية.') },
    { term: 'chopstick[5]', definition: t('Array of five semaphores initialized to 1 representing the five shared chopsticks.', 'مصفوفة من 5 semaphores قيمتهم الأولية 1 لتمثيل الـ 5 chopsticks المشتركة.') },
  ],
}
