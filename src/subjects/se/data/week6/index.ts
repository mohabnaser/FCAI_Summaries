import type { Week } from '../../types'
import { t } from '../helpers'
import { method } from './l1-method'
import { requirements } from './l2-requirements'
import { estimation } from './l3-estimation'
import { decomposition } from './l4-decomposition'
import { elements } from './l5-elements'
import { stylesCore } from './l6-styles-core'
import { stylesFlow } from './l7-styles-flow'
import { evaluate } from './l8-evaluate'
import { activities } from './l9-activities'
import { rideHailing } from './c1-ridehailing'
import { docs } from './c2-docs'
import { video } from './c3-video'
import { ota } from './c4-ota'
import { food } from './c5-food'
import { exam } from './c6-exam'
import { live } from './c7-live'

export const week6: Week = {
  id: 'week-6',
  number: 6,
  title: 'Architecting a Global Music Streaming Platform',
  topic: 'A full case study: requirements → decomposition → elements → styles',
  lede: t(
    'One system taken all the way from requirements to architecture: a Spotify-style streaming platform called **Streamify**. Measurable quality scenarios, decomposition with explicit criteria, components and connectors, five styles combined in one system, ADRs and an ATAM-lite evaluation — then seven training case studies to practise the same method.',
    'سيستم واحد ماشيين بيه من المتطلبات لحد الـ architecture: منصة streaming شبه Spotify اسمها **Streamify**. سيناريوهات جودة تتقاس، وتقسيم بمعايير واضحة، وcomponents وconnectors، وخمس styles متجمّعين في سيستم واحد، وADRs وتقييم ATAM-lite — وبعدها سبع case studies للتدريب على نفس الطريقة.',
  ),
  sourceFile: 'Week 6 - Architecting a Global Music Streaming Platform.pdf (55 slides)',
  readings: ['Gorton, Essential Software Architecture (2011): Ch. 7 and 8'],
  bigIdeas: [
    t('Four stages with a feedback loop: requirements → decomposition → elements → style selection. Picking a style often reveals a missing requirement.', 'أربع مراحل وفيه feedback loop: متطلبات ← تقسيم ← عناصر ← اختيار style. واختيار الـ style كتير بيكشف متطلب ناقص.'),
    t('Quality requirements must be measurable: six-part scenarios (source, stimulus, artifact, environment, response, response measure). Rough estimates show which problem is unusual — 2.4 Tbps is a bandwidth problem, not a compute problem.', 'متطلبات الجودة لازم تتقاس: سيناريو من ست أجزاء (source وstimulus وartifact وenvironment وresponse وresponse measure). والأرقام التقريبية بتوضّح أنهي مشكلة غير عادية — 2.4 Tbps مشكلة bandwidth مش مشكلة compute.'),
    t('No single style fits the whole system: Layered inside each unit, Client-Server for interactive paths, P2P (historically) for delivery, Pipe-and-Filter for bulk processing, Messaging as the event backbone.', 'مفيش style واحد ينفع للسيستم كله: Layered جوّه كل وحدة، وClient-Server للمسارات التفاعلية، وP2P (زمان) للتوصيل، وPipe-and-Filter للمعالجة الكبيرة، وMessaging كعمود فقري للـ events.'),
    t('Record decisions as ADRs (context → decision → consequences, with rejected alternatives) and evaluate with sensitivity points, trade-off points and risks. Context changes, so decisions get superseded: P2P → CDN.', 'سجّل القرارات كـ ADRs (السياق ← القرار ← النتايج، ومعاها البدائل المرفوضة) وقيّم بالـ sensitivity points والـ trade-off points والمخاطر. والسياق بيتغير، فالقرارات بتتستبدل: P2P ← CDN.'),
  ],
  slides: [
    { n: 1, title: 'Architecting a Global Music Streaming Platform' },
    { n: 2, title: 'Lecture Overview' },
    { n: 3, title: 'Learning Objectives' },
    { n: 4, title: 'The Architecting Process' },
    { n: 5, title: 'Stage 1 · Business Context & Drivers' },
    { n: 6, title: 'Stage 1 · Stakeholders & Their Concerns' },
    { n: 7, title: 'Stage 1 · Functional Requirements' },
    { n: 8, title: 'Stage 1 · Quality-Attribute Scenarios (six parts)' },
    { n: 9, title: 'Stage 1 · Quality-Attribute Scenarios (1/2)' },
    { n: 10, title: 'Stage 1 · Quality-Attribute Scenarios (2/2)' },
    { n: 11, title: 'Stage 1 · Constraints (Non-Negotiable)' },
    { n: 12, title: 'Stage 1 · Back-of-the-Envelope Estimation' },
    { n: 13, title: 'Stage 1 · From Numbers to Decisions' },
    { n: 14, title: 'Stage 1 · Prioritisation: Utility Tree' },
    { n: 15, title: 'Stage 2 · System Context (C4 Level 1)' },
    { n: 16, title: 'Stage 2 · Decomposition Criteria' },
    { n: 17, title: 'Stage 2 · First-Level Decomposition (1/2)' },
    { n: 18, title: 'Stage 2 · First-Level Decomposition (2/2)' },
    { n: 19, title: 'Stage 2 · Decomposition Diagram (C4 Level 2)' },
    { n: 20, title: 'Stage 2 · Checking the Decomposition' },
    { n: 21, title: 'Stage 3 · Architectural Elements (client side)' },
    { n: 22, title: 'Stage 3 · Architectural Elements (backend)' },
    { n: 23, title: 'Stage 3 · Connector Catalog' },
    { n: 24, title: 'S1 Client Application Runtime' },
    { n: 25, title: 'Stage 3 · Data Stores' },
    { n: 26, title: 'Stage 3 · Key Interaction: "User Presses Play"' },
    { n: 27, title: 'Stage 3 · Design Tactics for Latency' },
    { n: 28, title: 'Stage 3 · Derived Architectural Constraints' },
    { n: 29, title: 'Stage 4 · Selecting Architectural Styles' },
    { n: 30, title: 'Stage 4 · Style Fit Matrix' },
    { n: 31, title: 'Style 1 · Client-Server' },
    { n: 32, title: 'Style 1 · Client-Server: Why It Fits' },
    { n: 33, title: 'Style 2 · Layered Architecture (client)' },
    { n: 34, title: 'Style 2 · Layered Architecture (backend service)' },
    { n: 35, title: 'Style 2 · Layered: Trade-offs & Views' },
    { n: 36, title: 'Style 3 · Peer-to-Peer (Historic, 2008 – ~2014)' },
    { n: 37, title: 'Style 3 · P2P: How the Hybrid Worked' },
    { n: 38, title: 'Style 3 · P2P: Why It Was Retired (~2014)' },
    { n: 39, title: 'Style 4 · Pipe-and-Filter (content ingestion)' },
    { n: 40, title: 'Style 4 · Pipe-and-Filter (recommendation dataflow)' },
    { n: 41, title: 'Style 4 · Pipe-and-Filter: Why It Fits' },
    { n: 42, title: 'Style 5 · Messaging (Publish/Subscribe)' },
    { n: 43, title: 'Style 5 · Messaging: Why It Fits' },
    { n: 44, title: 'Style 5 · Messaging: Trade-offs' },
    { n: 45, title: 'The Integrated Heterogeneous Architecture' },
    { n: 46, title: 'How the Styles Fit Together' },
    { n: 47, title: 'Architecture Decision Records (1/2)' },
    { n: 48, title: 'Architecture Decision Records (2/2)' },
    { n: 49, title: 'Evaluating the Architecture (ATAM-lite): sensitivity & trade-off points' },
    { n: 50, title: 'Evaluating the Architecture (ATAM-lite): risks & non-risks' },
    { n: 51, title: 'Common Student Mistakes' },
    { n: 52, title: 'In-Class Activities' },
    { n: 53, title: 'Discussion Questions' },
    { n: 54, title: 'Take-Home Assignment' },
    { n: 55, title: 'References & Further Reading' },
  ],
  lessons: [method, requirements, estimation, decomposition, elements, stylesCore, stylesFlow, evaluate, activities, rideHailing, docs, video, ota, food, exam, live],
}
