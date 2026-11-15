import type { Lesson } from '../../types'
import { part, t } from '../helpers'

/** Slides 15–20: C4 context, decomposition criteria, subsystems S1–S12, the C4 container view and the traceability matrix. */
export const decomposition: Lesson = {
  id: 'w6-decomposition',
  weekId: 'week-6',
  order: 4,
  title: 'Stage 2: Cutting Streamify into Twelve Subsystems',
  shortTitle: 'Decomposition',
  slides: [15, 16, 17, 18, 19, 20],
  minutes: 16,
  tldr: t(
    'Stage 2 first draws Streamify as **one box** with its external actors (**C4 Level 1**), then cuts it into **twelve subsystems S1–S12** (**C4 Level 2**). Every cut must be defended by a **criterion**: business capability / bounded context, **information hiding** (Parnas), **different QA profiles**, **rate of change & team ownership** (Conway’s Law), or **data gravity**. The container view shows **three paths**: control → gateway, audio bytes → S7 directly, events → S9 bus → consumers. A **traceability matrix** checks that every requirement has an owner — and shows the client is deliberately “heavy”.',
    'المرحلة 2 بترسم Streamify الأول **كصندوق واحد** مع الأطراف الخارجية (**C4 Level 1**)، وبعدين تقسّمه لـ **اتناشر subsystem من S1 لـ S12** (**C4 Level 2**). وكل تقسيمة لازم يدافع عنها **معيار**: الـ business capability / bounded context، و**الـ information hiding** (Parnas)، و**اختلاف الـ QA profiles**، و**معدل التغيير وملكية الفرق** (Conway’s Law)، أو **الـ data gravity**. والـ container view بيورّي **تلات مسارات**: التحكم ← الـ gateway، وبايتات الصوت ← S7 على طول، والـ events ← الـ S9 bus ← المستهلكين. و**traceability matrix** بيتأكد إن كل متطلب ليه صاحب — وبيورّي إن الـ client “تقيل” عن قصد.',
  ),
  blocks: [
    part(t('System context (C4 Level 1)', 'الـ System context (C4 Level 1)')),
    {
      kind: 'diagram',
      id: 'w6-c4-context',
      title: t('Streamify and the external actors it depends on', 'Streamify والأطراف الخارجية اللي بيعتمد عليها'),
      caption: t(
        'At this level the platform is **one box**. The diagram shows only **who** interacts with the system, not **how** it works inside.',
        'في المستوى ده المنصة **صندوق واحد**. الرسم بيورّي بس **مين** بيتعامل مع السيستم، مش **إزاي** بيشتغل من جوّه.',
      ),
    },
    {
      kind: 'flow',
      title: t('The C4 model zooms in step by step', 'الـ C4 model بيقرّب خطوة خطوة'),
      steps: [
        { icon: 'map', label: 'Context', tone: 'blue', detail: t('The system as one box + people + external systems.', 'السيستم كصندوق واحد + الناس + السيستمات الخارجية.') },
        { icon: 'container', label: 'Containers', tone: 'teal', detail: t('Deployable parts: apps, services, stores (our S1–S12).', 'الأجزاء اللي بتنزل: تطبيقات، services، stores (الـ S1–S12 بتوعنا).') },
        { icon: 'boxes', label: 'Components', tone: 'violet', detail: t('The parts inside one container.', 'الأجزاء جوّه container واحد.') },
        { icon: 'code', label: 'Code', tone: 'amber', detail: t('Classes and functions.', 'الـ classes والـ functions.') },
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: t('CDN providers are external — on purpose', 'الـ CDN providers خارجيين — عن قصد'),
      body: t(
        'Part of the delivery path (QA1, QA3) runs on **third-party infrastructure**. That is a deliberate decision: it gives global low-latency streaming **without building proprietary edge hardware**.',
        'جزء من مسار التوصيل (QA1 وQA3) شغال على **بنية تحتية لطرف تالت**. وده قرار مقصود: بيدّي streaming عالمي بـ latency قليلة **من غير ما تبني edge hardware خاص بيك**.',
      ),
    },

    part(t('Decomposition criteria', 'معايير التقسيم')),
    {
      kind: 'memorize',
      label: 'The rule of this stage',
      text: 'A decomposition only makes sense in light of its criteria.',
    },
    {
      kind: 'table',
      caption: t('Five criteria, the question each answers, and a Streamify example', 'خمس معايير، والسؤال اللي كل واحد بيجاوبه، ومثال من Streamify'),
      headers: ['#', 'Criterion', 'Question it answers', 'Streamify example'],
      rows: [
        [t('1'), t('Business capability / bounded context (DDD)'), t('Which part of the domain does this own, with its data?', 'الجزء ده مالك أنهي حتة من الـ domain، ومعاها بياناتها؟'), t('S6 Playlists owns playlists; S3 Identity owns accounts.', 'S6 Playlists مالك الـ playlists؛ وS3 Identity مالك الحسابات.')],
        [t('2'), t('Information hiding (Parnas, 1972)'), t('Which design decisions are likely to change?', 'أنهي قرارات تصميم غالبًا هتتغير؟'), t('Codecs, recommendation algorithms, DRM vendor sit behind stable interfaces.', 'الـ codecs وخوارزميات الترشيح ومورّد الـ DRM مستخبيين ورا interfaces ثابتة.')],
        [t('3'), t('Different QA profiles'), t('Do these parts need very different qualities?', 'الأجزاء دي محتاجة جودات مختلفة جدًا؟'), t('Latency-critical S7 Audio Delivery vs throughput-oriented S10 Analytics.', 'S7 Audio Delivery الحساس للـ latency قصاد S10 Analytics اللي همّه الـ throughput.')],
        [t('4'), t('Rate of change & team ownership (Conway’s Law)'), t('Who changes it, and how often?', 'مين بيغيّره، وكل قد إيه؟'), t('Spotify squads own services end-to-end (QA6).', 'الـ squads في Spotify مالكين الـ services من أولها لآخرها (QA6).')],
        [t('5'), t('Data gravity'), t('Where does the data live?', 'الداتا عايشة فين؟'), t('Big batch jobs run where the data lake is.', 'الـ batch jobs الكبيرة بتشتغل جنب الـ data lake.')],
      ],
    },
    {
      kind: 'hook',
      title: t('The five criteria', 'الخمس معايير'),
      phrase: 'B-I-Q-C-D',
      letters: [
        { letter: 'B', word: 'Bounded context' },
        { letter: 'I', word: 'Information hiding' },
        { letter: 'Q', word: 'QA profiles differ' },
        { letter: 'C', word: 'Conway / rate of change' },
        { letter: 'D', word: 'Data gravity' },
      ],
      body: t('“**B**ig **I**deas **Q**uietly **C**ut **D**omains.”', '“**B**ig **I**deas **Q**uietly **C**ut **D**omains.”'),
    },
    {
      kind: 'definition',
      term: 'Conway’s Law',
      definition: t(
        'A system’s structure tends to mirror the communication structure of the organisation that builds it.',
        'هيكل السيستم بيميل إنه يشبه هيكل التواصل في المؤسسة اللي بتبنيه.',
      ),
      detail: t(
        'Spotify used it on purpose: small autonomous **squads**, each owning a service end-to-end, so the services line up with the teams and each team can deploy alone (QA6).',
        'Spotify استخدموه عن قصد: **squads** صغيرة ومستقلة، كل واحد مالك service من أولها لآخرها، فالـ services بتتماشى مع الفرق وكل فريق يقدر ينزّل لوحده (QA6).',
      ),
    },
    {
      kind: 'versus',
      title: t('Good vs bad decomposition', 'تقسيم كويس ضد تقسيم وحش'),
      left: { title: 'Good', icon: 'check', tone: 'teal' },
      right: { title: 'Bad', icon: 'x', tone: 'rose' },
      rows: [
        {
          aspect: 'Boxes are split by',
          left: t('A criterion — each box can be explained by at least one.', 'معيار — كل صندوق تقدر تشرحه بواحد على الأقل.'),
          right: t('Technology layer: “the DB box”, “the Java box”.', 'طبقة تكنولوجيا: “صندوق الـ DB”، “صندوق الـ Java”.'),
        },
        {
          aspect: 'Can you say why it is separate?',
          left: t('Yes — “S7 needs milliseconds, S10 needs petabytes overnight.”', 'أيوه — “S7 محتاج ميلي ثواني، وS10 محتاج بيتابايتس طول الليل.”'),
          right: t('No — that is not a decomposition argument.', 'لأ — ده مش حجة تقسيم.'),
        },
      ],
    },

    part(t('First-level decomposition: S1–S12', 'التقسيم الأول: S1–S12')),
    {
      kind: 'table',
      caption: t('S1–S6: user-facing and core domain', 'S1–S6: الواجهة والـ domain الأساسي'),
      headers: ['#', 'Subsystem', 'Responsibility', 'Dominant QA', 'FRs'],
      rows: [
        [t('S1'), t('Client Applications'), t('UI, local playback engine, cache, offline storage, DRM decryption.', 'الـ UI، ومحرك التشغيل المحلي، والكاش، والتخزين offline، وفك تشفير الـ DRM.'), t('Performance, usability'), t('FR2–FR5, FR10')],
        [t('S2'), t('Edge / API Gateway'), t('Authentication, routing, rate limiting, protocol translation.', 'التحقق من الهوية، والتوجيه، وتحديد معدل الطلبات، وترجمة البروتوكولات.'), t('Security, availability'), t('all')],
        [t('S3'), t('Identity & Subscription'), t('Accounts, auth tokens, plans, payments.', 'الحسابات، والـ auth tokens، والباقات، والدفع.'), t('Security, reliability'), t('FR1')],
        [t('S4'), t('Catalog & Metadata'), t('Tracks, albums, artists, licensing / geo rules.', 'الأغاني والألبومات والفنانين، وقواعد الترخيص / الجغرافيا.'), t('Availability, read performance'), t('FR2, FR7')],
        [t('S5'), t('Search'), t('Full-text and fuzzy search, autocompletion.', 'بحث نصي كامل وتقريبي، وإكمال تلقائي.'), t('Latency'), t('FR2')],
        [t('S6'), t('Playlist & Library'), t('User collections, playlists, follows.', 'مجموعات المستخدم، والـ playlists، والمتابعات.'), t('Consistency, availability'), t('FR4')],
      ],
    },
    {
      kind: 'table',
      caption: t('S7–S12: delivery, data and money', 'S7–S12: التوصيل والداتا والفلوس'),
      headers: ['#', 'Subsystem', 'Responsibility', 'Dominant QA', 'FRs'],
      rows: [
        [t('S7'), t('Audio Delivery'), t('Serving encrypted audio chunks, key service, CDN / P2P.', 'تقديم chunks صوت متشفرة، والـ key service، والـ CDN / P2P.'), t('Latency, scalability, cost'), t('FR3, FR5')],
        [t('S8'), t('Content Ingestion'), t('Receiving, validating, transcoding, normalising, publishing audio.', 'استلام الصوت والتحقق منه وتحويل صيغته وضبط مستواه ونشره.'), t('Throughput, correctness'), t('FR7')],
        [t('S9'), t('Event Delivery'), t('Collecting client / backend events reliably.', 'تجميع events الـ client والـ backend بشكل موثوق.'), t('Reliability, scalability'), t('FR8')],
        [t('S10'), t('Data Platform & Recs'), t('Batch / stream processing, ML features, personalised playlists.', 'معالجة batch / stream، وML features، وplaylists مخصصة.'), t('Throughput, modifiability'), t('FR6, FR8')],
        [t('S11'), t('Ads'), t('Ad selection, insertion, impression reporting.', 'اختيار الإعلانات وإدخالها وتقارير الـ impressions.'), t('Latency, accuracy'), t('FR9')],
        [t('S12'), t('Royalty & Reporting'), t('Aggregating plays → payouts and label reports.', 'تجميع التشغيلات ← مدفوعات وتقارير للـ labels.'), t('Correctness, auditability'), t('FR8')],
      ],
    },
    {
      kind: 'cards',
      title: t('Criteria at work', 'المعايير وهي شغالة'),
      columns: 2,
      items: [
        { icon: 'boxes', title: 'Bounded contexts: S3, S4, S6', tone: 'blue', body: t('Separated because each **owns its own data**: accounts, catalog, playlists.', 'متفصلين لأن كل واحد **مالك بياناته**: الحسابات، والكتالوج، والـ playlists.') },
        { icon: 'gauge', title: 'Different QA profiles: S7 vs S10', tone: 'teal', body: t('S7 is about **latency** (milliseconds); S10 is about **throughput** (petabytes overnight). One subsystem would force a compromise on both.', 'S7 همّه **الـ latency** (ميلي ثواني)؛ وS10 همّه **الـ throughput** (بيتابايتس طول الليل). لو حطيتهم في subsystem واحد هتضطر تتنازل في الاتنين.') },
        { icon: 'route', title: 'FR8 is a data flow', tone: 'amber', body: t('Recording a play crosses **four** subsystems: S1 logs → S9 transports → S10 analyses → S12 pays. It is a flow, not a single feature.', 'تسجيل التشغيلة بيعدّي على **أربع** subsystems: S1 بيسجّل ← S9 بينقل ← S10 بيحلّل ← S12 بيدفع. ده flow مش feature واحدة.') },
        { icon: 'cpu', title: 'S1 is heavy on purpose', tone: 'violet', body: t('Playback, cache, offline storage, DRM. At this scale the client is an **active participant** in the architecture, not a thin terminal.', 'التشغيل، والكاش، والتخزين offline، والـ DRM. في الحجم ده الـ client **مشارك فعّال** في الـ architecture، مش شاشة رفيعة.') },
      ],
    },

    part(t('How the subsystems connect (C4 Level 2)', 'الـ subsystems متوصلة إزاي (C4 Level 2)')),
    {
      kind: 'diagram',
      id: 'w6-c4-containers',
      title: t('Twelve subsystems, three paths', 'اتناشر subsystem، تلات مسارات'),
      caption: t(
        'Look for the three paths: **control** requests go through the **gateway**; **audio bytes** come **straight from S7** (bypassing the gateway); **events** go to the **S9 bus** and on to its consumers.',
        'دوّر على التلات مسارات: طلبات **التحكم** بتعدّي على **الـ gateway**؛ و**بايتات الصوت** جاية **من S7 على طول** (من غير الـ gateway)؛ والـ **events** بتروح **للـ S9 bus** ومنه للمستهلكين.',
      ),
    },
    {
      kind: 'cards',
      title: t('Why three separate paths?', 'ليه تلات مسارات منفصلة؟'),
      columns: 3,
      items: [
        { icon: 'shield', title: 'Control → Gateway', tag: 'SYNC', tone: 'blue', body: t('Small, authoritative requests (login, search, playlists) that need auth and routing.', 'طلبات صغيرة ورسمية (دخول، بحث، playlists) محتاجة تحقق هوية وتوجيه.') },
        { icon: 'zap', title: 'Audio → S7 directly', tag: 'BULK BYTES', tone: 'teal', body: t('2.4 Tbps would crush the gateway. Bytes go from the CDN to the client; the gateway only hands out what to fetch.', '2.4 Tbps هتسحق الـ gateway. البايتات بتروح من الـ CDN للـ client على طول؛ والـ gateway بس بيقول تجيب إيه.') },
        { icon: 'megaphone', title: 'Events → S9 bus', tag: 'ASYNC', tone: 'amber', body: t('700 K events/s, many consumers, must never block playback.', '700 ألف event في الثانية، ومستهلكين كتير، ولازم عمره ما يوقّف التشغيل.') },
      ],
    },

    part(t('Checking the decomposition', 'نراجع التقسيم')),
    {
      kind: 'table',
      caption: t('Traceability matrix: does every requirement have an owner? (● primary responsibility · ○ contributes)', 'الـ Traceability matrix: كل متطلب ليه صاحب؟ (● مسؤولية أساسية · ○ بيساهم)'),
      headers: ['FR / QA', '● Primary', '○ Contributes'],
      rows: [
        [t('FR3 Stream'), t('S1 · S2 · S3 · S4 · S7'), t('S9')],
        [t('FR6 Recommend'), t('S1 · S2 · S4 · S9 · S10'), t('S6')],
        [t('FR7 Ingest'), t('S4 · S5 · S7 · S8'), t('—')],
        [t('FR8 Record plays'), t('S1 · S9 · S10 · S12'), t('—')],
        [t('QA1 Latency'), t('S1 · S2 · S7'), t('S4')],
        [t('QA5 No event loss'), t('S1 · S9 · S12'), t('—')],
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 2 · Decomposition',
      title: 'Read the matrix like a reviewer',
      task: t(
        'Use the matrix to answer the two review questions: **Is any requirement unowned? Is any subsystem doing too much?**',
        'استخدم الـ matrix وجاوب على سؤالين المراجعة: **فيه متطلب ملوش صاحب؟ فيه subsystem شايل أكتر من طاقته؟**',
      ),
      hints: [
        t('Count the dots per row (owners) and per column (load).', 'عدّ النقط في كل صف (الأصحاب) وفي كل عمود (الحمل).'),
        t('One subsystem appears in 5 of the 6 rows. Is that a smell or a decision?', 'فيه subsystem ظاهر في 5 من 6 صفوف. ده عيب ولا قرار؟'),
      ],
      answer: [
        {
          kind: 'cards',
          columns: 2,
          items: [
            {
              icon: 'check',
              title: 'No row is empty',
              tone: 'teal',
              body: t('Every requirement shown has at least one ● owner. If a row had only ○ marks, nobody would be accountable for it — that is the gap a reviewer looks for.', 'كل متطلب ظاهر ليه ● صاحب واحد على الأقل. لو صف فيه ○ بس، يبقى محدش مسؤول عنه — ودي الفجوة اللي المراجع بيدوّر عليها.'),
            },
            {
              icon: 'cpu',
              title: 'S1 appears in 5 of 6 rows — intentionally',
              tone: 'violet',
              body: t('A busy column usually signals a “god” subsystem. Here it is **intentional**: at this scale the client is an active participant (cache, playback, DRM, event buffering). Inside S1 we will split it again with **layers**.', 'العمود المزحوم عادةً معناه subsystem “بيعمل كل حاجة”. هنا ده **مقصود**: في الحجم ده الـ client مشارك فعّال (كاش، تشغيل، DRM، تخزين events). وجوّه S1 هنقسّمه تاني بـ **layers**.'),
            },
          ],
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 2 · Decomposition',
      title: 'Defend a cut',
      task: t(
        'Why is **S9 Event Delivery** a subsystem of its own instead of a feature inside **S10 Data Platform**? Name the criteria you would use.',
        'ليه **S9 Event Delivery** subsystem لوحده بدل ما يبقى feature جوّه **S10 Data Platform**؟ سمّي المعايير اللي هتستخدمها.',
      ),
      answer: [
        {
          kind: 'list',
          items: [
            t('**Different QA profiles**: S9 must be reliable and always available (QA5) at 700 K events/s; S10 runs heavy batch jobs where latency of hours is fine.', '**اختلاف الـ QA profiles**: S9 لازم يبقى موثوق ومتاح دايمًا (QA5) عند 700 ألف event/ثانية؛ وS10 بيشغّل batch jobs تقيلة والتأخير بالساعات عادي فيها.'),
            t('**Many consumers**: S10, S12 and S11 reporting all read the same events. Putting transport inside S10 would make royalties depend on the analytics team.', '**مستهلكين كتير**: S10 وS12 وتقارير S11 كلهم بيقروا نفس الـ events. لو النقل جوّه S10 هتبقى الـ royalties معتمدة على فريق التحليلات.'),
            t('**Team ownership / rate of change**: the transport changes rarely; analytics jobs change weekly.', '**ملكية الفرق / معدل التغيير**: النقل نادرًا ما بيتغير؛ وjobs التحليلات بتتغير كل أسبوع.'),
          ],
        },
      ],
    },
  ],
  keyTerms: [
    { term: 'C4 model', definition: t('Diagrams that zoom in step by step: Context, Containers, Components, Code.', 'رسومات بتقرّب خطوة خطوة: Context وContainers وComponents وCode.') },
    { term: 'C4 Level 1 (system context)', definition: t('The system as one box with the people and external systems it interacts with — who, not how.', 'السيستم كصندوق واحد مع الناس والسيستمات الخارجية اللي بيتعامل معاها — مين، مش إزاي.') },
    { term: 'Decomposition criterion', definition: t('The reason a part is separate: bounded context, information hiding, QA profile, rate of change/ownership, or data gravity.', 'السبب إن جزء منفصل: bounded context، أو information hiding، أو QA profile، أو معدل التغيير/الملكية، أو data gravity.') },
    { term: 'Information hiding (Parnas)', definition: t('Hide each design decision that is likely to change behind a stable interface.', 'خبّي كل قرار تصميم غالبًا هيتغير ورا interface ثابتة.') },
    { term: 'Bounded context', definition: t('A part of the domain with its own model and data, owned by one subsystem (e.g. S6 owns playlists).', 'جزء من الـ domain ليه model وبيانات خاصة بيه، ومالكه subsystem واحد (زي S6 مالك الـ playlists).') },
    { term: 'Data gravity', definition: t('Processing tends to move to where large data lives (batch jobs run next to the data lake).', 'المعالجة بتميل تروح مكان الداتا الكبيرة (الـ batch jobs بتشتغل جنب الـ data lake).') },
    { term: 'Traceability matrix', definition: t('Requirements × subsystems, marking primary (●) and contributing (○) owners, to find unowned requirements and overloaded parts.', 'جدول المتطلبات × الـ subsystems، بيعلّم الصاحب الأساسي (●) والمساهم (○)، علشان تلاقي متطلبات ملهاش صاحب وأجزاء شايلة كتير.') },
  ],
  recap: [
    t('C4 L1: Streamify is one box; external actors include labels, advertisers, payment providers, CDN providers and rights societies.', 'C4 L1: Streamify صندوق واحد؛ والأطراف الخارجية فيها الـ labels والمعلنين ومزوّدي الدفع ومزوّدي الـ CDN وجمعيات الحقوق.'),
    t('Every box needs a criterion: B-I-Q-C-D (bounded context, information hiding, QA profiles, Conway, data gravity).', 'كل صندوق محتاج معيار: B-I-Q-C-D (bounded context، information hiding، QA profiles، Conway، data gravity).'),
    t('S1–S12: client, gateway, identity, catalog, search, playlists, audio delivery, ingestion, event delivery, data & recs, ads, royalties.', 'S1–S12: client، gateway، identity، catalog، search، playlists، توصيل الصوت، الرفع، توصيل الـ events، الداتا والترشيحات، الإعلانات، الـ royalties.'),
    t('Three paths: control → gateway, audio bytes → S7 directly, events → S9 bus → consumers.', 'تلات مسارات: التحكم ← الـ gateway، بايتات الصوت ← S7 على طول، الـ events ← الـ S9 bus ← المستهلكين.'),
    t('Traceability matrix: no unowned requirement; S1 in 5 of 6 rows is intentional — the client is an active participant.', 'الـ traceability matrix: مفيش متطلب ملوش صاحب؛ وS1 في 5 من 6 صفوف ده مقصود — الـ client مشارك فعّال.'),
  ],
}
