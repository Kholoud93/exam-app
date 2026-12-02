// Props
type ExamProgressProps = {
  quizLabel: string
  currentQuestion: number
  totalQuestions: number
}

// Component
export function ExamProgress({
  quizLabel,
  currentQuestion,
  totalQuestions,
}: ExamProgressProps) {
  const progressPercent = (currentQuestion / totalQuestions) * 100

  // Render
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <p className="font-medium text-foreground">{quizLabel}</p>
        <p className="text-muted-foreground">
          Question{" "}
          <span className="font-semibold text-foreground">{currentQuestion}</span>{" "}
          of {totalQuestions}
        </p>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-primary/15">
        <div
          className="h-full rounded-full bg-primary transition-[width]"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </div>
  )
}
