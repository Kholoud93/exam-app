import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { ExamCard } from "@/features/exams/components/exam-card"
import { ExamsBreadcrumb } from "@/features/exams/components/exams-breadcrumb"
import { ExamsHeader } from "@/features/exams/components/exams-header"
import { getDiplomaById } from "@/features/diplomas/api/diplomas.queries"
import { getExams } from "@/features/exams/api/exams.queries"

// Types
type DiplomaExamsPageProps = {
  params: Promise<{ id: string }>
}

// Metadata
export async function generateMetadata({
  params,
}: DiplomaExamsPageProps): Promise<Metadata> {
  const { id } = await params
  const diploma = await getDiplomaById(id).catch(() => null)

  return { title: diploma ? `${diploma.title} Exams` : "Exams" }
}

// Page
export default async function DiplomaExamsPage({
  params,
}: DiplomaExamsPageProps) {
  const { id } = await params

  try {
    const [diplomaApi, examsResult] = await Promise.all([
      getDiplomaById(id),
      getExams({ diplomaId: id, page: 1, limit: 100 }),
    ])

    const diploma = {
      id: diplomaApi.id,
      title: diplomaApi.title,
    }

    const exams = examsResult.data.map((exam) => ({
      id: exam.id,
      title: exam.title,
      description: exam.description ?? "",
      questionCount: exam.questionsCount,
      durationMinutes: exam.duration,
      icon: "html" as const,
      truncateDescription: true,
    }))

    return (
      <div className="rounded-2xl bg-background p-5 shadow-sm sm:p-6">
        <div className="space-y-5">
          <ExamsBreadcrumb
            diplomaTitle={diploma.title}
            diplomaId={diploma.id}
          />
          <ExamsHeader
            title={`${diploma.title} Exams`}
            backHref={`/diplomas/${diploma.id}`}
          />

          <section aria-label={`${diploma.title} exams`} className="space-y-3">
            {exams.length > 0 ? (
              exams.map((exam) => (
                <ExamCard key={exam.id} exam={exam} diplomaId={diploma.id} />
              ))
            ) : (
              <p className="py-8 text-center text-sm text-muted-foreground">
                No exams found for this diploma.
              </p>
            )}
          </section>

          {exams.length > 0 ? (
            <p className="text-center text-sm text-muted-foreground">
              End of list
            </p>
          ) : null}
        </div>
      </div>
    )
  } catch (error) {
    if (error instanceof Error && error.message === "Diploma not found") {
      notFound()
    }

    throw error
  }
}
