import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { ExamForm } from "@/features/exams/components/exam-form"
import { getDiplomas } from "@/features/diplomas/api/diplomas.queries"
import { getExamById } from "@/features/exams/api/exams.queries"
import { toManagedExam } from "@/features/exams/utils/managed-exam"

// Types
type EditExamPageProps = {
  params: Promise<{ id: string }>
}

// Metadata
export async function generateMetadata({
  params,
}: EditExamPageProps): Promise<Metadata> {
  const { id } = await params
  const exam = await getExamById(id).catch(() => null)

  return { title: exam ? `Edit ${exam.title}` : "Edit Exam" }
}

// Page
export default async function EditExamPage({ params }: EditExamPageProps) {
  const { id } = await params

  const [examApi, diplomasResult] = await Promise.all([
    getExamById(id),
    getDiplomas({ page: 1, limit: 100 }),
  ])

  if (!examApi) {
    notFound()
  }

  const exam = toManagedExam(examApi)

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
}
