import type { Question } from '../../types'
export const section6Questions: Question[] = [
  {
    id: 's6-process-fill',
    sectionId: 'resource-management',
    topic: 'Process management',
    concept: 'Definition of a process',
    difficulty: 'core',
    type: 'fill',
    origin: 'historical',
    prompt: 'A {{1}} is a program in execution.',
    blanks: [{ id: 'b1', label: 'Blank 1', accepted: ['process'] }],
    sourceRefs: [{ examId: 'final_nodate2', question: 'Q1.5' }],
    answerStatus: 'independently-verified',
    explanation: {
      en: 'A process is a program in execution. The program is a passive entity (code and data); the process is an active entity with a program counter, registers, and other execution state. A process also needs resources such as CPU time, memory, files, and I/O devices.',
      ar: 'الـ process هي برنامج في حالة تنفيذ (program in execution). البرنامج كيان ساكن (passive entity) عبارة عن كود وداتا على الـ disk، أما الـ process فكيان نشط (active entity) ليها program counter و registers وحالة تنفيذ، وبتحتاج موارد زي وقت الـ CPU والـ memory والملفات وأجهزة الـ I/O.',
    },
    takeaway: {
      en: 'Program = passive; process = active execution.',
      ar: 'البرنامج كيان ساكن (passive)، والـ process كيان نشط في حالة تنفيذ (active).',
    },
  },
]
