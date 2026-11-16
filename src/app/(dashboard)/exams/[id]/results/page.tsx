import { notFound } from "next/navigation"

import { ExamResults } from "@/components/dashboard/exam-results"
import { getDiplomaById } from "@/features/diplomas/data/diplomas"
import { getExamQuestions } from "@/features/exams/data/exam-questions"
import { frontendExams } from "@/features/exams/data/frontend-exams"

type ExamResultsPageProps = {
  params: Promise<{ id: string }>
  searchParams: Promise<{ diplomaId?: string }>
}

export default async function ExamResultsPage({
  params,
  searchParams,
}: ExamResultsPageProps) {
  const { id } = await params
  const { diplomaId } = await searchParams

  const exam = frontendExams.find((item) => item.id === id)
  const diploma = diplomaId ? getDiplomaById(diplomaId) : undefined

  if (!exam || !diploma) {
    notFound()
  }

  const questions = getExamQuestions(exam.id)

  return (
    <ExamResults
      exam={exam}
      diplomaId={diploma.id}
      diplomaTitle={diploma.title}
      questions={questions}
    />
  )
}
