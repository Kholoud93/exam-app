import Link from "next/link"

// Props
type ExamBreadcrumbProps = {
  current: string
  examHref?: string
  examTitle?: string
}

// Component
export function ExamBreadcrumb({
  current,
  examHref,
  examTitle,
}: ExamBreadcrumbProps) {
  // Render
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <Link href="/exams" className="text-primary hover:underline">
            Exams
          </Link>
        </li>
        {examTitle && examHref ? (
          <>
            <li aria-hidden="true">/</li>
            <li>
              <Link href={examHref} className="text-primary hover:underline">
                {examTitle}
              </Link>
            </li>
          </>
        ) : null}
        <li aria-hidden="true">/</li>
        <li className="text-foreground">{current}</li>
      </ol>
    </nav>
  )
}
