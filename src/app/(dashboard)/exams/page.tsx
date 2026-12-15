import type { Metadata } from "next"

import { ExamsManagement } from "@/features/exams/components/exams-management"
import { getExams } from "@/features/exams/api/exams.queries"

// Metadata
export const metadata: Metadata = {
  title: "Exams",
}

// Page
export default async function ExamsPage() {
  const result = await getExams({ page: 1, limit: 100 })
  const exams = result.data.map((exam) => ({
    id: exam.id,
    title: exam.title,
    description: exam.description ?? "",
    diplomaId: exam.diplomaId,
    diplomaTitle: exam.diploma?.title ?? "",
    questionCount: exam.questionsCount,
    durationMinutes: exam.duration,
    imageSrc: exam.image ?? "",
    status: "published" as const,
    availability: "available" as const,
    createdAt: exam.createdAt,
    questions: []
  }))
  return <ExamsManagement exams={exams} />
}
