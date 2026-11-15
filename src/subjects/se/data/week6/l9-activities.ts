import type { Lesson } from '../../types'
import { part, t } from '../helpers'

/** Deck pages 52 and 54: the four in-class activities (solved) and the take-home assignment brief with its rubric. */
export const activities: Lesson = {
  id: 'w6-activities',
  weekId: 'week-6',
  order: 9,
  title: 'Practise the Method: In-Class Activities and the Assignment',
  shortTitle: 'Activities & assignment',
  slides: [52, 54],
  minutes: 25,
  tldr: t(
    'Four activities practise one stage each: **A** write six-part QA scenarios (offline playback, Connect handoff), **B** critique a decomposition (merge Search into Catalog), **C** debate hybrid P2P for a 2024 start-up, **D** design the **PlayEvent** schema so "a play counts once" under at-least-once delivery. Then the **take-home assignment**: apply the four stages to one system (ride-hailing, collaborative editor, video conferencing or OTA updates) with five deliverables, graded on requirements, decomposition, elements, style selection and evaluation.',
    'أربع أنشطة كل واحد بيتمرّن على مرحلة: **A** اكتب QA scenarios من ست أجزاء (تشغيل offline، والـ Connect handoff)، **B** انتقد تقسيم (دمج الـ Search في الـ Catalog)، **C** ناقش الـ hybrid P2P لـ start-up في 2024، **D** صمّم الـ schema بتاع **PlayEvent** بحيث "التشغيلة تتحسب مرة واحدة" مع توصيل at-least-once. وبعدين **الـ take-home assignment**: طبّق الأربع مراحل على سيستم واحد (ride-hailing أو محرر مستندات جماعي أو video conferencing أو تحديثات OTA) بخمس deliverables، والتقييم على المتطلبات والتقسيم والعناصر واختيار الـ style والتقييم.',
  ),
  blocks: [
    {
      kind: 'lead',
      text: t(
        'Reading a case study is not the same as doing one. Each activity below takes one stage of the method and asks you to apply it to a new corner of Streamify. **Try first** — on paper, with a timer — then reveal the model answer and compare.',
        'إنك تقرا case study مش زي إنك تعملها. كل نشاط تحت بياخد مرحلة من الطريقة ويطلب منك تطبّقها على حتة جديدة من Streamify. **جرّب الأول** — على ورقة، وبتايمر — وبعدين اكشف الإجابة النموذجية وقارن.',
      ),
    },
    {
      kind: 'table',
      caption: t('The four activities at a glance', 'الأربع أنشطة في لمحة'),
      headers: ['Activity', 'Stage practised', 'Time · format'],
      rows: [
        [t('A · Requirements'), t('Stage 1 — six-part QA scenarios', 'المرحلة 1 — QA scenarios من ست أجزاء'), t('15 min · pairs', '15 دقيقة · اتنين اتنين')],
        [t('B · Decomposition critique'), t('Stage 2 — decomposition criteria', 'المرحلة 2 — معايير التقسيم'), t('15 min · groups', '15 دقيقة · مجموعات')],
        [t('C · Style debate'), t('Stage 4 — style selection & evolution', 'المرحلة 4 — اختيار الـ style والتطور'), t('20 min · two teams', '20 دقيقة · فريقين')],
        [t('D · Messaging design'), t('Stage 3/4 — connector & message design', 'المرحلة 3/4 — تصميم الـ connector والرسالة'), t('15 min', '15 دقيقة')],
      ],
    },

    part(t('Activity A · Requirements', 'النشاط A · المتطلبات')),
    {
      kind: 'practice',
      stage: 'Activity A · Stage 1',
      title: 'Write two six-part QA scenarios: offline playback (FR5) and Connect handoff (FR10)',
      task: t(
        'For each feature write **Source, Stimulus, Artifact, Environment, Response, Response measure**. Then say **which subsystems** each scenario affects.',
        'لكل feature اكتب **Source وStimulus وArtifact وEnvironment وResponse وResponse measure**. وبعدين قول **أنهي subsystems** كل سيناريو بيأثر عليها.',
      ),
      hints: [
        t('Offline: what environment makes this scenario interesting? (Hint: no network, maybe for weeks.) What could go wrong — licensing?', 'الـ Offline: أنهي environment بيخلي السيناريو ده مثير؟ (تلميح: مفيش شبكة، يمكن لأسابيع.) إيه اللي ممكن يبوظ — الترخيص؟'),
        t('Connect: the stimulus is "transfer playback to the speaker". Measure the gap the user hears, and the position accuracy.', 'الـ Connect: الـ stimulus هو "انقل التشغيل للسماعة". قيس الفجوة اللي المستخدم بيسمعها، ودقة المكان في التراك.'),
        t('A response measure must be a number you could test.', 'الـ response measure لازم يبقى رقم تقدر تختبره.'),
      ],
      answer: [
        {
          kind: 'table',
          caption: t('QA-A1 · Offline playback (FR5) — availability + security', 'QA-A1 · تشغيل offline (FR5) — availability + security'),
          headers: ['Part', 'Scenario'],
          rows: [
            [t('Source'), t('A premium listener', 'مستمع premium')],
            [t('Stimulus'), t('Plays a downloaded track', 'بيشغّل تراك متحمّل')],
            [t('Artifact'), t('Client playback engine, local cache, DRM / key store', 'محرك التشغيل في الـ client، والـ cache المحلي، ومخزن الـ DRM / المفاتيح')],
            [t('Environment'), t('Device offline (flight mode), last online check ≤ 30 days ago', 'الجهاز offline (وضع الطيران)، وآخر مرة اتصل ≤ 30 يوم')],
            [t('Response'), t('Track plays from local encrypted storage; no network call is attempted', 'التراك بيشتغل من التخزين المحلي المتشفّر؛ ومفيش أي محاولة اتصال بالشبكة')],
            [t('Response measure'), t('Playback starts ≤ 200 ms in 99 % of attempts; 0 % of downloads playable after 30 days offline or on another device', 'التشغيل بيبدأ ≤ 200 ms في 99 % من المحاولات؛ و0 % من التحميلات تشتغل بعد 30 يوم offline أو على جهاز تاني')],
          ],
        },
        {
          kind: 'table',
          caption: t('QA-A2 · Connect handoff (FR10) — performance + consistency', 'QA-A2 · الـ Connect handoff (FR10) — performance + consistency'),
          headers: ['Part', 'Scenario'],
          rows: [
            [t('Source'), t('A listener using the phone app', 'مستمع بيستخدم تطبيق الموبايل')],
            [t('Stimulus'), t('Transfers the current session to a smart speaker', 'بينقل الجلسة الحالية لسماعة ذكية')],
            [t('Artifact'), t('Connect state service, push channel, both clients', 'خدمة حالة الـ Connect، وقناة الـ push، والـ clientين')],
            [t('Environment'), t('Both devices online on the same account, normal load', 'الجهازين online على نفس الحساب، وحمل عادي')],
            [t('Response'), t('Speaker resumes the same track, position and queue; phone stops', 'السماعة بتكمّل نفس التراك والمكان والـ queue؛ والموبايل بيقف')],
            [t('Response measure'), t('Audible gap ≤ 1 s (p95); resume position within ± 1 s; queue identical', 'الفجوة المسموعة ≤ 1 s (p95)؛ ومكان الاستكمال في حدود ± 1 s؛ والـ queue مطابقة')],
          ],
        },
        {
          kind: 'cards',
          title: t('Affected subsystems', 'الـ subsystems المتأثرة'),
          columns: 2,
          items: [
            { icon: 'lock', title: 'Offline (FR5)', tone: 'violet', body: t('**S1** client (cache, DRM decryption), **S7** key service (keys bound to device, expiry), **S3** subscription (premium check), **S4** catalog (rights can expire), **S9** (plays logged offline, sent later — QA5).', '**S1** الـ client (الـ cache وفك الـ DRM)، و**S7** الـ key service (مفاتيح مربوطة بالجهاز ولها صلاحية)، و**S3** الاشتراك (فحص الـ premium)، و**S4** الكتالوج (الحقوق ممكن تنتهي)، و**S9** (التشغيلات بتتسجل offline وتتبعت بعدين — QA5).') },
            { icon: 'refresh', title: 'Connect (FR10)', tone: 'teal', body: t('**S1** both clients, **S2** gateway with a **persistent push connection** (server push connector), **S3** identity (same account, device list), **S9** (handoff event).', '**S1** الـ clientين، و**S2** الـ gateway بـ **اتصال push دايم** (connector من نوع server push)، و**S3** الهوية (نفس الحساب وقايمة الأجهزة)، و**S9** (event الـ handoff).') },
          ],
        },
        {
          kind: 'callout',
          tone: 'insight',
          title: t('What the scenarios reveal', 'السيناريوهات كشفت إيه'),
          body: t(
            'Writing FR5 as a scenario surfaced a **security** requirement (expiry, device binding) hiding inside a "simple" feature — the feedback loop from Stage 1 to Stage 4 in action.',
            'كتابة FR5 كسيناريو طلّعت متطلب **أمان** (صلاحية وربط بالجهاز) مستخبي جوّه feature "بسيطة" — وده الـ feedback loop من المرحلة 1 للمرحلة 4 وهو شغّال.',
          ),
        },
      ],
    },

    part(t('Activity B · Decomposition critique', 'النشاط B · نقد التقسيم')),
    {
      kind: 'practice',
      stage: 'Activity B · Stage 2',
      title: 'Merge Search (S5) into Catalog (S4): good idea?',
      task: t(
        'Propose the merged decomposition. List **2 benefits + 2 drawbacks**. Which **decomposition criterion** does the merge violate or improve?',
        'اقترح التقسيم بعد الدمج. اكتب **2 مميزات + 2 عيوب**. وأنهي **معيار تقسيم** الدمج بيكسره أو بيحسّنه؟',
      ),
      hints: [
        t('Go through the five criteria one by one: bounded context, information hiding, QA profiles, rate of change / team, data gravity.', 'امشي على الخمس معايير واحد واحد: bounded context، information hiding، QA profiles، معدل التغيير / الفريق، data gravity.'),
        t('Compare the dominant QAs of S4 (availability, read performance) and S5 (latency), and their stores (wide-column NoSQL vs inverted index).', 'قارن الـ QAs الغالبة في S4 (availability وأداء القراءة) وS5 (latency)، والـ stores بتاعتهم (wide-column NoSQL ضد inverted index).'),
      ],
      answer: [
        {
          kind: 'versus',
          left: { title: 'Benefits of merging', icon: 'up', tone: 'teal' },
          right: { title: 'Drawbacks of merging', icon: 'down', tone: 'rose' },
          rows: [
            { aspect: 'Consistency', left: t('Search results always match catalog metadata and **geo rules** — no index lag after a track is published or withdrawn.', 'نتايج البحث دايمًا مطابقة لـ metadata الكتالوج و**القواعد الجغرافية** — مفيش تأخير في الـ index بعد ما تراك يتنشر أو يتسحب.'), right: t('Search’s **rebuilt-often inverted index** and ranking experiments now share a deployable with the catalog — a ranking change risks catalog availability.', 'الـ **inverted index اللي بيتعاد بناؤه كتير** وتجارب الترتيب بقت في نفس الـ deployable مع الكتالوج — أي تغيير في الترتيب ممكن يهدد توافر الكتالوج.') },
            { aspect: 'Simplicity', left: t('One service, one team, fewer network hops and no `catalog.track-published` consumer to maintain.', 'خدمة واحدة، فريق واحد، hops أقل على الشبكة، ومفيش consumer لـ `catalog.track-published` لازم يتصان.'), right: t('**Different QA profiles** are forced into one compromise: catalog favours availability and read throughput, search favours keystroke latency and heavy CPU ranking — they cannot scale separately.', '**QA profiles مختلفة** اتجبرت على حل وسط واحد: الكتالوج بيفضّل الـ availability والـ read throughput، والبحث بيفضّل latency كل ضغطة زرار وترتيب تقيل على الـ CPU — ومايقدروش يكبروا كل واحد لوحده.') },
          ],
          verdict: t(
            '**Violates criterion 3 (different QA profiles)** and **criterion 4 (rate of change / team)** — ranking changes weekly, metadata rules rarely. It weakens **information hiding** (the search engine choice leaks into the catalog). It arguably **improves** nothing on bounded context, since search *reads* catalog data but does not own it. Keep them separate and connect them with the `catalog.track-published` event.',
            '**بيكسر المعيار 3 (QA profiles مختلفة)** و**المعيار 4 (معدل التغيير / الفريق)** — الترتيب بيتغير كل أسبوع، وقواعد الـ metadata نادرًا. وبيضعّف الـ **information hiding** (اختيار محرك البحث بيتسرّب للكتالوج). ومش بيحسّن حاجة في الـ bounded context، لأن البحث *بيقرا* داتا الكتالوج بس مش صاحبها. خلّيهم منفصلين ووصّلهم بالـ event بتاع `catalog.track-published`.',
          ),
        },
      ],
    },

    part(t('Activity C · Style debate', 'النشاط C · مناظرة الـ style')),
    {
      kind: 'dilemma',
      label: 'Activity C · the motion',
      title: 'Hybrid P2P for a 2024 start-up?',
      scenario: t(
        '"In 2024, a new streaming start-up in an **emerging market** with **expensive bandwidth** and mostly **desktop / smart-TV users** should use **hybrid P2P** delivery." Two teams: for vs. against, using the factors that retired P2P.',
        '"في 2024، start-up جديدة للـ streaming في **سوق ناشئ** فيه **bandwidth غالية** والمستخدمين أغلبهم **ديسكتوب / Smart TV** لازم تستخدم توصيل **hybrid P2P**." فريقين: مع وضد، باستخدام العوامل اللي لغت الـ P2P.',
      ),
      options: [
        { label: 'For', tone: 'teal', text: t('The 2008 conditions are back: C5-style cost pressure, always-on devices, popular-skewed catalog.', 'ظروف 2008 رجعت: ضغط تكلفة زي C5، وأجهزة شغالة على طول، وكتالوج الشعبية فيه متركزة.') },
        { label: 'Against', tone: 'rose', text: t('CDNs are cheap and everywhere now; complexity and user concerns remain; mobile will grow.', 'الـ CDNs بقت رخيصة وفي كل حتة؛ والتعقيد وقلق المستخدمين لسه موجودين؛ والموبايل هيكبر.') },
      ],
      question: 'Which side wins, and under what conditions would the other side win?',
      lens: [
        t('**Go through the five retirement factors (MC-GRiP) for *this* context:** Mobile — not dominant here (desktop/TV) → favours P2P. Cost — bandwidth expensive → favours P2P. Grew — a start-up with limited capital → favours P2P. Risk & complexity — still true → against. Predictable QoS — needed for TV → against, unless servers remain the fallback.', '**امشي على عوامل الإلغاء الخمسة (MC-GRiP) في السياق *ده*:** الموبايل — مش غالب هنا (ديسكتوب/TV) ← في صالح الـ P2P. التكلفة — الـ bandwidth غالية ← في صالح الـ P2P. النمو — start-up برأس مال محدود ← في صالح الـ P2P. المخاطر والتعقيد — لسه موجودين ← ضد. QoS متوقعة — مطلوبة للـ TV ← ضد، إلا لو السيرفرات فضلت الـ fallback.'),
        t('**A strong verdict:** *for*, as a **hybrid** with the 2008 safeguards — first chunk and fallback from servers, encrypted chunks, central authority for licensing (C1) — and an ADR that names its **revisit condition**: "supersede when mobile share > X % or CDN cost per GB < Y".', '**حكم قوي:** *مع*، بس كـ **hybrid** بنفس احتياطات 2008 — أول chunk والـ fallback من السيرفرات، وchunks متشفّرة، وسلطة مركزية للترخيص (C1) — وADR بيسمّي **شرط المراجعة**: "يتستبدل لما نسبة الموبايل تعدّي X % أو تكلفة الـ CDN لكل GB تنزل تحت Y".'),
        t('**Against wins if** a local CDN or ISP caching deal makes bandwidth cheap, or if most growth is on phones. Pure P2P is never on the table for licensed music (common mistake #7).', '**الضد بيكسب لو** فيه CDN محلي أو اتفاق caching مع الـ ISP بيخلي الـ bandwidth رخيصة، أو لو أغلب النمو على الموبايلات. والـ P2P الصافي عمره ما يتطرح لمزيكا مرخّصة (الغلطة الشائعة رقم 7).'),
      ],
    },
    {
      kind: 'practice',
      stage: 'Activity C · write it up',
      title: 'Turn your verdict into an ADR',
      task: t(
        'Write the debate outcome as an ADR: status, context, decision, consequences (+ / −), rejected alternatives, and the condition that would supersede it.',
        'اكتب نتيجة المناظرة كـ ADR: status وسياق وقرار ونتايج (+ / −) وبدائل مرفوضة، والشرط اللي هيخليه يتستبدل.',
      ),
      hints: [t('Model it on ADR-001 — and add the missing "revisit when…" line.', 'خليه على شكل ADR-001 — وزوّد السطر الناقص "راجع لما…".')],
      answer: [
        {
          kind: 'case',
          label: 'ADR-101 · Status: Accepted',
          title: 'Hybrid P2P delivery for desktop and TV clients',
          beats: [
            { label: 'Context', icon: 'compass', tone: 'blue', text: t('Emerging market, expensive bandwidth, limited capital, mostly desktop / smart-TV users, licensed catalog (C1), instant play expected.', 'سوق ناشئ، وbandwidth غالية، ورأس مال محدود، والمستخدمين أغلبهم ديسكتوب / Smart TV، وكتالوج مرخّص (C1)، والتشغيل الفوري متوقع.') },
            { label: 'Decision', icon: 'gavel', tone: 'violet', text: t('Desktop and TV clients act as peers for encrypted chunks; servers give the first chunk, tracking, keys and fallback. Phones are clients only.', 'الديسكتوب والـ TV بيشتغلوا peers للـ chunks المتشفّرة؛ والسيرفرات بتدّي أول chunk والـ tracking والمفاتيح والـ fallback. والموبايلات clients بس.') },
            { label: 'Consequences', icon: 'scale', tone: 'amber', text: t('+ lower egress, self-scaling · − complex client, harder monitoring, needs user consent for upload.', '+ egress أقل، وself-scaling · − client معقد، ومراقبة أصعب، ومحتاج موافقة المستخدم على الـ upload.') },
            { label: 'Rejected', icon: 'x', tone: 'rose', text: t('✕ pure P2P (no licensing authority) · ✕ CDN-only (cost unaffordable at launch).', '✕ P2P صافي (مفيش سلطة ترخيص) · ✕ CDN بس (التكلفة مش متحمَّلة في البداية).') },
            { label: 'Revisit when', icon: 'refresh', tone: 'teal', text: t('Mobile share passes 50 % or CDN cost per GB drops below the P2P operating cost → supersede with CDN delivery.', 'نسبة الموبايل تعدّي 50 % أو تكلفة الـ CDN لكل GB تنزل تحت تكلفة تشغيل الـ P2P ← يتستبدل بتوصيل CDN.') },
          ],
          lesson: t('Writing the revisit condition up front is the lesson of the P2P → CDN story.', 'كتابة شرط المراجعة من الأول هي الدرس اللي في قصة P2P ← CDN.'),
        },
      ],
    },

    part(t('Activity D · Messaging design', 'النشاط D · تصميم الـ Messaging')),
    {
      kind: 'practice',
      stage: 'Activity D · Stage 3/4',
      title: 'Design the PlayEvent schema',
      task: t(
        'Which fields support **(1) royalties**, **(2) de-duplication** and **(3) recommendations**? How does "**a play counts once**" hold with **at-least-once** delivery?',
        'أنهي fields بتخدم **(1) الـ royalties**، و**(2) إزالة التكرار**، و**(3) الترشيحات**؟ وإزاي "**التشغيلة تتحسب مرة واحدة**" بتفضل صحيحة مع توصيل **at-least-once**؟',
      ),
      hints: [
        t('Royalties need to know *what* was played, *where* (market), for *how long*, by *which tier*.', 'الـ royalties محتاجة تعرف *إيه* اللي اتشغّل، و*فين* (السوق)، و*قد إيه*، وبـ *أنهي باقة*.'),
        t('Duplicates come from client retries — so the ID must be created *before* the first send.', 'التكرار بييجي من إعادة المحاولة في الـ client — فالـ ID لازم يتعمل *قبل* أول إرسال.'),
        t('Which field would you partition the topic by, if order per user matters?', 'هتعمل partition للـ topic بأنهي field، لو الترتيب لكل مستخدم مهم؟'),
      ],
      answer: [
        {
          kind: 'code',
          title: 'PlayEvent (schema v1, Avro / Protobuf style)',
          language: 'text',
          code: `PlayEvent {
  eventId        : UUID       // created on device BEFORE first send  -> dedupe
  schemaVersion  : int        // schema registry, safe evolution
  userId         : string     // partition key: order per user          -> recs
  deviceId       : string     // device-bound keys, Connect
  trackId        : string     //                                         -> royalties
  rightsHolderId : string     // resolved at play time                   -> royalties
  market         : ISO-3166   // per-country licensing (C1)              -> royalties
  tier           : FREE | PREMIUM                                        -> royalties, ads
  startedAt      : timestamp  // device clock
  msPlayed       : int        // counts only past a threshold (e.g. 30 s)-> royalties
  endReason      : COMPLETED | SKIPPED | PAUSED | ERROR                  -> recs
  context        : PLAYLIST | ALBUM | SEARCH | RADIO + contextId         -> recs
  offline        : boolean    // played offline, sent later (QA5)
}`,
          highlight: [2, 4, 6, 7, 8, 11],
          notes: [
            t('**Royalties:** `trackId`, `rightsHolderId`, `market`, `tier`, `msPlayed` (a play counts only past a minimum duration).', '**الـ Royalties:** `trackId` و`rightsHolderId` و`market` و`tier` و`msPlayed` (التشغيلة بتتحسب بس بعد حد أدنى من المدة).'),
            t('**De-duplication:** `eventId`, generated **once on the device** and reused on every retry.', '**إزالة التكرار:** `eventId`، بيتعمل **مرة واحدة على الجهاز** وبيتعاد استخدامه في كل retry.'),
            t('**Recommendations:** `userId`, `endReason` (a skip is a negative signal), `context`, `startedAt`.', '**الترشيحات:** `userId` و`endReason` (الـ skip إشارة سلبية) و`context` و`startedAt`.'),
          ],
        },
        {
          kind: 'flow',
          title: t('How "a play counts once" holds under at-least-once', 'إزاي "التشغيلة تتحسب مرة واحدة" بتفضل صحيحة مع at-least-once'),
          steps: [
            { icon: 'user', label: 'Client creates eventId once', tone: 'blue', detail: t('Stored in the on-device buffer with the event.', 'بيتخزن في الـ buffer على الجهاز مع الـ event.') },
            { icon: 'repeat', label: 'Retries reuse the same eventId', tone: 'amber', detail: t('Network failure → resend; the bus may also redeliver.', 'فشل في الشبكة ← إعادة إرسال؛ والـ bus كمان ممكن يوصّل تاني.') },
            { icon: 'megaphone', label: 'Bus: at-least-once', tone: 'rose', detail: t('Durable topic — no loss, possible duplicates.', 'topic دايم — مفيش ضياع، وممكن تكرار.') },
            { icon: 'check', label: 'Royalty Aggregator dedupes', tone: 'teal', detail: t('Keeps a set of seen eventIds (per day / partition); a repeat is dropped → **effectively once**.', 'بيحتفظ بمجموعة الـ eventIds اللي شافها (لكل يوم / partition)؛ والمكرر بيترمي ← **effectively once**.') },
          ],
        },
      ],
    },

    part(t('The take-home assignment', 'الـ take-home assignment')),
    {
      kind: 'cards',
      title: t('Apply the four-stage walkthrough to one system — choose one', 'طبّق الأربع مراحل على سيستم واحد — اختار واحد'),
      columns: 2,
      items: [
        { icon: 'car', title: '(a) Ride-hailing platform', tag: 'e.g., Uber', tone: 'blue', body: t('Matching riders and drivers in real time.', 'توصيل الركاب بالسواقين لحظيًا.') },
        { icon: 'notebook', title: '(b) Collaborative document editor', tag: 'e.g., Google Docs', tone: 'violet', body: t('Many people editing one document at once.', 'ناس كتير بتعدّل مستند واحد في نفس الوقت.') },
        { icon: 'users', title: '(c) Video conferencing', tag: 'e.g., Zoom', tone: 'teal', body: t('With **P2P vs. SFU-server** trade-offs.', 'مع الـ trade-offs بين **P2P والـ SFU server**.') },
        { icon: 'radar', title: '(d) Vehicle telematics / OTA updates', tag: 'car fleet', tone: 'amber', body: t('An **OTA update** platform for a car fleet.', 'منصة **تحديثات OTA** لأسطول عربيات.') },
      ],
    },
    {
      kind: 'list',
      title: t('Deliverables', 'المطلوب تسليمه'),
      ordered: true,
      items: [
        t('**Requirements:** ≥ 5 measurable QA scenarios + utility tree.', '**المتطلبات:** ≥ 5 QA scenarios تتقاس + utility tree.'),
        t('**C4** context + container diagrams.', 'مخططات **C4** للـ context والـ containers.'),
        t('**Element & connector catalog.**', '**كتالوج العناصر والـ connectors.**'),
        t('**Style fit matrix + ≥ 3 ADRs.**', '**Style fit matrix + ≥ 3 ADRs.**'),
        t('**One-page ATAM-lite** evaluation.', 'تقييم **ATAM-lite في صفحة واحدة**.'),
      ],
    },
    {
      kind: 'table',
      caption: t('Grading rubric', 'معايير التقييم'),
      headers: ['Criterion', 'A · Excellent', 'C · Adequate', 'F · Weak'],
      rows: [
        [t('Requirements (20 %)'), t('Measurable QAS, clear ASRs, prioritised', 'QAS تتقاس، وASRs واضحة، ومترتبة بالأولوية'), t('Some measures, partial priority', 'شوية مقاييس، وأولويات جزئية'), t('Vague, unmeasurable', 'مبهمة، ماتتقاسش')],
        [t('Decomposition (20 %)'), t('Explicit criteria, traceability shown', 'معايير صريحة، والتتبّع ظاهر'), t('Reasonable, criteria implicit', 'معقول، والمعايير ضمنية'), t('Arbitrary boxes', 'صناديق عشوائية')],
        [t('Elements & connectors (20 %)'), t('Components, connectors, stores, interfaces defined', 'components وconnectors وstores وinterfaces متعرّفة'), t('Components only', 'components بس'), t('Unclear responsibilities', 'مسؤوليات مش واضحة')],
        [t('Style selection (30 %)'), t('Per-subsystem, traced to ASRs, trade-offs + rejected alternatives', 'لكل subsystem، ومربوط بالـ ASRs، وtrade-offs + بدائل مرفوضة'), t('Justified generally', 'مبرر بشكل عام'), t('Fashion-driven / single style', 'بالموضة / style واحد')],
        [t('Evaluation & evolution (10 %)'), t('Sensitivity/trade-off points, risks, **revisit conditions**', 'sensitivity/trade-off points ومخاطر و**شروط مراجعة**'), t('Some risks listed', 'شوية مخاطر متكتبة'), t('Missing', 'مش موجود')],
      ],
    },
    {
      kind: 'callout',
      tone: 'key',
      title: t('Where the marks are', 'الدرجات فين'),
      body: t(
        '**Style selection is 30 %** — the biggest share. It rewards exactly the self-test: per subsystem, the ASR served, the trade-off and the rejected alternative. A single style for everything lands in the "Weak" column.',
        '**اختيار الـ style عليه 30 %** — أكبر نصيب. وبيكافئ بالظبط اختبار النفس: لكل subsystem، الـ ASR اللي بيخدمه، والـ trade-off، والبديل المرفوض. وstyle واحد لكل حاجة بيقع في عمود "Weak".',
      ),
    },
    {
      kind: 'callout',
      tone: 'note',
      title: t('Next: the training case studies', 'اللي جاي: الـ training case studies'),
      body: t(
        'The lessons after this one are **training case studies** in the same "try first, then reveal" format. The first four are **fully worked model answers for the four assignment systems** — so **try the assignment on your own first**, then use them to check your work. Three more systems (food delivery, online exams, live streaming) follow for extra practice.',
        'الدروس اللي بعد ده **training case studies** بنفس شكل "جرّب الأول، وبعدين اكشف". أول أربعة هما **إجابات نموذجية كاملة للأربع أنظمة بتاعة الـ assignment** — فـ **جرّب الـ assignment لوحدك الأول**، وبعدين استخدمهم تراجع شغلك. وبعدهم تلات أنظمة كمان (توصيل أكل، امتحانات أونلاين، بث مباشر) للتمرين الزيادة.',
      ),
    },
  ],
  keyTerms: [
    { term: 'Six-part QA scenario', definition: t('Source, stimulus, artifact, environment, response, response measure — a requirement you can test.', 'Source وstimulus وartifact وenvironment وresponse وresponse measure — متطلب تقدر تختبره.') },
    { term: 'Decomposition critique', definition: t('Judging a split or merge of subsystems against explicit criteria, listing benefits and drawbacks.', 'الحكم على تقسيم أو دمج subsystems بمعايير صريحة، مع كتابة المميزات والعيوب.') },
    { term: 'Revisit condition', definition: t('The measurable change in context that would make an ADR wrong and trigger its replacement.', 'التغيير اللي يتقاس في السياق اللي هيخلي الـ ADR غلط ويخليه يتستبدل.') },
    { term: 'PlayEvent', definition: t('The message a client publishes for each play: track, rights, market, duration, context and a unique event ID.', 'الرسالة اللي الـ client بينشرها لكل تشغيلة: التراك والحقوق والسوق والمدة والسياق وevent ID فريد.') },
    { term: 'Idempotent consumer', definition: t('A consumer that gives the same result if it receives the same message twice (e.g., dedupe by eventId).', 'consumer بيدّي نفس النتيجة لو استلم نفس الرسالة مرتين (زي الـ dedupe بالـ eventId).') },
    { term: 'Style fit matrix', definition: t('A table rating each candidate style per subsystem against its dominant QAs, with the chosen style.', 'جدول بيقيّم كل style مرشّح لكل subsystem على الـ QAs الغالبة فيه، ومعاه الـ style اللي اتختار.') },
  ],
  recap: [
    t('A: scenarios turn features into testable requirements — FR5 hid a security requirement (expiry, device binding).', 'A: السيناريوهات بتحوّل الـ features لمتطلبات تتختبر — وFR5 كان مخبي متطلب أمان (صلاحية وربط بالجهاز).'),
    t('B: merging Search into Catalog violates "different QA profiles" and "rate of change"; keep them apart, linked by an event.', 'B: دمج الـ Search في الـ Catalog بيكسر "QA profiles مختلفة" و"معدل التغيير"؛ خلّيهم منفصلين ومتوصّلين بـ event.'),
    t('C: judge P2P with the retirement factors for the new context; a hybrid with a written revisit condition is the strong answer.', 'C: احكم على الـ P2P بعوامل الإلغاء في السياق الجديد؛ والإجابة القوية hybrid ومعاه شرط مراجعة مكتوب.'),
    t('D: a device-generated eventId + idempotent aggregator makes at-least-once count each play once.', 'D: eventId بيتعمل على الجهاز + aggregator idempotent بيخلي الـ at-least-once يحسب كل تشغيلة مرة واحدة.'),
    t('Assignment: five deliverables; style selection carries 30 % — trace every style to an ASR, a trade-off and a rejected alternative.', 'الـ Assignment: خمس deliverables؛ واختيار الـ style عليه 30 % — اربط كل style بـ ASR وtrade-off وبديل مرفوض.'),
  ],
}
