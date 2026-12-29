import type { Chapter } from '../../../types'
import { lessonC401 } from './c4-01-intro-clocking'
import { lessonC402 } from './c4-02-single-cycle-datapath'
import { lessonC403 } from './c4-03-pipelining-basics'
import { lessonC404 } from './c4-04-pipeline-hazards'
import { lessonC405 } from './c4-05-forwarding'
import { lessonC406 } from './c4-06-stalls-hazard-detection'
import { lessonC407 } from './c4-07-exam-playbook'

export const chapter4: Chapter = {
  number: 4,
  title: 'The Processor: Datapath & Pipelining',
  titleEn: 'The Processor: Datapath & Pipelining',
  subtitle: 'Single-Cycle Black Datapath, 5-Stage Pipelining, Forwarding, Load-Use Stalls & Midterm 2 Playbook',
  description:
    'بنبني معالج MIPS خطوة بخطوة من خطوط البيانات السوداء في Single-Cycle لحد 5-Stage Pipelining وحل Data Hazards بالـ Forwarding و Load-Use Stalls. الفصل متقسم لستة دروس أساسية ومعاهم Exam Playbook يجمع كل أنماط أسئلة Midterm 2.',
  scopeNote:
    'Midterm 2 scope (updated): §4.1, §4.3 (black data lines only), §4.5, §4.7. Excluded: §4.2, §4.4, §4.6, §4.8 and beyond.',
  mindMap: {
    id: 'ch4-root',
    label: 'Chapter 4: The Processor',
    sublabel: '§4.1 · §4.3 (Black Lines) · §4.5 · §4.7',
    tone: 'blue',
    children: [
      {
        id: 'ch4-mm-01',
        label: '1. Processor Big Picture (§4.1)',
        sublabel: 'Core Subset · Common Steps · Muxes',
        tone: 'emerald',
      },
      {
        id: 'ch4-mm-02',
        label: '2. Single-Cycle Black Datapath (§4.3)',
        sublabel: 'PC · IM/DM · ALU · 4 Data Muxes',
        tone: 'blue',
      },
      {
        id: 'ch4-mm-03',
        label: '3. Pipelining Basics (§4.5)',
        sublabel: '5 Stages · Timing · 4.0× vs 5×',
        tone: 'amber',
      },
      {
        id: 'ch4-mm-04',
        label: '4. Pipeline Hazards Overview (§4.5)',
        sublabel: 'Structural · Data · Control · Scheduling',
        tone: 'violet',
      },
      {
        id: 'ch4-mm-05',
        label: '5. Forwarding & Double Hazard (§4.7)',
        sublabel: 'EX (10) · MEM (01) · p. 311 Fix',
        tone: 'rose',
      },
      {
        id: 'ch4-mm-06',
        label: '6. Stalls & Hazard Unit (§4.7)',
        sublabel: 'Load-Use Bubble · Freeze PC & IF/ID',
        tone: 'amber',
      },
      {
        id: 'ch4-mm-07',
        label: '7. Chapter 4 Exam Playbook',
        sublabel: '7 Question Recipes · 10-Min Review',
        tone: 'emerald',
      },
    ],
  },
  lessons: [
    lessonC401,
    lessonC402,
    lessonC403,
    lessonC404,
    lessonC405,
    lessonC406,
    lessonC407,
  ],
}
