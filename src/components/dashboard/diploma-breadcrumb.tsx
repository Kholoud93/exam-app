import Link from "next/link"

type DiplomaBreadcrumbProps = {
  current: string
}

export function DiplomaBreadcrumb({ current }: DiplomaBreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <Link
            href="/diplomas"
            className="text-primary hover:underline"
          >
            Diplomas
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li className="text-foreground">{current}</li>
      </ol>
    </nav>
  )
}
