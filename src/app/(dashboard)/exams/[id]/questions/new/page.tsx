import { notFound } from "next/navigation"

import { QuestionForm } from "@/features/exams/components/question-form"
import { getExamById, getExams } from "@/features/exams/api/exams.services"

// Types
type NewQuestionPageProps = {
  params: Promise<{ id: string }>
}

// Helpers
function mapExam(examApi: {
  id: string
  title: string
  description: string | null
  diplomaId: string
  diploma?: { title: string } | null
  questionsCount: number
  duration: number
  image: string | null
  createdAt: string
}) {
  return {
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
}

// Page
export default async function NewQuestionPage({
  params,
}: NewQuestionPageProps) {
  const { id } = await params

  try {
    const [examApi, examsResult] = await Promise.all([
      getExamById(id),
      getExams({ page: 1, limit: 100 }),
    ])

    const exam = mapExam(examApi)
    const exams = examsResult.data.map(mapExam)

    return <QuestionForm mode="create" exam={exam} exams={exams} />
  } catch (error) {
    if (error instanceof Error && error.message === "Exam not found") {
      notFound()
    }

    throw error
  }
}
