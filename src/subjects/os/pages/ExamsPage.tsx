import { ExamPaperList } from '../components/study/ExamPaperList'
import { BilingualProse } from '../components/ui/Text'
import { examPapers } from '../data/papers'

export function ExamsPage() {
  return (
    <div className="fade-up">
      <header className="panel panel-glow p-5 sm:p-6">
        <p className="eyebrow">Exam preparation</p>
        <h1 className="section-title mt-2">Past exams</h1>
        <div className="mt-3 max-w-3xl">
          <BilingualProse
            text={{
              en: `The ${examPapers.length} past final papers. Each one opens as a full exam, in the printed order. Submit it to see the answers and explanations.`,
              ar: `الـ ${examPapers.length} امتحانات فاينل السابقة. كل امتحان بيفتح كامل وبنفس ترتيب الورقة. حل وسلّم، وبعدها هتشوف الإجابات والشرح.`,
            }}
          />
        </div>
      </header>
      <div className="mt-5">
        <ExamPaperList />
      </div>
    </div>
  )
}
