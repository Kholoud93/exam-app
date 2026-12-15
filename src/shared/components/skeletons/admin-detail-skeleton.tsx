import { Skeleton } from "@/shared/components/ui/skeleton"

// Admin view/edit page: header bar, breadcrumb and actions, then a card of
// label/value rows.
export function AdminDetailSkeleton() {
  return (
    <div role="status" aria-label="Loading details" className="space-y-6">
      <Skeleton className="h-14 rounded-lg bg-slate-200" />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Skeleton className="h-4 w-56 bg-slate-200" />
        <div className="flex gap-2">
          <Skeleton className="h-9 w-20 bg-slate-200" />
          <Skeleton className="h-9 w-20 bg-slate-200" />
        </div>
      </div>

      <section className="space-y-6 rounded-2xl border border-border/70 bg-background p-5 shadow-sm sm:p-6">
        <Skeleton className="h-7 w-72 max-w-full" />
        <Skeleton className="aspect-video w-full max-w-sm rounded-lg" />

        {Array.from({ length: 3 }, (_, index) => (
          <div key={index} className="space-y-2">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-5 w-2/3" />
          </div>
        ))}
      </section>
    </div>
  )
}
