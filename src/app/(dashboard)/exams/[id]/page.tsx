import { notFound } from "next/navigation"

import { ExamDetailView } from "@/components/dashboard/exam-detail-view"
import { getManagedExamById } from "@/features/exams/data/managed-exams"

type ExamDetailsPageProps = {
  params: Promise<{ id: string }>
}

export default async function ExamDetailsPage({
  params,
}: ExamDetailsPageProps) {
  const { id } = await params
  const exam = getManagedExamById(id)

  if (!exam) {
    notFound()
  }

  return <ExamDetailView exam={exam} />
}
