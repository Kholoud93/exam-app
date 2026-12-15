import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Suspense } from "react"

import { ExamCard } from "@/features/exams/components/exam-card"
import { ExamsBreadcrumb } from "@/features/exams/components/exams-breadcrumb"
import { ExamsHeader } from "@/features/exams/components/exams-header"
import { getDiplomaById } from "@/features/diplomas/api/diplomas.queries"
import { getExams } from "@/features/exams/api/exams.queries"
import { Skeleton } from "@/shared/components/ui/skeleton"

// Types
type DiplomaExamsPageProps = {
  params: Promise<{ id: string }>
}

type DiplomaExamListProps = {
  diplomaId: string
  diplomaTitle: string
}

// Metadata
export async function generateMetadata({
  params,
}: DiplomaExamsPageProps): Promise<Metadata> {
  const { id } = await params
  const diploma = await getDiplomaById(id).catch(() => null)

  return { title: diploma ? `${diploma.title} Exams` : "Exams" }
}

// Data
// Only the fetch sits in try/catch; the JSX is built outside it.
async function getDiplomaOrNotFound(id: string) {
  try {
    return await getDiplomaById(id)
  } catch (error) {
    if (error instanceof Error && error.message === "Diploma not found") {
      notFound()
    }

    throw error
  }
}

// Fallback
function DiplomaExamListFallback() {
  return (
    <div role="status" aria-label="Loading exams" className="space-y-3">
      {Array.from({ length: 3 }, (_, index) => (
        <Skeleton key={index} className="h-24 rounded-lg" />
      ))}
    </div>
  )
}

// Exam list: streamed in after the header
async function DiplomaExamList({
  diplomaId,
  diplomaTitle,
}: DiplomaExamListProps) {
  const result = await getExams({ diplomaId, page: 1, limit: 100 })

  const exams = result.data.map((exam) => ({
    id: exam.id,
    title: exam.title,
    description: exam.description ?? "",
    questionCount: exam.questionsCount,
    durationMinutes: exam.duration,
    icon: "html" as const,
    truncateDescription: true,
  }))

  if (exams.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-muted-foreground">
        No exams found for this diploma.
      </p>
    )
  }

  return (
    <>
      <section aria-label={`${diplomaTitle} exams`} className="space-y-3">
        {exams.map((exam) => (
          <ExamCard key={exam.id} exam={exam} diplomaId={diplomaId} />
        ))}
      </section>

      <p className="text-center text-sm text-muted-foreground">End of list</p>
    </>
  )
}

// Page
export default async function DiplomaExamsPage({
  params,
}: DiplomaExamsPageProps) {
  const { id } = await params
  const diploma = await getDiplomaOrNotFound(id)

  return (
    <div className="rounded-2xl bg-background p-5 shadow-sm sm:p-6">
      <div className="space-y-5">
        <ExamsBreadcrumb diplomaTitle={diploma.title} diplomaId={diploma.id} />
        <ExamsHeader
          title={`${diploma.title} Exams`}
          backHref={`/diplomas/${diploma.id}`}
        />

        <Suspense fallback={<DiplomaExamListFallback />}>
          <DiplomaExamList diplomaId={diploma.id} diplomaTitle={diploma.title} />
        </Suspense>
      </div>
    </div>
  )
}
