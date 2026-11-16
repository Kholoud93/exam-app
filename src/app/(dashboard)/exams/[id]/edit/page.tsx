import { notFound } from "next/navigation"

import { ExamForm } from "@/components/dashboard/exam-form"
import { diplomas } from "@/features/diplomas/data/diplomas"
import { getManagedExamById } from "@/features/exams/data/managed-exams"

type EditExamPageProps = {
  params: Promise<{ id: string }>
}

export default async function EditExamPage({ params }: EditExamPageProps) {
  const { id } = await params
  const exam = getManagedExamById(id)

  if (!exam) {
    notFound()
  }

  return (
    <ExamForm key={exam.id} mode="edit" exam={exam} diplomas={diplomas} />
  )
}
