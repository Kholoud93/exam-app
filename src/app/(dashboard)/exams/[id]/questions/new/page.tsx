import { notFound } from "next/navigation"

import { QuestionForm } from "@/components/dashboard/question-form"
import {
  getManagedExamById,
  managedExams,
} from "@/features/exams/data/managed-exams"

type NewQuestionPageProps = {
  params: Promise<{ id: string }>
}

export default async function NewQuestionPage({
  params,
}: NewQuestionPageProps) {
  const { id } = await params
  const exam = getManagedExamById(id)

  if (!exam) {
    notFound()
  }

  return (
    <QuestionForm mode="create" exam={exam} exams={managedExams} />
  )
}
