import { notFound } from "next/navigation"

import { ExamDetailView } from "@/components/dashboard/exam-detail-view"
import { getExamById } from "@/features/exams/services/exams.services"

type ExamDetailsPageProps = {
  params: Promise<{ id: string }>
}

export default async function ExamDetailsPage({
  params,
}: ExamDetailsPageProps) {
  const { id } = await params

  try {
    const examApi = await getExamById(id)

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
      questions: [],
    }

    return <ExamDetailView exam={exam} />
  } catch (error) {
    if (error instanceof Error && error.message === "Exam not found") {
      notFound()
    }

    throw error
  }
}