import type { Week } from '../../types'
import { t } from '../helpers'
import { whyAgents } from './l1-why-agents'
import { centralized } from './l2-centralized'
import { decentralized } from './l3-decentralized'
import { hybrid } from './l4-hybrid'
import { communication } from './l5-communication'
import { failures } from './l6-failures'
import { a2a } from './l7-a2a'
import { mcp } from './l8-mcp'

/**
 * Slides are numbered by PDF page (1–34). The deck's own printed numbers run to 47 with gaps
 * (19–25, 32–34 and 46 are not in the file), so the "Coordination" part its outline names is not taught here.
 */
export const week8: Week = {
  id: 'week-8',
  number: 8,
  title: 'Multi-Agent Systems: Architecture, Communication, Protocols',
  topic: 'Eight architectures · four communication dimensions · A2A and MCP',
  lede: t(
    'When one agent is not enough: eight ways to organise several, how they talk to each other, what goes wrong when they do, and the two protocols that standardize the conversation — **A2A** between agents and **MCP** between an agent and its tools.',
    'لما agent واحد ميكفّيش: تمن طرق تنظّم بيها كذا واحد، وبيتكلموا مع بعض إزاي، وإيه اللي بيبوظ لما يتكلموا، والاتنين protocols اللي بيوحّدوا الكلام — **A2A** بين الـ agents، و**MCP** بين الـ agent والـ tools بتاعته.',
  ),
  sourceFile: 'week_08_slides.pdf (34 slides)',
  readings: ['Juncheng Yang, Modern AI Systems — Agent Design II (Harvard MaDSys)', 'course.agentic-system.org'],
  bigIdeas: [
    t('Split work only for specialization, isolation, parallelism or context management. Otherwise a single agent is sufficient.', 'قسّم الشغل بس عشان specialization أو isolation أو parallelism أو context management. غير كده agent واحد كفاية.'),
    t('Every architecture answers three questions: control (who coordinates?), task (how is work split?), communication (how do they talk?). Real systems combine several shapes.', 'كل architecture بتجاوب على تلات أسئلة: control (مين بينسّق؟) وtask (الشغل بيتقسم إزاي؟) وcommunication (بيتكلموا إزاي؟). والأنظمة الحقيقية بتجمع كذا شكل.'),
    t('Natural language for content, structured protocol for coordination. And every remote call may be lost, so make it idempotent.', 'لغة طبيعية للمحتوى، وprotocol منظم للتنسيق. وأي نداء بعيد ممكن يضيع، فخلّيه idempotent.'),
    t('MCP connects an agent to a capability (one call, one result). A2A connects an agent to an agent (a stateful, long-running task). Neither does the orchestration for you.', 'الـ MCP بيوصّل agent بقدرة (نداء واحد ونتيجة واحدة). والـ A2A بيوصّل agent بـ agent (task طويلة وstateful). ومحدش فيهم بيعمل الـ orchestration مكانك.'),
  ],
  slides: [
    { n: 1, title: 'Cover — Agent Design II: Multi-Agent Systems' },
    { n: 2, title: 'From One Agent to Many' },
    { n: 3, title: 'When and Why Split Work Across Agents?' },
    { n: 4, title: 'Three Questions / Graphs Behind Every Architecture' },
    { n: 5, title: 'Multi-Agent Architecture: The Eight Shapes' },
    { n: 6, title: '1. Supervisor–Worker' },
    { n: 7, title: '2. Hierarchical Agents' },
    { n: 8, title: '3. Pipeline / DAG' },
    { n: 9, title: '4. Blackboard and Shared Memory' },
    { n: 10, title: '5. Committee / Debate' },
    { n: 11, title: '6. Market and Auction' },
    { n: 12, title: '7. Swarm' },
    { n: 13, title: '8. Dynamic Topology' },
    { n: 14, title: 'Real Systems Are Hybrids' },
    { n: 15, title: 'Eight Architectures (comparison table)' },
    { n: 16, title: 'Agent Communication' },
    { n: 17, title: 'Four Dimensions of Multi-Agent Communication' },
    { n: 18, title: 'Communication Medium' },
    { n: 19, title: 'Communication Channels' },
    { n: 20, title: 'Message Format' },
    { n: 21, title: 'Messages Should Carry Semantics' },
    { n: 22, title: 'Communication: The Design Space' },
    { n: 23, title: 'Communication Is a Hard Distributed Systems Problem' },
    { n: 24, title: 'Distributed Systems Are Hard' },
    { n: 25, title: 'More Challenges When the System Runs Multiple Agents' },
    { n: 26, title: 'Even Harder When You Consider the Black-Box LLMs' },
    { n: 27, title: 'A2A: Agent ↔ Agent' },
    { n: 28, title: 'A2A Agent Card' },
    { n: 29, title: 'Three A2A Abstractions' },
    { n: 30, title: 'A2A Task Lifecycle' },
    { n: 31, title: 'Following a Long-Running Task' },
    { n: 32, title: 'MCP: Agent ↔ Capability' },
    { n: 33, title: 'MCP vs. A2A' },
    { n: 34, title: 'Design Principles' },
  ],
  lessons: [whyAgents, centralized, decentralized, hybrid, communication, failures, a2a, mcp],
}
