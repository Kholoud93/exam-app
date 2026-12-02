"use client"

// Props
type ExamTimerProps = {
  remainingSeconds: number
}

// Helpers
function formatTime(totalSeconds: number) {
  const safeSeconds = Math.max(0, totalSeconds)
  const minutes = Math.floor(safeSeconds / 60)
  const seconds = safeSeconds % 60

  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`
}

// Component
export function ExamTimer({ remainingSeconds }: ExamTimerProps) {
  const radius = 18
  const circumference = 2 * Math.PI * radius
  const progress = Math.min(1, Math.max(0, remainingSeconds / (20 * 60)))
  const offset = circumference * (1 - progress)

  // Render
  return (
    <div
      className="relative flex size-12 items-center justify-center"
      aria-label={`Time remaining ${formatTime(remainingSeconds)}`}
    >
      <svg className="size-12 -rotate-90" viewBox="0 0 44 44" aria-hidden="true">
        <circle
          cx="22"
          cy="22"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          className="text-primary/20"
        />
        <circle
          cx="22"
          cy="22"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="text-primary"
        />
      </svg>
      <span className="absolute font-mono text-[10px] font-semibold text-foreground">
        {formatTime(remainingSeconds)}
      </span>
    </div>
  )
}
