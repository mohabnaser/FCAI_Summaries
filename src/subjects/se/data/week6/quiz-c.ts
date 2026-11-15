import type { QuizQuestion } from '../../types'
import { t } from '../helpers'

/** Quiz questions for Week 6 lessons 7–9, keyed by lesson id. Ordered easy → hard. */
export const quizC: Record<string, QuizQuestion[]> = {
  'w6-styles-flow': [
    {
      level: 'recall',
      question: t('In Streamify’s hybrid P2P design (2008), where did the **first chunk** of a track come from?', 'في تصميم الـ hybrid P2P بتاع Streamify (2008)، **أول chunk** من التراك كان بييجي منين؟'),
      options: [
        'From the nearest peer that cached the track',
        'From the company’s servers, for a fast start',
        'From the tracker, which stored the whole catalog',
        'From the listener’s phone over Bluetooth',
      ],
      answer: 1,
      explanation: t(
        'The **servers** gave the first chunk to protect QA1 (fast start), while the client asked the tracker and neighbours which peers held the rest. Peers supplied **later** chunks, not the first one — waiting for peer discovery would have delayed playback.',
        'الـ **سيرفرات** هي اللي كانت بتدّي أول chunk عشان تحمي QA1 (بداية سريعة)، والـ client في نفس الوقت بيسأل الـ tracker والجيران مين عنده الباقي. والـ peers كانوا بيدّوا الـ chunks **اللي بعد كده**، مش الأول — لأن استنى اكتشاف الـ peers كان هيأخّر التشغيل.',
      ),
    },
    {
      level: 'recall',
      question: t('Messaging is described as decoupled in three ways. Which three?', 'الـ Messaging بيتوصف إنه منفصل بتلات طرق. أنهي تلاتة؟'),
      options: [
        'Code, data and deployment',
        'Latency, throughput and cost',
        'Time, space and synchronisation',
        'Producers, consumers and partitions',
      ],
      answer: 2,
      explanation: t(
        '**Time** (async — the consumer need not be up), **space** (no addressing — producers don’t know consumers) and **synchronisation** (no blocking). "Producers, consumers and partitions" are parts of the system, not kinds of decoupling.',
        '**الوقت** (async — الـ consumer مش لازم يكون شغّال)، و**المكان** (مفيش عنونة — الـ producers مايعرفوش الـ consumers)، و**التزامن** (مفيش blocking). و"producers وconsumers وpartitions" دي أجزاء من السيستم، مش أنواع فصل.',
      ),
    },
    {
      level: 'understand',
      question: t('Why was hybrid P2P **retired** around 2014, even though QA1 (instant play) had not changed?', 'ليه الـ hybrid P2P **اتلغى** حوالي 2014، مع إن QA1 (التشغيل الفوري) ماتغيرش؟'),
      options: [
        'The context changed: mobile dominated, CDN costs dropped, and P2P’s complexity no longer paid off',
        'P2P had failed to meet QA1 in practice',
        'Licensing laws banned P2P delivery of music',
        'The tracker server could not scale beyond a few million users',
      ],
      answer: 0,
      explanation: t(
        'P2P had actually **met** QA1 (median ≈ ¼ s). It was retired because the **constraints** changed: phones make poor peers, constraint C5 (expensive bandwidth) weakened, the company grew, and a CDN gives predictable QoS. Same requirement, different style — recorded as ADR-001 superseded by ADR-004.',
        'الـ P2P كان فعلًا **حقق** QA1 (median ≈ ربع ثانية). واتلغى لأن الـ **constraints** اتغيرت: الموبايلات peers وحشة، وC5 (الـ bandwidth الغالية) ضعف، والشركة كبرت، والـ CDN بيدّي QoS متوقعة. نفس المتطلب بـ style مختلف — واتسجل كـ ADR-001 اتستبدل بـ ADR-004.',
      ),
    },
    {
      level: 'understand',
      question: t('In the ingestion pipeline, the pipes are **durable queues**. What does that buy?', 'في الـ ingestion pipeline، الـ pipes هي **queues دايمة**. ده بيكسّبنا إيه؟'),
      options: [
        'Lower end-to-end latency than in-memory streams',
        'Filters can share state through the queue',
        'Exactly-once delivery without any dedupe',
        'A crashed stage resumes from its own input, and nothing upstream is redone',
      ],
      answer: 3,
      explanation: t(
        'Durable pipes give **recoverability** (and retries, back-pressure): a crashed transcoder resumes from its input queue. They do **not** lower latency — latency builds up across stages, which is why P&F is never used for "press play".',
        'الـ pipes الدايمة بتدّي **قابلية الاستعادة** (وretries وback-pressure): الـ transcoder اللي وقع بيكمّل من الـ queue الداخلة له. وهي **مش** بتقلّل الـ latency — الـ latency بتتجمع عبر المراحل، وده سبب إن الـ P&F عمره ما يُستخدم لـ "press play".',
      ),
    },
    {
      level: 'apply',
      question: t(
        'A client retries a PlayEvent after a timeout, and the bus delivers it twice. What keeps royalties correct?',
        'client عمل retry لـ PlayEvent بعد timeout، والـ bus وصّله مرتين. إيه اللي بيخلي الـ royalties صح؟',
      ),
      options: [
        'Switch the bus to at-most-once delivery so duplicates cannot happen',
        'Have the client call POST /royalty/play synchronously instead',
        'A unique event ID created on the device, and an idempotent Royalty Aggregator that drops repeats',
        'Partition the topic by track ID so duplicates land in the same partition and cancel out',
      ],
      answer: 2,
      explanation: t(
        '**At-least-once + dedupe = effectively once.** At-most-once would **lose** events (breaks QA5), and a synchronous call creates temporal coupling (breaks QA1 and QA5). Partitioning affects ordering, not duplicates.',
        '**At-least-once + dedupe = effectively once.** الـ at-most-once هي**ضيّع** events (بيكسر QA5)، والنداء المتزامن بيعمل temporal coupling (بيكسر QA1 وQA5). والـ partitioning بيأثر على الترتيب، مش على التكرار.',
      ),
    },
  ],
  'w6-evaluate': [
    {
      level: 'recall',
      question: t('What are the three core parts of an ADR?', 'إيه التلات أجزاء الأساسية في الـ ADR؟'),
      options: [
        'Requirements → Design → Validation',
        'Context → Decision → Consequences',
        'Risk → Mitigation → Owner',
        'Stimulus → Response → Measure',
      ],
      answer: 1,
      explanation: t(
        'An ADR records **context, decision and consequences**, plus a status (Accepted / Superseded) and ideally the rejected alternatives. "Stimulus → Response → Measure" belongs to QA scenarios, not ADRs.',
        'الـ ADR بيسجّل **السياق والقرار والنتايج**، ومعاهم status (Accepted / Superseded) والأحسن البدائل المرفوضة. و"Stimulus ← Response ← Measure" دي بتاعة الـ QA scenarios، مش الـ ADRs.',
      ),
    },
    {
      level: 'understand',
      question: t('Which of these is a **trade-off point** rather than just a sensitivity point?', 'أنهي واحدة من دول **trade-off point** مش مجرد sensitivity point؟'),
      options: [
        'The CDN cache-hit ratio',
        'The client cache size',
        'The partitioning key of event topics',
        'At-least-once messaging: better reliability, but dedupe adds complexity',
      ],
      answer: 3,
      explanation: t(
        'A trade-off point **helps one QA and hurts another**: at-least-once improves reliability and degrades simplicity. The other three are sensitivity points — single parameters with a big effect — even if tuning them involves balancing.',
        'الـ trade-off point **بيفيد QA وبيضر واحدة تانية**: الـ at-least-once بيحسّن الاعتمادية وبيبوّظ البساطة. والتلاتة التانيين sensitivity points — parameters منفردة ليها تأثير كبير — حتى لو ضبطها فيه موازنة.',
      ),
    },
    {
      level: 'understand',
      question: t('Why does the Key Service check rights again, even though the catalog already checked them?', 'ليه الـ Key Service بيفحص الحقوق تاني، مع إن الكتالوج فحصها خلاص؟'),
      options: [
        'Defence in depth: catalog caches may hold stale geo-rights, and no key means no playback',
        'Because the catalog runs in a different programming language',
        'To reduce latency on the press-play path',
        'Because ADR-002 requires every service to validate every request',
      ],
      answer: 0,
      explanation: t(
        'The risk "stale geo-rights in caches → licensing violation" threatens **C1**. Short TTLs reduce it; a second check at **key issuance** closes it. It adds a little work, so it is not a latency tactic.',
        'الخطر "حقوق جغرافية قديمة في الـ caches ← مخالفة ترخيص" بيهدد **C1**. والـ TTLs القصيرة بتقلّله؛ والفحص التاني وقت **إصدار المفتاح** بيقفله. وده بيزوّد شغل شوية، فهو مش tactic للـ latency.',
      ),
    },
    {
      level: 'apply',
      question: t(
        'A student’s design uses Kafka "because it is the industry standard" and has no ASR linked to it. Which common mistake is this, and what fixes it?',
        'تصميم طالب بيستخدم Kafka "عشان هو المعيار في الصناعة" ومفيش ASR مربوط بيه. دي أنهي غلطة شائعة، وإيه اللي يصلّحها؟',
      ),
      options: [
        'Ignoring connectors — add sync/async labels to the diagram',
        'Justifying with fashion — map the choice to an ASR (e.g., QA5 no event loss), a trade-off and a rejected alternative',
        'Confusing views — draw a separate module view',
        'Forgetting evolution — mark the ADR as Superseded',
      ],
      answer: 1,
      explanation: t(
        'That is mistake #5, **justifying with fashion**. The fix is the self-test: name the ASR it serves, one trade-off and one rejected alternative. Labelling connectors or adding views doesn’t supply a reason.',
        'دي الغلطة رقم 5، **التبرير بالموضة**. والحل هو اختبار النفس: سمّي الـ ASR اللي بيخدمه، وtrade-off واحد، وبديل واحد اترفض. وكتابة نوع الـ connectors أو إضافة views مش بتدّي سبب.',
      ),
    },
    {
      level: 'apply',
      question: t(
        'After ADR-004 (CDN delivery), which new **risk** should the ATAM-lite list, and how is it mitigated?',
        'بعد ADR-004 (التوصيل بالـ CDN)، أنهي **risk** جديد لازم الـ ATAM-lite يكتبه، وبيتخفف إزاي؟',
      ),
      options: [
        'Recommendation jobs run for hours — add more batch servers',
        'Event schemas drift — move to synchronous REST',
        'Peers may serve corrupted chunks — add fingerprinting',
        'A CDN provider outage threatens QA1 and QA4 — use a multi-CDN strategy with origin fallback',
      ],
      answer: 3,
      explanation: t(
        'Risks come from our own decisions: relying on CDNs creates **dependence on CDN providers**. Multi-CDN + origin fallback mitigates it. Long recommendation jobs are a **non-risk** (offline), and peer corruption belonged to the retired P2P design.',
        'المخاطر بتيجي من قراراتنا: الاعتماد على الـ CDNs بيعمل **اعتماد على مزوّدي الـ CDN**. وأكتر من CDN + fallback للـ origin بيخففه. والـ jobs الطويلة بتاعة الترشيحات **non-risk** (offline)، وفساد الـ chunks من الـ peers كان تبع تصميم الـ P2P اللي اتلغى.',
      ),
    },
  ],
  'w6-activities': [
    {
      level: 'recall',
      question: t('Which assignment criterion carries the **largest** share of the grade?', 'أنهي معيار في الـ assignment عليه **أكبر** نصيب من الدرجة؟'),
      options: [
        'Requirements (20 %)',
        'Decomposition (20 %)',
        'Style selection (30 %)',
        'Evaluation & evolution (10 %)',
      ],
      answer: 2,
      explanation: t(
        '**Style selection is 30 %**: per-subsystem choices traced to ASRs with trade-offs and rejected alternatives. Requirements, decomposition and elements are 20 % each; evaluation is 10 %.',
        '**اختيار الـ style عليه 30 %**: اختيارات لكل subsystem مربوطة بالـ ASRs ومعاها trade-offs وبدائل مرفوضة. والمتطلبات والتقسيم والعناصر 20 % لكل واحد؛ والتقييم 10 %.',
      ),
    },
    {
      level: 'understand',
      question: t(
        'Which response measure makes the offline-playback scenario (FR5) **testable**?',
        'أنهي response measure بيخلي سيناريو التشغيل offline (FR5) **قابل للاختبار**؟',
      ),
      options: [
        'Offline playback should work reliably',
        'Playback starts ≤ 200 ms in 99 % of attempts; downloads are unplayable after 30 days offline',
        'The device has no network connection',
        'The premium listener plays a downloaded track',
      ],
      answer: 1,
      explanation: t(
        'A response measure is a **number you can test**. "Works reliably" is unmeasurable; "no network connection" is the **environment**; "plays a downloaded track" is the **stimulus**.',
        'الـ response measure هو **رقم تقدر تختبره**. "شغّال بشكل موثوق" مايتقاسش؛ و"مفيش اتصال بالشبكة" ده الـ **environment**؛ و"بيشغّل تراك متحمّل" ده الـ **stimulus**.',
      ),
    },
    {
      level: 'understand',
      question: t(
        'Merging Search (S5) into Catalog (S4) mainly violates which decomposition criterion?',
        'دمج الـ Search (S5) في الـ Catalog (S4) بيكسر أساسًا أنهي معيار تقسيم؟',
      ),
      options: [
        'Different QA profiles — keystroke latency and CPU-heavy ranking vs availability and read throughput',
        'Data gravity — search must run where the data lake is',
        'Bounded context — search owns the catalog data',
        'None — the merge improves every criterion',
      ],
      answer: 0,
      explanation: t(
        'S4 and S5 need **different qualities** and different stores (wide-column NoSQL vs inverted index), so merging forces one compromise and blocks separate scaling. Search *reads* catalog data but does not own it, so bounded context argues for keeping them apart, not merging.',
        'S4 وS5 محتاجين **صفات جودة مختلفة** وstores مختلفة (wide-column NoSQL ضد inverted index)، فالدمج بيفرض حل وسط واحد وبيمنع الـ scaling المنفصل. والبحث *بيقرا* داتا الكتالوج بس مش صاحبها، فالـ bounded context بيقول افصلهم، مش ادمجهم.',
      ),
    },
    {
      level: 'apply',
      question: t(
        'Designing PlayEvent: where must the `eventId` be generated so that dedupe works under client retries?',
        'في تصميم PlayEvent: الـ `eventId` لازم يتعمل فين عشان الـ dedupe يشتغل مع إعادة المحاولة من الـ client؟',
      ),
      options: [
        'By the event gateway when the request arrives',
        'By the Royalty Aggregator when it processes the event',
        'By the bus broker when it appends the message',
        'On the device, once, before the first send — and reused on every retry',
      ],
      answer: 3,
      explanation: t(
        'Duplicates are created by **retries from the client**. If the gateway or broker generated the ID, each retry would get a **new** ID and look like a new play. Only an ID fixed on the device before the first send lets the aggregator recognise repeats.',
        'التكرار بيتعمل من **إعادة المحاولة من الـ client**. لو الـ gateway أو الـ broker هو اللي عمل الـ ID، كل retry هياخد ID **جديد** ويبان كأنه تشغيلة جديدة. والـ ID الثابت على الجهاز قبل أول إرسال بس هو اللي بيخلي الـ aggregator يعرف المكرر.',
      ),
    },
  ],
}
