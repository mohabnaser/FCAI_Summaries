import type { Lesson } from '../../types'
import { part, t } from '../helpers'

/** Training case 3 — take-home option (c): video conferencing, with P2P vs SFU trade-offs. */
export const video: Lesson = {
  id: 'w6-case-video',
  weekId: 'week-6',
  order: 12,
  title: 'Video Conferencing: Peer-to-Peer or a Server in the Middle?',
  shortTitle: 'Case: Video calls',
  slides: [],
  minutes: 30,
  track: 'training',
  tldr: t(
    '**MeetLoop**, a Zoom-style meeting platform, worked through the four stages. The central decision is the media topology: **P2P for 1:1 calls, an SFU (Client-Server) for groups**, because in a mesh every participant uploads **N − 1** streams. Around it: Client-Server signalling, a **Layered** client, **Pipe-and-Filter** for recording and transcription, and **Messaging** for chat and events.',
    '**MeetLoop**، منصة اجتماعات شبه Zoom، ماشيين بيها في الأربع مراحل. القرار الأساسي هو شكل توصيل الميديا: **P2P لمكالمات 1:1، وSFU (Client-Server) للمجموعات**، لأن في الـ mesh كل مشارك بيرفع **N − 1** stream. وحواليه: signalling بـ Client-Server، وclient **Layered**، و**Pipe-and-Filter** للتسجيل والتفريغ النصي، و**Messaging** للشات والـ events.',
  ),
  blocks: [
    {
      kind: 'lead',
      text: t(
        'This is take-home option **(c)** worked as a full model answer: a video-conferencing platform we will call **MeetLoop**. Try the assignment on your own first — then use this page stage by stage to check your reasoning, not to copy it.',
        'ده الاختيار **(c)** من الـ take-home assignment متحلول كإجابة نموذجية كاملة: منصة video conferencing هنسميها **MeetLoop**. جرّب الـ assignment لوحدك الأول — وبعدين استخدم الصفحة دي مرحلة مرحلة عشان تراجع تفكيرك، مش عشان تنقل.',
      ),
    },
    {
      kind: 'callout',
      tone: 'note',
      title: t('How to use this case', 'تستخدم الـ case دي إزاي'),
      body: t(
        'Every stage is a **task**. Write your answer on paper, open a **hint** only if you are stuck, then **reveal the model answer** and compare. A different answer is fine if you can trace it to a requirement — that is what the grader looks for.',
        'كل مرحلة عبارة عن **task**. اكتب إجابتك على ورقة، وافتح **hint** بس لو وقفت، وبعدين **اكشف الإجابة النموذجية** وقارن. لو إجابتك مختلفة مفيش مشكلة طالما تقدر تربطها بمتطلب — وده اللي المصحح بيدوّر عليه.',
      ),
    },

    part(t('The brief', 'المعطيات')),
    {
      kind: 'cards',
      title: t('What you are given', 'المعطى ليك'),
      columns: 3,
      items: [
        { icon: 'users', title: '50 M daily participants', tone: 'blue', body: t('Peak **10 M concurrent** participants, mostly at the top of the hour. Average meeting: **4 people, 1 hour**.', 'في الذروة **10 M مشارك في نفس الوقت**، أغلبهم أول الساعة. متوسط الاجتماع: **4 أشخاص، ساعة**.') },
        { icon: 'split', title: '25 % are 1:1', tone: 'teal', body: t('A quarter of concurrent participants are in **two-person** calls. Direct P2P works for about **85 %** of them; the rest sit behind strict NATs or firewalls.', 'ربع المشاركين في نفس الوقت في مكالمات **شخصين**. الـ P2P المباشر بينجح مع حوالي **85 %** منهم؛ والباقي ورا NAT أو firewall صارم.') },
        { icon: 'activity', title: 'Bitrates', tone: 'violet', body: t('720p video ≈ **1.5 Mbps** per stream; audio ≈ 50 kbps. A typical home **upload** link is 5–10 Mbps, mobile less.', 'فيديو 720p ≈ **1.5 Mbps** لكل stream؛ والصوت ≈ 50 kbps. والـ **upload** في البيت عادةً 5–10 Mbps، والموبايل أقل.') },
        { icon: 'timer', title: 'Conversation feels live', tone: 'amber', body: t('Above about **150 ms** one-way mouth-to-ear delay, people start talking over each other.', 'لو التأخير في اتجاه واحد عدّى حوالي **150 ms** من البق للودن، الناس بتبدأ تتكلم فوق بعض.') },
        { icon: 'notebook', title: 'Recording & chat', tone: 'lime', body: t('**10 %** of meeting-hours are recorded (≈ 1 Mbps composite). Each participant generates ~**40 events/day** (chat, reactions, join/leave, raised hands).', '**10 %** من ساعات الاجتماعات بتتسجّل (≈ 1 Mbps للتسجيل المجمّع). وكل مشارك بيولّد حوالي **40 event في اليوم** (شات، reactions، دخول وخروج، رفع إيد).') },
        { icon: 'lock', title: 'Enterprise customers', tone: 'rose', body: t('Some (health, legal) demand **end-to-end encryption**; others demand cloud **recording and live captions**. Browsers only speak **WebRTC**.', 'فيه عملاء (صحة، قانون) بيطلبوا **end-to-end encryption**؛ وغيرهم بيطلبوا **تسجيل على السحابة وcaptions مباشرة**. والـ browsers مبتتكلمش غير **WebRTC**.') },
      ],
    },

    part(t('Stage 1 · Requirements', 'المرحلة 1 · المتطلبات')),
    {
      kind: 'practice',
      stage: 'Stage 1 · Requirements',
      title: 'Business drivers and stakeholders',
      task: t(
        'Write four or five **business drivers** for MeetLoop, then list the **stakeholders** with their main concern. Name at least **two concerns that conflict**.',
        'اكتب أربع أو خمس **business drivers** لـ MeetLoop، وبعدين اكتب الـ **stakeholders** وأهم حاجة تهم كل واحد. وسمّي على الأقل **اهتمامين متعارضين**.',
      ),
      hints: [
        t('Think about why people pick one meeting app over another: how it *feels*, how fast you get in, and whether IT allows it.', 'فكّر الناس بتختار تطبيق اجتماعات عن التاني ليه: *إحساسه* عامل إزاي، بتدخل بسرعة قد إيه، والـ IT بيسمح بيه ولا لأ.'),
        t('Who wants the server to see the media, and who does not want that at all?', 'مين عايز السيرفر يشوف الميديا، ومين مش عايز ده خالص؟'),
      ],
      answer: [
        {
          kind: 'table',
          caption: t('Business drivers', 'الـ Business drivers'),
          headers: ['ID', 'Driver', 'Why it matters'],
          rows: [
            [t('BD1'), t('“Feels like the same room”'), t('Low delay and no frozen audio is the product. Lose it and users switch apps.', 'التأخير القليل والصوت اللي مبيقطعش هو المنتج نفسه. لو راح، المستخدمين بيغيّروا التطبيق.')],
            [t('BD2'), t('One-click join'), t('Join from a link in a browser, no install, in seconds.', 'تدخل من لينك في الـ browser، من غير تسطيب، في ثواني.')],
            [t('BD3'), t('Survive surges'), t('Usage can triple in weeks (as in 2020) and peaks every hour on the hour.', 'الاستخدام ممكن يتضاعف تلات مرات في أسابيع (زي 2020) وبيعمل ذروة كل ساعة على رأس الساعة.')],
            [t('BD4'), t('Enterprise trust'), t('Security, privacy and compliance win the big contracts.', 'الأمان والخصوصية والـ compliance هما اللي بيكسّبوا العقود الكبيرة.')],
            [t('BD5'), t('Freemium cost control'), t('Free meetings must be cheap to serve; bandwidth is the main cost.', 'الاجتماعات المجانية لازم تبقى رخيصة؛ والـ bandwidth هو أكبر تكلفة.')],
          ],
        },
        {
          kind: 'table',
          caption: t('Stakeholders and concerns', 'الـ Stakeholders واهتماماتهم'),
          headers: ['Stakeholder', 'Primary concerns'],
          rows: [
            [t('Participants'), t('Clear audio, low delay, fast join, works on weak networks.', 'صوت واضح، تأخير قليل، دخول سريع، يشتغل على شبكات ضعيفة.')],
            [t('Hosts'), t('Control (mute, waiting room), recording, captions.', 'تحكّم (mute، waiting room)، تسجيل، captions.')],
            [t('Enterprise IT / security'), t('SSO, E2EE option, works through corporate firewalls, audit.', 'SSO، اختيار E2EE، يعدّي من firewalls الشركات، audit.')],
            [t('Mobile users'), t('Battery and data usage.', 'البطارية واستهلاك الداتا.')],
            [t('Operations / SRE'), t('Availability, egress cost per participant-hour, observability.', 'الـ availability، وتكلفة الـ egress لكل ساعة مشارك، والـ observability.')],
            [t('Legal'), t('Data residency of recordings, consent to record.', 'مكان تخزين التسجيلات (data residency)، والموافقة على التسجيل.')],
            [t('Developers'), t('Ship captions or new features without touching the media servers.', 'ينزّلوا captions أو features جديدة من غير ما يلمسوا سيرفرات الميديا.')],
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: t('The conflicts the architecture must balance', 'التعارضات اللي الـ architecture لازم توازنها'),
          body: t(
            '**E2EE vs recording/captions**: if only the clients hold the keys, the server cannot record or transcribe. **P2P cost saving vs predictability**: direct paths are cheap but harder to monitor and fail behind firewalls. **Low delay vs smoothness**: a bigger jitter buffer hides network hiccups but adds delay.',
            '**E2EE ضد التسجيل/الـ captions**: لو المفاتيح مع الـ clients بس، السيرفر مش هيقدر يسجّل أو يفرّغ الكلام. **توفير الـ P2P ضد إمكانية التوقّع**: المسارات المباشرة رخيصة بس أصعب في المراقبة وبتفشل ورا الـ firewalls. **التأخير القليل ضد السلاسة**: jitter buffer أكبر بيداري مشاكل الشبكة بس بيزوّد التأخير.',
          ),
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 1 · Requirements',
      title: 'Functional requirements, MoSCoW',
      task: t(
        'Write about ten **functional requirements** in “The system shall …” form and tag each with **Must / Should / Could / Won’t**. Then circle the ones you expect to drive a *different* architectural style.',
        'اكتب حوالي عشر **functional requirements** بصيغة “The system shall …” وحط على كل واحد **Must / Should / Could / Won’t**. وبعدين علّم على اللي متوقع إنهم هيجيبوا style *مختلف*.',
      ),
      hints: [t('Separate what happens *live* during a call from what happens *after* it.', 'افصل اللي بيحصل *لايف* أثناء المكالمة عن اللي بيحصل *بعدها*.')],
      answer: [
        {
          kind: 'table',
          headers: ['ID', 'Requirement', 'MoSCoW'],
          rows: [
            [t('FR1'), t('Users shall schedule a meeting and join it from a link (browser or app).', 'المستخدمين يقدروا يعملوا schedule لاجتماع ويدخلوه من لينك (browser أو app).'), t('Must')],
            [t('FR2'), t('Participants shall exchange live audio and video, up to 100 per meeting.', 'المشاركين يتبادلوا صوت وفيديو لايف، لحد 100 في الاجتماع.'), t('Must')],
            [t('FR3'), t('Participants shall share their screen.', 'المشاركين يقدروا يشاركوا الشاشة.'), t('Must')],
            [t('FR4'), t('Participants shall chat and send reactions during the meeting.', 'المشاركين يبعتوا شات وreactions أثناء الاجتماع.'), t('Must')],
            [t('FR5'), t('Hosts shall control the meeting: waiting room, mute, remove.', 'الـ host يتحكم في الاجتماع: waiting room، mute، طرد.'), t('Must')],
            [t('FR6'), t('Hosts shall record meetings to the cloud.', 'الـ host يسجّل الاجتماع على السحابة.'), t('Should')],
            [t('FR7'), t('The system shall produce live captions and a searchable transcript.', 'السيستم يطلّع captions لايف وtranscript يتعمل فيه search.'), t('Should')],
            [t('FR8'), t('Hosts shall be able to enable end-to-end encryption.', 'الـ host يقدر يفعّل end-to-end encryption.'), t('Should')],
            [t('FR9'), t('Hosts could split participants into breakout rooms.', 'الـ host ممكن يقسم المشاركين لـ breakout rooms.'), t('Could')],
            [t('FR10'), t('Admins could view call-quality analytics.', 'الـ admins ممكن يشوفوا تحليلات جودة المكالمات.'), t('Could')],
            [t('—'), t('Editing recordings inside MeetLoop (this release).', 'تعديل التسجيلات جوّه MeetLoop (في الإصدار ده).'), t('Won’t')],
          ],
        },
        {
          kind: 'callout',
          tone: 'insight',
          title: t('Requirements that point to styles', 'متطلبات بتشاور على styles'),
          body: t(
            '**FR2** (live media) → P2P or Client-Server media servers. **FR4** (chat, events) → Messaging. **FR6–FR7** (record, transcribe) → Pipe-and-Filter. **FR8** (E2EE) is the one that *collides* with FR6–FR7.',
            '**FR2** (ميديا لايف) ← P2P أو سيرفرات ميديا Client-Server. **FR4** (شات، events) ← Messaging. **FR6–FR7** (تسجيل، تفريغ) ← Pipe-and-Filter. و**FR8** (E2EE) هو اللي *بيتصادم* مع FR6–FR7.',
          ),
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 1 · Requirements',
      title: 'Six-part quality-attribute scenarios',
      task: t(
        'Write at least **five** quality-attribute scenarios in six-part form: source, stimulus, artifact, environment, response, **response measure**. Cover latency, join time, scalability, resilience, degraded networks and security.',
        'اكتب على الأقل **خمس** quality-attribute scenarios بالست أجزاء: source وstimulus وartifact وenvironment وresponse و**response measure**. غطّي الـ latency، ووقت الدخول، والـ scalability، والـ resilience، والشبكات الضعيفة، والأمان.',
      ),
      hints: [
        t('“Low latency” is not a measure. Which number, at which percentile, under which load?', '“Low latency” مش مقياس. أنهي رقم، عند أنهي percentile، وتحت أنهي حمل؟'),
        t('For the degraded-network scenario, say what is allowed to get worse (video) and what is not (audio).', 'في سيناريو الشبكة الضعيفة، قول إيه المسموح يسوء (الفيديو) وإيه لأ (الصوت).'),
      ],
      answer: [
        {
          kind: 'table',
          caption: t('MeetLoop QA scenarios', 'سيناريوهات الجودة لـ MeetLoop'),
          headers: ['ID', 'QA', 'Source · stimulus', 'Artifact · environment', 'Response · measure'],
          rows: [
            [t('QA1'), t('Performance (latency)'), t('A participant speaks', 'مشارك بيتكلم'), t('Media path; same continent, normal network', 'مسار الميديا؛ نفس القارة، شبكة عادية'), t('Others hear it — **≤ 150 ms** one-way, p95', 'الباقي يسمعوه — **≤ 150 ms** في اتجاه واحد، p95')],
            [t('QA2'), t('Performance (join)'), t('A user clicks a meeting link', 'مستخدم بيدوس على لينك اجتماع'), t('Signalling + media setup; top-of-hour peak', 'الـ signalling وتجهيز الميديا؛ ذروة أول الساعة'), t('Media flowing in **≤ 3 s**, p95', 'الميديا شغالة في **≤ 3 s**، p95')],
            [t('QA3'), t('Scalability'), t('Concurrent participants grow 10 M → 30 M', 'المشاركين في نفس الوقت يزيدوا من 10 M لـ 30 M'), t('Whole platform; surge over weeks', 'المنصة كلها؛ زيادة على مدى أسابيع'), t('QA1 and QA2 still hold; capacity added **horizontally within a day**', 'QA1 وQA2 لسه متحققين؛ والسعة بتزيد **أفقيًا في يوم**')],
            [t('QA4'), t('Availability'), t('An SFU node crashes', 'SFU node وقع'), t('Media plane; meeting in progress', 'الـ media plane؛ اجتماع شغال'), t('Participants reconnect to another node in **≤ 5 s**; meeting not lost; 99.99 %/year', 'المشاركين يتوصلوا بـ node تاني في **≤ 5 s**؛ والاجتماع ميضيعش؛ 99.99 % في السنة')],
            [t('QA5'), t('Adaptivity'), t('Bandwidth drops to 500 kbps, 5 % packet loss', 'الـ bandwidth ينزل لـ 500 kbps، و5 % packet loss'), t('Client + SFU; mobile network', 'الـ client والـ SFU؛ شبكة موبايل'), t('Audio stays continuous (no gap > 200 ms); video steps down a layer within **2 s**', 'الصوت يفضل مستمر (مفيش قطع > 200 ms)؛ والفيديو ينزل layer في خلال **2 s**')],
            [t('QA6'), t('Security'), t('An uninvited person tries to join; or a server is compromised', 'حد مش مدعو بيحاول يدخل؛ أو سيرفر اتخترق'), t('Signalling, media; E2EE meeting', 'الـ signalling والميديا؛ اجتماع E2EE'), t('Join refused without token/admission; with E2EE, media is **unreadable to servers**', 'الدخول مرفوض من غير token/موافقة؛ ومع E2EE، الميديا **مش مقروءة للسيرفرات**')],
            [t('QA7'), t('Cost'), t('Participant-hours double', 'ساعات المشاركين تتضاعف'), t('Media plane; steady state', 'الـ media plane؛ وضع مستقر'), t('Egress cost per participant-hour **falls** (P2P for 1:1, simulcast, regional edges)', 'تكلفة الـ egress لكل ساعة مشارك **تقل** (P2P للـ 1:1، simulcast، edges إقليمية)')],
            [t('QA8'), t('Modifiability'), t('A team adds captions in a new language', 'فريق بيضيف captions بلغة جديدة'), t('Recording/transcription; normal development', 'التسجيل/التفريغ؛ تطوير عادي'), t('Deployed in **< 1 week** with **no change** to media servers', 'تنزل في **< أسبوع** من **غير أي تغيير** في سيرفرات الميديا')],
          ],
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 1 · Requirements',
      title: 'Constraints and their consequences',
      task: t(
        'List the **constraints** MeetLoop must live with (not trade off), and for each write the **architectural consequence**.',
        'اكتب الـ **constraints** اللي MeetLoop لازم يعيش بيها (مش يعمل عليها trade-off)، ولكل واحد اكتب **النتيجة على الـ architecture**.',
      ),
      hints: [t('Look at the brief again: browsers, NATs, enterprise contracts, privacy law, phones.', 'بص على المعطيات تاني: browsers، وNATs، وعقود الشركات، وقوانين الخصوصية، والموبايلات.')],
      answer: [
        {
          kind: 'table',
          headers: ['ID', 'Constraint', 'Architectural consequence'],
          rows: [
            [t('C1'), t('Browsers support only **WebRTC** (DTLS-SRTP encryption is mandatory).', 'الـ browsers بتدعم **WebRTC** بس (وتشفير DTLS-SRTP إجباري).'), t('Media servers must speak WebRTC; codecs and transport are fixed by the standard.', 'سيرفرات الميديا لازم تتكلم WebRTC؛ والـ codecs والنقل محددين بالـ standard.')],
            [t('C2'), t('Most users sit behind **NAT**; some corporate firewalls block UDP.', 'أغلب المستخدمين ورا **NAT**؛ وبعض firewalls الشركات بتقفل UDP.'), t('STUN for discovery, **TURN relays** with a TCP/TLS 443 fallback in every region.', 'STUN للاكتشاف، و**TURN relays** مع بديل TCP/TLS على 443 في كل منطقة.')],
            [t('C3'), t('GDPR and **data residency**: recordings stay in the customer’s region; consent to record.', 'الـ GDPR و**data residency**: التسجيلات تفضل في منطقة العميل؛ وموافقة على التسجيل.'), t('Regional recording storage; visible “recording” indicator; deletion workflows.', 'تخزين تسجيلات إقليمي؛ ومؤشر “recording” ظاهر؛ وخطوات للمسح.')],
            [t('C4'), t('Enterprise contracts require an **E2EE** option.', 'عقود الشركات بتطلب اختيار **E2EE**.'), t('Keys live only on clients; servers must work on **encrypted payloads** (forward, never decode).', 'المفاتيح عند الـ clients بس؛ والسيرفرات لازم تشتغل على **payloads متشفرة** (تمرّر، متفكّش أبدًا).')],
            [t('C5'), t('Phones: limited battery, CPU and uplink.', 'الموبايلات: بطارية وCPU وupload محدودين.'), t('Clients send few streams; heavy work (mixing, transcoding) is not done on the phone.', 'الـ clients تبعت streams قليلة؛ والشغل التقيل (mixing، transcoding) ميتعملش على الموبايل.')],
          ],
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 1 · Requirements',
      title: 'Back-of-the-envelope estimation',
      task: t(
        'Estimate: (1) the **upload** each person needs in a full mesh of 4 and of 10; (2) the server **egress** at peak; (3) how much P2P for 1:1 calls saves; (4) join rate at the top of the hour; (5) recording storage per day; (6) event rate. Then say what **kind of problem** each number is.',
        'احسب تقريبًا: (1) الـ **upload** اللي كل شخص محتاجه في mesh كامل من 4 ومن 10؛ (2) الـ **egress** من السيرفرات في الذروة؛ (3) الـ P2P للـ 1:1 بيوفّر قد إيه؛ (4) معدل الدخول أول الساعة؛ (5) تخزين التسجيلات في اليوم؛ (6) معدل الـ events. وبعدين قول كل رقم ده **نوع مشكلة إيه**.',
      ),
      hints: [
        t('Mesh: each person sends a separate copy to each of the others. Assume each participant downloads about **2 Mbps** on average (not every tile is shown in HD).', 'الـ Mesh: كل شخص بيبعت نسخة منفصلة لكل واحد من الباقيين. افترض إن كل مشارك بينزّل حوالي **2 Mbps** في المتوسط (مش كل المربعات بتظهر HD).'),
        t('Daily meeting-hours = participants × hours ÷ people per meeting. Assume **3 M joins in 2 minutes** at the top of the hour.', 'ساعات الاجتماعات في اليوم = المشاركين × الساعات ÷ عدد الناس في الاجتماع. وافترض **3 M دخول في دقيقتين** أول الساعة.'),
      ],
      answer: [
        {
          kind: 'table',
          caption: t('MeetLoop by the numbers', 'MeetLoop بالأرقام'),
          headers: ['Quantity', 'Calculation', 'Result'],
          rows: [
            [t('Mesh upload, 4 people'), t('(4 − 1) × 1.5 Mbps'), t('**4.5 Mbps** — at the limit of a home link', '**4.5 Mbps** — على حدود خط البيت')],
            [t('Mesh upload, 10 people'), t('(10 − 1) × 1.5 Mbps'), t('**13.5 Mbps** — impossible for most users', '**13.5 Mbps** — مستحيل لأغلب المستخدمين')],
            [t('Mesh streams in total'), t('N × (N − 1) = 4 × 3'), t('12 streams for 4 people, 90 for 10', '12 stream لـ 4 أشخاص، و90 لـ 10')],
            [t('Peak server egress (all via servers)'), t('10 M × 2 Mbps'), t('≈ **20 Tbps**')],
            [t('Moved off servers by 1:1 P2P'), t('10 M × 0.25 × 0.85 × 2 Mbps'), t('≈ **4.25 Tbps** (≈ 21 % of egress)', '≈ **4.25 Tbps** (≈ 21 % من الـ egress)')],
            [t('Join rate at top of hour'), t('3 M ÷ 120 s'), t('≈ **25 K joins/s**')],
            [t('Recording storage'), t('50 M × 1 h ÷ 4 = 12.5 M meeting-hours; × 10 % × 0.45 GB/h'), t('≈ **0.56 PB/day**')],
            [t('Event rate'), t('50 M × 40 = 2 B/day ÷ 86 400 s; × ~4 at peak'), t('≈ 23 K/s average, ≈ **100 K/s** peak', '≈ 23 K/s متوسط، ≈ **100 K/s** في الذروة')],
          ],
        },
        {
          kind: 'table',
          caption: t('From numbers to decisions', 'من الأرقام للقرارات'),
          headers: ['Number', 'Kind of problem', 'Architectural response', 'Style'],
          rows: [
            [t('13.5 Mbps mesh upload'), t('Client **uplink** problem — grows with N − 1', 'مشكلة **upload** عند الـ client — بتكبر مع N − 1'), t('Each client uploads once; a server fans out', 'كل client يرفع مرة واحدة؛ والسيرفر يوزّع'), t('Client-Server (SFU)')],
            [t('20 Tbps egress'), t('**Bandwidth & geography** problem', 'مشكلة **bandwidth وجغرافيا**'), t('Regional SFU edges, simulcast layers, P2P for 1:1', 'SFU edges إقليمية، وsimulcast layers، وP2P للـ 1:1'), t('Hybrid P2P + Client-Server')],
            [t('150 ms budget'), t('**Latency** problem — late audio is useless', 'مشكلة **latency** — الصوت المتأخر ملوش لازمة'), t('UDP/RTP, nearest edge, no store-and-forward on the media path', 'UDP/RTP، وأقرب edge، ومفيش store-and-forward على مسار الميديا'), t('Streaming connector')],
            [t('25 K joins/s'), t('**Burst** of control requests', '**دفعة** طلبات تحكّم'), t('Stateless signalling nodes behind load balancers, state in a registry', 'signalling nodes من غير state ورا load balancers، والـ state في registry'), t('Client-Server')],
            [t('0.56 PB/day recordings'), t('Bulk **throughput** problem', 'مشكلة **throughput** كبير'), t('Queued processing stages, object storage', 'مراحل معالجة بـ queues، وobject storage'), t('Pipe-and-Filter')],
            [t('100 K events/s'), t('Many producers, many consumers', 'منتجين كتير ومستهلكين كتير'), t('Broker with topics per meeting', 'Broker بـ topics لكل اجتماع'), t('Messaging')],
          ],
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 1 · Requirements',
      title: 'Utility tree: which requirements are ASRs?',
      task: t(
        'Rate each QA scenario and constraint by **business importance** and **technical difficulty** (H/M/L). Which ones are the **architecturally significant requirements** that you will design first?',
        'قيّم كل QA scenario وconstraint بـ **أهمية للبيزنس** و**صعوبة تقنية** (H/M/L). أنهي منهم هي الـ **architecturally significant requirements** اللي هتصمم عليها الأول؟',
      ),
      hints: [t('(H,H) items are the ones no off-the-shelf technique solves by itself.', 'الحاجات اللي (H,H) هي اللي مفيش تقنية جاهزة بتحلها لوحدها.')],
      answer: [
        {
          kind: 'table',
          headers: ['Item', '(Importance, Difficulty)', 'Why'],
          rows: [
            [t('QA1 latency ≤ 150 ms'), t('(H, H)'), t('The product itself; physics and networks fight you.', 'ده المنتج نفسه؛ والفيزيا والشبكات ضدك.')],
            [t('QA2 join ≤ 3 s at peak'), t('(H, H)'), t('Hourly thundering herd plus NAT traversal.', 'زحمة مفاجئة كل ساعة وكمان NAT traversal.')],
            [t('QA3 scale ×3'), t('(H, H)'), t('Media servers are stateful during a meeting.', 'سيرفرات الميديا عندها state أثناء الاجتماع.')],
            [t('C2 NAT / firewalls'), t('(H, H)'), t('Decides whether P2P is even possible.', 'بيحدد هل الـ P2P ممكن أصلًا.')],
            [t('QA4 node failure'), t('(H, M)'), t('Known reconnection techniques exist.', 'فيه تقنيات reconnect معروفة.')],
            [t('QA6 security'), t('(H, L)'), t('Critical, but DTLS-SRTP and tokens are standard.', 'مهم جدًا، بس DTLS-SRTP والـ tokens حاجات standard.')],
            [t('QA7 cost'), t('(M, H)'), t('Hard, but negotiable against quality.', 'صعب، بس قابل للتفاوض قصاد الجودة.')],
            [t('QA8 new captions'), t('(M, M)'), t('Solved by decoupling, not by clever code.', 'بيتحل بالفصل، مش بكود ذكي.')],
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: t('ASRs for MeetLoop', 'الـ ASRs بتاعة MeetLoop'),
          body: t(
            '**QA1 · QA2 · QA3 · C2**, plus **C4 (E2EE)** because it limits what servers may do. These drive every Stage 4 decision.',
            '**QA1 · QA2 · QA3 · C2**، وكمان **C4 (E2EE)** لأنه بيحدد السيرفرات مسموحلها تعمل إيه. ودول اللي بيحركوا كل قرار في المرحلة 4.',
          ),
        },
      ],
    },

    part(t('Stage 2 · Decomposition', 'المرحلة 2 · التقسيم')),
    {
      kind: 'practice',
      stage: 'Stage 2 · Decomposition',
      title: 'First-level subsystems, each with its criterion',
      task: t(
        'Split MeetLoop into about ten subsystems. For each, write its **responsibility**, its **dominant QA**, and the **decomposition criterion** that justifies keeping it separate.',
        'قسّم MeetLoop لحوالي عشر subsystems. لكل واحد اكتب **مسؤوليته**، و**الـ QA الأهم** ليه، و**معيار التقسيم** اللي يبرر إنه منفصل.',
      ),
      hints: [
        t('The strongest split in this system is between the **control plane** (who is in which meeting) and the **media plane** (moving packets). Their QA profiles are very different.', 'أقوى تقسيم في السيستم ده بين الـ **control plane** (مين في أنهي اجتماع) والـ **media plane** (نقل الـ packets). والـ QA profiles بتاعتهم مختلفة جدًا.'),
      ],
      answer: [
        {
          kind: 'table',
          headers: ['#', 'Subsystem', 'Responsibility', 'Dominant QA', 'Criterion'],
          rows: [
            [t('V1'), t('Client apps'), t('UI, meeting logic, WebRTC media engine, device handling', 'الـ UI، ومنطق الاجتماع، ومحرك ميديا WebRTC، والتعامل مع الأجهزة'), t('Latency, portability'), t('Different QA profile; runs on many platforms', 'QA profile مختلف؛ بيشتغل على منصات كتير')],
            [t('V2'), t('API gateway'), t('Auth tokens, routing, rate limiting', 'auth tokens، routing، rate limiting'), t('Security'), t('Information hiding of the backend', 'إخفاء تفاصيل الـ backend')],
            [t('V3'), t('Meeting service'), t('Meetings, invites, host controls, waiting room', 'الاجتماعات، والدعوات، وتحكمات الـ host، والـ waiting room'), t('Consistency'), t('Bounded context “meeting”', 'Bounded context “الاجتماع”')],
            [t('V4'), t('Signalling'), t('Join, SDP offer/answer, ICE candidates, roster', 'الدخول، وSDP offer/answer، وICE candidates، والـ roster'), t('Burst throughput'), t('Different QA profile (25 K joins/s)', 'QA profile مختلف (25 K دخول/ثانية)')],
            [t('V5'), t('Media edge'), t('SFU nodes per region + TURN relays', 'SFU nodes في كل منطقة + TURN relays'), t('Latency, bandwidth'), t('Different QA profile; scaled on its own', 'QA profile مختلف؛ بيتعمله scale لوحده')],
            [t('V6'), t('Chat & events'), t('Chat, reactions, roster events, telemetry', 'الشات، والـ reactions، وأحداث الـ roster، والـ telemetry'), t('Reliability, decoupling'), t('Rate of change; many consumers', 'معدل التغيير؛ ومستهلكين كتير')],
            [t('V7'), t('Recording & transcription'), t('Capture, mix, encode, transcribe, index', 'التقاط، ودمج، وencode، وتفريغ نصي، وفهرسة'), t('Throughput, extensibility'), t('Different QA profile (batch)', 'QA profile مختلف (batch)')],
            [t('V8'), t('Recording library'), t('Store, play back, delete recordings per region', 'تخزين وتشغيل ومسح التسجيلات حسب المنطقة'), t('Compliance'), t('Data gravity / residency', 'Data gravity / residency')],
            [t('V9'), t('Identity & billing'), t('Accounts, SSO, plans, payments', 'الحسابات، والـ SSO، والخطط، والدفع'), t('Security, consistency'), t('Bounded context', 'Bounded context')],
            [t('V10'), t('Quality analytics'), t('Call-quality metrics, dashboards for admins', 'مقاييس جودة المكالمات، وdashboards للـ admins'), t('Throughput'), t('Data gravity', 'Data gravity')],
          ],
        },
        {
          kind: 'diagram',
          id: 'case-video',
          title: t('MeetLoop containers: three separate paths', 'الـ containers بتاعة MeetLoop: تلات مسارات منفصلة'),
          caption: t(
            'Control requests go through the gateway and signalling. **Media never goes through them**: it flows client → SFU edge (or through TURN), or directly between two clients in a 1:1 call. Events go to the bus asynchronously.',
            'طلبات التحكم بتعدّي على الـ gateway والـ signalling. **الميديا عمرها ما بتعدّي عليهم**: بتمشي من الـ client للـ SFU edge (أو عن طريق TURN)، أو مباشرة بين اتنين clients في مكالمة 1:1. والـ events بتروح للـ bus بشكل غير متزامن.',
          ),
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 2 · Decomposition',
      title: 'Check the decomposition: who owns each requirement?',
      task: t(
        'Build a small **traceability matrix** for FR2 (live media), FR4 (chat), FR6 (recording), FR8 (E2EE), QA1 and QA2. Mark ● for primary responsibility and ○ for contributes. Is anything unowned? Does any row reveal a conflict?',
        'اعمل **traceability matrix** صغيرة لـ FR2 (ميديا لايف)، وFR4 (شات)، وFR6 (تسجيل)، وFR8 (E2EE)، وQA1 وQA2. حط ● للمسؤول الأساسي و○ للمساهم. فيه حاجة ملهاش صاحب؟ وفيه صف بيكشف تعارض؟',
      ),
      answer: [
        {
          kind: 'table',
          headers: ['FR / QA', 'V1', 'V3', 'V4', 'V5', 'V6', 'V7', 'V8'],
          rows: [
            [t('FR2 Live media'), t('●'), t(''), t('●'), t('●'), t(''), t(''), t('')],
            [t('FR4 Chat'), t('○'), t(''), t(''), t(''), t('●'), t(''), t('')],
            [t('FR6 Recording'), t(''), t('○'), t(''), t('○'), t(''), t('●'), t('●')],
            [t('FR8 E2EE'), t('●'), t(''), t('○'), t('○'), t(''), t('✕'), t('')],
            [t('QA1 Latency'), t('●'), t(''), t('○'), t('●'), t(''), t(''), t('')],
            [t('QA2 Join time'), t('○'), t('○'), t('●'), t('○'), t(''), t(''), t('')],
          ],
        },
        {
          kind: 'callout',
          tone: 'insight',
          title: t('What the matrix tells you', 'الـ matrix بتقولك إيه'),
          body: t(
            'Every row has an owner. The **✕ in FR8 × V7** is the important finding: with E2EE on, the recording pipeline cannot see the media. That is not a bug in the decomposition — it is a real requirement conflict you must resolve explicitly (Stage 4 ADR, ATAM trade-off).',
            'كل صف ليه صاحب. والـ **✕ في FR8 × V7** هي أهم ملاحظة: لو الـ E2EE شغال، الـ recording pipeline مش هيشوف الميديا. ده مش غلط في التقسيم — ده تعارض حقيقي في المتطلبات لازم تحله بوضوح (ADR في المرحلة 4، وtrade-off في الـ ATAM).',
          ),
        },
      ],
    },

    part(t('Stage 3 · Elements', 'المرحلة 3 · العناصر')),
    {
      kind: 'practice',
      stage: 'Stage 3 · Elements',
      title: 'Component and connector catalog',
      task: t(
        'List the main **components** with their responsibility, **provided** and **required** interfaces. Then list the **connectors** with their properties (sync/async, reliable or loss-tolerant, direction) and the style each one points to.',
        'اكتب أهم الـ **components** بمسؤوليتها والـ interfaces اللي **بتقدمها** واللي **محتاجاها**. وبعدين اكتب الـ **connectors** بخصايصها (sync/async، موثوق ولا يستحمل الفقد، الاتجاه) والـ style اللي كل واحد بيشاور عليه.',
      ),
      hints: [t('Audio is a connector question: should a lost packet be resent?', 'الصوت ده سؤال connector: هل الـ packet اللي ضاعت المفروض تتبعت تاني؟')],
      answer: [
        {
          kind: 'table',
          caption: t('Components', 'الـ Components'),
          headers: ['Element', 'Responsibility', 'Provides', 'Requires'],
          rows: [
            [t('Media engine (client)'), t('Capture, encode simulcast layers, decode, jitter buffer', 'التقاط، وencode لـ simulcast layers، وdecode، وjitter buffer'), t('`publish(track)` `subscribe(track, layer)`'), t('ICE agent, codecs')],
            [t('ICE agent (client)'), t('Finds a working network path (direct, STUN, TURN)', 'بيلاقي مسار شبكة شغال (مباشر، STUN، TURN)'), t('`connect(candidates)`'), t('STUN/TURN servers')],
            [t('Signalling service'), t('Admits participants, relays SDP and ICE, keeps roster', 'بيدخّل المشاركين، وبيمرّر SDP وICE، وبيمسك الـ roster'), t('`join(meetingId, token)` (WebSocket)'), t('Meeting service, room registry')],
            [t('SFU node'), t('Receives each stream once, forwards chosen layer to each receiver', 'بيستقبل كل stream مرة، وبيمرّر الـ layer المناسبة لكل مستقبل'), t('RTP in/out, `assign(room)`'), t('Signalling, TURN')],
            [t('TURN relay'), t('Relays media when no direct path exists', 'بيمرّر الميديا لما مفيش مسار مباشر'), t('UDP / TCP 443 relay'), t('—')],
            [t('Recording bot'), t('Joins as a hidden participant, writes tracks to a queue', 'بيدخل كمشارك مخفي، وبيكتب الـ tracks في queue'), t('—'), t('SFU, pipeline queue')],
            [t('Event broker'), t('Topics per meeting for chat, roster, reactions; telemetry topics', 'topics لكل اجتماع للشات والـ roster والـ reactions؛ وtopics للـ telemetry'), t('`publish(topic, e)` `subscribe(topic)`'), t('Storage')],
          ],
        },
        {
          kind: 'table',
          caption: t('Connectors', 'الـ Connectors'),
          headers: ['Connector', 'Between', 'Properties', 'Points to'],
          rows: [
            [t('HTTPS / REST'), t('Client ↔ gateway ↔ services'), t('Synchronous request/response, stateless', 'request/response متزامن، من غير state'), t('Client-Server')],
            [t('WebSocket'), t('Client ↔ signalling'), t('Persistent, two-way, ordered per session; server push', 'مستمر، في الاتجاهين، مترتب لكل session؛ والسيرفر يقدر يبعت'), t('Client-Server (server push)')],
            [t('RTP/SRTP over UDP'), t('Client ↔ SFU, client ↔ client'), t('Streaming, **loss-tolerant**, no resending old audio, lowest delay', 'streaming، **يستحمل الفقد**، مفيش إعادة إرسال لصوت قديم، أقل تأخير'), t('P2P or Client-Server')],
            [t('TURN over TCP/TLS 443'), t('Client ↔ relay'), t('Fallback; works through firewalls but adds delay', 'بديل؛ بيعدّي من الـ firewalls بس بيزوّد التأخير'), t('Client-Server')],
            [t('Pub/sub topics'), t('Producers → consumers'), t('Async; durable for chat, best-effort for reactions', 'غير متزامن؛ durable للشات، وbest-effort للـ reactions'), t('Messaging')],
            [t('Durable queues'), t('Pipeline stage → stage'), t('One-way, restartable', 'اتجاه واحد، ويتعاد تشغيله'), t('Pipe-and-Filter')],
          ],
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 3 · Elements',
      title: 'Data stores',
      task: t(
        'Choose a store for each kind of data — meetings, room registry, chat history, recordings, transcripts, telemetry, accounts — and justify it from the data’s characteristics. What about the live media itself?',
        'اختار store لكل نوع داتا — الاجتماعات، والـ room registry، وتاريخ الشات، والتسجيلات، والـ transcripts، والـ telemetry، والحسابات — وبرّر اختيارك من خصايص الداتا. وإيه الوضع بالنسبة للميديا اللايف نفسها؟',
      ),
      answer: [
        {
          kind: 'table',
          headers: ['Data', 'Characteristics', 'Store', 'Rationale'],
          rows: [
            [t('Meetings & permissions'), t('Moderate writes, must be correct', 'كتابة متوسطة، ولازم تبقى صح'), t('Relational DB'), t('Host rights and waiting room need consistency', 'صلاحيات الـ host والـ waiting room محتاجين consistency')],
            [t('Room registry'), t('Tiny, very hot, short-lived', 'صغيرة جدًا، سخنة جدًا، وعمرها قصير'), t('In-memory key-value with TTL'), t('Looked up on every join; can be rebuilt', 'بيتبص فيها مع كل دخول؛ وممكن تتبني من تاني')],
            [t('Chat history'), t('Append-heavy, read per meeting', 'كتابة كتير بالإضافة، وقراية لكل اجتماع'), t('Partitioned NoSQL by meeting ID'), t('Scales by partition, no joins', 'بيكبر بالـ partitions، ومن غير joins')],
            [t('Recordings'), t('Huge, immutable, region-bound', 'ضخمة، مبتتغيرش، ومربوطة بمنطقة'), t('Regional object storage + CDN for playback'), t('Cheap, durable, satisfies residency (C3)', 'رخيصة، ومتينة، وبتحقق الـ residency (C3)')],
            [t('Transcripts'), t('Text, searched by keyword', 'نص، بيتعمل عليه search بكلمات'), t('Search index'), t('Full-text search across meetings', 'search نصي على كل الاجتماعات')],
            [t('Quality telemetry'), t('Append-only, high volume', 'إضافة بس، وحجم كبير'), t('Distributed log + columnar warehouse'), t('Replay and analytics', 'replay وتحليلات')],
            [t('Accounts & billing'), t('Money, strong consistency', 'فلوس، وconsistency قوية'), t('Relational DB'), t('Transactions', 'Transactions')],
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: t('The media plane has no database', 'الـ media plane ملوش database'),
          body: t(
            'Live audio and video are **never stored** on their way between people. A packet that arrives late is simply dropped. Only the recording bot, a separate consumer, turns media into stored data.',
            'الصوت والفيديو اللايف **عمرهم ما بيتخزنوا** وهما رايحين بين الناس. والـ packet اللي توصل متأخر بتترمي وخلاص. والوحيد اللي بيحوّل الميديا لداتا متخزنة هو الـ recording bot، وده مستهلك منفصل.',
          ),
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 3 · Elements',
      title: 'Key interaction: “join a group meeting”',
      task: t(
        'Trace what happens when a user joins a 4-person meeting, step by step, with a rough **time budget** for each step (total ≤ 3 s, QA2). Mark which steps are synchronous and which are asynchronous. Then write the **derived constraints** Stage 4 must respect.',
        'تتبّع اللي بيحصل لما مستخدم يدخل اجتماع فيه 4 أشخاص، خطوة بخطوة، مع **ميزانية وقت** تقريبية لكل خطوة (المجموع ≤ 3 s، QA2). علّم أنهي خطوات متزامنة وأنهي غير متزامنة. وبعدين اكتب الـ **derived constraints** اللي المرحلة 4 لازم تحترمها.',
      ),
      hints: [t('Which steps can run **in parallel**? Network-path discovery does not need to wait for admission.', 'أنهي خطوات تقدر تشتغل **بالتوازي**؟ اكتشاف مسار الشبكة مش محتاج يستنى الموافقة على الدخول.')],
      answer: [
        {
          kind: 'flow',
          title: t('Join, ≈ 1–1.5 s on the happy path', 'الدخول، ≈ 1–1.5 s في الحالة العادية'),
          steps: [
            { icon: 'user', label: '① Fetch meeting', tone: 'blue', detail: t('REST via gateway: meeting info + token (~150 ms).', 'REST عن طريق الـ gateway: بيانات الاجتماع + token (~150 ms).') },
            { icon: 'network', label: '② Open signalling', tone: 'violet', detail: t('WebSocket `join()`; meeting service checks admission (~100 ms). **In parallel**: ICE gathers candidates via STUN (~200 ms).', 'WebSocket `join()`؛ والـ meeting service بيتأكد من السماح (~100 ms). **وبالتوازي**: الـ ICE بيجمع candidates عن طريق STUN (~200 ms).') },
            { icon: 'map', label: '③ Find the room', tone: 'violet', detail: t('Registry: which SFU hosts this meeting? If none, pick the nearest edge with capacity (~20 ms).', 'الـ Registry: أنهي SFU شايل الاجتماع ده؟ لو مفيش، اختار أقرب edge فيه مكان (~20 ms).') },
            { icon: 'handshake', label: '④ Offer / answer', tone: 'violet', detail: t('SDP exchanged with the SFU through signalling (~150 ms).', 'تبادل SDP مع الـ SFU عن طريق الـ signalling (~150 ms).') },
            { icon: 'lock', label: '⑤ Connect & encrypt', tone: 'teal', detail: t('ICE checks + DTLS handshake (~300 ms). If UDP is blocked, fall back to TURN on 443 (+~500 ms).', 'ICE checks + DTLS handshake (~300 ms). ولو UDP مقفول، يرجع لـ TURN على 443 (+~500 ms).') },
            { icon: 'activity', label: '⑥ Media flows', tone: 'teal', detail: t('Client publishes simulcast; SFU forwards the other three; first frame ~300 ms after a keyframe request.', 'الـ client بيبعت simulcast؛ والـ SFU بيمرّر التلاتة التانيين؛ وأول frame بعد ~300 ms من طلب keyframe.') },
            { icon: 'megaphone', label: '⑦ “Joined” event', tone: 'amber', detail: t('**Asynchronous**: published to the bus for roster updates and analytics. Never blocks the join.', '**غير متزامن**: بيتنشر على الـ bus لتحديث الـ roster والتحليلات. وعمره ما بيوقف الدخول.') },
          ],
        },
        {
          kind: 'table',
          caption: t('Derived constraints', 'الـ Derived constraints'),
          headers: ['#', 'Derived constraint', 'Protects'],
          rows: [
            [t('1'), t('Media never passes through the broker or any store-and-forward element.', 'الميديا عمرها ما تعدّي على الـ broker أو أي عنصر store-and-forward.'), t('QA1')],
            [t('2'), t('Signalling nodes keep no meeting state of their own; room state lives in the registry, so any node can serve any join.', 'الـ signalling nodes مبتمسكش state للاجتماع؛ والـ state في الـ registry، فأي node تقدر تخدم أي دخول.'), t('QA2, QA3, QA4')],
            [t('3'), t('Server-side media features (recording, captions) exist only for non-E2EE meetings, with a visible indicator.', 'مميزات الميديا على السيرفر (التسجيل، الـ captions) موجودة بس في الاجتماعات اللي من غير E2EE، ومعاها مؤشر ظاهر.'), t('C3, C4')],
            [t('4'), t('Every client supports TURN over TCP/TLS 443.', 'كل client يدعم TURN على TCP/TLS 443.'), t('C2, QA2')],
            [t('5'), t('The media plane is deployed and scaled separately from the control plane.', 'الـ media plane بيتنشر وبيتعمله scale منفصل عن الـ control plane.'), t('QA3, QA7')],
          ],
        },
      ],
    },

    part(t('Stage 4 · Styles', 'المرحلة 4 · الـ Styles')),
    {
      kind: 'diagram',
      id: 'case-video-topologies',
      title: t('Three ways to connect four people', 'تلات طرق لتوصيل أربع أشخاص'),
      caption: t(
        'Mesh needs no server but each person uploads N − 1 streams. An **SFU** takes one upload from each and forwards without decoding. An **MCU** decodes, mixes and re-encodes, so each person downloads one stream — at a heavy CPU and delay cost.',
        'الـ Mesh مش محتاج سيرفر بس كل شخص بيرفع N − 1 stream. والـ **SFU** بياخد upload واحد من كل شخص ويمرّر من غير decode. والـ **MCU** بيعمل decode ودمج وencode تاني، فكل شخص بينزّل stream واحد — بس بتكلفة CPU وتأخير كبيرة.',
      ),
    },
    {
      kind: 'practice',
      stage: 'Stage 4 · Styles',
      title: 'Style fit matrix',
      task: t(
        'For each subsystem (or group), rate Client-Server, Layered, P2P, Pipe-and-Filter and Messaging using ●●● strong · ●● good · ● possible · ○ supporting · ✕ poor. Pick a style and say **why**, from the ASRs.',
        'لكل subsystem (أو مجموعة)، قيّم Client-Server وLayered وP2P وPipe-and-Filter وMessaging بـ ●●● قوي · ●● كويس · ● ممكن · ○ مساعد · ✕ وحش. اختار style وقول **ليه**، من الـ ASRs.',
      ),
      hints: [t('Treat media for 1:1 calls and media for groups as **two rows**: the numbers are very different.', 'اعتبر ميديا مكالمات الـ 1:1 وميديا المجموعات **صفين منفصلين**: الأرقام مختلفة جدًا.')],
      answer: [
        {
          kind: 'table',
          headers: ['Subsystem', 'C-S', 'Layered', 'P2P', 'P&F', 'Msg', 'Chosen'],
          rows: [
            [t('V1 Client internals'), t('–'), t('●●●'), t('–'), t('○'), t('○'), t('Layered (UI · meeting logic · media engine · transport)')],
            [t('V2–V4 Control plane'), t('●●●'), t('●●'), t('✕'), t('–'), t('○'), t('Client-Server + server push; Layered inside services')],
            [t('V5 Media, 1:1'), t('●●'), t('–'), t('●●●'), t('–'), t('✕'), t('P2P, with TURN/SFU fallback')],
            [t('V5 Media, 3+ people'), t('●●● (SFU)'), t('–'), t('● (3 only)'), t('–'), t('✕'), t('Client-Server via SFU')],
            [t('V6 Chat & events'), t('○'), t('–'), t('–'), t('–'), t('●●●'), t('Messaging (pub/sub)')],
            [t('V7 Recording & captions'), t('–'), t('–'), t('–'), t('●●●'), t('●●'), t('Pipe-and-Filter fed by a queue')],
            [t('V10 Analytics'), t('–'), t('–'), t('–'), t('●●●'), t('●●'), t('Messaging in, P&F batch out')],
          ],
        },
        {
          kind: 'versus',
          title: t('Media for groups: P2P mesh vs SFU', 'ميديا المجموعات: P2P mesh ضد SFU'),
          left: { title: 'P2P mesh', icon: 'network', tone: 'teal' },
          right: { title: 'SFU (Client-Server)', icon: 'server', tone: 'violet' },
          rows: [
            { aspect: 'Uplink per person', left: t('N − 1 streams (13.5 Mbps at 10).', 'N − 1 stream (13.5 Mbps لـ 10 أشخاص).'), right: t('One stream (or one set of simulcast layers).', 'stream واحد (أو مجموعة simulcast layers واحدة).') },
            { aspect: 'Server cost', left: t('None for media.', 'صفر للميديا.'), right: t('Egress for N × (N − 1) forwarded streams.', 'egress لـ N × (N − 1) stream متمرّرين.') },
            { aspect: 'Delay', left: t('Lowest: one hop.', 'الأقل: hop واحد.'), right: t('One extra hop, a few ms at a nearby edge.', 'hop زيادة، كام ms على edge قريب.') },
            { aspect: 'Firewalls / monitoring', left: t('~15 % of pairs need a relay anyway; hard to observe.', '~15 % من الأزواج محتاجين relay أصلًا؛ وصعب مراقبتهم.'), right: t('Predictable; one place to measure quality.', 'متوقع؛ ومكان واحد تقيس فيه الجودة.') },
          ],
          verdict: t(
            'Mesh wins only for **two people** (maybe three). Beyond that, the uplink arithmetic decides for the SFU.',
            'الـ Mesh بيكسب بس مع **شخصين** (يمكن تلاتة). أكتر من كده، حسابات الـ upload بتحسم الموضوع لصالح الـ SFU.',
          ),
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 4 · Styles',
      title: 'Architecture Decision Records',
      task: t(
        'Write **three ADRs**: (1) the media topology, (2) SFU vs MCU, (3) recording and events. Each needs context, decision, **rejected alternatives with reasons**, consequences — and for ADR 1, the conditions under which you would **revisit** it.',
        'اكتب **تلات ADRs**: (1) شكل توصيل الميديا، (2) SFU ضد MCU، (3) التسجيل والـ events. كل واحد محتاج context، وdecision، و**بدائل مرفوضة بأسبابها**، وconsequences — وفي ADR 1، الظروف اللي هتخليك **تراجعه**.',
      ),
      hints: [t('Streamify’s P2P was superseded when its context changed. Which change in *your* context would kill the 1:1 P2P path?', 'الـ P2P بتاع Streamify اتستبدل لما السياق اتغير. أنهي تغيير في السياق *بتاعك* ممكن يموّت مسار الـ P2P للـ 1:1؟')],
      answer: [
        {
          kind: 'cards',
          columns: 3,
          items: [
            {
              icon: 'split',
              title: 'ADR-V1 · Hybrid media topology',
              tag: 'ACCEPTED',
              tone: 'teal',
              body: t(
                '**Context**: QA1, QA7 (20 Tbps egress), C2 (NAT); 25 % of participants are in 1:1 calls. **Decision**: 1:1 calls start **P2P** through ICE; if no direct path (~15 %), use TURN; when a third person joins, move the call to an **SFU** within ~1 s. **Rejected**: mesh for everyone (N − 1 uplink, battery); SFU for everyone (simpler, but gives up ~4 Tbps and one hop of delay); MCU for everyone (CPU, delay, breaks E2EE). **Consequences**: lower cost and delay for 1:1; two media paths to build and test; a short glitch when switching. **Revisit if**: egress gets much cheaper; most 1:1 calls need recording anyway; the TURN fallback rate climbs so P2P rarely succeeds.',
                '**Context**: QA1، وQA7 (20 Tbps egress)، وC2 (NAT)؛ و25 % من المشاركين في مكالمات 1:1. **Decision**: مكالمات الـ 1:1 تبدأ **P2P** عن طريق ICE؛ لو مفيش مسار مباشر (~15 %)، استخدم TURN؛ ولما شخص تالت يدخل، انقل المكالمة لـ **SFU** في ~1 s. **Rejected**: mesh للكل (upload بـ N − 1، والبطارية)؛ SFU للكل (أبسط، بس بيضيّع ~4 Tbps وhop تأخير)؛ MCU للكل (CPU، وتأخير، وبيكسر E2EE). **Consequences**: تكلفة وتأخير أقل للـ 1:1؛ مسارين ميديا لازم يتبنوا ويتختبروا؛ وتقطيع صغير وقت النقل. **Revisit if**: الـ egress يرخص جدًا؛ أو أغلب مكالمات الـ 1:1 محتاجة تسجيل أصلًا؛ أو نسبة الرجوع لـ TURN تزيد لدرجة إن الـ P2P نادرًا ما ينجح.',
              ),
            },
            {
              icon: 'server',
              title: 'ADR-V2 · SFU with simulcast, not MCU',
              tag: 'ACCEPTED',
              tone: 'violet',
              body: t(
                '**Context**: QA1, QA3, QA5, C4. **Decision**: group media goes through **SFUs** that forward packets without decoding; clients send **simulcast** (e.g. 1.5 Mbps / 500 kbps / 150 kbps layers) and the SFU picks a layer per receiver. An MCU is used only for phone dial-in and old room systems. **Rejected**: MCU everywhere — decoding and re-encoding every stream costs CPU per meeting, adds delay and needs the plain media (no E2EE). **Consequences**: cheap per stream, works with E2EE payloads; but each receiver downloads N − 1 streams → show only active speakers in HD, page the gallery.',
                '**Context**: QA1، وQA3، وQA5، وC4. **Decision**: ميديا المجموعات تعدّي على **SFUs** بتمرّر الـ packets من غير decode؛ والـ clients تبعت **simulcast** (مثلًا layers بـ 1.5 Mbps / 500 kbps / 150 kbps) والـ SFU يختار layer لكل مستقبل. والـ MCU بس للدخول بالتليفون وأجهزة الغرف القديمة. **Rejected**: MCU في كل حتة — الـ decode والـ encode لكل stream بيكلّف CPU لكل اجتماع، وبيزوّد التأخير، ومحتاج الميديا مكشوفة (مفيش E2EE). **Consequences**: رخيص لكل stream، وبيشتغل مع payloads الـ E2EE؛ بس كل مستقبل بينزّل N − 1 stream ← اعرض المتكلمين بس HD، وقسّم الـ gallery لصفحات.',
              ),
            },
            {
              icon: 'workflow',
              title: 'ADR-V3 · Recording as a pipeline; events on a bus',
              tag: 'ACCEPTED',
              tone: 'lime',
              body: t(
                '**Context**: FR6, FR7, QA8, 0.56 PB/day, C3. **Decision**: a recording bot joins the SFU as a hidden participant and writes tracks to a durable queue; filters: demux → decode → composite → encode → transcribe → index → store in region. Chat and roster events go through **pub/sub** topics per meeting. **Rejected**: recording on the host’s laptop (stops when they leave); mixing inside the SFU (heavy CPU next to the 150 ms path); chat over the media channel (lost on reconnect). **Consequences**: new filters (translation, summaries) plug in; recordings ready minutes after the meeting; **not available in E2EE meetings** — stated openly to customers.',
                '**Context**: FR6، وFR7، وQA8، و0.56 PB/day، وC3. **Decision**: recording bot بيدخل الـ SFU كمشارك مخفي وبيكتب الـ tracks في durable queue؛ والـ filters: demux ← decode ← composite ← encode ← transcribe ← index ← تخزين في المنطقة. والشات وأحداث الـ roster بيعدّوا على topics **pub/sub** لكل اجتماع. **Rejected**: التسجيل على لابتوب الـ host (بيقف لما يخرج)؛ الدمج جوّه الـ SFU (CPU تقيل جنب مسار الـ 150 ms)؛ الشات على قناة الميديا (بيضيع مع الـ reconnect). **Consequences**: filters جديدة (ترجمة، ملخصات) بتتركّب بسهولة؛ والتسجيلات بتجهز بعد دقايق من الاجتماع؛ و**مش متاحة في اجتماعات الـ E2EE** — وده بيتقال للعملاء بوضوح.',
              ),
            },
          ],
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 4 · Styles',
      title: 'ATAM-lite evaluation',
      task: t(
        'Name at least two **sensitivity points**, two **trade-off points**, three **risks** with mitigations and one **non-risk**.',
        'سمّي على الأقل اتنين **sensitivity points**، واتنين **trade-off points**، وتلات **risks** بحلولها، و**non-risk** واحدة.',
      ),
      answer: [
        {
          kind: 'table',
          caption: t('Sensitivity and trade-off points', 'الـ Sensitivity والـ trade-off points'),
          headers: ['Kind', 'Decision / parameter', 'Effect'],
          rows: [
            [t('Sensitivity'), t('SFU layer-selection policy and simulcast bitrates', 'سياسة اختيار الـ layer في الـ SFU وbitrates الـ simulcast'), t('Strongly drives QA5 quality **and** QA7 egress cost.', 'بتأثر جامد على جودة QA5 **وكمان** تكلفة الـ egress في QA7.')],
            [t('Sensitivity'), t('Number and placement of SFU regions', 'عدد وأماكن مناطق الـ SFU'), t('Drives QA1 latency and cost.', 'بيحرك الـ latency في QA1 والتكلفة.')],
            [t('Trade-off'), t('E2EE on', 'تشغيل E2EE'), t('Improves QA6 privacy; disables FR6 recording, FR7 captions, MCU.', 'بيحسّن خصوصية QA6؛ وبيلغي تسجيل FR6، وcaptions FR7، والـ MCU.')],
            [t('Trade-off'), t('P2P for 1:1', 'P2P للـ 1:1'), t('Improves QA7 cost and QA1; hurts predictability and monitoring.', 'بيحسّن تكلفة QA7 وQA1؛ وبيضر إمكانية التوقع والمراقبة.')],
            [t('Trade-off'), t('Jitter-buffer size', 'حجم الـ jitter buffer'), t('Bigger = smoother on bad networks (QA5), but more delay (QA1).', 'أكبر = أنعم على الشبكات الوحشة (QA5)، بس تأخير أكتر (QA1).')],
          ],
        },
        {
          kind: 'table',
          caption: t('Risks and non-risks', 'المخاطر واللي مش مخاطر'),
          headers: ['Finding', 'At stake', 'Mitigation'],
          rows: [
            [t('Risk: too little TURN capacity for corporate networks', 'Risk: سعة TURN قليلة على شبكات الشركات'), t('QA2 join failures', 'فشل الدخول QA2'), t('TURN on 443 in every region, autoscaled; alert on fallback rate', 'TURN على 443 في كل منطقة مع autoscale؛ وتنبيه على نسبة الرجوع ليه')],
            [t('Risk: thundering herd at the top of the hour', 'Risk: زحمة مفاجئة أول الساعة'), t('QA2, QA3'), t('Stateless signalling, scheduled pre-scaling, retries with jitter', 'signalling من غير state، وpre-scaling بالجدول، وretries بـ jitter')],
            [t('Risk: SFU node crash drops meetings', 'Risk: وقوع SFU node بيقطع الاجتماعات'), t('QA4'), t('Heartbeats in the registry, fast ICE restart to another node', 'heartbeats في الـ registry، وICE restart سريع على node تانية')],
            [t('Risk: uninvited people join (“meeting bombing”)', 'Risk: ناس مش مدعوة تدخل'), t('QA6'), t('Waiting room by default, signed join tokens', 'waiting room افتراضي، وjoin tokens موقّعة')],
            [t('Non-risk: analytics jobs lag by hours', 'Non-risk: تحليلات متأخرة بالساعات'), t('None — no interactive QA depends on them', 'ولا حاجة — مفيش QA تفاعلي معتمد عليها'), t('Not needed', 'مش محتاج')],
          ],
        },
      ],
    },

    part(t('Check yourself', 'راجع نفسك')),
    {
      kind: 'myths',
      title: t('Traps in this case', 'فخاخ في الـ case دي'),
      items: [
        {
          myth: t('“P2P is always cheaper and faster, so use it for every call.”', '“الـ P2P دايمًا أرخص وأسرع، فاستخدمه في كل مكالمة.”'),
          fact: t('It wins for two people. Uplink grows with **N − 1**, and ~15 % of pairs need a TURN relay — which is a server anyway.', 'بيكسب مع شخصين. الـ upload بيكبر مع **N − 1**، و~15 % من الأزواج محتاجين TURN relay — اللي هو سيرفر أصلًا.'),
        },
        {
          myth: t('“WebRTC is encrypted, so we already have end-to-end encryption.”', '“الـ WebRTC متشفر، يبقى عندنا end-to-end encryption خلاص.”'),
          fact: t('DTLS-SRTP encrypts **each hop**; the SFU can still decrypt. E2EE needs an extra layer of keys held only by clients.', 'الـ DTLS-SRTP بيشفّر **كل hop**؛ والـ SFU لسه يقدر يفك التشفير. الـ E2EE محتاج طبقة مفاتيح زيادة مع الـ clients بس.'),
        },
        {
          myth: t('“Put the media on the message bus too — it is reliable.”', '“حط الميديا على الـ message bus كمان — ما هو موثوق.”'),
          fact: t('Reliability via buffering and resending is exactly wrong for live audio: a late packet is worse than a lost one.', 'الموثوقية بالتخزين وإعادة الإرسال هي بالظبط الغلط للصوت اللايف: الـ packet المتأخرة أوحش من اللي ضاعت.'),
        },
        {
          myth: t('“An MCU is better: every client downloads only one stream.”', '“الـ MCU أحسن: كل client بينزّل stream واحد بس.”'),
          fact: t('That saving costs decode-mix-encode CPU per meeting, extra delay and the loss of E2EE. Keep it for phones and old room systems.', 'التوفير ده تمنه CPU لـ decode ودمج وencode لكل اجتماع، وتأخير زيادة، وضياع الـ E2EE. خليه للتليفونات وأجهزة الغرف القديمة.'),
        },
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: t('What is different from Streamify, and why', 'إيه المختلف عن Streamify، وليه'),
      body: t(
        'Streamify’s audio is **recorded and immutable**, so it can be cached anywhere (CDN, client, peers). MeetLoop’s media is **live**: nothing to cache, every millisecond counts. P2P left Streamify because mobile and cheap CDNs removed its reason; here P2P survives in a **narrow** role (1:1) because the limit is uplink arithmetic, and browsers support it natively.',
        'صوت Streamify **متسجل ومبيتغيرش**، فممكن يتعمله cache في أي حتة (CDN، client، peers). أما ميديا MeetLoop فهي **لايف**: مفيش حاجة تتعمل cache، وكل millisecond فارقة. الـ P2P خرج من Streamify لأن الموبايل والـ CDNs الرخيصة شالوا سببه؛ هنا الـ P2P عايش في دور **ضيق** (1:1) لأن الحد هو حسابات الـ upload، والـ browsers بتدعمه من جوّاها.',
      ),
    },
  ],
  keyTerms: [
    { term: 'Mesh (full P2P call)', definition: t('Every participant sends its stream directly to every other: N − 1 uploads each, N × (N − 1) streams in total.', 'كل مشارك بيبعت الـ stream بتاعه مباشرة لكل واحد تاني: N − 1 upload لكل واحد، وN × (N − 1) stream في المجموع.') },
    { term: 'SFU (Selective Forwarding Unit)', definition: t('A media server that receives each stream once and forwards a chosen layer to each receiver, without decoding.', 'سيرفر ميديا بيستقبل كل stream مرة واحدة وبيمرّر layer مختارة لكل مستقبل، من غير decode.') },
    { term: 'MCU (Multipoint Control Unit)', definition: t('A media server that decodes all streams, mixes them and re-encodes one stream per receiver.', 'سيرفر ميديا بيعمل decode لكل الـ streams، ويدمجهم، ويعمل encode لـ stream واحد لكل مستقبل.') },
    { term: 'Simulcast', definition: t('A client sends the same video at several qualities so a server can pick one per receiver.', 'الـ client بيبعت نفس الفيديو بكذا جودة عشان السيرفر يختار واحدة لكل مستقبل.') },
    { term: 'STUN / TURN', definition: t('STUN tells a client its public address for direct connections; TURN relays media when no direct path works.', 'الـ STUN بيعرّف الـ client عنوانه العام للتوصيل المباشر؛ والـ TURN بيمرّر الميديا لما مفيش مسار مباشر شغال.') },
    { term: 'Signalling', definition: t('The control conversation (join, SDP, ICE candidates) that sets up a media session; it carries no media itself.', 'محادثة التحكم (الدخول، SDP، ICE candidates) اللي بتجهز session الميديا؛ ومبتشيلش ميديا بنفسها.') },
    { term: 'End-to-end encryption (E2EE)', definition: t('Only participants hold the keys; servers forward media they cannot read, so they cannot record or transcribe it.', 'المشاركين بس معاهم المفاتيح؛ والسيرفرات بتمرّر ميديا مش قادرة تقراها، فمتقدرش تسجّلها أو تفرّغها.') },
  ],
  recap: [
    t('Mesh uploads grow with N − 1: fine for 2, impossible for 10 (13.5 Mbps). The arithmetic picks the SFU for groups.', 'الـ upload في الـ Mesh بيكبر مع N − 1: ينفع لـ 2، ومستحيل لـ 10 (13.5 Mbps). والحسابات بتختار الـ SFU للمجموعات.'),
    t('Hybrid media: P2P for 1:1 (saves ~4 Tbps of ~20), TURN fallback, SFU from three people up; MCU only for phones and old room systems.', 'ميديا هجين: P2P للـ 1:1 (بيوفّر ~4 Tbps من ~20)، وTURN كبديل، وSFU من تلات أشخاص وطالع؛ والـ MCU بس للتليفونات وأجهزة الغرف القديمة.'),
    t('Keep three paths apart: control (Client-Server, WebSocket), media (RTP over UDP, never buffered), events (Messaging).', 'افصل تلات مسارات: التحكم (Client-Server، WebSocket)، والميديا (RTP على UDP، عمرها ما تتخزن)، والـ events (Messaging).'),
    t('Recording and captions are a Pipe-and-Filter fed by a recording bot — and they conflict with E2EE, a trade-off to state openly.', 'التسجيل والـ captions عبارة عن Pipe-and-Filter بيغذيه recording bot — وبيتعارضوا مع الـ E2EE، وده trade-off لازم يتقال بوضوح.'),
    t('Revisit the 1:1 P2P decision if egress gets cheap, most calls need recording, or the TURN fallback rate climbs.', 'راجع قرار الـ P2P للـ 1:1 لو الـ egress رخص، أو أغلب المكالمات محتاجة تسجيل، أو نسبة الرجوع لـ TURN زادت.'),
  ],
}
