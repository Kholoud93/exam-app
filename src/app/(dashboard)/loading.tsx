// Loading
export default function DashboardLoading() {
  return (
    <div
      aria-label="Loading page"
      className="space-y-5 rounded-2xl bg-background p-5 shadow-sm sm:p-6"
    >
      <div className="h-4 w-40 animate-pulse rounded bg-muted" />
      <div className="h-8 w-64 animate-pulse rounded bg-muted" />

      <div className="space-y-3">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="h-20 animate-pulse rounded-lg bg-muted" />
        ))}
      </div>
    </div>
  )
}
