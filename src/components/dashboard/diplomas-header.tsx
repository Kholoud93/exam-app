import { GraduationCap } from "lucide-react"

export function DiplomasHeader() {
  return (
    <div className="flex h-14 items-center gap-3 rounded-lg bg-sidebar px-5 text-white">
      <GraduationCap className="size-6 shrink-0" strokeWidth={2} aria-hidden="true" />
      <h1 className="font-heading text-xl font-bold tracking-tight">Diplomas</h1>
    </div>
  )
}
