// Loading
export default function ResetPasswordLoading() {
  return (
    <div aria-label="Loading form" className="w-full space-y-6">
      <div className="h-9 w-56 animate-pulse rounded bg-muted" />
      <div className="h-10 animate-pulse rounded-lg bg-muted" />
      <div className="h-10 animate-pulse rounded-lg bg-muted" />
      <div className="h-11 animate-pulse rounded-lg bg-muted" />
    </div>
  )
}
