// Component
export function DashboardSidebarSkeleton() {
  return (
    <aside
      aria-label="Loading navigation"
      className="sticky top-0 hidden h-dvh w-[248px] shrink-0 flex-col gap-8 border-e border-sidebar-border bg-sidebar px-5 py-8 lg:flex"
    >
      <div className="h-8 w-32 animate-pulse rounded-md bg-sidebar-accent" />

      <div className="space-y-3">
        {Array.from({ length: 4 }, (_, index) => (
          <div
            key={index}
            className="h-10 animate-pulse rounded-lg bg-sidebar-accent"
          />
        ))}
      </div>

      <div className="mt-auto flex items-center gap-2.5 border-t border-sidebar-border pt-5">
        <div className="size-10 animate-pulse rounded-[4px] bg-sidebar-accent" />
        <div className="flex-1 space-y-2">
          <div className="h-3 w-24 animate-pulse rounded bg-sidebar-accent" />
          <div className="h-2.5 w-32 animate-pulse rounded bg-sidebar-accent" />
        </div>
      </div>
    </aside>
  )
}
