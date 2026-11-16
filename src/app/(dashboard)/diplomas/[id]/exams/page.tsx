import { notFound } from "next/navigation"

import { ExamCard } from "@/components/dashboard/exam-card"
import { ExamsBreadcrumb } from "@/components/dashboard/exams-breadcrumb"
import { ExamsHeader } from "@/components/dashboard/exams-header"
import { getDiplomaById } from "@/features/diplomas/data/diplomas"
import { frontendExams } from "@/features/exams/data/frontend-exams"

type DiplomaExamsPageProps = {
  params: Promise<{ id: string }>
}

export default async function DiplomaExamsPage({
  params,
}: DiplomaExamsPageProps) {
  const { id } = await params
  const diploma = getDiplomaById(id)

  if (!diploma) {
    notFound()
  }

  return (
    <div className="rounded-2xl bg-background p-5 shadow-sm sm:p-6">
      <div className="space-y-5">
        <ExamsBreadcrumb diplomaTitle={diploma.title} diplomaId={diploma.id} />
        <ExamsHeader
          title={`${diploma.title} Exams`}
          backHref={`/diplomas/${diploma.id}`}
        />

        <section aria-label={`${diploma.title} exams`} className="space-y-3">
          {frontendExams.map((exam) => (
            <ExamCard key={exam.id} exam={exam} diplomaId={diploma.id} />
          ))}
        </section>

        <p className="text-center text-sm text-muted-foreground">End of list</p>
      </div>
    </div>
  )
}
