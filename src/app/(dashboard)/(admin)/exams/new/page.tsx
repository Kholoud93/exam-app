import type { Metadata } from "next"

import { ExamForm } from "@/features/exams/components/exam-form"
import { getDiplomas } from "@/features/diplomas/api/diplomas.queries"

// Metadata
export const metadata: Metadata = {
  title: "New Exam",
}

// Page
export default async function NewExamPage() {
  const result = await getDiplomas({ page: 1, limit: 100 })

  const diplomas = result.data.map((diploma) => ({
    id: diploma.id,
    title: diploma.title,
    description: diploma.description ?? "",
    imageSrc: diploma.image ?? "",
    immutable: diploma.immutable,
    createdAt: diploma.createdAt,
  }))

  return <ExamForm mode="create" diplomas={diplomas} />
}
