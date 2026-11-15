import type { QuizQuestion } from '../../types'
import { t } from '../helpers'

/** "Check your understanding" for training case 7 (LiveCast, live streaming). Ordered easy → hard. */
export const quizG: Record<string, QuizQuestion[]> = {
  'w6-case-live': [
    {
      level: 'recall',
      question: t(
        'Which style best fits LiveCast’s media path from transcoding to packaging?',
        'أنهي style أنسب لمسار الميديا في LiveCast من الـ transcoding للـ packaging؟',
      ),
      options: [
        'Peer-to-peer, so viewers share the transcoding work',
        'Real-time Pipe-and-Filter: independent filters connected by streaming pipes',
        'Synchronous request/response between the transcoder and the packager',
        'A shared database that every stage reads and writes',
      ],
      answer: 1,
      explanation: t(
        'The media is a stream transformed step by step — transcode, then package — by filters that share no state, which is **Pipe-and-Filter**, run in real time. Request/response is tempting because each step “calls” the next, but it would make each filter wait for a reply instead of streaming frames through.',
        'الميديا stream بيتحوّل خطوة خطوة — transcode وبعدين package — بـ filters مش بيشاركوا state، وده **Pipe-and-Filter** شغال في الـ real time. والـ request/response مغري لأن كل خطوة “بتنادي” اللي بعدها، بس ده هيخلّي كل filter يستنى رد بدل ما الفريمات تعدّي في stream.',
      ),
    },
    {
      level: 'understand',
      question: t(
        'Streamify’s ingestion uses **durable queues** between filters. Why does LiveCast’s live pipeline use in-memory streaming pipes instead?',
        'الـ ingestion في Streamify بيستخدم **queues durable** بين الـ filters. ليه الـ pipeline اللايف في LiveCast بيستخدم pipes بتعمل stream في الميموري بدالها؟',
      ),
      options: [
        'Durable queues cannot carry video data',
        'Live content is cheaper to store, so durability is not worth paying for',
        'Message brokers are forbidden by the broadcast-rights contract',
        'A frame that arrives 30 s late is already useless, so recovery must come from a parallel redundant pipeline, not from replaying a queue',
      ],
      answer: 3,
      explanation: t(
        'Replaying a queue fixes *batch* work, where late is fine. In live video, late is failure (QA1), so LiveCast drops late frames and survives crashes with **1 + 1 redundancy**. “Durable queues cannot carry video” is wrong — they can; they just do not help when the data expires in seconds.',
        'إعادة تشغيل queue بتصلّح شغل الـ *batch*، اللي التأخير فيه عادي. في الفيديو اللايف التأخير يعني فشل (QA1)، فـ LiveCast بترمي الفريمات المتأخرة وبتعدّي الأعطال بـ **redundancy من نوع 1 + 1**. و“الـ queues الـ durable متقدرش تشيل فيديو” غلط — تقدر؛ هي بس مبتفيدش لما الداتا بتنتهي صلاحيتها في ثواني.',
      ),
    },
    {
      level: 'understand',
      question: t(
        'Why is normal chat delivered **at-most-once** while subscription and ad-impression events are delivered **at-least-once**?',
        'ليه الشات العادي بيتوصّل **at-most-once** بينما events الاشتراكات وظهور الإعلانات بتتوصّل **at-least-once**؟',
      ),
      options: [
        'Losing one chat message is harmless and keeps fan-out cheap, while a lost revenue event means lost money (QA5)',
        'Chat messages are too large to retry',
        'At-least-once delivery is only possible for events stored in a relational database',
        'Chat runs over WebSocket, which cannot deliver a message twice',
      ],
      answer: 0,
      explanation: t(
        'The delivery guarantee is chosen **per message type** from what a loss costs. Chat at 8 M pushes/s cannot afford retries and dedupe for every message; money cannot afford losses. The WebSocket option confuses the transport with the guarantee — the guarantee is a design choice on top.',
        'ضمان التوصيل بيتختار **حسب نوع الرسالة** من تمن ضياعها. الشات بـ 8 M push/ثانية ميقدرش يتحمل retries وdedupe لكل رسالة؛ والفلوس متقدرش تتحمل ضياع. واختيار الـ WebSocket بيخلط بين وسيلة النقل والضمان — الضمان اختيار تصميمي فوقها.',
      ),
    },
    {
      level: 'apply',
      question: t(
        'The league adds a rule: viewers outside Egypt and Saudi Arabia must not see the final. Parts are cached at CDN edges and shared by everyone. Where should the check go?',
        'الدوري بيضيف قاعدة: المشاهدين برّه مصر والسعودية ميشوفوش النهائي. والـ parts متخزنة cache على أطراف الـ CDN ومشتركة بين الكل. الفحص المفروض يبقى فين؟',
      ),
      options: [
        'In the transcoder, which produces a separate encrypted ladder for each country',
        'In the player app, which hides the video if the phone’s settings show another country',
        'In playback auth: a server-side geo check before issuing a short-lived signed token, which the CDN edge validates for every request',
        'In the chat service, which bans viewers from other countries',
      ],
      answer: 2,
      explanation: t(
        'C1 needs a **trusted, central** check (Client-Server), and derived constraints 1–2 say the media path must not wait on control services and parts must stay identical for caching. A signed token does both. The player-side check is the tempting wrong answer: the client cannot be trusted to enforce rights.',
        'C1 محتاج فحص **موثوق ومركزي** (Client-Server)، والـ derived constraints 1–2 بيقولوا إن مسار الميديا ميستناش services التحكم والـ parts لازم تفضل متطابقة عشان الـ cache. والـ token الموقّع بيعمل الاتنين. والفحص في الـ player هو الإجابة الغلط المغرية: الـ client مينفعش نثق فيه إنه يطبّق الحقوق.',
      ),
    },
    {
      level: 'apply',
      question: t(
        'To cut the 32 Tbps bill, someone proposes WebRTC peer-assisted delivery for the final. 70 % of viewers are on phones and the latency target is 5 s. What is the best architectural response?',
        'عشان يقلّلوا فاتورة الـ 32 Tbps، حد اقترح توصيل بمساعدة peers بـ WebRTC للنهائي. و70 % من المشاهدين على موبايلات وهدف الـ latency هو 5 ثواني. إيه أحسن رد معماري؟',
      ),
      options: [
        'Accept it: P2P worked for Streamify, so it will work here',
        'Reject it for now in an ADR: phones are poor peers and a 5 s budget leaves almost no time to find peers; record the conditions (desktop/TV audience, ≥ 10 s mode) that would reopen it',
        'Accept it, but remove the CDN entirely to save even more',
        'Reject P2P forever, because it can never satisfy any quality attribute',
      ],
      answer: 1,
      explanation: t(
        'Decisions follow **context**. Streamify’s P2P fitted desktops and audio that could be fetched ahead; here the content is seconds old and most viewers are mobile. “Reject forever” is also wrong — a good ADR states the conditions under which the answer would change.',
        'القرارات بتمشي ورا **السياق**. الـ P2P في Streamify كان مناسب للـ desktops وللصوت اللي ممكن يتجاب بدري؛ هنا المحتوى عمره ثواني وأغلب المشاهدين موبايل. و“ارفضه للأبد” برضه غلط — الـ ADR الكويس بيقول الظروف اللي الإجابة هتتغير فيها.',
      ),
    },
  ],
}
