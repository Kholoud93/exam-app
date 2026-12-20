import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { QuestionForm } from "@/features/exams/components/question-form"
import { getExamById, getExams } from "@/features/exams/api/exams.queries"
import { toManagedExam } from "@/features/exams/utils/managed-exam"

// Types
type NewQuestionPageProps = {
  params: Promise<{ id: string }>
}

// Metadata
export async function generateMetadata({
  params,
}: NewQuestionPageProps): Promise<Metadata> {
  const { id } = await params
  const exam = await getExamById(id).catch(() => null)

  return { title: exam ? `New Question in ${exam.title}` : "New Question" }
}

// Page
export default async function NewQuestionPage({
  params,
}: NewQuestionPageProps) {
  const { id } = await params

  const [examApi, examsResult] = await Promise.all([
    getExamById(id),
    getExams({ page: 1, limit: 100 }),
  ])

  if (!examApi) {
    notFound()
  }

  const exam = toManagedExam(examApi)
  const exams = examsResult.data.map((item) => toManagedExam(item))

  return <QuestionForm mode="create" exam={exam} exams={exams} />
}
