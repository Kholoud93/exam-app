// Types
type PageMessageProps = {
  title: string
  description: string
  children?: React.ReactNode
}

// Component: a centered card for not-found and error pages.
export function PageMessage({ title, description, children }: PageMessageProps) {
  return (
    <div className="rounded-2xl bg-background p-6 shadow-sm sm:p-8">
      <div className="mx-auto max-w-md space-y-3 py-8 text-center">
        <h1 className="font-heading text-xl font-bold text-foreground">
          {title}
        </h1>
        <p className="text-sm text-muted-foreground">{description}</p>
        {children ? (
          <div className="flex flex-wrap justify-center gap-2 pt-2">
            {children}
          </div>
        ) : null}
      </div>
    </div>
  )
}
