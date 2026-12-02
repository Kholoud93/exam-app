"use client"

// Types
type ExamErrorProps = {
  error: Error & { digest?: string }
  reset: () => void
}

// Error
export default function Error({ error, reset }: ExamErrorProps) {
  return (
    <div>
      <h1>Error</h1>
      <p>Error: {error.message}</p>
      <button type="button" onClick={reset}>
        Try again
      </button>
    </div>
  )
}
