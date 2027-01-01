import type { Lesson } from '../../types'
import { part, t } from '../helpers'

/** PDF pages 32–34: MCP, MCP vs A2A, the four design principles. */
export const mcp: Lesson = {
  id: 'w8-mcp',
  weekId: 'week-8',
  order: 8,
  title: 'MCP, MCP vs A2A, and Four Design Principles',
  shortTitle: 'MCP & principles',
  slides: [32, 33, 34],
  minutes: 12,
  tldr: t(
    '**MCP** connects an agent to **capabilities**: tools, resources and prompts, over one standard interface. **A2A** connects an agent to **another agent**. Rule: **one tool call, one result → MCP; a long-running task for someone who thinks → A2A**. Then the four design principles: ask whether multi-agent is **necessary**, let the **topology** follow the task, find where **information is lost**, and draw **failure boundaries**.',
    'الـ **MCP** بيوصّل agent بـ **قدرات**: tools وresources وprompts، بـ interface موحّدة. والـ **A2A** بيوصّل agent بـ **agent تاني**. القاعدة: **نداء tool واحد ونتيجة واحدة ← MCP؛ وtask طويلة لحد بيفكّر ← A2A**. وبعدهم أربع مبادئ تصميم: اسأل هل الـ multi-agent **ضروري**، وخلّي الـ **topology** تمشي مع الـ task، وحدد **المعلومات بتضيع فين**، وارسم **حدود الفشل**.',
  ),
  blocks: [
    part(t('MCP: agent ↔ capability', 'MCP: agent ↔ capability')),
    {
      kind: 'definition',
      term: 'MCP (Model Context Protocol)',
      definition: t('A standard interface between an agent and the services it uses: a filesystem, a database, GitHub, a browser.', 'interface موحّدة بين الـ agent والخدمات اللي بيستخدمها: filesystem أو database أو GitHub أو browser.'),
      detail: t('**MCP is the agent ↔ service boundary: one tool call, one result.**', '**الـ MCP هو الحد بين الـ agent والـ service: نداء tool واحد، ونتيجة واحدة.**'),
    },
    {
      kind: 'idea',
      title: 'One plug for every device',
      icon: 'wrench',
      tone: 'amber',
      text: t('Without a standard, every agent needs custom code for every service. With MCP, a service is wrapped once as a server, and **one client speaks to many servers**.', 'من غير standard، كل agent محتاج كود خاص لكل خدمة. مع الـ MCP، الخدمة بتتعمل server مرة واحدة، و**client واحد بيكلّم servers كتير**.'),
      analogy: t('USB. The laptop does not know who made the mouse. Both sides agreed on the plug.', 'الـ USB. اللابتوب مش عارف مين عمل الماوس. الاتنين متفقين على الفيشة.'),
    },
    {
      kind: 'cards',
      title: t('What MCP standardizes', 'الـ MCP بيوحّد إيه'),
      columns: 3,
      items: [
        { icon: 'hammer', title: 'Tools', tone: 'blue', body: t('Callable, **typed** capabilities. *create_issue(title, body)*', 'قدرات بتتنادى و**typed**. *create_issue(title, body)*') },
        { icon: 'book', title: 'Resources', tone: 'teal', body: t('Readable data the **host may attach**. *a file, a schema*', 'داتا للقراية **الـ host ممكن يضيفها**. *ملف أو schema*') },
        { icon: 'scroll', title: 'Prompts', tone: 'violet', body: t('Reusable interaction **templates**. *“review this pull request”*', '**templates** للتعامل بتتستخدم تاني. *“review this pull request”*') },
      ],
    },
    {
      kind: 'callout',
      tone: 'key',
      title: t('The host, not the model, decides what is exposed', 'الـ host هو اللي بيقرر إيه اللي يبان، مش الـ model'),
      body: t('The host is the application around the model. It chooses which servers and tools the agent can see. This is the **isolation** reason from the first lesson, and the deterministic harness of Week 1 doing its job.', 'الـ host هو التطبيق اللي حوالين الـ model. وهو اللي بيختار الـ agent يشوف أنهي servers وtools. وده سبب الـ **isolation** من أول درس، والـ harness الـ deterministic بتاع الأسبوع الأول وهو بيعمل شغله.'),
    },

    part(t('MCP vs A2A', 'MCP ضد A2A')),
    {
      kind: 'diagram',
      id: 'w8-mcp-a2a',
      title: t('Two protocols, two kinds of arrow', 'اتنين protocols، ونوعين أسهم'),
      caption: t('They are layers, not rivals: one A2A remote agent may itself call **twenty MCP servers**.', 'هم طبقات مش منافسين: A2A remote agent واحد ممكن هو نفسه ينادي **عشرين MCP server**.'),
    },
    {
      kind: 'versus',
      left: { title: 'MCP', tagline: t('agent → service', 'agent ← service'), icon: 'hammer', tone: 'amber' },
      right: { title: 'A2A', tagline: t('agent → agent', 'agent ← agent'), icon: 'handshake', tone: 'violet' },
      rows: [
        { aspect: 'Primary abstraction', left: t('A capability / tool.', 'قدرة / tool.'), right: t('An agent / task.', 'agent / task.') },
        { aspect: 'Discovery', left: t('Tools, resources, prompts.', 'الـ tools والـ resources والـ prompts.'), right: t('Agent capabilities (the card)', 'قدرات الـ agent (الـ card)') },
        { aspect: 'Unit of work', left: t('**One tool invocation**', '**نداء tool واحد**'), right: t('**A long-running task**', '**task طويلة**') },
        { aspect: 'Internal state', left: t('A capability interface', 'interface للقدرة'), right: t('Ideally **opaque**: you do not see how the other agent works', 'المفروض **مخفية**: مش شايف الـ agent التاني بيشتغل إزاي') },
        { aspect: 'Analogy', left: t('A device or API interface', 'interface بتاعة جهاز أو API'), right: t('Service-to-service RPC.', 'RPC بين service وservice.') },
      ],
      verdict: t('Ask who is on the other side. If it **does what it is told** and returns, it is a tool: MCP. If it **decides how** to reach a goal and may ask you a question back, it is an agent: A2A.', 'اسأل مين على الناحية التانية. لو **بينفّذ اللي يتقاله** ويرجّع، دي tool: MCP. ولو **بيقرر إزاي** يوصل للهدف وممكن يرجع يسألك، ده agent: A2A.'),
    },

    part(t('Four design principles', 'أربع مبادئ تصميم')),
    {
      kind: 'cards',
      columns: 2,
      numbered: true,
      items: [
        { title: 'Is multi-agent really necessary?', tone: 'teal', body: t('Often a **single agent is sufficient**, and several agents only add overhead and complexity.', 'كتير **agent واحد كفاية**، وكذا agent بيزوّدوا overhead وتعقيد بس.') },
        { title: 'Decide the topology', tone: 'amber', body: t('**Reflect the task’s dependencies** and **minimize communication**.', '**خلّيها زي اعتماديات الـ task** و**قلل التواصل**.') },
        { title: 'Identify information-loss points', tone: 'blue', body: t('Treat **aggregation nodes** as places where detail drops.', 'اعتبر الـ **aggregation nodes** أماكن التفاصيل بتقع فيها.') },
        { title: 'Identify failure-containment boundaries', tone: 'rose', body: t('Make sure one failure **does not stall the system**.', 'اتأكد إن عطل واحد **ميوقفش السيستم**.') },
      ],
    },
    {
      kind: 'memorize',
      label: 'Key message',
      text: 'A dense mesh is rarely the best default. More communication can increase context pressure without increasing useful information.',
    },
    {
      kind: 'practice',
      stage: 'Design exercise',
      title: 'Apply the four principles to a “weekly market report” system',
      task: t('A team proposes **six agents in a full mesh**: news, prices, competitors, charts, writer, editor. Every agent messages every other one. Go through the four principles and redesign it. Which links are MCP and which are A2A?', 'فريق بيقترح **ست agents في full mesh**: news وprices وcompetitors وcharts وwriter وeditor. وكل agent بيبعت لكل الباقي. امشي على الأربع مبادئ وأعد التصميم. وأنهي روابط MCP وأنهي A2A؟'),
      hints: [
        t('How many links does a full mesh of six have? How many does the task need?', 'full mesh من ستة فيه كام رابط؟ والـ task محتاجة كام؟'),
        t('“Get today’s prices” has one right answer. Does it need a model?', '“هات أسعار النهارده” ليها إجابة واحدة صح. محتاجة model؟'),
      ],
      answer: [
        {
          kind: 'table',
          headers: ['Principle', 'What it changes here'],
          rows: [
            [t('**1 · Necessary?**'), t('`prices` and `charts` do not reason; they are **tools**. Remove two agents. `editor` can be a second pass by another prompt.', '`prices` و`charts` مش بيفكروا؛ دول **tools**. شيل اتنين agents. و`editor` ممكن يبقى مراجعة تانية بـ prompt مختلف.')],
            [t('**2 · Topology**'), t('News and competitors are independent, and the writer depends on both: two researchers → writer → editor. From **15 links to 3**, plus one retry edge.', 'الـ news والـ competitors مستقلين، والـ writer معتمد على الاتنين: اتنين researchers ← writer ← editor. من **15 رابط لـ 3**، ومعاهم retry edge.')],
            [t('**3 · Information loss**'), t('The **writer** is the aggregation node. Give it links to the full notes and sources, not just summaries.', 'الـ **writer** هو الـ aggregation node. ادّيه لينكات النوتس والمصادر كاملة مش الملخصات بس.')],
            [t('**4 · Failure boundary**'), t('If competitors times out, publish with a marked gap. One slow source must not stall the report.', 'لو competitors عمل timeout، انشر التقرير واكتب إن الجزء ده ناقص. مصدر بطيء واحد مينفعش يوقف التقرير.')],
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: t('Which protocol where?', 'أنهي protocol فين؟'),
          body: t('**MCP** to the price feed, the chart renderer and the browser: one call, one result. **A2A** only if a researcher is run by another team or company as its own service. Inside one process, a plain function call or a file is enough.', '**MCP** مع الـ price feed والـ chart renderer والـ browser: نداء واحد ونتيجة واحدة. و**A2A** بس لو researcher شغّال كخدمة عند فريق أو شركة تانية. وجوّه نفس الـ process، function call أو ملف كفاية.'),
        },
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: t('The same litmus test as last week', 'نفس اختبار الأسبوع اللي فات'),
      body: t('Patterns had *patternitis*; agents have the same disease. Can you name the **reason to split** (specialization, isolation, parallelism, context)? If not, use one agent.', 'الـ patterns كان عندها *patternitis*؛ والـ agents عندهم نفس المرض. تقدر تسمّي **سبب التقسيم** (specialization أو isolation أو parallelism أو context)؟ لو لأ، استخدم agent واحد.'),
    },
  ],
  keyTerms: [
    { term: 'MCP', definition: t('Model Context Protocol: the standard agent ↔ service boundary. One tool call, one result.', 'الـ Model Context Protocol: الحد الموحّد بين الـ agent والـ service. نداء tool واحد ونتيجة واحدة.') },
    { term: 'Tool (MCP)', definition: t('A callable, typed capability.', 'قدرة typed بتتنادى.') },
    { term: 'Resource (MCP)', definition: t('Readable data that the host may attach to the context.', 'داتا للقراية الـ host ممكن يضيفها للـ context.') },
    { term: 'Prompt (MCP)', definition: t('A reusable interaction template.', 'template للتعامل بيتستخدم تاني.') },
    { term: 'Host', definition: t('The application around the model; it decides what is exposed to the agent.', 'التطبيق اللي حوالين الـ model؛ وهو اللي بيقرر إيه اللي يبان للـ agent.') },
    { term: 'Opaque agent', definition: t('In A2A, the other agent’s tools, memory and plan are ideally hidden from the caller.', 'في الـ A2A، الـ tools والـ memory والخطة بتاعة الـ agent التاني المفروض متبانش للي بينادي.') },
    { term: 'Aggregation node', definition: t('A place where several results become one. Detail drops there.', 'مكان كذا نتيجة بيبقوا فيه واحدة. والتفاصيل بتقع هناك.') },
    { term: 'Failure-containment boundary', definition: t('A line a failure cannot cross, so that one dead agent does not stall the system.', 'خط العطل ميعديهوش، فـ agent واقع ميوقفش السيستم.') },
  ],
  recap: [
    t('MCP = agent ↔ capability: tools, resources, prompts. The host decides what is exposed.', 'الـ MCP = agent ↔ capability: tools وresources وprompts. والـ host بيقرر إيه اللي يبان.'),
    t('A2A = agent ↔ agent: long-running tasks, and the other side is opaque.', 'الـ A2A = agent ↔ agent: tasks طويلة، والطرف التاني مخفي.'),
    t('They are layers: an A2A agent may call twenty MCP servers.', 'هم طبقات: A2A agent ممكن ينادي عشرين MCP server.'),
    t('Principles: necessary? topology follows dependencies; find information-loss points; contain failures.', 'المبادئ: ضروري؟ والـ topology تمشي مع الاعتماديات؛ وحدد أماكن ضياع المعلومات؛ واحصر الأعطال.'),
    t('A dense mesh is rarely the best default: more talk, more context pressure, not more information.', 'الـ dense mesh نادرًا ما يبقى الاختيار الأحسن: كلام أكتر وضغط على الـ context أكتر، مش معلومات أكتر.'),
  ],
}
