import type { Lesson } from '../../types'
import { part, t } from '../helpers'

/** Training case 4 — take-home option (d): vehicle telematics and over-the-air (OTA) updates for a car fleet. */
export const ota: Lesson = {
  id: 'w6-case-ota',
  weekId: 'week-6',
  order: 13,
  title: 'Car Fleet OTA Updates: Never Brick a Car',
  shortTitle: 'Case: Car OTA',
  slides: [],
  minutes: 30,
  track: 'training',
  tldr: t(
    '**FleetLink** updates and monitors 5 M connected cars. Here **safety and correctness** dominate, not milliseconds: a signed, gated **Pipe-and-Filter** release pipeline, **A/B partitions** with rollback, staged waves, cars that **pull** updates from a **Client-Server** control plane and a CDN, **Messaging** (MQTT) for telemetry, and a **Layered** in-vehicle stack. P2P between cars is rejected.',
    '**FleetLink** بيحدّث ويراقب 5 M عربية متوصلة. هنا **الأمان والصحة** هما الأهم، مش الـ milliseconds: release pipeline **Pipe-and-Filter** موقّع وفيه بوابات، و**A/B partitions** مع rollback، وwaves على مراحل، وعربيات بتـ**سحب** التحديثات من control plane **Client-Server** ومن CDN، و**Messaging** (MQTT) للـ telemetry، وstack جوّه العربية **Layered**. والـ P2P بين العربيات مرفوض.',
  ),
  blocks: [
    {
      kind: 'lead',
      text: t(
        'This is take-home option **(d)** worked as a full model answer: a telematics and **over-the-air (OTA) update** platform for a carmaker’s fleet, which we will call **FleetLink**. Try the assignment on your own first, then use each stage here to check your reasoning.',
        'ده الاختيار **(d)** من الـ take-home assignment متحلول كإجابة نموذجية كاملة: منصة telematics و**تحديثات over-the-air (OTA)** لأسطول عربيات شركة تصنيع، هنسميها **FleetLink**. جرّب الـ assignment لوحدك الأول، وبعدين استخدم كل مرحلة هنا عشان تراجع تفكيرك.',
      ),
    },
    {
      kind: 'callout',
      tone: 'note',
      title: t('How to use this case', 'تستخدم الـ case دي إزاي'),
      body: t(
        'Every stage is a **task**: write your answer, open a **hint** only if stuck, then **reveal the model answer**. Watch how the dominant quality changes compared with Streamify — that shift is the point of this case.',
        'كل مرحلة عبارة عن **task**: اكتب إجابتك، وافتح **hint** بس لو وقفت، وبعدين **اكشف الإجابة النموذجية**. وخد بالك الـ quality الأهم بتتغير إزاي مقارنة بـ Streamify — التحوّل ده هو هدف الـ case.',
      ),
    },

    part(t('The brief', 'المعطيات')),
    {
      kind: 'cards',
      title: t('What you are given', 'المعطى ليك'),
      columns: 3,
      items: [
        { icon: 'car', title: '5 M connected cars', tone: 'blue', body: t('Sold in 40 countries. Each car has ~**70 ECUs** (electronic control units) from ~15 suppliers and one telematics unit with an LTE modem.', 'متباعة في 40 دولة. كل عربية فيها ~**70 ECU** (وحدات تحكم إلكترونية) من ~15 مورّد، وtelematics unit واحدة فيها LTE modem.') },
        { icon: 'package', title: 'Update sizes', tone: 'violet', body: t('Full image ≈ **2 GB**; a **delta** ≈ **300 MB**; monthly security patch ≈ 50 MB. Four feature releases a year.', 'الـ image الكاملة ≈ **2 GB**؛ والـ **delta** ≈ **300 MB**؛ وpatch الأمان الشهري ≈ 50 MB. وأربع إصدارات features في السنة.') },
        { icon: 'clock', title: 'Patchy connectivity', tone: 'amber', body: t('A car is online ~**1.5 h/day** (while driving); LTE ≈ 10 Mbps when it works; tunnels and garages cut it. Some cars stay parked and offline for **weeks**.', 'العربية بتبقى online حوالي **1.5 ساعة في اليوم** (وهي ماشية)؛ والـ LTE ≈ 10 Mbps لما يشتغل؛ والأنفاق والجراجات بتقطعه. وفيه عربيات بتفضل راكنة offline **أسابيع**.') },
        { icon: 'coins', title: 'Data costs money', tone: 'rose', body: t('Cellular data costs the carmaker about **$2 per GB**. Home Wi-Fi is free when available.', 'داتا الموبايل بتكلّف الشركة حوالي **$2 لكل GB**. والـ Wi-Fi في البيت ببلاش لما يكون موجود.') },
        { icon: 'activity', title: 'Telemetry', tone: 'teal', body: t('A driving car sends a ~**1 KB** message every **10 s**, plus fault codes and crash alerts. Up to **20 %** of the fleet drives at the same time.', 'العربية وهي ماشية بتبعت رسالة ~**1 KB** كل **10 s**، غير أكواد الأعطال وتنبيهات الحوادث. ولحد **20 %** من الأسطول بيبقى ماشي في نفس الوقت.') },
        { icon: 'gavel', title: 'Regulation', tone: 'lime', body: t('UN regulations **R155** (cyber-security management) and **R156** (software-update management) are required to sell cars: documented, secure updates and a record of each car’s software versions.', 'لوايح الأمم المتحدة **R155** (إدارة الأمن السيبراني) و**R156** (إدارة تحديث السوفتوير) لازمة عشان تبيع عربيات: تحديثات موثّقة وآمنة وسجل بإصدارات السوفتوير لكل عربية.') },
      ],
    },

    part(t('Stage 1 · Requirements', 'المرحلة 1 · المتطلبات')),
    {
      kind: 'practice',
      stage: 'Stage 1 · Requirements',
      title: 'Business drivers and stakeholders',
      task: t(
        'Write the **business drivers** behind FleetLink, then the **stakeholders** and their concerns. Find at least **two conflicts**.',
        'اكتب الـ **business drivers** ورا FleetLink، وبعدين الـ **stakeholders** واهتماماتهم. ولاقي على الأقل **تعارضين**.',
      ),
      hints: [
        t('Why would a carmaker update software after the car is sold? Think recalls, security, and paid features.', 'ليه شركة عربيات تحدّث السوفتوير بعد ما العربية تتباع؟ فكّر في الـ recalls، والأمان، والـ features المدفوعة.'),
        t('Who wants updates fast, and who wants them slow and careful?', 'مين عايز التحديثات بسرعة، ومين عايزها ببطء وحذر؟'),
      ],
      answer: [
        {
          kind: 'table',
          caption: t('Business drivers', 'الـ Business drivers'),
          headers: ['ID', 'Driver', 'Why it matters'],
          rows: [
            [t('BD1'), t('Safety first'), t('An update must never make a car unsafe or unusable. One stranded family is a headline.', 'التحديث عمره ما يخلّي عربية خطر أو متتحركش. أسرة واحدة متعطلة في الطريق تبقى خبر.')],
            [t('BD2'), t('Software-defined vehicle'), t('New features (and paid unlocks) after sale.', 'features جديدة (وفتح features مدفوعة) بعد البيع.')],
            [t('BD3'), t('Fast security response'), t('Patch a vulnerability across the fleet in days, not months.', 'تسد ثغرة في الأسطول كله في أيام، مش شهور.')],
            [t('BD4'), t('Keep type approval'), t('Without R155/R156 compliance, the cars cannot be sold.', 'من غير الـ compliance مع R155/R156، العربيات متتباعش.')],
            [t('BD5'), t('Cheaper recalls'), t('A software recall over the air instead of a dealer visit saves hundreds of dollars per car.', 'recall للسوفتوير over the air بدل زيارة التوكيل بيوفّر مئات الدولارات في العربية.')],
          ],
        },
        {
          kind: 'table',
          caption: t('Stakeholders and concerns', 'الـ Stakeholders واهتماماتهم'),
          headers: ['Stakeholder', 'Primary concerns'],
          rows: [
            [t('Drivers / owners'), t('Safety, no downtime when they need the car, privacy of location data.', 'الأمان، ومفيش تعطيل وهما محتاجين العربية، وخصوصية بيانات المكان.')],
            [t('Fleet operators'), t('Choose when updates happen, vehicle-health dashboards, cost.', 'يختاروا امتى التحديث يحصل، وdashboards لصحة العربيات، والتكلفة.')],
            [t('OEM engineering'), t('Ship features quickly, independently per ECU team.', 'ينزّلوا features بسرعة، وكل فريق ECU لوحده.')],
            [t('ECU suppliers'), t('Their bootloaders and update formats keep working.', 'الـ bootloaders وأشكال التحديث بتاعتهم تفضل شغالة.')],
            [t('Regulators'), t('Documented process, audit trail, version per vehicle.', 'عملية موثّقة، وaudit trail، وإصدار لكل عربية.')],
            [t('Security team'), t('Signing keys, vulnerability response, no tampered packages.', 'مفاتيح التوقيع، والرد على الثغرات، ومفيش packages متلاعب فيها.')],
            [t('Operations / SRE'), t('Availability of the update service, data cost.', 'إتاحة خدمة التحديث، وتكلفة الداتا.')],
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: t('Conflicts', 'التعارضات'),
          body: t(
            '**Speed vs safety**: engineering and security want a patch everywhere now; safety and regulators want staged, approved, documented rollouts. **Control vs urgency**: fleet operators want to choose the timing, security wants to force critical patches. **Data vs privacy**: analytics want rich telemetry; owners and GDPR want minimal location data.',
            '**السرعة ضد الأمان**: الـ engineering والـ security عايزين الـ patch في كل حتة دلوقتي؛ والأمان والجهات الرقابية عايزين rollouts على مراحل وموافق عليها وموثّقة. **التحكم ضد الاستعجال**: الـ fleet operators عايزين يختاروا التوقيت، والـ security عايز يفرض الـ patches الحرجة. **الداتا ضد الخصوصية**: التحليلات عايزة telemetry كتير؛ والملاك والـ GDPR عايزين أقل بيانات مكان ممكنة.',
          ),
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 1 · Requirements',
      title: 'Functional requirements, MoSCoW',
      task: t(
        'Write about ten **functional requirements** and tag each with Must / Should / Could / Won’t. Which ones will each need a different style?',
        'اكتب حوالي عشر **functional requirements** وحط على كل واحد Must / Should / Could / Won’t. أنهي منهم كل واحد هيحتاج style مختلف؟',
      ),
      answer: [
        {
          kind: 'table',
          headers: ['ID', 'Requirement', 'MoSCoW'],
          rows: [
            [t('FR1'), t('Engineers and suppliers shall submit ECU software builds for release.', 'المهندسين والموردين يقدّموا builds لسوفتوير الـ ECU عشان تتنشر.'), t('Must')],
            [t('FR2'), t('The system shall package, sign and publish update **campaigns** targeted by model, region and current version.', 'السيستم يجهّز ويوقّع وينشر **campaigns** تحديث موجّهة حسب الموديل والمنطقة والإصدار الحالي.'), t('Must')],
            [t('FR3'), t('Cars shall download updates in the background and install only when safe (parked, battery OK, driver consent).', 'العربيات تنزّل التحديثات في الخلفية ومتسطّبش غير لما يبقى آمن (راكنة، البطارية كويسة، موافقة السواق).'), t('Must')],
            [t('FR4'), t('A car shall roll back automatically when an install or first boot fails.', 'العربية ترجع للقديم أوتوماتيك لو التسطيب أو أول boot فشل.'), t('Must')],
            [t('FR5'), t('Campaigns shall roll out in waves and halt automatically above a failure threshold.', 'الـ campaigns تنزل على waves وتقف أوتوماتيك لو الفشل عدّى حد معين.'), t('Must')],
            [t('FR6'), t('Cars shall send telemetry, fault codes and crash alerts.', 'العربيات تبعت telemetry وأكواد أعطال وتنبيهات حوادث.'), t('Must')],
            [t('FR7'), t('The system shall record every car’s installed versions for regulators.', 'السيستم يسجّل الإصدارات المتسطّبة في كل عربية للجهات الرقابية.'), t('Must')],
            [t('FR8'), t('Fleet operators should see vehicle status and schedule updates.', 'الـ fleet operators يشوفوا حالة العربيات ويعملوا schedule للتحديثات.'), t('Should')],
            [t('FR9'), t('Owners should send remote commands (lock, pre-heat).', 'الملاك يبعتوا أوامر عن بعد (قفل، تسخين).'), t('Should')],
            [t('FR10'), t('Owners could buy feature unlocks.', 'الملاك ممكن يشتروا فتح features.'), t('Could')],
            [t('—'), t('Cars sharing update packages with each other (this release).', 'العربيات تشارك packages التحديث مع بعض (في الإصدار ده).'), t('Won’t')],
          ],
        },
        {
          kind: 'callout',
          tone: 'insight',
          title: t('Where the styles start to show', 'الـ styles بتبدأ تبان فين'),
          body: t(
            '**FR1–FR2** read like a chain of steps → Pipe-and-Filter. **FR3–FR4** live inside the car → Layered stack. **FR6** is millions of small messages → Messaging. **FR5, FR7, FR8** need one authoritative place → Client-Server.',
            '**FR1–FR2** شكلهم سلسلة خطوات ← Pipe-and-Filter. و**FR3–FR4** عايشين جوّه العربية ← Layered stack. و**FR6** ملايين رسايل صغيرة ← Messaging. و**FR5 وFR7 وFR8** محتاجين مكان واحد هو المرجع ← Client-Server.',
          ),
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 1 · Requirements',
      title: 'Six-part quality-attribute scenarios',
      task: t(
        'Write at least **five** six-part QA scenarios. Cover: a failed install, a tampered package, a bad rollout wave, interrupted downloads, telemetry growth, and an audit request.',
        'اكتب على الأقل **خمس** QA scenarios بالست أجزاء. غطّي: تسطيب فشل، وpackage متلاعب فيه، وwave rollout وحشة، وتنزيلات بتتقطع، وزيادة الـ telemetry، وطلب audit.',
      ),
      hints: [t('Here the response measures are often **counts and days**, not milliseconds: “0 bricked cars”, “within 7 days”.', 'هنا الـ response measures غالبًا **أعداد وأيام**، مش milliseconds: “0 عربيات معطلة”، “في خلال 7 أيام”.')],
      answer: [
        {
          kind: 'table',
          caption: t('FleetLink QA scenarios', 'سيناريوهات الجودة لـ FleetLink'),
          headers: ['ID', 'QA', 'Source · stimulus', 'Artifact · environment', 'Response · measure'],
          rows: [
            [t('QA1'), t('Safety / reliability'), t('Power is lost mid-install', 'الكهربا قطعت في نص التسطيب'), t('ECU update agent; car parked', 'الـ update agent في الـ ECU؛ العربية راكنة'), t('Car boots the last good image; **0 bricked cars**; drivable within 5 min', 'العربية تعمل boot على آخر image سليمة؛ **0 عربيات معطلة**؛ وتتحرك في خلال 5 دقايق')],
            [t('QA2'), t('Security'), t('An attacker serves a tampered package (compromised CDN or MITM)', 'مهاجم بيقدّم package متلاعب فيه (CDN مخترق أو MITM)'), t('Vehicle verifier; any network', 'الـ verifier في العربية؛ أي شبكة'), t('**100 %** of tampered packages rejected; incident reported within 1 min of next connection', '**100 %** من الـ packages المتلاعب فيها بتترفض؛ والحادثة بتتبلّغ في خلال دقيقة من أول اتصال')],
            [t('QA3'), t('Rollout safety'), t('Wave 1 (1 % of fleet) shows install failures > 0.1 %', 'Wave 1 (1 % من الأسطول) فيها فشل تسطيب > 0.1 %'), t('Campaign orchestrator; live campaign', 'الـ campaign orchestrator؛ campaign شغالة'), t('Campaign halted automatically within **15 min**; no further car receives it', 'الـ campaign بتقف أوتوماتيك في خلال **15 دقيقة**؛ ومفيش عربية تانية بتستلمها')],
            [t('QA4'), t('Reliability (connectivity)'), t('A download is cut 20 times', 'التنزيل اتقطع 20 مرة'), t('Download path; tunnels, garages', 'مسار التنزيل؛ أنفاق، جراجات'), t('Resumes from the last chunk; **≥ 99 %** of targeted online cars finish within **7 days**; < 5 % re-downloaded bytes', 'بيكمّل من آخر chunk؛ **≥ 99 %** من العربيات المستهدفة الـ online بتخلّص في خلال **7 أيام**؛ و< 5 % bytes بتتنزل تاني')],
            [t('QA5'), t('Scalability'), t('Fleet grows 5 M → 15 M (peak 100 K → 300 K msg/s)', 'الأسطول يكبر من 5 M لـ 15 M (الذروة من 100 K لـ 300 K msg/s)'), t('Telemetry ingestion; normal operation', 'استقبال الـ telemetry؛ تشغيل عادي'), t('No loss of crash or fault messages; ingestion delay ≤ 10 s p99; scale by adding partitions', 'مفيش ضياع لرسايل الحوادث أو الأعطال؛ وتأخير الاستقبال ≤ 10 s p99؛ والـ scale بإضافة partitions')],
            [t('QA6'), t('Security response time'), t('A critical vulnerability is disclosed', 'ثغرة حرجة اتكشفت'), t('Whole release path; urgent mode', 'مسار الإصدار كله؛ وضع طوارئ'), t('Approved patch on **90 %** of affected online cars within **14 days**', 'الـ patch المعتمد على **90 %** من العربيات المتأثرة الـ online في خلال **14 يوم**')],
            [t('QA7'), t('Auditability'), t('A regulator asks what software a VIN range ran on a date', 'جهة رقابية بتسأل عن السوفتوير اللي كان على مجموعة VINs في تاريخ معين'), t('Registry and audit log', 'الـ Registry والـ audit log'), t('Complete, tamper-evident answer within **1 day**', 'إجابة كاملة ومحمية من التلاعب في خلال **يوم**')],
            [t('QA8'), t('Cost'), t('A feature release goes out', 'إصدار features بينزل'), t('Distribution; steady state', 'التوزيع؛ وضع مستقر'), t('≥ 70 % of bytes via Wi-Fi or deltas; cellular cost per car-year falls as the fleet grows', '≥ 70 % من الـ bytes عن طريق Wi-Fi أو deltas؛ وتكلفة الموبايل لكل عربية في السنة بتقل مع كبر الأسطول')],
          ],
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 1 · Requirements',
      title: 'Constraints and their consequences',
      task: t(
        'List the non-negotiable **constraints** and the **architectural consequence** of each.',
        'اكتب الـ **constraints** اللي مفيهاش تفاوض والـ **نتيجة على الـ architecture** لكل واحد.',
      ),
      hints: [t('Think regulation, physical safety, the hardware inside the car, the network, privacy law — and how long a car lives.', 'فكّر في اللوايح، والأمان الجسدي، والهاردوير اللي جوّه العربية، والشبكة، وقانون الخصوصية — والعربية بتعيش قد إيه.')],
      answer: [
        {
          kind: 'table',
          headers: ['ID', 'Constraint', 'Architectural consequence'],
          rows: [
            [t('C1'), t('**R155/R156**: certified security and update management, version record per car.', '**R155/R156**: إدارة أمان وتحديثات معتمدة، وسجل إصدارات لكل عربية.'), t('Approval gate in the pipeline, version registry, append-only audit log.', 'بوابة موافقة في الـ pipeline، وversion registry، وaudit log إضافة بس.')],
            [t('C2'), t('**Safety**: never flash safety-relevant ECUs while driving.', '**الأمان**: عمرك ما تعمل flash لـ ECUs مهمة للأمان والعربية ماشية.'), t('In-car safe-state checks; install to an inactive copy; switch only when parked.', 'فحص الحالة الآمنة جوّه العربية؛ والتسطيب على نسخة مش شغالة؛ والتبديل بس وهي راكنة.')],
            [t('C3'), t('**Hardware**: limited flash storage and CPU; 70 ECUs with different bootloaders.', '**الهاردوير**: flash storage وCPU محدودين؛ و70 ECU بـ bootloaders مختلفة.'), t('Delta updates; an ECU-adapter layer that hides each supplier’s details.', 'Delta updates؛ وlayer للـ ECU adapters بتخبّي تفاصيل كل مورّد.')],
            [t('C4'), t('**Connectivity**: cellular, intermittent, paid; cars offline for weeks.', '**الاتصال**: موبايل، ومتقطع، وبفلوس؛ وعربيات offline أسابيع.'), t('Cars **pull**; resumable chunked downloads; store-and-forward telemetry.', 'العربيات **بتسحب**؛ وتنزيلات بـ chunks تكمل من مكانها؛ وtelemetry بـ store-and-forward.')],
            [t('C5'), t('**GDPR**: location data is personal.', '**GDPR**: بيانات المكان شخصية.'), t('Consent, data minimisation, regional storage.', 'موافقة، وتقليل الداتا، وتخزين إقليمي.')],
            [t('C6'), t('**15-year life**: cars outlive keys, protocols and servers.', '**عمر 15 سنة**: العربيات بتعيش أكتر من المفاتيح والبروتوكولات والسيرفرات.'), t('Rotatable keys with separated signing roles; versioned APIs.', 'مفاتيح ممكن تتغير وأدوار توقيع منفصلة؛ وAPIs بإصدارات.')],
          ],
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 1 · Requirements',
      title: 'Back-of-the-envelope estimation',
      task: t(
        'Estimate: (1) bytes per feature release with and without deltas, and its cellular cost; (2) bandwidth on a busy rollout day of 1 M cars; (3) telemetry message rate at peak and volume per day; (4) download time for one delta; (5) how many cars a 0.01 % failure rate strands. Say what **kind of problem** each number is.',
        'احسب تقريبًا: (1) الـ bytes لكل إصدار features بالـ deltas ومن غيرها، وتكلفته على الموبايل؛ (2) الـ bandwidth في يوم rollout زحمة لـ 1 M عربية؛ (3) معدل رسايل الـ telemetry في الذروة وحجمها في اليوم؛ (4) وقت تنزيل delta واحدة؛ (5) نسبة فشل 0.01 % بتعطّل كام عربية. وقول كل رقم **نوع مشكلة إيه**.',
      ),
      hints: [
        t('Telemetry: driving cars × one message every 10 s. Per day: fleet × 1.5 h × 360 messages per hour.', 'الـ Telemetry: العربيات الماشية × رسالة كل 10 s. وفي اليوم: الأسطول × 1.5 ساعة × 360 رسالة في الساعة.'),
        t('Bits, not bytes, for link speed: 300 MB = 2 400 Mb.', 'سرعة الخط بالـ bits مش الـ bytes: 300 MB = 2 400 Mb.'),
      ],
      answer: [
        {
          kind: 'table',
          caption: t('FleetLink by the numbers', 'FleetLink بالأرقام'),
          headers: ['Quantity', 'Calculation', 'Result'],
          rows: [
            [t('Release, full images'), t('5 M × 2 GB'), t('**10 PB** → ≈ $20 M over cellular', '**10 PB** ← ≈ $20 M على الموبايل')],
            [t('Release, deltas'), t('5 M × 300 MB'), t('**1.5 PB** → ≈ $3 M over cellular', '**1.5 PB** ← ≈ $3 M على الموبايل')],
            [t('Busy rollout day'), t('1 M × 300 MB = 300 TB ÷ 86 400 s'), t('≈ 3.5 GB/s ≈ **28 Gbps** average, peaks higher in the evening', '≈ 3.5 GB/s ≈ **28 Gbps** متوسط، والذروة أعلى بالليل')],
            [t('Telemetry at peak'), t('20 % × 5 M = 1 M cars × 1 msg / 10 s'), t('**100 K msg/s** ≈ 100 MB/s')],
            [t('Telemetry per day'), t('5 M × 1.5 h × 360 msg/h × 1 KB'), t('≈ **2.7 B msgs ≈ 2.7 TB/day**')],
            [t('One delta download'), t('2 400 Mb ÷ 10 Mbps'), t('≈ **4 min** of good LTE — split across many short drives', '≈ **4 دقايق** LTE كويس — متقسمين على مشاوير قصيرة كتير')],
            [t('Cars stranded by 0.01 % failure'), t('5 M × 0.0001'), t('**500 cars** — unacceptable', '**500 عربية** — مرفوض')],
          ],
        },
        {
          kind: 'table',
          caption: t('From numbers to decisions', 'من الأرقام للقرارات'),
          headers: ['Number', 'Kind of problem', 'Architectural response', 'Style'],
          rows: [
            [t('1.5–10 PB, $3–20 M per release'), t('**Data-cost & bandwidth** problem', 'مشكلة **تكلفة داتا وbandwidth**'), t('Deltas, Wi-Fi preference, CDN, staged waves', 'Deltas، وتفضيل الـ Wi-Fi، وCDN، وwaves على مراحل'), t('Client-Server via CDN')],
            [t('500 stranded cars'), t('**Safety** problem, not performance', 'مشكلة **أمان**، مش أداء'), t('A/B images, rollback, canary waves with auto-halt', 'A/B images، وrollback، وcanary waves بإيقاف أوتوماتيك'), t('Layered car stack + Client-Server control')],
            [t('4 min over flaky links'), t('**Reliability** under interruption', '**موثوقية** مع الانقطاع'), t('Resumable HTTP range downloads, car pulls', 'تنزيلات HTTP range تكمل من مكانها، والعربية بتسحب'), t('Client-Server (pull)')],
            [t('100 K msg/s, offline cars'), t('**Throughput + intermittent** producers', '**Throughput + منتجين متقطعين**'), t('Broker with persistent sessions; on-board buffer', 'Broker بـ persistent sessions؛ وbuffer جوّه العربية'), t('Messaging')],
            [t('2.7 TB/day'), t('Bulk analysis', 'تحليل كميات كبيرة'), t('Stream and batch jobs over a data lake', 'Stream وbatch jobs على data lake'), t('Pipe-and-Filter')],
          ],
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 1 · Requirements',
      title: 'Utility tree: which requirements are ASRs?',
      task: t(
        'Rate the scenarios and constraints by **business importance** and **technical difficulty**. Which are the ASRs?',
        'قيّم السيناريوهات والـ constraints بـ **الأهمية للبيزنس** و**الصعوبة التقنية**. أنهي منهم الـ ASRs؟',
      ),
      answer: [
        {
          kind: 'table',
          headers: ['Item', '(Importance, Difficulty)', 'Why'],
          rows: [
            [t('QA1 never brick'), t('(H, H)'), t('Safety; 70 ECUs from 15 suppliers behave differently.', 'أمان؛ و70 ECU من 15 مورّد كل واحد بيتصرف بطريقة.')],
            [t('QA2 tamper-proof'), t('(H, H)'), t('A single compromised key could reach the whole fleet.', 'مفتاح واحد مخترق ممكن يوصل للأسطول كله.')],
            [t('QA3 auto-halt waves'), t('(H, H)'), t('Needs live failure measurement feeding the orchestrator.', 'محتاج قياس فشل لايف بيغذّي الـ orchestrator.')],
            [t('C1 R155/R156'), t('(H, M)'), t('No compliance, no sales.', 'من غير compliance، مفيش بيع.')],
            [t('QA4 interrupted downloads'), t('(H, M)'), t('Known technique (range requests), many edge cases.', 'تقنية معروفة (range requests)، بس حالات طرفية كتير.')],
            [t('QA5 telemetry ×3'), t('(M, M)'), t('Standard broker scaling.', 'scaling عادي للـ broker.')],
            [t('QA7 audit'), t('(H, L)'), t('Append-only log is a known technique.', 'الـ append-only log تقنية معروفة.')],
            [t('QA8 cost'), t('(M, H)'), t('Hard, but negotiable.', 'صعب، بس قابل للتفاوض.')],
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: t('ASRs for FleetLink', 'الـ ASRs بتاعة FleetLink'),
          body: t(
            '**QA1 · QA2 · QA3 · C1 · C2**. Notice: **no latency ASR at all**. This system is judged on what *never* happens (bricking, tampering), not on how fast it answers.',
            '**QA1 · QA2 · QA3 · C1 · C2**. خد بالك: **مفيش ASR للـ latency خالص**. السيستم ده بيتحكم عليه باللي *عمره ما يحصل* (تعطيل العربية، التلاعب)، مش بسرعة رده.',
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
        'Split FleetLink into about ten subsystems, on **both sides**: in the car and in the cloud. Give each a responsibility, dominant QA and the **criterion** that justifies it.',
        'قسّم FleetLink لحوالي عشر subsystems، على **الناحيتين**: جوّه العربية وفي السحابة. اكتب لكل واحد مسؤوليته، والـ QA الأهم، و**المعيار** اللي يبرّره.',
      ),
      hints: [t('Signing keys are a classic case for **information hiding**: who is allowed to know them?', 'مفاتيح التوقيع حالة كلاسيكية لـ **information hiding**: مين مسموحله يعرفها؟')],
      answer: [
        {
          kind: 'table',
          headers: ['#', 'Subsystem', 'Responsibility', 'Dominant QA', 'Criterion'],
          rows: [
            [t('F1'), t('In-vehicle update stack'), t('Update client, verifier, installer, ECU adapters, telemetry agent', 'update client، وverifier، وinstaller، وECU adapters، وtelemetry agent'), t('Safety, security'), t('Runs on different hardware; hides supplier bootloaders', 'بيشتغل على هاردوير مختلف؛ وبيخبّي bootloaders الموردين')],
            [t('F2'), t('Vehicle gateway'), t('Per-car certificates, mutual TLS, routing', 'شهادات لكل عربية، وmutual TLS، وrouting'), t('Security'), t('Information hiding of the backend', 'إخفاء تفاصيل الـ backend')],
            [t('F3'), t('Release pipeline'), t('Intake → scan & test → delta → approve & sign → publish', 'Intake ← scan & test ← delta ← approve & sign ← publish'), t('Correctness, throughput'), t('Different QA profile; rate of change (new gates)', 'QA profile مختلف؛ ومعدل تغيير (بوابات جديدة)')],
            [t('F4'), t('Campaign orchestrator'), t('Targeting, waves, halt rules', 'الاستهداف، والـ waves، وقواعد الإيقاف'), t('Safety, consistency'), t('Bounded context “campaign”', 'Bounded context “الـ campaign”')],
            [t('F5'), t('Vehicle registry & audit'), t('VIN → hardware config, installed versions, audit log', 'VIN ← تكوين الهاردوير، والإصدارات المتسطّبة، والـ audit log'), t('Auditability'), t('Bounded context; data owner for C1', 'Bounded context؛ وصاحب الداتا لـ C1')],
            [t('F6'), t('Distribution'), t('Origin object store + CDN', 'Origin object store + CDN'), t('Cost, availability'), t('Different QA profile (bandwidth)', 'QA profile مختلف (bandwidth)')],
            [t('F7'), t('Telemetry ingestion'), t('MQTT brokers + durable log', 'MQTT brokers + durable log'), t('Reliability, scale'), t('Different QA profile (throughput)', 'QA profile مختلف (throughput)')],
            [t('F8'), t('Health analytics'), t('Failure rates per wave, predictive maintenance', 'نسب الفشل لكل wave، وصيانة تنبؤية'), t('Throughput, timeliness'), t('Data gravity', 'Data gravity')],
            [t('F9'), t('Fleet console & APIs'), t('Operators, owners’ app, remote commands', 'الـ operators، وتطبيق الملاك، والأوامر عن بعد'), t('Usability, security'), t('Rate of change (UI)', 'معدل التغيير (UI)')],
            [t('F10'), t('Key management'), t('HSM, signing roles, key rotation', 'HSM، وأدوار التوقيع، وتغيير المفاتيح'), t('Security'), t('Information hiding (Parnas): keys never leave', 'Information hiding (Parnas): المفاتيح عمرها ما تخرج')],
          ],
        },
        {
          kind: 'diagram',
          id: 'case-ota',
          title: t('FleetLink containers: the car pulls, the pipeline gates', 'الـ containers بتاعة FleetLink: العربية بتسحب، والـ pipeline بيفلتر'),
          caption: t(
            'Releases pass five filters before reaching the origin and CDN. The orchestrator plans waves; the director hands each car its manifest. The car pulls manifests and bytes, and pushes telemetry over MQTT; analytics can **halt** a campaign.',
            'الإصدارات بتعدّي على خمس filters قبل ما توصل للـ origin والـ CDN. والـ orchestrator بيخطط الـ waves؛ والـ director بيدّي كل عربية الـ manifest بتاعها. والعربية بتسحب الـ manifests والـ bytes، وبتبعت telemetry على MQTT؛ والتحليلات تقدر **توقف** الـ campaign.',
          ),
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 2 · Decomposition',
      title: 'Check the decomposition: who owns each requirement?',
      task: t(
        'Build a **traceability matrix** for FR2 (publish campaign), FR3 (download & install), FR4 (rollback), FR5 (halt), QA2 (tamper-proof) and QA7 (audit). Which subsystem appears most, and is that a problem?',
        'اعمل **traceability matrix** لـ FR2 (نشر campaign)، وFR3 (تنزيل وتسطيب)، وFR4 (rollback)، وFR5 (إيقاف)، وQA2 (ضد التلاعب)، وQA7 (audit). أنهي subsystem بيظهر أكتر، وده مشكلة ولا لأ؟',
      ),
      answer: [
        {
          kind: 'table',
          headers: ['FR / QA', 'F1', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F10'],
          rows: [
            [t('FR2 Publish campaign'), t(''), t('●'), t('●'), t('○'), t('○'), t(''), t(''), t('○')],
            [t('FR3 Download & install'), t('●'), t(''), t('○'), t(''), t('●'), t(''), t(''), t('')],
            [t('FR4 Rollback'), t('●'), t(''), t(''), t('○'), t(''), t(''), t(''), t('')],
            [t('FR5 Halt'), t(''), t(''), t('●'), t(''), t(''), t('○'), t('●'), t('')],
            [t('QA2 Tamper-proof'), t('●'), t('●'), t(''), t(''), t(''), t(''), t(''), t('●')],
            [t('QA7 Audit'), t(''), t('○'), t('○'), t('●'), t(''), t(''), t(''), t('')],
          ],
        },
        {
          kind: 'callout',
          tone: 'insight',
          title: t('Reading the matrix', 'قراية الـ matrix'),
          body: t(
            'F1 (the car) is primary in three rows — on purpose, like Streamify’s heavy client: **the last line of defence must be on the car**, because the network and even the CDN may be hostile. FR5 needs F7 → F8 → F4: halting is a **data flow**, not a button.',
            'F1 (العربية) أساسية في تلات صفوف — وده مقصود، زي الـ client التقيل في Streamify: **آخر خط دفاع لازم يكون في العربية**، لأن الشبكة وحتى الـ CDN ممكن يكونوا عدائيين. وFR5 محتاج F7 ← F8 ← F4: الإيقاف **data flow**، مش زرار.',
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
        'List the main components on the car and in the cloud, with **provided** and **required** interfaces. Then list the **connectors** with their properties and the style they point to.',
        'اكتب أهم الـ components في العربية وفي السحابة، بالـ interfaces اللي **بتقدمها** واللي **محتاجاها**. وبعدين اكتب الـ **connectors** بخصايصها والـ style اللي بتشاور عليه.',
      ),
      hints: [t('Who starts each conversation — the car or the cloud? A sleeping car cannot answer a call.', 'مين بيبدأ كل محادثة — العربية ولا السحابة؟ العربية النايمة متقدرش ترد على مكالمة.')],
      answer: [
        {
          kind: 'table',
          caption: t('Components', 'الـ Components'),
          headers: ['Element', 'Responsibility', 'Provides', 'Requires'],
          rows: [
            [t('Update client (car)'), t('Polls for work, downloads chunks, reports results', 'بيسأل لو فيه شغل، وبينزّل chunks، وبيبلّغ بالنتايج'), t('—'), t('Director, CDN')],
            [t('Verifier (car)'), t('Checks signatures, expiry and hashes of metadata and images', 'بيتأكد من التوقيعات والصلاحية والـ hashes للـ metadata والـ images'), t('`verify(manifest, image)`'), t('Trusted root keys on board')],
            [t('Installer (car)'), t('Writes the inactive partition, switches boot, rolls back', 'بيكتب الـ partition اللي مش شغالة، وبيبدّل الـ boot، وبيرجع للقديم'), t('`install(image)` `switchBoot()` `rollback()`'), t('ECU adapters, safe-state monitor')],
            [t('ECU adapter (car)'), t('Flashes one supplier’s ECU through its protocol', 'بيعمل flash لـ ECU مورّد معين بالبروتوكول بتاعه'), t('`flash(ecu, image)`'), t('In-vehicle bus')],
            [t('Telemetry agent (car)'), t('Buffers and publishes messages', 'بيخزّن الرسايل مؤقتًا وينشرها'), t('`log(event)`'), t('Broker')],
            [t('Update director'), t('Builds a signed per-car manifest', 'بيبني manifest موقّع لكل عربية'), t('`getManifest(vin, versions)`'), t('Orchestrator, registry')],
            [t('Campaign orchestrator'), t('Targets cars, opens waves, halts', 'بيستهدف العربيات، وبيفتح waves، وبيوقف'), t('`createCampaign` `advanceWave` `halt`'), t('Registry, health analytics')],
            [t('Signing service'), t('Signs release metadata with role keys', 'بيوقّع الـ metadata بمفاتيح الأدوار'), t('`sign(metadata, role)`'), t('HSM')],
          ],
        },
        {
          kind: 'table',
          caption: t('Connectors', 'الـ Connectors'),
          headers: ['Connector', 'Between', 'Properties', 'Points to'],
          rows: [
            [t('HTTPS + mutual TLS poll'), t('Car → director'), t('Synchronous, **car-initiated (pull)**, idempotent', 'متزامن، **العربية هي اللي بتبدأ (pull)**، وidempotent'), t('Client-Server')],
            [t('HTTP range requests'), t('Car ↔ CDN'), t('Resumable, cacheable, content-addressed', 'تكمل من مكانها، وتتعمل cache، وبالـ hash'), t('Client-Server (+ CDN)')],
            [t('MQTT over TLS (QoS 1)'), t('Car → broker'), t('Async, at-least-once, persistent session, small messages', 'غير متزامن، at-least-once، وpersistent session، ورسايل صغيرة'), t('Messaging')],
            [t('Durable queues'), t('Pipeline stage → stage'), t('One-way, restartable', 'اتجاه واحد، ويتعاد تشغيله'), t('Pipe-and-Filter')],
            [t('In-vehicle bus (CAN / Ethernet, diagnostic protocol)'), t('Installer → ECUs'), t('Local, deterministic, slow', 'محلي، ومحدد، وبطيء'), t('Layered (bottom layer)')],
            [t('REST'), t('Console ↔ APIs'), t('Synchronous request/response', 'request/response متزامن'), t('Client-Server')],
          ],
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 3 · Elements',
      title: 'Data stores',
      task: t(
        'Choose stores for: update packages, vehicle registry, audit log, campaign state, telemetry, signing keys — and the data **on the car** itself.',
        'اختار stores لـ: packages التحديث، والـ vehicle registry، والـ audit log، وحالة الـ campaign، والـ telemetry، ومفاتيح التوقيع — والداتا **اللي في العربية** نفسها.',
      ),
      answer: [
        {
          kind: 'table',
          headers: ['Data', 'Characteristics', 'Store', 'Rationale'],
          rows: [
            [t('Update packages'), t('Huge, immutable, read by millions', 'ضخمة، ومبتتغيرش، وبيقراها ملايين'), t('Object storage + CDN, addressed by hash'), t('Cache anywhere; the hash proves integrity', 'تتعمل cache في أي حتة؛ والـ hash بيثبت السلامة')],
            [t('Vehicle registry'), t('Joins on configurations, must be exact', 'joins على التكوينات، ولازم تبقى دقيقة'), t('Relational DB'), t('Regulator queries across VIN ranges', 'استعلامات الجهات الرقابية على مجموعات VINs')],
            [t('Audit log'), t('Append-only, must not be altered', 'إضافة بس، وممنوع تتعدّل'), t('Hash-chained or write-once storage'), t('Tamper-evident record for C1', 'سجل بيكشف التلاعب لـ C1')],
            [t('Campaign state'), t('Waves, halts — must be consistent', 'waves، وإيقافات — لازم تبقى consistent'), t('Relational DB'), t('A halt must be seen by every director at once', 'الإيقاف لازم كل director يشوفه في نفس اللحظة')],
            [t('Telemetry'), t('Append-only, 2.7 TB/day', 'إضافة بس، 2.7 TB في اليوم'), t('Durable log → time-series DB (hot) + data lake (cold)'), t('Replay; fast recent queries; cheap history', 'replay؛ واستعلامات سريعة للحديث؛ وتاريخ رخيص')],
            [t('Signing keys'), t('Most sensitive data in the system', 'أخطر داتا في السيستم'), t('HSM; offline root keys'), t('Keys never leave the hardware', 'المفاتيح عمرها ما تخرج من الهاردوير')],
            [t('On the car'), t('Two copies of each image + a small queue', 'نسختين من كل image + queue صغيرة'), t('A/B partitions + local message buffer'), t('Rollback and store-and-forward', 'Rollback وstore-and-forward')],
          ],
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 3 · Elements',
      title: 'Key interaction: “a car receives and installs an update”',
      task: t(
        'Trace a car receiving an update, step by step. There is no millisecond budget here — so what **is** the budget? Mark each step sync or async. Then write the **derived constraints**.',
        'تتبّع عربية بتستلم تحديث، خطوة بخطوة. مفيش ميزانية milliseconds هنا — أمال **إيه** الميزانية؟ علّم كل خطوة sync ولا async. وبعدين اكتب الـ **derived constraints**.',
      ),
      hints: [t('The budget is **safety and time-to-complete**: driver downtime of a few minutes, completion within days.', 'الميزانية هي **الأمان ووقت الإنجاز**: تعطيل السواق كام دقيقة، والإنجاز في خلال أيام.')],
      answer: [
        {
          kind: 'flow',
          title: t('From poll to confirmed install', 'من السؤال لحد تأكيد التسطيب'),
          steps: [
            { icon: 'refresh', label: '① Poll', tone: 'blue', detail: t('On ignition, the update client calls the director with VIN + installed versions over mutual TLS.', 'مع تشغيل العربية، الـ update client بيكلّم الـ director بالـ VIN والإصدارات المتسطّبة على mutual TLS.') },
            { icon: 'target', label: '② Manifest', tone: 'violet', detail: t('Director asks the orchestrator if this VIN is in an open wave; returns a **signed** manifest (targets, sizes, hashes).', 'الـ director بيسأل الـ orchestrator لو الـ VIN ده في wave مفتوحة؛ وبيرجّع manifest **موقّع** (الأهداف، والأحجام، والـ hashes).') },
            { icon: 'shield', label: '③ Verify metadata', tone: 'rose', detail: t('Verifier checks signatures of several roles and expiry. Invalid → reject and report.', 'الـ verifier بيتأكد من توقيعات كذا دور ومن الصلاحية. لو مش سليم ← رفض وتبليغ.') },
            { icon: 'package', label: '④ Download', tone: 'teal', detail: t('Delta chunks from the CDN with range requests, in the background over many drives; Wi-Fi preferred.', 'chunks الـ delta من الـ CDN بـ range requests، في الخلفية على مشاوير كتير؛ والـ Wi-Fi مفضّل.') },
            { icon: 'check', label: '⑤ Verify image', tone: 'rose', detail: t('Full hash check before anything is written.', 'فحص hash كامل قبل ما أي حاجة تتكتب.') },
            { icon: 'layers', label: '⑥ Install to B', tone: 'violet', detail: t('Installer writes the inactive partition while the car keeps running on A.', 'الـ installer بيكتب الـ partition اللي مش شغالة والعربية لسه شغالة على A.') },
            { icon: 'car', label: '⑦ Safe switch', tone: 'amber', detail: t('Only when parked, battery OK and the driver agrees: reboot into B (~2 min). Health check; fail → back to A.', 'بس لما تبقى راكنة، والبطارية كويسة، والسواق موافق: boot على B (~2 دقيقة). Health check؛ لو فشل ← رجوع لـ A.') },
            { icon: 'megaphone', label: '⑧ Report', tone: 'lime', detail: t('Result to the registry (sync, retried, idempotent by VIN + campaign) and an install event on the bus (async) → failure rate → maybe **halt**.', 'النتيجة للـ registry (sync، بيتعاد، وidempotent بالـ VIN والـ campaign) وevent تسطيب على الـ bus (async) ← نسبة الفشل ← ممكن **إيقاف**.') },
          ],
        },
        {
          kind: 'table',
          caption: t('Derived constraints', 'الـ Derived constraints'),
          headers: ['#', 'Derived constraint', 'Protects'],
          rows: [
            [t('1'), t('Nothing is installed without verification **on the car**; the network and CDN are never trusted.', 'مفيش حاجة بتتسطّب من غير تحقق **في العربية**؛ والشبكة والـ CDN عمرهم ما بيتوثق فيهم.'), t('QA2')],
            [t('2'), t('Install never touches the running copy; the switch happens only in a safe state.', 'التسطيب عمره ما يلمس النسخة الشغالة؛ والتبديل بيحصل بس في حالة آمنة.'), t('QA1, C2')],
            [t('3'), t('The car always pulls; the cloud never needs a live connection to it.', 'العربية دايمًا بتسحب؛ والسحابة عمرها ما تحتاج اتصال لايف بيها.'), t('C4')],
            [t('4'), t('Every install result reaches the registry durably, at least once, de-duplicated by VIN + campaign.', 'كل نتيجة تسطيب بتوصل للـ registry بشكل durable، مرة على الأقل، ومن غير تكرار بالـ VIN والـ campaign.'), t('C1, QA7')],
            [t('5'), t('Halting is driven automatically by measured failure rates.', 'الإيقاف بيحصل أوتوماتيك على أساس نسب الفشل المقاسة.'), t('QA3')],
          ],
        },
      ],
    },

    part(t('Stage 4 · Styles', 'المرحلة 4 · الـ Styles')),
    {
      kind: 'practice',
      stage: 'Stage 4 · Styles',
      title: 'Style fit matrix',
      task: t(
        'Rate Client-Server, Layered, P2P, Pipe-and-Filter and Messaging for each subsystem (●●● · ●● · ● · ○ · ✕) and pick one. Give special attention to **P2P for distributing updates between cars** — would it help, as it once helped Streamify?',
        'قيّم Client-Server وLayered وP2P وPipe-and-Filter وMessaging لكل subsystem (●●● · ●● · ● · ○ · ✕) واختار واحد. وركّز بالذات على **الـ P2P لتوزيع التحديثات بين العربيات** — هيساعد، زي ما ساعد Streamify زمان؟',
      ),
      hints: [t('Streamify’s peers were awake desktops on free home upload. What are parked cars?', 'الـ peers في Streamify كانوا desktops صاحية على upload بيتي ببلاش. والعربيات الراكنة إيه وضعها؟')],
      answer: [
        {
          kind: 'table',
          headers: ['Subsystem', 'C-S', 'Layered', 'P2P', 'P&F', 'Msg', 'Chosen'],
          rows: [
            [t('F1 In-vehicle stack'), t('○'), t('●●●'), t('–'), t('–'), t('○'), t('Layered (apps · update agent · OS & middleware · ECU adapters)')],
            [t('F2, F4, F5, F9 Control'), t('●●●'), t('●●'), t('✕'), t('–'), t('○'), t('Client-Server, car pulls; Layered inside services')],
            [t('F3 Release pipeline'), t('–'), t('–'), t('–'), t('●●●'), t('●●'), t('Pipe-and-Filter with durable queues')],
            [t('F6 Distribution'), t('●●● (CDN)'), t('–'), t('● / ✕'), t('–'), t('–'), t('Client-Server via CDN')],
            [t('F7 Telemetry'), t('✕'), t('–'), t('–'), t('○'), t('●●●'), t('Messaging (MQTT pub/sub → log)')],
            [t('F8 Analytics'), t('–'), t('–'), t('–'), t('●●●'), t('●●'), t('Messaging in, P&F stream/batch out')],
          ],
        },
        {
          kind: 'versus',
          title: t('Distributing updates: car-to-car P2P vs CDN', 'توزيع التحديثات: P2P بين العربيات ضد CDN'),
          left: { title: 'Car-to-car P2P', icon: 'network', tone: 'rose' },
          right: { title: 'CDN (Client-Server)', icon: 'server', tone: 'teal' },
          rows: [
            { aspect: 'Availability of peers', left: t('Parked cars are **asleep** to save the battery.', 'العربيات الراكنة **نايمة** عشان البطارية.'), right: t('Edges are always on.', 'الـ edges شغالة على طول.') },
            { aspect: 'Cost', left: t('Both ends pay **cellular** data — no saving.', 'الطرفين بيدفعوا داتا **موبايل** — مفيش توفير.'), right: t('Deltas and Wi-Fi cut the bill.', 'الـ deltas والـ Wi-Fi بيقللوا الفاتورة.') },
            { aspect: 'Trust', left: t('Every peer is a possible attacker (signatures help, but attack surface grows).', 'كل peer ممكن يكون مهاجم (التوقيعات بتساعد، بس مساحة الهجوم بتكبر).'), right: t('Few, controlled sources; still verified on the car.', 'مصادر قليلة ومتحكم فيها؛ وبرضه بتتحقق في العربية.') },
            { aspect: 'Audit (C1)', left: t('Hard to prove who delivered what.', 'صعب تثبت مين وصّل إيه.'), right: t('Every download is logged.', 'كل تنزيل متسجل.') },
          ],
          verdict: t(
            'P2P is **rejected** for distribution. Streamify’s P2P worked because desktop peers were awake and their upload was free; none of that holds for cars. (A limited local exception — a dealer or depot cache on the same Wi-Fi — is still Client-Server.)',
            'الـ P2P **مرفوض** للتوزيع. الـ P2P في Streamify اشتغل لأن الـ peers كانوا desktops صاحية والـ upload بتاعهم ببلاش؛ ومفيش حاجة من دي بتنطبق على العربيات. (والاستثناء المحلي المحدود — cache عند التوكيل أو الجراج على نفس الـ Wi-Fi — هو برضه Client-Server.)',
          ),
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 4 · Styles',
      title: 'Architecture Decision Records',
      task: t(
        'Write **three ADRs**: (1) how the car installs safely, (2) how releases are built and signed, (3) how telemetry travels. Include rejected alternatives with reasons.',
        'اكتب **تلات ADRs**: (1) العربية بتسطّب بأمان إزاي، (2) الإصدارات بتتبني وبتتوقّع إزاي، (3) الـ telemetry بتتنقل إزاي. وحط البدائل المرفوضة بأسبابها.',
      ),
      answer: [
        {
          kind: 'cards',
          columns: 3,
          items: [
            {
              icon: 'layers',
              title: 'ADR-F1 · A/B images with automatic rollback',
              tag: 'ACCEPTED',
              tone: 'violet',
              body: t(
                '**Context**: QA1, C2, C3. **Decision**: each updatable ECU keeps two images; the new one is written to the inactive copy in the background; the switch happens at a parked restart; a failed health check boots the old copy. **Rejected**: in-place updates (a power cut can brick the ECU; 30+ min downtime); dealer-only updates (slow, costly, breaks QA6). **Consequences**: near-zero bricking, ~2 min downtime; doubles flash storage; legacy ECUs without A/B need a slower supervised path and smaller waves.',
                '**Context**: QA1، وC2، وC3. **Decision**: كل ECU بيتحدّث بيحتفظ بـ image اتنين؛ والجديدة بتتكتب على النسخة اللي مش شغالة في الخلفية؛ والتبديل بيحصل مع restart والعربية راكنة؛ ولو الـ health check فشل بيعمل boot على القديمة. **Rejected**: التحديث في نفس المكان (قطع الكهربا ممكن يعطّل الـ ECU؛ وتعطيل 30+ دقيقة)؛ والتحديث في التوكيل بس (بطيء، ومكلف، وبيكسر QA6). **Consequences**: تعطيل العربيات تقريبًا صفر، وتعطيل ~2 دقيقة؛ والـ flash storage بيتضاعف؛ والـ ECUs القديمة اللي من غير A/B محتاجة مسار أبطأ تحت إشراف وwaves أصغر.',
              ),
            },
            {
              icon: 'workflow',
              title: 'ADR-F2 · Gated release pipeline, multi-role signing',
              tag: 'ACCEPTED',
              tone: 'teal',
              body: t(
                '**Context**: QA2, C1, 15 suppliers, frequent releases. **Decision**: Pipe-and-Filter with durable queues: intake & validate → bill of materials + vulnerability scan → hardware-in-the-loop tests → delta per source version → approval (R156 record) → sign with separated role keys in an HSM → publish. **Rejected**: engineers upload straight to the CDN (no gates; one stolen key reaches the fleet); one monolithic release tool (a new scanner means redeploying everything). **Consequences**: auditable, extensible, each stage re-runs from its input; release takes hours to days — urgent patches use a priority lane, **not** a bypass.',
                '**Context**: QA2، وC1، و15 مورّد، وإصدارات كتير. **Decision**: Pipe-and-Filter بـ durable queues: intake & validate ← قائمة مكونات + vulnerability scan ← اختبارات hardware-in-the-loop ← delta لكل إصدار مصدر ← موافقة (سجل R156) ← توقيع بمفاتيح أدوار منفصلة في HSM ← نشر. **Rejected**: المهندسين يرفعوا على الـ CDN على طول (مفيش بوابات؛ ومفتاح مسروق واحد يوصل للأسطول)؛ أداة إصدار واحدة monolithic (scanner جديد يعني تنزّل كل حاجة من الأول). **Consequences**: قابل للـ audit، وبيتوسع، وكل مرحلة بتتعاد من الـ input بتاعها؛ والإصدار بياخد ساعات لأيام — والـ patches المستعجلة بتاخد حارة أولوية، **مش** طريق جانبي.',
              ),
            },
            {
              icon: 'megaphone',
              title: 'ADR-F3 · Telemetry over MQTT into a durable log',
              tag: 'ACCEPTED',
              tone: 'amber',
              body: t(
                '**Context**: 100 K msg/s, C4 (intermittent), QA5, many consumers (health, maintenance, insurance with consent). **Decision**: cars publish with MQTT QoS 1 to regional brokers, bridged into a partitioned log keyed by VIN; the car buffers while offline. **Rejected**: one REST POST per message (connection cost, battery, fails offline); cars writing to a database directly (security, coupling). **Consequences**: decoupled consumers, replay after bugs; duplicates → de-duplicate by message ID; ordering only per VIN.',
                '**Context**: 100 K msg/s، وC4 (متقطع)، وQA5، ومستهلكين كتير (الصحة، والصيانة، والتأمين بموافقة). **Decision**: العربيات بتنشر بـ MQTT QoS 1 على brokers إقليمية، متوصلة بـ log متقسم partitions بالـ VIN؛ والعربية بتخزّن وهي offline. **Rejected**: REST POST لكل رسالة (تكلفة اتصال، وبطارية، وبيفشل offline)؛ والعربيات تكتب في database مباشرة (أمان، وارتباط). **Consequences**: مستهلكين منفصلين، وreplay بعد الـ bugs؛ وفيه تكرار ← dedupe بالـ message ID؛ والترتيب مضمون لكل VIN بس.',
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
        'Name sensitivity points, trade-off points, at least three risks with mitigations, and a non-risk.',
        'سمّي sensitivity points، وtrade-off points، وعلى الأقل تلات risks بحلولها، وnon-risk.',
      ),
      answer: [
        {
          kind: 'table',
          caption: t('Sensitivity and trade-off points', 'الـ Sensitivity والـ trade-off points'),
          headers: ['Kind', 'Decision / parameter', 'Effect'],
          rows: [
            [t('Sensitivity'), t('Wave size and halt threshold', 'حجم الـ wave وحد الإيقاف'), t('Drives QA3 rollout safety and QA6 patch speed.', 'بيحرك أمان الـ rollout في QA3 وسرعة الـ patch في QA6.')],
            [t('Sensitivity'), t('Poll interval', 'الفترة بين كل سؤال'), t('Director load vs how fast an urgent patch is noticed.', 'الحمل على الـ director ضد سرعة ملاحظة patch مستعجل.')],
            [t('Trade-off'), t('A/B partitions', 'الـ A/B partitions'), t('Improves QA1 safety; costs hardware (double flash).', 'بيحسّن أمان QA1؛ وبيكلّف هاردوير (flash مضاعف).')],
            [t('Trade-off'), t('Staged waves', 'الـ waves على مراحل'), t('Improves safety; slows the security response (QA6).', 'بيحسّن الأمان؛ وبيبطّأ الرد الأمني (QA6).')],
            [t('Trade-off'), t('MQTT QoS 1', 'MQTT QoS 1'), t('No lost messages; duplicates require de-duplication.', 'مفيش رسايل بتضيع؛ بس التكرار محتاج dedupe.')],
          ],
        },
        {
          kind: 'table',
          caption: t('Risks and non-risks', 'المخاطر واللي مش مخاطر'),
          headers: ['Finding', 'At stake', 'Mitigation'],
          rows: [
            [t('Risk: a signing key is stolen', 'Risk: مفتاح توقيع اتسرق'), t('The whole fleet (QA2)', 'الأسطول كله (QA2)'), t('Offline root, separated roles, several signatures required, key rotation', 'root offline، وأدوار منفصلة، وكذا توقيع مطلوب، وتغيير المفاتيح')],
            [t('Risk: a supplier ECU cannot roll back', 'Risk: ECU مورّد مبيعرفش يرجع للقديم'), t('Bricking (QA1)', 'تعطيل العربيات (QA1)'), t('Supervised update path, tiny first waves, dealer recovery plan', 'مسار تحديث تحت إشراف، وwaves أولى صغيرة جدًا، وخطة استرجاع في التوكيل')],
            [t('Risk: cars offline for weeks miss a security patch', 'Risk: عربيات offline أسابيع بيفوتها patch أمني'), t('QA6, C1'), t('Registry flags them; owner notification; dealer update on next visit', 'الـ registry بيعلّم عليهم؛ وتنبيه للمالك؛ وتحديث في التوكيل في أول زيارة')],
            [t('Risk: a fleet-wide fault makes every car report at once', 'Risk: عطل في الأسطول كله بيخلّي كل العربيات تبلّغ في نفس الوقت'), t('Broker overload (QA5)', 'ضغط على الـ broker (QA5)'), t('Client back-off with jitter, autoscaled partitions', 'back-off بـ jitter من العربيات، وpartitions بـ autoscale')],
            [t('Non-risk: analytics batch jobs take hours', 'Non-risk: الـ batch jobs بتاخد ساعات'), t('None — wave halting uses the stream path', 'ولا حاجة — إيقاف الـ wave بيستخدم مسار الـ stream'), t('Not needed', 'مش محتاج')],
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
          myth: t('“OTA is just downloading a file.”', '“الـ OTA مجرد تنزيل ملف.”'),
          fact: t('It is a safety-critical distributed operation with verification, a safe switch, rollback and an audit trail.', 'دي عملية موزعة حرجة للأمان فيها تحقق، وتبديل آمن، وrollback، وaudit trail.'),
        },
        {
          myth: t('“HTTPS is enough security.”', '“الـ HTTPS كفاية للأمان.”'),
          fact: t('TLS protects one connection. A compromised server or CDN could still deliver malware — so the **car verifies signatures end to end**.', 'الـ TLS بيحمي اتصال واحد. سيرفر أو CDN مخترق ممكن برضه يوصّل malware — عشان كده **العربية بتتحقق من التوقيعات من الأول للآخر**.'),
        },
        {
          myth: t('“Push the update to all cars as soon as it is ready.”', '“ابعت التحديث لكل العربيات أول ما يجهز.”'),
          fact: t('Cars are asleep or offline, and a bad release must hit 1 % first. Cars **pull**, in **waves**, with automatic halt.', 'العربيات نايمة أو offline، والإصدار الوحش لازم يوصل لـ 1 % الأول. العربيات **بتسحب**، على **waves**، ومع إيقاف أوتوماتيك.'),
        },
        {
          myth: t('“Cars could share updates P2P, like Streamify did.”', '“العربيات ممكن تشارك التحديثات P2P، زي ما Streamify عمل.”'),
          fact: t('Asleep peers, paid data on both ends, more attack surface and weaker audit — the opposite of Streamify’s 2008 context.', 'peers نايمة، وداتا بفلوس على الطرفين، ومساحة هجوم أكبر، وaudit أضعف — عكس سياق Streamify في 2008.'),
        },
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: t('What is different from Streamify, and why', 'إيه المختلف عن Streamify، وليه'),
      body: t(
        'Streamify’s budget was **250 ms**; FleetLink’s is **days** — but with **zero tolerance** for bricking or tampering. So Pipe-and-Filter here is not only about throughput: its filters are **governance gates** (scan, test, approve, sign). The client is heavy again, for a new reason: the car is the **last line of defence**.',
        'ميزانية Streamify كانت **250 ms**؛ وميزانية FleetLink **أيام** — بس مع **صفر تسامح** في تعطيل العربيات أو التلاعب. فالـ Pipe-and-Filter هنا مش بس عشان الـ throughput: الـ filters بتاعته **بوابات رقابة** (scan، test، approve، sign). والـ client تقيل تاني، بس لسبب جديد: العربية هي **آخر خط دفاع**.',
      ),
    },
  ],
  keyTerms: [
    { term: 'OTA (over-the-air) update', definition: t('Updating a vehicle’s software remotely over its network connection instead of at a dealer.', 'تحديث سوفتوير العربية عن بعد عن طريق اتصالها بالشبكة بدل التوكيل.') },
    { term: 'ECU', definition: t('Electronic control unit: one of the many small computers in a car, each with its own software.', 'وحدة تحكم إلكترونية: واحد من الكمبيوترات الصغيرة الكتير في العربية، وكل واحد ليه السوفتوير بتاعه.') },
    { term: 'A/B partitions', definition: t('Two copies of the software: the new one is written to the inactive copy, and the car can boot back to the old one if it fails.', 'نسختين من السوفتوير: الجديدة بتتكتب على النسخة اللي مش شغالة، والعربية تقدر ترجع تعمل boot على القديمة لو فشلت.') },
    { term: 'Delta update', definition: t('Sending only the difference between the installed version and the new one.', 'إرسال الفرق بس بين الإصدار المتسطّب والجديد.') },
    { term: 'Staged rollout (waves)', definition: t('Releasing to a small share of the fleet first and widening only while failure rates stay below a threshold.', 'النشر لجزء صغير من الأسطول الأول والتوسيع بس طول ما نسب الفشل تحت حد معين.') },
    { term: 'Bricking', definition: t('An update failure that leaves a device unusable.', 'فشل تحديث بيخلّي الجهاز مش صالح للاستخدام.') },
    { term: 'R155 / R156', definition: t('UN vehicle regulations requiring a cyber-security management system and a software-update management system.', 'لوايح الأمم المتحدة للعربيات اللي بتطلب نظام إدارة أمن سيبراني ونظام إدارة تحديثات سوفتوير.') },
  ],
  recap: [
    t('FleetLink’s ASRs are about what must never happen — bricking, tampering, unchecked rollouts — not latency.', 'الـ ASRs بتاعة FleetLink عن اللي عمره ما يحصل — تعطيل العربيات، والتلاعب، والـ rollouts من غير رقابة — مش الـ latency.'),
    t('The car is a Layered stack with A/B images and its own verifier: the last line of defence.', 'العربية عبارة عن Layered stack فيه A/B images والـ verifier بتاعها: آخر خط دفاع.'),
    t('Releases flow through a gated Pipe-and-Filter: scan, test, delta, approve, sign, publish.', 'الإصدارات بتعدّي على Pipe-and-Filter فيه بوابات: scan، وtest، وdelta، وapprove، وsign، وpublish.'),
    t('Cars pull from a Client-Server control plane and CDN in waves that halt automatically; telemetry goes over MQTT (Messaging).', 'العربيات بتسحب من control plane Client-Server ومن CDN على waves بتقف أوتوماتيك؛ والـ telemetry بتمشي على MQTT (Messaging).'),
    t('P2P between cars is rejected: asleep peers, paid data on both ends, more attack surface.', 'الـ P2P بين العربيات مرفوض: peers نايمة، وداتا بفلوس على الطرفين، ومساحة هجوم أكبر.'),
  ],
}
