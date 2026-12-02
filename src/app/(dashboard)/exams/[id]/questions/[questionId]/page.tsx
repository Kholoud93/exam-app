import { notFound } from "next/navigation"

import { QuestionDetailView } from "@/features/exams/components/question-detail-view"
import { getExamById } from "@/features/exams/api/exams.services"
import { getQuestionById } from "@/features/exams/api/questions.services"

// Types
type QuestionDetailsPageProps = {
  params: Promise<{ id: string; questionId: string }>
}

// Page
export default async function QuestionDetailsPage({
  params,
}: QuestionDetailsPageProps) {
  const { id, questionId } = await params

  try {
    const [examApi, questionApi] = await Promise.all([
      getExamById(id),
      getQuestionById(questionId),
    ])

    if (questionApi.examId !== id) {
      notFound()
    }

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

    return <QuestionDetailView exam={exam} question={question} />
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
