import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { ExamDetailView } from "@/features/exams/components/exam-detail-view"
import { getExamById } from "@/features/exams/api/exams.queries"
import { getQuestionsByExam } from "@/features/exams/api/questions.queries"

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

  try {
    const [examApi, questionsApi] = await Promise.all([
      getExamById(id),
      getQuestionsByExam(id),
    ])

    const exam = {
      id: examApi.id,
      title: examApi.title,
      description: examApi.description ?? "",
      diplomaId: examApi.diplomaId,
      diplomaTitle: examApi.diploma?.title ?? "",
      questionCount: examApi.questionsCount,
      durationMinutes: examApi.duration,
      imageSrc: examApi.image ?? "",
      status: "published" as const,
      availability: "available" as const,
      createdAt: examApi.createdAt,
      questions: questionsApi.map((question) => ({
        id: question.id,
        title: question.text,
        active: true,
        answers: (question.answers ?? []).map((answer) => ({
          id: answer.id,
          body: answer.text,
          isCorrect: answer.isCorrect ?? false,
        })),
      })),
    }

    return <ExamDetailView exam={exam} />
  } catch (error) {
    if (error instanceof Error && error.message === "Exam not found") {
      notFound()
    }

    throw error
  }
}
