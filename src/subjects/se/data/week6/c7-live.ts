import type { Lesson } from '../../types'
import { part, t } from '../helpers'

/** Training case 7 · LiveCast — a live video streaming platform worked through the four stages. */
export const live: Lesson = {
  id: 'w6-case-live',
  weekId: 'week-6',
  order: 16,
  title: 'Live Streaming: When the Content Is Created Seconds Before It Is Watched',
  shortTitle: 'Live streaming',
  slides: [],
  minutes: 30,
  track: 'training',
  tldr: t(
    '**LiveCast** broadcasts live games and matches to millions at once. Because each video segment exists only seconds before it is watched, the media path is a **real-time Pipe-and-Filter** (recovered by redundancy, not replay), delivery is **Client-Server through a CDN**, chat is **pub/sub Messaging** with edge fan-out, and every service is **Layered** inside — P2P was considered and rejected for now.',
    '**LiveCast** بتبثّ ماتشات وألعاب لايف لملايين في نفس اللحظة. ولأن كل segment فيديو بيتولد قبل ما يتشاف بثواني بس، فمسار الميديا **Pipe-and-Filter في الـ real time** (بيتعافى بالـ redundancy مش بإعادة التشغيل)، والتوصيل **Client-Server عن طريق CDN**، والشات **Messaging بـ pub/sub** مع fan-out على الأطراف، وكل service جوّاها **Layered** — والـ P2P اتدرس واترفض دلوقتي.',
  ),
  blocks: [
    {
      kind: 'lead',
      text: t(
        'This case is extra practice beyond the take-home options. It looks close to Streamify — video instead of audio — but one fact changes almost every decision: **live content does not exist in advance**. Use it to check that you reason from the requirements instead of copying the music answer.',
        'الحالة دي تدريب زيادة غير اختيارات الـ assignment. شكلها قريب من Streamify — فيديو بدل صوت — بس فيه حقيقة واحدة بتغيّر تقريبًا كل قرار: **المحتوى اللايف مش موجود مسبقًا**. استخدمها عشان تتأكد إنك بتفكّر من المتطلبات مش بتنسخ إجابة المزيكا.',
      ),
    },
    {
      kind: 'callout',
      tone: 'note',
      title: t('How to use this case', 'تستخدم الحالة دي إزاي'),
      body: t(
        'Each stage gives you a **task**. Work it out on paper first (10 minutes is enough per task), open a **hint** only if you are stuck, then **reveal the model answer** and compare. The model answer is one good answer, not the only one — what matters is that every choice traces back to a requirement.',
        'كل مرحلة فيها **مهمة**. حلّها على ورقة الأول (10 دقايق كفاية لكل مهمة)، وافتح **hint** بس لو وقفت، وبعدين **اكشف الإجابة النموذجية** وقارن. الإجابة النموذجية دي إجابة كويسة مش الوحيدة — المهم إن كل اختيار يرجع لمتطلب.',
      ),
    },

    part(t('The brief', 'المعطيات')),
    {
      kind: 'cards',
      title: t('LiveCast in six facts', 'LiveCast في ست حقايق'),
      columns: 3,
      items: [
        {
          icon: 'rocket',
          title: 'The product',
          tone: 'blue',
          body: t(
            'Creators stream games live from their PC; viewers watch on phones, browsers, smart TVs and consoles, chat, subscribe, and watch replays and clips later. LiveCast also holds the rights to broadcast a **football league final**.',
            'الـ creators بيبثّوا ألعاب لايف من الـ PC؛ والمشاهدين بيتفرجوا على موبايلات وbrowsers وsmart TVs وconsoles، ويشاتّوا ويشتركوا، ويتفرجوا على الإعادة والـ clips بعدين. وLiveCast كمان معاها حقوق بثّ **نهائي دوري كورة**.',
          ),
        },
        {
          icon: 'users',
          title: 'Audience',
          tone: 'violet',
          tag: 'GIVEN',
          body: t(
            'Normal evening peak: 3 M concurrent viewers across all channels. **The final: 8 M concurrent viewers in one channel**, most joining in the 15 minutes before kickoff; 2 M of them in the chat.',
            'الذروة العادية بالليل: 3 M مشاهد في نفس الوقت على كل القنوات. **النهائي: 8 M مشاهد في نفس الوقت في قناة واحدة**، وأغلبهم بيدخلوا في الربع ساعة اللي قبل الماتش؛ و2 M منهم في الشات.',
          ),
        },
        {
          icon: 'cpu',
          title: 'Streams',
          tone: 'teal',
          tag: 'GIVEN',
          body: t(
            '100 K channels live at peak, each sending a 6 Mbps source. The top 20 K get a **transcoding ladder of 5 renditions** (1080p60 → audio-only); the rest are delivered at source quality.',
            '100 K قناة لايف في الذروة، كل واحدة بتبعت source بـ 6 Mbps. وأعلى 20 K بياخدوا **transcoding ladder من 5 renditions** (من 1080p60 لحد audio-only)؛ والباقي بيتوصّل بجودة الـ source.',
          ),
        },
        {
          icon: 'gauge',
          title: 'Bitrate & segments',
          tone: 'amber',
          tag: 'GIVEN',
          body: t(
            'Average delivered bitrate 4 Mbps. Low-latency HLS: 2 s segments split into 0.5 s **parts**; the player fetches one part every 0.5 s.',
            'متوسط الـ bitrate اللي بيوصل 4 Mbps. وLow-latency HLS: segments مدتها 2 ثانية متقسّمة لـ **parts** كل واحد 0.5 ثانية؛ والـ player بيجيب part كل 0.5 ثانية.',
          ),
        },
        {
          icon: 'megaphone',
          title: 'Chat',
          tone: 'rose',
          tag: 'GIVEN',
          body: t(
            'An active chatter sends one message every 2 minutes on average. A human can read at most about 50 messages per second on screen.',
            'الـ chatter النشيط بيبعت رسالة كل دقيقتين في المتوسط. والبني آدم يقدر يقرا على الشاشة حوالي 50 رسالة في الثانية بالكتير.',
          ),
        },
        {
          icon: 'database',
          title: 'Replays',
          tone: 'lime',
          tag: 'GIVEN',
          body: t(
            'A channel streams 4 hours a day on average. Replays (VOD) are kept for 14 days at source quality.',
            'القناة بتبثّ 4 ساعات في اليوم في المتوسط. والإعادات (VOD) بتتشال 14 يوم بجودة الـ source.',
          ),
        },
      ],
    },

    part(t('Stage 1 · Requirements', 'المرحلة 1 · المتطلبات')),
    {
      kind: 'practice',
      stage: 'Stage 1 · Requirements',
      title: 'Business drivers and stakeholders',
      task: t(
        'Write 4–5 **business drivers** for LiveCast, then list the **stakeholders** with their primary concerns. Finish with one **conflict** between two stakeholders that the architecture must balance.',
        'اكتب 4–5 **business drivers** لـ LiveCast، وبعدين اكتب الـ **stakeholders** وأهم اهتماماتهم. وخلّص بـ **تعارض** واحد بين اتنين stakeholders لازم الـ architecture توازنه.',
      ),
      hints: [
        t('Think about what a viewer loses if the stream is 30 seconds behind the match their neighbour is cheering for.', 'فكّر المشاهد بيخسر إيه لو البثّ متأخر 30 ثانية عن الماتش اللي جاره بيهلّل عليه.'),
        t('Who paid for the final, and what do they demand in return?', 'مين اللي دفع تمن النهائي، وعايز إيه في المقابل؟'),
      ],
      answer: [
        {
          kind: 'table',
          caption: t('Business drivers', 'الـ Business drivers'),
          headers: ['ID', 'Driver', 'Why it matters'],
          rows: [
            [t('BD1'), t('Live means live'), t('A stream that lags the real event spoils goals and kills chat interaction.', 'بثّ متأخر عن الحدث الحقيقي بيحرق الأهداف ويموّت التفاعل في الشات.')],
            [t('BD2'), t('Event-scale peaks'), t('Revenue and reputation are made on the few nights with millions watching one channel.', 'الفلوس والسمعة بتتعمل في الكام ليلة اللي فيها ملايين بيتفرجوا على قناة واحدة.')],
            [t('BD3'), t('Creator economy'), t('Creators stay if going live is easy and subscriptions and payouts are correct.', 'الـ creators بيفضلوا لو البثّ سهل والاشتراكات والمدفوعات مظبوطة.')],
            [t('BD4'), t('Community'), t('Chat is the product as much as the video.', 'الشات جزء من المنتج زيه زي الفيديو.')],
            [t('BD5'), t('Broadcast rights'), t('The league licenses the final per country; breaking the terms ends the contract.', 'الدوري بيرخّص النهائي لكل بلد؛ وكسر الشروط بينهي العقد.')],
          ],
        },
        {
          kind: 'table',
          caption: t('Stakeholders and concerns', 'الـ Stakeholders واهتماماتهم'),
          headers: ['Stakeholder', 'Primary concerns'],
          rows: [
            [t('Viewers'), t('Low delay, no buffering, fast start at kickoff, works on every device.', 'تأخير قليل، من غير تقطيع، يبدأ بسرعة وقت الماتش، يشتغل على كل جهاز.')],
            [t('Creators'), t('Easy ingest from standard tools, interactive chat, correct payouts, replays and clips.', 'إدخال سهل من أدوات معروفة، شات تفاعلي، مدفوعات مظبوطة، إعادات وclips.')],
            [t('Rights holder (league)'), t('Geo-restriction per country, no unauthorised re-streaming, audience reports.', 'تقييد جغرافي لكل بلد، مفيش إعادة بثّ من غير إذن، تقارير مشاهدة.')],
            [t('Advertisers'), t('Ads shown and counted correctly.', 'الإعلانات تظهر وتتحسب صح.')],
            [t('Trust & safety / moderators'), t('Remove abusive chat fast; obey local laws.', 'شيل الشات المسيء بسرعة؛ والالتزام بالقوانين المحلية.')],
            [t('SRE / operations'), t('Survive the final, cost per viewer-hour, observability.', 'إن السيستم يعدّي النهائي، تكلفة ساعة المشاهدة للمشاهد، الـ observability.')],
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: t('The conflict to balance', 'التعارض اللي لازم يتوازن'),
          body: t(
            'Viewers and creators want the **smallest delay**; but a smaller player buffer means **more rebuffering** on weak mobile networks, and SRE pays for more requests per second. Latency, smoothness and cost pull against each other.',
            'المشاهدين والـ creators عايزين **أقل تأخير**؛ بس buffer أصغر في الـ player معناه **تقطيع أكتر** على شبكات الموبايل الضعيفة، والـ SRE بيدفع تمن requests أكتر في الثانية. الـ latency والسلاسة والتكلفة بيشدّوا ضد بعض.',
          ),
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 1 · Requirements',
      title: 'Functional requirements (MoSCoW)',
      task: t(
        'Write 8–10 **functional requirements** and give each a MoSCoW priority (Must, Should, Could). Mark the ones you expect to drive a different architectural style.',
        'اكتب 8–10 **functional requirements** وادّي كل واحد أولوية MoSCoW (Must وShould وCould). وعلّم على اللي متوقع إنهم هيسوقوا لـ style معماري مختلف.',
      ),
      hints: [t('Follow the life of a stream: going live, watching, talking, paying, and what happens after the stream ends.', 'امشي ورا حياة البثّ: إنه يبدأ، والمشاهدة، والكلام، والدفع، وإيه اللي بيحصل بعد ما البثّ يخلص.')],
      answer: [
        {
          kind: 'table',
          headers: ['ID', 'Requirement', 'Priority'],
          rows: [
            [t('FR1'), t('Creators shall go live from standard broadcast software using a secret stream key.', 'الـ creators يقدروا يبثّوا من برامج البثّ المعروفة بـ stream key سري.'), t('Must')],
            [t('FR2'), t('Viewers shall watch a live channel with automatic quality switching.', 'المشاهدين يتفرجوا على قناة لايف والجودة تتغير لوحدها.'), t('Must')],
            [t('FR3'), t('Viewers shall chat in a channel’s chat room in real time.', 'المشاهدين يشاتّوا في أوضة شات القناة في نفس اللحظة.'), t('Must')],
            [t('FR4'), t('Viewers shall browse and search live channels by game and language.', 'المشاهدين يتصفحوا ويدوّروا على القنوات اللايف حسب اللعبة واللغة.'), t('Must')],
            [t('FR5'), t('Viewers shall subscribe to a creator and pay; creators shall receive monthly payouts.', 'المشاهدين يشتركوا مع creator ويدفعوا؛ والـ creators ياخدوا مدفوعات كل شهر.'), t('Must')],
            [t('FR6'), t('The system shall record every stream and offer the replay for 14 days.', 'السيستم يسجّل كل بثّ ويوفّر الإعادة 14 يوم.'), t('Should')],
            [t('FR7'), t('Viewers shall cut a 30-second clip from the live stream and share it.', 'المشاهدين يقصّوا clip مدته 30 ثانية من البثّ اللايف ويشيّروه.'), t('Should')],
            [t('FR8'), t('Free viewers shall see ad breaks inserted into the stream.', 'المشاهدين المجانيين يشوفوا فواصل إعلانية جوّه البثّ.'), t('Should')],
            [t('FR9'), t('Moderators and filters shall remove abusive chat messages.', 'المشرفين والفلاتر يشيلوا رسايل الشات المسيئة.'), t('Must')],
            [t('FR10'), t('Creators could run an ultra-low-latency interactive mode for small audiences.', 'الـ creators ممكن يشغّلوا وضع تفاعلي بتأخير قليل جدًا للجماهير الصغيرة.'), t('Could')],
          ],
        },
        {
          kind: 'callout',
          tone: 'insight',
          title: t('Watch FR2, FR3, FR6 and FR5', 'خلّي بالك من FR2 وFR3 وFR6 وFR5'),
          body: t(
            'They look like features, but each pulls a different style later: FR2 → a real-time pipeline plus CDN delivery, FR3 → pub/sub messaging, FR6/FR7 → batch Pipe-and-Filter, FR5 → transactional Client-Server with durable events.',
            'شكلهم features، بس كل واحد هيشدّ style مختلف بعدين: FR2 ← pipeline في الـ real time مع توصيل بالـ CDN، وFR3 ← messaging بـ pub/sub، وFR6/FR7 ← Pipe-and-Filter batch، وFR5 ← Client-Server بـ transactions ومعاه events durable.',
          ),
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 1 · Requirements',
      title: 'Measurable quality-attribute scenarios',
      task: t(
        'Write at least **five six-part QA scenarios** (source, stimulus, artifact, environment, response, response measure). Cover latency, scalability at kickoff, availability of the media path, chat delivery, and one of security/rights, modifiability or cost.',
        'اكتب على الأقل **خمس سيناريوهات QA من ست أجزاء** (source وstimulus وartifact وenvironment وresponse وresponse measure). غطّي الـ latency، والـ scalability وقت بداية الماتش، والـ availability لمسار الميديا، وتوصيل الشات، وواحد من الأمان/الحقوق أو الـ modifiability أو التكلفة.',
      ),
      hints: [
        t('“Glass-to-glass” latency is from the camera lens to the viewer’s screen — give it a number in seconds.', 'الـ latency “glass-to-glass” من عدسة الكاميرا لحد شاشة المشاهد — ادّيها رقم بالثواني.'),
        t('For the kickoff spike, the stimulus is a growth from a small audience to 8 M in minutes, not just “many users”.', 'في ذروة بداية الماتش، الـ stimulus هو زيادة من جمهور صغير لـ 8 M في دقايق، مش مجرد “يوزرز كتير”.'),
      ],
      answer: [
        {
          kind: 'table',
          headers: ['ID', 'Quality', 'Scenario (source · stimulus · artifact · environment)', 'Response · measure'],
          rows: [
            [t('QA1'), t('Latency'), t('A viewer watches a live goal · media path · normal mode, normal load.', 'مشاهد بيتفرج على جون لايف · مسار الميديا · الوضع العادي وحمل عادي.'), t('Frame shown on screen · glass-to-glass ≤ 5 s (p95); interactive mode ≤ 1 s.', 'الفريم يظهر على الشاشة · glass-to-glass ≤ 5 ثواني (p95)؛ والوضع التفاعلي ≤ 1 ثانية.')],
            [t('QA2'), t('Scalability'), t('Viewers of the final grow 200 K → 8 M in 15 min before kickoff · whole platform · peak.', 'مشاهدين النهائي بيزيدوا من 200 K لـ 8 M في 15 دقيقة قبل الماتش · المنصة كلها · ذروة.'), t('Everyone can join · start ≤ 2 s (p95), rebuffering < 0.5 % of watch time.', 'الكل يقدر يدخل · البداية ≤ 2 ثانية (p95)، والتقطيع أقل من 0.5 % من وقت المشاهدة.')],
            [t('QA3'), t('Availability'), t('A transcoder node crashes during the final · media pipeline · live.', 'node transcoder بتقع أثناء النهائي · الـ media pipeline · لايف.'), t('Stream continues · at most one 2 s segment glitch; failover ≤ 4 s.', 'البثّ يكمّل · بالكتير glitch في segment واحد مدته 2 ثانية؛ والـ failover ≤ 4 ثواني.')],
            [t('QA4'), t('Chat performance'), t('2 M chatters post 16.7 K msg/s · chat · the final.', '2 M chatter بيبعتوا 16.7 K رسالة/ثانية · الشات · النهائي.'), t('Messages reach other viewers ≤ 1 s (p95); video unaffected.', 'الرسايل توصل للمشاهدين التانيين ≤ 1 ثانية (p95)؛ والفيديو ميتأثرش.')],
            [t('QA5'), t('Reliability (revenue)'), t('A subscription or ad-impression event is sent during a backend outage.', 'event اشتراك أو ظهور إعلان بيتبعت أثناء وقوع الـ backend.'), t('Delivered at least once and de-duplicated · zero lost revenue events.', 'يوصل مرة على الأقل ويتشال المكرر · صفر events فلوس ضايعة.')],
            [t('QA6'), t('Security / rights'), t('A viewer outside the licensed countries opens the final · playback authorisation.', 'مشاهد برّه البلاد المرخّصة بيفتح النهائي · تصريح التشغيل.'), t('Playback refused · 100 % of requests; playback tokens expire in ≤ 5 min.', 'التشغيل يترفض · 100 % من الطلبات؛ والـ playback tokens تنتهي في ≤ 5 دقايق.')],
            [t('QA7'), t('Modifiability'), t('The media team adds the AV1 codec · transcoding ladder.', 'فريق الميديا بيضيف الـ codec AV1 · الـ transcoding ladder.'), t('Added as one new filter · ≤ 2 weeks, no change to ingest or players beyond config.', 'يتضاف كـ filter واحد جديد · ≤ أسبوعين، من غير تغيير في الـ ingest أو الـ players غير الـ config.')],
            [t('QA8'), t('Cost'), t('Audience of one channel doubles · delivery.', 'جمهور قناة واحدة بيتضاعف · التوصيل.'), t('Cost per viewer-hour falls · CDN cache-hit ratio ≥ 99 % for popular channels.', 'تكلفة ساعة المشاهدة للمشاهد بتقلّ · نسبة الـ cache-hit في الـ CDN ≥ 99 % للقنوات المشهورة.')],
          ],
        },
        {
          kind: 'myths',
          items: [
            {
              myth: t('“The stream should be close to real time.”', '“البثّ لازم يبقى قريب من الوقت الحقيقي.”'),
              fact: t('Untestable. “Glass-to-glass ≤ 5 s at p95 under normal load” can be measured and traded off against rebuffering.', 'مينفعش يتختبر. “glass-to-glass ≤ 5 ثواني عند p95 تحت حمل عادي” يتقاس ويتوازن قصاد التقطيع.'),
            },
          ],
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 1 · Requirements',
      title: 'Constraints and their consequences',
      task: t(
        'List 4–5 **constraints** LiveCast must design within, and for each one write its **architectural consequence**.',
        'اكتب 4–5 **constraints** لازم LiveCast تتصمّم جوّاهم، ولكل واحد اكتب **النتيجة المعمارية** بتاعته.',
      ),
      hints: [t('Some constraints come from contracts and laws, some from tools you do not control (the creator’s software, the viewer’s device), and one from the calendar.', 'شوية constraints جايين من عقود وقوانين، وشوية من أدوات إنت مش متحكم فيها (برنامج الـ creator، وجهاز المشاهد)، وواحد من المواعيد.')],
      answer: [
        {
          kind: 'table',
          headers: ['ID', 'Constraint', 'Architectural consequence'],
          rows: [
            [t('C1'), t('Broadcast rights: the final may play only in licensed countries.', 'حقوق البثّ: النهائي يشتغل بس في البلاد المرخّصة.'), t('Server-side geo check before issuing a signed playback token; CDN validates the token at the edge.', 'فحص جغرافي على السيرفر قبل إصدار playback token موقّع؛ والـ CDN بيتحقق من الـ token على الطرف.')],
            [t('C2'), t('Creators use standard tools (OBS) that speak RTMP or SRT.', 'الـ creators بيستخدموا أدوات معروفة (OBS) بتتكلم RTMP أو SRT.'), t('Ingest edges must accept these protocols; the internal pipeline hides them (information hiding).', 'الـ ingest edges لازم تقبل البروتوكولات دي؛ والـ pipeline الداخلي يخبّيها (information hiding).')],
            [t('C3'), t('Viewer devices only play standard HLS/DASH (or WebRTC in browsers).', 'أجهزة المشاهدين بتشغّل HLS/DASH القياسي بس (أو WebRTC في الـ browsers).'), t('Packaging into standard segments; plain HTTP delivery that any CDN can cache.', 'تغليف في segments قياسية؛ وتوصيل HTTP عادي أي CDN يقدر يعمله cache.')],
            [t('C4'), t('The final’s kickoff time is fixed and public.', 'معاد بداية النهائي ثابت ومعروف.'), t('Capacity is pre-provisioned and pre-warmed; you cannot rely on autoscaling reacting in time.', 'الـ capacity بتتجهز وتتسخّن قبلها؛ متقدرش تعتمد إن الـ autoscaling يلحق.')],
            [t('C5'), t('Online-safety laws require prompt removal of illegal chat content.', 'قوانين الأمان أونلاين بتطلب شيل محتوى الشات غير القانوني بسرعة.'), t('A moderation filter on the chat path and an auditable moderation log.', 'filter للإشراف على مسار الشات وlog للإشراف يتراجع.')],
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: t('Constraints are not trade-offs', 'الـ Constraints مش trade-offs'),
          body: t(
            'You do not “balance” C1 against latency. The geo check must happen; the design question is only *where* it happens so it does not sit on the media path.',
            'إنت مش “بتوازن” C1 قصاد الـ latency. الفحص الجغرافي لازم يحصل؛ والسؤال التصميمي بس هو *فين* يحصل عشان ميبقاش على مسار الميديا.',
          ),
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 1 · Requirements',
      title: 'Back-of-the-envelope estimation',
      task: t(
        'Using only the brief, estimate: peak **egress** for the final, total **ingest** bandwidth, concurrent **transcodes**, **part requests per second** at the edge during the final, chat **messages per second** and the **naive chat fan-out**, and **replay storage**. Then say what kind of problem each number is.',
        'من المعطيات بس، قدّر: الـ **egress** في ذروة النهائي، وإجمالي bandwidth الـ **ingest**، وعدد الـ **transcodes** في نفس الوقت، و**طلبات الـ parts في الثانية** على الأطراف أثناء النهائي، و**رسايل الشات في الثانية** والـ **fan-out الساذج** للشات، و**تخزين الإعادات**. وبعدين قول كل رقم يعني أنهي نوع مشكلة.',
      ),
      hints: [
        t('Egress = viewers × bitrate. Compare it with Streamify’s 2.4 Tbps.', 'الـ Egress = المشاهدين × الـ bitrate. قارنه بالـ 2.4 Tbps بتاعة Streamify.'),
        t('Naive fan-out: every message is delivered to every chatter. 6 Mbps for one hour is 6 × 3600 megabits.', 'الـ fan-out الساذج: كل رسالة بتتوصل لكل chatter. و6 Mbps لمدة ساعة = 6 × 3600 megabit.'),
      ],
      answer: [
        {
          kind: 'table',
          caption: t('LiveCast by the numbers', 'LiveCast بالأرقام'),
          headers: ['Quantity', 'Calculation', 'Result'],
          rows: [
            [t('Peak egress (the final)'), t('8 M × 4 Mbps'), t('≈ 32 Tbps — about 13 × Streamify', '≈ 32 Tbps — حوالي 13 مرة Streamify')],
            [t('Ingest bandwidth'), t('100 K × 6 Mbps'), t('≈ 600 Gbps', '≈ 600 Gbps')],
            [t('Concurrent transcodes'), t('20 K channels × 5 renditions'), t('100 K real-time renditions ≈ 2,000 servers at ~50 each', '100 K rendition في الـ real time ≈ 2,000 سيرفر بمعدل ~50 لكل واحد')],
            [t('Part requests at the edge'), t('8 M ÷ 0.5 s'), t('≈ 16 M requests/s (plus playlist reloads)', '≈ 16 M طلب/ثانية (غير تحديث الـ playlists)')],
            [t('Chat messages in'), t('2 M ÷ 120 s'), t('≈ 16.7 K messages/s', '≈ 16.7 K رسالة/ثانية')],
            [t('Naive chat fan-out'), t('16.7 K × 2 M'), t('≈ 33 billion deliveries/s — impossible', '≈ 33 مليار توصيلة/ثانية — مستحيل')],
            [t('Replay storage'), t('6 Mbps × 3600 s = 2.7 GB/h; 100 K × 4 h × 2.7 GB × 14 days'), t('≈ 1.08 PB/day → ≈ 15 PB kept', '≈ 1.08 PB/يوم ← ≈ 15 PB متخزنين')],
          ],
        },
        {
          kind: 'table',
          caption: t('From numbers to decisions', 'من الأرقام للقرارات'),
          headers: ['Number', 'Kind of problem', 'Architectural response', 'Style'],
          rows: [
            [t('≈ 32 Tbps'), t('Bandwidth, concentrated on one channel', 'Bandwidth، متركّزة في قناة واحدة'), t('Multi-CDN, identical cacheable segments for every viewer', 'Multi-CDN، وsegments متطابقة تتعمل cache لكل المشاهدين'), t('Client-Server via CDN (P2P considered)')],
            [t('100 K renditions'), t('Real-time compute', 'Compute في الـ real time'), t('Stateless transcode filters scaled horizontally on GPUs', 'Transcode filters من غير state بتكبر أفقيًا على GPUs'), t('Pipe-and-Filter (real time)')],
            [t('16 M req/s'), t('Request rate', 'معدل طلبات'), t('Edge caching + origin shield + request collapsing', 'Caching على الأطراف + origin shield + دمج الطلبات'), t('Client-Server (CDN hierarchy)')],
            [t('33 B deliveries/s'), t('Fan-out', 'Fan-out'), t('Sharded pub/sub, edge fan-out, 250 ms batching, sampling to ~50 msg/s per viewer', 'pub/sub متقسّم، fan-out على الأطراف، batching كل 250 ms، وsampling لـ ~50 رسالة/ثانية للمشاهد'), t('Messaging (pub/sub)')],
            [t('≈ 15 PB'), t('Storage', 'تخزين'), t('Object storage with tiered retention', 'Object storage مع retention على مستويات'), t('Pipe-and-Filter (batch) for VOD')],
          ],
        },
        {
          kind: 'callout',
          tone: 'insight',
          title: t('Batching rescues the chat', 'الـ Batching بينقذ الشات'),
          body: t(
            'With one batch every 250 ms, each viewer gets 4 pushes per second: 4 × 2 M = **8 M pushes/s**, each batch carrying at most ~13 messages (50 ÷ 4). That is large but buildable — 33 billion is not.',
            'لو batch واحد كل 250 ms، كل مشاهد بياخد 4 pushes في الثانية: 4 × 2 M = **8 M push/ثانية**، وكل batch فيه بالكتير ~13 رسالة (50 ÷ 4). ده كبير بس ينفع يتبني — الـ 33 مليار لأ.',
          ),
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 1 · Requirements',
      title: 'Utility tree: which requirements are ASRs?',
      task: t(
        'Rate each QA scenario by **business importance** and **technical difficulty** (H/M/L), then pick the **architecturally significant requirements** that Stage 4 must be designed around.',
        'قيّم كل سيناريو QA حسب **الأهمية للبيزنس** و**الصعوبة التقنية** (H/M/L)، وبعدين اختار الـ **architecturally significant requirements** اللي المرحلة 4 لازم تتصمّم حواليهم.',
      ),
      hints: [t('A requirement that is critical but solved by a well-known technique is (H, L) — important, but not what shapes the architecture.', 'المتطلب المهم جدًا بس اللي ليه حل معروف بيبقى (H, L) — مهم، بس مش هو اللي بيشكّل الـ architecture.')],
      answer: [
        {
          kind: 'table',
          headers: ['Scenario', 'Importance, difficulty', 'ASR?'],
          rows: [
            [t('QA1 Latency ≤ 5 s'), t('(H, H)'), t('Yes', 'أيوه')],
            [t('QA2 Kickoff spike to 8 M'), t('(H, H)'), t('Yes', 'أيوه')],
            [t('QA3 Pipeline survives a node crash'), t('(H, H)'), t('Yes', 'أيوه')],
            [t('QA4 Chat ≤ 1 s at 16.7 K msg/s'), t('(H, H)'), t('Yes', 'أيوه')],
            [t('C1 Broadcast rights'), t('constraint', 'constraint'), t('Yes — non-negotiable', 'أيوه — مش قابل للتفاوض')],
            [t('QA5 No lost revenue events'), t('(H, L)'), t('No — durable bus + dedupe is a known technique', 'لأ — bus durable + dedupe تقنية معروفة')],
            [t('QA6 Geo / token security'), t('(H, L)'), t('No — handled by C1’s mechanism', 'لأ — بيتحل بنفس آلية C1')],
            [t('QA8 Cost'), t('(M, H)'), t('No — hard but negotiable', 'لأ — صعب بس قابل للتفاوض')],
            [t('QA7 Add a codec'), t('(M, M)'), t('No', 'لأ')],
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: t('ASRs for LiveCast', 'الـ ASRs بتوع LiveCast'),
          body: t('**QA1 · QA2 · QA3 · QA4 + C1.** Every style choice in Stage 4 must serve at least one of them.', '**QA1 · QA2 · QA3 · QA4 + C1.** كل اختيار style في المرحلة 4 لازم يخدم واحد منهم على الأقل.'),
        },
      ],
    },

    part(t('Stage 2 · Decomposition', 'المرحلة 2 · التقسيم')),
    {
      kind: 'practice',
      stage: 'Stage 2 · Decomposition',
      title: 'First-level subsystems, each with its criterion',
      task: t(
        'Decompose LiveCast into 10–12 **subsystems**. For each, give its responsibility, its dominant QA, and the **decomposition criterion** that justifies keeping it separate (bounded context, information hiding, different QA profile, rate of change / team, data gravity).',
        'قسّم LiveCast لـ 10–12 **subsystem**. لكل واحد اكتب مسؤوليته، والـ QA الأهم بتاعه، و**معيار التقسيم** اللي بيبرر إنه يفضل لوحده (bounded context أو information hiding أو QA profile مختلف أو معدل التغيير / الفريق أو data gravity).',
      ),
      hints: [
        t('Draw the path of one frame first, then the paths that are not video: control, chat, money, replays.', 'ارسم مسار فريم واحد الأول، وبعدين المسارات اللي مش فيديو: التحكم، والشات، والفلوس، والإعادات.'),
        t('Live transcoding and replay processing both “process video” — do they have the same QA profile?', 'الـ transcoding اللايف ومعالجة الإعادات الاتنين “بيعالجوا فيديو” — هل ليهم نفس الـ QA profile؟'),
      ],
      answer: [
        {
          kind: 'table',
          headers: ['#', 'Subsystem', 'Responsibility', 'Dominant QA', 'Criterion'],
          rows: [
            [t('L1'), t('Player apps'), t('Playback, adaptive bitrate, buffer, chat UI', 'التشغيل، الـ adaptive bitrate، الـ buffer، واجهة الشات'), t('Latency, portability'), t('Different QA profile; heavy client', 'QA profile مختلف؛ client تقيل')],
            [t('L2'), t('Ingest edge'), t('Accept RTMP/SRT, check stream key, forward source', 'استقبال RTMP/SRT، فحص الـ stream key، تمرير الـ source'), t('Availability'), t('Information hiding (ingest protocols)', 'Information hiding (بروتوكولات الـ ingest)')],
            [t('L3'), t('Live media pipeline'), t('Transcode the ladder, package LL-HLS parts', 'Transcode للـ ladder، وتغليف parts الـ LL-HLS'), t('Real-time throughput'), t('Different QA profile (real-time compute)', 'QA profile مختلف (compute في الـ real time)')],
            [t('L4'), t('Origin & delivery'), t('Origin, shield, multi-CDN steering', 'الـ Origin، والـ shield، وتوجيه الـ multi-CDN'), t('Scalability, cost'), t('Different QA profile (bandwidth)', 'QA profile مختلف (bandwidth)')],
            [t('L5'), t('API gateway'), t('Auth, routing, rate limiting, BFF per device', 'Auth، routing، rate limiting، وBFF لكل جهاز'), t('Security, availability'), t('Information hiding (device differences)', 'Information hiding (اختلافات الأجهزة)')],
            [t('L6'), t('Channels & playback auth'), t('Channel directory, search, geo rules, signed tokens', 'دليل القنوات، البحث، قواعد الجغرافيا، tokens موقّعة'), t('Availability, read perf.'), t('Bounded context', 'Bounded context')],
            [t('L7'), t('Identity & subscriptions'), t('Accounts, subscriptions, payments', 'الحسابات، الاشتراكات، المدفوعات'), t('Consistency, security'), t('Bounded context (owns money data)', 'Bounded context (صاحب بيانات الفلوس)')],
            [t('L8'), t('Chat'), t('Rooms, WebSocket edges, fan-out', 'الأوض، WebSocket edges، الـ fan-out'), t('Fan-out latency'), t('Different QA profile; own team', 'QA profile مختلف؛ فريق لوحده')],
            [t('L9'), t('Moderation'), t('AutoMod rules, moderator tools, audit log', 'قواعد AutoMod، أدوات المشرفين، audit log'), t('Correctness, modifiability'), t('Rate of change (rules change daily)', 'معدل التغيير (القواعد بتتغير كل يوم)')],
            [t('L10'), t('Ads'), t('Ad decisions and insertion at ad breaks', 'قرارات الإعلانات وإدخالها في الفواصل'), t('Latency, accuracy'), t('Bounded context; own team', 'Bounded context؛ فريق لوحده')],
            [t('L11'), t('VOD & clips'), t('Record, archive, cut clips, replays', 'تسجيل، أرشفة، قصّ clips، إعادات'), t('Throughput, cost'), t('Different QA profile (batch) + data gravity', 'QA profile مختلف (batch) + data gravity')],
            [t('L12'), t('Events, data & payouts'), t('Event bus, analytics, recommendations, creator payouts', 'الـ event bus، التحليلات، الترشيحات، مدفوعات الـ creators'), t('Reliability, throughput'), t('Data gravity', 'Data gravity')],
          ],
        },
        {
          kind: 'diagram',
          id: 'case-live',
          title: t('LiveCast containers and the styles they use', 'الـ containers بتوع LiveCast والـ styles اللي بيستخدموها'),
          caption: t(
            'Three paths, like Streamify: **media bytes** (top row) never pass through the API gateway; **control** (middle) is synchronous; **chat and events** (bottom) are asynchronous. The new thing is the real-time pipeline in the middle of the media path.',
            'تلات مسارات، زي Streamify: **بايتات الميديا** (الصف اللي فوق) عمرها ما بتعدّي على الـ API gateway؛ و**التحكم** (النص) متزامن؛ و**الشات والـ events** (تحت) غير متزامنين. الجديد هو الـ pipeline اللي في الـ real time في نص مسار الميديا.',
          ),
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: t('L3 and L11 are separate on purpose', 'L3 وL11 منفصلين عن قصد'),
          body: t(
            'Both process video, but live transcoding is about **seconds** and must never fall behind, while replay processing is about **throughput and cost** and may take hours. One subsystem would force a compromise on both.',
            'الاتنين بيعالجوا فيديو، بس الـ transcoding اللايف شغله **ثواني** وعمره ما ينفع يتأخر، أما معالجة الإعادات فشغلها **throughput وتكلفة** وممكن تاخد ساعات. لو subsystem واحد هيجبرك تتنازل في الاتنين.',
          ),
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 2 · Decomposition',
      title: 'Check the decomposition with a traceability matrix',
      task: t(
        'Build a small traceability matrix for FR2 (watch), FR3 (chat), FR5 (subscribe & pay), FR6 (replay), QA1 (latency) and QA4 (chat). Mark ● for primary responsibility and ○ for contributes. Is any requirement unowned? Is any subsystem doing too much?',
        'اعمل traceability matrix صغيرة لـ FR2 (المشاهدة) وFR3 (الشات) وFR5 (الاشتراك والدفع) وFR6 (الإعادة) وQA1 (الـ latency) وQA4 (الشات). حط ● للمسؤولية الأساسية و○ للمساهمة. فيه متطلب ملوش صاحب؟ فيه subsystem شايل أكتر من اللازم؟',
      ),
      answer: [
        {
          kind: 'table',
          caption: t('● primary · ○ contributes', '● أساسي · ○ بيساهم'),
          headers: ['Req.', 'L1', 'L2', 'L3', 'L4', 'L5', 'L6', 'L7', 'L8', 'L9', 'L11', 'L12'],
          rows: [
            [t('FR2 Watch'), t('●'), t('●'), t('●'), t('●'), t('○'), t('●'), t(''), t(''), t(''), t(''), t('○')],
            [t('FR3 Chat'), t('●'), t(''), t(''), t(''), t('○'), t(''), t(''), t('●'), t('●'), t(''), t('○')],
            [t('FR5 Pay'), t('○'), t(''), t(''), t(''), t('●'), t(''), t('●'), t(''), t(''), t(''), t('●')],
            [t('FR6 Replay'), t('○'), t(''), t('○'), t('●'), t(''), t('○'), t(''), t(''), t(''), t('●'), t('')],
            [t('QA1 Latency'), t('●'), t('●'), t('●'), t('●'), t(''), t(''), t(''), t(''), t(''), t(''), t('')],
            [t('QA4 Chat'), t('○'), t(''), t(''), t(''), t(''), t(''), t(''), t('●'), t('○'), t(''), t('')],
          ],
        },
        {
          kind: 'asks',
          items: [
            {
              q: 'What does the matrix tell you?',
              a: t(
                'Every requirement has an owner. QA1 is owned by the **whole media chain** (L1–L4), so the latency budget must be split between them — no single team can fix it alone. The API gateway (L5) is *not* on QA1’s row: control traffic stays off the media path, which is exactly what we want.',
                'كل متطلب ليه صاحب. وQA1 صاحبه **سلسلة الميديا كلها** (L1–L4)، فميزانية الـ latency لازم تتقسم بينهم — مفيش فريق لوحده يقدر يحلّها. والـ API gateway (L5) *مش* موجود في صف QA1: ترافيك التحكم بعيد عن مسار الميديا، وده بالظبط اللي إحنا عايزينه.',
              ),
            },
          ],
        },
      ],
    },

    part(t('Stage 3 · Elements', 'المرحلة 3 · العناصر')),
    {
      kind: 'practice',
      stage: 'Stage 3 · Elements',
      title: 'Component and connector catalog',
      task: t(
        'For the media path and chat, list the main **components** (type, responsibility, provided and required interfaces). Then list the **connectors** with their properties (sync/async, request/stream, durable or not) and the style each one points to.',
        'لمسار الميديا والشات، اكتب أهم الـ **components** (النوع، المسؤولية، الـ interfaces اللي بتقدّمها واللي محتاجاها). وبعدين اكتب الـ **connectors** بخصايصهم (sync/async، request/stream، durable ولا لأ) والـ style اللي كل واحد بيشاور عليه.',
      ),
      hints: [t('Ask of every connector between two filters in the live pipeline: if the next filter is 30 seconds behind, is the data still worth anything?', 'اسأل عن كل connector بين اتنين filters في الـ pipeline اللايف: لو الـ filter اللي بعده متأخر 30 ثانية، هل الداتا لسه ليها قيمة؟')],
      answer: [
        {
          kind: 'table',
          caption: t('Components', 'الـ Components'),
          headers: ['Element', 'Responsibility', 'Provided', 'Required'],
          rows: [
            [t('Ingest edge'), t('Terminate RTMP/SRT, validate stream key', 'إنهاء RTMP/SRT، والتحقق من الـ stream key'), t('`publish(streamKey)` stream'), t('Channel service, pipeline')],
            [t('Transcoder (filter)'), t('Source → 5 renditions, frame-aligned', 'الـ Source ← 5 renditions، متظبطين على نفس الفريمات'), t('rendition streams'), t('Source stream')],
            [t('Packager (filter)'), t('Cut 0.5 s parts, update playlists', 'تقطيع parts كل 0.5 ثانية، وتحديث الـ playlists'), t('parts + playlist'), t('Rendition streams, origin')],
            [t('Origin + shield'), t('Hold recent parts, collapse edge requests', 'شيل الـ parts الأخيرة، ودمج طلبات الأطراف'), t('`GET /part`'), t('Segment cache')],
            [t('Playback auth'), t('Geo check, issue signed token', 'فحص جغرافي، وإصدار token موقّع'), t('`getPlaybackToken(channel, user)`'), t('Geo rules, identity')],
            [t('Player engine'), t('Fetch parts, adaptive bitrate, buffer', 'جيب الـ parts، adaptive bitrate، buffer'), t('`play(channel)`'), t('CDN, playback auth')],
            [t('Chat edge'), t('Hold WebSocket connections, batch fan-out', 'شيل اتصالات الـ WebSocket، وfan-out بالـ batches'), t('`send(room, msg)`'), t('Chat pub/sub')],
            [t('AutoMod (filter)'), t('Drop or hold abusive messages', 'شيل أو وقّف الرسايل المسيئة'), t('verdicts'), t('Rules store, pub/sub')],
          ],
        },
        {
          kind: 'table',
          caption: t('Connectors', 'الـ Connectors'),
          headers: ['Connector', 'Between', 'Properties', 'Points to'],
          rows: [
            [t('RTMP / SRT push'), t('Streamer → ingest'), t('Persistent stream, upstream; SRT retransmits lost packets', 'Stream مستمر، لفوق؛ وSRT بيعيد بعت الـ packets الضايعة'), t('Client-Server')],
            [t('Real-time media pipe'), t('Filter → filter'), t('Streaming, in-memory, **not durable**: late frames are dropped', 'Streaming، في الميموري، **مش durable**: الفريمات المتأخرة بتترمي'), t('Pipe-and-Filter (real time)')],
            [t('HTTP GET of parts'), t('Player ↔ CDN ↔ origin'), t('Cacheable, identical URLs for all viewers', 'تتعمل cache، وURLs متطابقة لكل المشاهدين'), t('Client-Server + CDN')],
            [t('REST / gRPC'), t('Player ↔ gateway ↔ services'), t('Synchronous request/response', 'Request/response متزامن'), t('Client-Server')],
            [t('WebSocket'), t('Player ↔ chat edge'), t('Persistent, server push', 'مستمر، والسيرفر بيعمل push'), t('Server-push variant')],
            [t('Chat pub/sub'), t('Chat edges ↔ rooms'), t('Async, **at-most-once**, ephemeral', 'Async، **at-most-once**، مؤقت'), t('Messaging')],
            [t('Durable event bus'), t('Services → data & payouts'), t('Async, **at-least-once**, replayable', 'Async، **at-least-once**، يتعاد تشغيله'), t('Messaging')],
          ],
        },
        {
          kind: 'callout',
          tone: 'insight',
          title: t('Same style name, opposite pipe', 'نفس اسم الـ style، والـ pipe عكسه'),
          body: t(
            'Streamify’s ingestion pipes are **durable queues** so a crashed filter resumes from its input. In a live pipeline a queue that is 30 s behind is already a failure (QA1), so pipes stream in memory and recovery comes from **redundancy** — a second pipeline running in parallel.',
            'الـ pipes بتوع الـ ingestion في Streamify **queues durable** عشان الـ filter اللي يقع يكمّل من الـ input بتاعه. في pipeline لايف، queue متأخرة 30 ثانية تعتبر فشل أصلًا (QA1)، فالـ pipes بتعمل stream في الميموري والتعافي بييجي من **الـ redundancy** — pipeline تاني شغال بالتوازي.',
          ),
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 3 · Elements',
      title: 'Data stores: one store per kind of data',
      task: t(
        'Choose a **store type** for: live parts, replays, channel metadata, accounts and payments, chat history, analytics events, stream keys. Justify each from the data’s characteristics.',
        'اختار **نوع store** لـ: الـ parts اللايف، والإعادات، وبيانات القنوات، والحسابات والمدفوعات، وتاريخ الشات، والـ events بتاعة التحليلات، والـ stream keys. وبرّر كل واحد من خصايص الداتا.',
      ),
      hints: [t('How long does a live part need to live? Seconds, days or years?', 'الـ part اللايف محتاج يعيش قد إيه؟ ثواني ولا أيام ولا سنين؟')],
      answer: [
        {
          kind: 'table',
          headers: ['Data', 'Characteristics', 'Store', 'Rationale'],
          rows: [
            [t('Live parts'), t('Tiny, written once, needed for ~30 s', 'صغيرة جدًا، بتتكتب مرة، ومحتاجينها ~30 ثانية'), t('In-memory / SSD cache at origin, short TTL'), t('Speed; nothing to keep', 'السرعة؛ مفيش حاجة تتحفظ')],
            [t('Replays (VOD)'), t('~15 PB, immutable, read-mostly', '~15 PB، مبتتغيرش، أغلبها قراية'), t('Object storage, hot → cold tiers'), t('Cheap, durable, CDN-friendly', 'رخيص، durable، ومناسب للـ CDN')],
            [t('Channel metadata'), t('Read-heavy, changes when a stream starts', 'قراية كتير، وبتتغير لما بثّ يبدأ'), t('Replicated NoSQL + cache'), t('High read throughput, kickoff spike', 'throughput قراية عالي، وذروة بداية الماتش')],
            [t('Accounts & payments'), t('Money, must be exact', 'فلوس، ولازم تبقى مظبوطة'), t('Relational DB'), t('Transactions', 'Transactions')],
            [t('Chat history'), t('Huge, mostly never read again', 'ضخم، وأغلبه عمره ما بيتقري تاني'), t('Append-only log, 30-day retention'), t('Moderation audits only (C5)', 'للمراجعة بتاعة الإشراف بس (C5)')],
            [t('Analytics & revenue events'), t('Append-only, high volume', 'Append-only، وحجم عالي'), t('Distributed log + columnar warehouse'), t('Replay and batch payouts', 'إعادة تشغيل وحساب مدفوعات batch')],
            [t('Stream keys'), t('Secrets', 'أسرار'), t('Secrets vault'), t('Rotation, access control', 'تغيير دوري، وتحكم في الوصول')],
          ],
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 3 · Elements',
      title: 'Key interaction: a goal travels from the stadium to 8 M screens',
      task: t(
        'Trace one frame from the camera to the viewer’s screen. Give each step a **latency budget** so the total stays within QA1 (≤ 5 s), and mark which steps are synchronous and which are asynchronous. Then write 3–4 **derived constraints** that Stage 4 must respect.',
        'امشي ورا فريم واحد من الكاميرا لحد شاشة المشاهد. ادّي كل خطوة **ميزانية latency** عشان الإجمالي يفضل جوّه QA1 (≤ 5 ثواني)، وعلّم أنهي خطوات متزامنة وأنهي غير متزامنة. وبعدين اكتب 3–4 **derived constraints** المرحلة 4 لازم تحترمهم.',
      ),
      hints: [
        t('The biggest single item in the budget is usually the player’s buffer.', 'أكبر بند لوحده في الميزانية عادةً هو الـ buffer بتاع الـ player.'),
        t('Where is the geo check done, so that it is not repeated for every part?', 'الفحص الجغرافي بيحصل فين، عشان ميتكررش مع كل part؟'),
      ],
      answer: [
        {
          kind: 'flow',
          title: t('Glass-to-glass budget (normal mode)', 'ميزانية glass-to-glass (الوضع العادي)'),
          caption: t('Total ≈ 4.5 s, within the 5 s budget. The token was fetched once, synchronously, when the viewer joined; the media path itself never waits on a control service.', 'الإجمالي ≈ 4.5 ثانية، جوّه ميزانية الـ 5 ثواني. والـ token اتجاب مرة واحدة بشكل متزامن لما المشاهد دخل؛ ومسار الميديا نفسه عمره ما بيستنى service تحكم.'),
          steps: [
            { icon: 'cpu', label: 'Capture + encode at the streamer', detail: t('0.5 s', '0.5 ثانية'), tone: 'blue' },
            { icon: 'up', label: 'Upload to ingest edge (SRT)', detail: t('0.3 s', '0.3 ثانية'), tone: 'teal' },
            { icon: 'workflow', label: 'Transcode the ladder', detail: t('0.5 s', '0.5 ثانية'), tone: 'violet' },
            { icon: 'package', label: 'Package a 0.5 s part', detail: t('0.5 s', '0.5 ثانية'), tone: 'violet' },
            { icon: 'network', label: 'Origin → shield → CDN edge', detail: t('0.2 s', '0.2 ثانية'), tone: 'amber' },
            { icon: 'timer', label: 'Player buffer, then display', detail: t('2.5 s (the biggest item)', '2.5 ثانية (أكبر بند)'), tone: 'rose' },
          ],
        },
        {
          kind: 'table',
          caption: t('Derived constraints', 'الـ Derived constraints'),
          headers: ['#', 'Derived constraint', 'Protects'],
          rows: [
            [t('1'), t('The media path never makes a synchronous call to a control service; authorisation is a signed token checked at the edge.', 'مسار الميديا عمره ما يعمل نداء متزامن لـ service تحكم؛ والتصريح token موقّع بيتفحص على الطرف.'), t('QA1, QA2, C1')],
            [t('2'), t('Every viewer of a channel requests the **same** part URLs — nothing per-user inside the media bytes — so the CDN can cache and collapse requests.', 'كل مشاهدين القناة بيطلبوا **نفس** URLs الـ parts — مفيش حاجة خاصة بكل يوزر جوّه بايتات الميديا — عشان الـ CDN يعمل cache ويدمج الطلبات.'), t('QA2, QA8')],
            [t('3'), t('Chat is fully decoupled from video: a chat outage must not stop playback.', 'الشات منفصل تمامًا عن الفيديو: وقوع الشات ميوقفش التشغيل.'), t('QA1, QA4')],
            [t('4'), t('Revenue-relevant events (subscriptions, ad impressions, paid messages) go through a durable channel.', 'الـ events اللي ليها علاقة بالفلوس (اشتراكات، ظهور إعلانات، رسايل مدفوعة) بتعدّي على قناة durable.'), t('QA5')],
          ],
        },
      ],
    },

    part(t('Stage 4 · Styles', 'المرحلة 4 · الـ Styles')),
    {
      kind: 'practice',
      stage: 'Stage 4 · Style selection',
      title: 'Style fit matrix',
      task: t(
        'For each subsystem group, score Client-Server, Layered, P2P, Pipe-and-Filter and Messaging (●●● strong · ●● good · ● possible · ○ supporting · ✕ poor) and name the chosen style.',
        'لكل مجموعة subsystems، قيّم Client-Server وLayered وP2P وPipe-and-Filter وMessaging (●●● قوي · ●● كويس · ● ممكن · ○ مساعد · ✕ ضعيف) وسمّي الـ style المختار.',
      ),
      answer: [
        {
          kind: 'table',
          caption: t('●●● strong · ●● good · ● possible · ○ supporting · ✕ poor', '●●● قوي · ●● كويس · ● ممكن · ○ مساعد · ✕ ضعيف'),
          headers: ['Subsystem', 'Dominant QAs', 'C-S', 'Layered', 'P2P', 'P&F', 'Msg', 'Chosen'],
          rows: [
            [t('L1 Player (internal)'), t('Portability, modifiability'), t('–'), t('●●●'), t('–'), t('○'), t('○'), t('Layered')],
            [t('L2 Ingest'), t('Availability'), t('●●●'), t('●●'), t('✕'), t('○'), t('–'), t('Client-Server')],
            [t('L3 Live pipeline'), t('Real-time throughput'), t('–'), t('–'), t('–'), t('●●●'), t('○'), t('Pipe-and-Filter (real time)')],
            [t('L4 Delivery'), t('Scalability, cost, latency'), t('●●● (CDN)'), t('–'), t('●'), t('–'), t('–'), t('Client-Server via CDN')],
            [t('L5–L7, L10 APIs'), t('Consistency, security'), t('●●●'), t('●●'), t('✕'), t('✕'), t('○'), t('Client-Server + Layered inside')],
            [t('L8–L9 Chat'), t('Fan-out, decoupling'), t('●●'), t('–'), t('✕'), t('○'), t('●●●'), t('Messaging (pub/sub)')],
            [t('L11 VOD & clips'), t('Throughput, cost'), t('–'), t('–'), t('–'), t('●●●'), t('●●'), t('Pipe-and-Filter (batch)')],
            [t('L12 Data & payouts'), t('Reliability, correctness'), t('–'), t('–'), t('–'), t('●●'), t('●●●'), t('Messaging in, P&F batch out')],
          ],
        },
        {
          kind: 'cards',
          columns: 2,
          items: [
            {
              icon: 'workflow',
              title: 'Pipe-and-Filter (real time)',
              tone: 'violet',
              body: t(
                '**Serves** QA1, QA3, QA7: stateless filters scale with GPUs, a new codec is a new filter. **Trade-off:** latency adds up across filters — so keep the chain short. **Rejected:** one monolithic encoder per channel (a codec change redeploys everything).',
                '**بيخدم** QA1 وQA3 وQA7: filters من غير state بتكبر بالـ GPUs، والـ codec الجديد filter جديد. **الـ Trade-off:** الـ latency بتتجمع على الـ filters — فخلّي السلسلة قصيرة. **المرفوض:** encoder واحد ضخم لكل قناة (تغيير codec بيعيد نشر كل حاجة).',
              ),
            },
            {
              icon: 'server',
              title: 'Client-Server via CDN',
              tone: 'amber',
              body: t(
                '**Serves** QA2, QA8, C1: identical cacheable parts, tokens checked at the edge. **Trade-off:** dependence on CDN providers and their capacity on the night. **Rejected:** serving from own origins only (32 Tbps from a few sites).',
                '**بيخدم** QA2 وQA8 وC1: parts متطابقة تتعمل cache، وtokens بتتفحص على الطرف. **الـ Trade-off:** اعتماد على شركات الـ CDN والـ capacity بتاعتهم ليلتها. **المرفوض:** التوصيل من الـ origins بتاعتنا بس (32 Tbps من كام موقع).',
              ),
            },
            {
              icon: 'megaphone',
              title: 'Messaging (pub/sub)',
              tone: 'rose',
              body: t(
                '**Serves** QA4, QA5 and derived constraint 3: producers never wait, rooms shard, the bus absorbs bursts. **Trade-off:** eventual consistency and harder tracing. **Rejected:** REST polling for chat.',
                '**بيخدم** QA4 وQA5 والـ derived constraint رقم 3: الـ producers عمرهم ما بيستنوا، والأوض بتتقسم، والـ bus بيمتص الذروات. **الـ Trade-off:** eventual consistency وتتبّع أصعب. **المرفوض:** REST polling للشات.',
              ),
            },
            {
              icon: 'layers',
              title: 'Layered',
              tone: 'blue',
              body: t(
                '**Serves** C3 and QA7: one player core for phones, TVs and consoles; only UI and platform layers change. **Trade-off:** layers add overhead on the video path — so relax layering there (decoder writes straight to the platform). **Rejected:** a separate player per device.',
                '**بيخدم** C3 وQA7: core واحد للـ player للموبايلات والـ TVs والـ consoles؛ وبس طبقات الـ UI والمنصة هي اللي بتتغير. **الـ Trade-off:** الطبقات بتزوّد overhead على مسار الفيديو — فخفّف الـ layering هناك (الـ decoder بيكتب على المنصة على طول). **المرفوض:** player منفصل لكل جهاز.',
              ),
            },
          ],
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 4 · Style selection',
      title: 'Write the ADRs',
      task: t(
        'Write three short **ADRs** (Status, Context, Decision, Rejected alternatives, Consequences): (1) how live video is delivered, (2) how chat is delivered, (3) whether to use P2P-assisted delivery for the final.',
        'اكتب تلات **ADRs** قصيرين (Status وContext وDecision وRejected alternatives وConsequences): (1) الفيديو اللايف بيتوصّل إزاي، (2) الشات بيتوصّل إزاي، (3) نستخدم توصيل بمساعدة P2P للنهائي ولا لأ.',
      ),
      hints: [
        t('For ADR 3, look at the brief again: what share of the audience is on phones, and how much time does a 5 s budget leave for finding peers?', 'في ADR 3، بص على المعطيات تاني: نسبة الجمهور اللي على موبايلات قد إيه، وميزانية 5 ثواني بتسيب وقت قد إيه للدوّران على peers؟'),
        t('A rejected ADR is still worth recording — with the conditions under which you would revisit it.', 'الـ ADR المرفوض برضه يستاهل يتسجّل — ومعاه الظروف اللي هترجع تفكر فيه فيها.'),
      ],
      answer: [
        {
          kind: 'code',
          language: 'text',
          title: 'ADR-L1 · Low-latency HLS over multi-CDN',
          code: `Status:   Accepted
Context:  QA1 (<= 5 s), QA2 (8 M viewers at kickoff), C3 (standard players),
          ~32 Tbps peak egress
Decision: Package CMAF/LL-HLS with 0.5 s parts; deliver through two CDNs
          with an origin shield. WebRTC only for FR10 (small interactive
          streams, <= 10 K viewers).
Rejected: x WebRTC for everyone (stateful media servers per viewer,
            no HTTP caching, cost at 8 M)
          x classic HLS with 6 s segments (20-30 s delay, fails QA1)
          x own origins only (cannot serve 32 Tbps)
Consequences:
  + cacheable, works on every device, predictable
  - 3-5 s delay, not sub-second; dependence on CDN capacity`,
        },
        {
          kind: 'code',
          language: 'text',
          title: 'ADR-L2 · Chat as sharded pub/sub with edge fan-out',
          code: `Status:   Accepted
Context:  QA4 (<= 1 s), 16.7 K msg/s in, 2 M readers in one room,
          derived constraint 3 (chat must not affect video)
Decision: WebSocket edges publish to sharded room topics; edges subscribe
          and push batches every 250 ms, sampled to ~50 msg/s per viewer.
          Normal chat is at-most-once; moderation actions and paid
          messages also go to the durable event bus (at-least-once).
Rejected: x REST polling GET /messages (millions of requests/s, mostly empty)
          x one chat server per room (cannot hold 2 M connections, SPOF)
          x write every message to a database before showing it
Consequences:
  + scales with edges, video unaffected by chat outages
  - a viewer may miss a message; ordering only per shard`,
        },
        {
          kind: 'code',
          language: 'text',
          title: 'ADR-L3 · P2P-assisted delivery for the final',
          code: `Status:   Rejected (revisit yearly)
Context:  32 Tbps is the largest cost (QA8); but most viewers are on
          phones, the 5 s budget leaves no time for peer discovery and
          retries (QA1), and rights holders require controlled delivery (C1)
Decision: No peer delivery. Pre-provision multi-CDN capacity for the final.
Rejected: x WebRTC peer-assist with CDN fallback (saves egress, but adds
            delay, battery and data use, NAT problems, and blurs C1)
Revisit if: desktop/smart-TV share rises in a market with expensive
          bandwidth AND a mode with >= 10 s delay is acceptable
Consequences:
  + simpler clients, predictable latency
  - full egress cost paid to CDNs`,
        },
        {
          kind: 'callout',
          tone: 'insight',
          title: t('Same question as Streamify, different answer', 'نفس سؤال Streamify، وإجابة مختلفة'),
          body: t(
            'Streamify used P2P in 2008 because audio is immutable and can be fetched seconds ahead from peers, and its users were on desktops. LiveCast’s parts exist only seconds before they are watched, so there is almost no time to find and fetch from peers — the context, not fashion, decides.',
            'Streamify استخدمت P2P سنة 2008 لأن الصوت مبيتغيرش وممكن يتجاب قبلها بثواني من الـ peers، والمستخدمين كانوا على desktops. أما الـ parts بتاعة LiveCast فبتتولد قبل ما تتشاف بثواني بس، فمفيش تقريبًا وقت تلاقي peers وتجيب منهم — السياق هو اللي بيقرر، مش الموضة.',
          ),
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 4 · Evaluation',
      title: 'ATAM-lite: sensitivity points, trade-offs, risks',
      task: t(
        'Name two **sensitivity points**, two **trade-off points**, three **risks** with mitigations, and one **non-risk** for the LiveCast architecture.',
        'سمّي اتنين **sensitivity points**، واتنين **trade-off points**، وتلات **مخاطر** ومعاها طرق تقليلها، و**non-risk** واحد للـ architecture بتاعة LiveCast.',
      ),
      hints: [t('Look for one number in the design that moves latency, rebuffering and request rate all at once.', 'دوّر على رقم واحد في التصميم بيحرّك الـ latency والتقطيع ومعدل الطلبات كلهم مرة واحدة.')],
      answer: [
        {
          kind: 'cards',
          columns: 2,
          items: [
            {
              icon: 'crosshair',
              title: 'Sensitivity: part duration',
              tone: 'blue',
              tag: 'SENSITIVITY',
              body: t('Shorter parts lower latency (QA1) but raise edge requests per second (QA2, QA8) and rebuffering on weak networks.', 'الـ parts الأقصر بتقلّل الـ latency (QA1) بس بتزوّد الطلبات في الثانية على الأطراف (QA2 وQA8) والتقطيع على الشبكات الضعيفة.'),
            },
            {
              icon: 'crosshair',
              title: 'Sensitivity: chat batch interval',
              tone: 'blue',
              tag: 'SENSITIVITY',
              body: t('250 ms gives 8 M pushes/s; 100 ms would give 20 M. One number sets chat latency and fan-out cost.', '250 ms بتدّي 8 M push/ثانية؛ و100 ms هتدّي 20 M. رقم واحد بيحدد latency الشات وتكلفة الـ fan-out.'),
            },
            {
              icon: 'scale',
              title: 'Trade-off: low-latency mode',
              tone: 'violet',
              tag: 'TRADE-OFF',
              body: t('Improves QA1; degrades smoothness and cost. Mitigation: viewers on weak networks fall back to a larger buffer.', 'بيحسّن QA1؛ وبيبوّظ السلاسة والتكلفة. والحل: المشاهدين على شبكات ضعيفة يرجعوا لـ buffer أكبر.'),
            },
            {
              icon: 'scale',
              title: 'Trade-off: at-most-once chat',
              tone: 'violet',
              tag: 'TRADE-OFF',
              body: t('Improves throughput and simplicity (QA4); a few messages may be lost — acceptable for chat, not for money.', 'بيحسّن الـ throughput والبساطة (QA4)؛ وشوية رسايل ممكن تضيع — مقبول للشات، مش للفلوس.'),
            },
          ],
        },
        {
          kind: 'table',
          headers: ['Finding', 'What is at stake', 'Mitigation'],
          rows: [
            [t('Risk: CDN capacity runs out at kickoff'), t('QA2, QA1', 'QA2 وQA1'), t('Reserved capacity on two CDNs, origin shield, load test at 1.5 × the forecast', 'Capacity محجوزة على اتنين CDN، وorigin shield، واختبار حمل بـ 1.5 مرة من التوقع')],
            [t('Risk: thundering herd on playback auth at kickoff'), t('QA2', 'QA2'), t('Pre-issue tokens to viewers already on the page, rate limiting with a short wait screen', 'إصدار tokens مسبقًا للمشاهدين اللي فاتحين الصفحة، وrate limiting مع شاشة انتظار قصيرة')],
            [t('Risk: a transcoder fails during the final'), t('QA3 — live cannot be replayed', 'QA3 — اللايف مينفعش يتعاد'), t('1 + 1 redundancy: two pipelines from two ingest edges; the packager switches in ≤ 4 s', 'Redundancy من نوع 1 + 1: اتنين pipelines من اتنين ingest edges؛ والـ packager بيبدّل في ≤ 4 ثواني')],
            [t('Risk: a spam storm in chat'), t('QA4, C5', 'QA4 وC5'), t('Per-user rate limits, slow mode, AutoMod rules', 'Rate limits لكل يوزر، وslow mode، وقواعد AutoMod')],
            [t('Non-risk: replay processing takes hours'), t('None — no live QA depends on it', 'ولا حاجة — مفيش QA لايف معتمد عليه'), t('Not needed', 'مش محتاج')],
          ],
        },
      ],
    },

    part(t('Check yourself', 'راجع نفسك')),
    {
      kind: 'myths',
      title: t('Traps in this case', 'الفخاخ في الحالة دي'),
      items: [
        {
          myth: t('“It is Streamify with video, so copy its architecture.”', '“ده Streamify بس فيديو، فانسخ الـ architecture بتاعته.”'),
          fact: t('Live content does not exist in advance: no pre-caching, a real-time pipeline, recovery by redundancy. Same styles, different reasons and different pipes.', 'المحتوى اللايف مش موجود مسبقًا: مفيش pre-caching، وpipeline في الـ real time، والتعافي بالـ redundancy. نفس الـ styles، بس أسباب مختلفة وpipes مختلفة.'),
        },
        {
          myth: t('“Lower latency is always better — use WebRTC for everyone.”', '“الـ latency الأقل دايمًا أحسن — استخدم WebRTC للكل.”'),
          fact: t('Sub-second delivery loses HTTP caching and costs far more at 8 M viewers. Choose latency per use case (FR10 vs the final).', 'التوصيل في أقل من ثانية بيخسّرك الـ HTTP caching وبيكلّف أكتر بكتير مع 8 M مشاهد. اختار الـ latency حسب الاستخدام (FR10 مقابل النهائي).'),
        },
        {
          myth: t('“Every message must be durable, like royalty events.”', '“كل رسالة لازم تبقى durable، زي events الـ royalty.”'),
          fact: t('Pick the delivery guarantee per message type: chat at-most-once, money at-least-once with dedupe.', 'اختار ضمان التوصيل حسب نوع الرسالة: الشات at-most-once، والفلوس at-least-once مع dedupe.'),
        },
        {
          myth: t('“More servers will handle the final.”', '“سيرفرات أكتر هتشيل النهائي.”'),
          fact: t('32 Tbps is a bandwidth problem and kickoff is a thundering-herd problem; compute is not the bottleneck there.', 'الـ 32 Tbps مشكلة bandwidth وبداية الماتش مشكلة thundering herd؛ الـ compute مش هو عنق الزجاجة هناك.'),
        },
      ],
    },
    {
      kind: 'versus',
      title: t('What is different from Streamify, and why', 'إيه المختلف عن Streamify، وليه'),
      left: { title: 'Streamify (on demand)', icon: 'database', tone: 'blue' },
      right: { title: 'LiveCast (live)', icon: 'zap', tone: 'rose' },
      rows: [
        { aspect: 'Content', left: t('Immutable audio, exists in advance.', 'صوت مبيتغيرش، موجود مسبقًا.'), right: t('Created seconds before it is watched.', 'بيتولد قبل ما يتشاف بثواني.')},
        { aspect: 'Caching', left: t('Cache anywhere, prefetch the next track.', 'Cache في أي حتة، وprefetch للتراك اللي بعده.'), right: t('Cache for seconds only; everyone wants the same newest part.', 'Cache لثواني بس؛ والكل عايز نفس آخر part.')},
        { aspect: 'Pipes', left: t('Durable queues; a crashed filter resumes.', 'Queues durable؛ والـ filter اللي يقع بيكمّل.'), right: t('In-memory streams; recovery by a parallel pipeline.', 'Streams في الميموري؛ والتعافي بـ pipeline موازي.')},
        { aspect: 'P2P', left: t('Fitted in 2008 (desktops, costly bandwidth).', 'كان مناسب سنة 2008 (desktops، وbandwidth غالية).'), right: t('Rejected: no time to find peers, mostly phones.', 'مرفوض: مفيش وقت تلاقي peers، وأغلبهم موبايلات.')},
        { aspect: 'Hardest number', left: t('2.4 Tbps spread over many tracks.', '2.4 Tbps متوزعين على تراكات كتير.'), right: t('32 Tbps on one channel, arriving in 15 minutes.', '32 Tbps على قناة واحدة، جايين في 15 دقيقة.')},
      ],
      verdict: t(
        'The method is the same; the requirements are not — so the decisions are not either.',
        'الطريقة هي هي؛ بس المتطلبات مختلفة — فالقرارات كمان مختلفة.',
      ),
    },
  ],
  keyTerms: [
    { term: 'Glass-to-glass latency', definition: t('Delay from the camera lens to the viewer’s screen.', 'التأخير من عدسة الكاميرا لحد شاشة المشاهد.') },
    { term: 'Transcoding ladder', definition: t('The set of renditions (resolutions and bitrates) produced from one source so players can adapt.', 'مجموعة الـ renditions (درجات وضوح وbitrates) اللي بتطلع من source واحد عشان الـ players تتأقلم.') },
    { term: 'Low-latency HLS (parts)', definition: t('HLS with segments split into short parts the player can fetch before the segment is finished.', 'HLS بـ segments متقسمة لـ parts قصيرة الـ player يقدر يجيبها قبل ما الـ segment يخلص.') },
    { term: 'Origin shield', definition: t('A cache layer between CDN edges and the origin that collapses identical requests.', 'طبقة cache بين أطراف الـ CDN والـ origin بتدمج الطلبات المتطابقة.') },
    { term: 'Edge fan-out', definition: t('Edge servers that hold viewer connections and copy each message batch to many viewers.', 'سيرفرات على الأطراف شايلة اتصالات المشاهدين وبتنسخ كل batch رسايل لمشاهدين كتير.') },
    { term: 'At-most-once delivery', definition: t('A message is delivered once or not at all — acceptable when losing one is harmless, like chat.', 'الرسالة بتتوصل مرة أو مبتتوصلش خالص — مقبول لما ضياع واحدة ميضرّش، زي الشات.') },
    { term: '1 + 1 redundancy', definition: t('Two identical pipelines run in parallel so one can take over instantly when the other fails.', 'اتنين pipelines متطابقين شغالين بالتوازي عشان واحد يستلم فورًا لما التاني يقع.') },
  ],
  recap: [
    t('Live content exists only seconds before it is watched — this one fact separates LiveCast from Streamify.', 'المحتوى اللايف بيتولد قبل ما يتشاف بثواني بس — الحقيقة دي لوحدها بتفرق LiveCast عن Streamify.'),
    t('Numbers: 32 Tbps (bandwidth), 100 K renditions (real-time compute), 16 M req/s (request rate), 33 B naive chat deliveries/s (fan-out), 15 PB (storage).', 'الأرقام: 32 Tbps (bandwidth)، و100 K rendition (compute في الـ real time)، و16 M طلب/ثانية (معدل طلبات)، و33 مليار توصيلة شات/ثانية بالطريقة الساذجة (fan-out)، و15 PB (تخزين).'),
    t('Styles: real-time Pipe-and-Filter for the media pipeline, Client-Server via CDN for delivery, pub/sub Messaging for chat and events, Layered inside players and services.', 'الـ Styles: Pipe-and-Filter في الـ real time للـ media pipeline، وClient-Server عن طريق CDN للتوصيل، وMessaging بـ pub/sub للشات والـ events، وLayered جوّه الـ players والـ services.'),
    t('Pipes in a live pipeline are not durable queues: late data is worthless, so recovery comes from redundancy.', 'الـ pipes في pipeline لايف مش queues durable: الداتا المتأخرة ملهاش قيمة، فالتعافي بييجي من الـ redundancy.'),
    t('Choose delivery guarantees per message type, and record rejected options (P2P) with the conditions to revisit them.', 'اختار ضمانات التوصيل حسب نوع الرسالة، وسجّل الاختيارات المرفوضة (الـ P2P) ومعاها الظروف اللي ترجع تفكر فيها.'),
  ],
}
