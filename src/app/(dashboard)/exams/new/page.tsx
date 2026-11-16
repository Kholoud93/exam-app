import { ExamForm } from "@/components/dashboard/exam-form"
import { diplomas } from "@/features/diplomas/data/diplomas"

export default function NewExamPage() {
  return <ExamForm mode="create" diplomas={diplomas} />
}
