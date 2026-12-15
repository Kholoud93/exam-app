import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { ExamDetailView } from "@/features/exams/components/exam-detail-view"
import { getExamById } from "@/features/exams/api/exams.queries"
import { getQuestionsByExam } from "@/features/exams/api/questions.queries"
import { toManagedExam } from "@/features/exams/utils/managed-exam"

// Types
type ExamDetailsPageProps = {
  params: Promise<{ id: string }>
}

// Metadata
export async function generateMetadata({
  params,
}: ExamDetailsPageProps): Promise<Metadata> {
  const { id } = await params
  const exam = await getExamById(id).catch(() => null)

  return { title: exam?.title ?? "Exam" }
}

// Page
export default async function ExamDetailsPage({
  params,
}: ExamDetailsPageProps) {
  const { id } = await params

  const [examApi, questionsApi] = await Promise.all([
    getExamById(id),
    getQuestionsByExam(id),
  ])

  if (!examApi) {
    notFound()
  }

  const exam = toManagedExam(examApi, questionsApi)

  return <ExamDetailView exam={exam} />
}
