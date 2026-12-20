import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { QuestionDetailView } from "@/features/exams/components/question-detail-view"
import { getExamById } from "@/features/exams/api/exams.queries"
import { getQuestionById } from "@/features/exams/api/questions.queries"
import {
  toManagedExam,
  toManagedExamQuestion,
} from "@/features/exams/utils/managed-exam"

// Types
type QuestionDetailsPageProps = {
  params: Promise<{ id: string; questionId: string }>
}

// Metadata
// Named after the exam: question text can run long for a tab title.
export async function generateMetadata({
  params,
}: QuestionDetailsPageProps): Promise<Metadata> {
  const { id } = await params
  const exam = await getExamById(id).catch(() => null)

  return { title: exam ? `${exam.title} Question` : "Question" }
}

// Page
export default async function QuestionDetailsPage({
  params,
}: QuestionDetailsPageProps) {
  const { id, questionId } = await params

  const [examApi, questionApi] = await Promise.all([
    getExamById(id),
    getQuestionById(questionId),
  ])

  if (!examApi || !questionApi || questionApi.examId !== id) {
    notFound()
  }

  const exam = toManagedExam(examApi)

  const question = toManagedExamQuestion(questionApi)

  return <QuestionDetailView exam={exam} question={question} />
}
