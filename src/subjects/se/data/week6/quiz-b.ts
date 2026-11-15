import type { QuizQuestion } from '../../types'
import { t } from '../helpers'

/** Quiz questions for Week 6 lessons 5–6 (elements; Client-Server and Layered). Ordered easy → hard. */
export const quizB: Record<string, QuizQuestion[]> = {
  'w6-elements': [
    {
      level: 'recall',
      question: t('An architecture is made of components, connectors, data stores, interfaces and…', 'الـ architecture متكوّنة من components وconnectors وdata stores وinterfaces و…'),
      options: [
        'the programming languages used',
        'the constraints on how they combine',
        'the team’s sprint plan',
        'the user-interface mock-ups',
      ],
      answer: 1,
      explanation: t(
        'Architecture = components + connectors + data stores + interfaces + **the constraints on how they combine** (“Cars Cross Streets In Cairo”). Languages and mock-ups are design details, not architectural elements.',
        'الـ Architecture = components + connectors + data stores + interfaces + **القيود على تركيبهم** (“Cars Cross Streets In Cairo”). اللغات والـ mock-ups تفاصيل تصميم، مش عناصر معمارية.',
      ),
    },
    {
      level: 'understand',
      question: t('In the “press play” sequence, which messages bypass the API Gateway?', 'في تسلسل “دوسة الـ play”، أنهي رسايل مبتعدّيش على الـ API Gateway؟'),
      options: [
        'The rights check with the Catalog (③–④)',
        'The resolve request (②)',
        'The request for the first audio bytes and their reply (⑦b–⑧)',
        'None — every message goes through the gateway for security',
      ],
      answer: 2,
      explanation: t(
        'Control (②–⑥) goes through the gateway, but **audio bytes go straight to the CDN**: ≈2.4 Tbps can’t pass through a gateway, and the bytes are encrypted and immutable, so the edge can serve them safely. Security stays central through the rights check and the key service.',
        'الـ control (②–⑥) بيعدّي على الـ gateway، بس **بايتات الصوت بتروح للـ CDN على طول**: حوالي 2.4 Tbps مينفعش يعدّوا من gateway، والبايتات متشفّرة ومبتتغيرش فالـ edge يقدر يقدّمها بأمان. والأمان بيفضل مركزي عن طريق فحص الحقوق والـ key service.',
      ),
    },
    {
      level: 'understand',
      question: t('Why does Streamify store user accounts and billing in a relational database but audio in object storage + CDN?', 'ليه Streamify بتخزّن الحسابات والفلوس في relational database والصوت في object storage + CDN؟'),
      options: [
        'Each store is chosen from the data’s characteristics: money needs transactions; audio is huge, immutable and read-heavy',
        'Relational databases are always faster than object storage',
        'Different teams prefer different tools, and that is reason enough',
        'Audio must be kept away from the database for licensing reasons only',
      ],
      answer: 0,
      explanation: t(
        '**Polyglot persistence**: choose the store from the data, not out of habit. Billing needs strong consistency (transactions); petabytes of immutable audio need cheap, durable, cacheable storage. Team preference alone is “justifying with fashion”.',
        '**Polyglot persistence**: اختار الـ store من طبيعة الداتا، مش بالعادة. الفلوس محتاجة consistency قوية (transactions)؛ والـ petabytes من الصوت اللي مبيتغيرش محتاجة تخزين رخيص ومضمون وينفع يتكاش. وتفضيل الفريق لوحده ده “تبرير بالموضة”.',
      ),
    },
    {
      level: 'understand',
      question: t('Which latency tactic does the sequence use at steps ⑦a + ⑦b?', 'أنهي تكتيك latency مستخدم في الخطوتين ⑦a + ⑦b؟'),
      options: [
        'Prefetching the next track',
        'Asynchronous logging',
        'Local cache first',
        'Fetching the decryption key and the first chunk in parallel',
      ],
      answer: 3,
      explanation: t(
        'Steps ⑦a (getKey) and ⑦b (GET range) are sent **in parallel**, so the wait is the slower of the two instead of their sum. Prefetching happens after ⑨, and cache-first is step ①.',
        'الخطوتين ⑦a (getKey) و⑦b (GET range) بيتبعتوا **بالتوازي**، فالانتظار بيبقى قد الأبطأ فيهم بدل مجموعهم. والـ prefetch بيحصل بعد ⑨، والكاش الأول هو الخطوة ①.',
      ),
    },
    {
      level: 'apply',
      question: t(
        'A team wants the Royalty job to read play counts directly from the Playlist Service’s database “to save an API”. Which derived constraint does this break, and what suffers?',
        'فريق عايز الـ Royalty job تقرا أعداد التشغيل من database الـ Playlist Service على طول “عشان نوفّر API”. ده بيكسر أنهي derived constraint، وإيه اللي هيتضرر؟',
      ),
      options: [
        '#1 (no synchronous dependency on events) — QA1 latency',
        '#2 (immutable, cacheable audio) — QA8 cost',
        '#3 (services own their data) — QA6 independent deployability',
        '#4 (durable channel for royalty events) — QA5 no event loss',
      ],
      answer: 2,
      explanation: t(
        'Reading another service’s tables creates a hidden coupling through the schema: the Playlist team can no longer change or deploy alone, so **QA6** suffers. (#4 is tempting because royalties are involved, but the problem here is shared data, not lost events.)',
        'القراية من جداول service تانية بتعمل ربط مستخبي عن طريق الـ schema: فريق الـ Playlist مبقاش يقدر يغيّر أو ينشر لوحده، فـ **QA6** بيتضرر. (#4 مغري عشان فيه royalties، بس المشكلة هنا داتا مشتركة، مش events ضايعة.)',
      ),
    },
  ],
  'w6-styles-core': [
    {
      level: 'recall',
      question: t('What is the “better question” when selecting architectural styles for a large system?', 'إيه “السؤال الأحسن” لما نختار architectural styles لسيستم كبير؟'),
      options: [
        'Which style fits each subsystem, given its dominant quality attributes?',
        'Which style does the market leader use?',
        'Which single style can cover the whole system?',
        'Which style does the team know best?',
      ],
      answer: 0,
      explanation: t(
        'Styles are chosen **per subsystem** from its dominant QAs, then combined. Asking for one style for everything (or copying a famous company) is the “wrong question”.',
        'الـ styles بتتختار **لكل subsystem** من الـ QAs المسيطرة عليه، وبعدين بتتجمّع. السؤال عن style واحد لكل حاجة (أو تقليد شركة مشهورة) هو “السؤال الغلط”.',
      ),
    },
    {
      level: 'understand',
      question: t('What are the four steps of the per-subsystem selection method, in order?', 'إيه الأربع خطوات بتوع طريقة الاختيار لكل subsystem، بالترتيب؟'),
      options: [
        'Pick a style → write code → measure → refactor',
        'List candidates → record an ADR → identify QAs → evaluate',
        'Identify the team → choose a framework → deploy → evaluate',
        'Identify dominant QAs → list candidate styles → evaluate against the ASRs → choose and record in an ADR',
      ],
      answer: 3,
      explanation: t(
        '“Don’t Let Everyone Rush”: **D**ominant QAs → **L**ist candidates → **E**valuate against the ASRs → **R**ecord rationale, trade-offs and rejected alternatives in an ADR. The second option has the right steps in the wrong order.',
        '“Don’t Let Everyone Rush”: الـ QAs المسيطرة ← المرشّحين ← التقييم قصاد الـ ASRs ← تسجيل السبب والـ trade-offs والبدائل المرفوضة في ADR. الاختيار التاني فيه نفس الخطوات بس بترتيب غلط.',
      ),
    },
    {
      level: 'understand',
      question: t('Why is CDN delivery treated as a specialised form of Client-Server, not a separate style?', 'ليه التوصيل من الـ CDN بيعتبر شكل متخصص من Client-Server، مش style منفصل؟'),
      options: [
        'Because CDNs are owned by third parties',
        'Because the client still sends requests and waits for responses; only the placement of replicated servers changes',
        'Because CDNs use peer-to-peer transfer between edge servers',
        'Because CDNs store mutable data that needs a central authority',
      ],
      answer: 1,
      explanation: t(
        'The roles and the connector are the same (request → response; the server doesn’t know clients in advance). The CDN adds a **caching/replication tactic** close to users. It works because audio is immutable — not because the CDN holds authority.',
        'الأدوار والـ connector هم هم (request ← response؛ والسيرفر مش عارف الـ clients مسبقًا). الـ CDN بيضيف **تكتيك caching/replication** قريب من اليوزرز. وده بينفع لأن الصوت مبيتغيرش — مش لأن الـ CDN ليه سلطة.',
      ),
    },
    {
      level: 'understand',
      question: t('In Streamify’s client, which layers change from one platform to another?', 'في الـ client بتاع Streamify، أنهي طبقات بتتغير من منصة للتانية؟'),
      options: [
        'Only the core services layer',
        'All four layers',
        'Only the top (presentation/UI) and bottom (platform abstraction/OS) layers',
        'None — the whole client is written once in C++',
      ],
      answer: 2,
      explanation: t(
        'Only the **UI** and **OS** layers change per platform; the **core** (playback, DRM, cache, logging) is written once and reused everywhere — that is how layering answers constraint C2 (many platforms).',
        'طبقتين الـ **UI** والـ **OS** بس بيتغيروا مع كل منصة؛ والـ **core** (التشغيل، الـ DRM، الكاش، الـ logging) بيتكتب مرة واحدة ويتعاد استخدامه في كل حتة — وده إزاي الـ layering بيجاوب على القيد C2 (منصات كتير).',
      ),
    },
    {
      level: 'apply',
      question: t(
        'In a design review someone asks: “For the new podcast service, should we use Layered or Client-Server?” What is the best reply?',
        'في مراجعة تصميم حد سأل: “للـ podcast service الجديدة، نستخدم Layered ولا Client-Server؟” إيه أحسن رد؟',
      ),
      options: [
        'Layered, because it is simpler to test',
        'Client-Server, because it scales horizontally',
        'Neither; Messaging is always better for new services',
        'Both: Client-Server for how clients talk to the running service, Layered for how its code is organised inside',
      ],
      answer: 3,
      explanation: t(
        'This is common mistake #4. Client-Server is a **runtime (C&C)** view and Layered a **module** view; they answer different questions and are **combined, not compared** — exactly like the Playlist Service.',
        'دي الغلطة الشائعة رقم 4. Client-Server ده **runtime (C&C)** view وLayered ده **module** view؛ بيجاوبوا على أسئلة مختلفة و**بيتجمّعوا، مش بيتقارنوا** — بالظبط زي الـ Playlist Service.',
      ),
    },
  ],
}
