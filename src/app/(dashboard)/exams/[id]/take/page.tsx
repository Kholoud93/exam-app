import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { ExamQuiz } from "@/features/exams/components/exam-quiz"
import { getDiplomaById } from "@/features/diplomas/api/diplomas.queries"
import { getExamById } from "@/features/exams/api/exams.queries"
import { getQuestionsByExam } from "@/features/exams/api/questions.queries"

// Types
type ExamTakePageProps = {
  params: Promise<{ id: string }>
  searchParams: Promise<{ diplomaId?: string }>
}

// Metadata
export async function generateMetadata({
  params,
}: ExamTakePageProps): Promise<Metadata> {
  const { id } = await params
  const exam = await getExamById(id).catch(() => null)

  return { title: exam ? `${exam.title} Quiz` : "Exam" }
}

// Page
export default async function ExamTakePage({
  params,
  searchParams,
}: ExamTakePageProps) {
  const { id } = await params
  const { diplomaId } = await searchParams

  try {
    const examApi = await getExamById(id)
    const resolvedDiplomaId = diplomaId ?? examApi.diplomaId

    let diplomaIdResolved = resolvedDiplomaId
    let diplomaTitle = examApi.diploma?.title ?? "Diploma"

    try {
      const diplomaApi = await getDiplomaById(resolvedDiplomaId)
      diplomaIdResolved = diplomaApi.id
      diplomaTitle = diplomaApi.title
    } catch {
      if (!resolvedDiplomaId) {
        notFound()
      }
    }

    const questionsApi = await getQuestionsByExam(id)

    const exam = {
      id: examApi.id,
      title: examApi.title,
      description: examApi.description ?? "",
      questionCount: examApi.questionsCount,
      durationMinutes: examApi.duration,
      icon: "html" as const,
      truncateDescription: true,
    }

    const questions = questionsApi.map((question) => {
      const options = (question.answers ?? []).map((answer) => ({
        id: answer.id,
        text: answer.text,
      }))

      return {
        id: question.id,
        prompt: question.text,
        options,
      }
    })

    const playableQuestions = questions.filter(
      (question) => question.options.length >= 2
    )

    if (playableQuestions.length === 0) {
      return (
        <div className="rounded-2xl bg-background p-6 shadow-sm">
          <h1 className="font-heading text-xl font-bold text-foreground">
            {exam.title}
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            This exam has no playable questions yet (need questions with at
            least 2 answers).
          </p>
          <Link
            href={`/diplomas/${diplomaIdResolved}/exams`}
            className="mt-4 inline-block text-sm font-medium text-primary hover:underline"
          >
            Back to exams
          </Link>
        </div>
      )
    }

    return (
      <ExamQuiz
        exam={exam}
        diplomaId={diplomaIdResolved}
        diplomaTitle={diplomaTitle}
        questions={playableQuestions}
        durationMinutes={examApi.duration}
      />
    )
  } catch (error) {
    if (error instanceof Error && error.message === "Exam not found") {
      notFound()
    }

    throw error
  }
}
