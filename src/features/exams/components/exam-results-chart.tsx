// Props
type ExamResultsChartProps = {
  correct: number
  incorrect: number
}

// Component
export function ExamResultsChart({
  correct,
  incorrect,
}: ExamResultsChartProps) {
  const total = correct + incorrect
  const radius = 54
  const circumference = 2 * Math.PI * radius
  const correctRatio = total === 0 ? 0 : correct / total
  const incorrectRatio = total === 0 ? 0 : incorrect / total
  const correctLength = circumference * correctRatio
  const incorrectLength = circumference * incorrectRatio

  // Render
  return (
    <div className="flex flex-col items-center gap-6">
      <svg className="size-44 -rotate-90" viewBox="0 0 140 140" aria-hidden="true">
        <circle
          cx="70"
          cy="70"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="18"
          className="text-muted"
        />
        <circle
          cx="70"
          cy="70"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="18"
          strokeDasharray={`${correctLength} ${circumference - correctLength}`}
          className="text-success"
        />
        <circle
          cx="70"
          cy="70"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="18"
          strokeDasharray={`${incorrectLength} ${circumference - incorrectLength}`}
          strokeDashoffset={-correctLength}
          className="text-destructive"
        />
      </svg>

      <ul className="flex flex-col gap-2 text-sm">
        <li className="flex items-center gap-2">
          <span className="size-3 rounded-sm bg-success" aria-hidden="true" />
          <span>
            Correct: {String(correct).padStart(2, "0")}
          </span>
        </li>
        <li className="flex items-center gap-2">
          <span className="size-3 rounded-sm bg-destructive" aria-hidden="true" />
          <span>
            Incorrect: {String(incorrect).padStart(2, "0")}
          </span>
        </li>
      </ul>
    </div>
  )
}
