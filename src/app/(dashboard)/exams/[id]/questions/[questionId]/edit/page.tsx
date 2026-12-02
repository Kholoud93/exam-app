import { notFound } from "next/navigation"

import { QuestionForm } from "@/features/exams/components/question-form"
import { getExamById, getExams } from "@/features/exams/api/exams.services"
import { getQuestionById } from "@/features/exams/api/questions.services"

// Types
type EditQuestionPageProps = {
  params: Promise<{ id: string; questionId: string }>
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
export default async function EditQuestionPage({
  params,
}: EditQuestionPageProps) {
  const { id, questionId } = await params

  try {
    const [examApi, questionApi, examsResult] = await Promise.all([
      getExamById(id),
      getQuestionById(questionId),
      getExams({ page: 1, limit: 100 }),
    ])

    if (questionApi.examId !== id) {
      notFound()
    }

    const exam = mapExam(examApi)
    const exams = examsResult.data.map(mapExam)

    const question = {
      id: questionApi.id,
      title: questionApi.text,
      active: true,
      answers: (questionApi.answers ?? []).map((answer) => ({
        id: answer.id,
        body: answer.text,
        isCorrect: answer.isCorrect ?? false,
      })),
    }

    return (
      <QuestionForm
        key={question.id}
        mode="edit"
        exam={exam}
        exams={exams}
        question={question}
      />
    )
  } catch (error) {
    if (
      error instanceof Error &&
      (error.message === "Exam not found" ||
        error.message === "Question not found")
    ) {
      notFound()
    }

    throw error
  }
}
