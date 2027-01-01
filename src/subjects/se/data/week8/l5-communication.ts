import type { Lesson } from '../../types'
import { part, t } from '../helpers'

/** PDF pages 16–22: four dimensions of communication, medium, channels, message format, semantics, design space. */
export const communication: Lesson = {
  id: 'w8-communication',
  weekId: 'week-8',
  order: 5,
  title: 'How Agents Talk: Four Design Dimensions',
  shortTitle: 'Agent communication',
  slides: [16, 17, 18, 19, 20, 21, 22],
  minutes: 16,
  tldr: t(
    'Agent communication has four dimensions: **topology** (who can talk to whom), **medium** (messages, shared memory or files), **channel** (point-to-point, broadcast, pub–sub, request–response…) and **format & semantics** (how a message is structured and what it means). The rule that matters most: **natural language for content, structured protocol for coordination**, so the runtime can route, retry and stop without asking an LLM what a message meant.',
    'تواصل الـ agents ليه أربع أبعاد: **topology** (مين يقدر يكلّم مين)، و**medium** (رسايل أو shared memory أو ملفات)، و**channel** (point-to-point أو broadcast أو pub–sub أو request–response…)، و**format & semantics** (الرسالة شكلها إيه ومعناها إيه). وأهم قاعدة: **لغة طبيعية للمحتوى، وprotocol منظم للتنسيق**، فالـ runtime يقدر يوجّه ويعيد ويوقف من غير ما يسأل LLM الرسالة معناها إيه.',
  ),
  blocks: [
    part(t('The four dimensions', 'الأربع أبعاد')),
    {
      kind: 'case',
      label: 'Running example',
      title: 'A research agent with three helpers',
      beats: [
        { label: 'Ask', icon: 'user', tone: 'blue', text: t('The user asks the **Research Agent** a question.', 'المستخدم بيسأل الـ **Research Agent** سؤال.') },
        { label: 'Fan out', icon: 'split', tone: 'violet', text: t('It delegates to a **Web**, a **Coding** and a **Data** agent.', 'بيوزّع على **Web** و**Coding** و**Data** agents.') },
        { label: 'Fan in', icon: 'target', tone: 'teal', text: t('Their results are combined into one **final answer**.', 'والنتايج بتتجمع في **إجابة نهائية** واحدة.') },
      ],
      lesson: t('Every arrow in this picture is a design decision. This lesson is about the arrows.', 'كل سهم في الصورة دي قرار تصميم. والدرس ده عن الأسهم.'),
    },
    {
      kind: 'cards',
      title: t('Four questions for every arrow', 'أربع أسئلة لكل سهم'),
      columns: 2,
      numbered: true,
      items: [
        { title: 'Topology', tone: 'blue', tag: 'who ↔ whom', body: t('**Who can talk to whom?** Supervisor–worker, peer-to-peer. The architecture already decided this.', '**مين يقدر يكلّم مين؟** supervisor–worker أو peer-to-peer. والـ architecture حددته خلاص.') },
        { title: 'Medium', tone: 'teal', tag: 'through what', body: t('**How is information exchanged?** Messages, shared memory, files, a database.', '**المعلومات بتتبادل عن طريق إيه؟** رسايل أو shared memory أو ملفات أو database.') },
        { title: 'Channel', tone: 'amber', tag: 'in which pattern', body: t('**How is information passed?** P2P, broadcast, pub–sub, shared state, request–response.', '**المعلومات بتتنقل بأنهي أسلوب؟** P2P أو broadcast أو pub–sub أو shared state أو request–response.') },
        { title: 'Format and semantics', tone: 'violet', tag: 'meaning what', body: t('**How is a message structured, and what does it express?** Delegate, report, ask, handoff, cancel.', '**الرسالة متركّبة إزاي، وبتعبّر عن إيه؟** delegate أو report أو ask أو handoff أو cancel.') },
      ],
    },

    part(t('Medium: what carries the information?', 'الـ Medium: إيه اللي بيشيل المعلومة؟')),
    {
      kind: 'table',
      caption: t('Three media', 'تلات وسائط'),
      headers: ['Medium', 'How it works', 'Example'],
      rows: [
        [t('**Message passing**'), t('Agents send explicit messages over a queue or bus.', 'الـ agents بتبعت رسايل صريحة على queue أو bus.'), t('The coder posts a result to the orchestrator’s inbox.', 'الـ coder بيبعت نتيجة لـ inbox الـ orchestrator.')],
        [t('**Shared memory**'), t('One **in-process** state object every agent reads and writes.', 'state object واحد **في نفس الـ process** كل agent بيقرا ويكتب فيه.'), t('A shared task list, updated as work completes.', 'task list مشتركة بتتحدّث لما الشغل يخلص.')],
        [t('**Files and artifacts** (incl. DB)'), t('Work products are handed over through a file store.', 'نواتج الشغل بتتسلّم عن طريق file store.'), t('The researcher writes `notes.md`; the writer opens it.', 'الـ researcher بيكتب `notes.md`؛ والـ writer بيفتحه.')],
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: t('Large results belong in files', 'النتايج الكبيرة مكانها ملفات'),
      body: t('A 40-page report pasted into a message fills the receiver’s context window. Send the **path** and a two-line summary, and let the receiver open what it needs.', 'تقرير 40 صفحة جوّه رسالة بيملا الـ context window بتاع اللي بيستلم. ابعت الـ **path** وملخص سطرين، وخلّيه يفتح اللي محتاجه.'),
    },

    part(t('Channel: in which pattern does it travel?', 'الـ Channel: بتتنقل بأنهي أسلوب؟')),
    {
      kind: 'cards',
      title: t('Six channels', 'ست channels'),
      columns: 3,
      items: [
        { icon: 'target', title: 'Direct point-to-point', tone: 'blue', body: t('The planner hands a task spec to the coder agent.', 'الـ planner بيسلّم task spec للـ coder agent.') },
        { icon: 'megaphone', title: 'Broadcast', tone: 'amber', body: t('The orchestrator tells **every** agent the build failed.', 'الـ orchestrator بيبلّغ **كل** الـ agents إن الـ build فشل.') },
        { icon: 'radar', title: 'Publish–subscribe', tone: 'violet', body: t('Agents subscribe to a “new ticket” topic and react.', 'الـ agents مشتركة في topic اسمه “new ticket” وبتتفاعل.') },
        { icon: 'notebook', title: 'Shared blackboard', tone: 'rose', body: t('Agents read and write one shared findings scratchpad.', 'الـ agents بتقرا وتكتب في scratchpad واحد للنتايج.') },
        { icon: 'repeat', title: 'Request–response', tone: 'teal', body: t('An agent queries a retrieval agent and **waits** for documents.', 'agent بيسأل retrieval agent و**بيستنى** المستندات.') },
        { icon: 'package', title: 'Artifact passing', tone: 'lime', body: t('One agent writes `report.md`; the next reads it.', 'agent بيكتب `report.md`؛ واللي بعده بيقراه.') },
      ],
    },
    {
      kind: 'myths',
      items: [
        {
          myth: t('“Broadcast is safest: everyone stays informed.”', '“الـ broadcast أأمن: الكل عنده خبر.”'),
          fact: t('Every receiver **pays for it in context**. Broadcast only when **all must know**, such as “stop, the build is broken”.', 'كل مستلم **بيدفع من الـ context بتاعه**. استخدم broadcast بس لما **الكل لازم يعرف**، زي “اقفوا، الـ build واقع”.'),
        },
        {
          myth: t('“Pub–sub and broadcast are the same.”', '“الـ pub–sub والـ broadcast نفس الحاجة.”'),
          fact: t('Broadcast reaches everyone. Pub–sub reaches only those who **subscribed to that topic**. It is the Observer pattern of Week 7, with a broker.', 'الـ broadcast بيوصل للكل. والـ pub–sub بيوصل للي **اشتركوا في الـ topic** بس. وهو الـ Observer pattern بتاع الأسبوع السابع ومعاه broker.'),
        },
      ],
    },

    part(t('Format: prose, structure, or both?', 'الـ Format: كلام ولا structure ولا الاتنين؟')),
    {
      kind: 'versus',
      left: { title: 'Natural language', icon: 'scroll', tone: 'teal' },
      right: { title: 'Structured messages', icon: 'blocks', tone: 'amber' },
      rows: [
        { aspect: 'Good', left: t('**Flexible**: can express anything.', '**مرنة**: تعبّر عن أي حاجة.'), right: t('**Easy to validate**: a missing field is caught at once.', '**سهلة في التحقق**: أي field ناقص بيتمسك على طول.') },
        { aspect: 'Bad', left: t('**Ambiguous**: “almost done” is not a status.', '**غامضة**: “قربت أخلص” مش status.'), right: t('**Less expressive**: nuance does not fit in an enum.', '**أقل تعبير**: التفاصيل الدقيقة مش بتدخل في enum.') },
      ],
      verdict: t('A practical design uses **both**: fixed fields around a free-text claim.', 'التصميم العملي بيستخدم **الاتنين**: fields ثابتة حوالين claim بكلام حر.'),
    },
    {
      kind: 'code',
      title: 'A result message that uses both',
      language: 'text',
      highlight: [5, 6, 7],
      code: `{
  "task_id": "T17",
  "type": "result",
  "status": "complete",
  "claim": "The regression began after commit X",
  "confidence": 0.82,
  "evidence": ["log:2391", "commit:X"],
  "artifact": "analysis/T17.json",
  "requires_response": false
}`,
      notes: [
        t('`claim` is natural language. Everything else is a field that code can check.', '`claim` لغة طبيعية. وكل الباقي fields الكود يقدر يتأكد منها.'),
        t('`evidence` lets the receiver **verify** instead of trust. `confidence` is the sender’s own estimate, so treat it as a hint.', '`evidence` بتخلّي المستلم **يتحقق** بدل ما يصدّق. و`confidence` تقدير الراسل لنفسه، فخده كإشارة بس.'),
        t('`artifact` points at the full work, which keeps the message small.', '`artifact` بتشاور على الشغل الكامل، فالرسالة بتفضل صغيرة.'),
      ],
    },

    part(t('Semantics: separate control from content', 'الـ Semantics: افصل الـ control عن المحتوى')),
    {
      kind: 'code',
      title: 'Everything in one string',
      verdict: 'bad',
      language: 'text',
      code: `{"message": "some text"}`,
      notes: [t('To know whether this is a new task, an answer or a cancellation, something must **read and interpret the text**.', 'عشان تعرف دي task جديدة ولا إجابة ولا إلغاء، لازم حاجة **تقرا الكلام وتفسّره**.')],
    },
    {
      kind: 'code',
      title: 'Control fields around a payload',
      verdict: 'good',
      language: 'text',
      highlight: [6],
      code: `{
  "id": "msg-381",
  "task_id": "t-17",
  "from": "planner",
  "to": "researcher",
  "type": "DELEGATE",
  "payload": { ... }
}`,
    },
    {
      kind: 'table',
      caption: t('Nine operations the runtime knows', 'تسع عمليات الـ runtime عارفها'),
      headers: ['Group', 'Operations', 'What the runtime can do on its own'],
      rows: [
        [t('Start work', 'ابدأ شغل'), t('`DELEGATE` · `QUERY` · `HANDOFF`'), t('Route it to the right agent; move ownership on a handoff.', 'يوجّهها للـ agent الصح؛ وينقل الملكية مع الـ handoff.')],
        [t('Follow work', 'تابع الشغل'), t('`UPDATE` · `REPORT` · `ACK`'), t('Mark progress; stop retrying once acknowledged.', 'يسجّل التقدم؛ ويبطّل إعادة إرسال بعد الـ ACK.')],
        [t('End work', 'انهي الشغل'), t('`COMPLETE` · `ERROR` · `CANCEL`'), t('Close the task, retry it, or stop the agent.', 'يقفل الـ task، أو يعيدها، أو يوقف الـ agent.')],
      ],
    },
    {
      kind: 'memorize',
      label: 'The rule',
      text: 'Natural language for content, structured protocol for coordination.',
      note: t('The runtime can route, retry and stop **without asking an LLM what the message meant**.', 'الـ runtime يقدر يوجّه ويعيد ويوقف **من غير ما يسأل LLM الرسالة معناها إيه**.'),
    },

    part(t('The design space in one table', 'كل الاختيارات في جدول واحد')),
    {
      kind: 'table',
      headers: ['Dimension', 'Options', 'Rule of thumb'],
      rows: [
        [t('**Topology**'), t('supervisor–worker, peer-to-peer, mesh'), t('Mirror the task’s **dependencies**.', 'خلّيها زي **اعتماديات** الـ task.')],
        [t('**Medium**'), t('messages, shared memory, files'), t('**One medium per link.**', '**medium واحد لكل رابط.**')],
        [t('**Channel**'), t('p2p, broadcast, pub–sub, request–reply'), t('Broadcast **only when all must know**.', 'broadcast **بس لما الكل لازم يعرف**.')],
        [t('**Format**'), t('natural language + control fields'), t('Route on the **fields**, not the prose.', 'وجّه بالـ **fields** مش بالكلام.')],
      ],
    },
    {
      kind: 'callout',
      tone: 'key',
      title: t('There is no free option', 'مفيش اختيار ببلاش'),
      body: t('**Every choice trades latency, context or reliability.** Request–response is simple, and the caller sits waiting. Files save context, and somebody must notice that they changed.', '**كل اختيار بيبدّل latency أو context أو reliability.** الـ request–response بسيط، بس اللي طلب قاعد مستني. والملفات بتوفّر context، بس لازم حد ياخد باله إنها اتغيرت.'),
    },
  ],
  keyTerms: [
    { term: 'Topology (communication)', definition: t('Who can talk to whom. Rule: mirror the task’s dependencies.', 'مين يقدر يكلّم مين. القاعدة: خلّيها زي اعتماديات الـ task.') },
    { term: 'Medium', definition: t('What carries the information: messages, shared memory, files and artifacts.', 'إيه اللي بيشيل المعلومة: رسايل أو shared memory أو ملفات.') },
    { term: 'Channel', definition: t('The pattern of passing information: p2p, broadcast, pub–sub, blackboard, request–response, artifact passing.', 'أسلوب نقل المعلومة: p2p أو broadcast أو pub–sub أو blackboard أو request–response أو artifact passing.') },
    { term: 'Message semantics', definition: t('What a message does: DELEGATE, QUERY, REPORT, HANDOFF, UPDATE, CANCEL, ACK, ERROR, COMPLETE.', 'الرسالة بتعمل إيه: DELEGATE وQUERY وREPORT وHANDOFF وUPDATE وCANCEL وACK وERROR وCOMPLETE.') },
    { term: 'Control vs content', definition: t('Control fields are for the runtime; the payload is for the agent.', 'الـ control fields للـ runtime؛ والـ payload للـ agent.') },
    { term: 'Artifact passing', definition: t('Handing over a work product as a file and sending only its location.', 'تسليم ناتج الشغل كملف وإرسال مكانه بس.') },
    { term: 'Runtime', definition: t('The ordinary code around the agents that routes, retries, times out and stops them.', 'الكود العادي اللي حوالين الـ agents واللي بيوجّه ويعيد ويحسب timeout ويوقفهم.') },
  ],
  recap: [
    t('Four dimensions: topology, medium, channel, format and semantics.', 'أربع أبعاد: topology وmedium وchannel وformat and semantics.'),
    t('Media: messages, in-process shared memory, files and artifacts. One medium per link.', 'الوسائط: رسايل، وshared memory في نفس الـ process، وملفات. medium واحد لكل رابط.'),
    t('Broadcast only when everyone must know; pub–sub reaches only subscribers.', 'الـ broadcast بس لما الكل لازم يعرف؛ والـ pub–sub بيوصل للمشتركين بس.'),
    t('Use both formats: structured fields around a natural-language claim, with evidence.', 'استخدم الاتنين: fields منظمة حوالين claim بلغة طبيعية، ومعاه evidence.'),
    t('Route on the fields, not the prose, so the runtime never has to ask an LLM what a message meant.', 'وجّه بالـ fields مش بالكلام، فالـ runtime عمره ما يسأل LLM الرسالة معناها إيه.'),
    t('Every choice trades latency, context or reliability.', 'كل اختيار بيبدّل latency أو context أو reliability.'),
  ],
}
