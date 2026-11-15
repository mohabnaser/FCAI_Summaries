import type { Lesson } from '../../types'
import { part, t } from '../helpers'

/** Slides 1–6: the Streamify case, objectives, the four-stage process, business drivers and stakeholders. */
export const method: Lesson = {
  id: 'w6-method',
  weekId: 'week-6',
  order: 1,
  title: 'Streamify: One System, Four Stages, Five Styles',
  shortTitle: 'The case & the method',
  slides: [1, 2, 3, 4, 5, 6],
  minutes: 12,
  tldr: t(
    'We architect a Spotify-style streaming platform, **Streamify**, in **four stages** — Requirements → Decomposition → Elements → Style selection — with a **feedback loop**, because choosing a style often reveals a missing requirement. The answer is never “one style for everything”: we ask **which style fits each subsystem, given its dominant quality attributes**. It all starts from the business: five drivers (instant play, global scale, licensing, personalisation, freemium) and stakeholders whose concerns **conflict**.',
    'هنعمل architecture لمنصة streaming شبه Spotify اسمها **Streamify**، على **أربع مراحل** — المتطلبات ← التقسيم ← العناصر ← اختيار الـ style — ومعاهم **feedback loop**، لأن اختيار الـ style كتير بيكشف متطلب ناقص. والإجابة عمرها ما بتبقى “style واحد لكل حاجة”: السؤال هو **أنهي style يناسب كل subsystem، حسب الـ quality attributes المسيطرة عليه**. وكله بيبدأ من البيزنس: خمس drivers (تشغيل فوري، حجم عالمي، تراخيص، تخصيص، freemium) وstakeholders **اهتماماتهم بتتعارض**.',
  ),
  blocks: [
    {
      kind: 'lead',
      text: t(
        'This week is one long case study. Instead of learning styles one by one, we watch an architect build **one real-scale system** from a vision statement to a set of justified decisions — and we see **five styles live together** in it: Client-Server, Layered, Peer-to-Peer, Pipe-and-Filter and Messaging (publish/subscribe).',
        'الأسبوع ده case study واحدة طويلة. بدل ما نتعلم الـ styles واحد واحد، هنتفرج على معماري بيبني **سيستم واحد بحجم حقيقي** من جملة رؤية لحد مجموعة قرارات مبرّرة — وهنشوف **خمس styles عايشين مع بعض** فيه: Client-Server وLayered وPeer-to-Peer وPipe-and-Filter وMessaging (publish/subscribe).',
      ),
    },

    part(t('The case: Streamify', 'الحالة: Streamify')),
    {
      kind: 'cards',
      columns: 2,
      items: [
        {
          icon: 'radar',
          title: 'Subject system',
          tag: 'WHAT',
          tone: 'blue',
          body: t(
            'A Spotify-style **on-demand music streaming platform**, reconstructed from public sources and called “Streamify”.',
            'منصة **streaming موسيقى عند الطلب** شبه Spotify، متعاد بناؤها من مصادر عامة واسمها “Streamify”.',
          ),
        },
        {
          icon: 'shapes',
          title: 'Styles demonstrated',
          tag: 'HOW',
          tone: 'violet',
          body: t(
            '**Client-Server · Layered · Peer-to-Peer · Pipe-and-Filter · Messaging (Pub/Sub)** — five styles in one system.',
            '**Client-Server · Layered · Peer-to-Peer · Pipe-and-Filter · Messaging (Pub/Sub)** — خمس styles في سيستم واحد.',
          ),
        },
      ],
    },
    {
      kind: 'callout',
      tone: 'key',
      title: t('The guiding question', 'السؤال اللي ماشيين بيه'),
      body: t(
        '**Which style fits each subsystem, given its dominant quality attributes?** A single style for the whole system is the **wrong answer**.',
        '**أنهي style يناسب كل subsystem، حسب الـ quality attributes المسيطرة عليه؟** وstyle واحد للسيستم كله هو **الإجابة الغلط**.',
      ),
    },
    {
      kind: 'myths',
      items: [
        {
          myth: t('“Spotify *is* microservices” (or “is client-server”).', '“Spotify *هو* microservices” (أو “هو client-server”).'),
          fact: t(
            'Real systems are **heterogeneous**. Each subsystem gets the style its qualities need, and the mix **changes over time** (P2P delivery was later replaced by a CDN).',
            'السيستمات الحقيقية **مختلطة (heterogeneous)**. كل subsystem بياخد الـ style اللي جودته محتاجاه، والخلطة **بتتغير مع الوقت** (التوصيل بالـ P2P اتبدّل بعدين بـ CDN).',
          ),
        },
      ],
    },

    part(t('What you will be able to do', 'هتقدر تعمل إيه في الآخر')),
    {
      kind: 'table',
      caption: t('Five learning objectives and where each one is practised', 'خمس أهداف تعلّم وكل واحد بنتمرن عليه فين'),
      headers: ['#', 'Objective', 'Practised in'],
      rows: [
        [t('1'), t('**Elicit & specify** functional requirements and **measurable** quality-attribute scenarios for a large-scale system.', '**استخراج وكتابة** المتطلبات الوظيفية وسيناريوهات جودة **تتقاس** لسيستم كبير.'), t('Stage 1 · Activity A')],
        [t('2'), t('**Decompose** a system using explicit criteria: business capability, information hiding, rate of change.', '**تقسيم** السيستم بمعايير واضحة: الـ business capability، والـ information hiding، ومعدّل التغيير.'), t('Stage 2 · Activity B')],
        [t('3'), t('**Identify architectural elements** — components, connectors, data stores, interfaces — and their responsibilities.', '**تحديد العناصر المعمارية** — components وconnectors وdata stores وinterfaces — ومسؤولية كل واحد.'), t('Stage 3 · the “press play” sequence')],
        [t('4'), t('**Select & justify** architectural styles per subsystem, explaining trade-offs and **rejected alternatives**.', '**اختيار وتبرير** الـ styles لكل subsystem، مع شرح الـ trade-offs و**البدائل المرفوضة**.'), t('Stage 4 · ADRs · Activities C/D')],
        [t('5'), t('**Recognise heterogeneity**: real systems combine styles, and the mix changes over time.', '**إدراك الخلط**: السيستمات الحقيقية بتجمع styles، والخلطة بتتغير مع الوقت.'), t('Integrated view · P2P → CDN evolution')],
      ],
    },

    part(t('The architecting process: four stages and a loop', 'عملية الـ architecting: أربع مراحل وloop')),
    {
      kind: 'diagram',
      id: 'w6-process',
      title: t('Requirements → Decomposition → Elements → Styles, then iterate', 'المتطلبات ← التقسيم ← العناصر ← الـ Styles، وبعدين نكرر'),
      caption: t(
        'Each stage feeds the next. The loop back (an **ATAM-lite** evaluation) is not a failure — it is how architecture is normally done.',
        'كل مرحلة بتغذّي اللي بعدها. والرجوع لورا (تقييم **ATAM-lite**) مش فشل — ده الطبيعي في شغل الـ architecture.',
      ),
    },
    {
      kind: 'flow',
      title: t('What each stage produces', 'كل مرحلة بتطلّع إيه'),
      steps: [
        { icon: 'notebook', label: '1 · Requirements', tone: 'blue', detail: t('FRs, measurable QA scenarios, constraints, estimates, priorities (ASRs).', 'الـ FRs، وسيناريوهات QA تتقاس، والقيود، والتقديرات، والأولويات (ASRs).') },
        { icon: 'split', label: '2 · Decomposition', tone: 'teal', detail: t('System context, subsystem boundaries, each justified by a criterion.', 'الـ system context، وحدود الـ subsystems، وكل واحد مبرّر بمعيار.') },
        { icon: 'boxes', label: '3 · Elements', tone: 'amber', detail: t('Components, connectors & interfaces, data stores & state.', 'الـ Components، والـ connectors والـ interfaces، والـ data stores والـ state.') },
        { icon: 'shapes', label: '4 · Styles', tone: 'violet', detail: t('A style per subsystem, recorded as ADRs, with trade-off analysis.', 'style لكل subsystem، متسجّل كـ ADRs، مع تحليل الـ trade-offs.') },
      ],
    },
    {
      kind: 'hook',
      title: t('Remember the order', 'افتكر الترتيب'),
      phrase: 'R-D-E-S',
      letters: [
        { letter: 'R', word: 'Requirements' },
        { letter: 'D', word: 'Decomposition' },
        { letter: 'E', word: 'Elements' },
        { letter: 'S', word: 'Styles' },
      ],
      body: t(
        '“**R**eal **D**esigners **E**valuate **S**tyles” — and then loop back to R.',
        '“**R**eal **D**esigners **E**valuate **S**tyles” — وبعدين نرجع لـ R تاني.',
      ),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: t('Architecture work is iterative', 'شغل الـ architecture بيتكرر'),
      body: t(
        'Picking a style in Stage 4 often shows **missing requirements** in Stage 1. Example: choosing asynchronous messaging for play events immediately raises a question nobody asked — *may an event arrive twice, and who removes duplicates?*',
        'اختيار style في المرحلة 4 كتير بيكشف **متطلبات ناقصة** في المرحلة 1. مثال: لما تختار messaging غير متزامن لأحداث التشغيل، فورًا يطلع سؤال محدش سأله — *ينفع الـ event يوصل مرتين؟ ومين هيشيل التكرار؟*',
      ),
    },

    part(t('Stage 1 starts with the business', 'المرحلة 1 بتبدأ من البيزنس')),
    {
      kind: 'quote',
      text: '“Give users instant access to any song, on any device, anywhere, at the moment they want it, and pay artists fairly for each play.”',
      by: 'Streamify vision',
      note: t(
        'Every phrase becomes architecture later: *instant* → latency, *any device* → many clients, *anywhere* → global scale and licensing, *pay fairly for each play* → no lost play events.',
        'كل جملة هتتحول architecture بعدين: *instant* ← latency، و*any device* ← clients كتير، و*anywhere* ← حجم عالمي وتراخيص، و*pay fairly for each play* ← مفيش play event يضيع.',
      ),
    },
    {
      kind: 'cards',
      title: t('Five business drivers', 'خمس business drivers'),
      columns: 3,
      items: [
        { icon: 'zap', title: 'BD1 Instant satisfaction', tone: 'blue', body: t('Playback must feel like a **local file** — the core differentiator against piracy.', 'التشغيل لازم يحسسك إنه **ملف على جهازك** — ده كان الفرق الأساسي قدّام القرصنة.') },
        { icon: 'map', title: 'BD2 Global scale', tone: 'teal', body: t('Hundreds of millions of users across many markets.', 'مئات الملايين من المستخدمين في أسواق كتير.') },
        { icon: 'gavel', title: 'BD3 Licensing compliance', tone: 'rose', body: t('Rights differ **per country**, and **every play** must be accounted for.', 'الحقوق بتختلف **من بلد لبلد**، و**كل تشغيلة** لازم تتحسب.') },
        { icon: 'sparkles', title: 'BD4 Personalisation', tone: 'violet', body: t('Recommendations (e.g. Discover Weekly) drive engagement.', 'الترشيحات (زي Discover Weekly) هي اللي بتشد المستخدم.') },
        { icon: 'coins', title: 'BD5 Freemium monetisation', tone: 'amber', body: t('An **ad-supported free tier** plus paid subscriptions.', '**باقة مجانية بإعلانات** + اشتراكات مدفوعة.') },
      ],
    },
    {
      kind: 'hook',
      title: t('The five drivers', 'الخمس drivers'),
      phrase: 'I-G-L-P-F',
      letters: [
        { letter: 'I', word: 'Instant' },
        { letter: 'G', word: 'Global' },
        { letter: 'L', word: 'Licensing' },
        { letter: 'P', word: 'Personalisation' },
        { letter: 'F', word: 'Freemium' },
      ],
      body: t('“**I G**ot **L**icensed **P**laylists **F**ree.”', '“**I G**ot **L**icensed **P**laylists **F**ree.”'),
    },

    part(t('Stakeholders and their concerns', 'الـ Stakeholders واهتماماتهم')),
    {
      kind: 'table',
      caption: t('Who cares about this architecture, and why?', 'مين يهمه الـ architecture ده، وليه؟'),
      headers: ['Stakeholder', 'Primary concerns'],
      rows: [
        [t('Listeners (free / premium)'), t('Fast start, no stutter, offline play, good recommendations.', 'بداية سريعة، من غير تقطيع، تشغيل offline، ترشيحات حلوة.')],
        [t('Artists & distributors'), t('Correct royalty reporting, catalog control, analytics.', 'تقارير royalties صح، تحكم في الكتالوج، تحليلات.')],
        [t('Advertisers'), t('Ad targeting, reporting of impressions.', 'استهداف الإعلانات، وتقارير الـ impressions.')],
        [t('Product / data teams'), t('Experimentation (A/B tests), event data quality.', 'التجارب (A/B tests)، وجودة بيانات الـ events.')],
        [t('Operations / SRE (Site Reliability Engineer)'), t('Availability, observability, **cost per stream**.', 'الـ Availability، والـ observability، و**تكلفة كل stream**.')],
        [t('Legal / licensing'), t('Geo-restriction, DRM (Digital Rights Management).', 'التقييد الجغرافي، والـ DRM (إدارة الحقوق الرقمية).')],
        [t('Developers'), t('Independent deployability, team autonomy.', 'إنهم ينزّلوا كل حاجة لوحدها، واستقلال الفرق.')],
      ],
    },
    {
      kind: 'versus',
      title: t('Concerns conflict — the architecture has to balance them', 'الاهتمامات بتتعارض — والـ architecture لازم يوازن'),
      left: { title: 'Listener', icon: 'user', tone: 'blue', tagline: t('“Play it now.”', '“شغّلها دلوقتي.”') },
      right: { title: 'Legal & SRE', icon: 'gavel', tone: 'rose', tagline: t('“Check rights first — and keep it cheap.”', '“اتأكد من الحقوق الأول — وخليها رخيصة.”') },
      rows: [
        { aspect: 'Wants', left: t('Instant play, no waiting.', 'تشغيل فوري من غير انتظار.'), right: t('DRM and licence checks **before** playback; low cost per stream.', 'فحص DRM والترخيص **قبل** التشغيل؛ وتكلفة قليلة لكل stream.') },
        { aspect: 'Pulls towards', left: t('Caching, prefetching, skipping checks.', 'Caching وprefetching وتخطي الفحوصات.'), right: t('Central checks, encryption, cheaper delivery.', 'فحوصات مركزية، وتشفير، وتوصيل أرخص.') },
      ],
      verdict: t(
        'Neither side simply wins. Later we will see how the design does **both**: the key and the first chunk are fetched **in parallel**, so the rights check costs almost no extra time.',
        'مفيش طرف بيكسب وخلاص. هنشوف بعدين إن التصميم بيعمل **الاتنين**: الـ key وأول chunk بيتجابوا **بالتوازي**، فالفحص تقريبًا مبياخدش وقت زيادة.',
      ),
    },
    {
      kind: 'practice',
      stage: 'Stage 1 · Stakeholders',
      title: 'Find a third conflict',
      task: t(
        'The lecture names listeners vs legal vs SRE. Find **one more pair of stakeholders** in the table whose concerns pull in opposite directions, and say what the architecture would have to balance.',
        'المحاضرة ذكرت المستمعين ضد القانوني ضد الـ SRE. طلّع **كمان اتنين stakeholders** من الجدول اهتماماتهم بتشد في اتجاهين عكس بعض، وقول الـ architecture هيوازن بين إيه.',
      ),
      hints: [t('Look at the developers and the data teams, or at advertisers and listeners.', 'بص على المطورين وفرق الداتا، أو على المعلنين والمستمعين.')],
      answer: [
        {
          kind: 'cards',
          columns: 2,
          items: [
            {
              icon: 'users',
              title: 'Developers vs product/data teams',
              tone: 'violet',
              body: t(
                'Developers want **independent deploys** (each squad changes its service alone). Data teams want **consistent, high-quality event data** across all services. Balance: a shared event **schema registry** with compatibility checks, while services stay independent.',
                'المطورين عايزين **deploy مستقل** (كل squad بيغيّر الـ service بتاعته لوحده). وفرق الداتا عايزة **بيانات events متسقة وعالية الجودة** من كل الـ services. التوازن: **schema registry** مشترك بفحوصات توافق، والـ services تفضل مستقلة.',
              ),
            },
            {
              icon: 'megaphone',
              title: 'Advertisers vs listeners',
              tone: 'amber',
              body: t(
                'Advertisers want targeted ads and exact impression counts; free listeners want no interruptions and a fast start. Balance: ads inserted **between** tracks and decided in advance, so ad selection never delays playback.',
                'المعلنين عايزين إعلانات مستهدفة وعدّ impressions مظبوط؛ والمستمع المجاني عايز من غير مقاطعة وبداية سريعة. التوازن: الإعلانات تتحط **بين** الأغاني وتتحدد مقدمًا، فاختيار الإعلان عمره ما يأخّر التشغيل.',
              ),
            },
          ],
        },
      ],
    },
  ],
  keyTerms: [
    { term: 'Streamify', definition: t('The lecture’s Spotify-style on-demand music streaming platform, used as one running case study.', 'منصة الـ streaming شبه Spotify اللي في المحاضرة، ومستخدمة كـ case study واحدة ماشية معانا.') },
    { term: 'Four-stage architecting process', definition: t('Requirements → Decomposition → Elements → Style selection, with an iterate/evaluate feedback loop.', 'المتطلبات ← التقسيم ← العناصر ← اختيار الـ style، ومعاهم feedback loop للتكرار والتقييم.') },
    { term: 'Heterogeneous architecture', definition: t('A system that combines several styles, one per concern or subsystem; the mix can change over time.', 'سيستم بيجمع كذا style، واحد لكل concern أو subsystem؛ والخلطة ممكن تتغير مع الوقت.') },
    { term: 'Business driver', definition: t('A business goal that shapes the architecture, e.g. BD1 instant satisfaction or BD3 licensing compliance.', 'هدف بيزنس بيشكّل الـ architecture، زي BD1 الإشباع الفوري أو BD3 الالتزام بالتراخيص.') },
    { term: 'Stakeholder concern', definition: t('What a person or group cares about in the system; concerns of different stakeholders often conflict.', 'اللي يهم شخص أو مجموعة في السيستم؛ واهتمامات الـ stakeholders المختلفين كتير بتتعارض.') },
    { term: 'DRM', definition: t('Digital Rights Management: protecting licensed content, e.g. encrypted audio with keys bound to a user and device.', 'إدارة الحقوق الرقمية: حماية المحتوى المرخّص، زي تشفير الصوت بمفاتيح مربوطة بالمستخدم والجهاز.') },
  ],
  recap: [
    t('Streamify = a Spotify-style platform; five styles live in it: Client-Server, Layered, P2P, Pipe-and-Filter, Messaging.', 'Streamify = منصة شبه Spotify؛ وفيها خمس styles: Client-Server وLayered وP2P وPipe-and-Filter وMessaging.'),
    t('Ask which style fits **each subsystem** given its dominant qualities — never one style for everything.', 'اسأل أنهي style يناسب **كل subsystem** حسب الجودة المسيطرة عليه — مش style واحد لكل حاجة.'),
    t('Four stages R → D → E → S, with a loop: choosing a style often reveals a missing requirement.', 'أربع مراحل R ← D ← E ← S، ومعاهم loop: اختيار الـ style كتير بيكشف متطلب ناقص.'),
    t('Business drivers: instant play, global scale, licensing, personalisation, freemium.', 'الـ Business drivers: تشغيل فوري، حجم عالمي، تراخيص، تخصيص، freemium.'),
    t('Stakeholder concerns conflict (instant play vs DRM checks vs cost); the architecture balances them.', 'اهتمامات الـ stakeholders بتتعارض (تشغيل فوري ضد فحص DRM ضد التكلفة)؛ والـ architecture بيوازن بينهم.'),
  ],
}
