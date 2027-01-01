import type { Lesson } from '../../types'
import { part, t } from '../helpers'

/** PDF pages 27–31: A2A, the agent card, message/task/artifact, the task lifecycle, following a long-running task. */
export const a2a: Lesson = {
  id: 'w8-a2a',
  weekId: 'week-8',
  order: 7,
  title: 'A2A: A Shared Protocol Between Agents',
  shortTitle: 'A2A',
  slides: [27, 28, 29, 30, 31],
  minutes: 13,
  tldr: t(
    '**A2A** (agent-to-agent) standardizes how one agent finds and uses another. The caller reads an **agent card** to discover skills and endpoints, sends a **message** that starts a **task**, follows its progress, and receives an **artifact**. A task is **stateful**: it can pause for input or authorization and then resume. A2A standardizes **communication, not orchestration**: delegation, splitting and stopping stay with your harness.',
    'الـ **A2A** (agent-to-agent) بيوحّد طريقة إن agent يلاقي agent تاني ويستخدمه. اللي بينادي بيقرا **agent card** عشان يعرف المهارات والـ endpoints، ويبعت **message** بتبدأ **task**، ويتابع التقدم، ويستلم **artifact**. والـ task **stateful**: ممكن تقف تستنى input أو authorization وبعدين تكمّل. والـ A2A بيوحّد **التواصل مش الـ orchestration**: التوزيع والتقسيم والإيقاف لسه عند الـ harness بتاعك.',
  ),
  blocks: [
    part(t('Agent ↔ agent', 'agent ↔ agent')),
    {
      kind: 'diagram',
      id: 'w8-a2a-sequence',
      title: t('Four steps of an A2A conversation', 'أربع خطوات في محادثة A2A'),
    },
    {
      kind: 'case',
      label: 'Example',
      title: '“Analyze whether company X should move its inference stack to GPUs Y.”',
      beats: [
        { label: 'Discover', icon: 'search', tone: 'blue', text: t('The **Research Agent** finds peers through their **agent cards**.', 'الـ **Research Agent** بيلاقي الباقي عن طريق الـ **agent cards**.') },
        { label: 'Finance Agent', icon: 'money', tone: 'amber', text: t('Estimate the GPU cost.', 'يقدّر تكلفة الـ GPU.') },
        { label: 'Search Agent', icon: 'telescope', tone: 'violet', text: t('Find benchmark data.', 'يدوّر على بيانات benchmarks.') },
        { label: 'Coding Agent', icon: 'code', tone: 'teal', text: t('Run these benchmarks.', 'يشغّل الـ benchmarks دي.') },
      ],
      lesson: t('The three helpers may be built by different teams with different models. A shared protocol is what lets them work together.', 'التلاتة ممكن يكونوا معمولين من فرق مختلفة وبـ models مختلفة. والـ protocol المشترك هو اللي بيخلّيهم يشتغلوا مع بعض.'),
    },

    part(t('The agent card: discovery', 'الـ agent card: الاكتشاف')),
    {
      kind: 'definition',
      term: 'Agent card',
      definition: t('A machine-readable description that every A2A server publishes: discovery plus a capability description.', 'وصف الـ machine تقدر تقراه، وكل A2A server بينشره: اكتشاف ومعاه وصف للقدرات.'),
      detail: t('It lives at a well-known address: `GET /.well-known/agent-card.json`.', 'موجود في عنوان معروف: `GET /.well-known/agent-card.json`.'),
    },
    {
      kind: 'code',
      title: 'agent-card.json',
      language: 'text',
      highlight: [4, 7],
      code: `{
  "name": "Travel Agent",
  "description": "Plans business travel",
  "skills": [{ "id": "book-flight" }],
  "supportedInterfaces": [ ... ],
  "capabilities": { "streaming": true },
  "securitySchemes": { ... }
}`,
    },
    {
      kind: 'table',
      caption: t('What a caller learns from it', 'اللي بينادي بيعرف منه إيه'),
      headers: ['It learns', 'Meaning', 'Field'],
      rows: [
        [t('**Identity**'), t('Who the agent is', 'الـ agent ده مين'), t('`name`, `description`')],
        [t('**Skills**'), t('What it **claims** it can do', 'إيه اللي **بيقول** إنه يقدر يعمله'), t('`skills`')],
        [t('**Endpoints**'), t('Where and how to call it', 'تناديه فين وإزاي'), t('`supportedInterfaces`')],
        [t('**Capabilities**'), t('Streaming, push notifications', 'streaming وpush notifications'), t('`capabilities`')],
        [t('**Auth**'), t('Which security scheme to satisfy', 'أنهي security scheme لازم تحققه'), t('`securitySchemes`')],
      ],
    },
    {
      kind: 'callout',
      tone: 'warning',
      title: t('“Claims” is the important word', '“بيقول” هي الكلمة المهمة'),
      body: t('The card is **self-reported**, exactly like a bid in a market. It tells you what to try, not what to trust.', 'الـ card **الـ agent كاتبه عن نفسه**، زي العرض في الـ market بالظبط. بيقولك تجرّب إيه، مش تثق في إيه.'),
    },

    part(t('Three abstractions', 'تلات مفاهيم')),
    {
      kind: 'flow',
      title: t('A message starts a task; the task returns its results as artifacts', 'الـ message بتبدأ task؛ والـ task بترجّع نتايجها كـ artifacts'),
      steps: [
        { icon: 'megaphone', label: 'Message', tone: 'blue', detail: t('One turn between client and agent. *“Book a flight to Boston.”*', 'دور واحد في الكلام بين الـ client والـ agent. *“Book a flight to Boston.”*') },
        { icon: 'workflow', label: 'Task', tone: 'teal', detail: t('A **stateful unit of work** with an ID and a lifecycle. *task-42: working → completed*', '**وحدة شغل stateful** ليها ID وlifecycle. *task-42: working → completed*') },
        { icon: 'package', label: 'Artifact', tone: 'amber', detail: t('The output the task produces. *An itinerary PDF and booking data.*', 'الناتج اللي الـ task بتطلّعه. *PDF فيه خط السير وبيانات الحجز.*') },
      ],
      caption: t('Follow-ups join the **same task**: “Which date?” → “Oct 3”. They do not start a new one.', 'الرسايل اللي بعدها بتدخل في **نفس الـ task**: “Which date?” ← “Oct 3”. ومبتبدأش واحدة جديدة.'),
    },

    part(t('The task lifecycle', 'دورة حياة الـ task')),
    {
      kind: 'diagram',
      id: 'w8-task-lifecycle',
      title: t('A2A is a stateful task protocol', 'الـ A2A هو stateful task protocol'),
      caption: t('“Book a flight” → **Input required**: “Which date?” → “Oct 3” → **Working** again.', '“Book a flight” ← **Input required**: “Which date?” ← “Oct 3” ← **Working** تاني.'),
    },
    {
      kind: 'table',
      caption: t('Eight states in three groups', 'تمن حالات في تلات مجموعات'),
      headers: ['Group', 'States', 'Meaning'],
      rows: [
        [t('Active', 'شغّالة'), t('`Submitted`, `Working`'), t('Accepted, then being worked on.', 'اتقبلت، وبعدين بيتشتغل عليها.')],
        [t('Paused', 'واقفة'), t('`Input required`, `Auth required`'), t('Waiting for the caller, then **resumes**.', 'مستنية اللي نادى، وبعدين **بتكمّل**.')],
        [t('Final', 'منتهية'), t('`Completed`, `Failed`, `Rejected`, `Canceled`'), t('Done; refused by the agent; or stopped by the caller.', 'خلصت؛ أو فشلت؛ أو الـ agent رفضها؛ أو اللي نادى وقّفها.')],
      ],
    },

    part(t('Following a long-running task', 'متابعة task طويلة')),
    {
      kind: 'cards',
      title: t('Tasks run for seconds or hours; the caller picks how to track them', 'الـ tasks بتاخد ثواني أو ساعات؛ واللي بينادي بيختار يتابع إزاي'),
      columns: 3,
      items: [
        { icon: 'repeat', title: 'Polling', tone: 'teal', tag: 'short jobs', body: t('The client re-checks until done.', 'الـ client بيسأل كل شوية لحد ما تخلص.') },
        { icon: 'activity', title: 'Streaming', tone: 'amber', tag: 'interactive output', body: t('Streams live updates over an open connection.', 'بيبعت updates لحظية على connection مفتوح.') },
        { icon: 'megaphone', title: 'Push notification', tone: 'blue', tag: 'hours-long jobs', body: t('A webhook fires when it is done.', 'webhook بيتنادى لما تخلص.') },
      ],
    },
    {
      kind: 'memorize',
      label: 'The boundary of A2A',
      text: 'A2A standardizes communication, not orchestration: delegation, splitting and stopping stay with the harness.',
      note: t('A2A tells you **how** to send a task to another agent. It never tells you whether you should.', 'الـ A2A بيقولك تبعت task لـ agent تاني **إزاي**. وعمره ما يقولك المفروض تبعتها أصلًا ولا لأ.'),
    },
  ],
  keyTerms: [
    { term: 'A2A', definition: t('A protocol that standardizes communication between agents: discovery, messages, tasks, artifacts.', 'protocol بيوحّد التواصل بين الـ agents: اكتشاف ورسايل وtasks وartifacts.') },
    { term: 'Agent card', definition: t('The machine-readable description of an A2A server: identity, skills, endpoints, capabilities, auth.', 'وصف الـ A2A server اللي الـ machine تقراه: الهوية والمهارات والـ endpoints والقدرات والـ auth.') },
    { term: 'Message (A2A)', definition: t('One turn between client and agent.', 'دور واحد في الكلام بين الـ client والـ agent.') },
    { term: 'Task (A2A)', definition: t('A stateful unit of work with an ID and a lifecycle.', 'وحدة شغل stateful ليها ID وlifecycle.') },
    { term: 'Artifact (A2A)', definition: t('The output a task produces.', 'الناتج اللي الـ task بتطلّعه.') },
    { term: 'Input required / Auth required', definition: t('Paused states: the task waits for the caller, keeps its ID, and resumes.', 'حالات توقف: الـ task مستنية اللي نادى، ومحتفظة بالـ ID، وبعدين بتكمّل.') },
    { term: 'Push notification', definition: t('A webhook that fires when a long task is done, so the caller need not stay connected.', 'webhook بيتنادى لما task طويلة تخلص، فاللي نادى مش محتاج يفضل متصل.') },
    { term: 'Orchestration', definition: t('Deciding who does what, how to split it and when to stop. Not covered by A2A.', 'قرار مين يعمل إيه، ويتقسم إزاي، ويقف إمتى. والـ A2A مش بيغطيه.') },
  ],
  recap: [
    t('Flow: discover capabilities → send a message, create a task → progress updates → return an artifact.', 'المسار: discover capabilities ← ابعت message واعمل task ← progress updates ← رجّع artifact.'),
    t('The agent card at /.well-known/agent-card.json gives identity, skills, endpoints, capabilities and auth. Skills are claims.', 'الـ agent card في /.well-known/agent-card.json فيها الهوية والمهارات والـ endpoints والقدرات والـ auth. والمهارات كلام الـ agent عن نفسه.'),
    t('Message = one turn. Task = stateful work with an ID. Artifact = output.', 'الـ Message = دور واحد. والـ Task = شغل stateful ليه ID. والـ Artifact = الناتج.'),
    t('Tasks can pause for input or auth, then resume. Four final states: completed, failed, rejected, canceled.', 'الـ tasks ممكن تقف عشان input أو auth وبعدين تكمّل. وأربع نهايات: completed وfailed وrejected وcanceled.'),
    t('Polling for short jobs, streaming for interactive output, push for hours-long jobs.', 'الـ polling للشغل القصير، والـ streaming للـ output التفاعلي، والـ push للشغل اللي بياخد ساعات.'),
    t('A2A standardizes communication, not orchestration.', 'الـ A2A بيوحّد التواصل مش الـ orchestration.'),
  ],
}
