import Link from "next/link"

// Props
type ExamQuizBreadcrumbProps = {
  diplomaId: string
  diplomaTitle: string
  examTitle: string
}

// Component
export function ExamQuizBreadcrumb({
  diplomaId,
  diplomaTitle,
  examTitle,
}: ExamQuizBreadcrumbProps) {
  // Render
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <Link href="/diplomas" className="hover:text-foreground hover:underline">
            Diplomas
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li>
          <Link
            href={`/diplomas/${diplomaId}/exams`}
            className="hover:text-foreground hover:underline"
          >
            {diplomaTitle}
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li className="text-foreground">{examTitle}</li>
      </ol>
    </nav>
  )
}
