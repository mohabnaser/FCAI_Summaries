import type { Lesson } from '../../types'
import { part, t } from '../helpers'

/** Deck pages 36–44: P2P (historic) and its retirement, Pipe-and-Filter for ingestion and recommendations, Messaging for event delivery. */
export const stylesFlow: Lesson = {
  id: 'w6-styles-flow',
  weekId: 'week-6',
  order: 7,
  title: 'Stage 4b: Peer-to-Peer, Pipe-and-Filter and Messaging',
  shortTitle: 'P2P, P&F, Messaging',
  slides: [36, 37, 38, 39, 40, 41, 42, 43, 44],
  minutes: 22,
  tldr: t(
    'Three more styles, each tied to a requirement. **Hybrid P2P** (2008 – ~2014) let listeners’ desktops deliver encrypted chunks to cut bandwidth cost (C5, QA8); it was **retired** when mobile took over and CDN costs fell — same QA1, different style. **Pipe-and-Filter** runs the **ingestion pipeline** and the **recommendation dataflow**: independent filters joined by **durable queues**. **Messaging (pub/sub)** is the backbone of **event delivery**: producers don’t know consumers, the bus absorbs ~700 K events/s, and **at-least-once + dedupe = effectively once**.',
    'تلات styles كمان، وكل واحد مربوط بمتطلب. الـ **Hybrid P2P** (2008 – حوالي 2014) خلّى أجهزة الديسكتوب بتاعة المستمعين توصّل chunks متشفّرة عشان تقلّل تكلفة الـ bandwidth (C5 وQA8)؛ واتلغى لما الموبايل كسب وتكلفة الـ CDN نزلت — نفس QA1 بس style مختلف. والـ **Pipe-and-Filter** شغّال في **pipeline الـ ingestion** و**الـ dataflow بتاع الترشيحات**: filters مستقلة متوصّلة بـ **queues دايمة (durable)**. والـ **Messaging (pub/sub)** هو العمود الفقري لـ **توصيل الـ events**: الـ producers مايعرفوش الـ consumers، والـ bus بيمتص ~700 ألف event في الثانية، و**at-least-once + dedupe = effectively once**.',
  ),
  blocks: [
    {
      kind: 'lead',
      text: t(
        'The last lesson covered the two "everyday" styles. This one covers the three that each solve **one unusual problem** from the estimates: bandwidth (P2P), bulk transformation (Pipe-and-Filter) and event volume (Messaging). For each, ask the same three questions: which requirement does it serve, what does it cost, and what was rejected?',
        'الدرس اللي فات غطّى الـ styles "اليومية". الدرس ده بيغطي التلاتة اللي كل واحد فيهم بيحل **مشكلة غير عادية واحدة** من الأرقام: الـ bandwidth (P2P)، والتحويل بالجملة (Pipe-and-Filter)، وحجم الـ events (Messaging). ولكل واحد اسأل نفس التلات أسئلة: بيخدم أنهي متطلب، وتمنه إيه، وإيه اللي اترفض؟',
      ),
    },

    part(t('Style 3 · Peer-to-Peer (historic, 2008 – ~2014)', 'Style 3 · Peer-to-Peer (تاريخي، 2008 – حوالي 2014)')),
    {
      kind: 'definition',
      term: 'Peer-to-Peer (P2P)',
      definition: t(
        'Every node is **both client and server**. Peers find each other and exchange resources **directly**, without a central server mediating every transfer.',
        'كل node بتبقى **client وserver في نفس الوقت**. الـ peers بيلاقوا بعض وبيتبادلوا الموارد **مباشرة**، من غير سيرفر مركزي يتوسّط في كل نقلة.',
      ),
      detail: t(
        'In Streamify: the original **desktop client** fetched audio chunks from **other listeners’ clients** *and* from the company’s servers.',
        'في Streamify: الـ **desktop client** الأصلي كان بيجيب chunks الصوت من **أجهزة مستمعين تانيين** *ومن* سيرفرات الشركة كمان.',
      ),
    },
    {
      kind: 'idea',
      title: 'Why P2P at all? Constraint C5',
      icon: 'money',
      tone: 'amber',
      text: t(
        'In 2008 the company was a **start-up** promising **instant play** across a huge catalog, and **bandwidth was expensive**. The ≈ **2.4 Tbps** peak-egress estimate shows why bandwidth dominated the cost. Users’ **upload** capacity was a free resource waiting to be used.',
        'في 2008 الشركة كانت **start-up** بتوعد بـ **تشغيل فوري** على كتالوج ضخم، والـ **bandwidth كانت غالية**. ورقم الـ ≈ **2.4 Tbps** في وقت الذروة بيوضّح ليه الـ bandwidth كانت أكبر تكلفة. وسعة الـ **upload** عند المستخدمين كانت مورد ببلاش مستني حد يستخدمه.',
      ),
      analogy: t(
        'A neighbourhood book swap: instead of everyone going to the one library downtown, you borrow the book from the neighbour who already has it — the library is only for the first copy and when no neighbour is home.',
        'زي تبادل الكتب في الحتة: بدل ما الكل يروح المكتبة الوحيدة في وسط البلد، تستلف الكتاب من الجار اللي عنده — والمكتبة بس للنسخة الأولى ولما مفيش جار موجود.',
      ),
    },
    {
      kind: 'diagram',
      id: 'w6-p2p-hybrid',
      title: t('How the hybrid worked', 'الـ hybrid كان شغّال إزاي'),
      caption: t(
        'The servers keep **authority** (auth, rights, keys) and give the **first chunk**; peers that already cache the track supply the later chunks; the servers are always the **fallback**.',
        'السيرفرات بتفضل ماسكة **السلطة** (auth وحقوق ومفاتيح) وبتدّي **أول chunk**؛ والـ peers اللي عندهم التراك في الـ cache بيدّوا الـ chunks اللي بعد كده؛ والسيرفرات دايمًا هي **الـ fallback**.',
      ),
    },
    {
      kind: 'flow',
      title: t('Five mechanisms of the hybrid (Kreitz & Niemelä, IEEE P2P 2010)', 'خمس آليات للـ hybrid (Kreitz & Niemelä، IEEE P2P 2010)'),
      steps: [
        { icon: 'zap', label: '1 · First chunk from the server', tone: 'violet', detail: t('A fast start → protects **QA1** (≤ 250 ms).', 'بداية سريعة ← بتحمي **QA1** (≤ 250 ms).') },
        { icon: 'search', label: '2 · In parallel, ask who has it', tone: 'blue', detail: t('Ask the **tracker + neighbours** which peers hold the track.', 'اسأل الـ **tracker + الجيران** مين عنده التراك.') },
        { icon: 'network', label: '3 · Later chunks from peers', tone: 'teal', detail: t('The server is the **fallback** if peers are slow → protects **QA2** (no stutter).', 'والسيرفر هو الـ **fallback** لو الـ peers بطيئين ← بيحمي **QA2** (من غير تقطيع).') },
        { icon: 'lock', label: '4 · Audio is encrypted', tone: 'rose', detail: t('Peers relay **opaque bytes** they cannot play → **C1, QA7**.', 'الـ peers بينقلوا **bytes مقفولة** مايقدروش يشغّلوها ← **C1 وQA7**.') },
        { icon: 'gauge', label: '5 · Reported results', tone: 'amber', detail: t('Most plays from **local cache**, a large share from **peers**, only **≈ 1/10 from servers**; median latency **≈ ¼ second**.', 'أغلب التشغيلات من الـ **cache المحلي**، وجزء كبير من الـ **peers**، وبس **≈ 1/10 من السيرفرات**؛ والـ latency المتوسطة **≈ ربع ثانية**.') },
      ],
    },
    {
      kind: 'table',
      caption: t('Why P2P fit — at the time', 'ليه الـ P2P كان مناسب — وقتها'),
      headers: ['Driver', 'Why P2P fit'],
      rows: [
        [t('QA8 / C5 Cost'), t('Users’ **upload bandwidth** took on much of the delivery load.', 'الـ **upload bandwidth** بتاعة المستخدمين شالت جزء كبير من حمل التوصيل.')],
        [t('QA3 Scalability'), t('Capacity **grows with users**: more listeners = more sources (**self-scaling**).', 'السعة **بتكبر مع المستخدمين**: مستمعين أكتر = مصادر أكتر (**self-scaling**).')],
        [t('Popularity skew'), t('Hot tracks are cached by many peers, so they are **naturally replicated**.', 'التراكات المشهورة متخزنة عند peers كتير، فهي **متكررة لوحدها طبيعيًا**.')],
      ],
    },
    {
      kind: 'callout',
      tone: 'key',
      title: t('Hybrid, not pure P2P', 'Hybrid، مش P2P صافي'),
      body: t(
        'Pure P2P can’t enforce **licensing, auth or royalties** — there is nobody trusted to say "no". So the servers kept the authority and peers only moved encrypted bytes. **Pure styles are rare** in real systems.',
        'الـ P2P الصافي مايقدرش يفرض **الترخيص ولا الـ auth ولا الـ royalties** — مفيش حد موثوق يقول "لأ". فالسيرفرات فضلت ماسكة السلطة والـ peers بس بينقلوا bytes متشفّرة. **الـ styles الصافية نادرة** في الأنظمة الحقيقية.',
      ),
    },

    part(t('Why P2P was retired (~2014): an evolution lesson', 'ليه الـ P2P اتلغى (حوالي 2014): درس في التطور')),
    {
      kind: 'table',
      caption: t('What changed, and what it did to the architecture', 'إيه اللي اتغير، وعمل إيه في الـ architecture'),
      headers: ['Changed factor', 'Effect on the architecture'],
      rows: [
        [t('Mobile became dominant'), t('Phones make **poor peers** (battery, data caps, NAT, background limits). They never took part in P2P anyway.', 'الموبايلات **peers وحشة** (بطارية، باقات داتا، NAT، قيود الـ background). وأصلًا عمرها ما شاركت في الـ P2P.')],
        [t('CDN & server bandwidth costs dropped'), t('Cost driver **C5 got weaker**, so the main reason for P2P weakened.', 'دافع التكلفة **C5 ضعف**، فالسبب الأساسي للـ P2P ضعف.')],
        [t('The company grew'), t('It could afford its own and third-party delivery infrastructure.', 'بقت تقدر تتحمّل بنية توصيل خاصة بيها ومن طرف تالت.')],
        [t('Complexity & operational risk'), t('P2P is **harder to debug and monitor**, and using users’ resources caused user concerns.', 'الـ P2P **أصعب في الـ debugging والمراقبة**، واستخدام موارد المستخدمين عمل قلق عندهم.')],
        [t('More predictable QoS'), t('A CDN gives **controllable latency** and is simpler to reason about for availability.', 'الـ CDN بيدّي **latency تقدر تتحكم فيها** وأسهل في التفكير بخصوص الـ availability.')],
      ],
    },
    {
      kind: 'memorize',
      label: 'Key lesson — evolution',
      text: 'The same requirement (QA1, instant play) was met by different styles at different times, because the constraints and context changed.',
      note: t(
        'Recorded as ADRs: **ADR-001** (hybrid P2P, 2008) → *Superseded by* → **ADR-004** (CDN delivery, ~2014). Client caching and prefetching were **kept**.',
        'اتسجّل كـ ADRs: **ADR-001** (hybrid P2P، 2008) ← *اتستبدل بـ* ← **ADR-004** (توصيل بالـ CDN، حوالي 2014). والـ caching والـ prefetching في الـ client **فضلوا زي ما هم**.',
      ),
    },
    {
      kind: 'hook',
      title: t('Why P2P left — "MC-GRiP"', 'ليه الـ P2P مشي — "MC-GRiP"'),
      phrase: 'MC-GRiP',
      letters: [
        { letter: 'M', word: 'Mobile dominant' },
        { letter: 'C', word: 'Cost (CDN) dropped' },
        { letter: 'G', word: 'Grew (company)' },
        { letter: 'R', word: 'Risk & complexity' },
        { letter: 'P', word: 'Predictable QoS' },
      ],
      body: t('The constraint that justified P2P (C5) lost its grip.', 'الـ constraint اللي كان مبرر الـ P2P (C5) فقد قبضته.'),
    },

    part(t('Style 4 · Pipe-and-Filter', 'Style 4 · Pipe-and-Filter')),
    {
      kind: 'definition',
      term: 'Pipe-and-Filter',
      definition: t(
        'Independent **filters** transform data and pass results through **pipes** to the next filter. Filters **don’t share state** and **don’t know their neighbours**.',
        '**Filters** مستقلة بتحوّل الداتا وتعدّي النتيجة عبر **pipes** للـ filter اللي بعده. والـ filters **مابتشاركش state** و**ماتعرفش جيرانها**.',
      ),
      detail: t(
        'This is the **Ingestion Pipeline** element from the component catalog and **FR7** (distributors ingest audio + metadata). Its responsibility column already read like a chain of arrows: validate → transcode → normalise → fingerprint → encrypt → publish.',
        'ده عنصر الـ **Ingestion Pipeline** من الـ component catalog و**FR7** (الموزعين بيرفعوا صوت + metadata). وعمود المسؤولية بتاعه كان أصلًا شبه سلسلة أسهم: validate ← transcode ← normalise ← fingerprint ← encrypt ← publish.',
      ),
    },
    {
      kind: 'diagram',
      id: 'w6-ingestion',
      title: t('(a) The content-ingestion pipeline (S8)', '(a) الـ pipeline بتاع استقبال المحتوى (S8)'),
      caption: t(
        'Eight filters, two rows. The **Store** filter writes to object storage; **Publish** tells the catalog, the CDN warm-up and the search index that a new track exists.',
        'تمن filters على صفّين. الـ filter بتاع **Store** بيكتب في الـ object storage؛ والـ **Publish** بيبلّغ الكتالوج والـ CDN warm-up والـ search index إن فيه تراك جديد.',
      ),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: t('Pipes are durable queues, not in-memory streams', 'الـ pipes هنا queues دايمة، مش streams في الذاكرة'),
      body: t(
        'A crashed transcoder **resumes from its input** queue. Nothing upstream is redone. Durable pipes also give retries and back-pressure.',
        'لو الـ transcoder وقع **بيكمّل من الـ queue اللي داخلة له**. ومفيش حاجة قبله بتتعاد. والـ pipes الدايمة كمان بتدّي retries وback-pressure.',
      ),
    },
    {
      kind: 'diagram',
      id: 'w6-recs-dataflow',
      title: t('(b) The recommendation dataflow (a weekly personalised playlist)', '(b) الـ dataflow بتاع الترشيحات (playlist أسبوعية شخصية)'),
      caption: t(
        'Three input branches (plays, audio, playlists) → **join features** → candidate generation → ranking → filter → write one playlist per user.',
        'تلات فروع داخلة (تشغيلات، صوت، playlists) ← **join features** ← توليد مرشّحين ← ترتيب ← فلترة ← كتابة playlist لكل مستخدم.',
      ),
    },
    {
      kind: 'cards',
      columns: 3,
      items: [
        { icon: 'wrench', title: 'In practice', tone: 'blue', body: t('Built with frameworks like **Apache Beam / Google Dataflow**. Spotify open-sourced **Scio** (Scala API for Beam) and **Luigi** (workflow orchestrator).', 'بيتبني بـ frameworks زي **Apache Beam / Google Dataflow**. وSpotify نشرت open-source **Scio** (Scala API لـ Beam) و**Luigi** (منظّم workflows).') },
        { icon: 'repeat', title: 'Filter reuse', tone: 'teal', body: t('"**dedupe**" and "**rights-filter**" appear in **both** ingestion and recommendations. Write them once, reuse them across pipelines.', 'الـ "**dedupe**" والـ "**rights-filter**" موجودين في الـ ingestion **وفي** الترشيحات. اكتبهم مرة واستخدمهم في كذا pipeline.') },
        { icon: 'coins', title: 'S12 royalties too', tone: 'amber', body: t('Royalty batch processing: events in → de-duplicate → aggregate per rights holder → reports.', 'معالجة الـ royalties بالـ batch: events داخلة ← إزالة التكرار ← تجميع لكل صاحب حقوق ← تقارير.') },
      ],
    },
    {
      kind: 'table',
      caption: t('Why Pipe-and-Filter fits — justification', 'ليه الـ Pipe-and-Filter مناسب — المبررات'),
      headers: ['Requirement', 'How Pipe-and-Filter satisfies it'],
      rows: [
        [t('Throughput (TBs of content/events)'), t('Filters run **in parallel** and scale **independently** (add transcoders only).', 'الـ filters بتشتغل **بالتوازي** وبتكبر **كل واحد لوحده** (زوّد transcoders بس).')],
        [t('QA6 Extensibility'), t('New codec / ML feature = **insert a filter**. Other stages stay unchanged.', 'codec جديد / feature ML جديدة = **حط filter**. والمراحل التانية زي ما هي.')],
        [t('Reuse'), t('"dedupe" and "rights-filter" are reused across pipelines.', 'الـ "dedupe" والـ "rights-filter" بيتعاد استخدامهم في كذا pipeline.')],
        [t('Testability'), t('Each filter is a pure-ish transformation, tested in isolation.', 'كل filter تحويل شبه pure، بيتختبر لوحده.')],
        [t('Recoverability'), t('Durable pipes: a failed stage **re-runs from its input**.', 'pipes دايمة: المرحلة اللي فشلت **بتعيد من الـ input بتاعها**.')],
      ],
    },
    {
      kind: 'table',
      caption: t('Trade-offs and mitigations', 'الـ trade-offs وإزاي بنخففها'),
      headers: ['Weakness', 'Mitigation'],
      rows: [
        [t('Latency builds up across stages'), t('**Never** use it for "press play" (interactive).', '**عمرك** ما تستخدمه لـ "press play" (حاجة تفاعلية).')],
        [t('Data-format coupling'), t('Schemas (Avro / Protobuf) + versioning.', 'Schemas (Avro / Protobuf) + versioning.')],
        [t('Errors across stages'), t('Dead-letter queues + idempotent filters.', 'Dead-letter queues + filters تبقى idempotent.')],
        [t('Serialisation overhead'), t('Accepted for batch / bulk work.', 'مقبول في شغل الـ batch والجملة.')],
      ],
    },
    {
      kind: 'callout',
      tone: 'warning',
      title: t('Rejected: one monolithic "ingest service"', 'مرفوض: "ingest service" واحدة monolithic'),
      body: t(
        'A new codec would mean **redeploying everything**, and a slow transcoder would **block validation**. Different stages have very different resource profiles (transcoding is CPU-heavy) — one box forces one compromise.',
        'أي codec جديد هيعني **إعادة deploy لكل حاجة**، وtranscoder بطيء هي**وقّف الـ validation**. والمراحل المختلفة احتياجها للموارد مختلف جدًا (الـ transcoding تقيل على الـ CPU) — صندوق واحد بيفرض حل وسط واحد.',
      ),
    },

    part(t('Style 5 · Messaging (publish/subscribe, event-driven)', 'Style 5 · Messaging (publish/subscribe، event-driven)')),
    {
      kind: 'definition',
      term: 'Messaging (Pub/Sub)',
      definition: t(
        'Components communicate by sending **messages through an intermediary** (broker / bus). **Producers don’t know consumers.**',
        'الـ components بتتواصل بإنها تبعت **رسايل عن طريق وسيط** (broker / bus). **الـ producers مايعرفوش الـ consumers.**',
      ),
      detail: t(
        'Decoupled in **time** (async), **space** (no addressing) and **synchronisation** (no blocking).',
        'منفصلين في **الوقت** (async)، و**المكان** (مفيش عنونة)، و**التزامن** (مفيش blocking).',
      ),
    },
    {
      kind: 'hook',
      title: t('Three decouplings — "TSS"', 'تلات أنواع فصل — "TSS"'),
      phrase: 'T-S-S',
      letters: [
        { letter: 'T', word: 'Time — async' },
        { letter: 'S', word: 'Space — no addressing' },
        { letter: 'S', word: 'Synchronisation — no blocking' },
      ],
    },
    {
      kind: 'diagram',
      id: 'w6-event-bus',
      title: t('The backbone of Event Delivery (S9)', 'العمود الفقري لتوصيل الـ events (S9)'),
      caption: t(
        'Four producers, four topics, several consumers per topic. A new consumer just **subscribes** — no producer changes.',
        'أربع producers، أربع topics، وكذا consumer لكل topic. أي consumer جديد بس **يعمل subscribe** — من غير ما أي producer يتغير.',
      ),
    },
    {
      kind: 'callout',
      tone: 'note',
      title: t('Real-world anchor', 'مثال من الواقع'),
      body: t(
        'Spotify Engineering blog (2016): migration from **Kafka** to **Google Cloud Pub/Sub** for reliable delivery of **royalty-relevant events**.',
        'مدونة Spotify Engineering (2016): انتقال من **Kafka** لـ **Google Cloud Pub/Sub** عشان توصيل موثوق للـ **events اللي ليها علاقة بالـ royalties**.',
      ),
    },
    {
      kind: 'table',
      caption: t('Why Messaging fits — every row maps to a requirement', 'ليه الـ Messaging مناسب — كل صف مربوط بمتطلب'),
      headers: ['Requirement', 'How Messaging satisfies it'],
      rows: [
        [t('~700 K events/s peak'), t('The broker **absorbs bursts** (buffering, load levelling). Consumers process at their own pace.', 'الـ broker **بيمتص الموجات** (buffering وload levelling). والـ consumers بيعالجوا على سرعتهم.')],
        [t('QA5 No loss of royalty events'), t('Durable topics · **at-least-once** delivery · client-side retry buffers · idempotent consumers / dedupe by event ID.', 'Topics دايمة · توصيل **at-least-once** · retry buffers في الـ client · consumers idempotent / dedupe بالـ event ID.')],
        [t('QA1 Latency'), t('Clients **fire and forget**. Telemetry never blocks playback (derived constraint #1).', 'الـ clients **بتبعت وتمشي**. والـ telemetry عمرها ما توقّف التشغيل (derived constraint رقم 1).')],
        [t('QA6 Modifiability'), t('New consumers (e.g., a new analytics team) **subscribe without changing producers**.', 'consumers جداد (زي فريق analytics جديد) **بيعملوا subscribe من غير ما الـ producers يتغيروا**.')],
        [t('QA4 Availability'), t('If royalty processing goes down, events **wait in the bus**. Producers are unaffected.', 'لو معالجة الـ royalties وقعت، الـ events **بتستنى في الـ bus**. والـ producers مش بيتأثروا.')],
        [t('Reprocessing'), t('**Retention + replay** allow recomputation after a bug fix in a consumer.', '**الـ retention + الـ replay** بيسمحوا بإعادة الحساب بعد إصلاح bug في consumer.')],
      ],
    },
    {
      kind: 'memorize',
      label: 'Effectively once',
      text: 'At-least-once + dedupe = effectively once. The bus guarantees no loss; the consumer (Royalty Aggregator) removes duplicates.',
      note: t(
        '**3 of the 4 QA ASRs** (QA1, QA5, QA6) are served by this one style. That is why S9 is architecturally significant even though users never see it.',
        '**3 من الـ 4 QA ASRs** (QA1 وQA5 وQA6) بيخدمهم الـ style ده لوحده. وده سبب إن S9 مهم معماريًا مع إن المستخدمين عمرهم ما بيشوفوه.',
      ),
    },
    {
      kind: 'table',
      caption: t('Messaging trade-offs — what decoupling costs', 'الـ trade-offs بتاعة الـ Messaging — الفصل بيكلّف إيه'),
      headers: ['Weakness', 'Mitigation in Streamify'],
      rows: [
        [t('Eventual consistency: consumers lag behind'), t('Acceptable for analytics & royalties (daily). **Not used** where read-your-writes matters.', 'مقبول للـ analytics والـ royalties (يومي). **مش مستخدم** في الأماكن اللي محتاجة read-your-writes.')],
        [t('Duplicate delivery (at-least-once)'), t('Unique event IDs + idempotent processing / dedupe filter.', 'event IDs فريدة + معالجة idempotent / dedupe filter.')],
        [t('Ordering only per partition'), t('Partition by user ID or track ID where order matters.', 'اعمل partition بالـ user ID أو الـ track ID في الأماكن اللي الترتيب فيها مهم.')],
        [t('Harder to trace end to end'), t('Correlation IDs, distributed tracing, schema registry.', 'Correlation IDs وdistributed tracing وschema registry.')],
        [t('Broker is critical infrastructure'), t('Managed, replicated broker, multi-zone.', 'Broker managed ومتكرر، على كذا zone.')],
      ],
    },
    {
      kind: 'callout',
      tone: 'warning',
      title: t('Rejected: clients calling a synchronous POST /royalty/play', 'مرفوض: الـ clients تنادي POST /royalty/play بشكل متزامن'),
      body: t(
        'That is **temporal coupling**: if the royalty service is down, events are **lost** or playback **slows down** — violating **QA1 and QA5** at once.',
        'ده **temporal coupling**: لو خدمة الـ royalties واقعة، الـ events **بتضيع** أو التشغيل **بيبطّأ** — وده بيكسر **QA1 وQA5** مع بعض.',
      ),
    },
    {
      kind: 'practice',
      stage: 'Think about it',
      title: 'Pipe-and-Filter and Messaging both use queues. What conceptually distinguishes them?',
      task: t(
        'Both styles put queues between components. Write two or three sentences on what makes them **different styles**, not just two names for "queues".',
        'الاتنين بيحطوا queues بين الـ components. اكتب جملتين أو تلاتة عن إيه اللي بيخليهم **styles مختلفة**، مش مجرد اسمين لـ "queues".',
      ),
      hints: [
        t('Ask: who decides where the data goes next — the topology, or the receiver?', 'اسأل: مين اللي بيقرر الداتا تروح فين بعد كده — الـ topology ولا المستقبل؟'),
        t('Ask: does the data get *transformed* on the way, or is it a *fact* announced to whoever cares?', 'اسأل: الداتا *بتتحوّل* في السكة، ولا هي *حقيقة* بتتعلن لأي حد يهمه؟'),
      ],
      answer: [
        {
          kind: 'versus',
          left: { title: 'Pipe-and-Filter', icon: 'workflow', tone: 'violet' },
          right: { title: 'Messaging (pub/sub)', icon: 'megaphone', tone: 'rose' },
          rows: [
            { aspect: 'Purpose', left: t('**Transform** data step by step toward one result.', '**تحويل** الداتا خطوة خطوة لحد نتيجة واحدة.'), right: t('**Distribute facts** (events) to whoever is interested.', '**توزيع حقايق** (events) لأي حد مهتم.') },
            { aspect: 'Topology', left: t('A **fixed chain** (or graph) designed up front; each filter has one next stage.', '**سلسلة ثابتة** (أو graph) متصممة من الأول؛ وكل filter ليه مرحلة واحدة بعده.'), right: t('**Open fan-out**: any number of consumers subscribe later without the producer knowing.', '**توزيع مفتوح**: أي عدد من الـ consumers يعملوا subscribe بعدين من غير ما الـ producer يعرف.') },
            { aspect: 'Output', left: t('The data **changes shape** at every stage.', 'الداتا **شكلها بيتغير** في كل مرحلة.'), right: t('The message is the **same fact** for every consumer.', 'الرسالة هي **نفس الحقيقة** لكل consumer.') },
            { aspect: 'Queue role', left: t('Pipe = a buffer **between two known stages**.', 'الـ pipe = buffer **بين مرحلتين معروفين**.'), right: t('Topic = a **meeting point** that decouples time, space and synchronisation.', 'الـ topic = **نقطة لقاء** بتفصل الوقت والمكان والتزامن.') },
          ],
          verdict: t(
            'In Streamify they **work together**: Messaging delivers play events; Pipe-and-Filter jobs (royalties, recommendations) **consume** them and transform them.',
            'في Streamify هما **بيشتغلوا مع بعض**: الـ Messaging بيوصّل الـ play events؛ والـ jobs بتاعة Pipe-and-Filter (الـ royalties والترشيحات) **بتستهلكها** وتحوّلها.',
          ),
        },
      ],
    },
    {
      kind: 'myths',
      items: [
        { myth: t('"At-least-once means we will count some plays twice."', '"At-least-once معناها إننا هنعدّ تشغيلات مرتين."'), fact: t('Only if consumers are naive. A **unique event ID** + an idempotent consumer turns it into effectively once.', 'بس لو الـ consumers ساذجة. **event ID فريد** + consumer idempotent بيخليها effectively once.') },
        { myth: t('"P2P failed, so it was a bad decision."', '"الـ P2P فشل، يبقى كان قرار وحش."'), fact: t('It was **right for 2008**. It was retired because the context changed — that is evolution, not a mistake.', 'كان **صح في 2008**. واتلغى لأن السياق اتغير — ده تطور، مش غلطة.') },
        { myth: t('"Pipe-and-Filter is fine anywhere data flows."', '"الـ Pipe-and-Filter ينفع في أي مكان فيه داتا ماشية."'), fact: t('Latency adds up across stages — fine for ingestion (minutes), wrong for "press play" (250 ms).', 'الـ latency بتتجمع عبر المراحل — كويس للـ ingestion (دقايق)، وغلط لـ "press play" (250 ms).') },
      ],
    },
  ],
  keyTerms: [
    { term: 'Hybrid P2P', definition: t('Peers exchange encrypted chunks directly while servers keep authority, give the first chunk and act as fallback.', 'الـ peers بيتبادلوا chunks متشفّرة مباشرة والسيرفرات ماسكة السلطة وبتدّي أول chunk وبتبقى الـ fallback.') },
    { term: 'Self-scaling', definition: t('In P2P, capacity grows with users: every new listener is also a new source.', 'في الـ P2P السعة بتكبر مع المستخدمين: كل مستمع جديد هو مصدر جديد كمان.') },
    { term: 'Superseded (ADR status)', definition: t('A decision replaced by a newer ADR, kept for history (ADR-001 → ADR-004).', 'قرار اتستبدل بـ ADR أحدث، ومتساب للتاريخ (ADR-001 ← ADR-004).') },
    { term: 'Filter / pipe', definition: t('A filter is an independent, stateless transformation; a pipe carries its output to the next filter — here, a durable queue.', 'الـ filter تحويل مستقل من غير state؛ والـ pipe بيوصّل ناتجه للـ filter اللي بعده — وهنا بيبقى durable queue.') },
    { term: 'Dead-letter queue', definition: t('Where messages that keep failing are parked so the pipeline can continue.', 'المكان اللي الرسايل اللي بتفشل باستمرار بتتركن فيه عشان الـ pipeline يكمّل.') },
    { term: 'Publish/subscribe', definition: t('Producers publish to topics on a broker; consumers subscribe; neither knows the other.', 'الـ producers بينشروا على topics في broker؛ والـ consumers بيعملوا subscribe؛ ومحدش فيهم يعرف التاني.') },
    { term: 'At-least-once + dedupe', definition: t('The bus never loses a message (may duplicate); consumers drop duplicates by event ID — effectively once.', 'الـ bus عمره ما يضيّع رسالة (ممكن يكررها)؛ والـ consumers بيشيلوا التكرار بالـ event ID — effectively once.') },
    { term: 'Temporal coupling', definition: t('Two components must be up at the same time for a call to succeed — what synchronous royalty calls would create.', 'مكوّنين لازم يبقوا شغالين في نفس الوقت عشان النداء ينجح — وده اللي نداءات الـ royalties المتزامنة كانت هتعمله.') },
  ],
  recap: [
    t('Hybrid P2P (2008): first chunk from servers, later chunks from peers, encrypted audio, servers keep authority. It fit C5/QA8 cost and QA3 self-scaling.', 'الـ Hybrid P2P (2008): أول chunk من السيرفرات، والباقي من الـ peers، والصوت متشفّر، والسيرفرات ماسكة السلطة. ناسب تكلفة C5/QA8 والـ self-scaling بتاع QA3.'),
    t('Retired ~2014 (mobile, cheaper CDN, growth, complexity, predictable QoS): same QA1, new style — ADR-001 superseded by ADR-004.', 'اتلغى حوالي 2014 (موبايل، CDN أرخص، نمو، تعقيد، QoS متوقعة): نفس QA1 بـ style جديد — ADR-001 اتستبدل بـ ADR-004.'),
    t('Pipe-and-Filter: ingestion and recommendations; durable pipes, independent scaling, reusable filters; never for interactive paths.', 'الـ Pipe-and-Filter: الـ ingestion والترشيحات؛ pipes دايمة، وscaling مستقل، وfilters بتتعاد؛ وعمره ما يكون للمسارات التفاعلية.'),
    t('Messaging: decoupled in time, space, synchronisation; absorbs 700 K events/s; serves QA1, QA5, QA6; at-least-once + dedupe = effectively once.', 'الـ Messaging: فصل في الوقت والمكان والتزامن؛ بيمتص 700 ألف event/ثانية؛ بيخدم QA1 وQA5 وQA6؛ و at-least-once + dedupe = effectively once.'),
    t('Rejected alternatives: pure P2P (no authority), monolithic ingest service, synchronous POST /royalty/play (temporal coupling).', 'البدائل المرفوضة: P2P صافي (مفيش سلطة)، وingest service واحدة monolithic، وPOST /royalty/play متزامن (temporal coupling).'),
  ],
}
