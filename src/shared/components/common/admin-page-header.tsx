// Types
type AdminPageHeaderProps = {
  title: string
}

// Component
export function AdminPageHeader({ title }: AdminPageHeaderProps) {
  return (
    <div className="flex h-14 items-center rounded-lg bg-sidebar px-3 text-white sm:px-4">
      <h1 className="truncate font-heading text-base font-bold tracking-tight sm:text-lg md:text-xl">
        {title}
      </h1>
    </div>
  )
}
