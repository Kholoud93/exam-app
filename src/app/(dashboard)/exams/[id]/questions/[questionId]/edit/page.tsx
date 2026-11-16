import { notFound } from "next/navigation"

import { QuestionForm } from "@/components/dashboard/question-form"
import {
  getManagedQuestion,
  managedExams,
} from "@/features/exams/data/managed-exams"

type EditQuestionPageProps = {
  params: Promise<{ id: string; questionId: string }>
}

export default async function EditQuestionPage({
  params,
}: EditQuestionPageProps) {
  const { id, questionId } = await params
  const result = getManagedQuestion(id, questionId)

  if (!result) {
    notFound()
  }

  return (
    <QuestionForm
      key={result.question.id}
      mode="edit"
      exam={result.exam}
      exams={managedExams}
      question={result.question}
    />
  )
}
