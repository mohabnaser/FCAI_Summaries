import type { QuizQuestion } from '../../types'
import { t } from '../helpers'

/** "Check your understanding" for Week 6 lessons 1–4 (Streamify: method, requirements, estimation, decomposition). Ordered easy → hard. */
export const quizA: Record<string, QuizQuestion[]> = {
  'w6-method': [
    {
      level: 'recall',
      question: t('What are the four stages of the architecting process, in order?', 'إيه الأربع مراحل بتوع عملية الـ architecting، بالترتيب؟'),
      options: [
        'Design → Code → Test → Deploy',
        'Requirements → Decomposition → Elements → Style selection',
        'Elements → Styles → Requirements → Evaluation',
        'Context → Containers → Components → Code',
      ],
      answer: 1,
      explanation: t(
        '**R → D → E → S**, with a feedback loop back to requirements. “Context → Containers → Components → Code” is the C4 model’s zoom levels, not the process.',
        '**R ← D ← E ← S**، ومعاهم feedback loop راجع للمتطلبات. و“Context ← Containers ← Components ← Code” دي مستويات التقريب في الـ C4 model، مش العملية.',
      ),
    },
    {
      level: 'understand',
      question: t('Why does the process have a feedback loop from Stage 4 back to Stage 1?', 'ليه العملية فيها feedback loop من المرحلة 4 للمرحلة 1؟'),
      options: [
        'Because the customer always changes their mind',
        'Because Stage 1 is usually skipped the first time',
        'Because picking a style often reveals requirements nobody wrote down',
        'Because ATAM requires exactly two iterations',
      ],
      answer: 2,
      explanation: t(
        'Choosing a style raises new questions — e.g. async messaging forces you to decide whether duplicate events are acceptable. Those are **missing requirements**, so you go back. It is not about indecisive customers.',
        'اختيار style بيطلّع أسئلة جديدة — مثلًا الـ messaging غير المتزامن بيجبرك تقرر هل تكرار الـ events مقبول. دي **متطلبات ناقصة**، فبترجع. الموضوع مش عميل مش عارف هو عايز إيه.',
      ),
    },
    {
      level: 'understand',
      question: t('Which business driver is the main reason Streamify must record every single play?', 'أنهي business driver هو السبب الأساسي إن Streamify لازم يسجّل كل تشغيلة؟'),
      options: ['BD1 Instant satisfaction', 'BD2 Global scale', 'BD4 Personalisation', 'BD3 Licensing compliance'],
      answer: 3,
      explanation: t(
        'BD3: rights differ per country and **every play must be accounted for** to pay rights holders. Personalisation also uses play data, but losing a few plays there is tolerable — losing them for royalties is not.',
        'BD3: الحقوق بتختلف من بلد لبلد و**كل تشغيلة لازم تتحسب** علشان أصحاب الحقوق ياخدوا فلوسهم. التخصيص كمان بيستخدم بيانات التشغيل، بس لو شوية ضاعوا هناك مش مشكلة — لكن في الـ royalties مينفعش.',
      ),
    },
    {
      level: 'apply',
      question: t(
        'A classmate answers the guiding question with: “Streamify should use microservices.” What is the best critique?',
        'زميلك جاوب على السؤال الأساسي بـ: “Streamify لازم يستخدم microservices.” إيه أحسن نقد؟',
      ),
      options: [
        'It picks one style for the whole system instead of choosing per subsystem by its dominant qualities',
        'Microservices are outdated and should never be used',
        'It is correct, because Spotify is famous for microservices',
        'It is wrong because only Client-Server can handle music',
      ],
      answer: 0,
      explanation: t(
        'The guiding question asks **which style fits each subsystem**. A single label for everything ignores that delivery, ingestion and events have very different quality needs. “Spotify uses it” is justification by fashion, not by requirements.',
        'السؤال الأساسي بيسأل **أنهي style يناسب كل subsystem**. اسم واحد لكل حاجة بيتجاهل إن التوصيل والرفع والـ events احتياجات جودتهم مختلفة جدًا. و“Spotify بيستخدمه” ده تبرير بالموضة مش بالمتطلبات.',
      ),
    },
  ],

  'w6-requirements': [
    {
      level: 'recall',
      question: t('Which list gives the six parts of a quality-attribute scenario?', 'أنهي قائمة فيها الست أجزاء بتوع سيناريو الـ quality attribute؟'),
      options: [
        'Actor, goal, precondition, main flow, alternative flow, postcondition',
        'Must, should, could, won’t, shall, may',
        'Source, stimulus, artifact, environment, response, response measure',
        'Context, decision, status, consequences, alternatives, owner',
      ],
      answer: 2,
      explanation: t(
        '**S-S-A-E-R-M**. The first option is a use-case template; the last is closer to an ADR. Only the six-part scenario ends with a **measure**.',
        '**S-S-A-E-R-M**. الاختيار الأول ده قالب use case؛ والأخير أقرب لـ ADR. السيناريو الست أجزاء بس هو اللي بيخلص بـ **measure**.',
      ),
    },
    {
      level: 'understand',
      question: t('Why is “Playback should be quick and reliable” not an acceptable quality requirement?', 'ليه “التشغيل لازم يبقى سريع وموثوق” مش متطلب جودة مقبول؟'),
      options: [
        'It is too long',
        'It cannot be tested or used to compare designs, because it has no measurable response',
        'It mixes two functional requirements',
        'Playback is not a quality attribute',
      ],
      answer: 1,
      explanation: t(
        'Without a response measure (≤ 250 ms median, ≤ 1 s p99…) every design is “quick”, so you can’t test it or trade it off. Its length isn’t the problem.',
        'من غير response measure (≤ 250 ms الوسيط، ≤ 1 s p99…) أي تصميم هيبقى “سريع”، فمش هتقدر تختبره ولا تعمل عليه trade-off. طوله مش هو المشكلة.',
      ),
    },
    {
      level: 'understand',
      question: t('How does a constraint such as C1 (licensing: DRM + per-country rules) differ from a quality attribute such as QA8 (cost)?', 'القيد زي C1 (الترخيص: DRM + قواعد لكل بلد) بيختلف إزاي عن quality attribute زي QA8 (التكلفة)؟'),
      options: [
        'Constraints are always technical; quality attributes are always business',
        'There is no difference; both are ranked in the utility tree the same way',
        'A constraint is optional, a quality attribute is mandatory',
        'You design within a constraint; you trade a quality attribute off against others',
      ],
      answer: 3,
      explanation: t(
        'Constraints are **walls**: no DRM means no licence and no music. Quality attributes are **dials** you balance (e.g. a bit more cost for lower latency). C1 is a legal/business limit, so “always technical” is wrong too.',
        'القيود **حيطان**: من غير DRM مفيش ترخيص ولا موسيقى. والـ quality attributes **مؤشرات** بتوازن بينها (مثلًا تكلفة أكتر شوية قصاد latency أقل). وC1 حد قانوني/بيزنس، فـ “دايمًا تقني” غلط برضه.',
      ),
    },
    {
      level: 'apply',
      question: t(
        'QA5 says play events sent while offline must be “delivered at least once + de-duplicated”. Which design does this rule out?',
        'QA5 بيقول إن الـ play events اللي اتبعتت والجهاز offline لازم “توصل مرة على الأقل + يتشال التكرار”. التصميم ده بيلغي أنهي حل؟',
      ),
      options: [
        'Fire-and-forget telemetry that drops events when the network is down',
        'A local event buffer on the device that retries later',
        'A durable message bus between clients and consumers',
        'Giving every event a unique ID',
      ],
      answer: 0,
      explanation: t(
        'Fire-and-forget loses events during outages — exactly what QA5 forbids. The other three are the **tactics** that satisfy QA5: buffer + retry, durable transport, and unique IDs for de-duplication.',
        'الـ fire-and-forget بيضيّع الـ events وقت الأعطال — وده بالظبط اللي QA5 بيمنعه. التلاتة التانيين هما الـ **tactics** اللي بتحقق QA5: تخزين + إعادة محاولة، ونقل دائم، وID فريد لشيل التكرار.',
      ),
    },
    {
      level: 'apply',
      question: t('A start-up in 2025 copies Spotify’s 2008 P2P delivery “because constraint C5 says so”. What is the mistake?', 'start-up في 2025 نسخت توصيل الـ P2P بتاع Spotify في 2008 “لأن القيد C5 بيقول كده”. فين الغلطة؟'),
      options: [
        'C5 is a functional requirement, not a constraint',
        'P2P can never deliver audio',
        'C5 was time-bound: it held only while CDN bandwidth was expensive, so check whether it is still true for you',
        'Constraints must always be ignored by start-ups',
      ],
      answer: 2,
      explanation: t(
        'C5 described **2008** costs. When CDN prices fell and mobile dominated, it stopped applying and P2P was retired. A constraint must be re-checked in **your** context — not copied.',
        'C5 كان بيوصف تكاليف **2008**. لما أسعار الـ CDN نزلت والموبايل سيطر، بطّل ينطبق والـ P2P اتشال. القيد لازم يتراجع في **السياق بتاعك** — مش يتنسخ.',
      ),
    },
  ],

  'w6-estimation': [
    {
      level: 'recall',
      question: t('With 15 M peak streams at 160 kbps, what is the peak egress bandwidth?', 'لو عندك 15 M stream في الذروة بـ 160 kbps، الـ egress في الذروة كام؟'),
      options: ['≈ 2.4 Gbps', '≈ 240 Mbps', '≈ 24 Tbps', '≈ 2.4 Tbps'],
      answer: 3,
      explanation: t(
        '15 × 10⁶ × 160 × 10³ bit/s = 2.4 × 10¹² bit/s = **2.4 Tbps**. Losing a factor of 1000 (Gbps) is the classic unit slip.',
        '15 × 10⁶ × 160 × 10³ bit/s = 2.4 × 10¹² bit/s = **2.4 Tbps**. إنك تضيّع عامل 1000 (Gbps) ده الغلط الكلاسيكي في الوحدات.',
      ),
    },
    {
      level: 'understand',
      question: t('What kind of problem does the 2.4 Tbps number reveal?', 'رقم الـ 2.4 Tbps بيكشف مشكلة من أنهي نوع؟'),
      options: [
        'A compute problem, solved by adding more servers',
        'A bandwidth problem, solved by caching and moving bytes closer to listeners',
        'A storage problem, solved by a bigger database',
        'A consistency problem, solved by transactions',
      ],
      answer: 1,
      explanation: t(
        'The bottleneck is **bytes leaving the system**, not CPU. More servers in one data centre don’t widen the pipe — local caches, a CDN and (historically) P2P do.',
        'عنق الزجاجة هو **البايتات الطالعة من السيستم** مش الـ CPU. سيرفرات أكتر في data centre واحد مبتوسّعش الماسورة — الكاش المحلي والـ CDN و(زمان) الـ P2P هما اللي بيعملوا كده.',
      ),
    },
    {
      level: 'understand',
      question: t('Why does ≈ 700 K events/s at peak point to Messaging rather than synchronous REST calls?', 'ليه ≈ 700 ألف event/ثانية في الذروة بيشاور على Messaging مش نداءات REST متزامنة؟'),
      options: [
        'Synchronous calls at that rate would overload the backend and block clients; a buffer absorbs bursts asynchronously',
        'REST cannot send JSON',
        'Messaging is always faster for a single request',
        'Events must be encrypted and REST cannot be encrypted',
      ],
      answer: 0,
      explanation: t(
        'It is a **throughput** problem: buffering, batching and async sending level the load. A single message is not faster than a single REST call — the gain is decoupling and burst absorption.',
        'دي مشكلة **throughput**: التخزين والتجميع والإرسال غير المتزامن بيوزّعوا الحمل. الرسالة الواحدة مش أسرع من نداء REST واحد — المكسب هو الفصل وامتصاص الذروات.',
      ),
    },
    {
      level: 'apply',
      question: t('In Streamify’s utility tree, which set is the Architecturally Significant Requirements?', 'في الـ utility tree بتاع Streamify، أنهي مجموعة هي الـ ASRs؟'),
      options: ['QA1 · QA2 · QA7 · QA8', 'All of QA1–QA8', 'QA1 · QA3 · QA5 · QA6 + C1', 'QA7 only, because security is critical'],
      answer: 2,
      explanation: t(
        'QA1 (latency), QA3 (scale), QA5 (no event loss), QA6 (independent deploys) + C1 (licensing) shape the structure. QA7 is (H,L): critical but solved with known techniques. Marking **all** as ASRs means nothing is prioritised.',
        'QA1 (الـ latency) وQA3 (الحجم) وQA5 (مفيش event يضيع) وQA6 (deploy مستقل) + C1 (الترخيص) هما اللي بيشكّلوا الهيكل. وQA7 هو (H,L): حرج بس ليه حلول معروفة. ولو علّمت **الكل** ASRs يبقى مفيش أولوية.',
      ),
    },
    {
      level: 'apply',
      question: t('A scenario is ranked (H,L) in the utility tree. What should the architect do with it?', 'سيناريو مترتب (H,L) في الـ utility tree. المعماري يعمل بيه إيه؟'),
      options: [
        'Design it first, because it is the hardest',
        'Ignore it, because it is low priority',
        'Negotiate it away with the business',
        'Treat it as critical but solve it with known techniques; it rarely drives the structure',
      ],
      answer: 3,
      explanation: t(
        '(H,L) = high business importance, **low** technical difficulty — like QA7 encryption. It must be done, but standard techniques cover it. (H,H) is designed first; (M,H) is the negotiable one.',
        '(H,L) = أهمية عالية للبيزنس وصعوبة تقنية **قليلة** — زي تشفير QA7. لازم يتعمل، بس الطرق المعروفة بتغطيه. الـ (H,H) هو اللي بيتصمم الأول؛ والـ (M,H) هو اللي ينفع نتفاوض عليه.',
      ),
    },
  ],

  'w6-decomposition': [
    {
      level: 'recall',
      question: t('What does a C4 Level 1 (system context) diagram show?', 'رسم C4 Level 1 (system context) بيورّي إيه؟'),
      options: [
        'The classes inside each service',
        'The system as one box and who interacts with it',
        'The deployment of containers on servers',
        'The internal subsystems and how they connect',
      ],
      answer: 1,
      explanation: t(
        'Level 1 shows **who**, not **how**: one box plus people and external systems. The internal subsystems are Level 2 (containers).',
        'المستوى 1 بيورّي **مين** مش **إزاي**: صندوق واحد + الناس والسيستمات الخارجية. والـ subsystems الداخلية دي المستوى 2 (containers).',
      ),
    },
    {
      level: 'understand',
      question: t('Which criterion best explains separating S7 Audio Delivery from S10 Data Platform?', 'أنهي معيار بيشرح أحسن فصل S7 Audio Delivery عن S10 Data Platform؟'),
      options: [
        'They use different programming languages',
        'Data gravity: both live next to the data lake',
        'Different QA profiles: S7 is latency-critical, S10 is throughput-oriented',
        'They are in different technology layers',
      ],
      answer: 2,
      explanation: t(
        'S7 lives in **milliseconds**, S10 in **petabytes overnight** — one subsystem would compromise both. Splitting by language or technology layer is exactly the “bad decomposition” the lecture warns about.',
        'S7 عايش في **الميلي ثواني**، وS10 في **بيتابايتس طول الليل** — subsystem واحد هيتنازل في الاتنين. والتقسيم باللغة أو بطبقة التكنولوجيا هو بالظبط “التقسيم الوحش” اللي المحاضرة بتحذّر منه.',
      ),
    },
    {
      level: 'understand',
      question: t('In the C4 Level 2 view, how do audio bytes reach the client?', 'في الـ C4 Level 2، بايتات الصوت بتوصل للـ client إزاي؟'),
      options: [
        'Directly from S7 Audio Delivery (CDN), bypassing the API gateway',
        'Through the API gateway, like every other request',
        'Through the S9 event bus',
        'From S8 Content Ingestion on every play',
      ],
      answer: 0,
      explanation: t(
        'Three paths: control → gateway, **audio bytes → S7 directly**, events → S9. Routing 2.4 Tbps through the gateway would make it the bottleneck.',
        'تلات مسارات: التحكم ← الـ gateway، و**بايتات الصوت ← S7 على طول**، والـ events ← S9. لو عدّيت 2.4 Tbps على الـ gateway هيبقى هو عنق الزجاجة.',
      ),
    },
    {
      level: 'understand',
      question: t('Which criterion does Spotify’s squad model (each squad owns a service end-to-end) apply?', 'نموذج الـ squads في Spotify (كل squad مالك service من أولها لآخرها) بيطبّق أنهي معيار؟'),
      options: [
        'Information hiding',
        'Data gravity',
        'Different QA profiles',
        'Rate of change & team ownership (Conway’s Law)',
      ],
      answer: 3,
      explanation: t(
        'Conway’s Law: structure mirrors communication. Aligning services with squads lets each team deploy alone (QA6). Information hiding is about hiding likely-to-change decisions, not about teams.',
        'Conway’s Law: الهيكل بيشبه التواصل. لما الـ services تتماشى مع الـ squads كل فريق يقدر ينزّل لوحده (QA6). أما الـ information hiding فموضوعه إخفاء القرارات اللي ممكن تتغير، مش الفرق.',
      ),
    },
    {
      level: 'apply',
      question: t(
        'In a traceability matrix, one subsystem has a ● in almost every row. What should you conclude?',
        'في traceability matrix، فيه subsystem عنده ● في كل صف تقريبًا. تستنتج إيه؟',
      ),
      options: [
        'It is always a design error and must be split immediately',
        'Ask whether it is intentional; for Streamify’s client it is, because the client is an active participant',
        'The matrix is wrong, because each requirement may have only one owner',
        'Remove the other subsystems from those rows',
      ],
      answer: 1,
      explanation: t(
        'A busy column is a **question**, not an automatic error. S1 appears in 5 of 6 rows on purpose (cache, playback, DRM, event buffering) and is structured internally with layers. Requirements may have several owners.',
        'العمود المزحوم **سؤال** مش غلطة أوتوماتيك. S1 ظاهر في 5 من 6 صفوف عن قصد (كاش، تشغيل، DRM، تخزين events) ومتنظّم من جوّه بـ layers. والمتطلب ممكن يبقى ليه أكتر من صاحب.',
      ),
    },
  ],
}
