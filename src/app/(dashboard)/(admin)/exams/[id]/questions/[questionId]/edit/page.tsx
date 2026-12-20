import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { QuestionForm } from "@/features/exams/components/question-form"
import { getExamById, getExams } from "@/features/exams/api/exams.queries"
import { getQuestionById } from "@/features/exams/api/questions.queries"
import {
  toManagedExam,
  toManagedExamQuestion,
} from "@/features/exams/utils/managed-exam"

// Types
type EditQuestionPageProps = {
  params: Promise<{ id: string; questionId: string }>
}

// Metadata
export async function generateMetadata({
  params,
}: EditQuestionPageProps): Promise<Metadata> {
  const { id } = await params
  const exam = await getExamById(id).catch(() => null)

  return { title: exam ? `Edit ${exam.title} Question` : "Edit Question" }
}

// Page
export default async function EditQuestionPage({
  params,
}: EditQuestionPageProps) {
  const { id, questionId } = await params

  const [examApi, questionApi, examsResult] = await Promise.all([
    getExamById(id),
    getQuestionById(questionId),
    getExams({ page: 1, limit: 100 }),
  ])

  if (!examApi || !questionApi || questionApi.examId !== id) {
    notFound()
  }

  const exam = toManagedExam(examApi)
  const exams = examsResult.data.map((item) => toManagedExam(item))

  const question = toManagedExamQuestion(questionApi)

  return (
    <QuestionForm
      key={question.id}
      mode="edit"
      exam={exam}
      exams={exams}
      question={question}
    />
  )
}
