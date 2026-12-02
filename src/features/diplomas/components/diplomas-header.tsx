import { GraduationCap } from "lucide-react"

// Component
export function DiplomasHeader() {
  // Render
  return (
    <div className="flex h-14 items-center gap-3 rounded-lg bg-sidebar px-3 text-white sm:px-5">
      <GraduationCap className="size-5 shrink-0 sm:size-6" strokeWidth={2} aria-hidden="true" />
      <h1 className="font-heading text-lg font-bold tracking-tight sm:text-xl">
        Diplomas
      </h1>
    </div>
  )
}
