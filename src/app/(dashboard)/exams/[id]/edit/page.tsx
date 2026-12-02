import { notFound } from "next/navigation"

import { ExamForm } from "@/features/exams/components/exam-form"
import { getDiplomas } from "@/features/diplomas/api/diplomas.services"
import { getExamById } from "@/features/exams/api/exams.services"

// Types
type EditExamPageProps = {
  params: Promise<{ id: string }>
}

// Page
export default async function EditExamPage({ params }: EditExamPageProps) {
  const { id } = await params

  try {
    const [examApi, diplomasResult] = await Promise.all([
      getExamById(id),
      getDiplomas({ page: 1, limit: 100 }),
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
      questions: [],
    }

    const diplomas = diplomasResult.data.map((diploma) => ({
      id: diploma.id,
      title: diploma.title,
      description: diploma.description ?? "",
      imageSrc: diploma.image ?? "",
      immutable: diploma.immutable,
      createdAt: diploma.createdAt,
    }))

    return (
      <ExamForm key={exam.id} mode="edit" exam={exam} diplomas={diplomas} />
    )
  } catch (error) {
    if (error instanceof Error && error.message === "Exam not found") {
      notFound()
    }

    throw error
  }
}
