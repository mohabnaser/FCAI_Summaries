import type { Lesson } from '../../types'
import { part, t } from '../helpers'

/** Slides 7–11: functional requirements, six-part quality-attribute scenarios, QA1–QA8 and constraints C1–C5. */
export const requirements: Lesson = {
  id: 'w6-requirements',
  weekId: 'week-6',
  order: 2,
  title: 'Stage 1: Requirements You Can Measure',
  shortTitle: 'Requirements',
  slides: [7, 8, 9, 10, 11],
  minutes: 15,
  tldr: t(
    'Stage 1 writes down **what** Streamify must do (FR1–FR10, MoSCoW prioritised) and **how well** — as **six-part quality-attribute scenarios**: source, stimulus, artifact, environment, response, **response measure**. “The system should be fast” can’t be tested; “on a cache miss under normal load, playback starts in ≤ 250 ms median, ≤ 1 s p99” can. Eight scenarios (QA1–QA8) cover latency, continuity, scale, availability, event reliability, deployability, security and cost. **Constraints** (C1–C5) are not traded off — you **design within them**, and some, like C5, expire.',
    'المرحلة 1 بتكتب Streamify لازم **يعمل إيه** (FR1–FR10، مترتبين بـ MoSCoW) و**بأي جودة** — في شكل **سيناريوهات quality attribute من ست أجزاء**: source وstimulus وartifact وenvironment وresponse و**response measure**. “السيستم لازم يبقى سريع” مينفعش تختبرها؛ لكن “لو الأغنية مش في الكاش وتحت حمل عادي، التشغيل يبدأ في ≤ 250 ms (الوسيط) و≤ 1 s (p99)” ينفع. تمن سيناريوهات (QA1–QA8) بيغطّوا الـ latency والاستمرارية والحجم والـ availability وموثوقية الـ events والـ deploy والأمان والتكلفة. أما **القيود** (C1–C5) فمبنعملش عليها trade-off — إحنا **بنصمم جوّاها**، وبعضها زي C5 ليه تاريخ انتهاء.',
  ),
  blocks: [
    part(t('Functional requirements: what the system does', 'المتطلبات الوظيفية: السيستم بيعمل إيه')),
    {
      kind: 'table',
      caption: t('Core subset, MoSCoW prioritised (“shall” = must, “could” = could have)', 'جزء أساسي، مترتب بـ MoSCoW (“shall” = لازم، “could” = ممكن)'),
      headers: ['ID', 'Requirement'],
      rows: [
        [t('FR1'), t('Users **shall** register, log in and manage a subscription (free / premium).', 'المستخدم **لازم** يسجّل ويدخل ويدير اشتراكه (مجاني / premium).')],
        [t('FR2'), t('Users **shall** search the catalog by track, artist, album, playlist, podcast.', 'المستخدم **لازم** يدوّر في الكتالوج بالأغنية أو الفنان أو الألبوم أو الـ playlist أو البودكاست.')],
        [t('FR3'), t('Users **shall** stream a track on demand, with seek, skip, pause.', 'المستخدم **لازم** يشغّل أي أغنية عند الطلب، ويقدّم ويعدّي ويوقف.')],
        [t('FR4'), t('Users **shall** create, edit, share and follow playlists.', 'المستخدم **لازم** يعمل ويعدّل ويشارك ويتابع playlists.')],
        [t('FR5'), t('Premium users **shall** download tracks for offline playback (DRM-protected).', 'مستخدم الـ premium **لازم** ينزّل الأغاني للتشغيل offline (محمية بـ DRM).')],
        [t('FR6'), t('The system **could** recommend content (home feed, weekly personalised playlists).', 'السيستم **ممكن** يرشّح محتوى (الصفحة الرئيسية، playlists أسبوعية مخصصة).')],
        [t('FR7'), t('Distributors **shall** ingest/submit new audio and metadata.', 'الموزّعين **لازم** يرفعوا صوت وmetadata جديدة.')],
        [t('FR8'), t('The system **shall** record **every play** for royalty calculation and analytics.', 'السيستم **لازم** يسجّل **كل تشغيلة** لحساب الـ royalties والتحليلات.')],
        [t('FR9'), t('Free-tier users **shall** hear targeted audio ads between tracks.', 'مستخدم الباقة المجانية **لازم** يسمع إعلانات صوتية مستهدفة بين الأغاني.')],
        [t('FR10'), t('Users **could** continue playback across devices (“Connect” handoff).', 'المستخدم **ممكن** يكمّل التشغيل من جهاز لجهاز (الـ “Connect” handoff).')],
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: t('Watch FR3, FR5, FR7 and FR8', 'خلي عينك على FR3 وFR5 وFR7 وFR8'),
      body: t(
        'They look like simple features, but each leads to a **different architectural style** later: streaming (FR3, FR5) → **Client-Server / P2P**, ingestion (FR7) → **Pipe-and-Filter**, recording every play (FR8) → **Messaging**.',
        'شكلهم features بسيطة، بس كل واحد هيودّي لـ **style معماري مختلف** بعدين: الـ streaming (FR3 وFR5) ← **Client-Server / P2P**، والرفع (FR7) ← **Pipe-and-Filter**، وتسجيل كل تشغيلة (FR8) ← **Messaging**.',
      ),
    },

    part(t('Quality-attribute scenarios: six parts', 'سيناريوهات الـ quality attributes: ست أجزاء')),
    {
      kind: 'flow',
      title: t('The six parts, using QA1 (play latency)', 'الست أجزاء، بمثال QA1 (latency التشغيل)'),
      steps: [
        { icon: 'user', label: 'Source / actor', tone: 'blue', detail: t('A listener.', 'مستمع.') },
        { icon: 'zap', label: 'Stimulus / action', tone: 'blue', detail: t('Presses play on a track.', 'بيدوس play على أغنية.') },
        { icon: 'package', label: 'Artifact', tone: 'violet', detail: t('The playback path (client + audio delivery).', 'مسار التشغيل (الـ client + توصيل الصوت).') },
        { icon: 'thermometer', label: 'Environment', tone: 'violet', detail: t('Track not in local cache · normal load.', 'الأغنية مش في الكاش المحلي · حمل عادي.') },
        { icon: 'activity', label: 'Response', tone: 'teal', detail: t('Playback starts.', 'التشغيل بيبدأ.') },
        { icon: 'ruler', label: 'Response measure', tone: 'teal', detail: t('≤ 250 ms median · ≤ 1 s p99.', '≤ 250 ms الوسيط · ≤ 1 s الـ p99.') },
      ],
    },
    {
      kind: 'hook',
      title: t('The six parts in order', 'الست أجزاء بالترتيب'),
      phrase: 'S-S-A-E-R-M',
      letters: [
        { letter: 'S', word: 'Source' },
        { letter: 'S', word: 'Stimulus' },
        { letter: 'A', word: 'Artifact' },
        { letter: 'E', word: 'Environment' },
        { letter: 'R', word: 'Response' },
        { letter: 'M', word: 'Measure' },
      ],
      body: t(
        '“**S**ome **S**ongs **A**re **E**asy **R**equirements to **M**easure.” *Who* does *what* to *which part*, *under which conditions*, *what happens*, and *how much*.',
        '“**S**ome **S**ongs **A**re **E**asy **R**equirements to **M**easure.” *مين* عمل *إيه* في *أنهي جزء*، *تحت أنهي ظروف*، *حصل إيه*، و*بكام*.',
      ),
    },
    {
      kind: 'versus',
      title: t('Not acceptable vs acceptable', 'مش مقبول ضد مقبول'),
      left: { title: 'Not acceptable', icon: 'x', tone: 'rose' },
      right: { title: 'Acceptable', icon: 'check', tone: 'teal' },
      rows: [
        {
          aspect: 'Statement',
          left: t('“The system should be fast.” “Playback should be quick and reliable.”', '“السيستم لازم يبقى سريع.” “التشغيل لازم يبقى سريع ويعتمد عليه.”'),
          right: t('“On a cache miss under normal load, playback starts in **≤ 250 ms (median), ≤ 1 s (p99)**.”', '“لو الأغنية مش في الكاش وتحت حمل عادي، التشغيل يبدأ في **≤ 250 ms (الوسيط)، ≤ 1 s (p99)**.”'),
        },
        { aspect: 'Testable?', left: t('No — fast for whom, when, how fast?', 'لأ — سريع لمين، وإمتى، وقد إيه؟'), right: t('Yes — you can measure it in a load test.', 'أيوه — تقيسه في load test.') },
        { aspect: 'Compare designs?', left: t('No — every design is “fast”.', 'لأ — أي تصميم “سريع”.'), right: t('Yes — and you can **trade it off** against other qualities.', 'أيوه — وتقدر **تعمل عليه trade-off** قصاد جودات تانية.') },
      ],
    },
    {
      kind: 'definition',
      term: 'Median and p99',
      definition: t(
        '**Median (p50)**: half of the plays start faster than this. **p99**: 99 % of plays start faster than this — it captures the slow tail that users actually complain about.',
        '**الوسيط (p50)**: نص التشغيلات بتبدأ أسرع من الرقم ده. **p99**: 99 % من التشغيلات بتبدأ أسرع منه — يعني بيمسك الذيل البطيء اللي الناس فعلًا بتشتكي منه.',
      ),
    },

    part(t('The eight scenarios QA1–QA8', 'التمن سيناريوهات QA1–QA8')),
    {
      kind: 'table',
      caption: t('Performance, scalability, availability', 'الأداء، والقابلية للتوسع، والإتاحة'),
      headers: ['ID', 'Quality attribute', 'Scenario', 'Response measure'],
      rows: [
        [t('QA1'), t('Performance (latency)'), t('Listener presses play on a track not in local cache, normal load.', 'المستمع يدوس play على أغنية مش في الكاش، حمل عادي.'), t('Playback starts **≤ 250 ms median, ≤ 1 s p99**.', 'التشغيل يبدأ في **≤ 250 ms الوسيط، ≤ 1 s p99**.')],
        [t('QA2'), t('Performance (continuity)'), t('Track playing on a variable mobile network.', 'أغنية شغالة على شبكة موبايل متقلبة.'), t('Stutter (buffer underrun) in **< 1 %** of playbacks.', 'تقطيع (buffer underrun) في **< 1 %** من التشغيلات.')],
        [t('QA3'), t('Scalability'), t('Concurrent streams grow **5 M → 15 M** at peak (e.g. New Year’s Eve).', 'الـ streams المتزامنة تزيد **من 5 M لـ 15 M** في الذروة (زي ليلة رأس السنة).'), t('No degradation of QA1; scales **horizontally** without redesign.', 'QA1 ميتأثرش؛ والتوسع **أفقي** من غير إعادة تصميم.')],
        [t('QA4'), t('Availability'), t('A whole data-centre region fails.', 'region كاملة من الـ data centres تقع.'), t('Cached & CDN-served playback continues; core APIs restored in **≤ 5 min**; playback availability **≥ 99.95 %/year**.', 'التشغيل من الكاش والـ CDN يكمّل؛ والـ APIs الأساسية ترجع في **≤ 5 دقايق**؛ وإتاحة التشغيل **≥ 99.95 % في السنة**.')],
      ],
    },
    {
      kind: 'table',
      caption: t('Reliability, modifiability, security, cost', 'الموثوقية، والقابلية للتعديل، والأمان، والتكلفة'),
      headers: ['ID', 'Quality attribute', 'Scenario', 'Response measure'],
      rows: [
        [t('QA5'), t('Reliability (data integrity)'), t('Client sends a play event while offline or during a backend outage.', 'الـ client يبعت play event وهو offline أو والـ backend واقع.'), t('Delivered **at least once + de-duplicated**; no loss of important events.', 'يوصل **مرة على الأقل + يتشال التكرار**؛ ومفيش event مهم يضيع.')],
        [t('QA6'), t('Modifiability / deployability'), t('A squad changes the recommendation algorithm.', 'squad بيغيّر خوارزمية الترشيحات.'), t('Deployed **independently**, without cross-team coordination, in **< 1 day**.', 'ينزل **لوحده** من غير تنسيق مع فرق تانية، في **أقل من يوم**.')],
        [t('QA7'), t('Security'), t('An attacker tries to extract raw audio from the client.', 'مهاجم بيحاول يطلّع الصوت الخام من الـ client.'), t('Audio **encrypted at rest & in transit**; keys bound to device/user.', 'الصوت **متشفر وهو متخزن وهو بيتنقل**؛ والمفاتيح مربوطة بالجهاز/المستخدم.')],
        [t('QA8'), t('Cost efficiency'), t('Bandwidth demand grows **2×**.', 'الطلب على الـ bandwidth يتضاعف **2×**.'), t('Cost per stream-hour grows **sub-linearly** (caching, CDN, compression).', 'تكلفة ساعة الـ stream تزيد **أبطأ من الخطي** (caching وCDN وضغط).')],
      ],
    },
    {
      kind: 'cards',
      title: t('Three scenarios that already point at the design', 'تلات سيناريوهات بيشاوروا على التصميم من دلوقتي'),
      columns: 3,
      items: [
        {
          icon: 'shield',
          title: 'QA4 → the client must survive alone',
          tone: 'blue',
          body: t('Playback must survive even when backend APIs are down. So the **client and the CDN** need to keep working on their own.', 'التشغيل لازم يكمّل حتى لو الـ backend APIs واقعة. يبقى **الـ client والـ CDN** لازم يشتغلوا لوحدهم.'),
        },
        {
          icon: 'database',
          title: 'QA5 → Messaging',
          tone: 'amber',
          body: t('Rules out **“fire-and-forget” telemetry**. It needs durable, buffered, **replayable** event transport — which leads to **Messaging**.', 'بيلغي فكرة **telemetry “ارمي وانسى”**. محتاج نقل events دائم ومتخزن مؤقتًا و**ينفع يتعاد** — وده بيودّي لـ **Messaging**.'),
        },
        {
          icon: 'coins',
          title: 'QA8 + C5 → P2P',
          tone: 'teal',
          body: t('Cost plus an expensive CDN in 2008 is why Spotify originally used **listeners’ devices** to deliver music — which leads to **P2P**.', 'التكلفة + إن الـ CDN كان غالي في 2008 هو السبب إن Spotify في الأول استخدم **أجهزة المستمعين** لتوصيل الموسيقى — وده بيودّي لـ **P2P**.'),
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 1 · Requirements',
      title: 'Fix a vague requirement',
      task: t(
        'A teammate wrote: **“Search should be quick.”** Rewrite it as a six-part scenario for FR2 with a measurable response.',
        'زميلك كتب: **“البحث لازم يبقى سريع.”** اكتبها تاني كسيناريو من ست أجزاء لـ FR2 بـ response يتقاس.',
      ),
      hints: [
        t('Who types, what do they type, and under what load? Then pick a number for the median and for p99.', 'مين بيكتب، وبيكتب إيه، وتحت أنهي حمل؟ وبعدين اختار رقم للوسيط ورقم للـ p99.'),
        t('Search is interactive, like autocomplete — think about what feels instant while typing.', 'البحث تفاعلي زي الـ autocomplete — فكّر إيه اللي بيحسس إنه فوري وانت بتكتب.'),
      ],
      answer: [
        {
          kind: 'table',
          headers: ['Part', 'Search scenario'],
          rows: [
            [t('Source'), t('A listener', 'مستمع')],
            [t('Stimulus'), t('Types a query (e.g. an artist name with a typo)', 'بيكتب بحث (مثلًا اسم فنان بغلطة إملائية)')],
            [t('Artifact'), t('Search service and its index (S5)', 'خدمة البحث والـ index بتاعها (S5)')],
            [t('Environment'), t('Peak evening load, market = Egypt', 'حمل الذروة بالليل، السوق = مصر')],
            [t('Response'), t('Ranked results, fuzzy-matched, only tracks available in that market', 'نتايج مترتبة، بمطابقة تقريبية، وبس الأغاني المتاحة في السوق ده')],
            [t('Measure'), t('≤ 100 ms median, ≤ 300 ms p99 per keystroke', '≤ 100 ms الوسيط، ≤ 300 ms p99 لكل حرف')],
          ],
        },
        {
          kind: 'callout',
          tone: 'note',
          title: t('Any sensible numbers are fine', 'أي أرقام منطقية تنفع'),
          body: t(
            'The point is not the exact number but that it **can be tested** and **compared** between designs. Notice the environment also sneaks in a licensing rule (market) — scenarios often reveal hidden requirements.',
            'المهم مش الرقم بالظبط، المهم إنه **يتختبر** و**يتقارن** بين التصميمات. ولاحظ إن الـ environment دخّل قاعدة ترخيص (السوق) — السيناريوهات كتير بتكشف متطلبات مستخبية.',
          ),
        },
      ],
    },

    part(t('Constraints: non-negotiable', 'القيود: مفيهاش تفاوض')),
    {
      kind: 'table',
      caption: t('Limits the architecture has to work within', 'حدود الـ architecture لازم يشتغل جوّاها'),
      headers: ['ID', 'Constraint', 'Architectural consequence'],
      rows: [
        [t('C1'), t('**Licensing**: contracts require DRM + per-country availability rules.', '**الترخيص**: العقود بتطلب DRM + قواعد إتاحة لكل بلد.'), t('Key Service, encrypted audio, geo-rules in Catalog (QA7).', 'Key Service، وصوت متشفر، وقواعد جغرافية في الـ Catalog (QA7).')],
        [t('C2'), t('**Heterogeneous clients**: iOS, Android, desktop, web, speakers, cars, consoles, TVs.', '**Clients متنوعة**: iOS وAndroid وdesktop وweb وسماعات وعربيات وconsoles وتلفزيونات.'), t('Gateway / Backend-for-Frontend, shared client core (layering).', 'Gateway / Backend-for-Frontend، وcore مشترك للـ client (layering).')],
        [t('C3'), t('**Mobile limits**: battery, data plans, frequent loss of connectivity.', '**حدود الموبايل**: البطارية، وباقات النت، والشبكة اللي بتفصل كتير.'), t('Local cache, buffering, on-device event buffering (QA2, QA5).', 'كاش محلي، وbuffering، وتخزين الـ events على الجهاز (QA2 وQA5).')],
        [t('C4'), t('**Regulatory**: GDPR and similar personal-data laws.', '**القوانين**: GDPR وقوانين البيانات الشخصية الشبهها.'), t('Data ownership per service, controlled data-platform access.', 'كل service مالكة بياناتها، ودخول متحكم فيه على منصة الداتا.')],
        [t('C5'), t('**Historic (2008)**: CDN bandwidth was expensive; a start-up with limited capital.', '**تاريخي (2008)**: الـ bandwidth بتاع الـ CDN كان غالي؛ وstart-up فلوسها محدودة.'), t('Offload delivery to listeners’ devices → **hybrid P2P** (QA8).', 'نقل التوصيل لأجهزة المستمعين ← **P2P هجين** (QA8).')],
      ],
    },
    {
      kind: 'hook',
      title: t('The five constraints', 'الخمس قيود'),
      phrase: 'L-H-M-R-H',
      letters: [
        { letter: 'L', word: 'Licensing' },
        { letter: 'H', word: 'Heterogeneous clients' },
        { letter: 'M', word: 'Mobile limits' },
        { letter: 'R', word: 'Regulatory (GDPR)' },
        { letter: 'H', word: 'Historic cost (2008)' },
      ],
      body: t('“**L**abels **H**ate **M**issing **R**oyalty **H**istory.”', '“**L**abels **H**ate **M**issing **R**oyalty **H**istory.”'),
    },
    {
      kind: 'versus',
      title: t('Quality attribute vs constraint', 'Quality attribute ضد constraint'),
      left: { title: 'Quality attribute', icon: 'scale', tone: 'blue', tagline: t('A dial', 'مؤشر تقدر تحرّكه') },
      right: { title: 'Constraint', icon: 'lock', tone: 'rose', tagline: t('A wall', 'حيطة') },
      rows: [
        { aspect: 'Negotiable?', left: t('Yes — you **trade it off** (more latency for lower cost…).', 'أيوه — بتعمل عليه **trade-off** (latency أكتر قصاد تكلفة أقل…).'), right: t('No — you **design within it**.', 'لأ — إنت **بتصمم جوّاه**.') },
        { aspect: 'Example', left: t('QA8: cost should grow sub-linearly.', 'QA8: التكلفة تزيد أبطأ من الخطي.'), right: t('C1: no DRM, no licence — no music at all.', 'C1: من غير DRM مفيش ترخيص — يعني مفيش موسيقى أصلًا.') },
      ],
    },
    {
      kind: 'callout',
      tone: 'warning',
      title: t('C5 is time-bound', 'C5 ليه تاريخ صلاحية'),
      body: t(
        'When CDN costs **decreased** and mobile became dominant, C5 **no longer applied** — and the P2P design built on it was retired. Always ask of a constraint: *is this still true, and when would it stop being true?*',
        'لما تكاليف الـ CDN **قلّت** والموبايل بقى هو الأساس، C5 **ماعادش موجود** — والتصميم الـ P2P اللي متبني عليه اتشال. اسأل دايمًا عن أي قيد: *هو لسه صح؟ وإمتى هيبطل يبقى صح؟*',
      ),
    },
  ],
  keyTerms: [
    { term: 'Functional requirement (FR)', definition: t('What the system must do, e.g. FR3 stream a track on demand.', 'السيستم لازم يعمل إيه، زي FR3 تشغيل أغنية عند الطلب.') },
    { term: 'MoSCoW', definition: t('Prioritisation into Must, Should, Could and Won’t have; “shall” marks a must, “could” a nice-to-have.', 'ترتيب أولويات لـ Must وShould وCould وWon’t؛ و“shall” معناها لازم و“could” معناها حاجة لطيفة لو حصلت.') },
    { term: 'Quality-attribute scenario', definition: t('A six-part, measurable requirement: source, stimulus, artifact, environment, response, response measure.', 'متطلب يتقاس من ست أجزاء: source وstimulus وartifact وenvironment وresponse وresponse measure.') },
    { term: 'Response measure', definition: t('The number that makes a scenario testable, e.g. ≤ 250 ms median, ≤ 1 s p99.', 'الرقم اللي بيخلي السيناريو يتختبر، زي ≤ 250 ms الوسيط و≤ 1 s p99.') },
    { term: 'p99', definition: t('The value 99 % of measurements stay under; it describes the slow tail.', 'القيمة اللي 99 % من القياسات تحتها؛ وبتوصف الذيل البطيء.') },
    { term: 'Constraint', definition: t('A non-negotiable limit you design within (licensing, platforms, mobile limits, law, historic cost), not a quality you trade off.', 'حد مفيهوش تفاوض بتصمم جوّاه (ترخيص، منصات، حدود موبايل، قانون، تكلفة تاريخية)، مش جودة بتعمل عليها trade-off.') },
    { term: 'At least once + de-duplicated', definition: t('QA5’s delivery rule: an event may arrive more than once but is never lost, and duplicates are removed.', 'قاعدة التوصيل في QA5: الـ event ممكن يوصل أكتر من مرة بس عمره ما يضيع، والتكرار بيتشال.') },
  ],
  recap: [
    t('FR1–FR10, MoSCoW: FR3/FR5 (streaming), FR7 (ingestion) and FR8 (record every play) each lead to a different style.', 'FR1–FR10 بـ MoSCoW: FR3/FR5 (streaming) وFR7 (الرفع) وFR8 (تسجيل كل تشغيلة) كل واحد بيودّي لـ style مختلف.'),
    t('Six-part scenario: Source → Stimulus → Artifact → Environment → Response → Response measure.', 'السيناريو ست أجزاء: Source ← Stimulus ← Artifact ← Environment ← Response ← Response measure.'),
    t('“Fast” is not a requirement; “≤ 250 ms median, ≤ 1 s p99 on a cache miss” is.', '“سريع” مش متطلب؛ “≤ 250 ms الوسيط و≤ 1 s p99 لو مش في الكاش” هو المتطلب.'),
    t('QA1 latency, QA2 stutter, QA3 15 M streams, QA4 region failure, QA5 no event loss, QA6 deploy < 1 day, QA7 encrypted audio, QA8 sub-linear cost.', 'QA1 latency، QA2 تقطيع، QA3 15 M stream، QA4 وقوع region، QA5 مفيش event يضيع، QA6 deploy في أقل من يوم، QA7 صوت متشفر، QA8 تكلفة أبطأ من الخطي.'),
    t('Constraints C1–C5 are walls, not dials; C5 (expensive CDN, 2008) expired and took P2P with it.', 'القيود C1–C5 حيطان مش مؤشرات؛ وC5 (CDN غالي، 2008) انتهى وأخد الـ P2P معاه.'),
  ],
}
