import Link from "next/link"
import { ChevronLeft, UserRound } from "lucide-react"

// Props
type AccountSettingsHeaderProps = {
  backHref?: string
}

// Component
export function AccountSettingsHeader({
  backHref = "/diplomas",
}: AccountSettingsHeaderProps) {
  // Render
  return (
    <div className="flex h-14 items-center gap-3 rounded-lg bg-sidebar px-3 text-white sm:px-4">
      <Link
        href={backHref}
        className="flex size-8 shrink-0 items-center justify-center rounded-md bg-background text-foreground transition-opacity hover:opacity-90"
        aria-label="Back"
      >
        <ChevronLeft className="size-5" aria-hidden="true" />
      </Link>
      <UserRound className="size-5 shrink-0" aria-hidden="true" />
      <h1 className="min-w-0 truncate font-heading text-lg font-bold tracking-tight sm:text-xl">
        Account Settings
      </h1>
    </div>
  )
}
