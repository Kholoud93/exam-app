import { ExamsManagement } from "@/components/dashboard/exams-management"
import { managedExams } from "@/features/exams/data/managed-exams"

export default function ExamsPage() {
  return <ExamsManagement exams={managedExams} />
}
