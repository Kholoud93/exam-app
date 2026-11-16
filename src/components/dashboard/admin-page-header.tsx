type AdminPageHeaderProps = {
  title: string
}

export function AdminPageHeader({ title }: AdminPageHeaderProps) {
  return (
    <div className="flex h-14 items-center rounded-lg bg-sidebar px-4 text-white">
      <h1 className="font-heading text-lg font-bold tracking-tight sm:text-xl">
        {title}
      </h1>
    </div>
  )
}
