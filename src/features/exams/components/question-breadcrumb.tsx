import Link from "next/link"

// Props
type QuestionBreadcrumbProps = {
  examId: string
  examTitle: string
  current: string
}

// Component
export function QuestionBreadcrumb({
  examId,
  examTitle,
  current,
}: QuestionBreadcrumbProps) {
  // Render
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <Link href="/exams" className="text-primary hover:underline">
            Exams
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li>
          <Link
            href={`/exams/${examId}`}
            className="max-w-[220px] truncate text-primary hover:underline sm:max-w-none"
          >
            {examTitle}
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li>
          <Link
            href={`/exams/${examId}`}
            className="text-primary hover:underline"
          >
            Questions
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li className="max-w-[280px] truncate text-foreground sm:max-w-none">
          {current}
        </li>
      </ol>
    </nav>
  )
}
