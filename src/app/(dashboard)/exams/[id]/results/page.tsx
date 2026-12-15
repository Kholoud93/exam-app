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

  const examApi = await getExamById(id)

  if (!examApi) {
    notFound()
  }

  const resolvedDiplomaId = diplomaId ?? examApi.diplomaId

  if (!resolvedDiplomaId) {
    notFound()
  }

  // The diploma only names the breadcrumb, so fall back to the exam's copy.
  const diplomaApi = await getDiplomaById(resolvedDiplomaId).catch(() => null)
  const diplomaIdResolved = diplomaApi?.id ?? resolvedDiplomaId
  const diplomaTitle = diplomaApi?.title ?? examApi.diploma?.title ?? "Diploma"

  const submissionResult = await getSubmissionById(submissionId)

  if (!submissionResult) {
    notFound()
  }

  const { submission, analytics } = submissionResult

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
}
