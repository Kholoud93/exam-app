import { notFound } from "next/navigation"

import { ExamQuiz } from "@/components/dashboard/exam-quiz"
import { getDiplomaById } from "@/features/diplomas/data/diplomas"
import { getExamQuestions } from "@/features/exams/data/exam-questions"
import { frontendExams } from "@/features/exams/data/frontend-exams"

type ExamTakePageProps = {
  params: Promise<{ id: string }>
  searchParams: Promise<{ diplomaId?: string }>
}

export default async function ExamTakePage({
  params,
  searchParams,
}: ExamTakePageProps) {
  const { id } = await params
  const { diplomaId } = await searchParams

  const exam = frontendExams.find((item) => item.id === id)
  const diploma = diplomaId ? getDiplomaById(diplomaId) : undefined

  if (!exam || !diploma) {
    notFound()
  }

  const questions = getExamQuestions(exam.id)

  return (
    <ExamQuiz
      exam={exam}
      diplomaId={diploma.id}
      diplomaTitle={diploma.title}
      questions={questions}
      durationMinutes={exam.durationMinutes}
    />
  )
}
