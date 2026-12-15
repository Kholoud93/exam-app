import { Skeleton } from "@/shared/components/ui/skeleton"

// Take/results page: breadcrumb, exam header, progress and timer, a question
// with its answers, then the two action buttons.
export function ExamQuizSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading exam"
      className="rounded-2xl bg-background p-5 shadow-sm sm:p-6"
    >
      <div className="space-y-5">
        <Skeleton className="h-4 w-48" />

        <div className="flex items-center gap-3">
          <Skeleton className="size-10 shrink-0 rounded-lg" />
          <Skeleton className="h-7 w-64 max-w-full" />
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <Skeleton className="h-2.5 flex-1 rounded-full" />
          <Skeleton className="size-16 shrink-0 self-end rounded-full sm:self-auto" />
        </div>

        <div className="space-y-4">
          <Skeleton className="h-6 w-3/4" />
          <div className="space-y-3">
            {Array.from({ length: 4 }, (_, index) => (
              <Skeleton key={index} className="h-12 rounded-lg" />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
          <Skeleton className="h-11" />
          <Skeleton className="h-11" />
        </div>
      </div>
    </div>
  )
}
