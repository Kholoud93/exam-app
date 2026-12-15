"use client"

import { useRouter } from "next/navigation"
import { AppWindow, RotateCcw } from "lucide-react"

import { ExamOption } from "@/features/exams/components/exam-option"
import { ExamProgress } from "@/features/exams/components/exam-progress"
import { ExamQuizBreadcrumb } from "@/features/exams/components/exam-quiz-breadcrumb"
import { ExamQuizHeader } from "@/features/exams/components/exam-quiz-header"
import { ExamResultsChart } from "@/features/exams/components/exam-results-chart"
import { Button } from "@/shared/components/ui/button"
import type { ExamData } from "@/features/exams/types/exam-session.types"
import type {
  ExamSubmissionApi,
  SubmissionAnalyticsItem,
} from "@/features/exams/types/submission.types"

// Props
type ExamResultsProps = {
  exam: ExamData
  diplomaId: string
  diplomaTitle: string
  submission: ExamSubmissionApi
  analytics: SubmissionAnalyticsItem[]
}

// Helpers
function getAnalyticsOptions(item: SubmissionAnalyticsItem) {
  const options = new Map<string, string>()

  if (item.correctAnswer?.id) {
    options.set(item.correctAnswer.id, item.correctAnswer.text ?? "")
  }

  if (item.selectedAnswer?.id) {
    options.set(item.selectedAnswer.id, item.selectedAnswer.text ?? "")
  }

  return Array.from(options.entries()).map(([id, text]) => ({ id, text }))
}

// Component
export function ExamResults({
  exam,
  diplomaId,
  diplomaTitle,
  submission,
  analytics,
}: ExamResultsProps) {
  const router = useRouter()

  const correct = submission.correctAnswers
  const incorrect = submission.wrongAnswers
  const total = submission.totalQuestions

  // Handlers
  function handleRestart() {
    router.push(`/exams/${exam.id}/take?diplomaId=${diplomaId}`)
  }

  function handleExplore() {
    router.push(`/diplomas/${diplomaId}/exams`)
  }

  // Render
  return (
    <div className="rounded-2xl bg-background p-5 shadow-sm sm:p-6">
      <div className="space-y-5">
        <ExamQuizBreadcrumb
          diplomaId={diplomaId}
          diplomaTitle={diplomaTitle}
          examTitle={exam.title}
        />
        <ExamQuizHeader
          title={`${exam.title} Questions`}
          backHref={`/diplomas/${diplomaId}/exams`}
        />

        <ExamProgress
          quizLabel={`${diplomaTitle} - ${exam.title.replace(" Exam", "")} Quiz`}
          currentQuestion={total}
          totalQuestions={total}
        />

        <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
          <ExamResultsChart correct={correct} incorrect={incorrect} />

          <section aria-label="Question results" className="space-y-4">
            <h2 className="font-heading text-base font-semibold text-foreground">
              Results:
            </h2>

            <div className="max-h-[420px] space-y-5 overflow-y-auto pe-1">
              {analytics.map((item) => {
                const selectedId = item.selectedAnswer?.id
                const correctId = item.correctAnswer?.id
                const options = getAnalyticsOptions(item)

                return (
                  <div key={item.questionId} className="space-y-2">
                    <h3 className="font-heading text-sm font-bold text-primary">
                      {item.questionText}
                    </h3>
                    <div className="space-y-2">
                      {options.map((option) => {
                        const isSelected = selectedId === option.id
                        const isCorrectOption = correctId === option.id

                        let reviewState:
                          | "correct"
                          | "incorrect"
                          | "correct-unselected"
                          | "neutral" = "neutral"

                        if (isSelected && item.isCorrect) {
                          reviewState = "correct"
                        } else if (isSelected && !item.isCorrect) {
                          reviewState = "incorrect"
                        } else if (!isSelected && isCorrectOption) {
                          reviewState = "correct-unselected"
                        }

                        return (
                          <ExamOption
                            key={option.id}
                            id={option.id}
                            name={`${item.questionId}-review`}
                            label={option.text}
                            checked={isSelected}
                            onChange={() => undefined}
                            reviewState={reviewState}
                            disabled
                          />
                        )
                      })}
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        </div>

        <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
          <Button
            type="button"
            variant="secondary"
            size="lg"
            className="h-11 w-full gap-2"
            onClick={handleRestart}
          >
            <RotateCcw className="size-4" aria-hidden="true" />
            Restart
          </Button>
          <Button
            type="button"
            size="lg"
            className="h-11 w-full gap-2"
            onClick={handleExplore}
          >
            <AppWindow className="size-4" aria-hidden="true" />
            Explore
          </Button>
        </div>
      </div>
    </div>
  )
}
