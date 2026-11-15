import type { Lesson } from '../../types'
import { part, t } from '../helpers'

/** Training case 5: a food-delivery marketplace ("QuickBite") worked through the four stages. */
export const food: Lesson = {
  id: 'w6-case-food',
  weekId: 'week-6',
  order: 14,
  track: 'training',
  title: 'Food Delivery: Three Apps, One Order, an Iftar-Time Peak',
  shortTitle: 'Food delivery',
  slides: [],
  minutes: 30,
  tldr: t(
    '**QuickBite** connects customers, restaurants and couriers around one order that changes state a dozen times, with a predictable spike just before iftar. The answer mixes **Client-Server** for browse/order/pay, **Messaging** for the order lifecycle, a streaming **Pipe-and-Filter** for courier locations and ETAs, and **Layered** inside every app and service. **P2P** is rejected.',
    '**QuickBite** بتربط الزبون والمطعم والطيار حوالين طلب واحد بيغيّر حالته حوالي 12 مرة، ومعاه ذروة متوقعة قبل الفطار في رمضان. والحل بيخلط **Client-Server** للتصفح والطلب والدفع، و**Messaging** لدورة حياة الطلب، و**Pipe-and-Filter** streaming لأماكن الطيارين والـ ETA، و**Layered** جوّه كل app وكل service. والـ **P2P** مرفوض.',
  ),
  blocks: [
    {
      kind: 'lead',
      text: t(
        'This is extra practice on a system that is **not** one of the assignment options. You get a brief and the numbers. For each stage you do the work first, then compare with a model answer. Unlike Streamify, the hard part here is not bandwidth. It is **coordinating three parties around one order** under a spike whose time is known in advance.',
        'ده تدريب زيادة على سيستم **مش** من اختيارات الـ assignment. هتاخد وصف السيستم والأرقام، وفي كل مرحلة تشتغل الأول وبعدين تقارن بإجابة نموذجية. وعلى عكس Streamify، الصعب هنا مش الـ bandwidth. الصعب هو **تنسيق تلات أطراف حوالين طلب واحد** وقت ذروة معروف ميعادها مقدمًا.',
      ),
    },
    {
      kind: 'callout',
      tone: 'note',
      title: t('How to use this case', 'تستخدم الكيس دي إزاي'),
      body: t(
        'Each **Your turn** box is one step of the method. Write your answer on paper (tables are fine), open a hint only if you are stuck, then reveal the model answer. The model answer is *one* good answer. Yours can differ, as long as every choice traces back to a requirement or a constraint.',
        'كل صندوق **Your turn** هو خطوة من الطريقة. اكتب إجابتك على ورقة (الجداول تنفع)، وافتح hint بس لو وقفت، وبعدين اكشف الإجابة النموذجية. الإجابة النموذجية هي إجابة كويسة *واحدة*، وإجابتك ممكن تختلف طالما كل اختيار راجع لمتطلب أو constraint.',
      ),
    },

    part(t('The brief', 'وصف السيستم')),
    {
      kind: 'cards',
      title: t('QuickBite in one screen', 'QuickBite في شاشة واحدة'),
      columns: 3,
      items: [
        { icon: 'users', title: 'Three apps', tag: 'MARKETPLACE', tone: 'blue', body: t('A **customer app** (browse, order, track), a **restaurant tablet** (accept, prepare, mark ready) and a **courier app** (jobs, navigation, GPS).', '**app للزبون** (تصفح، طلب، تتبع)، و**تابلت للمطعم** (قبول، تحضير، جاهز)، و**app للطيار** (مشاوير، ملاحة، GPS).') },
        { icon: 'map', title: '5 countries, 60 cities', tag: 'SCALE', tone: 'teal', body: t('1.2 M orders/day normally. In Ramadan, 2 M/day, and **30 % of them in the hour before iftar**.', '1.2 M طلب في اليوم عادي. وفي رمضان 2 M في اليوم، و**30 % منهم في الساعة اللي قبل الفطار**.') },
        { icon: 'clock', title: 'Lunch peak', tag: 'BASELINE', tone: 'violet', body: t('On a normal day, 12 % of orders fall in the lunch hour.', 'في اليوم العادي، 12 % من الطلبات بتيجي في ساعة الغدا.') },
        { icon: 'route', title: 'Couriers', tag: 'FLEET', tone: 'lime', body: t('Up to 200 k couriers online at peak. The app sends a GPS point (~200 bytes) **every 4 s** during a job.', 'لحد 200 k طيار online في الذروة. والـ app بيبعت نقطة GPS (حوالي 200 byte) **كل 4 ثواني** أثناء المشوار.') },
        { icon: 'timer', title: 'Order timeline', tag: 'TIMING', tone: 'amber', body: t('About 20 min of preparation, then about 20 min of delivery. Around 12 state changes per order. A customer browses ~25 pages per order.', 'حوالي 20 دقيقة تحضير وبعدها حوالي 20 دقيقة توصيل. وحوالي 12 تغيير حالة لكل طلب. والزبون بيتصفح حوالي 25 صفحة لكل طلب.') },
        { icon: 'coins', title: 'Payments', tag: 'MONEY', tone: 'rose', body: t('**40 % cash on delivery**, the rest card or wallet through an external payment provider.', '**40 % كاش عند الاستلام**، والباقي كارت أو wallet عن طريق payment provider خارجي.') },
      ],
    },

    part(t('Stage 1 · Requirements', 'المرحلة 1 · المتطلبات')),
    {
      kind: 'practice',
      stage: 'Stage 1 · Requirements',
      title: 'Business drivers and stakeholders',
      task: t(
        'Write 4–5 business drivers for QuickBite, then list the stakeholders with their main concern. Find at least **two pairs of concerns that conflict**.',
        'اكتب 4–5 business drivers لـ QuickBite، وبعدين اكتب الـ stakeholders والهم الأساسي لكل واحد. ولاقي على الأقل **زوجين من الاهتمامات اللي بيتعارضوا**.',
      ),
      hints: [
        t('There are three sides of the marketplace, plus the people who keep the money and the servers right.', 'فيه تلات أطراف للسوق، وكمان الناس اللي بتظبط الفلوس والسيرفرات.'),
        t('Think about what a restaurant wants at iftar compared to what marketing wants at iftar.', 'فكّر المطعم عايز إيه وقت الفطار مقارنة بالـ marketing عايز إيه في نفس الوقت.'),
      ],
      answer: [
        {
          kind: 'table',
          caption: t('Business drivers', 'الـ Business drivers'),
          headers: ['ID', 'Driver', 'Why it matters'],
          rows: [
            [t('BD1'), t('Trustworthy delivery'), t('Customers come back when the ETA is honest and food arrives hot.', 'الزبون بيرجع لما الـ ETA تبقى صادقة والأكل يوصل سخن.')],
            [t('BD2'), t('Ramadan peak'), t('The evening before iftar is the biggest revenue window of the year.', 'الساعة اللي قبل الفطار هي أكبر فترة إيراد في السنة.')],
            [t('BD3'), t('Restaurant growth'), t('More restaurants = more choice. They join only if orders are never missed.', 'مطاعم أكتر = اختيارات أكتر. والمطاعم بتنضم بس لو الطلبات عمرها ما بتضيع.')],
            [t('BD4'), t('Courier utilisation'), t('More deliveries per courier-hour lowers the cost per order.', 'توصيلات أكتر في ساعة الطيار بتقلل تكلفة الطلب.')],
            [t('BD5'), t('Commission + delivery fee'), t('Every order must be accounted for correctly, including cash orders.', 'كل طلب لازم يتحسب صح، حتى طلبات الكاش.')],
          ],
        },
        {
          kind: 'table',
          caption: t('Stakeholders and their concerns', 'الـ Stakeholders واهتماماتهم'),
          headers: ['Stakeholder', 'Primary concerns'],
          rows: [
            [t('Customers'), t('Fast ordering, accurate ETA, never charged twice.', 'طلب سريع، ETA مظبوطة، ومحدش يخصم منه مرتين.')],
            [t('Restaurants'), t('Never miss an order, not be flooded beyond kitchen capacity, correct payouts.', 'ميضيعش منهم طلب، وميتغرقوش بأكتر من طاقة المطبخ، وفلوسهم توصل صح.')],
            [t('Couriers'), t('Fair job offers, low data and battery use, clear earnings.', 'توزيع مشاوير عادل، استهلاك قليل للداتا والبطارية، وأرباح واضحة.')],
            [t('Operations / SRE'), t('Survive the iftar hour, observability, cost.', 'يعدّوا ساعة الفطار بسلام، ومراقبة، وتكلفة.')],
            [t('Finance'), t('Cash reconciliation with couriers, restaurant payouts, audit.', 'تسوية الكاش مع الطيارين، وفلوس المطاعم، والمراجعة.')],
            [t('Data / ML team'), t('Change ETA and dispatch models often, clean event data.', 'يغيّروا موديلات الـ ETA والتوزيع كتير، وداتا events نضيفة.')],
            [t('Legal'), t('Card data rules, privacy of phone numbers and live locations.', 'قواعد بيانات الكروت، وخصوصية أرقام التليفونات والأماكن اللايف.')],
          ],
        },
        {
          kind: 'myths',
          title: t('Conflicts the architecture has to balance', 'تعارضات لازم الـ architecture توازنها'),
          items: [
            { myth: t('Marketing: “take every order at iftar”.', 'الـ Marketing: “خد كل طلب وقت الفطار”.'), fact: t('Restaurants: “don’t send more than my kitchen can cook”. → A **throttling / busy mode** per restaurant.', 'المطاعم: “متبعتليش أكتر من اللي مطبخي يقدر يطبخه”. ← **throttling / busy mode** لكل مطعم.') },
            { myth: t('Customers: “assign a courier the second I pay”.', 'الزبون: “عيّنلي طيار أول ما أدفع”.'), fact: t('Couriers and BD4: “batch two orders on one trip”. → Dispatch has to trade waiting time against utilisation.', 'الطيارين وBD4: “خلي مشوار واحد فيه طلبين”. ← الـ Dispatch لازم يوازن بين وقت الانتظار والاستغلال.') },
            { myth: t('Customers: “show me the courier live”.', 'الزبون: “ورّيني الطيار لايف”.'), fact: t('Legal: “share location only during the active order, mask phone numbers”.', 'القانوني: “شارك المكان بس أثناء الطلب، واخفي أرقام التليفونات”.') },
          ],
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 1 · Requirements',
      title: 'Functional requirements, MoSCoW',
      task: t(
        'Write 8–10 functional requirements and give each one a MoSCoW priority (Must / Should / Could / Won’t). Mark the 3–4 requirements you expect to drive the **architecture**, not just the UI.',
        'اكتب 8–10 functional requirements وادّي كل واحد أولوية MoSCoW (Must / Should / Could / Won’t). وعلّم على الـ 3–4 اللي متوقع إنهم هيحرّكوا **الـ architecture** مش الـ UI بس.',
      ),
      hints: [t('Follow one order from the customer’s tap to the doorstep: who touches it at each step?', 'امشي ورا طلب واحد من ضغطة الزبون لحد باب البيت: مين بيلمسه في كل خطوة؟')],
      answer: [
        {
          kind: 'table',
          headers: ['ID', 'Requirement', 'MoSCoW'],
          rows: [
            [t('FR1'), t('Customers browse restaurants and menus that deliver to their location.', 'الزبون يتصفح المطاعم والمنيوهات اللي بتوصّل لمكانه.'), t('Must')],
            [t('FR2'), t('Customers place an order and pay by card, wallet or cash.', 'الزبون يعمل طلب ويدفع بكارت أو wallet أو كاش.'), t('Must')],
            [t('FR3'), t('Restaurants receive, accept or reject orders and update preparation status.', 'المطعم يستلم الطلب ويقبله أو يرفضه ويحدّث حالة التحضير.'), t('Must')],
            [t('FR4'), t('The system assigns a courier to each accepted order.', 'السيستم يعيّن طيار لكل طلب اتقبل.'), t('Must')],
            [t('FR5'), t('Customers track the courier live with an ETA.', 'الزبون يتابع الطيار لايف ومعاه ETA.'), t('Must')],
            [t('FR6'), t('All three parties are notified at each state change.', 'التلات أطراف يوصلهم إشعار عند كل تغيير حالة.'), t('Must')],
            [t('FR7'), t('Restaurants mark items as sold out.', 'المطعم يعلّم على الأصناف اللي خلصت.'), t('Should')],
            [t('FR8'), t('Restaurants and couriers get payout reports; cash is reconciled.', 'المطاعم والطيارين ياخدوا تقارير الفلوس، والكاش يتسوّى.'), t('Should')],
            [t('FR9'), t('Customers rate orders.', 'الزبون يقيّم الطلب.'), t('Should')],
            [t('FR10'), t('Customers schedule an order for a set time (e.g. exactly at iftar).', 'الزبون يحجز طلب لميعاد معيّن (مثلًا مع الفطار بالظبط).'), t('Could')],
            [t('FR11'), t('In-app video call with the courier.', 'مكالمة فيديو مع الطيار جوّه الـ app.'), t('Won’t (this release)')],
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: t('The architecturally interesting ones', 'اللي ليهم تأثير على الـ architecture'),
          body: t(
            '**FR2** (money, cash and card), **FR3** (tablets with poor connectivity), **FR5** (a constant location stream) and **FR6** (one change, many listeners). Like FR8 in Streamify, FR6 is not one feature. It is a **data flow** that crosses every subsystem.',
            '**FR2** (فلوس كاش وكارت)، و**FR3** (تابلتات اتصالها ضعيف)، و**FR5** (stream مستمر للأماكن)، و**FR6** (تغيير واحد وناس كتير بتسمع). وزي FR8 في Streamify، الـ FR6 مش feature واحدة. هي **data flow** بتعدّي على كل الـ subsystems.',
          ),
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 1 · Requirements',
      title: 'Six-part quality-attribute scenarios',
      task: t(
        'Write at least **five** quality-attribute scenarios in six-part form (source, stimulus, artifact, environment, response, response measure). Cover performance, scalability, reliability of orders, availability, modifiability and privacy.',
        'اكتب على الأقل **خمس** quality-attribute scenarios بالشكل اللي من ست أجزاء (source وstimulus وartifact وenvironment وresponse وresponse measure). غطّي الـ performance والـ scalability واعتمادية الطلبات والـ availability والـ modifiability والخصوصية.',
      ),
      hints: [
        t('“Fast” is not a measure. What number, at which percentile, under which load?', '“سريع” مش مقياس. رقم كام، عند أنهي percentile، وتحت أنهي load؟'),
        t('One scenario should start with a restaurant tablet that is offline.', 'خلي سيناريو منهم يبدأ بتابلت مطعم قافل.'),
      ],
      answer: [
        {
          kind: 'table',
          caption: t('QuickBite QA scenarios', 'سيناريوهات الجودة في QuickBite'),
          headers: ['ID', 'QA', 'Source → stimulus', 'Artifact · environment', 'Response · measure'],
          rows: [
            [t('QA1'), t('Performance'), t('Customer taps “Place order”', 'الزبون داس “اطلب”'), t('Order path · iftar peak', 'مسار الطلب · ذروة الفطار'), t('Order confirmed or clearly refused in **≤ 2 s p95**; never charged twice.', 'الطلب يتأكد أو يترفض بوضوح في **≤ 2 ثانية p95**، ومفيش خصم مرتين.')],
            [t('QA2'), t('Scalability'), t('Orders per minute grow 8× in 30 min', 'الطلبات في الدقيقة تزيد 8 أضعاف في 30 دقيقة'), t('Whole platform · Ramadan evening', 'المنصة كلها · ليلة رمضان'), t('QA1 still holds; capacity added without redesign.', 'الـ QA1 تفضل متحققة؛ والسعة تزيد من غير إعادة تصميم.')],
            [t('QA3'), t('Freshness'), t('Courier moves during delivery', 'الطيار بيتحرك أثناء التوصيل'), t('Tracking path · normal mobile network', 'مسار التتبع · شبكة موبايل عادية'), t('Position on the map **≤ 10 s old p95**; ETA error **≤ 5 min p90**.', 'المكان على الخريطة **عمره ≤ 10 ثواني p95**، وخطأ الـ ETA **≤ 5 دقايق p90**.')],
            [t('QA4'), t('Reliability'), t('Order placed while the restaurant tablet is offline for 2 min', 'طلب اتعمل والتابلت قافل دقيقتين'), t('Order delivery to restaurants', 'توصيل الطلب للمطعم'), t('Order shown once on reconnect, **zero lost orders**; if not accepted in 3 min, an automatic phone call and the customer is told.', 'الطلب يظهر مرة واحدة لما يرجع، و**صفر طلبات ضايعة**؛ ولو متقبلش في 3 دقايق، مكالمة أوتوماتيك والزبون يتبلّغ.')],
            [t('QA5'), t('Availability'), t('The card payment provider fails', 'الـ payment provider بتاع الكروت وقع'), t('Checkout · peak', 'الدفع · الذروة'), t('Cash and wallet orders keep working; ordering availability **≥ 99.9 %** on Ramadan evenings.', 'طلبات الكاش والـ wallet تفضل شغالة؛ وتوافر الطلب **≥ 99.9 %** في ليالي رمضان.')],
            [t('QA6'), t('Modifiability'), t('Data team changes the ETA model', 'فريق الداتا غيّر موديل الـ ETA'), t('ETA component · normal operation', 'مكوّن الـ ETA · تشغيل عادي'), t('Deployed without touching Orders, **< 1 day**, A/B tested on 5 % of orders.', 'يتنشر من غير ما يلمس الـ Orders، في **أقل من يوم**، وA/B على 5 % من الطلبات.')],
            [t('QA7'), t('Privacy'), t('A customer tries to see a courier after delivery', 'زبون بيحاول يشوف الطيار بعد التوصيل'), t('Tracking API', 'الـ Tracking API'), t('Location visible **only while the order is active**; phone numbers always masked.', 'المكان يبان **بس والطلب شغال**؛ والأرقام دايمًا مخفية.')],
          ],
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 1 · Requirements',
      title: 'Constraints and their consequences',
      task: t(
        'List 4–5 non-negotiable constraints. For each one, write the **architectural consequence**: what it forces into the design.',
        'اكتب 4–5 constraints مش قابلين للتفاوض. ولكل واحد اكتب **النتيجة على الـ architecture**: بيفرض إيه على التصميم.',
      ),
      hints: [t('Look at the brief again: cash, cheap tablets, low-end phones, card data, the maps vendor’s bill.', 'ارجع لوصف السيستم: الكاش، والتابلتات الرخيصة، والموبايلات الضعيفة، وبيانات الكروت، وفاتورة الـ maps vendor.')],
      answer: [
        {
          kind: 'table',
          headers: ['ID', 'Constraint', 'Architectural consequence'],
          rows: [
            [t('C1'), t('40 % of orders are cash on delivery', '40 % من الطلبات كاش عند الاستلام'), t('An order is valid without online payment. Payment is its **own state machine**, and courier cash needs reconciliation.', 'الطلب صالح من غير دفع أونلاين. والدفع ليه **state machine لوحده**، وكاش الطيار محتاج تسوية.')],
            [t('C2'), t('Restaurant tablets: cheap Android, flaky Wi-Fi/3G', 'تابلتات المطاعم: أندرويد رخيص وواي فاي/3G مش ثابت'), t('**Store-and-forward**: orders wait for the tablet; the tablet acknowledges explicitly; phone call as fallback.', '**Store-and-forward**: الطلبات بتستنى التابلت، والتابلت بيأكّد صراحة، والمكالمة احتياطي.')],
            [t('C3'), t('Couriers use low-end phones on paid data', 'الطيارين بموبايلات ضعيفة وداتا مدفوعة'), t('GPS only during a job, batched and compressed; the app must not stream video or big maps.', 'GPS بس أثناء المشوار، متجمّع ومضغوط؛ والـ app ميشغّلش فيديو أو خرايط تقيلة.')],
            [t('C4'), t('Card-data regulation (PCI-DSS) and privacy law', 'قوانين بيانات الكروت (PCI-DSS) والخصوصية'), t('Card numbers never touch QuickBite servers: a **tokenising provider**. Personal data owned by one service.', 'أرقام الكروت عمرها ما تلمس سيرفرات QuickBite: **provider بيعمل tokenisation**. والبيانات الشخصية ملك service واحدة.')],
            [t('C5'), t('The maps vendor charges per API call', 'الـ maps vendor بياخد فلوس على كل API call'), t('Never call the vendor per GPS point: cache routes, compute ETAs in-house.', 'متكلمش الـ vendor على كل نقطة GPS: كاش للطرق، والـ ETA تتحسب جوّه.')],
          ],
        },
        {
          kind: 'callout',
          tone: 'insight',
          title: t('Constraints are not trade-offs', 'الـ Constraints مش trade-offs'),
          body: t(
            'You can’t decide that cash “costs too much” and drop it. C1 is a fact of the market. You design **within** it, exactly as Streamify designs within licensing (C1 there).',
            'مينفعش تقرر إن الكاش “مكلّف” وتشيله. الـ C1 حقيقة في السوق. انت بتصمم **جوّاه**، زي ما Streamify بيصمم جوّه قيود الـ licensing بالظبط.',
          ),
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 1 · Requirements',
      title: 'Back-of-the-envelope estimation',
      task: t(
        'Using only the brief, estimate: orders per second at lunch and at iftar, menu reads per second, GPS updates per second, orders in delivery at the same time, and order events per second. Then say **what kind of problem** each number is.',
        'من وصف السيستم بس، احسب تقريبًا: الطلبات في الثانية وقت الغدا ووقت الفطار، وقراءات المنيو في الثانية، وتحديثات الـ GPS في الثانية، وعدد الطلبات اللي في الطريق في نفس الوقت، والـ order events في الثانية. وبعدين قول كل رقم **نوع المشكلة بتاعته إيه**.',
      ),
      hints: [
        t('An hour has 3,600 seconds. Orders in delivery at once = order rate × delivery time (Little’s law).', 'الساعة فيها 3,600 ثانية. الطلبات اللي في الطريق في نفس اللحظة = معدل الطلبات × وقت التوصيل (Little’s law).'),
        t('Compare iftar with lunch. The ratio matters more than the absolute number.', 'قارن الفطار بالغدا. النسبة أهم من الرقم نفسه.'),
      ],
      answer: [
        {
          kind: 'table',
          caption: t('QuickBite by the numbers', 'QuickBite بالأرقام'),
          headers: ['Quantity', 'Calculation', 'Result'],
          rows: [
            [t('Lunch peak orders'), t('1.2 M × 12 % = 144 k per hour ÷ 3,600'), t('≈ 40 orders/s')],
            [t('Iftar hour orders'), t('2 M × 30 % = 600 k per hour ÷ 3,600'), t('≈ 167 orders/s')],
            [t('Iftar peak minute'), t('Most orders land 30–45 min before iftar: ≈ 2 × the hour’s average'), t('≈ 330 orders/s (≈ 8 × lunch)')],
            [t('Menu reads'), t('600 k orders × 25 pages ÷ 3,600 ≈ 4.2 k/s, × 2 at the peak minute'), t('≈ 8 k reads/s')],
            [t('GPS updates'), t('200 k couriers ÷ one point every 4 s'), t('≈ 50 k points/s (≈ 10 MB/s)')],
            [t('Orders in delivery at once'), t('600 k per hour × 20 min ÷ 60 min'), t('≈ 200 k live tracking sessions')],
            [t('Order events'), t('600 k orders × 12 state changes ÷ 3,600'), t('≈ 2 k events/s, each with several consumers')],
          ],
        },
        {
          kind: 'table',
          caption: t('From numbers to decisions', 'من الأرقام للقرارات'),
          headers: ['Number', 'Kind of problem', 'Architectural response', 'Style'],
          rows: [
            [t('330 orders/s, 8 × lunch, at a known time'), t('A **predictable spike** with a deadline', '**ذروة متوقعة** وليها ميعاد'), t('Stateless services scaled ahead of time; non-critical features shed.', 'services من غير state تتكبّر قبلها بوقت، والحاجات مش المهمة تتقفل.'), t('Client-Server (stateless)')],
            [t('8 k menu reads/s'), t('**Read-heavy**, rarely changing', '**قراءة كتير** والداتا قليلة التغيير'), t('Caches and a CDN for menus and photos; check availability only at order time.', 'Cache وCDN للمنيوهات والصور، والتأكد من التوافر وقت الطلب بس.'), t('Client-Server + cache')],
            [t('50 k GPS points/s'), t('A **continuous stream**, not a bandwidth problem (10 MB/s is small)', '**stream مستمر**، مش مشكلة bandwidth (10 MB/s صغيرة)'), t('Process in stages, keep only the latest point, never in the orders database.', 'معالجة على مراحل، وتحتفظ بآخر نقطة بس، وعمرها ما تدخل قاعدة بيانات الطلبات.'), t('Pipe-and-Filter (stream)')],
            [t('2 k events/s, many consumers'), t('**Fan-out and decoupling**', '**توزيع على كذا مستمع وفصل**'), t('Publish each state change once; restaurant, courier, customer, finance and analytics subscribe.', 'كل تغيير حالة يتنشر مرة واحدة، والمطعم والطيار والزبون والفلوس والتحليلات يشتركوا.'), t('Messaging (pub/sub)')],
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: t('Common mistake', 'غلطة شائعة'),
          body: t(
            '“Location tracking needs a CDN.” 10 MB/s is tiny. The problem is **50 k small writes per second** that must reach 200 k viewers fast. That is a stream-processing and push problem, not a bandwidth one.',
            '“التتبع محتاج CDN.” 10 MB/s حاجة صغيرة جدًا. المشكلة هي **50 k كتابة صغيرة في الثانية** لازم توصل لـ 200 k متفرج بسرعة. دي مشكلة stream processing وpush، مش bandwidth.',
          ),
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 1 · Requirements',
      title: 'Utility tree: which ones are ASRs?',
      task: t(
        'Rate each QA scenario by **business importance** and **technical difficulty** (H/M/L). Pick the architecturally significant requirements (ASRs) that should drive Stage 4.',
        'قيّم كل سيناريو جودة حسب **الأهمية للبيزنس** و**الصعوبة التقنية** (H/M/L). واختار الـ ASRs اللي هتحرّك المرحلة 4.',
      ),
      hints: [t('A requirement that is critical but solved by a well-known technique is (H, L). It matters, but it rarely shapes the style.', 'المتطلب المهم جدًا بس اللي ليه حل معروف بيبقى (H, L). مهم، بس نادرًا ما بيحدد الـ style.')],
      answer: [
        {
          kind: 'table',
          headers: ['Scenario', '(Importance, Difficulty)', 'Why'],
          rows: [
            [t('QA2 iftar spike'), t('(H, H)'), t('Biggest revenue window; an 8× ramp in 30 minutes.', 'أكبر فترة إيراد؛ وزيادة 8 أضعاف في 30 دقيقة.')],
            [t('QA4 no lost orders'), t('(H, H)'), t('Restaurants leave if orders vanish; tablets are often offline.', 'المطاعم بتمشي لو الطلبات بتختفي؛ والتابلتات كتير بتبقى قافلة.')],
            [t('QA1 order in ≤ 2 s'), t('(H, M)'), t('Hard only because of QA2 and the external payment call.', 'صعبة بس بسبب الـ QA2 ونداء الدفع الخارجي.')],
            [t('QA3 fresh tracking'), t('(M, H)'), t('Customers love it, but a 15 s old position doesn’t lose the order.', 'الزبون بيحبها، بس مكان عمره 15 ثانية مش هيضيّع الطلب.')],
            [t('QA5 payment provider down'), t('(H, M)'), t('Handled with fallbacks: cash, wallet, a second provider.', 'بتتحل بالبدائل: كاش، wallet، provider تاني.')],
            [t('QA6 ETA model change'), t('(M, M)'), t('Handled by information hiding behind a stable ETA interface.', 'بتتحل بالـ information hiding ورا interface ثابت للـ ETA.')],
            [t('QA7 privacy'), t('(H, L)'), t('Critical, but masking and access rules are well-known techniques.', 'مهمة جدًا، بس إخفاء الأرقام وقواعد الوصول حلول معروفة.')],
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: t('ASRs for QuickBite', 'الـ ASRs بتاعة QuickBite'),
          body: t(
            '**QA2 · QA4 · QA1 · QA3 + C1 (cash) + C2 (flaky tablets)**. Every style choice in Stage 4 must serve at least one of these.',
            '**QA2 · QA4 · QA1 · QA3 + C1 (الكاش) + C2 (التابلتات المش ثابتة)**. وكل اختيار style في المرحلة 4 لازم يخدم واحد منهم على الأقل.',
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
        'Split QuickBite into 10–12 subsystems. For each one write its responsibility, its dominant QA, and **the decomposition criterion that justifies it as a separate box**: bounded context, information hiding, different QA profile, team / rate of change, or data gravity.',
        'قسّم QuickBite لـ 10–12 subsystem. ولكل واحد اكتب مسؤوليته، والـ QA الغالبة عليه، و**معيار التقسيم اللي بيبرر إنه صندوق لوحده**: bounded context، أو information hiding، أو QA profile مختلف، أو فريق / سرعة تغيير، أو data gravity.',
      ),
      hints: [
        t('Location tracking and payments have completely different QA profiles. Should they live in the same box?', 'التتبع والدفع ليهم QA profiles مختلفة خالص. ينفع يبقوا في نفس الصندوق؟'),
        t('Streamify kept Search apart from Catalog. Does QuickBite need that? Search here is “restaurants within 5 km”.', 'Streamify فصل الـ Search عن الـ Catalog. هل QuickBite محتاج كده؟ البحث هنا هو “مطاعم في نطاق 5 كم”.'),
      ],
      answer: [
        {
          kind: 'table',
          headers: ['#', 'Subsystem', 'Responsibility', 'Dominant QA', 'Criterion'],
          rows: [
            [t('S1'), t('Customer app'), t('Browse, cart, track, pay', 'تصفح، سلة، تتبع، دفع'), t('Performance, usability'), t('Different client platform', 'منصة client مختلفة')],
            [t('S2'), t('Restaurant app'), t('Order inbox, accept, prep status, busy mode', 'صندوق الطلبات، قبول، حالة التحضير، busy mode'), t('Offline tolerance'), t('Different QA profile (C2)', 'QA profile مختلف (C2)')],
            [t('S3'), t('Courier app'), t('Job offers, navigation, GPS', 'عروض المشاوير، ملاحة، GPS'), t('Battery, data use'), t('Different QA profile (C3)', 'QA profile مختلف (C3)')],
            [t('S4'), t('Gateway + 3 BFFs'), t('Auth, routing, rate limits, one API per app', 'Auth، routing، rate limits، API لكل app'), t('Security, availability'), t('Information hiding of backend changes', 'إخفاء تغييرات الـ backend')],
            [t('S5'), t('Catalog & Search'), t('Restaurants, menus, prices, geo search', 'المطاعم والمنيوهات والأسعار والبحث الجغرافي'), t('Read performance'), t('Bounded context', 'Bounded context')],
            [t('S6'), t('Orders'), t('Order state machine, the source of truth', 'الـ state machine بتاعة الطلب، مصدر الحقيقة'), t('Consistency, reliability'), t('Bounded context (core)', 'Bounded context (الأساس)')],
            [t('S7'), t('Payments & Wallet'), t('Authorise, capture, refund, ledger', 'Authorise وcapture وrefund وledger'), t('Correctness, security'), t('Bounded context + regulation (C4)', 'Bounded context + قانون (C4)')],
            [t('S8'), t('Dispatch'), t('Match couriers to orders, batching', 'توصيل الطيار بالطلب، تجميع الطلبات'), t('Latency, optimisation'), t('Information hiding (algorithm changes often)', 'Information hiding (الخوارزمية بتتغير كتير)')],
            [t('S9'), t('Location & ETA'), t('Ingest GPS, map-match, ETA, push to viewers', 'استقبال الـ GPS، map-match، ETA، push للمتفرجين'), t('Throughput, freshness'), t('Different QA profile', 'QA profile مختلف')],
            [t('S10'), t('Notifications'), t('Push, SMS, automatic calls', 'Push وSMS ومكالمات أوتوماتيك'), t('Fan-out, reliability'), t('Information hiding of vendors', 'إخفاء الـ vendors')],
            [t('S11'), t('Event delivery'), t('Durable order-event bus', 'bus دايم لأحداث الطلبات'), t('Reliability, decoupling'), t('Different QA profile (middleware)', 'QA profile مختلف (middleware)')],
            [t('S12'), t('Finance & Analytics'), t('Payouts, cash reconciliation, ML training data', 'الفلوس للأطراف، تسوية الكاش، داتا تدريب الـ ML'), t('Correctness, throughput'), t('Data gravity + team ownership', 'Data gravity + ملكية فريق')],
          ],
        },
        {
          kind: 'diagram',
          id: 'case-food',
          title: t('QuickBite containers (C4 Level 2)', 'الـ containers بتاعة QuickBite (C4 Level 2)'),
          caption: t(
            'Three paths: **control** requests go through the gateway, **order events** go through the bus, and **courier locations** take their own streaming pipeline straight back to the customer’s map.',
            'تلات مسارات: طلبات **التحكم** بتعدّي على الـ gateway، و**أحداث الطلب** بتعدّي على الـ bus، و**أماكن الطيارين** ليها pipeline streaming لوحدها راجعة على خريطة الزبون على طول.',
          ),
        },
        {
          kind: 'callout',
          tone: 'insight',
          title: t('Why Search is merged into Catalog here', 'ليه الـ Search مدموج في الـ Catalog هنا'),
          body: t(
            'Streamify searches 100 M tracks with fuzzy ranking: a different QA profile, so a separate box. QuickBite searches a few hundred restaurants near you: a geo filter on catalog data. **Same criterion, different answer**, because the numbers are different.',
            'Streamify بيدور في 100 M أغنية بترتيب fuzzy: QA profile مختلف، فصندوق لوحده. وQuickBite بيدور في كام مية مطعم جنبك: فلتر جغرافي على داتا الـ catalog. **نفس المعيار، إجابة مختلفة**، لأن الأرقام مختلفة.',
          ),
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 2 · Decomposition',
      title: 'Check the decomposition: traceability',
      task: t(
        'Build a small traceability matrix for FR2, FR3, FR5, QA1, QA4 and C1 against your subsystems. Mark ● for primary responsibility and ○ for contributes. Does any requirement have no owner? Is any subsystem doing too much?',
        'اعمل traceability matrix صغيرة لـ FR2 وFR3 وFR5 وQA1 وQA4 وC1 قدام الـ subsystems بتاعتك. علّم ● للمسؤول الأساسي و○ للمساهم. فيه متطلب من غير صاحب؟ وفيه subsystem شايل أكتر من طاقته؟',
      ),
      answer: [
        {
          kind: 'table',
          caption: t('● primary · ○ contributes', '● أساسي · ○ مساهم'),
          headers: ['Req.', 'S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8', 'S9', 'S10', 'S11'],
          rows: [
            [t('FR2 Order + pay'), t('●'), t(''), t(''), t('○'), t('○'), t('●'), t('●'), t(''), t(''), t(''), t('○')],
            [t('FR3 Restaurant accepts'), t(''), t('●'), t(''), t('○'), t(''), t('●'), t(''), t(''), t(''), t('○'), t('●')],
            [t('FR5 Live tracking'), t('●'), t(''), t('●'), t(''), t(''), t(''), t(''), t(''), t('●'), t(''), t('')],
            [t('QA1 ≤ 2 s order'), t('○'), t(''), t(''), t('●'), t('○'), t('●'), t('●'), t(''), t(''), t(''), t('')],
            [t('QA4 No lost orders'), t(''), t('●'), t(''), t(''), t(''), t('●'), t(''), t(''), t(''), t('○'), t('●')],
            [t('C1 Cash'), t('○'), t(''), t('●'), t(''), t(''), t('●'), t('●'), t(''), t(''), t(''), t('')],
          ],
        },
        {
          kind: 'asks',
          items: [
            {
              q: 'Is S6 Orders doing too much?',
              a: t(
                'It appears in five of six rows, and that is expected: the order **is** the core of the domain. The danger would be Orders also calling the restaurant, the courier and the notifier itself. The matrix shows S11 sharing those rows, so Orders only **publishes** and others react.',
                'موجود في خمس صفوف من ست، وده متوقع: الطلب **هو** قلب الـ domain. الخطر لو الـ Orders كمان بيكلّم المطعم والطيار والإشعارات بنفسه. والـ matrix بتوضح إن S11 شايل معاه الصفوف دي، فالـ Orders بس **بينشر** والباقيين بيتفاعلوا.',
              ),
            },
            {
              q: 'Why does C1 (cash) touch the courier app?',
              a: t(
                'The courier collects the cash and must confirm it, so the courier app is where the cash part of the payment state machine gets closed. Finance later reconciles it.',
                'الطيار هو اللي بيحصّل الكاش ولازم يأكّده، فالـ courier app هو المكان اللي جزء الكاش في الـ state machine بتاعة الدفع بيتقفل فيه. وبعدين الـ Finance بيعمل التسوية.',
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
        'Pick 6 key components and give each a type, responsibility, provided interface and required interfaces. Then list the **connectors** with their properties (sync or async, durable or not, direction, ordering).',
        'اختار 6 components أساسية واكتب لكل واحد نوعه ومسؤوليته والـ provided interface والـ required interfaces. وبعدين اكتب الـ **connectors** وخصائصهم (sync ولا async، دايم ولا لأ، الاتجاه، الترتيب).',
      ),
      hints: [t('How does an order reach a tablet that is offline right now? That connector needs a special property.', 'الطلب بيوصل إزاي لتابلت قافل دلوقتي؟ الـ connector ده محتاج خاصية معيّنة.')],
      answer: [
        {
          kind: 'table',
          caption: t('Components', 'الـ Components'),
          headers: ['Element', 'Responsibility', 'Provided', 'Required'],
          rows: [
            [t('Order Service'), t('Validates the cart, runs the state machine, writes the outbox', 'بيتأكد من السلة، وبيشغّل الـ state machine، وبيكتب الـ outbox'), t('`placeOrder(cart, method, idemKey)` · `getOrder(id)`'), t('Catalog, Payments, Order DB')],
            [t('Payment Service'), t('Authorise, capture, refund; double-entry ledger', 'Authorise وcapture وrefund؛ ledger بالقيد المزدوج'), t('`authorize(orderId, amount, token, idemKey)`'), t('Payment provider, Ledger DB')],
            [t('Tablet Sync Agent (on the tablet)'), t('Local inbox, explicit acknowledgement, reconnect and resume', 'inbox محلي، تأكيد صريح، وإعادة الاتصال والاستكمال'), t('`ack(orderId)` · `setStatus(orderId, s)`'), t('Push channel, Restaurant BFF')],
            [t('Dispatch Service'), t('Offers each accepted order to a nearby courier', 'بيعرض كل طلب اتقبل على طيار قريب'), t('consumes `order.accepted` · `offerJob(courierId, orderId)`'), t('Live location store, ETA')],
            [t('Location Ingest'), t('Receives batched GPS points, drops stale or duplicate ones', 'بيستقبل نقط GPS متجمّعة، ويرمي القديم والمكرر'), t('`ingest(courierId, points[])`'), t('Location stream')],
            [t('ETA Service'), t('Predicts arrival time from route, traffic and kitchen time', 'بيتوقّع وقت الوصول من الطريق والزحمة ووقت المطبخ'), t('`eta(orderId)`'), t('Live location store, model')],
          ],
        },
        {
          kind: 'table',
          caption: t('Connectors', 'الـ Connectors'),
          headers: ['Connector', 'Between', 'Properties', 'Points to style'],
          rows: [
            [t('HTTPS/REST + idempotency key'), t('Apps ↔ BFF ↔ services'), t('Synchronous, stateless, retry-safe', 'متزامن، من غير state، الإعادة آمنة'), t('Client-Server')],
            [t('Pub/sub order topics'), t('Orders/Payments → Dispatch, Notifications, Finance'), t('Asynchronous, durable, ordered per order ID', 'غير متزامن، دايم، مترتب لكل order ID'), t('Messaging')],
            [t('Persistent push (WebSocket)'), t('Server → tablet, server → customer map'), t('Server-initiated; tablet messages stored until acknowledged', 'السيرفر هو اللي بيبدأ؛ رسايل التابلت بتتخزن لحد التأكيد'), t('Server push + store-and-forward')],
            [t('Location stream'), t('Courier app → ingest → map-match → ETA → push'), t('High rate, loss-tolerant, latest value wins', 'معدل عالي، يستحمل الفقد، آخر قيمة هي اللي تكسب'), t('Pipe-and-Filter (stream)')],
            [t('Signed webhook'), t('Payment provider → Payments'), t('Async callback, may be duplicated: verify and dedupe', 'رد غير متزامن، ممكن يتكرر: اتأكد منه وشيل المكرر'), t('Messaging (external)')],
          ],
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 3 · Elements',
      title: 'Data stores: polyglot persistence',
      task: t(
        'For each kind of data (orders, payments, menus, live courier positions, location history, order events, analytics) pick a store type and justify it from the **data’s characteristics**.',
        'لكل نوع داتا (الطلبات، الدفع، المنيوهات، أماكن الطيارين اللايف، تاريخ الأماكن، أحداث الطلبات، التحليلات) اختار نوع store وبرّره من **خصائص الداتا**.',
      ),
      hints: [t('Which data can you afford to lose? Which data must never be wrong by even one pound?', 'أنهي داتا ممكن تستحمل تضيع؟ وأنهي داتا ممنوع تغلط فيها ولا بجنيه؟')],
      answer: [
        {
          kind: 'table',
          headers: ['Data', 'Characteristics', 'Store', 'Rationale'],
          rows: [
            [t('Orders'), t('State transitions, read-your-writes', 'تغييرات حالة، والزبون لازم يشوف اللي كتبه'), t('Relational, sharded by city'), t('Transactions for each state change plus the outbox row.', 'Transactions لكل تغيير حالة ومعاها صف الـ outbox.')],
            [t('Payments'), t('Money, audited, append-only', 'فلوس، متراجعة، بتتضاف بس'), t('Relational double-entry ledger'), t('Correctness over everything else.', 'الصحة قبل أي حاجة.')],
            [t('Menus & photos'), t('Read-heavy, per restaurant, rarely change', 'قراءة كتير، لكل مطعم، نادرًا ما بتتغير'), t('Document store + cache; photos on CDN'), t('A whole menu is read as one document.', 'المنيو كله بيتقري كـ document واحد.')],
            [t('Live courier positions'), t('50 k writes/s, only the latest matters', '50 k كتابة في الثانية، وآخر قيمة بس المهمة'), t('In-memory geo store with 30 s TTL'), t('Soft state: losing a point is fine.', 'Soft state: لو نقطة ضاعت مفيش مشكلة.')],
            [t('Location history'), t('Append-only, huge, used offline', 'بتتضاف بس، ضخمة، بتتستخدم offline'), t('Data lake (columnar files)'), t('Training ETA models.', 'تدريب موديلات الـ ETA.')],
            [t('Order events'), t('Ordered per order, replayable', 'مترتبة لكل طلب، ينفع تتعاد'), t('Partitioned durable log, 7 days retention'), t('Replay after a consumer bug.', 'إعادة تشغيل بعد bug في consumer.')],
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: t('No shared database', 'مفيش database مشتركة'),
          body: t(
            'Dispatch never reads the Orders tables directly. It learns about orders from events. Otherwise every change to the orders schema would break dispatch, and the ML team could not move fast (QA6).',
            'الـ Dispatch عمره ما بيقرا جداول الـ Orders مباشرة. بيعرف الطلبات من الـ events. غير كده أي تغيير في schema الطلبات هيكسر الـ dispatch، وفريق الـ ML مش هيقدر يتحرك بسرعة (QA6).',
          ),
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 3 · Elements',
      title: 'Key interaction: “Customer places an order at iftar”',
      task: t(
        'Trace the order from the tap to a courier being assigned. Number each message, say whether it is **sync or async**, and give the synchronous part a latency budget that fits QA1 (≤ 2 s). Then write 3–4 **derived constraints** for Stage 4.',
        'امشي ورا الطلب من ضغطة الزبون لحد ما يتعيّن طيار. رقّم كل رسالة، وقول هي **sync ولا async**، وادّي الجزء المتزامن latency budget يناسب QA1 (≤ 2 ثانية). وبعدين اكتب 3–4 **derived constraints** للمرحلة 4.',
      ),
      hints: [
        t('Where does the customer’s waiting stop? Everything after that point can be asynchronous.', 'انتظار الزبون بيخلص فين؟ كل حاجة بعد النقطة دي ممكن تبقى async.'),
        t('What happens if the app retries the same request because the network was slow?', 'إيه اللي يحصل لو الـ app عاد نفس الطلب علشان الشبكة كانت بطيئة؟'),
      ],
      answer: [
        {
          kind: 'flow',
          title: t('One tap, two halves', 'ضغطة واحدة ونصّين'),
          caption: t('Steps ① – ⑤ are synchronous (≈ 1.1 s on the card path). Steps ⑥ – ⑨ are asynchronous and never make the customer wait.', 'الخطوات ① – ⑤ متزامنة (حوالي 1.1 ثانية في مسار الكارت). والخطوات ⑥ – ⑨ غير متزامنة ومش بتخلّي الزبون يستنى.'),
          steps: [
            { icon: 'user', label: '① POST /orders', tone: 'blue', detail: t('With a client-generated **idempotency key**, through the BFF (auth, rate limit). ~50 ms.', 'ومعاه **idempotency key** الـ app عمله، عن طريق الـ BFF (auth وrate limit). حوالي 50 ms.') },
            { icon: 'search', label: '② Validate cart', tone: 'blue', detail: t('Prices and sold-out items from cached Catalog; restaurant open and not in busy mode. ~100 ms.', 'الأسعار والأصناف اللي خلصت من الـ Catalog المتكيّش؛ والمطعم فاتح ومش في busy mode. حوالي 100 ms.') },
            { icon: 'coins', label: '③ Authorise payment', tone: 'rose', detail: t('Card: external provider, ~800 ms. Cash: skipped (C1).', 'الكارت: provider خارجي، حوالي 800 ms. الكاش: الخطوة دي بتتشال (C1).') },
            { icon: 'database', label: '④ Save PLACED + outbox', tone: 'violet', detail: t('One transaction writes the order and its `order.placed` event row. ~50 ms.', 'transaction واحدة بتكتب الطلب وصف الـ event `order.placed`. حوالي 50 ms.') },
            { icon: 'check', label: '⑤ “Order placed”', tone: 'teal', detail: t('The customer’s wait ends here.', 'انتظار الزبون بيخلص هنا.') },
            { icon: 'megaphone', label: '⑥ Publish to bus', tone: 'amber', detail: t('An outbox relay publishes the event (async).', 'الـ outbox relay بينشر الـ event (async).') },
            { icon: 'building', label: '⑦ Tablet gets it', tone: 'amber', detail: t('Pushed; if offline, it waits until reconnect. The tablet’s ack produces `order.accepted`.', 'بيتعمله push؛ ولو قافل بيستنى لحد ما يرجع. وتأكيد التابلت بيطلّع `order.accepted`.') },
            { icon: 'route', label: '⑧ Dispatch offers job', tone: 'lime', detail: t('Timed so the courier arrives when the food is ready.', 'متظبط بحيث الطيار يوصل لما الأكل يجهز.') },
            { icon: 'megaphone', label: '⑨ Notify', tone: 'amber', detail: t('Notifications consume every state change.', 'الـ Notifications بتستهلك كل تغيير حالة.') },
          ],
        },
        {
          kind: 'table',
          caption: t('Derived architectural constraints', 'الـ Derived architectural constraints'),
          headers: ['#', 'Derived constraint', 'Protects'],
          rows: [
            [t('1'), t('The synchronous order path never waits for the restaurant, the courier or notifications.', 'المسار المتزامن للطلب عمره ما يستنى المطعم أو الطيار أو الإشعارات.'), t('QA1, QA2')],
            [t('2'), t('Every state change publishes an event through the outbox (no dual writes).', 'كل تغيير حالة بينشر event عن طريق الـ outbox (مفيش كتابة مزدوجة).'), t('QA4')],
            [t('3'), t('Every money operation carries an idempotency key; retries never double-charge.', 'كل عملية فلوس معاها idempotency key؛ والإعادة عمرها ما تخصم مرتين.'), t('QA1, BD5')],
            [t('4'), t('Location is soft state: never block on it, never store it in the orders DB.', 'المكان soft state: متستناهوش أبدًا، ومتخزّنهوش في قاعدة بيانات الطلبات.'), t('QA3, QA2')],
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
        'For each subsystem group, rate Client-Server, Layered, P2P, Pipe-and-Filter and Messaging (●●● strong · ●● good · ● possible · ○ supporting · ✕ poor) and choose. Every choice must name an ASR or constraint.',
        'لكل مجموعة subsystems، قيّم Client-Server وLayered وP2P وPipe-and-Filter وMessaging (●●● قوي · ●● كويس · ● ممكن · ○ مساعد · ✕ ضعيف) واختار. وكل اختيار لازم يذكر ASR أو constraint.',
      ),
      hints: [t('Could couriers send their location to the customer’s phone directly, peer to peer? List what breaks.', 'ينفع الطيار يبعت مكانه لموبايل الزبون مباشرة، peer to peer؟ اكتب إيه اللي هيبوظ.')],
      answer: [
        {
          kind: 'table',
          caption: t('●●● strong · ●● good · ● possible · ○ supporting · ✕ poor', '●●● قوي · ●● كويس · ● ممكن · ○ مساعد · ✕ ضعيف'),
          headers: ['Subsystem', 'C-S', 'Layered', 'P2P', 'P&F', 'Msg', 'Chosen · because'],
          rows: [
            [t('S1–S3 apps (internal)'), t('–'), t('●●●'), t('–'), t('○'), t('○'), t('Layered: one core per app, UI changes per platform', 'Layered: core واحد لكل app، والـ UI بيتغير حسب المنصة')],
            [t('S4–S7 browse, order, pay'), t('●●●'), t('●●'), t('✕'), t('✕'), t('○'), t('Client-Server: authority over prices and money (QA1, C1, C4)', 'Client-Server: سلطة على الأسعار والفلوس (QA1 وC1 وC4)')],
            [t('Order lifecycle (S6 → S8, S10, S12)'), t('●'), t('–'), t('✕'), t('○'), t('●●●'), t('Messaging: fan-out, offline tablets (QA4, C2)', 'Messaging: توزيع، وتابلتات قافلة (QA4 وC2)')],
            [t('S9 location & ETA'), t('●'), t('–'), t('✕'), t('●●●'), t('●●'), t('Pipe-and-Filter stream (QA3, C5)', 'Pipe-and-Filter stream (QA3 وC5)')],
            [t('S12 payouts & ML data'), t('–'), t('–'), t('–'), t('●●●'), t('●●'), t('Messaging in, batch P&F out', 'Messaging داخل، وP&F batch خارج')],
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: t('Why P2P is ✕ everywhere', 'ليه الـ P2P ✕ في كل حتة'),
          body: t(
            'Phones are poor peers (battery, data, NAT). Prices and money need **one authority**. A courier’s location going straight to a stranger’s phone breaks QA7 (you can’t stop sharing it after delivery). And there is no bandwidth problem to solve: 10 MB/s is cheap.',
            'الموبايلات peers وحشين (بطارية، داتا، NAT). والأسعار والفلوس محتاجة **سلطة واحدة**. ومكان الطيار لو راح على موبايل غريب مباشرة هيكسر QA7 (مش هتقدر توقف المشاركة بعد التوصيل). وكمان مفيش مشكلة bandwidth نحلها أصلًا: 10 MB/s رخيصة.',
          ),
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 4 · Decisions',
      title: 'Write three ADRs',
      task: t(
        'Write three short ADRs (Context → Decision → Rejected alternatives with reasons → Consequences): one for the order lifecycle, one for courier locations, one for the iftar spike.',
        'اكتب تلات ADRs قصيرين (Context ← Decision ← بدائل مرفوضة بأسبابها ← Consequences): واحد لدورة حياة الطلب، وواحد لأماكن الطيارين، وواحد لذروة الفطار.',
      ),
      hints: [t('For the spike: the time of iftar is known for every city a year ahead. Does reactive autoscaling use that knowledge?', 'للذروة: ميعاد الفطار معروف لكل مدينة قبلها بسنة. هل الـ autoscaling اللي بيرد على الحمل بيستفيد من المعلومة دي؟')],
      answer: [
        {
          kind: 'cards',
          columns: 3,
          items: [
            {
              icon: 'megaphone',
              title: 'ADR-01 · Order events on a durable bus via an outbox',
              tag: 'ACCEPTED',
              tone: 'amber',
              body: t(
                '**Context:** QA4, many consumers, offline tablets. **Decision:** every state change goes to a pub/sub topic partitioned by order ID, written through a transactional outbox; consumers are idempotent. **Rejected:** ✕ Orders calls restaurant, dispatch and notifier synchronously (a slow SMS vendor would fail orders at iftar) · ✕ write DB then publish separately (a crash in between loses the event) · ✕ consumers poll the orders DB (load at peak). **Consequences:** decoupling, burst absorption, replay; but eventual consistency (“waiting for restaurant”), duplicates and tracing work.',
                '**Context:** QA4، consumers كتير، تابلتات قافلة. **Decision:** كل تغيير حالة يروح لـ pub/sub topic متقسّم بالـ order ID، ويتكتب عن طريق transactional outbox؛ والـ consumers idempotent. **Rejected:** ✕ الـ Orders يكلّم المطعم والـ dispatch والإشعارات بشكل متزامن (vendor SMS بطيء هيوقّع الطلبات وقت الفطار) · ✕ تكتب في الـ DB وتنشر لوحدك (crash في النص يضيّع الـ event) · ✕ الـ consumers يعملوا polling على الـ DB (حمل وقت الذروة). **Consequences:** فصل، وامتصاص للذروة، وreplay؛ بس eventual consistency (“مستنيين المطعم”)، وتكرار، وشغل tracing.',
              ),
            },
            {
              icon: 'route',
              title: 'ADR-02 · Courier locations as a streaming pipeline',
              tag: 'ACCEPTED',
              tone: 'violet',
              body: t(
                '**Context:** 50 k points/s, QA3 freshness, C5 maps cost. **Decision:** ingest → drop stale/duplicates → map-match → ETA → push; partitioned by geo cell; latest-wins in-memory store. **Rejected:** ✕ write each point to the orders DB (50 k writes/s would hurt QA1) · ✕ customer app pulls location from the courier’s phone (P2P: privacy, NAT, battery) · ✕ call the maps vendor per point (C5). **Consequences:** scales by adding filter instances; ETA logic swappable (QA6); points may be lost, which is acceptable.',
                '**Context:** 50 k نقطة في الثانية، وQA3 للحداثة، وC5 تكلفة الخرايط. **Decision:** ingest ← شيل القديم والمكرر ← map-match ← ETA ← push؛ متقسّم بالـ geo cell؛ وstore في الذاكرة آخر قيمة تكسب. **Rejected:** ✕ كل نقطة في الـ orders DB (50 k كتابة في الثانية هتأذي QA1) · ✕ app الزبون يسحب المكان من موبايل الطيار (P2P: خصوصية وNAT وبطارية) · ✕ نداء للـ maps vendor على كل نقطة (C5). **Consequences:** بيكبر بزيادة نسخ من الـ filters؛ ومنطق الـ ETA ينفع يتبدل (QA6)؛ ونقط ممكن تضيع، وده مقبول.',
              ),
            },
            {
              icon: 'up',
              title: 'ADR-03 · Scheduled pre-scaling + load shedding',
              tag: 'ACCEPTED',
              tone: 'teal',
              body: t(
                '**Context:** QA2, a spike at a time known per city. **Decision:** scale stateless services and bus partitions 45 min before iftar in each city’s time zone; shed non-critical features (recommendation carousels, review writes queued). **Rejected:** ✕ reactive autoscaling only (lags the ramp by minutes) · ✕ make order placement asynchronous, “we’ll confirm later” (breaks QA1’s clear answer). **Consequences:** about an hour of idle capacity cost per evening; needs a per-city calendar and a rehearsal load test.',
                '**Context:** QA2، ذروة في ميعاد معروف لكل مدينة. **Decision:** كبّر الـ stateless services والـ partitions بتاعة الـ bus قبل الفطار بـ 45 دقيقة بتوقيت كل مدينة؛ واقفل الحاجات مش المهمة (كاروسيل الاقتراحات، وكتابة التقييمات تتأجل في queue). **Rejected:** ✕ autoscaling بيرد على الحمل بس (بيتأخر عن الزيادة بدقايق) · ✕ نخلي الطلب async، “هنأكدلك بعدين” (بيكسر الرد الواضح في QA1). **Consequences:** تكلفة سعة فاضية حوالي ساعة كل ليلة؛ ومحتاجين تقويم لكل مدينة وload test تجريبي.',
              ),
            },
          ],
        },
      ],
    },
    {
      kind: 'practice',
      stage: 'Stage 4 · Evaluation',
      title: 'ATAM-lite: sensitivity, trade-offs, risks',
      task: t(
        'Name two **sensitivity points**, two **trade-off points**, three **risks** with mitigations, and one **non-risk** for your QuickBite architecture.',
        'اكتب اتنين **sensitivity points**، واتنين **trade-off points**، وتلات **مخاطر** وحلولهم، و**non-risk** واحد للـ architecture بتاعة QuickBite.',
      ),
      hints: [t('A sensitivity point is a single knob. Look for a number you chose (an interval, a key, a timeout).', 'الـ sensitivity point هي مفتاح واحد. دوّر على رقم انت اخترته (فترة، أو key، أو timeout).')],
      answer: [
        {
          kind: 'cards',
          columns: 2,
          items: [
            { icon: 'gauge', title: 'Sensitivity: GPS interval (4 s)', tone: 'blue', body: t('Shorter → fresher maps (QA3) but more battery and data (C3) and pipeline load. One number, three qualities.', 'أقصر ← خرايط أحدث (QA3) بس بطارية وداتا أكتر (C3) وحمل أكتر على الـ pipeline. رقم واحد وتلات صفات.') },
            { icon: 'gauge', title: 'Sensitivity: partition key = order ID', tone: 'blue', body: t('Keeps each order’s events in order; a hot restaurant cannot overload one partition.', 'بيحافظ على ترتيب events كل طلب؛ ومطعم عليه ضغط مش هيوقّع partition واحدة.') },
            { icon: 'scale', title: 'Trade-off: async order events', tone: 'violet', body: t('+ reliability and decoupling (QA4) · − the customer sees “waiting for restaurant” for a few seconds.', '+ اعتمادية وفصل (QA4) · − الزبون يشوف “مستنيين المطعم” كام ثانية.') },
            { icon: 'scale', title: 'Trade-off: batching two orders per courier', tone: 'violet', body: t('+ utilisation (BD4) · − the first customer waits longer (QA3’s ETA promise).', '+ استغلال أحسن (BD4) · − الزبون الأول يستنى أكتر (وعد الـ ETA في QA3).') },
            { icon: 'alert', title: 'Risk: a tablet never acknowledges', tone: 'rose', body: t('The order gets stuck. → After 3 min an automatic call; after 8 min auto-cancel and refund.', 'الطلب يتعلّق. ← بعد 3 دقايق مكالمة أوتوماتيك؛ وبعد 8 دقايق إلغاء واسترداد أوتوماتيك.') },
            { icon: 'alert', title: 'Risk: payment webhook lost or duplicated', tone: 'rose', body: t('Order shown unpaid or paid twice. → Idempotent handler + an hourly reconciliation job.', 'الطلب يبان مش مدفوع أو مدفوع مرتين. ← handler idempotent + job تسوية كل ساعة.') },
            { icon: 'alert', title: 'Risk: stale “sold out” in cached menus', tone: 'rose', body: t('A customer orders a finished dish. → Availability is re-checked at step ② of placing the order.', 'زبون يطلب طبق خلص. ← التوافر بيتراجع تاني في الخطوة ② من الطلب.') },
            { icon: 'check', title: 'Non-risk: analytics lag 1 h at iftar', tone: 'lime', body: t('Payouts and dashboards are daily; nobody waits for them during the peak.', 'الفلوس والـ dashboards يومية؛ ومحدش مستنيها وقت الذروة.') },
          ],
        },
      ],
    },

    part(t('Check yourself', 'راجع نفسك')),
    {
      kind: 'myths',
      title: t('Traps in this case', 'فخاخ في الكيس دي'),
      items: [
        { myth: t('“Autoscaling handles iftar.”', '“الـ autoscaling هيتصرف في الفطار.”'), fact: t('Reactive scaling lags a ramp of 8× in 30 minutes. The time is known, so **scale ahead** and shed non-critical load.', 'الـ scaling اللي بيرد على الحمل بيتأخر عن زيادة 8 أضعاف في 30 دقيقة. والميعاد معروف، فـ **كبّر قبلها** واقفل الحمل مش المهم.') },
        { myth: t('“Make order placement async to survive the peak.”', '“خلي الطلب async علشان نعدّي الذروة.”'), fact: t('The customer needs a clear yes or no (QA1). Only what happens **after** the confirmation goes async.', 'الزبون محتاج آه أو لأ واضحة (QA1). اللي بيحصل **بعد** التأكيد بس هو اللي يبقى async.') },
        { myth: t('“Store every GPS point with the order.”', '“خزّن كل نقطة GPS مع الطلب.”'), fact: t('50 k writes/s of soft state would crush the transactional DB. Latest-wins memory store + data lake for history.', '50 k كتابة في الثانية لـ soft state هتكسّر الـ DB. Store في الذاكرة آخر قيمة تكسب + data lake للتاريخ.') },
        { myth: t('“Cash orders don’t need the payment subsystem.”', '“طلبات الكاش مش محتاجة الـ payment subsystem.”'), fact: t('They do: the courier collects money that must be reconciled. Cash is a payment state machine that closes at the door.', 'محتاجاه: الطيار بيحصّل فلوس لازم تتسوّى. الكاش state machine للدفع بتتقفل عند الباب.') },
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: t('What’s different from Streamify, and why', 'إيه المختلف عن Streamify وليه'),
      body: t(
        'Streamify’s defining number was **2.4 Tbps** of immutable audio, so CDN (and once P2P) delivery dominated. QuickBite moves almost no bytes. Its defining facts are a **spike at a known time** and **one mutable order shared by three parties**. So Messaging becomes the centre, the stream pipeline replaces the CDN as the “heavy path”, and P2P has no job to do. Same method, different numbers, different architecture.',
        'الرقم اللي كان بيعرّف Streamify هو **2.4 Tbps** من صوت مش بيتغير، فالتوصيل بالـ CDN (وزمان الـ P2P) كان هو الأساس. QuickBite تقريبًا مبينقلش bytes. الحقايق اللي بتعرّفه هي **ذروة في ميعاد معروف** و**طلب واحد بيتغير ومتشارك بين تلات أطراف**. فالـ Messaging بقى في النص، والـ stream pipeline خد مكان الـ CDN كـ “المسار التقيل”، والـ P2P ملوش شغلانة. نفس الطريقة، أرقام مختلفة، architecture مختلفة.',
      ),
    },
  ],
  keyTerms: [
    { term: 'Transactional outbox', definition: t('Write the state change and its event in one database transaction; a relay publishes the event later, so no event is lost and none is invented.', 'تكتب تغيير الحالة والـ event بتاعه في transaction واحدة؛ وrelay بينشر الـ event بعدين، فمفيش event بيضيع ولا event بيتألّف.') },
    { term: 'Idempotency key', definition: t('A unique ID sent with a request so a retry has the same effect as the first call (no double charge).', 'ID فريد بيتبعت مع الطلب علشان الإعادة يبقى ليها نفس أثر أول مرة (مفيش خصم مرتين).') },
    { term: 'Store-and-forward', definition: t('Messages wait in durable storage until the receiver is back online and acknowledges them.', 'الرسايل بتستنى في تخزين دايم لحد ما المستقبل يرجع online ويأكّد إنه استلمها.') },
    { term: 'Soft state', definition: t('Data that can be lost or rebuilt cheaply (e.g. the latest courier position), so it never blocks the main path.', 'داتا ممكن تضيع أو تتبني تاني بسهولة (زي آخر مكان للطيار)، فعمرها ما توقّف المسار الأساسي.') },
    { term: 'Load shedding', definition: t('Deliberately switching off non-critical features under peak load to protect the critical path.', 'إنك تقفل الحاجات مش المهمة بقصد وقت الذروة علشان تحمي المسار المهم.') },
    { term: 'Scheduled pre-scaling', definition: t('Adding capacity before a spike whose time is known, instead of reacting after load rises.', 'زيادة السعة قبل ذروة ميعادها معروف، بدل ما ترد بعد ما الحمل يعلى.') },
  ],
  recap: [
    t('QuickBite’s hard problems: a predictable 8× spike, one order shared by three parties, a 50 k/s location stream, and 40 % cash.', 'المشاكل الصعبة في QuickBite: ذروة متوقعة 8 أضعاف، وطلب واحد بين تلات أطراف، وstream أماكن 50 k في الثانية، و40 % كاش.'),
    t('The synchronous path ends at “order placed”; everything after it flows as events through an outbox and a durable bus.', 'المسار المتزامن بيخلص عند “تم الطلب”؛ وكل اللي بعده بيمشي كـ events عن طريق outbox وbus دايم.'),
    t('Courier locations are soft state processed by a streaming pipe-and-filter, never stored in the orders DB.', 'أماكن الطيارين soft state بتتعالج بـ pipe-and-filter streaming، وعمرها ما تتخزن في الـ orders DB.'),
    t('Money uses idempotency keys and a ledger; cash is its own payment state machine.', 'الفلوس بتستخدم idempotency keys وledger؛ والكاش state machine دفع لوحده.'),
    t('P2P is rejected: phones are poor peers, money needs one authority, and privacy breaks.', 'الـ P2P مرفوض: الموبايلات peers وحشين، والفلوس محتاجة سلطة واحدة، والخصوصية بتتكسر.'),
  ],
}
