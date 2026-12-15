import { Skeleton } from "@/shared/components/ui/skeleton"

// Admin list page: header bar, toolbar, filters box, then a table.
export function AdminListSkeleton({ rows = 6 }: { rows?: number }) {
  return (
    <div role="status" aria-label="Loading list" className="space-y-5">
      <Skeleton className="h-14 rounded-lg bg-slate-200" />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Skeleton className="h-5 w-32 bg-slate-200" />
        <Skeleton className="h-9 w-full bg-slate-200 sm:w-36" />
      </div>

      <section className="overflow-hidden rounded-2xl border border-border/70 bg-background shadow-sm">
        <Skeleton className="h-11 rounded-none" />

        <div className="space-y-4 border-b border-border/70 p-4 sm:p-5">
          <Skeleton className="h-10" />
          <Skeleton className="h-10 max-w-xs" />
        </div>

        <div className="divide-y divide-border/70">
          {Array.from({ length: rows }, (_, index) => (
            <div key={index} className="flex items-center gap-4 px-5 py-3">
              <Skeleton className="size-12 shrink-0 rounded-lg" />
              <Skeleton className="h-4 w-1/4" />
              <Skeleton className="h-4 flex-1" />
              <Skeleton className="size-8 shrink-0" />
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
