import type { Lesson } from '../../types'
import { part, t } from '../helpers'

/** PDF pages 9, 10 and 12: blackboard and shared memory, committee / debate, swarm. */
export const decentralized: Lesson = {
  id: 'w8-decentralized',
  weekId: 'week-8',
  order: 3,
  title: 'Decentralized Shapes: Blackboard, Committee, Swarm',
  shortTitle: 'Decentralized shapes',
  slides: [9, 10, 12],
  minutes: 12,
  tldr: t(
    'Here no central planner hands out the work. **Blackboard**: agents coordinate through **shared state** (a Git repo, a database) instead of messages, and inherit its consistency problems. **Committee**: several agents answer the **same** question and a judge or vote decides, which fails if they are not independent. **Swarm**: peers negotiate directly with no permanent coordinator, at **O(n²)** communication cost.',
    'هنا مفيش central planner بيوزّع الشغل. **Blackboard**: الـ agents بتنسّق عن طريق **shared state** (Git repo أو database) بدل الرسايل، وبتورث مشاكل الـ consistency بتاعته. **Committee**: كذا agent بيجاوبوا على **نفس** السؤال وjudge أو تصويت بيحسم، وبتفشل لو مش مستقلين. **Swarm**: peers بيتفاوضوا مباشرة من غير منسّق دايم، وبتكلفة تواصل **O(n²)**.',
  ),
  blocks: [
    part(t('1 · Blackboard and shared memory', '1 · الـ Blackboard والـ shared memory')),
    {
      kind: 'definition',
      term: 'Blackboard',
      definition: t('Agents coordinate through shared state instead of direct messages.', 'الـ agents بتنسّق عن طريق shared state بدل الرسايل المباشرة.'),
      detail: t('The workspace may be a database, a vector store, a filesystem, a Git repo or a task graph.', 'الـ workspace ممكن يبقى database أو vector store أو filesystem أو Git repo أو task graph.'),
    },
    {
      kind: 'idea',
      title: 'The kitchen whiteboard',
      icon: 'notebook',
      tone: 'teal',
      text: t('Each agent looks at the board, does what it can, and writes the result back. The next step **emerges** from what is on the board.', 'كل agent بيبص على السبورة، ويعمل اللي يقدر عليه، ويكتب النتيجة. والخطوة الجاية **بتظهر** من اللي مكتوب.'),
      analogy: t('Flatmates sharing a shopping list on the fridge. Nobody calls anybody. Someone writes “milk”, and whoever goes out buys it and crosses it off.', 'شباب ساكنين مع بعض وفيه ليستة طلبات على التلاجة. محدش بيكلّم حد. واحد كتب “لبن”، واللي نازل بيجيبه ويشطب عليه.'),
    },
    {
      kind: 'diagram',
      id: 'w8-shared-state',
      title: t('Blackboard and committee', 'الـ Blackboard والـ Committee'),
    },
    {
      kind: 'versus',
      left: { title: 'Why it is attractive', icon: 'up', tone: 'teal' },
      right: { title: 'What you now own', icon: 'down', tone: 'rose' },
      rows: [
        { aspect: 'Membership', left: t('Agents can **join or leave without rewiring**.', 'الـ agents بتدخل وتخرج **من غير إعادة توصيل**.'), right: t('**Concurrency control:** two agents edit the same file.', '**Concurrency control:** اتنين agents بيعدّلوا نفس الملف.') },
        { aspect: 'State', left: t('The shared state is **durable and inspectable**: you can read it after a crash.', 'الـ shared state **دايم وتقدر تفتحه**: تقراه حتى بعد crash.'), right: t('**Consistency and versioning:** an agent may act on stale state.', '**Consistency وversioning:** agent ممكن يشتغل على حالة قديمة.') },
        { aspect: 'History', left: t('Git gives you a task list, commits and history for free.', 'Git بيدّيك task list وcommits وhistory جاهزين.'), right: t('**Provenance and garbage collection:** who wrote this, and is it still needed?', '**Provenance وgarbage collection:** مين كتب ده، ولسه محتاجينه؟') },
      ],
      verdict: t('**Task:** emerges from shared state · **Control:** none central · **Comms:** indirect, via the workspace.', '**Task:** بيظهر من الـ shared state · **Control:** مفيش مركزي · **Comms:** غير مباشر عن طريق الـ workspace.'),
    },

    part(t('2 · Committee / debate', '2 · الـ Committee / debate')),
    {
      kind: 'definition',
      term: 'Committee / debate',
      definition: t('Agents propose and discuss, then a judge or a vote resolves the disagreement.', 'الـ agents بتقترح وتتناقش، وبعدين judge أو تصويت بيحسم الخلاف.'),
      detail: t('It is **one task, repeated in parallel**, unlike supervisor–worker, where each worker has a different task.', 'هي **task واحدة متكررة بالتوازي**، عكس الـ supervisor–worker اللي كل worker فيه ليه task مختلفة.'),
    },
    {
      kind: 'callout',
      tone: 'warning',
      title: t('The failure mode: agreement without independence', 'طريقة الفشل: اتفاق من غير استقلال'),
      body: t('Same model and same context give the **same blind spot**. Two graders who share a mistake agree confidently, and the judge sees no disagreement to resolve. This is **groupthink**. Independence comes from **different models, prompts or evidence**, and from answering **before** reading each other.', 'نفس الـ model ونفس الـ context معناهم **نفس النقطة العمياء**. اتنين graders عندهم نفس الغلطة هيتفقوا بثقة، والـ judge مش هيشوف خلاف يحسمه. ده **groupthink**. والاستقلال بييجي من **models أو prompts أو أدلة مختلفة**، ومن إن كل واحد يجاوب **قبل** ما يقرا إجابة التاني.'),
    },
    {
      kind: 'table',
      caption: t('Committee card', 'كارت الـ Committee'),
      headers: ['Aspect', 'Answer'],
      rows: [
        [t('**Task**'), t('One task, repeated in parallel.', 'task واحدة متكررة بالتوازي.')],
        [t('**Control**'), t('The judge decides.', 'الـ judge بيقرر.')],
        [t('**Comms**'), t('Among peers, then to the judge.', 'بين الـ peers، وبعدين للـ judge.')],
        [t('**Strength**'), t('Improves accuracy on **judgment-heavy** tasks, such as essay grading.', 'بيحسّن الدقة في الـ tasks اللي محتاجة **حكم وتقدير**، زي تصحيح المقالات.')],
        [t('**Weakness**'), t('Groupthink, and you pay several times for one answer.', 'groupthink، وكمان بتدفع كذا مرة عشان إجابة واحدة.')],
      ],
    },

    part(t('3 · Swarm', '3 · الـ Swarm')),
    {
      kind: 'definition',
      term: 'Swarm',
      definition: t('No permanent coordinator: agents negotiate and exchange findings directly.', 'مفيش منسّق دايم: الـ agents بتتفاوض وتتبادل النتايج مباشرة.'),
      detail: t('Example: warehouse robots negotiating who picks which order.', 'مثال: روبوتات مخزن بتتفاوض مين ياخد أنهي أوردر.'),
    },
    {
      kind: 'diagram',
      id: 'w8-swarm',
      title: t('Why a full mesh gets loud', 'ليه الـ full mesh بيبقى زحمة'),
      caption: t('Going from 4 to 16 agents is 4 times the agents and **20 times the links**.', 'من 4 لـ 16 agent يعني 4 أضعاف الـ agents و**20 ضعف الروابط**.'),
    },
    {
      kind: 'cards',
      title: t('Five protocols a swarm must have', 'خمس protocols الـ swarm لازم يبقى عنده'),
      columns: 3,
      items: [
        { icon: 'radar', title: 'Discovery', tone: 'blue', body: t('Who else is here?', 'مين موجود غيري؟') },
        { icon: 'map', title: 'Addressing', tone: 'teal', body: t('How do I reach them?', 'أوصلهم إزاي؟') },
        { icon: 'clock', title: 'Synchronization', tone: 'violet', body: t('Who acts first when two want the same thing?', 'مين يبدأ لما اتنين عايزين نفس الحاجة؟') },
        { icon: 'flag', title: 'Termination', tone: 'amber', body: t('How do we all know we are done?', 'نعرف كلنا إننا خلصنا إزاي؟') },
        { icon: 'handshake', title: 'Trust', tone: 'rose', body: t('Should I believe this message?', 'أصدّق الرسالة دي؟') },
      ],
    },
    {
      kind: 'versus',
      left: { title: 'Strength', icon: 'up', tone: 'teal' },
      right: { title: 'Weakness', icon: 'down', tone: 'rose' },
      rows: [
        { aspect: 'Failure', left: t('No coordinator to bottleneck or fail; work continues as peers **drop in and out**.', 'مفيش منسّق يتخنق أو يقع؛ والشغل بيكمّل والـ peers **داخلة وخارجة**.'), right: t('Conflict resolution is hard.', 'حل الخلافات صعب.') },
        { aspect: 'Cost', left: t('Decisions are local and immediate.', 'القرارات محلية وفورية.'), right: t('Communication complexity is **O(n²)**.', 'تكلفة التواصل **O(n²)**.') },
      ],
      verdict: t('**Rarely used in products.** It is the P2P style of Week 5 with the same gift (no single point of failure) and the same bill (coordination).', '**نادرًا ما بيتستخدم في المنتجات.** هو الـ P2P style بتاع الأسبوع الخامس، بنفس الميزة (مفيش single point of failure) ونفس الفاتورة (التنسيق).'),
    },
    {
      kind: 'table',
      caption: t('The three side by side', 'التلاتة جنب بعض'),
      headers: ['', 'Blackboard', 'Committee', 'Swarm'],
      rows: [
        [t('**Task**'), t('Emerges from shared state', 'بيظهر من الـ shared state'), t('One task, repeated', 'task واحدة متكررة'), t('Negotiated locally', 'بالتفاوض المحلي')],
        [t('**Control**'), t('None central', 'مفيش مركزي'), t('The judge decides', 'الـ judge بيقرر'), t('No permanent coordinator', 'مفيش منسّق دايم')],
        [t('**Comms**'), t('Indirect, via workspace', 'غير مباشر عن طريق الـ workspace'), t('Peers, then the judge', 'الـ peers وبعدين الـ judge'), t('All-to-all, O(n²)', 'الكل مع الكل، O(n²)')],
      ],
    },
  ],
  keyTerms: [
    { term: 'Blackboard', definition: t('Coordination through a shared workspace (database, files, Git repo) instead of messages.', 'تنسيق عن طريق workspace مشترك (database أو ملفات أو Git repo) بدل الرسايل.') },
    { term: 'Provenance', definition: t('Knowing who wrote a piece of shared state, when and from what.', 'إنك تعرف مين كتب جزء من الـ shared state، وإمتى، ومن إيه.') },
    { term: 'Stale state', definition: t('Acting on a version of the data that has already changed.', 'إنك تشتغل على نسخة من الداتا اتغيرت خلاص.') },
    { term: 'Committee / debate', definition: t('Several agents answer the same question; a judge or a vote resolves disagreement.', 'كذا agent بيجاوبوا على نفس السؤال؛ وjudge أو تصويت بيحسم الخلاف.') },
    { term: 'Groupthink', definition: t('Agreement without independence: same model and context, same blind spot.', 'اتفاق من غير استقلال: نفس الـ model والـ context، ونفس النقطة العمياء.') },
    { term: 'Swarm', definition: t('Peers that negotiate directly with no permanent coordinator.', 'peers بيتفاوضوا مباشرة من غير منسّق دايم.') },
    { term: 'O(n²) communication', definition: t('In a full mesh, links = n(n−1)/2: double the agents, about four times the talking.', 'في الـ full mesh الروابط = n(n−1)/2: ضعف الـ agents يعني حوالي أربع أضعاف الكلام.') },
  ],
  recap: [
    t('Blackboard: join or leave without rewiring, durable state; you own consistency, concurrency, provenance, versioning, garbage collection.', 'الـ blackboard: دخول وخروج من غير إعادة توصيل، وحالة دايمة؛ وعليك الـ consistency والـ concurrency والـ provenance والـ versioning والـ garbage collection.'),
    t('Committee: one task repeated, then a judge. Good for judgment; useless without independence.', 'الـ committee: task واحدة متكررة وبعدين judge. كويسة للتقدير؛ وملهاش فايدة من غير استقلال.'),
    t('Swarm: no coordinator to fail, O(n²) messages, hard conflict resolution, rare in products.', 'الـ swarm: مفيش منسّق يقع، ورسايل O(n²)، وحل الخلافات صعب، ونادر في المنتجات.'),
    t('A swarm needs protocols for discovery, addressing, synchronization, termination and trust.', 'الـ swarm محتاج protocols للـ discovery والـ addressing والـ synchronization والـ termination والـ trust.'),
  ],
}
