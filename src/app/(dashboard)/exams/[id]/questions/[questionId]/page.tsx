import { notFound } from "next/navigation"

import { QuestionDetailView } from "@/components/dashboard/question-detail-view"
import { getManagedQuestion } from "@/features/exams/data/managed-exams"

type QuestionDetailsPageProps = {
  params: Promise<{ id: string; questionId: string }>
}

export default async function QuestionDetailsPage({
  params,
}: QuestionDetailsPageProps) {
  const { id, questionId } = await params
  const result = getManagedQuestion(id, questionId)

  if (!result) {
    notFound()
  }

  return (
    <QuestionDetailView exam={result.exam} question={result.question} />
  )
}
