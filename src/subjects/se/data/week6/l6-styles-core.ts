import type { Lesson } from '../../types'
import { part, t } from '../helpers'

/** Slides 29–35: Stage 4 — the per-subsystem selection method, the style fit matrix, Client-Server and Layered. */
export const stylesCore: Lesson = {
  id: 'w6-styles-core',
  weekId: 'week-6',
  order: 6,
  title: 'Stage 4 · Selecting Styles: Client-Server and Layered',
  shortTitle: 'Stage 4 · C-S & Layered',
  slides: [29, 30, 31, 32, 33, 34, 35],
  minutes: 20,
  tldr: t(
    'There is **no single style for the whole system**. Don’t ask “which style does Spotify use?” — ask “**which style fits each subsystem, given its dominant quality attributes?**” For each subsystem: identify its dominant QAs → list candidate styles → evaluate them against the ASRs → record the choice in an **ADR**. The **style fit matrix** shows the result. **Client-Server** is the synchronous, authoritative backbone (login, search, playlists, key issuance, CDN delivery). **Layered** organises the code *inside* each client and each service. They answer different questions — one is a runtime (C&C) view, the other a module view — so they are **combined, not compared**.',
    '**مفيش style واحد للسيستم كله**. متسألش “Spotify بتستخدم أنهي style؟” — اسأل “**أنهي style يناسب كل subsystem، حسب صفات الجودة المسيطرة عليه؟**” ولكل subsystem: حدّد الـ QAs المسيطرة ← اكتب الـ styles المرشّحة ← قيّمهم قصاد الـ ASRs ← سجّل الاختيار في **ADR**. و**الـ style fit matrix** بتوضّح النتيجة. **Client-Server** هو العمود الفقري المتزامن صاحب السلطة (login، search، playlists، إصدار المفاتيح، التوصيل من الـ CDN). و**Layered** بينظّم الكود *جوّه* كل client وكل service. والاتنين بيجاوبوا على أسئلة مختلفة — واحد runtime (C&C) view والتاني module view — فهم **بيتجمّعوا، مش بيتقارنوا**.',
  ),
  blocks: [
    part(t('There is no single style for the whole system', 'مفيش style واحد للسيستم كله')),
    {
      kind: 'versus',
      title: t('Ask the right question', 'اسأل السؤال الصح'),
      left: { title: 'The wrong question', icon: 'x', tone: 'rose', tagline: t('“Which style does Spotify use?”', '“Spotify بتستخدم أنهي style؟”') },
      right: { title: 'The better question', icon: 'check', tone: 'teal', tagline: t('“Which style fits **each subsystem**, given its **dominant quality attributes**?”', '“أنهي style يناسب **كل subsystem**، حسب **صفات الجودة المسيطرة عليه**؟”') },
      rows: [
        { aspect: 'Unit of decision', left: t('The whole system', 'السيستم كله'), right: t('One subsystem at a time', 'subsystem واحد في المرة') },
        { aspect: 'Driven by', left: t('Labels and fashion (“it’s microservices”)', 'أسامي وموضة (“ده microservices”)'), right: t('Dominant QAs and the ASRs', 'الـ QAs المسيطرة والـ ASRs') },
        { aspect: 'Result', left: t('One style forced on parts that need opposite qualities', 'style واحد مفروض على أجزاء محتاجة صفات عكس بعض'), right: t('A heterogeneous architecture: styles applied locally, then combined', 'architecture غير متجانسة: styles متطبّقة محليًا وبعدين متجمّعة') },
      ],
      verdict: t('Large systems are **heterogeneous**: styles are applied **locally** and then **combined**.', 'السيستمات الكبيرة **غير متجانسة**: الـ styles بتتطبّق **محليًا** وبعدين **بتتجمّع**.'),
    },
    {
      kind: 'table',
      caption: t('The method: for each subsystem…', 'الطريقة: لكل subsystem…'),
      headers: ['Step', 'Action', 'Input from'],
      rows: [
        [t('1'), t('Identify its **dominant QAs**', 'حدّد **الـ QAs المسيطرة** عليه'), t('Stage 1 + Stage 2 tables', 'جداول المرحلة 1 والمرحلة 2')],
        [t('2'), t('List **candidate styles**', 'اكتب **الـ styles المرشّحة**'), t('Style catalog', 'كتالوج الـ styles')],
        [t('3'), t('Evaluate candidates against the **ASRs**', 'قيّم المرشّحين قصاد **الـ ASRs**'), t('QA1 · QA3 · QA5 · QA6 · C1')],
        [t('4'), t('Choose and record **rationale**, **trade-offs**, **rejected alternatives**', 'اختار وسجّل **السبب** و**الـ trade-offs** و**البدائل المرفوضة**'), t('→ an ADR')],
      ],
    },
    {
      kind: 'hook',
      title: t('The four-step selection method', 'طريقة الاختيار في أربع خطوات'),
      phrase: 'Don’t Let Everyone Rush',
      letters: [
        { letter: 'D', word: 'Dominant QAs' },
        { letter: 'L', word: 'List candidates' },
        { letter: 'E', word: 'Evaluate vs ASRs' },
        { letter: 'R', word: 'Record an ADR' },
      ],
    },

    part(t('The style fit matrix', 'مصفوفة ملاءمة الـ styles')),
    {
      kind: 'table',
      caption: t('Which style fits each subsystem? ●●● strong fit · ●● good · ● possible · ○ supporting role · ✕ poor fit · – not relevant', 'أنهي style يناسب كل subsystem؟ ●●● مناسب جدًا · ●● كويس · ● ممكن · ○ دور مساعد · ✕ مش مناسب · – مالوش علاقة'),
      headers: ['Subsystem', 'Dominant QAs', 'Client-Server', 'Layered', 'P2P', 'Pipe & Filter', 'Messaging', 'Chosen'],
      rows: [
        [t('S1 Client app (internal)'), t('Modifiability, portability'), t('–'), t('●●●'), t('–'), t('○'), t('○'), t('Layered')],
        [t('S2–S6 Interactive APIs'), t('Latency, consistency, security'), t('●●●'), t('●●'), t('✕'), t('✕'), t('○'), t('Client-Server (+ Layered inside services)')],
        [t('S7 Audio delivery (2008–2014)'), t('Bandwidth cost, latency'), t('●●'), t('–'), t('●●●'), t('–'), t('–'), t('Hybrid P2P + Client-Server')],
        [t('S7 Audio delivery (2014–)'), t('Latency, mobile, simplicity'), t('●●● (CDN)'), t('–'), t('●'), t('–'), t('–'), t('Client-Server via CDN')],
        [t('S8 Content ingestion'), t('Throughput, extensibility'), t('○'), t('–'), t('–'), t('●●●'), t('●●'), t('Pipe-and-Filter (stages linked by queues)')],
        [t('S9 Event delivery'), t('Reliability, decoupling, scale'), t('✕'), t('–'), t('–'), t('○'), t('●●●'), t('Messaging (Pub/Sub)')],
        [t('S10 Data & recs'), t('Throughput, composability'), t('–'), t('–'), t('–'), t('●●●'), t('●●'), t('Pipe-and-Filter (batch/stream dataflow)')],
        [t('S12 Royalties'), t('Correctness, auditability'), t('–'), t('–'), t('–'), t('●●'), t('●●'), t('Messaging in, P&F batch out')],
      ],
    },
    {
      kind: 'callout',
      tone: 'key',
      title: t('S7 appears twice', 'الـ S7 ظاهر مرتين'),
      body: t(
        'Same subsystem, **same requirement (QA1, instant play)**, **different style in different years**: hybrid P2P while bandwidth was expensive and users were on desktops, Client-Server via CDN once mobile dominated and delivery got cheaper. The next lesson tells that story.',
        'نفس الـ subsystem، و**نفس المتطلب (QA1، التشغيل الفوري)**، بس **style مختلف في سنين مختلفة**: hybrid P2P لما الـ bandwidth كان غالي واليوزرز على الكمبيوتر، وClient-Server عن طريق الـ CDN لما الموبايل سيطر والتوصيل رخص. الدرس الجاي بيحكي القصة دي.',
      ),
    },
    {
      kind: 'asks',
      title: t('Reading the matrix', 'إزاي تقرا المصفوفة'),
      items: [
        {
          q: 'Why is Client-Server marked ✕ for S9 Event delivery?',
          a: t(
            'Because synchronous request/response couples every producer to the consumer’s availability and speed. At ~700 K events/s and with QA5 (no loss), a durable asynchronous bus is needed instead.',
            'لأن الـ request/response المتزامن بيربط كل producer بإتاحة وسرعة الـ consumer. ومع حوالي 700 ألف event في الثانية وQA5 (من غير ضياع)، محتاجين bus غير متزامن ومتخزّن بداله.',
          ),
        },
        {
          q: 'Why is P2P marked ✕ for the interactive APIs (S2–S6)?',
          a: t(
            'Login, rights checks, playlists and payments need **one authoritative, trusted** place. Untrusted peers can’t enforce licensing (C1) or keep one consistent copy of a playlist.',
            'الـ login وفحص الحقوق والـ playlists والدفع محتاجين **مكان واحد موثوق وليه السلطة**. والـ peers اللي مش موثوق فيهم مينفعش يطبّقوا الترخيص (C1) أو يحافظوا على نسخة واحدة متسقة من الـ playlist.',
          ),
        },
      ],
    },

    part(t('Style 1 · Client-Server: the synchronous, authoritative backbone', 'Style 1 · Client-Server: العمود الفقري المتزامن صاحب السلطة')),
    {
      kind: 'definition',
      term: 'Client-Server',
      definition: t(
        'Servers provide services. Clients send **requests** and wait for **responses**. Clients **know the servers**, and servers **do not know clients** in advance.',
        'السيرفرات بتقدّم خدمات. والـ clients بتبعت **requests** وتستنى **responses**. الـ clients **عارفة السيرفرات**، والسيرفرات **مش عارفة الـ clients** مسبقًا.',
      ),
    },
    {
      kind: 'flow',
      title: t('A search request, end to end', 'طلب search من أوله لآخره'),
      steps: [
        { icon: 'user', label: 'Client (S1)', tone: 'blue', detail: t('request: search “daft punk”', 'request: ابحث عن “daft punk”') },
        { icon: 'shield', label: 'API Gateway (S2)', tone: 'amber', detail: t('route: forward the query', 'route: يحوّل الاستعلام') },
        { icon: 'search', label: 'Search Service (S5)', tone: 'violet', detail: t('search results back, as JSON / protobuf', 'النتايج بترجع JSON / protobuf') },
      ],
    },
    {
      kind: 'cards',
      title: t('Where Client-Server is used in Streamify', 'Client-Server مستخدم فين في Streamify'),
      columns: 3,
      items: [
        { icon: 'lock', title: 'Login & accounts', tone: 'blue', body: t('Tokens, plans and payments in one trusted place.', 'الـ tokens والباقات والدفع في مكان واحد موثوق.') },
        { icon: 'search', title: 'Search & catalog browsing', tone: 'teal', body: t('Read-heavy, low-latency queries.', 'استعلامات أغلبها قراية وlatency قليلة.') },
        { icon: 'notebook', title: 'Playlists', tone: 'violet', body: t('One authoritative copy shared across devices.', 'نسخة واحدة ليها السلطة ومتشاركة بين الأجهزة.') },
        { icon: 'megaphone', title: 'Ad decisions', tone: 'amber', body: t('Which ad to play next, decided server-side.', 'أنهي إعلان يشتغل بعد كده، والقرار عند السيرفر.') },
        { icon: 'shield', title: 'Key issuance', tone: 'rose', body: t('Decryption keys only from the trusted Key Service.', 'مفاتيح فك التشفير من الـ Key Service الموثوقة بس.') },
        { icon: 'zap', title: 'Audio delivery (today)', tone: 'lime', body: t('From CDN edge servers, as HTTP range requests.', 'من سيرفرات الـ CDN edge، بـ HTTP range requests.') },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 4 · Client-Server',
      title: 'Is a CDN a separate style?',
      task: t(
        'A CDN edge is a server too. Why is CDN delivery a **specialised form of Client-Server** rather than a separate style?',
        'الـ CDN edge سيرفر برضه. ليه التوصيل من الـ CDN يعتبر **شكل متخصص من Client-Server** ومش style منفصل؟',
      ),
      hints: [
        t('Compare the roles and the connector: who starts the interaction, who knows whom?', 'قارن الأدوار والـ connector: مين بيبدأ التفاعل، ومين عارف مين؟'),
        t('What actually changes is *where* the servers are placed. Is that a runtime interaction rule or a deployment decision?', 'اللي بيتغير فعلًا هو السيرفرات *متحطة فين*. ده قاعدة تفاعل وقت التشغيل ولا قرار نشر (deployment)؟'),
      ],
      answer: [
        {
          kind: 'list',
          items: [
            t('**Same roles**: the client still sends a request and waits; the edge server answers; the edge does not know clients in advance.', '**نفس الأدوار**: الـ client لسه بيبعت request ويستنى؛ والـ edge server بيرد؛ والـ edge مش عارف الـ clients مسبقًا.'),
            t('**Same connector**: synchronous HTTP (range) request/response.', '**نفس الـ connector**: HTTP (range) request/response متزامن.'),
            t('**What differs is allocation**: many replicated servers placed close to users, caching immutable content. That is a **caching/replication tactic** applied to Client-Server — not a new set of element types and rules.', '**الفرق في الـ allocation**: سيرفرات كتير متكررة قريبة من اليوزرز، بتكاش محتوى مبيتغيرش. ده **تكتيك caching/replication** متطبّق على Client-Server — مش مجموعة جديدة من أنواع العناصر والقواعد.'),
          ],
        },
        {
          kind: 'callout',
          tone: 'insight',
          title: t('What makes a CDN different from a “classic” server', 'إيه اللي بيفرّق الـ CDN عن السيرفر “العادي”'),
          body: t('It holds no authority: it serves opaque, immutable, encrypted bytes. Rights checks and keys stay on central servers, which is why CDN caching is safe (derived constraint #2).', 'مالوش أي سلطة: بيقدّم بايتات متشفّرة ومبتتغيرش ومش فاهم محتواها. فحص الحقوق والمفاتيح بيفضلوا على السيرفرات المركزية، وده اللي بيخلّي كاش الـ CDN آمن (derived constraint #2).'),
        },
      ],
    },
    {
      kind: 'table',
      caption: t('Why Client-Server fits — justified against the requirements', 'ليه Client-Server مناسب — متبرّر قصاد المتطلبات'),
      headers: ['Req.', 'How Client-Server satisfies it'],
      rows: [
        [t('C1 Licensing'), t('Rights checks enforced in a trusted, central place. Clients can’t be trusted.', 'فحص الحقوق بيتطبّق في مكان مركزي موثوق. الـ clients مينفعش نثق فيها.')],
        [t('QA7 Security'), t('Tokens, key issuance, payment: centrally controlled & auditable.', 'الـ tokens وإصدار المفاتيح والدفع: متحكّم فيهم مركزيًا وينفع يتراجعوا (auditable).')],
        [t('FR4 Playlists'), t('A single authoritative copy avoids conflicts between devices.', 'نسخة واحدة ليها السلطة بتمنع التعارض بين الأجهزة.')],
        [t('QA3 Scalability'), t('Stateless servers behind load balancers scale horizontally.', 'سيرفرات من غير state ورا load balancers بتكبر أفقيًا.')],
        [t('C2 Many platforms'), t('One API contract. A BFF gateway adapts responses per device.', 'عقد API واحد. والـ BFF gateway بيظبط الردود لكل جهاز.')],
      ],
    },
    {
      kind: 'table',
      caption: t('Trade-offs and mitigations', 'الـ trade-offs وإزاي بنقلّلها'),
      headers: ['Weakness', 'Mitigation'],
      rows: [
        [t('Server = bottleneck / single point of failure', 'السيرفر = عنق زجاجة / نقطة فشل واحدة'), t('Replication, multi-region, caching, circuit breakers', 'التكرار، وأكتر من region، والكاش، والـ circuit breakers')],
        [t('Round-trip latency', 'زمن الرحلة رايح جاي'), t('Edge PoPs, gateway aggregation, client caching', 'نقاط edge قريبة، وتجميع في الـ gateway، وكاش عند الـ client')],
        [t('Bandwidth cost for heavy content', 'تكلفة الـ bandwidth للمحتوى التقيل'), t('Move audio to the CDN, a specialised client-server', 'انقل الصوت للـ CDN، وهو client-server متخصص')],
      ],
    },
    {
      kind: 'callout',
      tone: 'warning',
      title: t('Rejected: P2P for metadata and playlists', 'مرفوض: P2P للـ metadata والـ playlists'),
      body: t(
        'Authority and consistency can’t be enforced on **untrusted peers**, so licensing (C1) fails. A peer could lie about which tracks are available in a market, or two peers could hold conflicting versions of one playlist.',
        'السلطة والاتساق مينفعش يتطبّقوا على **peers مش موثوق فيها**، فالترخيص (C1) بيفشل. ممكن peer يكدب في أنهي أغاني متاحة في سوق معيّن، أو اتنين peers يبقى معاهم نسختين متعارضتين من نفس الـ playlist.',
      ),
    },

    part(t('Style 2 · Layered: inside each client application', 'Style 2 · Layered: جوّه كل تطبيق client')),
    {
      kind: 'definition',
      term: 'Layered architecture',
      definition: t(
        'Components are grouped into **layers**. Each layer offers services to the layer above and uses **only the layer below** (strict) or **any layer below** (relaxed).',
        'الـ components بتتجمّع في **طبقات (layers)**. كل طبقة بتقدّم خدمات للطبقة اللي فوقها، وبتستخدم **الطبقة اللي تحتها بس** (strict) أو **أي طبقة تحتها** (relaxed).',
      ),
    },
    {
      kind: 'diagram',
      id: 'w6-layered-client',
      title: t('Layers inside each client application', 'الطبقات جوّه كل تطبيق client'),
      caption: t(
        'Only the **top (UI)** and **bottom (OS)** layers change per platform. The **core** is written once and reused everywhere (constraint C2: many platforms).',
        'الطبقتين اللي **فوق (UI)** واللي **تحت (OS)** بس هم اللي بيتغيروا مع كل منصة. والـ **core** بيتكتب مرة واحدة وبيتستخدم في كل حتة (القيد C2: منصات كتير).',
      ),
    },
    {
      kind: 'idea',
      title: 'A sandwich with a shared filling',
      icon: 'layers',
      tone: 'lime',
      text: t(
        'iOS, Android, desktop, web, car and TV each get their own top slice (native UI) and bottom slice (OS adapters), but they all share the same filling: the playback, DRM, cache and logging core.',
        'كل من iOS وAndroid والديسكتوب والويب والعربية والتلفزيون بياخد الشريحة اللي فوق بتاعته (UI أصلي) والشريحة اللي تحت (adapters للـ OS)، بس كلهم بيتشاركوا نفس الحشو: الـ core بتاع التشغيل والـ DRM والكاش والـ logging.',
      ),
      analogy: t(
        'Like a franchise restaurant: the shop front and the local suppliers differ per city, but the recipe book in the kitchen is the same everywhere.',
        'زي مطعم فرانشايز: شكل المحل والموردين المحليين بيختلفوا من مدينة لمدينة، بس كتاب الوصفات في المطبخ واحد في كل حتة.',
      ),
    },

    part(t('Layered inside each backend service, and why it fits', 'Layered جوّه كل backend service، وليه مناسب')),
    {
      kind: 'diagram',
      id: 'w6-layered-service',
      title: t('Example: the Playlist Service', 'مثال: الـ Playlist Service'),
      caption: t(
        '**Domain logic is isolated** from transport (API) and storage (infrastructure). Swapping the NoSQL driver doesn’t touch playlist rules.',
        '**منطق الـ domain معزول** عن طريقة النقل (API) وعن التخزين (infrastructure). تبديل الـ NoSQL driver مبيلمسش قواعد الـ playlist.',
      ),
    },
    {
      kind: 'table',
      caption: t('Justification: how layering satisfies the requirements', 'التبرير: الـ layering بيحقق المتطلبات إزاي'),
      headers: ['Req.', 'How layering satisfies it'],
      rows: [
        [t('C2 Many platforms'), t('One **shared core** reused. Only top & bottom layers change per platform.', '**core واحد مشترك** بيتعاد استخدامه. والطبقتين اللي فوق وتحت بس بيتغيروا مع كل منصة.')],
        [t('QA6 Modifiability'), t('A UI redesign doesn’t touch the playback engine. A codec change doesn’t touch the UI.', 'إعادة تصميم الـ UI مبتلمسش الـ playback engine. وتغيير الـ codec مبيلمسش الـ UI.')],
        [t('QA7 Security'), t('DRM & key handling sit in a **protected core layer** the UI can’t bypass.', 'الـ DRM والتعامل مع المفاتيح قاعدين في **طبقة core محمية** الـ UI ميقدرش يتخطاها.')],
        [t('Testability'), t('Each layer tested with the **layer below mocked**.', 'كل طبقة بتتختبر و**الطبقة اللي تحتها mocked**.')],
      ],
    },

    part(t('Layered: trade-offs, and two kinds of view', 'Layered: الـ trade-offs، ونوعين من الـ views')),
    {
      kind: 'table',
      caption: t('What layering costs, and what it doesn’t address', 'الـ layering بيكلّف إيه، وإيه اللي مبيحلّوش'),
      headers: ['Weakness', 'Mitigation / note'],
      rows: [
        [t('Performance overhead from passing through layers', 'بطء من العدّي على طبقات كتير'), t('**Relaxed layering** on the audio data path: the playback engine writes directly to platform audio output.', '**Relaxed layering** على مسار داتا الصوت: الـ playback engine بيكتب على مخرج الصوت بتاع المنصة على طول.')],
        [t('“Sinkhole” anti-pattern: requests pass through layers without any logic', 'الـ anti-pattern “البالوعة” (sinkhole): الطلبات بتعدّي على طبقات من غير أي منطق'), t('Watch for it in simple CRUD services.', 'خلّي بالك منه في الـ CRUD services البسيطة.')],
        [t('Doesn’t address distribution: it structures one deployable unit', 'مبيتعاملش مع التوزيع: بينظّم وحدة نشر واحدة بس'), t('That’s why it is **combined with Client-Server**.', 'وده سبب إنه **بيتجمّع مع Client-Server**.')],
      ],
    },
    {
      kind: 'definition',
      term: 'Sinkhole anti-pattern',
      definition: t(
        'Requests fall straight through every layer without any layer adding logic — the layers cost time and code but give nothing back.',
        'الطلبات بتقع على طول من كل الطبقات من غير ما أي طبقة تضيف منطق — الطبقات بتكلّف وقت وكود ومبترجّعش أي فايدة.',
      ),
      detail: t(
        'Example: `getPlaylist(id)` goes API → domain → persistence → driver, and the domain layer just forwards the call. A few such paths are normal; if most requests look like this, the layering is ceremony.',
        'مثال: `getPlaylist(id)` بيعدّي API ← domain ← persistence ← driver، وطبقة الـ domain بتعدّي الطلب وخلاص. شوية مسارات كده عادي؛ بس لو أغلب الطلبات كده، يبقى الـ layering مجرد شكليات.',
      ),
    },
    {
      kind: 'versus',
      title: t('Teaching point: two kinds of view', 'نقطة مهمة: نوعين من الـ views'),
      left: { title: 'Module view (structural)', icon: 'code', tone: 'blue', tagline: t('How is the code organised?', 'الكود متنظّم إزاي؟') },
      right: { title: 'Component-and-connector view (runtime)', icon: 'activity', tone: 'violet', tagline: t('How do running parts interact?', 'الأجزاء الشغّالة بتتعامل مع بعض إزاي؟') },
      rows: [
        { aspect: 'Styles', left: t('Layered', 'Layered'), right: t('Client-Server · P2P · Messaging', 'Client-Server · P2P · Messaging') },
        { aspect: 'In Streamify', left: t('Layers inside the client and inside each service', 'الطبقات جوّه الـ client وجوّه كل service'), right: t('Client ↔ gateway ↔ services, CDN delivery, the event bus', 'Client ↔ gateway ↔ services، والتوصيل من الـ CDN، والـ event bus') },
      ],
      verdict: t('Common mistake #4: “Should we use Layered or Client-Server?” They answer **different questions**, so they are **combined, not compared**.', 'الغلطة الشائعة رقم 4: “نستخدم Layered ولا Client-Server؟” الاتنين بيجاوبوا على **أسئلة مختلفة**، فهم **بيتجمّعوا، مش بيتقارنوا**.'),
    },
    {
      kind: 'myths',
      items: [
        {
          myth: t('“Layered and Client-Server are rival options; pick one.”', '“Layered وClient-Server اختيارين متنافسين؛ اختار واحد.”'),
          fact: t('Client-Server says how deployed units talk at runtime; Layered says how the code inside each unit is organised. Streamify uses both at once.', 'Client-Server بيقول الوحدات المنشورة بتتكلم إزاي وقت التشغيل؛ وLayered بيقول الكود جوّه كل وحدة متنظّم إزاي. وStreamify بتستخدم الاتنين في نفس الوقت.'),
        },
        {
          myth: t('“Strict layering everywhere is always cleaner.”', '“الـ strict layering في كل حتة دايمًا أنضف.”'),
          fact: t('On the hot audio path, the extra hops cost latency, so Streamify relaxes layering there on purpose and keeps strict layering elsewhere.', 'على مسار الصوت الحساس، الخطوات الزيادة بتكلّف latency، فـ Streamify بتعمل relaxed layering هناك عن قصد وبتسيب الـ strict layering في باقي الأماكن.'),
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 4 · Selecting a style',
      title: 'Apply the method to S11 Ads',
      task: t(
        'The fit matrix leaves out **S11 Ads** (ad selection, insertion between tracks, impression reporting; dominant QAs: latency, accuracy). Apply the four steps: dominant QAs → candidate styles → evaluate against the ASRs → the choice, with one trade-off and one rejected alternative.',
        'مصفوفة الملاءمة مش فيها **S11 Ads** (اختيار الإعلان، وتشغيله بين الأغاني، وتسجيل مرات الظهور؛ الـ QAs المسيطرة: الـ latency والدقة). طبّق الأربع خطوات: الـ QAs المسيطرة ← الـ styles المرشّحة ← التقييم قصاد الـ ASRs ← الاختيار، ومعاه trade-off واحد وبديل مرفوض واحد.',
      ),
      hints: [
        t('S11 does two different jobs: deciding which ad to play, and counting that it was heard. Do they need the same style?', 'الـ S11 بيعمل شغلانتين مختلفتين: يقرر أنهي إعلان يشتغل، ويعد إنه اتسمع. هل محتاجين نفس الـ style؟'),
        t('Advertisers pay per impression — which earlier requirement does that resemble?', 'المعلنين بيدفعوا على كل مرة ظهور — ده شبه أنهي متطلب قبل كده؟'),
      ],
      answer: [
        {
          kind: 'table',
          headers: ['Step', 'S11 Ads (a model answer)'],
          rows: [
            [t('1 Dominant QAs'), t('Ad **decision**: latency (it sits between two tracks) + security of targeting data. **Impressions**: accuracy, no loss (advertisers pay per impression).', '**قرار** الإعلان: latency (قاعد بين أغنيتين) + أمان داتا الاستهداف. **مرات الظهور**: دقة، ومن غير ضياع (المعلنين بيدفعوا على كل ظهور).')],
            [t('2 Candidates'), t('Client-Server, Messaging, Pipe-and-Filter, P2P.', 'Client-Server، وMessaging، وPipe-and-Filter، وP2P.')],
            [t('3 Evaluate'), t('Decision → **Client-Server** (synchronous, authoritative, targeting stays server-side; prefetch the next ad to hide latency). Impressions → **Messaging** like play events (durable, at-least-once + dedupe), then a **P&F** batch for advertiser reports.', 'القرار ← **Client-Server** (متزامن، وليه السلطة، والاستهداف يفضل عند السيرفر؛ والـ prefetch للإعلان الجاي يخبّي الـ latency). ومرات الظهور ← **Messaging** زي الـ play events (متخزّن، at-least-once + dedupe)، وبعدها batch بـ **P&F** لتقارير المعلنين.')],
            [t('4 Record'), t('Trade-off: impression counts are eventually consistent (fine for daily reports). Rejected: P2P (untrusted peers could fake impressions), and sync REST for impressions (temporal coupling, lost events).', 'الـ Trade-off: أعداد الظهور eventually consistent (مقبول للتقارير اليومية). المرفوض: P2P (peers مش موثوقة ممكن تزوّر مرات ظهور)، وREST متزامن لمرات الظهور (ربط زمني، وevents بتضيع).')],
          ],
        },
        {
          kind: 'callout',
          tone: 'note',
          title: t('This is an extension exercise', 'ده تمرين إضافي'),
          body: t('The lecture’s matrix does not list S11; this answer applies the same reasoning. Notice that one subsystem can need two styles when it does two jobs with different QA profiles.', 'المصفوفة في المحاضرة مش فيها S11؛ والإجابة دي بتطبّق نفس طريقة التفكير. لاحظ إن subsystem واحد ممكن يحتاج اتنين styles لو بيعمل شغلانتين بصفات جودة مختلفة.'),
        },
      ],
    },
  ],
  keyTerms: [
    { term: 'Heterogeneous architecture', definition: t('A system whose styles are chosen per subsystem and then combined.', 'سيستم الـ styles بتاعته بتتختار لكل subsystem وبعدين بتتجمّع.') },
    { term: 'Style selection method', definition: t('Dominant QAs → candidate styles → evaluate against the ASRs → record the choice in an ADR.', 'الـ QAs المسيطرة ← الـ styles المرشّحة ← التقييم قصاد الـ ASRs ← تسجيل الاختيار في ADR.') },
    { term: 'Style fit matrix', definition: t('A table rating each candidate style against each subsystem’s dominant QAs, with the chosen style.', 'جدول بيقيّم كل style مرشّح قصاد الـ QAs المسيطرة على كل subsystem، ومعاه الـ style المختار.') },
    { term: 'Client-Server', definition: t('Servers provide services; clients send requests and wait; clients know servers, servers don’t know clients in advance.', 'السيرفرات بتقدّم خدمات؛ والـ clients بتبعت requests وتستنى؛ والـ clients عارفة السيرفرات، والسيرفرات مش عارفة الـ clients مسبقًا.') },
    { term: 'Layered (strict vs relaxed)', definition: t('Each layer serves the one above and uses only the layer below (strict) or any layer below (relaxed).', 'كل طبقة بتخدم اللي فوقها وبتستخدم اللي تحتها بس (strict) أو أي طبقة تحتها (relaxed).') },
    { term: 'Sinkhole anti-pattern', definition: t('Requests pass through layers that add no logic.', 'الطلبات بتعدّي على طبقات مبتضيفش أي منطق.') },
    { term: 'Module view vs C&C view', definition: t('Module view: how the code is organised (Layered). C&C view: how running parts interact (Client-Server, P2P, Messaging).', 'الـ Module view: الكود متنظّم إزاي (Layered). والـ C&C view: الأجزاء الشغّالة بتتعامل إزاي (Client-Server، P2P، Messaging).') },
    { term: 'BFF (Backend-for-Frontend)', definition: t('A gateway that adapts one API’s responses to each kind of device.', 'gateway بيظبط ردود الـ API الواحد لكل نوع جهاز.') },
  ],
  recap: [
    t('Ask “which style fits each subsystem, given its dominant QAs?”, never “which style does the system use?”.', 'اسأل “أنهي style يناسب كل subsystem حسب الـ QAs المسيطرة عليه؟”، عمرك ما تسأل “السيستم بيستخدم أنهي style؟”.'),
    t('Method: Dominant QAs → List candidates → Evaluate vs ASRs → Record an ADR (“Don’t Let Everyone Rush”).', 'الطريقة: الـ QAs المسيطرة ← المرشّحين ← التقييم قصاد الـ ASRs ← ADR (“Don’t Let Everyone Rush”).'),
    t('Fit matrix: Layered for the client, Client-Server for S2–S6, P2P → CDN for S7, P&F for S8/S10, Messaging for S9, Messaging + P&F for S12.', 'المصفوفة: Layered للـ client، وClient-Server لـ S2–S6، وP2P ← CDN لـ S7، وP&F لـ S8/S10، وMessaging لـ S9، وMessaging + P&F لـ S12.'),
    t('Client-Server gives one trusted authority (C1, QA7, FR4) and scales statelessly; a CDN is a specialised Client-Server. P2P was rejected for metadata.', 'Client-Server بيدّي سلطة واحدة موثوقة (C1، QA7، FR4) وبيكبر من غير state؛ والـ CDN شكل متخصص من Client-Server. والـ P2P اترفض للـ metadata.'),
    t('Layered: only UI and OS layers change per platform; domain isolated in services; relaxed on the audio path; beware sinkholes.', 'Layered: طبقتين الـ UI والـ OS بس بيتغيروا مع المنصة؛ والـ domain معزول في الـ services؛ وrelaxed على مسار الصوت؛ وخلّي بالك من الـ sinkholes.'),
    t('Layered is a module view, Client-Server a runtime view: combine them, don’t compare them.', 'Layered ده module view، وClient-Server ده runtime view: اجمعهم، متقارنهمش.'),
  ],
}
