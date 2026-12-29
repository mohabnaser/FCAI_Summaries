import type { Chapter } from '../../../types'
import { lessonC501 } from './c5-01-memory-hierarchy-locality'
import { lessonC502 } from './c5-02-memory-technologies'
import { lessonC503 } from './c5-03-locality-matrix-multiply'

export const chapter5: Chapter = {
  number: 5,
  title: 'Large and Fast: Exploiting Memory Hierarchy (§5.1, §5.2 & §5.14)',
  titleEn: 'Large and Fast: Exploiting Memory Hierarchy',
  subtitle: 'Memory Hierarchy Principles, Temporal & Spatial Locality, SRAM/DRAM/Flash/Disk, Loop Interchange & Cache Blocking',
  description:
    'كل ما شُرح في محاضرة شابتر 5 (د. أحمد موسى) ومن الكتاب (§5.1، §5.2، §5.14) وأسئلة الفاينل المتكررة على الـ Locality: ليه بنبني هرمية ذاكرية، الفرق بين Temporal و Spatial Locality، مصطلحات Block/Hit/Miss/AMAT، مقارنة تقنيات SRAM و DRAM (Row Buffer / DDR4 / Interleaving) و Flash (Wear Leveling) و Magnetic Disk، وكتابة كود Cache-Friendly بالـ Unit Stride و Loop Interchange (`i-k-j`) و Cache Blocking (`BLOCKSIZE = 32`).',
  scopeNote:
    'Covered through Dr. Moussa’s Ch 5 lecture: §5.1 (Memory Hierarchy & Locality), §5.2 (Memory Technologies) & §5.14 (Matrix Multiply Loop Interchange & Cache Blocking). Direct-Mapped Cache mapping (§5.3+) will be added once covered in the final lecture.',
  mindMap: {
    id: 'ch5-root',
    label: 'Chapter 5: Memory Hierarchy',
    sublabel: '§5.1 · §5.2 · §5.14 (Large & Fast)',
    tone: 'emerald',
    children: [
      {
        id: 'ch5-mm-01',
        label: '1. Hierarchy & Locality (§5.1)',
        sublabel: 'Temporal · Spatial · Block · Hit/Miss · AMAT',
        tone: 'emerald',
      },
      {
        id: 'ch5-mm-02',
        label: '2. Memory Technologies (§5.2)',
        sublabel: 'SRAM · DRAM/DDR4 · Flash · Disk Access Time',
        tone: 'blue',
      },
      {
        id: 'ch5-mm-03',
        label: '3. Cache-Friendly Code (§5.14)',
        sublabel: 'Egg Carton · i-k-j Interchange · B=32 Blocking',
        tone: 'amber',
      },
    ],
  },
  lessons: [lessonC501, lessonC502, lessonC503],
}
