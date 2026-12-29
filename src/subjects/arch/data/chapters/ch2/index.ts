import type { Chapter } from '../../../types'
import { lessonC201 } from './c2-01-mips-basics'
import { lessonC202 } from './c2-02-numbers-binary'
import { lessonC203 } from './c2-03-formats-encoding'
import { lessonC204 } from './c2-04-logic-shifts'
import { lessonC205 } from './c2-05-decisions-loops'
import { lessonC206 } from './c2-06-addressing-branch-math'
import { lessonC207 } from './c2-07-sync-ll-sc'
import { lessonC208 } from './c2-08-arrays-pointers-systems'

export const chapter2: Chapter = {
  number: 2,
  title: 'Instructions: Language of the Computer (MIPS R2000 ISA)',
  titleEn: 'Instructions: Language of the Computer',
  subtitle: 'From C to MIPS Assembly, 32-bit Binary/Hex Machine Code, and Atomic Synchronization (ll/sc)',
  description:
    'الفصل العملي الأهم في الكورس (§2.1–§2.7، §2.10–§2.12، §2.14، §2.16–§2.19، بالإضافة لتمهيد Cache Locality من Ch 5 §5.1): بنبدأ بأساسيات MIPS R2000 ISA والـ Register File (32 register) والـ Load-Store Architecture والـ Byte Addressing والـ Big-Endian مقابل Little-Endian، بعدين تمثيل الأعداد السالبة بـ Two’s Complement والـ Sign Extension والـ Zero Extension والـ Overflow، وتشفير R-format و I-format و J-format، والعمليات المنطقية والـ Shift والـ Bit Masks، والـ Conditional Branches والـ Loops والتحويل العكسي `MIPS → C`، والـ 5 Addressing Modes وحساب الـ Branch Target Address السالب، وصولًا للـ Atomic Read-Modify-Write بـ Load Linked (`ll`) و Store Conditional (`sc`) (18/22 درجة في Midterm Nov 2026)، وأخيرًا Arrays vs Pointers والـ Temporal/Spatial Locality ورحلة `Compiler → Assembler → Linker → Loader` ومقارنة ARMv7/ARMv8 و x86. الأقسام غير المشمولة في النطاق الحالي: §2.8 (Procedures/Stack)، §2.9 (Characters/Strings)، §2.13 (C Sort)، §2.15 (Advanced Compilers/Java)، و §2.20–§2.21.',
  scopeNote:
    'Covered: §2.1–§2.7, §2.10–§2.12, §2.14, and §2.16–§2.19 (plus a Ch 5 §5.1 Cache Locality preview for Final exams). NOT in current scope: §2.8 (Procedures/Stack), §2.9 (Characters/Strings), §2.13 (C Sort), §2.15 (Compilers/Java), and §2.20–§2.21.',
  mindMap: {
    id: 'ch2-root',
    label: 'Chapter 2: MIPS ISA',
    sublabel: '§2.1–§2.7, §2.10–§2.12, §2.14, §2.16–§2.19',
    note: 'قلب الامتحانات العملية: C ↔ MIPS Assembly ↔ Machine Code + Atomic Synchronization (ll/sc)',
    tone: 'blue',
    children: [
      {
        id: 'ch2-mm-foundations',
        label: '1. Foundations & Data (§2.1–§2.4)',
        sublabel: 'Registers · Memory · Signed Numbers',
        tone: 'emerald',
        children: [
          {
            id: 'ch2-mm-basics',
            label: '3 Design Principles & Load-Store',
            sublabel: '32 Registers · lw/sw · 4 B/word · Big-Endian',
            tone: 'emerald',
          },
          {
            id: 'ch2-mm-numbers',
            label: "Two's Complement & Sign Extension",
            sublabel: 'MSB = −2³¹ · Overflow · addu/addiu',
            tone: 'emerald',
          },
        ],
      },
      {
        id: 'ch2-mm-encoding',
        label: '2. Encoding & Bit Ops (§2.5–§2.6)',
        sublabel: 'R/I/J-Format · Logic · Shifts',
        tone: 'violet',
        children: [
          {
            id: 'ch2-mm-formats',
            label: '3 Fixed 32-Bit Instruction Formats',
            sublabel: 'R (6·5·5·5·5·6) · I (6·5·5·16) · J (6·26)',
            tone: 'violet',
          },
          {
            id: 'ch2-mm-logic',
            label: 'Shifts & Bit Masks',
            sublabel: 'sll/srl/sra · and/or/nor · andi/ori (Zero-Ext)',
            tone: 'violet',
          },
        ],
      },
      {
        id: 'ch2-mm-control',
        label: '3. Control Flow & Addressing (§2.7, §2.10)',
        sublabel: 'Branches · Loops · 5 Addressing Modes',
        tone: 'amber',
        children: [
          {
            id: 'ch2-mm-decisions',
            label: 'if/else · while/for · MIPS → C',
            sublabel: 'beq/bne/j · slt/sltu Bounds · 2009 Q5 & 2011 Q1–Q3',
            tone: 'amber',
          },
          {
            id: 'ch2-mm-addr',
            label: 'lui+ori · Branch Math · Shift Left 2',
            sublabel: '(PC+4)+(imm<<2) · −4→0xFFFC · 2017 Q1 & Q2b',
            tone: 'amber',
          },
        ],
      },
      {
        id: 'ch2-mm-sync',
        label: '4. Atomic Synchronization (§2.11 — Midterm Core)',
        sublabel: 'Atomic ll / sc · 18/22 marks in Nov 2026',
        tone: 'rose',
        children: [
          {
            id: 'ch2-mm-llsc',
            label: 'll (op=48) + sc (op=56) + beq again',
            sublabel: 'Prevents Lost Update Data Race · 0xC1280008 → 0x1100FFFC',
            tone: 'rose',
          },
          {
            id: 'ch2-mm-uniproc',
            label: 'Multicore = Uniprocessor Multi-Process',
            sublabel: 'Context Switch breaks Reservation → identical ll/sc code',
            tone: 'rose',
          },
        ],
      },
      {
        id: 'ch2-mm-systems',
        label: '5. Performance, Systems & Real ISAs (§2.12, §2.14, §2.16–§2.19)',
        sublabel: 'Pointers · Locality (Ch 5 §5.1) · Linker · ARM/x86',
        tone: 'blue',
        children: [
          {
            id: 'ch2-mm-ptr-loc',
            label: 'Arrays vs Pointers & Cache Locality',
            sublabel: '8 vs 6 inst (2017 Q2) · Row-Major Spatial/Temporal',
            tone: 'blue',
          },
          {
            id: 'ch2-mm-pipe-isa',
            label: 'Compiler → Assembler → Linker → Loader',
            sublabel: 'DLLs/JIT · ARMv7/v8 vs x86 (Micro-ops) · Fallacies',
            tone: 'blue',
          },
        ],
      },
    ],
  },
  lessons: [
    lessonC201,
    lessonC202,
    lessonC203,
    lessonC204,
    lessonC205,
    lessonC206,
    lessonC207,
    lessonC208,
  ],
}
