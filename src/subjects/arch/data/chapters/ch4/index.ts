import type { Chapter } from '../../../types'
import { lessonC401 } from './c4-01-intro-clocking'
import { lessonC402 } from './c4-02-single-cycle-datapath'
import { lessonC402b } from './c4-02b-single-cycle-control'
import { lessonC403 } from './c4-03-pipelining-basics'
import { lessonC404 } from './c4-04-pipeline-hazards'
import { lessonC404b } from './c4-04b-pipelined-datapath-control'
import { lessonC405 } from './c4-05-forwarding'
import { lessonC406 } from './c4-06-stalls-hazard-detection'
import { lessonC408 } from './c4-08-control-hazards'
import { lessonC409 } from './c4-09-exceptions'
import { lessonC407 } from './c4-07-exam-playbook'

export const chapter4: Chapter = {
  number: 4,
  title: 'The Processor: Datapath, Control & Pipelining (§4.1–§4.9)',
  titleEn: 'The Processor: Datapath, Control & Pipelining',
  subtitle: 'Single-Cycle Datapath & Control, Multicycle, 5-Stage Pipelining, Forwarding, Branch Prediction & Exceptions',
  description:
    'التغطية الكاملة للفاينل للفصل الرابع من §4.1 حتى §4.9: بناء Single-Cycle Datapath وخطوط التحكم الزرقاء (`290` في Midterm 2 Q2) و Jump و Multicycle، ثم 5-Stage Pipelining بسجلاته وتحكمه وحلول البرمجة الذكية (Loop Unrolling)، ثم Data Hazards (Forwarding & Load-Use Stalls)، ثم Control Hazards (Early Branch & 2-Bit Predictor)، وأخيرًا Exceptions & Interrupts.',
  scopeNote:
    'Full Final Exam Scope (§4.1–§4.9): Single-Cycle Datapath & Control (§4.1–§4.4 + Multicycle), Pipelining & Staged Control (§4.5–§4.6 + SW Scheduling/Unrolling), Data Hazards (§4.7), Control Hazards & Branch Prediction (§4.8), Exceptions (§4.9).',
  mindMap: {
    id: 'ch4-root',
    label: 'Chapter 4: The Processor (§4.1–§4.9)',
    sublabel: 'Single-Cycle · Control · Pipeline · Hazards · Exceptions',
    tone: 'blue',
    children: [
      {
        id: 'ch4-mm-sc',
        label: '1. Single-Cycle & Control (§4.1–§4.4)',
        sublabel: 'Datapath · 9-Bit Control (290) · Jump · Multicycle',
        tone: 'blue',
      },
      {
        id: 'ch4-mm-pipe',
        label: '2. Pipelining & Staged Control (§4.5–§4.6)',
        sublabel: '5 Stages · 4 Regs · WriteReg Fix · Loop Unrolling',
        tone: 'amber',
      },
      {
        id: 'ch4-mm-data',
        label: '3. Data Hazards (§4.7)',
        sublabel: 'Forwarding (10/01) · p. 311 Fix · Load-Use Stalls',
        tone: 'rose',
      },
      {
        id: 'ch4-mm-ctrl-exc',
        label: '4. Control Hazards & Exceptions (§4.8–§4.9)',
        sublabel: 'Early ID · 2-Bit FSM (Ex 4.16) · EPC/Cause/0x80000180',
        tone: 'violet',
      },
      {
        id: 'ch4-mm-play',
        label: '5. Final Exam Playbook',
        sublabel: 'All Ch 4 Exam Recipes & Past Finals (2009–2026)',
        tone: 'emerald',
      },
    ],
  },
  lessons: [
    lessonC401,
    lessonC402,
    lessonC402b,
    lessonC403,
    lessonC404,
    lessonC404b,
    lessonC405,
    lessonC406,
    lessonC408,
    lessonC409,
    lessonC407,
  ],
}
