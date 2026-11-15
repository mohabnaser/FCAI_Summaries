import type { Lesson } from '../../types'
import { part, t } from '../helpers'

/** Deck pages 45–51, 53, 55: the integrated architecture, ASR traceability, ADRs, ATAM-lite, common mistakes, discussion questions, readings. */
export const evaluate: Lesson = {
  id: 'w6-evaluate',
  weekId: 'week-6',
  order: 8,
  title: 'Putting It Together: Integration, ADRs and ATAM-lite',
  shortTitle: 'Integrate & evaluate',
  slides: [45, 46, 47, 48, 49, 50, 51, 53, 55],
  minutes: 24,
  tldr: t(
    'Streamify is **one system with five styles**: a layered client, three connector types (sync API, CDN bytes, async events), layered services, Pipe-and-Filter pipelines and a messaging backbone. The test of a good architecture: **every ASR traces to a style plus concrete tactics, and no style is there without an ASR**. Decisions are recorded as **ADRs** (context → decision → consequences, with rejected alternatives; old ones are *Superseded*). An **ATAM-lite** evaluation names **sensitivity points**, **trade-off points**, **risks** and **non-risks** — and every decision brings new risks.',
    'Streamify هو **سيستم واحد فيه خمس styles**: client متقسّم layers، وتلات أنواع connectors (API متزامن، bytes من الـ CDN، events غير متزامنة)، وخدمات layered، وpipelines بـ Pipe-and-Filter، وعمود فقري messaging. واختبار الـ architecture الكويسة: **كل ASR بيرجع لـ style ومعاه tactics واضحة، ومفيش style موجود من غير ASR وراه**. والقرارات بتتسجل كـ **ADRs** (سياق ← قرار ← نتايج، ومعاها البدائل المرفوضة؛ والقديمة بتبقى *Superseded*). وتقييم **ATAM-lite** بيسمّي الـ **sensitivity points** والـ **trade-off points** والـ **risks** والـ **non-risks** — وكل قرار بيجيب مخاطر جديدة.',
  ),
  blocks: [
    part(t('The integrated heterogeneous architecture', 'الـ architecture المتكاملة غير المتجانسة')),
    {
      kind: 'diagram',
      id: 'w6-integrated',
      title: t('Five styles, one system', 'خمس styles، سيستم واحد'),
      caption: t(
        '**Read it top-down:** one **layered** client → three **connector types** (sync API · CDN bytes · async events) → **layered** services, **P&F** pipelines and a **messaging** backbone.',
        '**اقراه من فوق لتحت:** client واحد **layered** ← تلات **أنواع connectors** (API متزامن · bytes من الـ CDN · events غير متزامنة) ← خدمات **layered**، وpipelines **P&F**، وعمود فقري **messaging**.',
      ),
    },
    {
      kind: 'cards',
      title: t('What each style does', 'كل style بيعمل إيه'),
      columns: 2,
      items: [
        { icon: 'layers', title: 'Layered', tone: 'blue', body: t('Organises **code inside each deployable unit** (client and every service).', 'بينظّم **الكود جوّه كل وحدة بتتعمل لها deploy** (الـ client وكل خدمة).') },
        { icon: 'server', title: 'Client-Server', tone: 'teal', body: t('Handles the **synchronous, authoritative, interactive** paths.', 'بيمسك المسارات **المتزامنة والموثوقة والتفاعلية**.') },
        { icon: 'network', title: 'P2P (historically)', tone: 'amber', body: t('Took load off **bandwidth-heavy, immutable, cacheable** delivery.', 'كان بيشيل الحمل عن التوصيل **التقيل في الـ bandwidth والثابت واللي ينفع يتعمله cache**.') },
        { icon: 'workflow', title: 'Pipe-and-Filter', tone: 'violet', body: t('Handles **bulk transformation** of content and data.', 'بيمسك **التحويل بالجملة** للمحتوى والداتا.') },
        { icon: 'megaphone', title: 'Messaging', tone: 'rose', body: t('The **backbone** that decouples producers of facts from their many consumers, and **feeds the pipelines**.', 'الـ **عمود الفقري** اللي بيفصل اللي بينتج الحقايق عن الـ consumers الكتير بتوعها، و**بيغذّي الـ pipelines**.') },
      ],
    },
    {
      kind: 'table',
      caption: t('ASR → style traceability', 'تتبّع الـ ASR ← الـ style'),
      headers: ['ASR', 'Primary style(s)', 'Supporting tactics'],
      rows: [
        [t('QA1 ≤ 250 ms'), t('Client-Server (CDN) + Layered core · historically P2P', 'Client-Server (CDN) + core متقسّم layers · وزمان P2P'), t('Local cache, prefetch, parallel key + chunk, small first chunk', 'cache محلي، prefetch، المفتاح والـ chunk بالتوازي، أول chunk صغير')],
        [t('QA3 15 M streams'), t('Client-Server (stateless, CDN) · historically P2P self-scaling', 'Client-Server (stateless، CDN) · وزمان P2P self-scaling'), t('Horizontal scaling, edge caching', 'Horizontal scaling وcaching على الـ edge')],
        [t('QA5 No event loss'), t('Messaging', 'Messaging'), t('Durable topics, client retry buffer, idempotent consumers', 'topics دايمة، retry buffer في الـ client، consumers idempotent')],
        [t('QA6 Independent deploy'), t('Messaging + services + Layered', 'Messaging + خدمات + Layered'), t('Owned data, versioned APIs, schema registry', 'كل خدمة ليها داتاها، APIs بـ versions، schema registry')],
        [t('C1 Licensing'), t('Client-Server (central authority)', 'Client-Server (سلطة مركزية)'), t('Server-side rights checks, encrypted audio, key service', 'فحص الحقوق على السيرفر، صوت متشفّر، key service')],
      ],
    },
    {
      kind: 'memorize',
      label: 'The test of a good architecture',
      text: 'Every ASR traces to at least one style and concrete tactics, and no style is there without an ASR behind it.',
      note: t(
        'Two directions: requirement → style (nothing important is unowned) and style → requirement (nothing is there for fashion).',
        'اتجاهين: متطلب ← style (مفيش حاجة مهمة من غير صاحب) وstyle ← متطلب (مفيش حاجة موجودة عشان الموضة).',
      ),
    },

    part(t('Architecture Decision Records (ADRs)', 'سجلات القرارات المعمارية (ADRs)')),
    {
      kind: 'definition',
      term: 'ADR',
      definition: t(
        'A short record of one architectural decision: **Context → Decision → Consequences**, with a **status** (Accepted, Superseded…) and, ideally, the **rejected alternatives**.',
        'سجل قصير لقرار معماري واحد: **السياق ← القرار ← النتايج**، ومعاه **status** (Accepted، Superseded…) والأحسن كمان **البدائل اللي اترفضت**.',
      ),
      detail: t(
        'ADRs can be short. The **Superseded** status keeps the history of the architecture instead of deleting it.',
        'الـ ADRs ممكن تبقى قصيرة. والـ status بتاع **Superseded** بيحفظ تاريخ الـ architecture بدل ما يمسحه.',
      ),
    },
    {
      kind: 'case',
      label: 'ADR-001 · Status: Superseded by ADR-004',
      title: 'Hybrid P2P + server audio delivery (2008)',
      beats: [
        { label: 'Context', icon: 'compass', tone: 'blue', text: t('Instant-play promise (QA1) · high bandwidth cost (C5) · desktop-dominated users · limited capital.', 'وعد التشغيل الفوري (QA1) · تكلفة bandwidth عالية (C5) · المستخدمين أغلبهم ديسكتوب · رأس مال محدود.') },
        { label: 'Decision', icon: 'gavel', tone: 'violet', text: t('Desktop clients act as **peers** serving encrypted cached chunks. Servers provide first chunks, tracking, authority and fallback.', 'الـ desktop clients بيشتغلوا **peers** بيقدّموا chunks متشفّرة من الـ cache. والسيرفرات بتدّي أول chunks والـ tracking والسلطة والـ fallback.') },
        { label: 'Consequences +', icon: 'up', tone: 'teal', text: t('Much lower server egress, self-scaling capacity.', 'egress أقل بكتير من السيرفرات، وسعة بتكبر لوحدها.') },
        { label: 'Consequences −', icon: 'down', tone: 'rose', text: t('Complex client, harder operations, depends on user resources, doesn’t help mobile.', 'client معقد، تشغيل أصعب، معتمد على موارد المستخدمين، ومابيفيدش الموبايل.') },
      ],
      lesson: t('Right for its context — and the context was time-bound.', 'صح لسياقه — والسياق ده كان ليه تاريخ صلاحية.'),
    },
    {
      kind: 'case',
      label: 'ADR-004 · Status: Accepted',
      title: 'Retire P2P in favour of server/CDN delivery (~2014)',
      beats: [
        { label: 'Context', icon: 'compass', tone: 'blue', text: t('Mobile-first usage · lower delivery costs · P2P operational complexity · goal of predictable QoS.', 'استخدام الموبايل أولًا · تكلفة توصيل أقل · تعقيد تشغيل الـ P2P · هدف QoS متوقعة.') },
        { label: 'Decision', icon: 'gavel', tone: 'violet', text: t('Serve all audio through **CDN + own infrastructure** (client-server). **Keep** aggressive client caching & prefetching.', 'وصّل كل الصوت عن طريق **CDN + بنية خاصة** (client-server). و**خلّي** الـ caching والـ prefetching القوي في الـ client.') },
        { label: 'Consequences +', icon: 'up', tone: 'teal', text: t('Simpler clients, predictable latency, works for all device types.', 'clients أبسط، latency متوقعة، وشغّال على كل أنواع الأجهزة.') },
        { label: 'Consequences −', icon: 'down', tone: 'rose', text: t('Higher direct bandwidth cost, more dependence on CDN providers.', 'تكلفة bandwidth مباشرة أعلى، واعتماد أكبر على مزوّدي الـ CDN.') },
      ],
      lesson: t('The evolution pair: one decision replaces another, and both stay on record.', 'الجوز ده بيوري التطور: قرار بيستبدل قرار، والاتنين بيفضلوا متسجلين.'),
    },
    {
      kind: 'case',
      label: 'ADR-002 · Status: Accepted',
      title: 'Async pub/sub messaging for client & business events',
      beats: [
        { label: 'Context', icon: 'compass', tone: 'blue', text: t('~700 K events/s peak · royalty-critical data (QA5) · many consumer teams (QA6) · playback must not block (QA1).', '~700 ألف event/ثانية في الذروة · داتا حرجة للـ royalties (QA5) · فرق consumers كتير (QA6) · التشغيل ماينفعش يتوقف (QA1).') },
        { label: 'Decision', icon: 'gavel', tone: 'violet', text: t('All events go through a **durable, partitioned pub/sub bus**, at-least-once. Consumers must be **idempotent**.', 'كل الـ events بتعدّي على **pub/sub bus دايم ومتقسّم partitions**، at-least-once. والـ consumers لازم يبقوا **idempotent**.') },
        { label: 'Rejected', icon: 'x', tone: 'amber', text: t('✕ synchronous REST ingestion (temporal coupling) · ✕ direct DB writes from clients (security, coupling) · ✕ nightly log shipping (latency, fragility).', '✕ استقبال REST متزامن (temporal coupling) · ✕ الـ clients تكتب في الـ DB مباشرة (أمان، coupling) · ✕ شحن logs بالليل (latency، هشاشة).') },
        { label: 'Consequences', icon: 'scale', tone: 'rose', text: t('Decoupling, burst absorption, replay · but eventual consistency, duplicates, schema governance & tracing needed.', 'فصل، وامتصاص موجات، وreplay · بس eventual consistency، وتكرار، ومحتاجين حوكمة schemas وtracing.') },
      ],
      lesson: t('The strongest form of ADR: three rejected alternatives, each with a reason. Reviewers can see what was considered.', 'أقوى شكل للـ ADR: تلات بدائل مرفوضة، وكل واحد بسببه. والمراجعين يقدروا يشوفوا إيه اللي اتفكر فيه.'),
    },
    {
      kind: 'case',
      label: 'ADR-003 · Status: Accepted',
      title: 'Ingestion as Pipe-and-Filter with durable queues',
      beats: [
        { label: 'Context', icon: 'compass', tone: 'blue', text: t('Large ingestion volumes · frequently added codecs & steps · stages with very different resource profiles (transcoding is CPU-heavy).', 'أحجام ingestion كبيرة · codecs وخطوات بتتضاف كتير · مراحل احتياجها للموارد مختلف جدًا (الـ transcoding تقيل على الـ CPU).') },
        { label: 'Decision', icon: 'gavel', tone: 'violet', text: t('Each step is an **independent, stateless filter**. Stages are linked by **durable queues**. Common formats are defined by **schemas**.', 'كل خطوة **filter مستقل من غير state**. والمراحل متوصّلة بـ **queues دايمة**. والأشكال المشتركة متعرّفة بـ **schemas**.') },
        { label: 'Consequences +', icon: 'up', tone: 'teal', text: t('Independent scaling, extensibility, restartability.', 'scaling مستقل، قابلية للتوسع، وإعادة تشغيل.') },
        { label: 'Consequences −', icon: 'down', tone: 'rose', text: t('End-to-end latency of minutes (acceptable for ingestion) · cost of keeping format contracts in sync.', 'latency من الأول للآخر بالدقايق (مقبولة للـ ingestion) · وتكلفة إن عقود الأشكال تفضل متزامنة.') },
      ],
      lesson: t('A consequence is acceptable when it does not touch an ASR: minutes of latency are fine where no listener is waiting.', 'النتيجة بتبقى مقبولة لما ماتلمسش ASR: دقايق latency مافيهاش مشكلة في مكان مفيش مستمع مستني فيه.'),
    },
    {
      kind: 'hook',
      title: t('An ADR in four beats — "S-C-D-C"', 'الـ ADR في أربع خطوات — "S-C-D-C"'),
      phrase: 'S-C-D-C',
      letters: [
        { letter: 'S', word: 'Status' },
        { letter: 'C', word: 'Context' },
        { letter: 'D', word: 'Decision' },
        { letter: 'C', word: 'Consequences (+ rejected)' },
      ],
    },

    part(t('Evaluating the architecture: ATAM-lite', 'تقييم الـ architecture: ATAM-lite')),
    {
      kind: 'versus',
      title: t('Two kinds of evaluation point', 'نوعين من نقاط التقييم'),
      left: { title: 'Sensitivity point', tagline: t('one decision, a big effect', 'قرار واحد، تأثير كبير'), icon: 'crosshair', tone: 'blue' },
      right: { title: 'Trade-off point', tagline: t('helps one QA, hurts another', 'بيفيد QA وبيضر واحدة تانية'), icon: 'scale', tone: 'amber' },
      rows: [
        { aspect: 'Definition', left: t('A single parameter that **strongly affects** one or more QAs.', 'parameter واحد **بيأثر جامد** على QA أو أكتر.'), right: t('A decision that **improves** one QA and **degrades** another.', 'قرار **بيحسّن** QA و**بيبوّظ** واحدة تانية.') },
        { aspect: 'What you do', left: t('Tune it carefully and monitor it.', 'اضبطه بحرص وراقبه.'), right: t('Choose consciously and record the price.', 'اختار وانت واعي وسجّل التمن.') },
      ],
    },
    {
      kind: 'cards',
      title: t('Sensitivity points in Streamify', 'الـ Sensitivity points في Streamify'),
      columns: 3,
      items: [
        { icon: 'database', title: 'Client cache size & prefetch policy', tone: 'blue', body: t('→ QA1 latency, QA8 cost, device storage.', '← latency بتاعة QA1، وتكلفة QA8، ومساحة الجهاز.') },
        { icon: 'split', title: 'Partitioning key of event topics', tone: 'violet', body: t('→ ordering guarantees vs. consumer parallelism.', '← ضمانات الترتيب ضد التوازي في الـ consumers.') },
        { icon: 'gauge', title: 'CDN cache-hit ratio', tone: 'teal', body: t('→ the **single largest lever** on cost and latency.', '← **أكبر ذراع** بيأثر على التكلفة والـ latency.') },
      ],
    },
    {
      kind: 'table',
      caption: t('Trade-off points', 'الـ Trade-off points'),
      headers: ['Decision', 'Improves', 'Degrades'],
      rows: [
        [t('P2P delivery'), t('Cost, scalability', 'التكلفة والـ scalability'), t('Predictability, client complexity, mobile support', 'إمكانية التوقع، وتعقيد الـ client، ودعم الموبايل')],
        [t('At-least-once messaging'), t('Reliability (no loss)', 'الاعتمادية (مفيش ضياع)'), t('Requires dedupe → complexity', 'محتاج dedupe ← تعقيد')],
        [t('Strict layering in client'), t('Modifiability, portability', 'الـ modifiability والـ portability'), t('Raw audio-path performance (→ relaxed layering there)', 'أداء مسار الصوت الخام (← relaxed layering هناك)')],
        [t('Many fine-grained services (QA6)'), t('Team autonomy', 'استقلالية الفرق'), t('Operational complexity, network latency', 'تعقيد التشغيل والـ latency بتاعة الشبكة')],
      ],
    },
    {
      kind: 'table',
      caption: t('Risks and non-risks', 'المخاطر واللي مش مخاطر'),
      headers: ['Finding', 'What’s at stake', 'Mitigation'],
      rows: [
        [t('Risk: the event schema changes without coordination and breaks downstream royalty jobs', 'Risk: الـ event schema بتتغير من غير تنسيق وبتكسر jobs الـ royalties اللي بعدها'), t('QA5, royalty correctness (BD3)', 'QA5 وصحة الـ royalties (BD3)'), t('Schema registry + compatibility checks in CI', 'Schema registry + فحوصات توافق في الـ CI')],
        [t('Risk: CDN provider outage', 'Risk: مزوّد الـ CDN يقع'), t('QA1, QA4 (playback availability)', 'QA1 وQA4 (توافر التشغيل)'), t('Multi-CDN strategy + origin fallback', 'استراتيجية أكتر من CDN + fallback للـ origin')],
        [t('Risk: stale geo-rights data in catalog caches leads to licensing violations', 'Risk: داتا حقوق جغرافية قديمة في الـ caches بتاعة الكتالوج تؤدي لمخالفات ترخيص'), t('C1 (licensing)', 'C1 (الترخيص)'), t('Short TTLs on rights data + server-side check at key issuance', 'TTLs قصيرة لداتا الحقوق + فحص على السيرفر وقت إصدار المفتاح')],
        [t('Non-risk: recommendation jobs run for hours', 'Non-risk: jobs الترشيحات بتاخد ساعات'), t('None — they are offline', 'ولا حاجة — دي offline'), t('Not needed: they don’t affect interactive QAs', 'مش محتاجة: مابتأثرش على الـ QAs التفاعلية')],
      ],
    },
    {
      kind: 'cards',
      columns: 2,
      items: [
        { icon: 'alert', title: 'Risks come from our own decisions', tone: 'rose', body: t('CDN dependency came from **ADR-004**. Schema coupling came from **ADR-002/003**. Every decision brings new risks.', 'الاعتماد على الـ CDN جه من **ADR-004**. والـ coupling في الـ schemas جه من **ADR-002/003**. وكل قرار بيجيب مخاطر جديدة.') },
        { icon: 'shield', title: 'Defence in depth for C1', tone: 'teal', body: t('Caches may be stale, so the **Key Service checks again** before handing out a key. **No key, no playback.**', 'الـ caches ممكن تبقى قديمة، فالـ **Key Service بيفحص تاني** قبل ما يدّي مفتاح. **مفيش مفتاح، مفيش تشغيل.**') },
      ],
    },

    part(t('Common student mistakes', 'الأخطاء الشائعة عند الطلبة')),
    {
      kind: 'table',
      caption: t('Check your assignment against these seven', 'راجع الـ assignment بتاعك على السبعة دول'),
      headers: ['#', 'Mistake', 'What this case showed instead'],
      rows: [
        [t('1'), t('"One style for everything." "Spotify is microservices / client-server."', '"style واحد لكل حاجة." "Spotify هي microservices / client-server."'), t('Styles are applied **per concern** and combined.', 'الـ styles بتتطبق **لكل concern** وبتتجمع.')],
        [t('2'), t('Unmeasurable QAs: "fast", "scalable".', 'QAs ماتتقاسش: "سريع"، "scalable".'), t('Six-part scenarios with response measures (≤ 250 ms median).', 'سيناريوهات من ست أجزاء فيها response measures (≤ 250 ms median).')],
        [t('3'), t('Ignoring connectors: boxes without sync/async, durability, direction.', 'تجاهل الـ connectors: صناديق من غير sync/async ولا durability ولا اتجاه.'), t('A connector catalog as a first-class element.', 'connector catalog كعنصر أساسي.')],
        [t('4'), t('Confusing views: Layered vs. Client-Server.', 'الخلط بين الـ views: Layered ضد Client-Server.'), t('Module view and runtime view **complement** each other.', 'الـ module view والـ runtime view **بيكمّلوا** بعض.')],
        [t('5'), t('Justifying with fashion: "We used Kafka because it’s popular."', 'التبرير بالموضة: "استخدمنا Kafka عشان مشهور."'), t('Every choice mapped to an ASR or constraint.', 'كل اختيار مربوط بـ ASR أو constraint.')],
        [t('6'), t('Forgetting evolution: never asking "when would this become wrong?"', 'نسيان التطور: عمرك ما سألت "إمتى ده هيبقى غلط؟"'), t('The P2P → CDN story · ADR Superseded status.', 'قصة P2P ← CDN · والـ status بتاع Superseded في الـ ADR.')],
        [t('7'), t('Pure P2P for licensed content.', 'P2P صافي لمحتوى مرخّص.'), t('Licensing needs a central authority (C1) → **hybrid** P2P.', 'الترخيص محتاج سلطة مركزية (C1) ← P2P **hybrid**.')],
      ],
    },
    {
      kind: 'callout',
      tone: 'key',
      title: t('Self-test', 'اختبر نفسك'),
      body: t(
        'For each style in your design, can you name **the ASR it serves, one trade-off, and one rejected alternative**? If not, the justification is incomplete.',
        'لكل style في التصميم بتاعك، تقدر تسمّي **الـ ASR اللي بيخدمه، وtrade-off واحد، وبديل واحد اترفض**؟ لو لأ، يبقى التبرير ناقص.',
      ),
    },
    {
      kind: 'hook',
      title: t('Per style, always three answers — "ATR"', 'لكل style، دايمًا تلات إجابات — "ATR"'),
      phrase: 'A-T-R',
      letters: [
        { letter: 'A', word: 'ASR it serves' },
        { letter: 'T', word: 'Trade-off it costs' },
        { letter: 'R', word: 'Rejected alternative' },
      ],
    },

    part(t('Discussion questions — think, pair, share', 'أسئلة للمناقشة — فكّر، ناقش، شارك')),
    {
      kind: 'callout',
      tone: 'note',
      title: t('No single right answer', 'مفيش إجابة واحدة صح'),
      body: t(
        'A strong answer **names the requirement or constraint it depends on**, and says **under what conditions the answer would change**.',
        'الإجابة القوية **بتسمّي المتطلب أو الـ constraint اللي معتمدة عليه**، وبتقول **في أنهي ظروف الإجابة هتتغير**.',
      ),
    },
    {
      kind: 'practice',
      stage: 'Discussion · Q1',
      title: 'Why is audio delivery Client-Server even when served from a CDN?',
      task: t(
        'What makes a CDN different from a "classic" server — and why is it still the same style rather than a new one?',
        'إيه اللي بيفرّق الـ CDN عن السيرفر "التقليدي" — وليه برضه هو نفس الـ style مش style جديد؟',
      ),
      hints: [
        t('Recall the definition: who initiates, who knows whom, who is authoritative?', 'افتكر التعريف: مين بيبدأ، مين يعرف مين، ومين صاحب السلطة؟'),
        t('Compare with P2P: does a phone ever *serve* another phone through a CDN?', 'قارن بالـ P2P: هل الموبايل عمره *بيخدم* موبايل تاني عن طريق الـ CDN؟'),
      ],
      answer: [
        {
          kind: 'list',
          items: [
            t('**Same roles:** the client sends a request (HTTP range request) and waits; the edge server answers. Clients know the servers; servers don’t know clients in advance. Nobody but the provider serves bytes — that is Client-Server.', '**نفس الأدوار:** الـ client بيبعت طلب (HTTP range request) ويستنى؛ والـ edge server بيرد. الـ clients يعرفوا السيرفرات؛ والسيرفرات ماتعرفش الـ clients مسبقًا. ومحدش غير المزوّد بيقدّم bytes — يبقى ده Client-Server.'),
            t('**What is different:** many replicated servers **near the user**, serving **immutable, cacheable** content (derived constraint #2), often run by a **third party**. It is Client-Server specialised by **replication + caching tactics**, not a new set of element types or rules.', '**الفرق:** سيرفرات كتير متكررة **قريبة من المستخدم**، بتقدّم محتوى **ثابت وينفع يتعمله cache** (derived constraint رقم 2)، وغالبًا **طرف تالت** هو اللي مشغّلها. يعني Client-Server متخصص بـ **tactics التكرار والـ caching**، مش مجموعة عناصر أو قواعد جديدة.'),
            t('**Depends on:** QA1 and QA3 (latency, scale) and audio being immutable. **Would change if** content stopped being cacheable (e.g., every stream personalised per user) — then edge caching loses its power.', '**معتمد على:** QA1 وQA3 (latency وscale) وإن الصوت ثابت. **هيتغير لو** المحتوى بطّل يتعمله cache (زي لو كل stream بقى مخصص لكل مستخدم) — ساعتها الـ caching على الـ edge بيفقد قوته.'),
          ],
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Discussion · Q2',
      title: 'Where would a Broker or Event Sourcing help in the Playlist Service?',
      task: t(
        'Think about **collaborative editing** and **version history** of playlists. Where does each pattern earn its place, and what does it cost?',
        'فكّر في **التعديل الجماعي** و**تاريخ النسخ** بتاع الـ playlists. كل pattern بيستاهل مكانه فين، وبيكلّف إيه؟',
      ),
      hints: [
        t('Event sourcing stores *changes* (add track, move track) instead of only the current list.', 'الـ event sourcing بيخزّن *التغييرات* (ضيف تراك، حرّك تراك) بدل القايمة الحالية بس.'),
        t('Who needs to hear about a playlist change besides the editor?', 'مين محتاج يعرف بتغيير الـ playlist غير اللي بيعدّل؟'),
      ],
      answer: [
        {
          kind: 'cards',
          columns: 2,
          items: [
            { icon: 'scroll', title: 'Event sourcing', tone: 'violet', body: t('Store each `applyChange` as an event; the playlist is the replay of its events. Gives **version history**, undo, and a natural way to **merge concurrent edits** by collaborators (FR4). Cost: rebuilding state, snapshots, event-schema evolution.', 'خزّن كل `applyChange` كـ event؛ والـ playlist هي إعادة تشغيل الـ events بتاعتها. بيدّي **تاريخ نسخ** وundo وطريقة طبيعية **لدمج التعديلات المتزامنة** من المتعاونين (FR4). التمن: إعادة بناء الحالة، وsnapshots، وتطوير الـ event schema.') },
            { icon: 'megaphone', title: 'Broker (pub/sub)', tone: 'rose', body: t('Publish `playlist.changes` so **followers, notifications, recommendations and other devices** react without the Playlist Service knowing them (QA6). Cost: eventual consistency for followers — fine, since only the editor needs read-your-writes.', 'انشر `playlist.changes` عشان **المتابعين والإشعارات والترشيحات والأجهزة التانية** يتفاعلوا من غير ما الـ Playlist Service يعرفهم (QA6). التمن: eventual consistency للمتابعين — ودي مقبولة، لأن اللي بيعدّل بس هو اللي محتاج read-your-writes.') },
          ],
        },
        {
          kind: 'callout',
          tone: 'insight',
          title: t('When the answer changes', 'إمتى الإجابة تتغير'),
          body: t(
            'If playlists were single-owner and history wasn’t a feature, plain CRUD on a partitioned store is simpler — event sourcing would be complexity without an ASR.',
            'لو الـ playlists ليها صاحب واحد والتاريخ مش feature، يبقى CRUD عادي على store متقسّم أبسط — والـ event sourcing هيبقى تعقيد من غير ASR.',
          ),
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Discussion · Q3',
      title: 'Pipe-and-Filter and Messaging both use queues. What conceptually distinguishes them?',
      task: t(
        'Answer in terms of **purpose**, **topology** and **what happens to the data**.',
        'جاوب من ناحية **الهدف** و**الـ topology** و**إيه اللي بيحصل للداتا**.',
      ),
      hints: [t('One transforms toward a result; the other announces facts.', 'واحد بيحوّل لحد نتيجة؛ والتاني بيعلن حقايق.')],
      answer: [
        {
          kind: 'list',
          items: [
            t('**Pipe-and-Filter** = a designed **chain of transformations**: each filter reshapes the data and hands it to a known next stage; the queue is just the pipe between two stages.', '**Pipe-and-Filter** = **سلسلة تحويلات** متصممة: كل filter بيغيّر شكل الداتا ويسلّمها لمرحلة معروفة بعده؛ والـ queue مجرد pipe بين مرحلتين.'),
            t('**Messaging** = **distribution of facts**: a producer announces an event to a topic; any number of unknown consumers subscribe, each using the same fact differently. The point is **decoupling** (time, space, synchronisation), not transformation.', '**Messaging** = **توزيع حقايق**: الـ producer بيعلن event على topic؛ وأي عدد من الـ consumers المجهولين بيعملوا subscribe، وكل واحد بيستخدم نفس الحقيقة بشكل مختلف. والهدف هو **الفصل** (وقت، مكان، تزامن)، مش التحويل.'),
            t('**Depends on** QA5/QA6 for messaging and throughput/extensibility for P&F. They **compose**: the bus feeds the royalty and recommendation pipelines.', '**معتمد على** QA5/QA6 للـ messaging والـ throughput/extensibility للـ P&F. والاتنين **بيتركّبوا**: الـ bus بيغذّي pipelines الـ royalties والترشيحات.'),
          ],
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Discussion · Q4',
      title: 'What would have to change for a pure P2P design to become acceptable?',
      task: t(
        'Pure P2P = no central servers at all. Which requirements or constraints block it today, and how would they have to change?',
        'P2P صافي = مفيش سيرفرات مركزية خالص. أنهي متطلبات أو constraints مانعاه النهارده، ولازم تتغير إزاي؟',
      ),
      hints: [
        t('Look at what the servers still did in the hybrid: authority, first chunk, fallback.', 'بص على اللي السيرفرات كانت لسه بتعمله في الـ hybrid: السلطة، أول chunk، الـ fallback.'),
        t('Look at the business drivers: who must be paid for every play?', 'بص على الـ business drivers: مين لازم يتدفع له على كل تشغيلة؟'),
      ],
      answer: [
        {
          kind: 'table',
          headers: ['Today’s blocker', 'What would have to change'],
          rows: [
            [t('C1 Licensing / DRM, per-country rights'), t('Content is **free or openly licensed** (e.g., public-domain or Creative-Commons audio), so nobody must enforce rights.', 'المحتوى يبقى **مجاني أو مرخّص بشكل مفتوح** (زي صوت public-domain أو Creative-Commons)، فمحدش محتاج يفرض حقوق.')],
            [t('BD3 / FR8 royalties: every play accounted for'), t('No per-play payment, or a trusted decentralised ledger accepted by rights holders.', 'مفيش دفع لكل تشغيلة، أو ledger لامركزي موثوق أصحاب الحقوق موافقين عليه.')],
            [t('FR1 accounts & subscriptions, QA7 security'), t('No paid tiers or premium-only features to protect.', 'مفيش باقات مدفوعة أو features للـ premium بس محتاجة حماية.')],
            [t('QA1 ≤ 250 ms with mobile peers'), t('Users mostly on always-on, well-connected desktops / TVs, or relaxed latency targets.', 'المستخدمين أغلبهم على ديسكتوب / TV شغالين على طول ومتوصّلين كويس، أو أهداف latency أرحم.')],
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: t('The pattern of a strong answer', 'شكل الإجابة القوية'),
          body: t(
            'Each row names a requirement and the condition that would remove it. With **all** of them relaxed, pure P2P becomes viable — that is why file-sharing networks could be pure P2P and Streamify could not.',
            'كل صف بيسمّي متطلب والظرف اللي هيشيله. ولو **كلهم** اتساهلوا، الـ P2P الصافي بيبقى ممكن — وده سبب إن شبكات مشاركة الملفات قدرت تبقى P2P صافي وStreamify لأ.',
          ),
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Discussion · Q5',
      title: 'How does Conway’s Law (the squad model) show up in the Stage 2 decomposition?',
      task: t(
        'Spotify organises engineers in small autonomous **squads**. Point to where that organisation is visible in the subsystems S1–S12 and in the requirements.',
        'Spotify بتنظّم المهندسين في **squads** صغيرة مستقلة. وريني فين التنظيم ده باين في الـ subsystems من S1 لـ S12 وفي المتطلبات.',
      ),
      hints: [
        t('Which decomposition criterion is literally "who changes it, and how often"?', 'أنهي معيار تقسيم هو حرفيًا "مين بيغيّره، وكل قد إيه"؟'),
        t('Which QA scenario talks about a squad deploying in under a day?', 'أنهي QA scenario بيتكلم عن squad بتعمل deploy في أقل من يوم؟'),
      ],
      answer: [
        {
          kind: 'list',
          items: [
            t('**Criterion 4 (rate of change & team ownership)** is Conway’s Law made explicit: squads own services end-to-end, so the boxes follow team boundaries.', '**المعيار رقم 4 (معدل التغيير وملكية الفريق)** هو Conway’s Law بشكل صريح: الـ squads بتمتلك الخدمات من الأول للآخر، فالصناديق بتمشي على حدود الفرق.'),
            t('**QA6** (a squad changes the recommendation algorithm and deploys independently in < 1 day) only works if Recs (S10) is its own subsystem with its own data — **derived constraint #3: no shared databases**.', '**QA6** (squad بتغيّر خوارزمية الترشيحات وتعمل deploy لوحدها في أقل من يوم) مش هتنفع غير لو الترشيحات (S10) subsystem لوحده بداتاه — **derived constraint رقم 3: مفيش databases مشتركة**.'),
            t('**Messaging** lets a new team add a consumer without asking producer teams — the communication structure of the org matches the event topology.', 'والـ **Messaging** بيخلي أي فريق جديد يضيف consumer من غير ما يستأذن فرق الـ producers — هيكل التواصل في المؤسسة بيطابق الـ topology بتاعة الـ events.'),
            t('**Would change if** the company were one small team: then fewer, coarser subsystems (even a modular monolith) would fit better — fine-grained services cost operational complexity (a trade-off point).', '**هيتغير لو** الشركة كانت فريق واحد صغير: ساعتها subsystems أقل وأكبر (حتى modular monolith) هتبقى أنسب — الخدمات الصغيرة الكتير تمنها تعقيد في التشغيل (trade-off point).'),
          ],
        },
      ],
    },

    part(t('References & further reading', 'المراجع وقراءات إضافية')),
    {
      kind: 'cards',
      columns: 2,
      items: [
        {
          icon: 'book',
          title: 'Case-specific (public sources)',
          tone: 'blue',
          body: t(
            'Kreitz & Niemelä, *Spotify – Large Scale, Low Latency, P2P Music-on-Demand Streaming*, IEEE P2P 2010 · Spotify Engineering Blog, *Spotify’s Event Delivery – The Road to the Cloud* (I–III), 2016 · Kniberg & Ivarsson, *Scaling Agile @ Spotify*, 2012 · Spotify open source: Luigi, Scio, Backstage · Parnas, *On the Criteria to Be Used in Decomposing Systems into Modules*, CACM 1972 · S. Brown, *The C4 Model* (c4model.com).',
            'مصادر خاصة بالحالة: ورقة Kreitz وNiemelä عن الـ P2P في Spotify (2010)، ومدونة Spotify عن توصيل الـ events (2016)، وScaling Agile في Spotify (2012)، والـ open source بتاعهم (Luigi وScio وBackstage)، وورقة Parnas عن معايير التقسيم (1972)، وموديل C4.',
          ),
        },
        {
          icon: 'library',
          title: 'Architecture foundations',
          tone: 'violet',
          body: t(
            'Bass, Clements & Kazman, *Software Architecture in Practice*, 4th ed., 2021 · Shaw & Garlan, *Software Architecture: Perspectives on an Emerging Discipline*, 1996 · Taylor, Medvidović & Dashofy, *Software Architecture: Foundations, Theory, and Practice*, 2009 · Hohpe & Woolf, *Enterprise Integration Patterns*, 2003 · Buschmann et al., *Pattern-Oriented Software Architecture* Vol. 1, 1996 · Kleppmann, *Designing Data-Intensive Applications*, 2017.',
            'أساسيات الـ architecture: كتاب Bass وزمايله (الطبعة الرابعة)، وShaw وGarlan، وTaylor وزمايله، وEnterprise Integration Patterns، وPOSA الجزء الأول، وDesigning Data-Intensive Applications.',
          ),
        },
      ],
    },
  ],
  keyTerms: [
    { term: 'Heterogeneous architecture', definition: t('A system that combines several styles, each applied where its strengths match the dominant QAs.', 'سيستم بيجمع كذا style، وكل واحد متطبق في المكان اللي نقط قوته بتطابق الـ QAs الغالبة فيه.') },
    { term: 'ASR traceability', definition: t('Every ASR maps to a style plus tactics, and every style maps back to an ASR.', 'كل ASR مربوط بـ style ومعاه tactics، وكل style راجع لـ ASR.') },
    { term: 'Architecture Decision Record (ADR)', definition: t('A short record: status, context, decision, consequences, rejected alternatives.', 'سجل قصير: status وسياق وقرار ونتايج وبدائل مرفوضة.') },
    { term: 'Sensitivity point', definition: t('One parameter or decision with a big effect on one or more QAs (e.g., CDN cache-hit ratio).', 'parameter أو قرار واحد ليه تأثير كبير على QA أو أكتر (زي نسبة الـ cache-hit في الـ CDN).') },
    { term: 'Trade-off point', definition: t('A decision that improves one QA and degrades another (e.g., at-least-once: reliability vs complexity).', 'قرار بيحسّن QA وبيبوّظ واحدة تانية (زي at-least-once: الاعتمادية ضد التعقيد).') },
    { term: 'Risk / non-risk', definition: t('A risk is a decision that may endanger a QA and needs mitigation; a non-risk is a decision shown to be safe.', 'الـ risk قرار ممكن يهدد QA ومحتاج تخفيف؛ والـ non-risk قرار اتثبت إنه آمن.') },
    { term: 'Defence in depth', definition: t('Checking a critical rule at more than one place, e.g., rights checked again at key issuance.', 'فحص قاعدة حرجة في أكتر من مكان، زي فحص الحقوق تاني وقت إصدار المفتاح.') },
  ],
  recap: [
    t('One system, five styles: layered client, three connector types, layered services, P&F pipelines, messaging backbone.', 'سيستم واحد وخمس styles: client layered، وتلات أنواع connectors، وخدمات layered، وpipelines P&F، وعمود فقري messaging.'),
    t('Good architecture test: every ASR traces to a style + tactics; no style without an ASR.', 'اختبار الـ architecture الكويسة: كل ASR بيرجع لـ style + tactics؛ ومفيش style من غير ASR.'),
    t('ADRs: status, context, decision, consequences, rejected alternatives; ADR-001 superseded by ADR-004.', 'الـ ADRs: status وسياق وقرار ونتايج وبدائل مرفوضة؛ وADR-001 اتستبدل بـ ADR-004.'),
    t('ATAM-lite: sensitivity points, trade-off points, risks (with mitigations) and non-risks; risks come from our own decisions.', 'الـ ATAM-lite: sensitivity points وtrade-off points ومخاطر (ومعاها التخفيف) وnon-risks؛ والمخاطر بتيجي من قراراتنا.'),
    t('Seven mistakes to avoid; self-test per style: ASR served, one trade-off, one rejected alternative.', 'سبع أخطاء تتجنبها؛ واختبار لكل style: الـ ASR اللي بيخدمه، وtrade-off واحد، وبديل واحد اترفض.'),
  ],
}
