import { notFound } from "next/navigation"

import { ExamDetailView } from "@/components/dashboard/exam-detail-view"
import { getExamById } from "@/features/exams/services/exams.services"
import { getQuestionsByExam } from "@/features/exams/services/questions.services"

type ExamDetailsPageProps = {
  params: Promise<{ id: string }>
}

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