import type { QuizQuestion } from '../../types'
import { t } from '../helpers'

/** "Check your understanding" for training cases 5 (food delivery) and 6 (online exams). Ordered easy → hard. */
export const quizF: Record<string, QuizQuestion[]> = {
  'w6-case-food': [
    {
      level: 'recall',
      question: t(
        'QuickBite saves each order state change and its event in **one database transaction**, and a relay publishes the event later. What is this pattern called?',
        'QuickBite بيحفظ كل تغيير حالة للطلب والـ event بتاعه في **transaction واحدة**، وrelay بينشر الـ event بعدين. الـ pattern ده اسمه إيه؟',
      ),
      options: ['Circuit breaker', 'Transactional outbox', 'Load shedding', 'Read replica'],
      answer: 1,
      explanation: t(
        'The **transactional outbox** removes the dual write: either both the order row and its event row are saved, or neither is. A circuit breaker protects callers from a failing dependency; it does nothing to keep events from being lost.',
        'الـ **transactional outbox** بيشيل مشكلة الكتابة المزدوجة: يا صف الطلب وصف الـ event يتحفظوا الاتنين، يا ولا واحد. والـ circuit breaker بيحمي اللي بينادي من dependency واقعة؛ ومش بيعمل حاجة علشان الـ events متضيعش.',
      ),
    },
    {
      level: 'understand',
      question: t(
        'Why are the 50 k courier GPS points per second **not** written to the orders database?',
        'ليه الـ 50 k نقطة GPS في الثانية **مش** بتتكتب في قاعدة بيانات الطلبات؟',
      ),
      options: [
        'GPS data is too large in bytes for a relational database to store',
        'Regulations forbid storing locations at all',
        'They are soft state at a very high write rate; transactional writes would hurt order placement (QA1) for data where only the latest value matters',
        'The orders database cannot store numbers with decimals',
      ],
      answer: 2,
      explanation: t(
        'The volume in bytes is small (≈ 10 MB/s). The problem is **50 k writes per second of data that can be lost**, competing with order transactions. A latest-wins in-memory store plus a data lake fits it. Regulations limit *sharing* location, not storing it.',
        'الحجم بالـ bytes صغير (حوالي 10 MB/s). المشكلة إنها **50 k كتابة في الثانية لداتا ممكن تضيع**، بتزاحم transactions الطلبات. والمناسب store في الذاكرة آخر قيمة تكسب + data lake. والقوانين بتحدد *مشاركة* المكان، مش تخزينه.',
      ),
    },
    {
      level: 'understand',
      question: t(
        'The iftar spike happens at a time known a year ahead. Why does ADR-03 prefer **scheduled pre-scaling** over purely reactive autoscaling?',
        'ذروة الفطار بتحصل في ميعاد معروف قبلها بسنة. ليه ADR-03 بيفضّل **الـ pre-scaling المجدول** على الـ autoscaling اللي بيرد على الحمل بس؟',
      ),
      options: [
        'Reactive scaling lags an 8× ramp in 30 minutes; the known time lets capacity be ready before the load arrives',
        'Reactive autoscaling cannot work with stateless services',
        'Pre-scaling is always cheaper than autoscaling',
        'Cloud providers do not allow autoscaling during Ramadan',
      ],
      answer: 0,
      explanation: t(
        'Reactive scaling only starts **after** load rises, and new instances take minutes. The ramp is steep and predictable, so you use that knowledge. It is not cheaper: ADR-03 accepts about an hour of idle capacity as its cost.',
        'الـ scaling اللي بيرد على الحمل بيبدأ **بعد** ما الحمل يعلى، والـ instances الجديدة بتاخد دقايق. والزيادة حادة ومتوقعة، فبتستفيد من المعلومة دي. وهو مش أرخص: ADR-03 قابل تكلفة سعة فاضية حوالي ساعة.',
      ),
    },
    {
      level: 'apply',
      question: t(
        'Restaurants now want a live “orders in my queue” counter on their tablets. Which design fits the existing architecture best?',
        'المطاعم دلوقتي عايزة عدّاد لايف “الطلبات اللي في الـ queue بتاعتي” على التابلت. أنهي تصميم يناسب الـ architecture الموجودة أكتر؟',
      ),
      options: [
        'Each tablet polls the Orders database every second',
        'Tablets exchange their counts peer to peer',
        'A nightly batch pipeline computes the counts',
        'A small consumer subscribes to order events, keeps a count per restaurant and pushes it over the tablet’s existing push channel',
      ],
      answer: 3,
      explanation: t(
        'Order events are already published; a **new subscriber** adds the feature without touching Orders (the same modifiability argument as Streamify’s new analytics consumers). Polling the DB from thousands of tablets breaks “no shared database” and adds load at iftar; a nightly batch is not live.',
        'أحداث الطلبات بتتنشر أصلًا؛ و**subscriber جديد** بيضيف الميزة من غير ما يلمس الـ Orders (نفس حجة الـ modifiability في consumers التحليلات الجديدة في Streamify). والـ polling على الـ DB من آلاف التابلتات بيكسر “مفيش database مشتركة” وبيزوّد الحمل وقت الفطار؛ والـ batch الليلي مش لايف.',
      ),
    },
    {
      level: 'apply',
      question: t(
        'The payment provider sometimes sends the same “payment succeeded” webhook twice. What keeps QuickBite correct?',
        'الـ payment provider ساعات بيبعت نفس الـ webhook بتاع “الدفع نجح” مرتين. إيه اللي بيخلي QuickBite صح؟',
      ),
      options: [
        'Reject every second webhook that arrives within one minute',
        'Switch the payment provider to synchronous calls only',
        'An idempotent handler keyed by the provider’s payment ID, plus a reconciliation job that compares the ledger with the provider',
        'Ask the customer to confirm the payment manually',
      ],
      answer: 2,
      explanation: t(
        'Duplicate delivery is normal for async callbacks (at-least-once). An **idempotent handler** makes the second copy a no-op, and reconciliation catches anything lost. A time-based rule would drop legitimate events and keep late duplicates.',
        'التكرار طبيعي في الـ callbacks الغير متزامنة (at-least-once). والـ **handler الـ idempotent** بيخلي النسخة التانية متعملش حاجة، والتسوية بتمسك أي حاجة ضاعت. وقاعدة بالوقت هترمي events صح وتسيب تكرارات متأخرة.',
      ),
    },
  ],
  'w6-case-exam': [
    {
      level: 'recall',
      question: t(
        'Which decision lets 25,000 students start within 3 s without a 6.7 Gbps download at 10:00?',
        'أنهي قرار بيخلي 25,000 طالب يبدأوا في 3 ثواني من غير download بـ 6.7 Gbps الساعة 10:00؟',
      ),
      options: [
        'Adding more application servers',
        'Sending the questions one by one as the student clicks',
        'Pre-loading an encrypted bundle and pushing only the key and deadline at the start',
        'Letting students in campus labs share the bundle peer to peer',
      ],
      answer: 2,
      explanation: t(
        'The bottleneck is the **uplink in one second**, not server CPU, so more servers don’t help. Pre-loading spreads 50 GB over 30 minutes (≈ 220 Mbps) and leaves only a tiny key for 10:00. Peer-to-peer sharing breaks integrity.',
        'الـ bottleneck هو **الـ uplink في ثانية واحدة**، مش الـ CPU بتاع السيرفر، فزيادة السيرفرات مش هتفرق. والـ pre-load بيوزّع 50 GB على 30 دقيقة (حوالي 220 Mbps) ويسيب مفتاح صغير بس للساعة 10:00. والمشاركة P2P بتكسر النزاهة.',
      ),
    },
    {
      level: 'understand',
      question: t(
        'Why does the Answer Service dedupe saves on **(session, question, seq)**?',
        'ليه الـ Answer Service بيشيل المكرر في الحفظ على **(session, question, seq)**؟',
      ),
      options: [
        'Sync is at-least-once, so retries arrive as duplicates, and seq stops a late retry of an old answer from overwriting a newer one',
        'It makes the database smaller',
        'Students are not allowed to change an answer once saved',
        'It replaces the need for encryption',
      ],
      answer: 0,
      explanation: t(
        'At-least-once delivery guarantees nothing is lost but allows duplicates. The key makes retries harmless; the **sequence number** decides which version is newest. Students *may* change answers; that is exactly why order matters.',
        'الـ at-least-once بيضمن إن مفيش حاجة تضيع بس بيسمح بالتكرار. والمفتاح بيخلي الإعادة من غير ضرر؛ و**رقم التسلسل** بيحدد أنهي نسخة الأحدث. والطلاب *مسموحلهم* يغيّروا إجاباتهم؛ وده بالظبط سبب إن الترتيب مهم.',
      ),
    },
    {
      level: 'understand',
      question: t(
        'In Streamify, P2P was rejected for metadata. Why is it rejected for ExamHall?',
        'في Streamify، الـ P2P اترفض للـ metadata. ليه اترفض في ExamHall؟',
      ),
      options: [
        'Browsers cannot open peer-to-peer connections',
        'P2P is always slower than a CDN',
        'The bandwidth costs of P2P are too high',
        'A channel between students’ machines during an exam is itself an integrity attack, and pre-loading has already removed the bandwidth problem',
      ],
      answer: 3,
      explanation: t(
        'P2P made sense for Streamify only because of a **bandwidth cost** problem. ExamHall has none after pre-loading, and connecting candidates’ machines **is** what integrity (QA5) forbids. P2P actually lowers server bandwidth, so “costs too high” is wrong.',
        'الـ P2P كان منطقي في Streamify بس بسبب مشكلة **تكلفة bandwidth**. وExamHall معندوش المشكلة دي بعد الـ pre-load، وتوصيل أجهزة الطلاب ببعض **هو** اللي النزاهة (QA5) بتمنعه. والـ P2P أصلًا بيقلل الـ bandwidth بتاعة السيرفر، فـ “التكلفة عالية” غلط.',
      ),
    },
    {
      level: 'apply',
      question: t(
        'A student’s laptop clock is 7 minutes fast. At 10:30 server time, what should their exam show as remaining time for a 10:00–11:30 exam?',
        'ساعة لابتوب طالب مقدمة 7 دقايق. الساعة 10:30 بوقت السيرفر، المفروض الامتحان يعرض كام وقت باقي لامتحان من 10:00 لـ 11:30؟',
      ),
      options: ['53 minutes', '60 minutes', '67 minutes', '90 minutes'],
      answer: 1,
      explanation: t(
        'The server sends an **absolute deadline** (11:30) and the client corrects its clock with the measured offset, so it shows 11:30 − 10:30 = **60 min**. Trusting the laptop clock would show 53 min and steal 7 minutes from the student.',
        'السيرفر بيبعت **نهاية بوقت مطلق** (11:30) والـ client بيصحح ساعته بالفرق اللي اتقاس، فيعرض 11:30 − 10:30 = **60 دقيقة**. ولو اعتمدنا على ساعة اللابتوب هيعرض 53 دقيقة ويسرق 7 دقايق من الطالب.',
      ),
    },
    {
      level: 'apply',
      question: t(
        'Lecturers want a new “write code that passes tests” question type. Where should the change go?',
        'الدكاترة عايزين نوع سؤال جديد “اكتب كود يعدّي الـ tests”. التغيير المفروض يروح فين؟',
      ),
      options: [
        'Into the Exam Session service, which grades the code at submit time',
        'Into the event bus schema only',
        'A new renderer in the client’s UI layer and a new filter in the grading pipeline, with the session core unchanged',
        'Into the CDN configuration',
      ],
      answer: 2,
      explanation: t(
        'Layering keeps question types in the UI layer, and Pipe-and-Filter lets you **insert a filter** (run tests) without touching other stages (QA7). Grading inside the session service would load the exam path at its busiest moment.',
        'الـ Layering بيخلي أنواع الأسئلة في طبقة الـ UI، والـ Pipe-and-Filter بيخليك **تضيف filter** (تشغيل الـ tests) من غير ما تلمس المراحل التانية (QA7). والتصحيح جوّه الـ session service هيحمّل مسار الامتحان في أزحم لحظة.',
      ),
    },
  ],
}
