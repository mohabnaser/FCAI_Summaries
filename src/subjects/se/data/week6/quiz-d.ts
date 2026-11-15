import type { QuizQuestion } from '../../types'
import { t } from '../helpers'

/** Quiz for training cases 1 (ride-hailing) and 2 (collaborative editor). Ordered easy → hard. */
export const quizD: Record<string, QuizQuestion[]> = {
  'w6-case-ridehailing': [
    {
      level: 'recall',
      question: t(
        'With 1 M drivers online, each sending a GPS update every 4 s, how many location updates per second arrive at peak?',
        'لو فيه مليون سوّاق online، وكل واحد بيبعت تحديث GPS كل 4 ثواني، كام تحديث مكان بيوصل في الثانية وقت الذروة؟',
      ),
      options: ['4 M updates/s', '25 K updates/s', '250 K updates/s', '2.5 M updates/s'],
      answer: 2,
      explanation: t(
        '1 M ÷ 4 s = **250 K updates/s**. Multiplying instead of dividing gives 4 M — a common slip. This number marks location as a write-throughput problem.',
        '1 مليون ÷ 4 ثواني = **250 ألف تحديث/ثانية**. لو ضربت بدل ما تقسم هيطلعلك 4 مليون — غلطة منتشرة. والرقم ده بيبيّن إن المكان مشكلة write-throughput.',
      ),
    },
    {
      level: 'understand',
      question: t(
        'Why is **at-most-once** delivery acceptable for driver positions but not for payments?',
        'ليه الـ **at-most-once** مقبول لأماكن السوّاقين ومش مقبول للدفع؟',
      ),
      options: [
        'Positions are encrypted, payments are not',
        'A lost position is replaced by a newer one seconds later; a lost or repeated charge is real money',
        'Payments travel over the same topic, so they would be duplicated anyway',
        'At-most-once is faster for small messages only',
      ],
      answer: 1,
      explanation: t(
        'Pick the guarantee from the **value of one message**. A position is stale after 4 s, so losing one costs nothing. A charge must happen exactly once — idempotency keys on an ACID ledger. Encryption has nothing to do with delivery guarantees.',
        'اختار الضمان حسب **قيمة الرسالة الواحدة**. المكان بيبقى قديم بعد 4 ثواني، فضياع واحد ملوش تمن. لكن الخصم لازم يحصل مرة واحدة بالظبط — idempotency keys على ledger بـ ACID. والتشفير ملوش علاقة بضمانات التوصيل.',
      ),
    },
    {
      level: 'understand',
      question: t(
        'Peak ride requests are only ≈ 520/s. What kind of problem is matching, then?',
        'ذروة طلبات الرحلات حوالي 520 في الثانية بس. يبقى الـ matching نوع مشكلة إيه؟',
      ),
      options: [
        'A storage problem — solved with a data lake',
        'A bandwidth problem — solved with a CDN',
        'A throughput problem — solved with a message bus',
        'A latency problem — each request needs an answer in about 2 s, so it is synchronous against an in-memory index',
      ],
      answer: 3,
      explanation: t(
        'The rate is small, but the rider is **waiting on the screen**. That makes it a latency problem → synchronous Client-Server matching on a geo index in memory. Putting it behind an async bus would add delay without solving anything.',
        'المعدل صغير، بس الراكب **مستني قدام الشاشة**. ده بيخليها مشكلة latency ← matching متزامن Client-Server على geo index في الـ memory. ولو حطيته ورا bus غير متزامن هتزوّد التأخير من غير ما تحل حاجة.',
      ),
    },
    {
      level: 'apply',
      question: t(
        'Two drivers tap "Accept" on the same trip within 50 ms. Which design guarantees only one wins?',
        'سوّاقين ضغطوا "Accept" على نفس الرحلة في خلال 50 ms. أنهي تصميم بيضمن إن واحد بس يكسب؟',
      ),
      options: [
        'A conditional (compare-and-set) transition: ACCEPT succeeds only if the trip is still REQUESTED',
        'Publishing both accepts to the bus and letting consumers decide later',
        'Sending the offer to only one driver at a time, so a race can never happen',
        'Retrying the second accept until it succeeds',
      ],
      answer: 0,
      explanation: t(
        'Compare-and-set on the trip record makes the second accept fail cleanly. "One driver at a time" reduces races but timeouts and re-offers still create them, so it is not a guarantee. Deciding later in consumers means the rider already saw two cars.',
        'الـ compare-and-set على سجل الرحلة بيخلي القبول التاني يفشل بشكل نضيف. و"سوّاق واحد في المرة" بيقلل السباقات بس الـ timeouts وإعادة العرض بيعملوها تاني، فده مش ضمان. والقرار بعدين في الـ consumers معناه إن الراكب شاف عربيتين خلاص.',
      ),
    },
    {
      level: 'apply',
      question: t(
        'The product team wants GPS updates every 1 s instead of 4 s. What should the architect say first?',
        'فريق المنتج عايز تحديثات الـ GPS كل ثانية بدل كل 4. المعماري يقول إيه الأول؟',
      ),
      options: [
        'Nothing changes — the bus scales automatically',
        'It is a sensitivity point: ingress becomes 1 M/s (4×) and batteries drain faster, in exchange for fresher maps — check it against QA2 and C3',
        'It only affects the data platform, so it is a non-risk',
        'It breaks the payment ledger, so it must be rejected',
      ],
      answer: 1,
      explanation: t(
        'One parameter with a big effect on several QAs = a **sensitivity point**. 1 M drivers ÷ 1 s = 1 M updates/s, plus battery cost (C3). Maybe the freshness gain is worth it, maybe not — decide against the scenario measure, not by assuming infinite scaling.',
        'Parameter واحد ليه تأثير كبير على كذا QA = **sensitivity point**. مليون سوّاق ÷ ثانية = مليون تحديث/ثانية، وكمان تمن البطارية (C3). يمكن مكسب الـ freshness يستاهل ويمكن لأ — قرّر على أساس مقياس الـ scenario، مش إنك تفترض إن الـ scaling ملوش آخر.',
      ),
    },
  ],
  'w6-case-docs': [
    {
      level: 'recall',
      question: t(
        'In CoWrite, when is it safe to acknowledge an edit to the writer?',
        'في CoWrite، إمتى يبقى آمن نأكد التعديل للكاتب؟',
      ),
      options: [
        'As soon as the client applies it locally',
        'When the co-authors have received it',
        'When the search index has been updated',
        'Only after the session owner has appended it durably to the operation log',
      ],
      answer: 3,
      explanation: t(
        'RPO = 0 for acknowledged edits means **append durably, then ack**. Local apply is for the writer’s screen only; waiting for co-authors or search would make acks slow and depend on things that may be offline.',
        'RPO = 0 للتعديلات المؤكدة معناها **اكتب وخزّن، وبعدين أكّد**. التطبيق المحلي لشاشة الكاتب بس؛ والانتظار للشركاء أو البحث هيخلي التأكيد بطيء ومعتمد على حاجات ممكن تبقى offline.',
      ),
    },
    {
      level: 'understand',
      question: t(
        'Total load is 2.25 M ops/s, but each document sees less than 1 op/s. What does that tell the architect?',
        'الحمل الكلي 2.25 مليون op/ثانية، بس كل document بيشوف أقل من op واحد في الثانية. ده بيقول للمعماري إيه؟',
      ),
      options: [
        'The hard problem is ordering within a document, so partition by document ID with one owner each',
        'A single global database can handle all ops in order',
        'Documents should be stored on clients only',
        'Throughput is the main risk, so use a CDN',
      ],
      answer: 0,
      explanation: t(
        'Order matters only **inside** one document, and each document is tiny in load. So partition by document ID and let one session owner order each one. One global ordered database would turn a parallel problem into a single bottleneck.',
        'الترتيب مهم **جوّه** الـ document الواحد بس، وكل document حمله صغير جدًا. يبقى قسّم بالـ document ID وخلّي session owner واحد يرتب كل واحد. وdatabase واحدة عالمية مترتبة هتحوّل مشكلة بتتعمل بالتوازي لعنق زجاجة واحد.',
      ),
    },
    {
      level: 'understand',
      question: t(
        'Why are cursors (presence) kept in a separate, in-memory subsystem?',
        'ليه الـ cursors (الـ presence) متحطوطة في subsystem لوحدها وفي الـ memory؟',
      ),
      options: [
        'Because they are bigger than text operations',
        'Because they need stronger consistency than text',
        'Because their QA profile differs: loss-tolerant and short-lived, so durability would be wasted cost',
        'Because browsers cannot send cursors over WebSockets',
      ],
      answer: 2,
      explanation: t(
        'Decomposition by **different QA profiles**: a lost cursor update is fixed by the next one, so presence skips storage entirely. Giving it the op log’s guarantees would cost a lot for nothing. It needs *weaker* consistency, not stronger.',
        'التقسيم بـ **QA profiles مختلفة**: تحديث cursor ضاع بيتصلّح باللي بعده، فالـ presence مبيتخزنش خالص. ولو اديته ضمانات الـ op log هيكلّف كتير على الفاضي. وهو محتاج consistency *أضعف* مش أقوى.',
      ),
    },
    {
      level: 'apply',
      question: t(
        'A student proposes pure P2P editing with CRDTs over WebRTC and no servers. Which requirement fails most clearly?',
        'طالب اقترح تحرير P2P صافي بـ CRDTs على WebRTC ومن غير سيرفرات. أنهي متطلب بيفشل بوضوح أكتر؟',
      ),
      options: [
        'QA1 — local typing would be slower than 16 ms',
        'QA6 — a removed editor still holds a full copy and keeps syncing with other peers, so revocation cannot be enforced',
        'QA7 — export formats could not be added',
        'FR8 — search would be impossible on any device',
      ],
      answer: 1,
      explanation: t(
        'Without a central authority nobody can **stop** a peer: access control and durability need a server. CRDTs actually make local typing and offline merging *easier*, so QA1 is not the problem.',
        'من غير سلطة مركزية محدش يقدر **يوقف** peer: التحكم في الصلاحيات والـ durability محتاجين سيرفر. والـ CRDTs أصلًا بتخلي الكتابة المحلية ودمج الـ offline *أسهل*، فـ QA1 مش هي المشكلة.',
      ),
    },
    {
      level: 'apply',
      question: t(
        'Opening a 3-year-old document now takes 20 s because the server replays every operation since it was created. What is the fix?',
        'فتح document عمره 3 سنين بقى بياخد 20 ثانية لأن السيرفر بيعيد كل operation من ساعة ما اتعمل. الحل إيه؟',
      ),
      options: [
        'Delete operations older than a month',
        'Switch to saving the whole file on every keystroke',
        'Move the document to a CDN',
        'Write periodic snapshots and replay only the operations after the latest one; compact old ops into versions',
      ],
      answer: 3,
      explanation: t(
        'Event sourcing + **snapshots**: open = latest snapshot + recent ops. Deleting ops breaks history and legal hold (C3); whole-file saves lose concurrent edits; a CDN does not help mutable state.',
        'Event sourcing + **snapshots**: الفتح = آخر snapshot + الـ ops الأخيرة. مسح الـ ops بيبوّظ الـ history والـ legal hold (C3)؛ وحفظ الملف كله بيضيّع التعديلات المتزامنة؛ والـ CDN مبيفيدش مع state بيتغير.',
      ),
    },
  ],
}
