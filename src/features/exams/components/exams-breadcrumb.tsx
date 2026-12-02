import Link from "next/link"

// Props
type ExamsBreadcrumbProps = {
  diplomaTitle: string
  diplomaId: string
}

// Component
export function ExamsBreadcrumb({
  diplomaTitle,
  diplomaId,
}: ExamsBreadcrumbProps) {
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
            href={`/diplomas/${diplomaId}`}
            className="hover:text-foreground hover:underline"
          >
            {diplomaTitle}
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li className="text-foreground">Exams</li>
      </ol>
    </nav>
  )
}
