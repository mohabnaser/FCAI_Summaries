import type { Section } from '../../../types'
import { part, t } from '../../sections/helpers'

export const section5Thrashing: Section = {
  id: 'c9-thrashing',
  chapterId: 'chapter-9',
  order: 5,
  kicker: 'Lesson 05',
  title: 'Thrashing, Locality, Working-Set Model & Page-Fault Frequency',
  shortTitle: 'Thrashing & Working Set',
  estimatedMinutes: 16,
  quizId: 'quiz-c9-thrashing',
  summary: t(
    'When processes lack enough frames for their active localities, the system collapses into thrashing — spending more time paging than executing. Prevent and cure it using the Locality / Working-Set model and Page-Fault Frequency bounds.',
    'عندما لا تملك العمليات إطارات كافية لمناطق نشاطها (`localities`)، ينهار النظام في ظاهرة **Thrashing** — فيقضي وقتًا في استبدال الصفحات أكثر من التنفيذ. وتُكشَف وتُعالَج عبر نموذج **Working Set** وتردد أخطاء الصفحات (**PFF**).',
  ),
  tldr: t(
    '**Thrashing** = a process does **not** have enough frames and spends **more time paging than executing**, causing **low CPU utilization** as the degree of multiprogramming climbs too high (`Σ locality sizes > RAM`). Do not confuse **thrashing** (excessive page faults from insufficient RAM) with **swapping** (moving whole processes in/out to manage multiprogramming). **Working-Set Model:** active pages in window `Δ` give `WSS_i`; if `D = Σ WSS_i > m ⇒ Thrashing` → **suspend/swap out** a process. **PFF** uses upper/lower fault-rate bounds with **local replacement** to add or remove frames directly.',
    '**Thrashing** يحدث عند **نقص** الإطارات فتقضي العملية **وقتًا في الـ paging أكثر من التنفيذ** فتنخفض **نسبة استغلال الـ CPU** بشدة مع زيادة التعدد (`Σ localities > RAM`). ولا تخلط بين **thrashing** (أخطاء صفحات مفرطة) و **swapping** (نقل عمليات كاملة). في نموذج **Working Set** إذا زاد الطلب `D = Σ WSS_i > m` يحدث thrashing ونعلّق عملية؛ بينما يضبط **PFF** الإطارات مباشرةً بحدين أعلى وأدنى لمعدل الأخطاء مع **local replacement**.',
  ),
  blocks: [
    {
      kind: 'lead',
      text: t(
        'If a process does **not** have enough frames to hold the pages it actively uses, every instruction triggers a page fault, evicting a page that is needed again milliseconds later. The process becomes **busy swapping pages in and out** — spending **more time paging than executing** — a collapse called **thrashing**.',
        'إذا لم تحصل العملية على عدد كافٍ من الإطارات لصفحاتها النشطة، يحدث خطأ صفحة متواصل يطرد صفحة ستُطلَب مجددًا بعد لحظات؛ فتقضي العملية **وقتًا في تبديل الصفحات (`paging`) أكثر من التنفيذ الفعلي** — وهو الانهيار المعروف باسم **Thrashing**.',
      ),
    },

    part(
      t('The Thrashing Spiral & Thrashing vs. Swapping', 'دوّامة الـ Thrashing والفرق بينه وبين الـ Swapping'),
      t(
        'Why does CPU utilization suddenly plunge instead of flattening out when too many processes enter memory?',
        'لماذا تنهار نسبة استغلال المعالج فجأة بدلًا من أن تثبت عندما يزداد عدد العمليات في الذاكرة أكثر من اللازم؟',
      ),
    ),
    {
      kind: 'flow',
      steps: [
        {
          icon: 'alert',
          tone: 'amber',
          label: '1. Too Few Frames → Fault Storm',
          detail: t('Processes lack enough frames for their active pages (`Σ locality > RAM`), so page-fault rate surges and threads block waiting on the paging disk.', 'نقص الإطارات عن حجم المناطق النشطة (`Σ locality > RAM`) يرفع معدل الـ page faults فتتوقف العمليات بانتظار القرص.'),
        },
        {
          icon: 'trending',
          tone: 'rose',
          label: '2. Low CPU Util → Wrong OS Reaction',
          detail: t('Ready queue empties and **CPU utilization drops**. The medium/long-term scheduler misreads low CPU utilization as idle capacity and **increases the degree of multiprogramming**.', 'يفرغ طابور الجاهزية وتنخفض **نسبة استغلال المعالج**، فيظن نظام التشغيل خطأً أن المعالج خامل ويضيف **عمليات جديدة للذاكرة**.'),
        },
        {
          icon: 'alert',
          tone: 'rose',
          label: '3. Total Collapse (Thrashing)',
          detail: t('Global replacement steals frames from existing processes → even more faults → **thrashing decreases CPU utilization** drastically while paging-disk I/O hits 100%.', 'تسرق العمليات الجديدة إطارات من القائمة (في Global) ← تتضاعف الأخطاء ← **يهبط استغلال المعالج بشدة** بينما يعمل القرص بلا توقف.'),
        },
      ],
    },
    {
      kind: 'versus',
      left: { title: 'Thrashing', icon: 'alert', tone: 'rose', tagline: t('Excessive page-fault collapse', 'انهيار بأخطاء صفحات مفرطة') },
      right: { title: 'Swapping', icon: 'disk', tone: 'cyan', tagline: t('Controlled process-level transfer', 'نقل مُنظَّم لعمليات كاملة') },
      rows: [
        {
          aspect: t('Core definition', 'التعريف الجوهري'),
          left: t('The **phenomenon of excessive page faults** due to insufficient memory — processes spend **more time paging than executing**.', '**ظاهرة أخطاء الصفحات المفرطة** بسبب نقص الذاكرة — حيث تقضي العملية وقتًا في الـ paging أكثر من التنفيذ.'),
          right: t('The **technique of moving whole processes** in and out of memory to manage/adjust the **degree of multiprogramming**.', '**تقنية نقل عمليات كاملة** بين الذاكرة والقرص للتحكم في **درجة التعدد (`multiprogramming`)**.'),
        },
        {
          aspect: t('Effect on system', 'التأثير على النظام'),
          left: t('Unwanted failure state that **decreases CPU utilization** sharply; cured by suspending/swapping out processes.', 'حالة فشل غير مرغوبة **تخفّض استغلال المعالج** بشدة؛ وتُعالَج بتعليق/إخراج عملية أو أكثر.'),
          right: t('Intentional OS mechanism (in fact, **swapping out** a process is how the OS **eliminates thrashing**!).', 'آلية متعمّدة بيد نظام التشغيل (بل إن إخراج عملية بالـ **swapping** هو وسيلة القضاء على الـ thrashing!).'),
        },
      ],
    },

    part(
      t('Locality Model & the Working-Set Model', 'نموذج المحلية (Locality) ونموذج الـ Working Set'),
      t(
        'Programs do not touch pages randomly: execution migrates from one **locality** (a set of pages actively used together, such as a loop or function) to another. Thrashing begins precisely when `Σ (locality sizes) > total available frames`.',
        'لا تصل البرامج للصفحات عشوائيًا؛ بل ينتقل التنفيذ من **محلية (`locality`)** لأخرى (مجموعة صفحات تُستخدم معًا). ويبدأ الـ thrashing تحديدًا حين يتجاوز مجموع أحجام هذه المحليات إجمالي الإطارات المتاحة.',
      ),
    ),
    {
      kind: 'formula',
      title: t('Working-Set Window (Δ) & Thrashing Condition', 'نافذة الـ Working Set (Δ) وشرط حدوث الـ Thrashing'),
      formulas: [
        {
          expr: 'Working Set WS(t) = set of pages actively used in the most recent Δ references',
          label: t('Approximates a process’s current active locality', 'تقدير عملي لمجموعة الصفحات التي تستخدمها العملية حاليًا'),
          note: t('Δ too small → misses full locality; Δ too large → spans several localities; Δ = ∞ → entire program.', 'Δ صغيرة جدًا لا تغطي المحلية؛ وكبيرة جدًا تشمل عدة محليات؛ وΔ = ∞ تشمل كامل البرنامج.'),
        },
        {
          expr: 'D = Σ WSS_i   |   If  D > m  ⇒  Thrashing  →  Suspend / Swap Out a Process',
          label: t('Total frame demand D vs. available frames m', 'إجمالي الطلب D مقابل الإطارات المتاحة m'),
          note: t('When D ≤ m, another process can be admitted; when D > m, suspend/swap out a process and redistribute its frames.', 'إذا كان D > m يحدث thrashing فنعلّق عملية ونعيد توزيع إطاراتها على الباقين.'),
        },
      ],
    },
    {
      kind: 'cards',
      columns: 2,
      items: [
        {
          icon: 'clock',
          tone: 'violet',
          title: 'Timer-Interrupt Approximation of WSS',
          body: t(
            'Tracking `Δ` on every reference is costly, so the OS uses a **fixed-interval timer interrupt** + **reference bits**: e.g., for `Δ = 10,000`, interrupt every `5,000` references and keep `2` history bits per page (copy & clear ref bit each tick; if any bit = `1`, page is in the working set). More bits (e.g., `10` bits every `1,000` refs) improve accuracy.',
            'لتجنّب تتبع كل مرجع، يقرّب النظام الـ working set بـ **مقاطعة مؤقت دورية** و**بتّات مرجع**: مثلًا لـ `Δ = 10,000` تحدث مقاطعة كل `5,000` مرجع مع حفظ بتّين لكل صفحة (إن كان أي بت `= 1` فالصفحة ضمن الـ working set).',
          ),
          chips: ['Fixed-interval timer', '2 bits @ 5,000 refs', '10 bits → sharper'],
        },
        {
          icon: 'gauge',
          tone: 'teal',
          title: 'Page-Fault Frequency (PFF) & Detection/Cure',
          body: t(
            'A more direct controller paired with **local replacement**:\n• **Detection:** low CPU utilization + high page-fault rate / paging-disk I/O (or `D > m`, or PFF above **upper bound**).\n• **Action:** PFF > upper bound → **allocate another frame** (or suspend a process if none are free); PFF < lower bound → **reclaim a frame**.',
            'طريقة مباشرة مع **local replacement**:\n• **الكشف:** انخفاض استغلال الـ CPU مع ارتفاع معدل أخطاء الصفحات (أو `D > m` أو تجاوز الحد الأعلى لـ PFF).\n• **العلاج:** فوق الحد الأعلى ← **إضافة إطار** (أو تعليق عملية إن نفدت الإطارات)؛ وتحت الحد الأدنى ← **سحب إطار**.',
          ),
          chips: ['Upper bound → +frame', 'Lower bound → −frame', 'Local replacement'],
        },
      ],
    },
    {
      kind: 'visual',
      id: 'thrashing-working-set',
      title: t('Interactive Thrashing Curve, PFF Bounds & Working-Set Window (Δ) Explorer', 'منحنى الـ Thrashing التفاعلي، حدود PFF، ومستكشف نافذة الـ Working Set'),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: t('Working Sets & Page-Fault Peaks / Valleys', 'العلاقة بين الـ Working Set وقمم ووديان أخطاء الصفحات'),
      body: t(
        'As a process transitions into a **new locality**, its page-fault rate spikes (**peak**) while loading the new pages, then drops into a **valley** once the new working set stabilizes in RAM — repeating in waves throughout execution.',
        'كلما انتقلت العملية إلى **محلية جديدة** يقفز معدل أخطاء الصفحات (**قمة / peak**) أثناء تحميل الصفحات الجديدة، ثم يهبط إلى **وادٍ (`valley`)** بمجرد استقرار الـ working set الجديدة في الذاكرة.',
      ),
    },
    {
      kind: 'recap',
      items: [
        t('**Thrashing** happens when processes have **too few frames** (`Σ localities > RAM`), spending **more time paging than executing** and **decreasing CPU utilization**.', 'يحدث **Thrashing** عند **نقص الإطارات** (`Σ localities > RAM`)، فتقضي العملية وقتًا في الـ paging أكثر من التنفيذ وتهبط نسبة استغلال الـ CPU.'),
        t('**Detect thrashing** via low CPU utilization + high paging-disk activity, `D = Σ WSS_i > m`, or PFF exceeding its upper bound; **eliminate it** by **suspending/swapping out** processes (reducing degree of multiprogramming) and using local/priority replacement.', '**الكشف** يكون بهبوط استغلال المعالج مع ارتفاع نشاط القرص أو `D > m` أو تجاوز PFF؛ و**العلاج** بتعليق/إخراج عمليات لتقليل درجة التعدد مع الاستبدال المحلي.'),
        t('The **working set** is the set of pages a process is **currently using actively** (approximated by window `Δ`).', '**الـ Working Set** هو مجموعة الصفحات التي **تستخدمها العملية فعليًا حاليًا** (وتُقرَّب بنافذة `Δ`).'),
      ],
    },
  ],
  keyTerms: [
    { term: 'Thrashing', definition: t('Excessive paging activity when a process lacks enough frames, spending more time paging than executing and causing CPU utilization to plunge.', 'نشاط paging مفرط عند نقص إطارات العملية يجعلها تقضي وقتًا في تبديل الصفحات أكثر من التنفيذ فينهار استغلال المعالج.') },
    { term: 'Locality model', definition: t('Principle that a process actively references a clustered set of pages (a locality) and migrates from one locality to another over time.', 'مبدأ أن العملية تصل لمجموعة مترابطة من الصفحات معًا ثم تنتقل من محلية لأخرى بمرور الوقت.') },
    { term: 'Working set (WSS)', definition: t('The set of pages a process is currently using actively, approximated by the distinct pages referenced in the last `Δ` references.', 'مجموعة الصفحات التي تستخدمها العملية فعليًا حاليًا، وتُقرَّب بالصفحات المميزة خلال آخر `Δ` مرجعًا.') },
    { term: 'Page-Fault Frequency (PFF)', definition: t('Direct thrashing control using local replacement with upper/lower fault-rate bounds to add or remove frames.', 'تحكم مباشر ضد الـ thrashing عبر الاستبدال المحلي بحدّين أعلى وأدنى لمعدل الأخطاء لإضافة أو سحب الإطارات.') },
  ],
}
