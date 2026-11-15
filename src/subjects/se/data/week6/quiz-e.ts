import type { QuizQuestion } from '../../types'
import { t } from '../helpers'

/** Quiz questions for training cases 3 (video conferencing) and 4 (car OTA updates). Ordered easy → hard. */
export const quizE: Record<string, QuizQuestion[]> = {
  'w6-case-video': [
    {
      level: 'recall',
      question: t(
        'In a full-mesh (pure P2P) video call with **N** participants, how many video streams must each participant upload?',
        'في مكالمة فيديو mesh كاملة (P2P خالص) فيها **N** مشارك، كل مشارك لازم يرفع كام video stream؟',
      ),
      options: ['1', 'N − 1', 'N', 'N × (N − 1)'],
      answer: 1,
      explanation: t(
        'Each participant sends a separate copy to every other participant: **N − 1**. N × (N − 1) is the total number of streams in the whole call, not the upload of one person.',
        'كل مشارك بيبعت نسخة منفصلة لكل مشارك تاني: **N − 1**. أما N × (N − 1) فده عدد الـ streams في المكالمة كلها، مش الـ upload بتاع شخص واحد.',
      ),
    },
    {
      level: 'understand',
      question: t(
        'Why does MeetLoop use an **SFU** rather than an **MCU** for group calls?',
        'ليه MeetLoop بيستخدم **SFU** بدل **MCU** في مكالمات المجموعات؟',
      ),
      options: [
        'An MCU cannot handle more than two participants',
        'An SFU needs no network connection to the clients',
        'An SFU forwards packets without decoding them, so it adds little delay and CPU and can carry end-to-end encrypted media',
        'An SFU sends each client a single mixed stream, which saves the clients’ download bandwidth',
      ],
      answer: 2,
      explanation: t(
        'The SFU **forwards** without decoding: cheap, low delay, compatible with E2EE payloads. The last option describes an **MCU** — tempting, but that one-stream saving costs decode-mix-encode CPU, extra delay and the loss of E2EE.',
        'الـ SFU **بيمرّر** من غير decode: رخيص، وتأخير قليل، وبيشتغل مع payloads الـ E2EE. والاختيار الأخير بيوصف **MCU** — مغري، بس توفير الـ stream الواحد ده تمنه CPU للـ decode والدمج والـ encode، وتأخير زيادة، وضياع الـ E2EE.',
      ),
    },
    {
      level: 'understand',
      question: t(
        'Chat messages go through the pub/sub broker, but audio does not. Why?',
        'رسايل الشات بتعدّي على الـ pub/sub broker، بس الصوت لأ. ليه؟',
      ),
      options: [
        'Late audio is useless, so it needs a direct low-latency path; chat must not be lost, so it can wait safely in a durable broker',
        'Audio files are too large to fit in a message broker',
        'Brokers cannot encrypt audio',
        'Chat needs lower latency than audio',
      ],
      answer: 0,
      explanation: t(
        'The two flows need **opposite** connector properties. Audio is loss-tolerant but delay-intolerant (drop late packets); chat is delay-tolerant but loss-intolerant (store and deliver). Size and encryption are not the deciding factors.',
        'المسارين محتاجين خصايص connector **عكس بعض**. الصوت بيستحمل الفقد بس مبيستحملش التأخير (ارمي الـ packets المتأخرة)؛ والشات بيستحمل التأخير بس مبيستحملش الفقد (خزّن ووصّل). والحجم والتشفير مش هما اللي بيحسموا.',
      ),
    },
    {
      level: 'apply',
      question: t(
        'A hospital requires **E2EE for every meeting** and also asks for cloud **recording with automatic transcription**. What is the architect’s answer?',
        'مستشفى طالبة **E2EE في كل اجتماع** وكمان **تسجيل على السحابة مع تفريغ نصي أوتوماتيك**. المعماري يرد بإيه؟',
      ),
      options: [
        'Enable both: the SFU can decrypt E2EE media for the recording bot',
        'Use an MCU, because it can mix encrypted streams',
        'Store the encrypted media and transcribe it later without keys',
        'State the trade-off: with E2EE the servers cannot see the media, so recording and transcription must run on a participant’s device (with consent) or E2EE must be off for those meetings',
      ],
      answer: 3,
      explanation: t(
        'This is a **trade-off point**: E2EE improves privacy but removes server-side media features. If the SFU could decrypt, it would not be end-to-end. The architect makes the conflict explicit and offers the options, instead of pretending both hold.',
        'دي **trade-off point**: الـ E2EE بيحسّن الخصوصية بس بيشيل مميزات الميديا على السيرفر. ولو الـ SFU قدر يفك التشفير، يبقى مش end-to-end. والمعماري بيوضّح التعارض ويعرض الاختيارات، بدل ما يدّعي إن الاتنين متحققين.',
      ),
    },
    {
      level: 'apply',
      question: t(
        'Monitoring shows direct P2P now fails for **40 %** of 1:1 calls (corporate networks block UDP), so they fall back to TURN. What does the hybrid-media ADR suggest?',
        'المراقبة بتقول إن الـ P2P المباشر بقى بيفشل في **40 %** من مكالمات الـ 1:1 (شبكات الشركات بتقفل UDP)، فبيرجعوا لـ TURN. الـ ADR بتاع الميديا الهجين بيقترح إيه؟',
      ),
      options: [
        'Nothing changes; P2P is always cheaper',
        'A revisit condition has triggered: most 1:1 calls go through a relay server anyway, so consider sending 1:1 calls through the SFU and dropping the second media path',
        'Switch all meetings to a full mesh',
        'Move audio onto the message bus to get around the firewall',
      ],
      answer: 1,
      explanation: t(
        'The ADR listed “the TURN fallback rate climbs” as a **revisit** condition. A TURN relay is a server, so the cost saving shrinks while two code paths remain. Like Streamify’s P2P → CDN, the decision is superseded when its context changes.',
        'الـ ADR كان كاتب “نسبة الرجوع لـ TURN تزيد” كشرط **مراجعة**. والـ TURN relay ده سيرفر، فالتوفير بيقل والـ code paths الاتنين لسه موجودين. وزي الـ P2P ← CDN في Streamify، القرار بيتستبدل لما السياق بتاعه يتغير.',
      ),
    },
  ],
  'w6-case-ota': [
    {
      level: 'recall',
      question: t('What do **A/B partitions** give an OTA update?', 'الـ **A/B partitions** بتدّي تحديث الـ OTA إيه؟'),
      options: [
        'Faster downloads, because two copies download in parallel',
        'Two different feature sets the driver can switch between',
        'The new image is written to the inactive copy while the car runs on the active one, and the car can boot back to the old copy if the new one fails',
        'Encryption of the update package',
      ],
      answer: 2,
      explanation: t(
        'A/B is about **safety**: install without touching the running copy, switch at a safe moment, roll back on failure. It does not speed up downloads or encrypt anything.',
        'الـ A/B موضوعه **الأمان**: تسطّب من غير ما تلمس النسخة الشغالة، وتبدّل في لحظة آمنة، وترجع لو فشل. مبيسرّعش التنزيل ومبيشفّرش حاجة.',
      ),
    },
    {
      level: 'understand',
      question: t(
        'Downloads already use HTTPS. Why must the car still **verify signatures itself**?',
        'التنزيلات بتستخدم HTTPS أصلًا. ليه العربية لازم برضه **تتحقق من التوقيعات بنفسها**؟',
      ),
      options: [
        'TLS protects only the connection; a compromised server or CDN could still serve a malicious package, so the car checks end-to-end signatures',
        'HTTPS is too slow for large files',
        'Regulators forbid HTTPS in vehicles',
        'Signatures make the download smaller',
      ],
      answer: 0,
      explanation: t(
        'TLS proves *who you are talking to*, not *that the file is genuine*. If the CDN itself is compromised, TLS happily delivers the bad file. End-to-end signatures checked on the car close that gap (derived constraint 1).',
        'الـ TLS بيثبت *إنت بتكلم مين*، مش *إن الملف أصلي*. لو الـ CDN نفسه اتخترق، الـ TLS هيوصّل الملف الوحش عادي. والتوقيعات اللي بتتحقق في العربية بتقفل الثغرة دي (derived constraint 1).',
      ),
    },
    {
      level: 'understand',
      question: t(
        'Why is the release process designed as **Pipe-and-Filter** instead of one release service?',
        'ليه عملية الإصدار متصممة **Pipe-and-Filter** بدل خدمة إصدار واحدة؟',
      ),
      options: [
        'Because Pipe-and-Filter has the lowest latency of all styles',
        'Because filters share one database, which keeps releases consistent',
        'Because cars can call each filter directly',
        'Because each gate (scan, test, delta, approve, sign) is an independent stage that can be added, scaled or re-run from its durable input queue',
      ],
      answer: 3,
      explanation: t(
        'Independent filters linked by durable queues give **extensibility** (add a new scanner), **restartability** and a clear audit trail. Latency is actually its weakness — acceptable here because a release takes hours anyway — and filters must **not** share state.',
        'الـ filters المستقلة المتوصلة بـ durable queues بتدّي **قابلية توسع** (تضيف scanner جديد)، و**إعادة تشغيل**، وaudit trail واضح. والـ latency هي نقطة ضعفه أصلًا — ومقبولة هنا لأن الإصدار بياخد ساعات كده كده — والـ filters **ممنوع** تشارك state.',
      ),
    },
    {
      level: 'apply',
      question: t(
        'Wave 1 (1 % of the fleet = 50 000 cars) shows **0.3 %** install failures. The halt threshold is 0.1 %. What should the architecture do?',
        'Wave 1 (1 % من الأسطول = 50 000 عربية) فيها **0.3 %** فشل تسطيب. وحد الإيقاف 0.1 %. الـ architecture المفروض تعمل إيه؟',
      ),
      options: [
        'Continue to wave 2 so that more data is collected',
        'The orchestrator halts the campaign automatically; failed cars have already rolled back to their old image; engineers investigate before any further wave',
        'Push the update to the whole fleet at once to finish quickly',
        'Ask each driver to reinstall the update manually',
      ],
      answer: 1,
      explanation: t(
        'This is QA3 in action: install events flow over the bus to analytics, which signals the orchestrator to **halt**. A/B rollback (ADR-F1) has protected the ~150 affected cars. Widening the rollout would multiply the damage.',
        'ده QA3 بيشتغل: events التسطيب بتمشي على الـ bus للتحليلات، اللي بتبلّغ الـ orchestrator **يوقف**. والـ A/B rollback (ADR-F1) حمى الـ ~150 عربية المتأثرين. وتوسيع الـ rollout كان هيضاعف الضرر.',
      ),
    },
    {
      level: 'apply',
      question: t(
        'An engineer proposes that cars share update packages **peer-to-peer**, “as early Spotify did”, to cut cellular costs. What is the strongest rejection?',
        'مهندس بيقترح إن العربيات تشارك packages التحديث **peer-to-peer**، “زي ما Spotify عمل زمان”، عشان تقلل تكلفة الموبايل. إيه أقوى رفض؟',
      ),
      options: [
        'P2P is an old style and should not be used in new systems',
        'P2P cannot transfer files larger than 100 MB',
        'Cars have no network connection at all',
        'Parked cars are asleep, both ends pay cellular data, and every peer is an untrusted source — while the CDN plus deltas and Wi-Fi cut cost without those risks',
      ],
      answer: 3,
      explanation: t(
        'A strong rejection names the **changed context**: Streamify’s peers were awake desktops with free upload; cars are none of that, and peers widen the attack surface and weaken the audit. “Old style” is fashion, not an argument.',
        'الرفض القوي بيسمّي **السياق اللي اتغير**: الـ peers في Streamify كانوا desktops صاحية بـ upload ببلاش؛ والعربيات مفيهاش أي حاجة من دي، والـ peers بيوسعوا مساحة الهجوم وبيضعفوا الـ audit. وقول “style قديم” ده موضة، مش حجة.',
      ),
    },
  ],
}
