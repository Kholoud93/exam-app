import { Skeleton } from "@/shared/components/ui/skeleton"

// Generic page: breadcrumb, title, then a list of rows inside a white card.
export function PageCardSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="space-y-5 rounded-2xl bg-background p-5 shadow-sm sm:p-6"
    >
      <Skeleton className="h-4 w-40" />
      <Skeleton className="h-8 w-64" />

      <div className="space-y-3">
        {Array.from({ length: 4 }, (_, index) => (
          <Skeleton key={index} className="h-20 rounded-lg" />
        ))}
      </div>
    </div>
  )
}
