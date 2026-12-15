import type { Metadata } from "next"
import { notFound, redirect } from "next/navigation"

import { ExamResults } from "@/features/exams/components/exam-results"
import { getDiplomaById } from "@/features/diplomas/api/diplomas.queries"
import { getExamById } from "@/features/exams/api/exams.queries"
import { getSubmissionById } from "@/features/exams/api/submissions.queries"

// Types
type ExamResultsPageProps = {
  params: Promise<{ id: string }>
  searchParams: Promise<{ diplomaId?: string; submissionId?: string }>
}

// Metadata
export async function generateMetadata({
  params,
}: ExamResultsPageProps): Promise<Metadata> {
  const { id } = await params
  const exam = await getExamById(id).catch(() => null)

  return { title: exam ? `${exam.title} Results` : "Exam Results" }
}

// Page
export default async function ExamResultsPage({
  params,
  searchParams,
}: ExamResultsPageProps) {
  const { id } = await params
  const { diplomaId, submissionId } = await searchParams

  if (!submissionId) {
    const takeQuery = diplomaId ? `?diplomaId=${diplomaId}` : ""
    redirect(`/exams/${id}/take${takeQuery}`)
  }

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

    const { submission, analytics } = await getSubmissionById(submissionId)

    const exam = {
      id: examApi.id,
      title: examApi.title,
      description: examApi.description ?? "",
      questionCount: examApi.questionsCount,
      durationMinutes: examApi.duration,
      icon: "html" as const,
      truncateDescription: true,
    }

    return (
      <ExamResults
        exam={exam}
        diplomaId={diplomaIdResolved}
        diplomaTitle={diplomaTitle}
        submission={submission}
        analytics={analytics}
      />
    )
  } catch (error) {
    if (
      error instanceof Error &&
      (error.message === "Exam not found" ||
        error.message === "Submission not found")
    ) {
      notFound()
    }

    throw error
  }
}
