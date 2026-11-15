import type { Lesson } from '../../types'
import { part, t } from '../helpers'

/** Slides 12–14: back-of-the-envelope estimation, from numbers to decisions, and the utility tree. */
export const estimation: Lesson = {
  id: 'w6-estimation',
  weekId: 'week-6',
  order: 3,
  title: 'Stage 1: Numbers, Bottlenecks and Priorities',
  shortTitle: 'Estimation & ASRs',
  slides: [12, 13, 14],
  minutes: 12,
  tldr: t(
    'Rough, order-of-magnitude numbers show **which problems are unusual** for Streamify: **15 M** peak streams × 160 kbps ≈ **2.4 Tbps** egress (a **bandwidth** problem, not a compute one), **≈ 2 PB** of mostly immutable audio (a storage & distribution problem), and **≈ 700 K events/s** at peak (a **throughput** problem that synchronous calls can’t handle). Those problems drive the styles. A **utility tree** then ranks every scenario by (business importance, technical difficulty); the hardest and most valuable become the **ASRs**: **QA1 · QA3 · QA5 · QA6 + C1**.',
    'الأرقام التقريبية (على مستوى الـ order of magnitude) بتوضّح **أنهي مشاكل غير عادية** في Streamify: **15 M** stream في الذروة × 160 kbps ≈ **2.4 Tbps** خارج (مشكلة **bandwidth** مش compute)، و**≈ 2 PB** صوت أغلبه مبيتغيرش (مشكلة تخزين وتوزيع)، و**≈ 700 ألف event في الثانية** في الذروة (مشكلة **throughput** النداءات المتزامنة متقدرش عليها). المشاكل دي هي اللي بتختار الـ styles. وبعدين **utility tree** بيرتب كل سيناريو بـ (أهمية للبيزنس، صعوبة تقنية)؛ والأصعب والأهم بيبقوا الـ **ASRs**: **QA1 · QA3 · QA5 · QA6 + C1**.',
  ),
  blocks: [
    part(t('Back-of-the-envelope estimation', 'تقدير على ضهر الظرف')),
    {
      kind: 'lead',
      text: t(
        'You don’t need exact numbers — you need numbers that are **right within a factor of ten**. Five minutes of multiplication tells you which resource will break first, and that is what decides the architecture.',
        'مش محتاج أرقام مظبوطة — محتاج أرقام **صح في حدود عشر أضعاف**. خمس دقايق ضرب بيقولولك أنهي resource هيقع الأول، وده اللي بيقرر الـ architecture.',
      ),
    },
    {
      kind: 'table',
      caption: t('Streamify by the numbers', 'Streamify بالأرقام'),
      headers: ['Quantity', 'Assumption', 'Calculation', 'Result'],
      rows: [
        [t('Daily active users'), t('100 M (given)'), t('—'), t('**100 M DAU**')],
        [t('Peak concurrent streams'), t('~15 % of DAU', '~15 % من الـ DAU'), t('100 M × 0.15'), t('**15 M streams**')],
        [t('Average bitrate'), t('Ogg / AAC (given)'), t('—'), t('**160 kbps**')],
        [t('Peak egress bandwidth'), t('All peak streams', 'كل الـ streams في الذروة'), t('15 M × 160 kbps'), t('**≈ 2.4 Tbps**')],
        [t('Catalog storage'), t('100 M tracks × 4 encodings × ~5 MB', '100 M أغنية × 4 encodings × ~5 MB'), t('2 × 10⁹ MB'), t('**≈ 2 PB**')],
        [t('Event volume'), t('~200 events/user/day (plays, skips, searches, UI)', '~200 event لكل مستخدم في اليوم (تشغيل، تخطي، بحث، UI)'), t('100 M × 200 = 20 B/day ÷ 86 400 s'), t('**≈ 230 K/s avg · ~700 K/s peak**')],
      ],
    },
    {
      kind: 'code',
      title: 'Do it live — the three numbers that matter',
      language: 'text',
      code: `Peak streams   = 100 M DAU × 0.15                = 15 M
Egress         = 15 M × 160 kbps = 2 400 000 000 kbps
               = 2.4 × 10^12 bit/s                 ≈ 2.4 Tbps
Storage        = 100 M × 4 × 5 MB = 2 × 10^9 MB
               = 2 × 10^15 B                        ≈ 2 PB
Events / day   = 100 M × 200                     = 20 × 10^9
Events / sec   = 20 × 10^9 ÷ 86 400              ≈ 230 K/s
Peak (~3×)                                        ≈ 700 K/s`,
      highlight: [3, 5, 8],
      notes: [
        t('Keep units in the calculation (kbps, MB) and convert at the end: 10⁹ kbps = 1 Tbps, 10⁹ MB = 1 PB.', 'خلي الوحدات في الحساب (kbps وMB) وحوّل في الآخر: 10⁹ kbps = 1 Tbps، و10⁹ MB = 1 PB.'),
        t('A day has 86 400 seconds — about 10⁵, handy for quick division. Peak is roughly 3× the average.', 'اليوم فيه 86 400 ثانية — حوالي 10⁵، سهلة في القسمة السريعة. والذروة تقريبًا 3 أضعاف المتوسط.'),
      ],
    },
    {
      kind: 'callout',
      tone: 'key',
      title: t('Why estimate?', 'ليه نقدّر؟'),
      body: t(
        'Rough numbers (accurate to an **order of magnitude**) show which problems are **unusual** for this system. Those problems are what drive the choice of style.',
        'الأرقام التقريبية (مظبوطة في حدود **الـ order of magnitude**) بتوضّح أنهي مشاكل **غير عادية** في السيستم ده. والمشاكل دي هي اللي بتختار الـ style.',
      ),
    },

    part(t('From numbers to decisions', 'من الأرقام للقرارات')),
    {
      kind: 'table',
      caption: t('What the estimates tell us', 'التقديرات بتقولنا إيه'),
      headers: ['Number', 'What kind of problem?', 'Architectural response', 'Style'],
      rows: [
        [t('≈ 2.4 Tbps peak egress'), t('A **bandwidth** problem, not a compute problem.', 'مشكلة **bandwidth** مش مشكلة compute.'), t('Local caching, CDN, and historically using listeners’ devices for delivery.', 'كاش محلي، وCDN، وزمان استخدام أجهزة المستمعين في التوصيل.'), t('Client-Server + CDN · historically P2P')],
        [t('≈ 700 K events/s peak'), t('A **throughput** problem — synchronous request/response would overload the backend.', 'مشكلة **throughput** — الـ request/response المتزامن هيغرّق الـ backend.'), t('Buffer, batch and send events asynchronously.', 'خزّن وجمّع وابعت الـ events بشكل غير متزامن.'), t('Messaging (Pub/Sub)')],
        [t('≈ 2 PB, mostly immutable audio'), t('A **storage & distribution** problem.', 'مشكلة **تخزين وتوزيع**.'), t('Blob / object storage + content-addressed caching.', 'Blob / object storage + caching بعنوان المحتوى.'), t('Supports all delivery styles')],
      ],
    },
    {
      kind: 'idea',
      title: 'Name the bottleneck before the cure',
      icon: 'gauge',
      tone: 'rose',
      text: t(
        '**Common mistake:** “Add more servers.” More servers add **compute**, but 2.4 Tbps is about **bytes leaving the data centre**. Ask *which resource* is the bottleneck — CPU, memory, disk, network, or the number of requests — before choosing a solution.',
        '**غلطة شائعة:** “زوّد سيرفرات.” السيرفرات الزيادة بتزوّد **compute**، لكن 2.4 Tbps موضوعها **بايتات طالعة من الـ data centre**. اسأل *أنهي resource* هو عنق الزجاجة — CPU ولا ذاكرة ولا disk ولا شبكة ولا عدد الطلبات — قبل ما تختار الحل.',
      ),
      analogy: t(
        'A city whose main road is jammed doesn’t need more cars or bigger garages — it needs **more roads, or people living closer** to where they shop. A CDN and a local cache move the music closer to the listener.',
        'مدينة الطريق الرئيسي فيها زحمة مش محتاجة عربيات أكتر ولا جراجات أكبر — محتاجة **طرق أكتر، أو الناس تسكن أقرب** للمكان اللي بتشتري منه. الـ CDN والكاش المحلي بيقرّبوا الموسيقى من المستمع.',
      ),
    },
    {
      kind: 'practice',
      stage: 'Stage 1 · Estimation',
      title: 'Re-estimate for a smaller market',
      task: t(
        'A regional competitor has **10 M DAU**, the same 15 % peak ratio and **128 kbps** audio. Estimate its peak egress. Is it still a bandwidth problem?',
        'منافس إقليمي عنده **10 M DAU**، بنفس نسبة الذروة 15 % وصوت **128 kbps**. قدّر الـ egress في الذروة. لسه مشكلة bandwidth؟',
      ),
      hints: [t('Peak streams first: 10 M × 0.15. Then multiply by the bitrate and convert kbps → Gbps (÷ 10⁶).', 'الـ streams في الذروة الأول: 10 M × 0.15. وبعدين اضرب في الـ bitrate وحوّل kbps ← Gbps (÷ 10⁶).')],
      answer: [
        {
          kind: 'code',
          title: 'Smaller market',
          language: 'text',
          code: `Peak streams = 10 M × 0.15        = 1.5 M
Egress       = 1.5 M × 128 kbps   = 192 000 000 kbps
             ≈ 192 Gbps           (≈ 0.19 Tbps)`,
        },
        {
          kind: 'callout',
          tone: 'insight',
          title: t('Still the dominant problem', 'لسه هي المشكلة الأساسية'),
          body: t(
            '192 Gbps is about **12× smaller**, but it is still far more than one data centre should serve directly, so caching and a CDN still matter. What changes is **cost pressure**: with a cheap CDN, there is no reason to invent P2P.',
            '192 Gbps أصغر بحوالي **12 مرة**، بس لسه أكتر بكتير من اللي data centre واحد يقدر يخدمه مباشرة، فالكاش والـ CDN لسه مهمين. اللي بيتغير هو **ضغط التكلفة**: لو الـ CDN رخيص، مفيش سبب تخترع P2P.',
          ),
        },
      ],
    },

    part(t('Prioritisation: the utility tree', 'ترتيب الأولويات: الـ utility tree')),
    {
      kind: 'diagram',
      id: 'w6-utility-tree',
      title: t('Utility → quality attributes → ranked scenarios', 'Utility ← quality attributes ← سيناريوهات مترتبة'),
      caption: t(
        'Each leaf is a scenario ranked **(Business importance, Technical difficulty)** with H/M/L — the ranking method used in ATAM (Architecture Tradeoff Analysis Method).',
        'كل ورقة سيناريو مترتب بـ **(أهمية للبيزنس، صعوبة تقنية)** بـ H/M/L — طريقة الترتيب اللي في ATAM (Architecture Tradeoff Analysis Method).',
      ),
    },
    {
      kind: 'cards',
      title: t('How to read the rankings', 'إزاي تقرا الترتيب'),
      columns: 3,
      items: [
        { icon: 'target', title: '(H,H) → design first', tag: 'QA1 · QA3', tone: 'rose', body: t('Hardest **and** most valuable. These shape the architecture.', 'الأصعب **و**الأهم. دول اللي بيشكّلوا الـ architecture.') },
        { icon: 'lock', title: '(H,L) → known techniques', tag: 'QA7', tone: 'lime', body: t('Critical, but solved with well-known techniques (encryption, key binding).', 'حرج، بس ليه حلول معروفة (تشفير، ربط المفاتيح).') },
        { icon: 'coins', title: '(M,H) → hard but negotiable', tag: 'QA8', tone: 'amber', body: t('Difficult, but the business can live with a compromise.', 'صعب، بس البيزنس يقدر يعيش بحل وسط.') },
      ],
    },
    {
      kind: 'memorize',
      label: 'Architecturally Significant Requirements (ASRs)',
      text: 'QA1 · QA3 · QA5 · QA6 + C1 — they drive the Stage 4 style decisions.',
      note: t(
        'Latency, scale, no event loss, independent deploys — plus the licensing constraint. Every style chosen later must trace back to at least one of these.',
        'الـ latency، والحجم، ومفيش event يضيع، والـ deploy المستقل — + قيد الترخيص. وكل style هيتختار بعدين لازم يرجع لواحد منهم على الأقل.',
      ),
    },
    {
      kind: 'hook',
      title: t('The ASRs', 'الـ ASRs'),
      phrase: '1-3-5-6 + C1',
      body: t(
        '“**Fast** (1), **big** (3), **never lose a play** (5), **ship alone** (6) — and **stay legal** (C1).” Odd numbers then 6.',
        '“**سريع** (1)، **كبير** (3)، **متضيّعش تشغيلة** (5)، **انزل لوحدك** (6) — و**خليك قانوني** (C1).” أرقام فردية وبعدين 6.',
      ),
    },
    {
      kind: 'callout',
      tone: 'warning',
      title: t('Not every requirement is an ASR', 'مش كل متطلب ASR'),
      body: t(
        'Treating **everything** as top priority means **nothing** is prioritised. The utility tree forces you to say what matters most, so you know which requirement wins when two of them conflict.',
        'لما تعامل **كل حاجة** كأولوية قصوى، يبقى **ولا حاجة** ليها أولوية. الـ utility tree بيجبرك تقول إيه الأهم، علشان تعرف أنهي متطلب يكسب لما اتنين يتعارضوا.',
      ),
    },
    {
      kind: 'asks',
      items: [
        {
          q: 'QA5 is ranked (H,M) and QA6 (M,M) — so why are they ASRs while QA2 (H,M) is not?',
          a: t(
            'Because an ASR is a requirement that **shapes the structure**. QA5 forces a durable messaging backbone and QA6 forces service boundaries and owned data — both change the boxes and lines. QA2 (stutter) is met with **tactics** inside the client (buffering, prefetching) and doesn’t change the overall structure.',
            'لأن الـ ASR هو المتطلب اللي **بيشكّل الهيكل**. QA5 بيفرض messaging backbone دائم، وQA6 بيفرض حدود services وكل واحدة مالكة بياناتها — الاتنين بيغيّروا الصناديق والخطوط. أما QA2 (التقطيع) فبيتحل بـ **tactics** جوّه الـ client (buffering وprefetching) ومبيغيرش الهيكل العام.',
          ),
        },
      ],
    },
  ],
  keyTerms: [
    { term: 'Back-of-the-envelope estimation', definition: t('Quick, order-of-magnitude arithmetic that reveals which resource will be the bottleneck.', 'حسابات سريعة على مستوى الـ order of magnitude بتكشف أنهي resource هيبقى عنق الزجاجة.') },
    { term: 'Egress bandwidth', definition: t('Data leaving the system to users; for Streamify ≈ 15 M × 160 kbps ≈ 2.4 Tbps at peak.', 'الداتا الطالعة من السيستم للمستخدمين؛ في Streamify ≈ 15 M × 160 kbps ≈ 2.4 Tbps في الذروة.') },
    { term: 'Bottleneck', definition: t('The resource that limits the system first (CPU, memory, disk, network, request rate); identify it before choosing a solution.', 'الـ resource اللي بيحدّ السيستم الأول (CPU، ذاكرة، disk، شبكة، معدل الطلبات)؛ حدده قبل ما تختار الحل.') },
    { term: 'Utility tree', definition: t('An ATAM tool: utility → quality attributes → scenarios, each ranked by (business importance, technical difficulty).', 'أداة من ATAM: utility ← quality attributes ← سيناريوهات، كل واحد مترتب بـ (أهمية للبيزنس، صعوبة تقنية).') },
    { term: 'ASR (Architecturally Significant Requirement)', definition: t('A requirement that shapes the architecture; for Streamify QA1, QA3, QA5, QA6 and C1.', 'متطلب بيشكّل الـ architecture؛ في Streamify هما QA1 وQA3 وQA5 وQA6 وC1.') },
    { term: 'ATAM', definition: t('Architecture Tradeoff Analysis Method: evaluates an architecture against prioritised quality scenarios.', 'Architecture Tradeoff Analysis Method: طريقة بتقيّم الـ architecture قصاد سيناريوهات جودة مترتبة.') },
  ],
  recap: [
    t('15 M streams × 160 kbps ≈ 2.4 Tbps → a bandwidth problem → CDN, caching, historically P2P.', '15 M stream × 160 kbps ≈ 2.4 Tbps ← مشكلة bandwidth ← CDN وكاش وزمان P2P.'),
    t('≈ 700 K events/s peak → a throughput problem → buffer, batch, async → Messaging.', '≈ 700 ألف event/ثانية في الذروة ← مشكلة throughput ← تخزين وتجميع وغير متزامن ← Messaging.'),
    t('≈ 2 PB of immutable audio → object storage + content-addressed caching.', '≈ 2 PB صوت مبيتغيرش ← object storage + caching بعنوان المحتوى.'),
    t('“Add more servers” doesn’t fix a bandwidth problem: name the bottleneck first.', '“زوّد سيرفرات” مبتحلّش مشكلة bandwidth: سمّي عنق الزجاجة الأول.'),
    t('Utility tree ranks (importance, difficulty); (H,H) first. ASRs = QA1 · QA3 · QA5 · QA6 + C1.', 'الـ utility tree بيرتب (الأهمية، الصعوبة)؛ و(H,H) الأول. الـ ASRs = QA1 · QA3 · QA5 · QA6 + C1.'),
  ],
}
