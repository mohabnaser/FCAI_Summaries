import type { Lesson } from '../../types'
import { part, t } from '../helpers'

/** Training case 1 — assignment option (a): a ride-hailing platform, worked through the four stages. */
export const rideHailing: Lesson = {
  id: 'w6-case-ridehailing',
  weekId: 'week-6',
  order: 10,
  title: 'Ride-Hailing Platform: Matching Riders and Drivers in Real Time',
  shortTitle: 'Ride-hailing',
  slides: [],
  track: 'training',
  minutes: 35,
  tldr: t(
    '**RideNow** is an Uber-style platform: a million drivers stream their GPS every few seconds, riders want a driver in seconds, and every trip ends with money changing hands. The answer mixes **Client-Server** for booking, matching and payments, **Messaging** for location and trip events, a **stream Pipe-and-Filter** for surge pricing, **Layered** code inside every unit — and **partitioning by city** everywhere. P2P is rejected.',
    '**RideNow** منصة زي Uber: مليون سوّاق بيبعتوا الـ GPS بتاعهم كل كام ثانية، والراكب عايز سوّاق في ثواني، وكل رحلة بتخلص بفلوس بتتنقل. والحل بيجمع **Client-Server** للحجز والـ matching والدفع، و**Messaging** لأحداث المكان والرحلة، و**stream Pipe-and-Filter** لتسعير الـ surge، وكود **Layered** جوّه كل وحدة — و**تقسيم بالمدينة** في كل حتة. والـ P2P مرفوض.',
  ),
  blocks: [
    {
      kind: 'lead',
      text: t(
        'This is take-home option **(a), ride-hailing**, worked as a full model answer with the same four stages used for Streamify. Do the assignment on your own first. Then open the answers one stage at a time and compare your reasoning, not just your boxes.',
        'دي الـ option **(a) بتاعة الـ assignment، الـ ride-hailing**، محلولة كـ model answer كامل بنفس الأربع مراحل اللي استخدمناها مع Streamify. اعمل الـ assignment لوحدك الأول. وبعدين افتح الإجابات مرحلة مرحلة وقارن طريقة تفكيرك، مش البوكسات وبس.',
      ),
    },
    {
      kind: 'callout',
      tone: 'note',
      title: t('How to use this case', 'تستخدم الـ case دي إزاي'),
      body: t(
        'Each **Your turn** card is one step of the method. Write your answer on paper, open a hint only if you are stuck, then reveal the model answer. A different answer can still be right — if you can trace it to a requirement and name its trade-off.',
        'كل كارت **Your turn** خطوة من الطريقة. اكتب إجابتك على ورقة، وافتح hint بس لو وقفت، وبعدين اكشف الـ model answer. ولو إجابتك مختلفة ممكن تبقى صح برضه — لو تقدر تربطها بمتطلب وتقول الـ trade-off بتاعها.',
      ),
    },

    part(t('The brief', 'المعطيات')),
    {
      kind: 'cards',
      title: t('What you are given', 'اللي معاك'),
      columns: 3,
      items: [
        { icon: 'car', title: 'The product', tone: 'blue', body: t('Riders request a trip in an app; the platform finds a nearby driver, shows the car moving on a map, prices the trip (with **surge** at busy times) and charges the card at the end.', 'الراكب بيطلب رحلة من الأبلكيشن؛ والمنصة بتلاقي سوّاق قريب، وبتوري العربية ماشية على الخريطة، وبتسعّر الرحلة (ومعاها **surge** في أوقات الزحمة) وبتخصم من الكارت في الآخر.') },
        { icon: 'map', title: 'Scale', tone: 'teal', tag: 'GIVEN', body: t('**400 cities** · 50 M monthly riders · **15 M trips/day** · peak = 3× the average trip rate.', '**400 مدينة** · 50 مليون راكب في الشهر · **15 مليون رحلة في اليوم** · وقت الذروة = 3 أضعاف متوسط معدل الرحلات.') },
        { icon: 'radar', title: 'Drivers', tone: 'violet', tag: 'GIVEN', body: t('**1 M drivers online at peak**, 400 K on average. Each driver app sends a GPS update **every 4 s**, about **200 bytes** each.', '**مليون سوّاق online وقت الذروة**، و400 ألف في المتوسط. وأبلكيشن كل سوّاق بيبعت تحديث GPS **كل 4 ثواني**، حوالي **200 byte** للتحديث.') },
        { icon: 'timer', title: 'Product promise', tone: 'amber', body: t('"A driver accepts within seconds, and the car on your map is where the car really is."', '"سوّاق يقبل في ثواني، والعربية اللي على خريطتك هي فعلًا مكان العربية."') },
        { icon: 'money', title: 'Money', tone: 'rose', body: t('Every trip is charged by card through an external **payment provider**; drivers are paid weekly. Card data is regulated (PCI-DSS).', 'كل رحلة بتتدفع بالكارت عن طريق **payment provider** خارجي؛ والسوّاقين بياخدوا فلوسهم كل أسبوع. وبيانات الكروت عليها قوانين (PCI-DSS).') },
        { icon: 'gavel', title: 'Rules', tone: 'lime', body: t('Each city has its own licences, airport pickup zones and data laws. Location is personal data.', 'كل مدينة ليها رخصها ومناطق الـ pickup في المطار وقوانين البيانات بتاعتها. والمكان بيانات شخصية.') },
      ],
    },

    part(t('Stage 1 · Requirements', 'المرحلة 1 · المتطلبات')),
    {
      kind: 'practice',
      stage: 'Stage 1 · Requirements',
      title: 'Business drivers and stakeholders',
      task: t(
        'Write 4 business drivers for RideNow, then list at least 5 stakeholders with their main concern. Find **two concerns that conflict**.',
        'اكتب 4 business drivers لـ RideNow، وبعدين اكتب 5 stakeholders على الأقل ومعاهم أهم حاجة تهمهم. ودوّر على **اتنين concerns بيتعارضوا**.',
      ),
      hints: [
        t('There are two sides of the market. Who else is affected by a trip besides the rider and the driver?', 'السوق ليه طرفين. مين تاني بيتأثر بالرحلة غير الراكب والسوّاق؟'),
        t('Think about what surge pricing does to riders versus drivers.', 'فكّر الـ surge pricing بيعمل إيه للراكب مقابل السوّاق.'),
      ],
      answer: [
        {
          kind: 'table',
          caption: t('Business drivers', 'الـ Business drivers'),
          headers: ['ID', 'Driver', 'Why it matters'],
          rows: [
            [t('BD1'), t('Fast, reliable pickup', 'Pickup سريع ومضمون'), t('Riders switch app if no car comes in minutes.', 'الراكب بيغيّر الأبلكيشن لو مفيش عربية جت في دقايق.')],
            [t('BD2'), t('Marketplace balance', 'توازن السوق'), t('Surge pricing pulls drivers to where demand is.', 'الـ surge بيشد السوّاقين للمكان اللي فيه طلب.')],
            [t('BD3'), t('Trust and safety', 'الثقة والأمان'), t('Shared trip, live tracking, verified drivers.', 'مشاركة الرحلة، تتبّع مباشر، سوّاقين متأكد منهم.')],
            [t('BD4'), t('Correct money', 'فلوس مظبوطة'), t('Every trip charged once and paid out correctly.', 'كل رحلة تتخصم مرة واحدة وتتصرف للسوّاق صح.')],
            [t('BD5'), t('Expand city by city', 'التوسع مدينة مدينة'), t('A new city should not need a redesign.', 'المدينة الجديدة متحتاجش إعادة تصميم.')],
          ],
        },
        {
          kind: 'table',
          caption: t('Stakeholders and concerns', 'الـ Stakeholders واهتماماتهم'),
          headers: ['Stakeholder', 'Primary concerns'],
          rows: [
            [t('Riders'), t('Short wait, accurate ETA, fair price, safety', 'انتظار قصير، ETA دقيق، سعر عادل، أمان')],
            [t('Drivers'), t('Steady trips, battery and data use, fast payout', 'رحلات مستمرة، البطارية والباقة، فلوس بسرعة')],
            [t('City regulators'), t('Licences, data residency, airport rules', 'الرخص، مكان تخزين البيانات، قواعد المطار')],
            [t('Finance'), t('No double charges, auditable ledger', 'مفيش خصم مرتين، دفتر حسابات يتراجع')],
            [t('Operations / SRE'), t('Availability per city, cost, observability', 'الـ availability لكل مدينة، التكلفة، المراقبة')],
            [t('Product squads'), t('Change pricing or matching without coordinating everyone', 'يغيّروا التسعير أو الـ matching من غير تنسيق مع الكل')],
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: t('Conflicts', 'التعارضات'),
          body: t(
            'Riders want **fresh positions** (frequent GPS updates); drivers want **battery and data** to last. Riders want **low prices**; drivers want **surge**. Finance wants **every payment confirmed** before the trip closes; riders want to **leave the car immediately**.',
            'الراكب عايز **أماكن محدّثة** (تحديثات GPS كتير)؛ والسوّاق عايز **البطارية والباقة** تقعد. الراكب عايز **سعر قليل**؛ والسوّاق عايز **surge**. والـ finance عايزين **كل دفعة تتأكد** قبل ما الرحلة تتقفل؛ والراكب عايز **ينزل من العربية على طول**.',
          ),
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 1 · Requirements',
      title: 'Functional requirements (MoSCoW)',
      task: t(
        'Write 8–10 functional requirements and mark each **Must / Should / Could**. Which ones will drive the architecture later?',
        'اكتب 8–10 functional requirements وعلّم كل واحد **Must / Should / Could**. أنهي منهم هيسوق الـ architecture بعدين؟',
      ),
      hints: [t('Follow one trip from the request to the receipt. Each step is a requirement.', 'امشي ورا رحلة واحدة من الطلب لحد الإيصال. كل خطوة متطلب.')],
      answer: [
        {
          kind: 'table',
          headers: ['ID', 'Requirement', 'Priority'],
          rows: [
            [t('FR1'), t('Riders and drivers register, log in and verify identity', 'الراكب والسوّاق يسجّلوا ويدخلوا ويتأكدوا من هويتهم'), t('Must')],
            [t('FR2'), t('A rider requests a trip with pickup and drop-off and sees a price first', 'الراكب يطلب رحلة بنقطة ركوب ونزول ويشوف السعر الأول'), t('Must')],
            [t('FR3'), t('The system matches the request to a nearby available driver who accepts', 'السيستم يوصّل الطلب بسوّاق قريب فاضي ويقبل'), t('Must')],
            [t('FR4'), t('Driver apps report location continuously while online', 'أبلكيشن السوّاق يبعت مكانه باستمرار وهو online'), t('Must')],
            [t('FR5'), t('The rider sees the driver moving and a live ETA', 'الراكب يشوف السوّاق ماشي و ETA مباشر'), t('Must')],
            [t('FR6'), t('The trip ends and the card is charged; a receipt is sent', 'الرحلة تخلص والكارت يتخصم منه ويتبعت إيصال'), t('Must')],
            [t('FR7'), t('Prices rise in busy areas (surge) and are shown before booking', 'الأسعار تزيد في المناطق الزحمة (surge) وتظهر قبل الحجز'), t('Should')],
            [t('FR8'), t('Drivers are paid out weekly with a statement', 'السوّاقين ياخدوا فلوسهم كل أسبوع مع كشف حساب'), t('Must')],
            [t('FR9'), t('Riders share a live trip link with a friend', 'الراكب يشارك لينك الرحلة المباشر مع صاحبه'), t('Should')],
            [t('FR10'), t('Scheduled rides booked days ahead', 'رحلات مجدولة قبلها بأيام'), t('Could')],
          ],
        },
        {
          kind: 'callout',
          tone: 'insight',
          title: t('Watch FR3, FR4 and FR6', 'خلّي بالك من FR3 وFR4 وFR6'),
          body: t(
            'They look like features, but each one pulls a different style: FR3 is a **latency** problem (Client-Server with an in-memory index), FR4 is a **write-throughput** problem (Messaging + streams), FR6 is a **correctness** problem (ACID and idempotency).',
            'شكلهم features، بس كل واحد بيشد style مختلف: FR3 مشكلة **latency** (Client-Server ومعاه index في الـ memory)، وFR4 مشكلة **write-throughput** (Messaging + streams)، وFR6 مشكلة **correctness** (ACID وidempotency).',
          ),
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 1 · Requirements',
      title: 'Six-part quality-attribute scenarios',
      task: t(
        'Write at least **five** QA scenarios in six-part form (source, stimulus, artifact, environment, response, response measure). Cover latency, freshness, scalability, availability and payment correctness.',
        'اكتب **خمس** QA scenarios على الأقل بالشكل اللي فيه ست أجزاء (source، stimulus، artifact، environment، response، response measure). غطّي الـ latency والـ freshness والـ scalability والـ availability وصحة الدفع.',
      ),
      hints: [
        t('"Fast matching" is not a scenario. Which number would you put on a dashboard?', '"Matching سريع" مش scenario. أنهي رقم هتحطه على الـ dashboard؟'),
        t('For payments, the measure is not time — it is how many times a rider can be charged for one trip.', 'في الدفع، المقياس مش الوقت — ده الراكب ممكن يتخصم منه كام مرة على رحلة واحدة.'),
      ],
      answer: [
        {
          kind: 'table',
          headers: ['ID', 'Quality', 'Scenario (source · stimulus · artifact · environment)', 'Response · measure'],
          rows: [
            [t('QA1'), t('Performance (matching)'), t('A rider requests a trip · dispatch path · normal load in a city', 'راكب بيطلب رحلة · مسار الـ dispatch · حمل عادي في المدينة'), t('First offer reaches a driver ≤ 2 s (p95)', 'أول عرض يوصل لسوّاق في ≤ 2 ثانية (p95)')],
            [t('QA2'), t('Freshness'), t('A driver moves · location path · normal mobile network', 'سوّاق بيتحرك · مسار المكان · شبكة موبايل عادية'), t('Rider map lags the real position ≤ 5 s (p95)', 'خريطة الراكب متأخرة عن المكان الحقيقي ≤ 5 ثواني (p95)')],
            [t('QA3'), t('Scalability'), t('New Year’s Eve: requests 3×, online drivers 2× · whole platform · peak', 'ليلة رأس السنة: الطلبات 3 أضعاف والسوّاقين 2 · المنصة كلها · ذروة'), t('QA1 still met; capacity added by adding city partitions, no redesign', 'QA1 لسه متحقق؛ والسعة بتزيد بإضافة partitions للمدن، من غير إعادة تصميم')],
            [t('QA4'), t('Availability'), t('One data-centre zone fails · trip services · peak', 'zone من الـ data centre وقعت · خدمات الرحلات · ذروة'), t('Trips in progress continue; new requests restored ≤ 1 min; 99.99 %/year', 'الرحلات الشغالة تكمّل؛ والطلبات الجديدة ترجع في ≤ دقيقة؛ 99.99 % في السنة')],
            [t('QA5'), t('Correctness (money)'), t('Rider app retries "pay" after a timeout · payment path · flaky network', 'أبلكيشن الراكب بيعيد "ادفع" بعد timeout · مسار الدفع · شبكة مش ثابتة'), t('Charged exactly once; 0 double charges per month', 'يتخصم مرة واحدة بالظبط؛ 0 خصم مكرر في الشهر')],
            [t('QA6'), t('Reliability (offline)'), t('Driver loses signal for 60 s mid-trip · driver app · tunnel', 'السوّاق فقد الشبكة 60 ثانية في نص الرحلة · أبلكيشن السوّاق · نفق'), t('Trip continues; buffered GPS synced on reconnect; fare uses the full route', 'الرحلة تكمّل؛ والـ GPS المتخزن يتبعت لما الشبكة ترجع؛ والأجرة بتتحسب بالطريق كله')],
            [t('QA7'), t('Modifiability'), t('Pricing squad changes the surge model · pricing pipeline · normal work', 'فريق التسعير بيغيّر موديل الـ surge · pipeline التسعير · شغل عادي'), t('Deployed alone in < 1 day; dispatch untouched', 'يتعمله deploy لوحده في أقل من يوم؛ والـ dispatch ميتلمسش')],
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: t('Notice QA2 versus QA5', 'لاحظ QA2 مقابل QA5'),
          body: t(
            'A lost GPS point is fine — a new one comes in 4 s. A lost or duplicated payment is never fine. The **same word "reliable" means opposite things** for the two data flows, so they will get different connectors.',
            'نقطة GPS ضاعت؟ عادي — هييجي غيرها بعد 4 ثواني. لكن دفعة ضاعت أو اتكررت؟ عمرها ما تبقى عادي. **نفس كلمة "reliable" معناها عكس بعض** في الاتنين، فهياخدوا connectors مختلفة.',
          ),
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 1 · Requirements',
      title: 'Constraints and their consequences',
      task: t(
        'List 4–5 constraints RideNow cannot negotiate, and for each one write the architectural consequence.',
        'اكتب 4–5 constraints مينفعش RideNow تتفاوض فيهم، وقدّام كل واحد اكتب النتيجة على الـ architecture.',
      ),
      hints: [t('Look at the brief: card data, city laws, phones, and the map you do not own.', 'بص على المعطيات: بيانات الكروت، قوانين المدن، الموبايلات، والخريطة اللي مش بتاعتك.')],
      answer: [
        {
          kind: 'table',
          headers: ['ID', 'Constraint', 'Architectural consequence'],
          rows: [
            [t('C1'), t('PCI-DSS: card numbers must not be stored by RideNow', 'PCI-DSS: RideNow ممنوع تخزّن أرقام الكروت'), t('Tokenise through the payment provider; Payments is a small, isolated service', 'Tokenisation عن طريق الـ payment provider؛ والـ Payments خدمة صغيرة ومعزولة')],
            [t('C2'), t('City rules and data residency differ per country', 'قواعد المدن ومكان البيانات بيختلفوا من بلد لبلد'), t('Partition by city/region; rules as configuration per city', 'تقسيم بالمدينة/المنطقة؛ والقواعد configuration لكل مدينة')],
            [t('C3'), t('Phones: battery, data plans, tunnels and dead zones', 'الموبايلات: بطارية، باقات، أنفاق ومناطق من غير شبكة'), t('Small batched updates, on-device buffering, persistent connection instead of polling', 'تحديثات صغيرة متجمّعة، تخزين على الجهاز، و connection دايم بدل الـ polling')],
            [t('C4'), t('Maps and routing come from a third-party provider', 'الخرايط والـ routing من provider خارجي'), t('Hide it behind an ETA interface (information hiding); have a fallback estimate', 'خبّيه ورا ETA interface (information hiding)؛ ويبقى فيه تقدير احتياطي')],
            [t('C5'), t('Location is personal data (GDPR-style)', 'المكان بيانات شخصية (زي GDPR)'), t('Retention limits on history; exact positions shown only to the matched pair during a trip', 'حد لمدة تخزين الـ history؛ والمكان الدقيق يظهر بس للراكب والسوّاق بتوع الرحلة')],
          ],
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 1 · Requirements',
      title: 'Back-of-the-envelope estimation',
      task: t(
        'Using the brief, estimate: peak location updates per second, location ingress bandwidth, location history per day, average and peak trip requests per second. Then say **what kind of problem** each number reveals.',
        'من المعطيات، قدّر: تحديثات المكان في الثانية وقت الذروة، والـ bandwidth الداخل للمكان، وحجم الـ history في اليوم، ومتوسط وذروة طلبات الرحلات في الثانية. وبعدين قول كل رقم بيكشف **نوع مشكلة إيه**.',
      ),
      hints: [
        t('One day ≈ 86 400 s ≈ 10⁵ s is close enough for the trip rate.', 'اليوم ≈ 86 400 ثانية ≈ 10⁵ ثانية، وده كفاية لمعدل الرحلات.'),
        t('Compare the location rate with the trip rate. Which one is a thousand times bigger?', 'قارن معدل المكان بمعدل الرحلات. أنهي واحد أكبر بألف مرة؟'),
      ],
      answer: [
        {
          kind: 'table',
          headers: ['Quantity', 'Calculation', 'Result'],
          rows: [
            [t('Peak location updates'), t('1 M drivers ÷ 4 s'), t('**250 K updates/s**')],
            [t('Location ingress'), t('250 K × 200 B = 50 MB/s'), t('≈ **400 Mbps**')],
            [t('Average updates'), t('400 K drivers ÷ 4 s'), t('100 K updates/s')],
            [t('Location history / day'), t('100 K × 86 400 × 200 B'), t('≈ **1.7 TB/day**')],
            [t('Average trip requests'), t('15 M ÷ 86 400'), t('≈ 175 /s')],
            [t('Peak trip requests'), t('175 × 3'), t('≈ **520 /s**')],
          ],
        },
        {
          kind: 'table',
          caption: t('From numbers to decisions', 'من الأرقام للقرارات'),
          headers: ['Number', 'What kind of problem?', 'Architectural response', 'Style'],
          rows: [
            [t('250 K updates/s'), t('A **write-throughput** problem: too many tiny writes for request/response into a database', 'مشكلة **write-throughput**: كتابات صغيرة كتير جدًا على request/response في database'), t('Persistent connections, partitioned topics, keep only the latest position in memory', 'Connections دايمة، topics متقسمة، ونحتفظ بآخر مكان بس في الـ memory'), t('Messaging + stream Pipe-and-Filter')],
            [t('≈ 520 requests/s'), t('A **latency** problem, not a throughput one — small rate, but each must be answered in ≤ 2 s', 'مشكلة **latency** مش throughput — معدل صغير، بس كل طلب لازم يترد عليه في ≤ 2 ثانية'), t('Synchronous matching against an in-memory geo index, partitioned by city', 'Matching متزامن على geo index في الـ memory، متقسم بالمدينة'), t('Client-Server')],
            [t('≈ 520 payments/s'), t('A **correctness** problem: low volume, zero tolerance', 'مشكلة **correctness**: حجم قليل، وصفر تسامح'), t('ACID ledger, idempotency keys', 'Ledger بـ ACID، و idempotency keys'), t('Client-Server (+ Layered)')],
            [t('1.7 TB/day'), t('An **append-only analytics** problem', 'مشكلة **analytics على بيانات بتتزود بس**'), t('Log → data lake, batch jobs for ETA models and fraud', 'Log ← data lake، و batch jobs لموديلات الـ ETA والاحتيال'), t('Pipe-and-Filter (batch)')],
          ],
        },
        {
          kind: 'callout',
          tone: 'insight',
          title: t('Compare with Streamify', 'قارن بـ Streamify'),
          body: t(
            'Streamify’s scary number was **egress** (2.4 Tbps out to listeners). RideNow’s is **ingress** — 250 K small writes per second coming in. Same method, opposite direction, so a different answer.',
            'الرقم المخيف في Streamify كان الـ **egress** (2.4 Tbps طالعين للمستمعين). وفي RideNow هو الـ **ingress** — 250 ألف كتابة صغيرة في الثانية داخلين. نفس الطريقة، عكس الاتجاه، فالإجابة مختلفة.',
          ),
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 1 · Requirements',
      title: 'Utility tree: which requirements are ASRs?',
      task: t(
        'Rate each QA scenario by **business importance** and **technical difficulty** (H/M/L). Which ones are your Architecturally Significant Requirements?',
        'قيّم كل QA scenario بـ **أهميته للبيزنس** و**صعوبته التقنية** (H/M/L). أنهي منهم الـ Architecturally Significant Requirements بتاعتك؟',
      ),
      hints: [t('An ASR is both valuable and hard. Something critical but solved by a standard technique is (H, L).', 'الـ ASR بيبقى مهم وصعب في نفس الوقت. حاجة critical بس ليها حل معروف بتبقى (H, L).')],
      answer: [
        {
          kind: 'table',
          headers: ['Scenario', 'Importance', 'Difficulty', 'Verdict'],
          rows: [
            [t('QA1 matching ≤ 2 s'), t('H'), t('H'), t('**ASR** — design first', '**ASR** — يتصمم الأول')],
            [t('QA2 freshness ≤ 5 s'), t('H'), t('H'), t('**ASR**')],
            [t('QA3 3× peak'), t('H'), t('H'), t('**ASR**')],
            [t('QA5 charge exactly once'), t('H'), t('M'), t('**ASR** (money + C1)')],
            [t('QA4 zone failure'), t('H'), t('M'), t('Important, handled by replication per city', 'مهم، وبيتحل بالـ replication لكل مدينة')],
            [t('QA7 surge changes'), t('M'), t('M'), t('Shapes the decomposition, not a top ASR', 'بيأثر على التقسيم، بس مش ASR في الأول')],
            [t('QA6 offline 60 s'), t('M'), t('L'), t('Known tactic: buffer on device', 'Tactic معروف: تخزين على الجهاز')],
          ],
        },
        {
          kind: 'memorize',
          label: 'RideNow ASRs',
          text: 'QA1 matching latency · QA2 location freshness · QA3 peak scalability · QA5 exactly-once charging · C1 PCI and C2 per-city rules.',
        },
      ],
    },

    part(t('Stage 2 · Decomposition', 'المرحلة 2 · التقسيم')),
    {
      kind: 'practice',
      stage: 'Stage 2 · Decomposition',
      title: 'First-level subsystems, each with its criterion',
      task: t(
        'Split RideNow into 10–12 subsystems. For each one write its responsibility, its dominant QA and **the criterion that justifies the split** (bounded context, information hiding, different QA profile, rate of change / team, data gravity).',
        'قسّم RideNow لـ 10–12 subsystem. لكل واحد اكتب مسؤوليته، والـ QA الغالب عليه، و**المعيار اللي بيبرر الفصل** (bounded context، information hiding، QA profile مختلف، معدل التغيير / الفريق، data gravity).',
      ),
      hints: [
        t('Location ingest and payments both handle "updates" — but compare their QA profiles.', 'استقبال المكان والدفع الاتنين بيتعاملوا مع "تحديثات" — بس قارن الـ QA profile بتاعهم.'),
        t('Who changes the surge model, and how often?', 'مين بيغيّر موديل الـ surge، وكل قد إيه؟'),
      ],
      answer: [
        {
          kind: 'table',
          headers: ['#', 'Subsystem', 'Responsibility', 'Dominant QA', 'Criterion'],
          rows: [
            [t('S1'), t('Rider app'), t('Request, map, ETA, payment UI', 'الطلب، الخريطة، الـ ETA، شاشة الدفع'), t('Usability, latency'), t('Different platform and team', 'Platform وفريق مختلفين')],
            [t('S2'), t('Driver app'), t('Offers, navigation, GPS reporting with buffer', 'العروض، الملاحة، إرسال الـ GPS مع buffer'), t('Battery, reliability'), t('Different QA profile (C3)', 'QA profile مختلف (C3)')],
            [t('S3'), t('API gateway + driver gateway'), t('Auth, routing, persistent driver connections', 'Auth، routing، connections السوّاقين الدايمة'), t('Security, availability'), t('Information hiding of protocols', 'Information hiding للـ protocols')],
            [t('S4'), t('Identity & accounts'), t('Riders, drivers, documents', 'الركاب، السوّاقين، الأوراق'), t('Security'), t('Bounded context')],
            [t('S5'), t('Location service'), t('Ingest positions, keep the geo index', 'استقبال الأماكن، والاحتفاظ بالـ geo index'), t('Throughput, freshness'), t('Different QA profile', 'QA profile مختلف')],
            [t('S6'), t('Matching / dispatch'), t('Pick the best driver, send offers', 'اختيار أحسن سوّاق، وإرسال العروض'), t('Latency'), t('Rate of change (matching squad)', 'معدل التغيير (فريق الـ matching)')],
            [t('S7'), t('Pricing & surge'), t('Quotes, surge multiplier per area', 'عروض الأسعار، ومعامل الـ surge لكل منطقة'), t('Modifiability'), t('Rate of change (pricing squad, QA7)', 'معدل التغيير (فريق التسعير، QA7)')],
            [t('S8'), t('Trip management'), t('Trip state machine: requested → accepted → on trip → completed', 'الـ state machine بتاعة الرحلة: requested ← accepted ← on trip ← completed'), t('Consistency, availability'), t('Bounded context')],
            [t('S9'), t('Payments & payouts'), t('Charges, ledger, weekly payouts', 'الخصم، الـ ledger، والصرف الأسبوعي'), t('Correctness, security'), t('Bounded context + C1', 'Bounded context + C1')],
            [t('S10'), t('Event bus'), t('Durable, partitioned topics for locations and trip events', 'Topics متقسمة ومتخزنة لأحداث المكان والرحلات'), t('Scalability, decoupling'), t('Different QA profile', 'QA profile مختلف')],
            [t('S11'), t('Data platform'), t('History, ETA models, fraud, reports', 'الـ history، موديلات الـ ETA، الاحتيال، التقارير'), t('Throughput'), t('Data gravity', 'Data gravity')],
            [t('S12'), t('Notifications'), t('Push, SMS, email receipts', 'Push و SMS وإيصالات بالإيميل'), t('Reliability'), t('Information hiding of channels', 'Information hiding للقنوات')],
          ],
        },
        {
          kind: 'diagram',
          id: 'case-ridehailing',
          title: t('RideNow containers and connectors', 'الـ containers والـ connectors في RideNow'),
          caption: t(
            'Three paths: **booking and money** go through the gateway synchronously, **positions** stream from drivers into the bus, and **trip events** fan out to surge, analytics and notifications.',
            'تلات مسارات: **الحجز والفلوس** بيعدّوا على الـ gateway بشكل متزامن، و**الأماكن** بتتدفق من السوّاقين للـ bus، و**أحداث الرحلة** بتتوزع على الـ surge والـ analytics والـ notifications.',
          ),
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 2 · Decomposition',
      title: 'Traceability check',
      task: t(
        'Build a small traceability matrix for FR3 (match), FR4 (report location), FR6 (charge), QA1, QA2 and QA5. Is any requirement unowned? Is any subsystem doing too much?',
        'اعمل traceability matrix صغيرة لـ FR3 (الـ match)، وFR4 (إرسال المكان)، وFR6 (الخصم)، وQA1، وQA2، وQA5. فيه متطلب ملوش صاحب؟ فيه subsystem شايل أكتر من طاقته؟',
      ),
      answer: [
        {
          kind: 'table',
          caption: t('● = primary · ○ = contributes', '● = مسؤول أساسي · ○ = بيساهم'),
          headers: ['Req', 'S1', 'S2', 'S3', 'S5', 'S6', 'S7', 'S8', 'S9', 'S10'],
          rows: [
            [t('FR3 match'), t('○'), t('●'), t('○'), t('●'), t('●'), t('○'), t('●'), t(''), t('')],
            [t('FR4 location'), t(''), t('●'), t('●'), t('●'), t(''), t(''), t(''), t(''), t('●')],
            [t('FR6 charge'), t('●'), t(''), t('○'), t(''), t(''), t('○'), t('●'), t('●'), t('○')],
            [t('QA1 ≤ 2 s'), t(''), t('○'), t('○'), t('●'), t('●'), t(''), t('○'), t(''), t('')],
            [t('QA2 ≤ 5 s'), t('○'), t('●'), t('●'), t('●'), t(''), t(''), t(''), t(''), t('●')],
            [t('QA5 once'), t('○'), t(''), t(''), t(''), t(''), t(''), t('○'), t('●'), t('')],
          ],
        },
        {
          kind: 'callout',
          tone: 'insight',
          title: t('What the matrix says', 'الـ matrix بتقول إيه'),
          body: t(
            'Every row has an owner. **S5 Location** appears in four of six rows — fine, because it is one focused job (positions), but it is the first place to partition and monitor. **QA5 lives almost only in S9**, which is exactly what you want for money: one small, auditable place.',
            'كل صف ليه صاحب. **S5 Location** ظاهر في 4 من 6 صفوف — ده تمام لأنه شغلانة واحدة مركّزة (الأماكن)، بس هو أول حتة تتقسم وتتراقب. و**QA5 عايش تقريبًا في S9 بس**، وده بالظبط اللي انت عايزه في الفلوس: مكان واحد صغير يتراجع.',
          ),
        },
      ],
    },

    part(t('Stage 3 · Architectural elements', 'المرحلة 3 · العناصر')),
    {
      kind: 'practice',
      stage: 'Stage 3 · Elements',
      title: 'Component and connector catalog',
      task: t(
        'List the key components with their provided and required interfaces. Then list the connectors with their properties (sync/async, durable or not, direction).',
        'اكتب أهم الـ components ومعاها الـ provided والـ required interfaces. وبعدين اكتب الـ connectors وخصائصها (sync/async، متخزنة ولا لأ، الاتجاه).',
      ),
      hints: [t('Ask for each connector: if one message is lost, what breaks?', 'اسأل عن كل connector: لو رسالة واحدة ضاعت، إيه اللي هيبوظ؟')],
      answer: [
        {
          kind: 'table',
          caption: t('Components', 'الـ Components'),
          headers: ['Element', 'Responsibility', 'Provided', 'Required'],
          rows: [
            [t('Location Reporter (driver app)'), t('Samples GPS, batches, buffers offline', 'بياخد الـ GPS، يجمّعه، ويخزّنه لو مفيش شبكة'), t('report(position)'), t('Driver gateway')],
            [t('Location Ingestor'), t('Validates and publishes positions to the city topic', 'بيتأكد من الأماكن وينشرها على topic المدينة'), t('ingest(driverId, lat, lng, ts)'), t('Event bus')],
            [t('Geo Index'), t('Latest position of each available driver, by geo cell', 'آخر مكان لكل سوّاق فاضي، متقسم بـ geo cells'), t('nearby(cell, radius)'), t('Location topic')],
            [t('Matcher'), t('Ranks candidates by ETA, sends offers', 'بيرتب المرشحين بالـ ETA ويبعت العروض'), t('match(request)'), t('Geo Index, ETA, Trip')],
            [t('Trip Service'), t('State machine with conditional transitions', 'State machine وانتقالات مشروطة'), t('create(), transition(tripId, event)'), t('Trip store, bus')],
            [t('Payment Service'), t('Charges once per trip, writes the ledger', 'بيخصم مرة واحدة لكل رحلة ويكتب الـ ledger'), t('charge(tripId, idempotencyKey)'), t('Ledger DB, card provider')],
            [t('Surge Calculator'), t('Demand/supply per cell per minute', 'الطلب/العرض لكل cell كل دقيقة'), t('multiplier(cell)'), t('Location + request topics')],
          ],
        },
        {
          kind: 'table',
          caption: t('Connectors', 'الـ Connectors'),
          headers: ['Connector', 'Between', 'Properties', 'Points to'],
          rows: [
            [t('HTTPS / gRPC'), t('Apps ↔ gateway ↔ services'), t('Sync request/response, idempotent retries', 'Request/response متزامن، وإعادة آمنة'), t('Client-Server')],
            [t('Persistent connection (WebSocket / MQTT)'), t('Driver app ↔ driver gateway'), t('Two-way, long-lived, small frames, no polling', 'في الاتجاهين، عايش فترة طويلة، رسايل صغيرة، من غير polling'), t('Server push')],
            [t('Location topic'), t('Ingestor → Geo Index, Surge, history'), t('Async, partitioned by city, **at-most-once is acceptable**', 'Async، متقسم بالمدينة، و**at-most-once مقبول**'), t('Messaging')],
            [t('Trip-event topic'), t('Trip → notifications, data platform, payouts'), t('Async, durable, at-least-once + dedupe by event ID', 'Async، متخزن، at-least-once + dedupe بالـ event ID'), t('Messaging')],
            [t('Stream pipes'), t('Window → aggregate → multiplier'), t('Unidirectional, composable', 'في اتجاه واحد، وتتركّب'), t('Pipe-and-Filter')],
            [t('Webhook'), t('Card provider → Payments'), t('Async callback, must be verified and idempotent', 'Callback غير متزامن، لازم يتأكد منه ويبقى idempotent'), t('—')],
          ],
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 3 · Elements',
      title: 'Data stores (polyglot persistence)',
      task: t(
        'Choose a store for each kind of data: latest driver positions, location history, trips, the payment ledger, accounts, surge multipliers. Justify each from the data’s characteristics.',
        'اختار store لكل نوع داتا: آخر أماكن السوّاقين، وتاريخ الأماكن، والرحلات، والـ ledger بتاع الدفع، والحسابات، ومعاملات الـ surge. برّر كل اختيار من طبيعة الداتا.',
      ),
      answer: [
        {
          kind: 'table',
          headers: ['Data', 'Characteristics', 'Store', 'Rationale'],
          rows: [
            [t('Latest positions'), t('Overwritten every 4 s, only "now" matters', 'بيتكتب عليه كل 4 ثواني، والمهم "دلوقتي" بس'), t('In-memory geo index, sharded by cell, TTL', 'Geo index في الـ memory، متقسم بالـ cell، وبـ TTL'), t('Nearby queries in milliseconds; stale entries expire', 'Queries "القريبين" في milliseconds؛ والقديم بيتمسح لوحده')],
            [t('Location history'), t('Append-only, 1.7 TB/day', 'بيتزود بس، 1.7 TB في اليوم'), t('Log → columnar data lake', 'Log ← data lake عمودي'), t('Cheap, batch analytics, retention limits (C5)', 'رخيص، analytics بالـ batch، وحدود للتخزين (C5)')],
            [t('Trips'), t('One record per trip, state transitions must not race', 'سجل لكل رحلة، والانتقالات مينفعش تتسابق'), t('Partitioned store with conditional writes (per city)', 'Store متقسم بـ conditional writes (لكل مدينة)'), t('"Only one driver can accept" = compare-and-set', '"سوّاق واحد بس يقبل" = compare-and-set')],
            [t('Payment ledger'), t('Money, auditable, never lost', 'فلوس، تتراجع، ومتضيعش أبدًا'), t('Relational DB, double-entry', 'Relational DB، double-entry'), t('ACID transactions (QA5)', 'ACID transactions (QA5)')],
            [t('Accounts'), t('Moderate size, strong consistency', 'حجم متوسط، consistency قوية'), t('Relational DB', 'Relational DB'), t('Simple, transactional', 'بسيط و transactional')],
            [t('Surge multipliers'), t('Recomputed each minute, read on every quote', 'بيتحسب كل دقيقة، وبيتقري مع كل عرض سعر'), t('Cache with short TTL', 'Cache بـ TTL قصير'), t('Fast reads; falls back to 1.0× if stale', 'قراءة سريعة؛ ولو قديم يرجع لـ 1.0×')],
          ],
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 3 · Elements',
      title: 'Key interaction: "rider presses Request"',
      task: t(
        'Trace what happens from the tap to the driver accepting. Number the steps, mark each one **sync or async**, and fit the first offer into a **2-second budget**. Then write 3–4 derived constraints.',
        'تتبّع اللي بيحصل من الضغطة لحد ما السوّاق يقبل. رقّم الخطوات، وعلّم كل واحدة **sync ولا async**، وخلّي أول عرض يدخل في **ميزانية ثانيتين**. وبعدين اكتب 3–4 derived constraints.',
      ),
      hints: [
        t('Where could two drivers accept the same trip at once? What prevents it?', 'فين ممكن سوّاقين يقبلوا نفس الرحلة في نفس اللحظة؟ إيه اللي يمنع ده؟'),
        t('Which steps must the rider wait for, and which can happen later?', 'أنهي خطوات الراكب لازم يستناها، وأنهي ممكن تحصل بعدين؟'),
      ],
      answer: [
        {
          kind: 'flow',
          title: t('Request → offer → accept', 'طلب ← عرض ← قبول'),
          steps: [
            { icon: 'user', label: '① Request (sync)', tone: 'blue', detail: t('Rider app → gateway with pickup, drop-off and the quote ID it already showed.', 'أبلكيشن الراكب ← الـ gateway بنقطة الركوب والنزول ورقم عرض السعر اللي ظهر.') },
            { icon: 'database', label: '② Create trip (sync)', tone: 'violet', detail: t('Trip Service stores REQUESTED in the city partition (~20 ms).', 'الـ Trip Service بتخزن REQUESTED في partition المدينة (~20 ms).') },
            { icon: 'radar', label: '③ Nearby (sync)', tone: 'teal', detail: t('Matcher asks the geo index for free drivers in this cell and its neighbours (~10 ms).', 'الـ Matcher بيسأل الـ geo index عن السوّاقين الفاضيين في الـ cell دي واللي جنبها (~10 ms).') },
            { icon: 'route', label: '④ Rank by ETA (sync)', tone: 'teal', detail: t('ETA for the top candidates from the maps interface, cached road graph (~150 ms).', 'الـ ETA لأحسن المرشحين من الـ maps interface، و road graph متخزن (~150 ms).') },
            { icon: 'megaphone', label: '⑤ Offer (push)', tone: 'amber', detail: t('Offer pushed to the best driver over the persistent connection (~300 ms on mobile). Total ≈ 0.5 s — well inside 2 s.', 'العرض بيتبعت لأحسن سوّاق على الـ connection الدايم (~300 ms على الموبايل). المجموع ≈ 0.5 ثانية — جوه الثانيتين بكتير.') },
            { icon: 'check', label: '⑥ Accept (sync, conditional)', tone: 'lime', detail: t('`transition(trip, ACCEPT, driver)` succeeds only if the trip is still REQUESTED — one winner.', '`transition(trip, ACCEPT, driver)` بتنجح بس لو الرحلة لسه REQUESTED — فايز واحد بس.') },
            { icon: 'activity', label: '⑦ TripAccepted (async)', tone: 'rose', detail: t('Published to the bus → rider push, analytics, fraud checks. Never blocks steps ①–⑥.', 'بيتنشر على الـ bus ← push للراكب، و analytics، وفحص احتيال. ومبيوقفش الخطوات ①–⑥ أبدًا.') },
          ],
        },
        {
          kind: 'list',
          title: t('Derived constraints', 'الـ Derived constraints'),
          ordered: true,
          items: [
            t('The dispatch path reads **only in-memory state** in the same city partition — never location history, never another region.', 'مسار الـ dispatch بيقرا **من الـ memory بس** في نفس partition المدينة — عمره ما يقرا الـ history، ولا منطقة تانية.'),
            t('Trip state changes are **conditional (compare-and-set)**, so a trip can never have two drivers.', 'تغييرات حالة الرحلة **مشروطة (compare-and-set)**، فالرحلة عمرها ما يبقى ليها سوّاقين.'),
            t('Charging uses an **idempotency key per trip**; retries are safe.', 'الخصم بيستخدم **idempotency key لكل رحلة**؛ والإعادة آمنة.'),
            t('Analytics, notifications and fraud **consume events**; nothing on the request path waits for them.', 'الـ Analytics والـ notifications والاحتيال **بيستهلكوا events**؛ ومفيش حاجة في مسار الطلب بتستناهم.'),
          ],
        },
      ],
    },

    part(t('Stage 4 · Style selection', 'المرحلة 4 · اختيار الـ styles')),
    {
      kind: 'practice',
      stage: 'Stage 4 · Styles',
      title: 'Style fit matrix',
      task: t(
        'For each subsystem group, rate Client-Server, Layered, P2P, Pipe-and-Filter and Messaging (●●● strong · ●● good · ● possible · ○ supporting · ✕ poor) and pick a style.',
        'لكل مجموعة subsystems، قيّم Client-Server وLayered وP2P وPipe-and-Filter وMessaging (●●● قوي · ●● كويس · ● ممكن · ○ مساعد · ✕ ضعيف) واختار style.',
      ),
      hints: [t('Drivers’ phones are near each other — does that make P2P a good fit? Think about trust and pricing.', 'موبايلات السوّاقين قريبة من بعض — هل ده بيخلي الـ P2P مناسب؟ فكّر في الثقة والتسعير.')],
      answer: [
        {
          kind: 'table',
          caption: t('●●● strong · ●● good · ● possible · ○ supporting · ✕ poor', '●●● قوي · ●● كويس · ● ممكن · ○ مساعد · ✕ ضعيف'),
          headers: ['Subsystem', 'Dominant QAs', 'C-S', 'Layered', 'P2P', 'P&F', 'Msg', 'Chosen'],
          rows: [
            [t('S1–S2 apps (inside)'), t('Portability, modifiability'), t('–'), t('●●●'), t('–'), t('○'), t('○'), t('Layered')],
            [t('S4, S6, S8 booking, matching, trips'), t('Latency, consistency'), t('●●●'), t('●●'), t('✕'), t('✕'), t('○'), t('Client-Server (Layered inside)')],
            [t('S5 location ingest'), t('Throughput, freshness'), t('✕'), t('–'), t('✕'), t('●●'), t('●●●'), t('Messaging + stream')],
            [t('S7 surge'), t('Modifiability, throughput'), t('–'), t('–'), t('–'), t('●●●'), t('●●'), t('Pipe-and-Filter (stream)')],
            [t('S9 payments'), t('Correctness, security'), t('●●●'), t('●●'), t('✕'), t('–'), t('○'), t('Client-Server + Layered')],
            [t('S10–S12 events, data, notifications'), t('Decoupling, throughput'), t('✕'), t('–'), t('–'), t('●●●'), t('●●●'), t('Messaging in, P&F batch out')],
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: t('Why P2P is ✕ everywhere', 'ليه الـ P2P ✕ في كل حتة'),
          body: t(
            'Matching, pricing and payment need **one trusted authority** — a driver’s phone cannot decide who gets a trip or what it costs. Phones also have the battery, NAT and data-plan limits that retired Streamify’s P2P. Nothing heavy and immutable needs distributing, so P2P has no job here.',
            'الـ matching والتسعير والدفع محتاجين **سلطة واحدة موثوقة** — موبايل السوّاق مينفعش يقرر مين ياخد الرحلة ولا بكام. وكمان الموبايلات عندها مشاكل البطارية والـ NAT والباقة اللي خلّت Streamify تبطّل الـ P2P. ومفيش داتا تقيلة وثابتة محتاجة تتوزع، فالـ P2P ملوش شغلانة هنا.',
          ),
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 4 · Styles',
      title: 'Write the ADRs',
      task: t(
        'Write three short ADRs (status, context, decision, rejected alternatives with reasons, consequences): one for **location transport**, one for **partitioning**, one for **payments**.',
        'اكتب تلات ADRs قصيرين (الحالة، السياق، القرار، البدائل المرفوضة وسببها، النتايج): واحد لـ **نقل المكان**، وواحد لـ **التقسيم**، وواحد لـ **الدفع**.',
      ),
      answer: [
        {
          kind: 'code',
          language: 'text',
          title: 'ADR-01 · Driver locations over persistent connections and partitioned pub/sub',
          code: `Status:   Accepted
Context:  250 K updates/s at peak (estimate) · freshness <= 5 s (QA2)
          · phones with battery/data limits (C3)
Decision: Driver apps keep one persistent connection and send batched
          positions. The gateway publishes them to a location topic
          partitioned by city. Consumers keep only the latest position
          in an in-memory geo index. At-most-once is acceptable:
          a lost point is replaced 4 s later.
Rejected: x REST POST per update into the trip database
            (250 K writes/s, connection overhead, battery)
          x Riders polling driver positions every second
            (load multiplies with every watching rider)
Consequences:
  + Fresh positions, horizontal scale per city, cheap on battery
  - Positions are eventually consistent (seconds behind)
  - Fare needs a full route: the driver app keeps its own trace
    and uploads it at trip end (reliable channel)`,
          notes: [
            t('Unlike Streamify’s royalty events, location points are **not precious** — so the guarantee is deliberately weaker and cheaper.', 'على عكس events الـ royalty في Streamify، نقط المكان **مش غالية** — فالضمان أضعف وأرخص عن قصد.'),
          ],
        },
        {
          kind: 'code',
          language: 'text',
          title: 'ADR-02 · Partition everything by city (cells)',
          code: `Status:   Accepted
Context:  Matching must stay <= 2 s (QA1) and grow 3x at peak (QA3);
          rules and data laws differ per city (C2)
Decision: Each region runs independent cells (matching, geo index,
          trips, topics) for a group of cities. Global services are
          only identity, payments and the data platform.
Rejected: x One global matching cluster
            (cross-continent latency, one failure stops every city)
Consequences:
  + Small blast radius, add capacity by adding cells, local rules
  - Trips that cross a cell border (airports between two cities)
    need hand-off rules
  - Moving a city between cells is an operation to plan`,
        },
        {
          kind: 'code',
          language: 'text',
          title: 'ADR-03 · Synchronous, idempotent payments on an ACID ledger',
          code: `Status:   Accepted
Context:  Charge exactly once (QA5) · PCI-DSS (C1) · ~520 charges/s peak
Decision: Payment Service charges through the card provider using card
          tokens and an idempotency key per trip, records a
          double-entry ledger in a relational DB, and emits
          PaymentCompleted via a transactional outbox.
Rejected: x Fire-and-forget "charge" events with no idempotency
            (duplicates or losses become double or missing charges)
          x Storing card numbers ourselves (PCI scope explodes)
Consequences:
  + Auditable, safe retries, small PCI scope
  - Depends on the provider: needs timeouts and a "pending" state
  - Ledger DB must be replicated carefully (strong consistency)`,
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 4 · Styles',
      title: 'ATAM-lite evaluation',
      task: t(
        'Name two sensitivity points, two trade-off points, three risks with mitigations and one non-risk.',
        'سمّي اتنين sensitivity points، واتنين trade-off points، وتلات مخاطر ومعاهم الحلول، و non-risk واحد.',
      ),
      hints: [t('Change the GPS interval from 4 s to 2 s. What happens to every number in your estimate?', 'غيّر فترة الـ GPS من 4 ثواني لـ 2. إيه اللي يحصل لكل رقم في التقدير بتاعك؟')],
      answer: [
        {
          kind: 'cards',
          columns: 2,
          items: [
            { icon: 'gauge', title: 'Sensitivity: GPS interval', tone: 'blue', body: t('4 s → 2 s doubles ingress to 500 K/s and drains batteries faster, but improves freshness (QA2) and match quality.', '4 ثواني ← 2 بيضاعف الداخل لـ 500 ألف/ثانية ويخلّص البطارية أسرع، بس بيحسّن الـ freshness (QA2) وجودة الـ matching.') },
            { icon: 'map', title: 'Sensitivity: geo cell size', tone: 'teal', body: t('Big cells → more candidates per query (slower, hot shards); small cells → more neighbour lookups at borders.', 'Cells كبيرة ← مرشحين أكتر في كل query (أبطأ و shards سخنة)؛ و cells صغيرة ← بحث أكتر في الجيران على الحدود.') },
            { icon: 'scale', title: 'Trade-off: at-most-once positions', tone: 'violet', body: t('Improves throughput and cost; degrades completeness of the route → fixed by the driver-side trace for fares.', 'بيحسّن الـ throughput والتكلفة؛ وبيقلل اكتمال الطريق ← بيتحل بالـ trace اللي على موبايل السوّاق للأجرة.') },
            { icon: 'split', title: 'Trade-off: city cells', tone: 'amber', body: t('Improves latency and availability; degrades simplicity — cross-cell trips and global reports get harder.', 'بيحسّن الـ latency والـ availability؛ وبيقلل البساطة — الرحلات بين الـ cells والتقارير العالمية بتصعب.') },
          ],
        },
        {
          kind: 'table',
          headers: ['Finding', 'What’s at stake', 'Mitigation'],
          rows: [
            [t('Risk: a concert ends — one cell gets 50× requests', 'Risk: حفلة خلصت — cell واحدة جالها 50 ضعف الطلبات'), t('QA1, QA3'), t('Split hot cells dynamically; queue requests with honest wait times', 'قسّم الـ cells السخنة وقت التشغيل؛ وحط الطلبات في طابور بوقت انتظار صريح')],
            [t('Risk: maps/ETA provider outage', 'Risk: الـ provider بتاع الخرايط/الـ ETA وقع'), t('QA1'), t('Fallback straight-line ETA × city factor; cached road graph', 'ETA احتياطي بالخط المستقيم × معامل المدينة؛ و road graph متخزن')],
            [t('Risk: surge stream lags, prices go stale', 'Risk: الـ surge stream اتأخر والأسعار بقت قديمة'), t('Fairness, revenue', 'العدل والإيراد'), t('TTL on multipliers, fall back to 1.0×, alert on lag', 'TTL على المعاملات، والرجوع لـ 1.0×، و alert على التأخير')],
            [t('Non-risk: nightly fraud and ETA-model jobs take hours', 'Non-risk: jobs الاحتيال وموديلات الـ ETA بالليل بتاخد ساعات'), t('None — offline', 'ولا حاجة — offline'), t('Not needed', 'مش محتاج')],
          ],
        },
      ],
    },

    part(t('Check yourself', 'راجع نفسك')),
    {
      kind: 'myths',
      title: t('Traps students fall into on this case', 'فخاخ الطلبة بيقعوا فيها في الـ case دي'),
      items: [
        { myth: t('"Store every GPS point in the main database and query it to match."', '"خزّن كل نقطة GPS في الـ database الأساسية واعمل query عليها عشان الـ matching."'), fact: t('250 K writes/s will drown it. Keep the **latest position in memory**; send history to the data lake.', '250 ألف كتابة في الثانية هتغرّقها. خلّي **آخر مكان في الـ memory**؛ وابعت الـ history للـ data lake.') },
        { myth: t('"Matching should be asynchronous messaging, it’s a big system."', '"الـ matching لازم يبقى messaging غير متزامن، ده سيستم كبير."'), fact: t('The rider is **waiting on the screen**. Matching is a synchronous request with a 2 s budget; events come *after* it.', 'الراكب **مستني قدام الشاشة**. الـ matching طلب متزامن بميزانية ثانيتين؛ والـ events بتيجي *بعده*.') },
        { myth: t('"Use at-least-once everywhere to be safe."', '"استخدم at-least-once في كل حتة عشان تبقى في الأمان."'), fact: t('Match the guarantee to the data: positions can be lost, trip events need at-least-once + dedupe, payments need idempotency on an ACID ledger.', 'اختار الضمان حسب الداتا: الأماكن ممكن تضيع، وأحداث الرحلة محتاجة at-least-once + dedupe، والدفع محتاج idempotency على ledger بـ ACID.') },
        { myth: t('"Drivers and riders are close to each other, so use P2P."', '"السوّاقين والركاب قريبين من بعض، يبقى استخدم P2P."'), fact: t('Being close is not a reason. P2P helps distribute heavy immutable data; here every decision needs a trusted central authority.', 'القرب مش سبب. الـ P2P بيفيد في توزيع داتا تقيلة وثابتة؛ وهنا كل قرار محتاج سلطة مركزية موثوقة.') },
      ],
    },
    {
      kind: 'callout',
      tone: 'key',
      title: t('What is different from Streamify, and why', 'إيه المختلف عن Streamify، وليه'),
      body: t(
        'Streamify pushes **heavy, immutable** content **out** to listeners, so caching and CDN (once P2P) dominate. RideNow pulls **tiny, short-lived** facts **in**, keyed by **geography**, and money is on every trip. So the partition key is the city, messaging guarantees vary per data flow, and P2P has no role.',
        'Streamify بتطلّع محتوى **تقيل وثابت** **للبرّه** للمستمعين، فالـ caching والـ CDN (والـ P2P زمان) هما الأساس. لكن RideNow بتستقبل معلومات **صغيرة وعمرها قصير** **لجوّه**، ومتقسمة بـ **الجغرافيا**، والفلوس موجودة في كل رحلة. فمفتاح التقسيم هو المدينة، وضمانات الـ messaging بتختلف حسب كل مسار داتا، والـ P2P ملوش دور.',
      ),
    },
  ],
  keyTerms: [
    { term: 'Geo index', definition: t('An in-memory index of the latest driver positions by geographic cell, answering "who is near this point?" in milliseconds.', 'Index في الـ memory لآخر أماكن السوّاقين متقسم بـ cells جغرافية، بيرد على "مين قريب من النقطة دي؟" في milliseconds.') },
    { term: 'Cell-based partitioning', definition: t('Running independent copies of the core services per region or city group, so load and failures stay local.', 'تشغيل نسخ مستقلة من الخدمات الأساسية لكل منطقة أو مجموعة مدن، عشان الحمل والأعطال يفضلوا محليين.') },
    { term: 'Idempotency key', definition: t('A unique key sent with a request so that retries have the effect of one request — e.g. one charge per trip.', 'مفتاح فريد بيتبعت مع الطلب عشان الإعادة يبقى ليها تأثير طلب واحد — زي خصم واحد لكل رحلة.') },
    { term: 'Compare-and-set transition', definition: t('A state change that succeeds only if the current state is still the expected one, so two drivers cannot accept the same trip.', 'تغيير حالة بينجح بس لو الحالة الحالية لسه زي المتوقع، فمينفعش سوّاقين يقبلوا نفس الرحلة.') },
    { term: 'At-most-once delivery', definition: t('A message is delivered once or lost, never duplicated — acceptable when a newer message soon replaces it.', 'الرسالة بتوصل مرة أو بتضيع، عمرها ما تتكرر — مقبول لما رسالة أحدث هتيجي مكانها قريب.') },
    { term: 'Transactional outbox', definition: t('Writing an event in the same database transaction as the business change, then publishing it, so the two never disagree.', 'كتابة الـ event في نفس الـ transaction بتاعة التغيير، وبعدين نشره، عشان الاتنين ميختلفوش أبدًا.') },
  ],
  recap: [
    t('The scary number is ingress: 1 M drivers ÷ 4 s = 250 K updates/s — a write-throughput problem solved with persistent connections, partitioned topics and an in-memory geo index.', 'الرقم المخيف هو الـ ingress: مليون سوّاق ÷ 4 ثواني = 250 ألف تحديث/ثانية — مشكلة write-throughput بتتحل بـ connections دايمة و topics متقسمة و geo index في الـ memory.'),
    t('Matching is a synchronous Client-Server path with a 2 s budget; trip state changes are compare-and-set.', 'الـ Matching مسار Client-Server متزامن بميزانية ثانيتين؛ وتغييرات حالة الرحلة compare-and-set.'),
    t('Guarantees differ per flow: positions at-most-once, trip events at-least-once + dedupe, payments idempotent on an ACID ledger.', 'الضمانات بتختلف حسب المسار: الأماكن at-most-once، وأحداث الرحلة at-least-once + dedupe، والدفع idempotent على ledger بـ ACID.'),
    t('Surge is a stream Pipe-and-Filter; analytics is batch Pipe-and-Filter fed by the bus.', 'الـ Surge هو stream Pipe-and-Filter؛ والـ analytics هي batch Pipe-and-Filter بياكل من الـ bus.'),
    t('Partition by city (cells) for latency, scale and blast radius; P2P is rejected because every decision needs a trusted authority.', 'التقسيم بالمدينة (cells) عشان الـ latency والـ scale وحجم الضرر؛ والـ P2P مرفوض لأن كل قرار محتاج سلطة موثوقة.'),
  ],
}
