import type { Lesson } from '../../types'
import { part, t } from '../helpers'

/** Slides 21–28: Stage 3 — components, connectors, the client runtime, data stores, "press play", latency tactics, derived constraints. */
export const elements: Lesson = {
  id: 'w6-elements',
  weekId: 'week-6',
  order: 5,
  title: 'Stage 3 · Architectural Elements: From Boxes to "Press Play"',
  shortTitle: 'Stage 3 · Elements',
  slides: [21, 22, 23, 24, 25, 26, 27, 28],
  minutes: 22,
  tldr: t(
    'An architecture is **components + connectors + data stores + interfaces + the constraints on how they combine**. Streamify’s elements are catalogued with their responsibility and **provided/required interfaces**; the **connectors** (sync REST/gRPC, HTTP range requests, peer protocol, pub/sub bus, pipes, server push) are first-class — *choosing a connector is often choosing a style*. Each data type gets its own store (**polyglot persistence**) and **services own their data**. Tracing **“user presses play”** (≈10 messages, 250 ms budget) shows two paths — **control through the gateway, audio bytes straight from the CDN** — and an **asynchronous** log step. The result is four **derived constraints** that Stage 4 must respect.',
    'الـ architecture هي **components + connectors + data stores + interfaces + القيود على تركيبهم مع بعض**. عناصر Streamify متسجّلة بمسؤوليتها و**الـ interfaces اللي بتقدّمها واللي محتاجاها**؛ والـ **connectors** (REST/gRPC متزامن، HTTP range requests، بروتوكول الـ peers، bus بـ pub/sub، pipes، server push) عناصر أساسية — *اختيار الـ connector غالبًا هو اختيار الـ style*. كل نوع داتا بياخد الـ store بتاعه (**polyglot persistence**) و**كل service مالكة الداتا بتاعتها**. ولما نتتبّع **“اليوزر داس play”** (حوالي 10 رسايل، وميزانية 250 ms) بيبان مسارين — **الـ control بيعدّي على الـ gateway، وبايتات الصوت جاية من الـ CDN على طول** — وخطوة logging **غير متزامنة**. والنتيجة أربع **derived constraints** لازم المرحلة 4 تحترمهم.',
  ),
  blocks: [
    {
      kind: 'lead',
      text: t(
        'Stage 2 drew the big boxes (S1–S12). Stage 3 opens them: which **components** live inside, which **interfaces** they offer and need, which **connectors** join them, where the **data** sits — and then it checks the design by walking through the single most important interaction: pressing play.',
        'المرحلة 2 رسمت الصناديق الكبيرة (S1–S12). المرحلة 3 بتفتحهم: أنهي **components** جوّاهم، وأنهي **interfaces** بيقدّموها ومحتاجينها، وأنهي **connectors** بتربطهم، والـ **داتا** قاعدة فين — وبعدين بتختبر التصميم بإنها تمشي خطوة خطوة في أهم تفاعل في السيستم: دوسة الـ play.',
      ),
    },

    part(t('What an architecture is made of', 'الـ architecture متكوّنة من إيه')),
    {
      kind: 'memorize',
      label: 'Definition — architectural elements',
      text: 'An architecture = components + connectors + data stores + interfaces + the constraints on how they combine.',
    },
    {
      kind: 'hook',
      title: t('Five ingredients of an architecture', 'خمس مكوّنات لأي architecture'),
      phrase: 'Cars Cross Streets In Cairo',
      letters: [
        { letter: 'C', word: 'Components' },
        { letter: 'C', word: 'Connectors' },
        { letter: 'S', word: 'data Stores' },
        { letter: 'I', word: 'Interfaces' },
        { letter: 'C', word: 'Constraints' },
      ],
      body: t(
        'The cars are the components, the streets are the connectors, the garages are the data stores, the traffic signs are the interfaces, and the traffic laws are the constraints. Without the streets, the cars go nowhere.',
        'العربيات هي الـ components، والشوارع هي الـ connectors، والجراجات هي الـ data stores، وإشارات المرور هي الـ interfaces، وقوانين المرور هي الـ constraints. ومن غير الشوارع، العربيات مش هتروح في حتة.',
      ),
    },
    {
      kind: 'cards',
      title: t('Provided vs required interfaces', 'الـ interface اللي بتقدّمها مقابل اللي محتاجاها'),
      columns: 2,
      items: [
        {
          icon: 'package',
          title: 'Provided interface',
          tone: 'teal',
          tag: 'WHAT I OFFER',
          body: t('The operations a component offers to others, e.g. the Playback Engine provides `play(trackId)` and `seek(ms)`.', 'العمليات اللي الـ component بيقدّمها للباقيين، زي إن الـ Playback Engine بيقدّم `play(trackId)` و`seek(ms)`.'),
        },
        {
          icon: 'puzzle',
          title: 'Required interface',
          tone: 'amber',
          tag: 'WHAT I NEED',
          body: t('What a component depends on to do its job, e.g. the Playback Engine needs the Audio Fetcher and the Key Client.', 'اللي الـ component معتمد عليه عشان يشتغل، زي إن الـ Playback Engine محتاج الـ Audio Fetcher والـ Key Client.'),
        },
      ],
    },

    part(t('Component catalog (1/2): the client side (S1)', 'كتالوج الـ components (1/2): ناحية الـ client (S1)')),
    {
      kind: 'table',
      caption: t('Client components inside S1', 'الـ components اللي جوّه S1'),
      headers: ['Element', 'Type', 'Responsibility', 'Provided interface', 'Required interfaces'],
      rows: [
        [t('Playback Engine'), t('Client component'), t('Buffering, decoding, seeking, gapless playback', 'الـ buffering وفك التشفير الصوتي (decoding) والـ seek والتشغيل من غير فواصل بين الأغاني'), t('`play(trackId)` · `seek(ms)`'), t('Audio Fetcher, Key Client')],
        [t('Audio Fetcher'), t('Client component'), t('Chooses a source: local cache → CDN → origin (historically P2P peers)', 'بيختار المصدر: الكاش المحلي ← الـ CDN ← الـ origin (وزمان الـ P2P peers)'), t('`fetchChunk(fileId, range)`'), t('CDN HTTP, Peer Protocol')],
        [t('Local Cache'), t('Client data store'), t('Encrypted LRU cache of audio chunks + offline downloads', 'كاش LRU متشفّر لقطع الصوت + التحميلات للتشغيل offline'), t('`get/put(chunk)`'), t('Filesystem')],
        [t('Event Logger'), t('Client component'), t('Buffers events on the device, batches and retries', 'بيخزّن الـ events على الجهاز، ويجمّعها batches، ويعيد المحاولة لو فشل'), t('`log(event)`'), t('Event Gateway')],
      ],
    },
    {
      kind: 'callout',
      tone: 'warning',
      title: t('Connectors are first-class design elements', 'الـ connectors عناصر تصميم أساسية'),
      body: t(
        'Architects often leave them out. A diagram with boxes but **no specified connectors is incomplete**: it doesn’t say whether a line is a blocking call, a byte stream or a durable queue — and those choices decide latency, reliability and coupling.',
        'المعماريين كتير بيسيبوها. والرسمة اللي فيها صناديق **من غير connectors محددة ناقصة**: مش بتقول الخط ده call بيستنى، ولا stream بايتات، ولا queue متخزنة — والاختيارات دي هي اللي بتحدد الـ latency والـ reliability والـ coupling.',
      ),
    },

    part(t('Component catalog (2/2): backend, middleware and data processing', 'كتالوج الـ components (2/2): الـ backend والـ middleware ومعالجة الداتا')),
    {
      kind: 'table',
      caption: t('Backend, middleware and data-processing elements', 'عناصر الـ backend والـ middleware ومعالجة الداتا'),
      headers: ['Element', 'Type', 'Responsibility', 'Provided interface', 'Required'],
      rows: [
        [t('API Gateway'), t('Edge service'), t('Token validation, routing, throttling, aggregation (BFF)', 'التحقق من الـ token، والتوجيه، والـ throttling، وتجميع الردود (BFF)'), t('REST/gRPC endpoints'), t('Domain services')],
        [t('Catalog Service'), t('Backend service'), t('Metadata + availability rules (geo / licensing)', 'الـ metadata + قواعد الإتاحة (حسب البلد / الترخيص)'), t('`getTrack(id, market)`'), t('Metadata DB, Cache')],
        [t('Search Service'), t('Backend service'), t('Query parsing, ranking', 'تحليل الاستعلام وترتيب النتايج'), t('`search(q, market)`'), t('Search Index')],
        [t('Playlist Service'), t('Backend service'), t('CRUD on playlists, versioning, collaboration', 'إنشاء وتعديل الـ playlists، والـ versioning، والتعاون'), t('`getPlaylist` · `applyChange`'), t('Playlist Store')],
        [t('Storage Resolver'), t('Backend service'), t('Maps trackId → encrypted file IDs / URLs per bitrate', 'بيحوّل الـ trackId لـ IDs/URLs للملفات المتشفّرة حسب الـ bitrate'), t('`resolve(trackId, quality)`'), t('Object Store, CDN signer')],
        [t('Key Service'), t('Backend service'), t('Issues decryption keys bound to user/device', 'بيطلّع مفاتيح فك التشفير مربوطة باليوزر/الجهاز'), t('`getKey(fileId, deviceToken)`'), t('HSM / Key DB')],
        [t('Ingestion Pipeline'), t('Backend subsystem'), t('Validate → transcode → normalise → fingerprint → encrypt → publish', 'تحقق ← تحويل صيغة ← توحيد الصوت ← بصمة ← تشفير ← نشر'), t('`submit(deliveryPackage)`'), t('Object Store, Catalog')],
        [t('Event Gateway / Bus'), t('Middleware'), t('Durable, partitioned, at-least-once event transport', 'نقل events متخزّن ومقسّم (partitioned) ومضمون يوصل مرة على الأقل'), t('`publish(topic, e)` · `subscribe(topic)`'), t('Storage')],
        [t('Recommendation Jobs'), t('Data processing'), t('Feature extraction, model training, playlist generation', 'استخراج الـ features وتدريب الموديل وتوليد الـ playlists'), t('Output datasets'), t('Data Lake')],
        [t('Royalty Aggregator'), t('Data processing'), t('De-duplicate plays → per-rights-holder counts', 'بيشيل التكرار من الـ plays ← عدد لكل صاحب حقوق'), t('Reports'), t('Data Lake')],
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: t('Styles are already visible in the catalog', 'الـ styles باينة من الكتالوج نفسه'),
      body: t(
        'Look at the shapes: **request/response services** (Catalog, Search, Playlist, Key) point to **Client-Server**; the Ingestion Pipeline’s responsibility is literally a **6-stage chain of arrows** → **Pipe-and-Filter**; the Event Bus with `publish/subscribe` → **Messaging**. Stage 4 only has to make these choices explicit and justify them.',
        'بُص على الأشكال: **services بـ request/response** (Catalog وSearch وPlaylist وKey) بتشاور على **Client-Server**؛ ومسؤولية الـ Ingestion Pipeline حرفيًا **سلسلة أسهم من 6 مراحل** ← **Pipe-and-Filter**؛ والـ Event Bus بـ `publish/subscribe` ← **Messaging**. المرحلة 4 بس هتخلّي الاختيارات دي صريحة وتبرّرها.',
      ),
    },

    part(t('The connector catalog: the lines matter too', 'كتالوج الـ connectors: الخطوط مهمة برضه')),
    {
      kind: 'table',
      caption: t('Every kind of line in Streamify, and the style it points to', 'كل نوع خط في Streamify، والـ style اللي بيشاور عليه'),
      headers: ['Connector', 'Type', 'Used between', 'Properties', 'Points to style'],
      rows: [
        [t('HTTPS/REST + gRPC'), t('Synchronous request/response', 'request/response متزامن'), t('Client ↔ Gateway ↔ Services'), t('Low latency, stateless, idempotent reads', 'latency قليلة، من غير state، والقراءة idempotent'), t('Client-Server')],
        [t('HTTP range requests'), t('Streaming data transfer', 'نقل داتا كـ stream'), t('Client ↔ CDN'), t('Cacheable, resumable, chunked', 'ينفع يتكاش، ويكمّل من مكان ما وقف، ومقسّم chunks'), t('Client-Server (+ CDN)')],
        [t('Peer protocol (historic)'), t('Symmetric P2P over TCP', 'P2P متماثل فوق TCP'), t('Client ↔ Client'), t('Decentralised, opportunistic', 'لامركزي، وبيستغل المتاح'), t('Peer-to-Peer')],
        [t('Message bus (pub/sub topics)'), t('Asynchronous, durable', 'غير متزامن ومتخزّن'), t('Producers → Consumers'), t('Decoupled in time/space, buffering, replay', 'منفصلين في الوقت والمكان، وفيه buffering وإعادة تشغيل (replay)'), t('Messaging')],
        [t('Pipes (queues / dataset handoff)'), t('Data-flow stream', 'تدفق داتا'), t('Pipeline stage → stage'), t('Unidirectional, composable', 'في اتجاه واحد، وينفع يتركّب'), t('Pipe-and-Filter')],
        [t('Persistent connection (WebSocket/push)'), t('Server push', 'السيرفر هو اللي بيبعت'), t('Backend → Client'), t('Connect handoff (FR10), real-time updates', 'نقل التشغيل بين الأجهزة (FR10) وتحديثات لحظية'), t('Server-push variant')],
      ],
    },
    {
      kind: 'memorize',
      label: 'Rule — connectors and styles',
      text: 'Choosing a connector is often choosing a style. Pick sync vs. async, request vs. stream, durable vs. not, and the style mostly follows.',
    },
    {
      kind: 'hook',
      title: t('The three connector questions', 'التلات أسئلة بتوع أي connector'),
      phrase: 'SAD → style',
      letters: [
        { letter: 'S', word: 'Sync or async?' },
        { letter: 'A', word: 'Ask (request) or stream?' },
        { letter: 'D', word: 'Durable or not?' },
      ],
      body: t('Answer the three questions for a line and you have mostly picked its style.', 'جاوب التلات أسئلة دول لأي خط، وتبقى تقريبًا اخترت الـ style بتاعه.'),
    },
    {
      kind: 'practice',
      stage: 'Stage 3 · Connectors',
      title: 'Same boxes, different connector',
      task: t(
        'Keep every box in Streamify exactly as it is, but change one line: clients send each **play event** with a **synchronous REST call** to the royalty backend instead of putting it on the durable bus. Which quality-attribute scenarios break, and why?',
        'سيب كل الصناديق في Streamify زي ما هي، وغيّر خط واحد بس: الـ clients بتبعت كل **play event** بـ **REST call متزامن** للـ royalty backend بدل ما تحطه على الـ bus المتخزّن. أنهي سيناريوهات جودة هتبوظ، وليه؟',
      ),
      hints: [
        t('Think about what happens to the event when the royalty service is down for five minutes.', 'فكّر الـ event هيحصله إيه لو الـ royalty service وقعت خمس دقايق.'),
        t('Think about what the player is doing while it waits for the REST reply.', 'فكّر الـ player بيعمل إيه وهو مستني رد الـ REST.'),
      ],
      answer: [
        {
          kind: 'cards',
          columns: 2,
          items: [
            {
              icon: 'package-x',
              title: 'QA5 fails: events get lost',
              tone: 'rose',
              body: t('A synchronous call needs the receiver **up right now**. If the royalty service is down or the phone is offline, the event has nowhere durable to wait — royalty-relevant plays disappear.', 'الـ call المتزامن محتاج المستقبل **شغّال دلوقتي**. لو الـ royalty service واقعة أو الموبايل offline، الـ event ملهوش مكان متخزّن يستنى فيه — والـ plays اللي عليها فلوس للفنانين بتضيع.'),
            },
            {
              icon: 'turtle',
              title: 'QA1 is put at risk: playback waits',
              tone: 'amber',
              body: t('If the player blocks on the reply, a slow backend slows the music. At ~700 K events/s peak, synchronous calls would also overload the backend.', 'لو الـ player استنى الرد، الـ backend البطيء هيبطّأ المزيكا. وعند ذروة حوالي 700 ألف event في الثانية، الـ calls المتزامنة كمان هتغرّق الـ backend.'),
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: t('Same boxes, different connectors → a different system', 'نفس الصناديق، connectors مختلفة ← سيستم مختلف'),
          body: t('Nothing about the components changed, yet the system now fails two of its key requirements. That is why connectors are first-class elements.', 'مفيش أي حاجة في الـ components اتغيرت، ومع ذلك السيستم بقى بيفشل في اتنين من أهم متطلباته. وده سبب إن الـ connectors عناصر أساسية.'),
        },
      ],
    },

    part(t('Zooming into S1: the client runtime', 'زووم جوّه S1: الـ client runtime')),
    {
      kind: 'diagram',
      id: 'w6-client-runtime',
      title: t('S1 client application runtime (C4 level 2 zoom)', 'الـ runtime بتاع تطبيق الـ client ‏S1 (زووم C4 level 2)'),
      caption: t(
        'Control traffic goes to the API Gateway; audio comes from the **CDN edge** through the Network PAL; keys come from the **Key Service**; events leave in **batches** to the **Event Gateway**. Inside the core, the engine asks the fetcher for a chunk, the fetcher looks in the cache first, and the DRM client decrypts before the audio PAL plays the decoded stream.',
        'ترافيك الـ control بيروح للـ API Gateway؛ والصوت جاي من الـ **CDN edge** عن طريق الـ Network PAL؛ والمفاتيح جاية من الـ **Key Service**؛ والـ events بتطلع **batches** للـ **Event Gateway**. وجوّه الـ core، الـ engine بيطلب chunk من الـ fetcher، والـ fetcher بيدوّر في الكاش الأول، والـ DRM client بيفك التشفير قبل ما الـ audio PAL يشغّل الصوت.',
      ),
    },
    {
      kind: 'cards',
      title: t('The client is organised in four layers', 'الـ client متقسّم أربع طبقات'),
      columns: 4,
      numbered: true,
      items: [
        { icon: 'eye', title: 'Presentation', tone: 'rose', body: t('UI views and controllers in each platform’s native toolkit.', 'شاشات الـ UI والـ controllers بالأدوات الأصلية لكل منصة.') },
        { icon: 'workflow', title: 'Application', tone: 'blue', body: t('Player and library view-models: UI state and the play queue.', 'الـ view-models بتوع الـ player والمكتبة: حالة الـ UI وطابور التشغيل.') },
        { icon: 'cpu', title: 'Shared client core', tone: 'violet', body: t('C++/Rust: media pipeline (engine, fetcher, DRM) + storage & telemetry (cache, event logger).', 'C++/Rust: الـ media pipeline (engine وfetcher وDRM) + التخزين والـ telemetry (الكاش والـ event logger).') },
        { icon: 'layers', title: 'Platform abstraction (PAL)', tone: 'teal', body: t('Audio, network and secure-storage adapters that hide OS differences.', 'adapters للصوت والشبكة والتخزين الآمن بتخبّي الفروق بين أنظمة التشغيل.') },
      ],
    },
    {
      kind: 'idea',
      title: 'A heavy client, on purpose',
      icon: 'boxes',
      tone: 'violet',
      text: t(
        'S1 caches, decrypts, buffers, logs and retries on its own. At this scale the client is an **active participant** in the architecture, not a thin terminal — which is how playback survives when backend APIs are down (QA4).',
        'الـ S1 بيكاش وبيفك التشفير وبيعمل buffering وبيسجّل وبيعيد المحاولة لوحده. وعلى الحجم ده الـ client **مشارك فعّال** في الـ architecture، مش شاشة غلبانة — وده اللي بيخلّي التشغيل يكمّل حتى لو الـ backend APIs واقعة (QA4).',
      ),
      analogy: t(
        'Like a car with a full tank: it keeps driving even when the petrol stations on the road are closed for a while.',
        'زي عربية تانكها مليان: بتفضل ماشية حتى لو البنزينات اللي على الطريق قافلة شوية.',
      ),
    },

    part(t('Data stores: polyglot persistence', 'الـ data stores: الـ polyglot persistence')),
    {
      kind: 'table',
      caption: t('Each data type gets the store that fits its characteristics', 'كل نوع داتا بياخد الـ store اللي يناسب طبيعته'),
      headers: ['Data', 'Characteristics', 'Store type', 'Rationale'],
      rows: [
        [t('Audio files'), t('~PB, immutable, read-heavy', 'بالـ petabytes، مبتتغيرش، وأغلبها قراية'), t('Object storage + CDN'), t('Cheap, durable, cacheable anywhere', 'رخيص، ومش بيضيع، وينفع يتكاش في أي حتة')],
        [t('Catalog metadata'), t('Read-heavy, geo-replicated', 'أغلبها قراية، ومتكرر في مناطق جغرافية'), t('Wide-column NoSQL (Cassandra-style) + caches'), t('High read throughput across regions', 'قراية عالية جدًا عبر المناطق')],
        [t('Playlists'), t('Write-moderate, user-owned, versioned', 'كتابة متوسطة، ملك اليوزر، وليها versions'), t('Partitioned NoSQL keyed by playlist ID'), t('Scales by partition, no cross-user joins', 'بيكبر بالـ partitions، ومفيش joins بين يوزرز')],
        [t('User accounts / billing'), t('Strong consistency required', 'لازم consistency قوية'), t('Relational DB'), t('Transactions for money', 'transactions عشان الفلوس')],
        [t('Search index'), t('Inverted index, rebuilt frequently', 'inverted index بيتبني من جديد كتير'), t('Search engine (Lucene/Elasticsearch-style)'), t('Full-text & fuzzy ranking', 'بحث نصي كامل وترتيب تقريبي (fuzzy)')],
        [t('Events / data lake'), t('Append-only, huge', 'بيتضاف عليها بس، وضخمة'), t('Distributed log + columnar warehouse'), t('Replayable streams + analytics', 'streams تتعاد + تحليلات')],
      ],
    },
    {
      kind: 'cards',
      columns: 2,
      items: [
        {
          icon: 'database',
          title: 'Choose the store from the data',
          tone: 'teal',
          body: t('Pick the store from the data’s characteristics, **not out of habit**. Immutable, read-heavy, transactional and append-only data each fit a different technology.', 'اختار الـ store من طبيعة الداتا، **مش بالعادة**. الداتا اللي مبتتغيرش، واللي أغلبها قراية، واللي محتاجة transactions، واللي بيتضاف عليها بس — كل واحدة تناسبها تكنولوجيا مختلفة.'),
        },
        {
          icon: 'lock',
          title: 'Services own their data',
          tone: 'rose',
          body: t('**No shared databases between subsystems.** A shared schema couples teams: one team’s column change breaks another team’s service, which breaks QA6 (independent deployment).', '**مفيش databases مشتركة بين الـ subsystems.** الـ schema المشتركة بتربط الفرق ببعض: تعديل عمود عند فريق بيكسر service فريق تاني، وده بيكسر QA6 (النشر المستقل).'),
        },
      ],
    },
    {
      kind: 'myths',
      items: [
        {
          myth: t('“Pick one good database for the whole platform; it’s simpler.”', '“اختار database واحدة كويسة للمنصة كلها؛ أسهل.”'),
          fact: t('One store would be wrong for most data: a relational DB can’t serve petabytes of audio cheaply, and a CDN can’t run money transactions. Polyglot persistence matches each store to its data.', 'store واحدة هتبقى غلط لمعظم الداتا: الـ relational DB مش هتقدّم petabytes صوت برخص، والـ CDN مش هتعمل transactions فلوس. الـ polyglot persistence بتطابق كل store مع الداتا بتاعتها.'),
        },
        {
          myth: t('“Letting the Royalty job read the Playlist DB directly saves an API.”', '“إن الـ Royalty job تقرا من الـ Playlist DB على طول بيوفّر API.”'),
          fact: t('It creates a hidden coupling through the schema. Data is shared through owned interfaces or published events, never through someone else’s tables.', 'ده بيعمل ربط مستخبي عن طريق الـ schema. الداتا بتتشارك عن طريق interfaces ليها صاحب أو events منشورة، عمرها ما تتشارك من جداول حد تاني.'),
        },
      ],
    },

    part(t('Key interaction: “user presses play”', 'التفاعل الأهم: “اليوزر داس play”')),
    {
      kind: 'diagram',
      id: 'w6-press-play',
      title: t('One tap, about 10 messages, a 250 ms budget (cache-miss case)', 'دوسة واحدة، حوالي 10 رسايل، وميزانية 250 ms (لو مش في الكاش)'),
      caption: t(
        'Two paths: **control** (②–⑥) goes through the Gateway; **audio bytes** (⑦b–⑧) go **directly to the CDN**. Step ⑩ is asynchronous: the Event Logger batches events to the Bus and **never blocks playback**.',
        'مسارين: الـ **control** (②–⑥) بيعدّي على الـ Gateway؛ و**بايتات الصوت** (⑦b–⑧) بتروح **للـ CDN على طول**. والخطوة ⑩ غير متزامنة: الـ Event Logger بيجمّع الـ events ويبعتها للـ Bus و**عمره ما يوقّف التشغيل**.',
      ),
    },
    {
      kind: 'flow',
      title: t('The sequence, step by step', 'التسلسل خطوة بخطوة'),
      steps: [
        { icon: 'search', label: '① get(t42) → cache MISS', tone: 'blue', detail: t('The engine checks the local cache first; this time the track is not there.', 'الـ engine بيدوّر في الكاش المحلي الأول؛ المرة دي الأغنية مش موجودة.') },
        { icon: 'route', label: '② resolve(t42, market, quality)', tone: 'amber', detail: t('The engine asks the API Gateway to resolve the track for this market and quality.', 'الـ engine بيطلب من الـ API Gateway يحدد الأغنية للسوق ده والجودة دي.') },
        { icon: 'gavel', label: '③ check rights → ④ allowed', tone: 'violet', detail: t('The gateway asks the Catalog whether the track may play in this market (constraint C1).', 'الـ gateway بيسأل الـ Catalog هل الأغنية مسموح تشتغل في السوق ده (القيد C1).') },
        { icon: 'map', label: '⑤ resolve file → ⑥ signed CDN URL + fileId', tone: 'violet', detail: t('The Storage Resolver maps the track to an encrypted file and returns a signed CDN URL.', 'الـ Storage Resolver بيحوّل الأغنية لملف متشفّر ويرجّع URL موقّع على الـ CDN.') },
        { icon: 'split', label: '⑦a getKey ‖ ⑦b GET range 0–N', tone: 'teal', detail: t('**In parallel**: the key from the Key Service, the first byte range from the CDN.', '**بالتوازي**: المفتاح من الـ Key Service، وأول جزء بايتات من الـ CDN.') },
        { icon: 'package', label: '⑧ encrypted first chunk', tone: 'lime', detail: t('The CDN returns a small first chunk, still encrypted.', 'الـ CDN بيرجّع أول chunk صغير، لسه متشفّر.') },
        { icon: 'timer', label: '⑨ decrypt + decode + PLAY ≤ 250 ms', tone: 'blue', detail: t('Music starts before the whole file arrives.', 'المزيكا بتبدأ قبل ما الملف كله يوصل.') },
        { icon: 'megaphone', label: '⑩ log(PlayStarted): async batch', tone: 'rose', detail: t('Fire and forget to the Event Bus; never on the critical path.', 'ابعت وانسى للـ Event Bus؛ عمره ما يبقى على المسار الحرج.') },
      ],
    },
    {
      kind: 'versus',
      title: t('The two paths of one tap', 'المسارين بتوع دوسة واحدة'),
      left: { title: 'Control path ②–⑥', icon: 'shield', tone: 'amber', tagline: t('small, authoritative messages', 'رسايل صغيرة وليها سلطة') },
      right: { title: 'Audio path ⑦b–⑧', icon: 'zap', tone: 'lime', tagline: t('big, cacheable bytes', 'بايتات كبيرة تتكاش') },
      rows: [
        { aspect: 'Goes through', left: t('API Gateway → Catalog, Resolver', 'الـ API Gateway ← الـ Catalog والـ Resolver'), right: t('Straight to the CDN edge (bypasses the gateway)', 'على الـ CDN edge على طول (من غير الـ gateway)') },
        { aspect: 'Why', left: t('Rights checks and signing must be central and trusted (C1, QA7)', 'فحص الحقوق والتوقيع لازم يبقوا مركزيين وموثوقين (C1، QA7)'), right: t('≈2.4 Tbps can’t pass through a gateway; bytes are immutable so any edge can serve them', 'حوالي 2.4 Tbps مينفعش يعدّوا من gateway؛ والبايتات مبتتغيرش فأي edge يقدر يقدّمها') },
      ],
      verdict: t('Separate the small decision from the heavy payload: authority stays central, bytes go to the edge.', 'افصل القرار الصغير عن الحمولة التقيلة: السلطة تفضل في المركز، والبايتات تروح للأطراف.'),
    },

    part(t('Design tactics for latency', 'تكتيكات التصميم للـ latency')),
    {
      kind: 'table',
      caption: t('How the “press play” sequence meets QA1 (start ≤ 250 ms) and QA2 (no stutter)', 'إزاي تسلسل “دوسة الـ play” بيحقق QA1 (بداية ≤ 250 ms) وQA2 (من غير تقطيع)'),
      headers: ['Tactic', 'What it does', 'Where in the sequence', 'Supports'],
      rows: [
        [t('Local cache first'), t('Check the device cache before any network call. A large share of plays never leave the device.', 'دوّر في كاش الجهاز قبل أي طلب شبكة. نسبة كبيرة من التشغيلات عمرها ما تخرج من الجهاز.'), t('Step ①'), t('QA1')],
        [t('Parallel requests'), t('Fetch the decryption key and the first audio chunk at the same time.', 'هات مفتاح فك التشفير وأول chunk صوت في نفس الوقت.'), t('Steps ⑦a + ⑦b'), t('QA1')],
        [t('Small first chunk'), t('Start playing before the whole file arrives.', 'ابدأ التشغيل قبل ما الملف كله يوصل.'), t('Step ⑧'), t('QA1')],
        [t('Prefetching'), t('Fetch the next track in the queue before the current one ends.', 'هات الأغنية اللي بعدها في الطابور قبل ما الحالية تخلص.'), t('After step ⑨'), t('QA1, QA2')],
        [t('Asynchronous logging'), t('Telemetry is buffered and batched. It never blocks playback.', 'الـ telemetry بتتخزن وتتبعت batches. عمرها ما توقّف التشغيل.'), t('Step ⑩'), t('QA1')],
      ],
    },
    {
      kind: 'hook',
      title: t('The five latency tactics', 'تكتيكات الـ latency الخمسة'),
      phrase: 'Can Playback Start Pretty Asap?',
      letters: [
        { letter: 'C', word: 'Cache first' },
        { letter: 'P', word: 'Parallel key + chunk' },
        { letter: 'S', word: 'Small first chunk' },
        { letter: 'P', word: 'Prefetch next track' },
        { letter: 'A', word: 'Async logging' },
      ],
    },
    {
      kind: 'callout',
      tone: 'note',
      title: t('Evidence from the real system', 'دليل من السيستم الحقيقي'),
      body: t(
        'Kreitz & Niemelä (IEEE P2P, 2010) reported that a **large share of plays were served directly from the client’s local cache** — the cheapest and fastest network call is the one you never make.',
        'Kreitz وNiemelä (IEEE P2P، 2010) قالوا إن **نسبة كبيرة من التشغيلات اتقدّمت من الكاش المحلي للـ client على طول** — أرخص وأسرع طلب شبكة هو اللي عمرك ما بتعمله.',
      ),
    },

    part(t('Derived architectural constraints', 'القيود المعمارية المستنتجة')),
    {
      kind: 'definition',
      term: 'Derived constraint',
      definition: t(
        'A rule that is not in the original requirements but **follows from** the requirements, estimates and element design — and that every later decision (Stage 4) must respect.',
        'قاعدة مش مكتوبة في المتطلبات الأصلية لكنها **ناتجة عن** المتطلبات والتقديرات وتصميم العناصر — وأي قرار بعد كده (المرحلة 4) لازم يحترمها.',
      ),
    },
    {
      kind: 'table',
      caption: t('What Stage 4 has to satisfy', 'اللي المرحلة 4 لازم تحققه'),
      headers: ['#', 'Derived constraint', 'Protects', 'Where it came from', 'Answered in Stage 4 by'],
      rows: [
        [t('1'), t('The client must not depend synchronously on analytics / event infrastructure', 'الـ client مينفعش يعتمد بشكل متزامن على الـ analytics أو بنية الـ events'), t('QA1'), t('Step ⑩ of “press play” · async logging tactic', 'الخطوة ⑩ من “دوسة الـ play” · تكتيك الـ logging غير المتزامن'), t('Messaging (+ on-device Event Logger)')],
        [t('2'), t('Audio is immutable & content-addressed, so it can be cached anywhere (CDN, client, historically peers)', 'الصوت مبيتغيرش وعنوانه من محتواه، فينفع يتكاش في أي حتة (CDN، client، وزمان الـ peers)'), t('QA3, QA8'), t('2 PB estimate · data-store choice', 'تقدير الـ 2 PB · اختيار الـ data store'), t('Client-Server + CDN · historically P2P')],
        [t('3'), t('Services own their data. No shared databases between subsystems', 'كل service مالكة الداتا بتاعتها. مفيش databases مشتركة بين الـ subsystems'), t('QA6'), t('Bounded contexts · Conway’s Law', 'الـ bounded contexts · قانون Conway'), t('Service decomposition · Layered backend services')],
        [t('4'), t('Every royalty-relevant event must pass through a durable channel', 'كل event ليه علاقة بحقوق الفنانين لازم يعدّي من قناة متخزّنة'), t('QA5'), t('700 K events/s · royalty obligations (BD3)', '700 ألف event في الثانية · التزامات الحقوق (BD3)'), t('Messaging (durable, at-least-once bus)')],
      ],
    },
    {
      kind: 'flow',
      title: t('The chain so far', 'السلسلة لحد دلوقتي'),
      caption: t('Every style choice in Stage 4 must respect the four derived constraints.', 'أي اختيار style في المرحلة 4 لازم يحترم القيود الأربعة دي.'),
      steps: [
        { icon: 'target', label: 'Business drivers', tone: 'blue' },
        { icon: 'ruler', label: 'QA scenarios', tone: 'teal' },
        { icon: 'boxes', label: 'Decomposition', tone: 'violet' },
        { icon: 'puzzle', label: 'Elements', tone: 'amber' },
        { icon: 'lock', label: 'Derived constraints', tone: 'rose' },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 3 · Derived constraints',
      title: 'Which constraint does this proposal break?',
      task: t(
        'A developer proposes three shortcuts. For each one, name the derived constraint (1–4) it breaks and the quality attribute that would suffer. (a) “The Ads service can read listening history straight from the Playlist database.” (b) “Let’s show a spinner until the PlayStarted event is acknowledged.” (c) “Analytics can sample play events over plain UDP; losing a few is fine.”',
        'مطوّر اقترح تلات اختصارات. لكل واحد، سمّي الـ derived constraint (1–4) اللي بيكسره وصفة الجودة اللي هتتضرر. (a) “الـ Ads service تقرا تاريخ الاستماع من الـ Playlist database على طول.” (b) “خلّينا نعرض spinner لحد ما الـ PlayStarted event يتأكد استلامه.” (c) “الـ Analytics تاخد عينة من الـ play events على UDP عادي؛ لو ضاع شوية مش مشكلة.”',
      ),
      hints: [t('One is about data ownership, one about blocking, one about durability.', 'واحد عن ملكية الداتا، وواحد عن الانتظار (blocking)، وواحد عن التخزين المضمون.')],
      answer: [
        {
          kind: 'table',
          headers: ['Proposal', 'Breaks', 'Suffers'],
          rows: [
            [t('(a) Ads reads the Playlist DB'), t('#3 — services own their data', '#3 — كل service مالكة الداتا بتاعتها'), t('QA6: the Playlist team can no longer change its schema or deploy alone', 'QA6: فريق الـ Playlist مبقاش يقدر يغيّر الـ schema بتاعته أو ينشر لوحده')],
            [t('(b) Spinner until the event is acknowledged'), t('#1 — no synchronous dependency on event infrastructure', '#1 — مفيش اعتماد متزامن على بنية الـ events'), t('QA1: a slow bus now delays the music', 'QA1: الـ bus البطيء بقى بيأخّر المزيكا')],
            [t('(c) Play events over plain UDP'), t('#4 — royalty events need a durable channel', '#4 — الـ royalty events محتاجة قناة متخزّنة'), t('QA5: lost plays mean wrong payouts (BD3)', 'QA5: الـ plays الضايعة معناها فلوس غلط للفنانين (BD3)')],
          ],
        },
        {
          kind: 'callout',
          tone: 'insight',
          title: t('Why derived constraints are useful', 'ليه الـ derived constraints مفيدة'),
          body: t('They turn long requirement tables into a short checklist you can hold every later proposal against.', 'بتحوّل جداول المتطلبات الطويلة لـ checklist قصيرة تقيس عليها أي اقتراح بعد كده.'),
        },
      ],
    },
  ],
  keyTerms: [
    { term: 'Architectural elements', definition: t('Components + connectors + data stores + interfaces + the constraints on how they combine.', 'components + connectors + data stores + interfaces + القيود على تركيبهم.') },
    { term: 'Provided interface', definition: t('The operations a component offers to others, e.g. `play(trackId)`.', 'العمليات اللي الـ component بيقدّمها للباقيين، زي `play(trackId)`.') },
    { term: 'Required interface', definition: t('What a component needs from others to do its job.', 'اللي الـ component محتاجه من غيره عشان يشتغل.') },
    { term: 'Connector', definition: t('A first-class element that defines how components interact: sync or async, request or stream, durable or not.', 'عنصر أساسي بيحدد الـ components بتتعامل مع بعض إزاي: متزامن ولا لأ، request ولا stream، متخزّن ولا لأ.') },
    { term: 'Polyglot persistence', definition: t('Each kind of data gets the store that fits its characteristics.', 'كل نوع داتا بياخد الـ store اللي يناسب طبيعته.') },
    { term: 'Services own their data', definition: t('No shared databases between subsystems; data is shared through interfaces or events.', 'مفيش databases مشتركة بين الـ subsystems؛ الداتا بتتشارك عن طريق interfaces أو events.') },
    { term: 'Control path vs audio path', definition: t('Rights checks and URL signing go through the gateway; audio bytes go straight from the CDN.', 'فحص الحقوق وتوقيع الـ URL بيعدّوا على الـ gateway؛ وبايتات الصوت جاية من الـ CDN على طول.') },
    { term: 'Latency tactics', definition: t('Cache first, parallel key + chunk, small first chunk, prefetch, async logging.', 'الكاش الأول، والمفتاح والـ chunk بالتوازي، وأول chunk صغير، والـ prefetch، والـ logging غير المتزامن.') },
    { term: 'Derived constraint', definition: t('A rule that follows from requirements and element design and that every style decision must respect.', 'قاعدة ناتجة من المتطلبات وتصميم العناصر ولازم أي قرار style يحترمها.') },
  ],
  recap: [
    t('Architecture = components + connectors + data stores + interfaces + constraints; catalog each with responsibility and provided/required interfaces.', 'الـ Architecture = components + connectors + data stores + interfaces + constraints؛ سجّل كل واحد بمسؤوليته والـ interfaces اللي بيقدّمها ومحتاجها.'),
    t('Connectors are first-class: sync vs async, request vs stream, durable vs not — choosing the connector mostly chooses the style.', 'الـ connectors أساسية: متزامن ولا لأ، request ولا stream، متخزّن ولا لأ — واختيار الـ connector تقريبًا بيختار الـ style.'),
    t('Polyglot persistence: object store + CDN for audio, NoSQL for catalog and playlists, relational for billing, search engine, distributed log. Services own their data.', 'الـ Polyglot persistence: object store + CDN للصوت، وNoSQL للكتالوج والـ playlists، وrelational للفلوس، وsearch engine، وdistributed log. وكل service مالكة الداتا بتاعتها.'),
    t('“Press play”: control through the gateway, audio straight from the CDN, logging async; ≤ 250 ms on a cache miss.', '“دوسة الـ play”: الـ control من الـ gateway، والصوت من الـ CDN على طول، والـ logging غير متزامن؛ ≤ 250 ms لو مش في الكاش.'),
    t('Latency tactics: Cache first, Parallel, Small first chunk, Prefetch, Async logging (“Can Playback Start Pretty Asap?”).', 'تكتيكات الـ latency: الكاش الأول، والتوازي، وأول chunk صغير، والـ prefetch، والـ logging غير المتزامن (“Can Playback Start Pretty Asap?”).'),
    t('Four derived constraints: no sync dependency on events; immutable cacheable audio; services own data; durable channel for royalty events.', 'أربع derived constraints: مفيش اعتماد متزامن على الـ events؛ صوت مبيتغيرش وينفع يتكاش؛ كل service مالكة داتاها؛ قناة متخزّنة للـ royalty events.'),
  ],
}
