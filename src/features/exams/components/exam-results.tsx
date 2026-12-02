"use client"

import { useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { AppWindow, RotateCcw } from "lucide-react"

import { ExamOption } from "@/features/exams/components/exam-option"
import { ExamProgress } from "@/features/exams/components/exam-progress"
import { ExamQuizBreadcrumb } from "@/features/exams/components/exam-quiz-breadcrumb"
import { ExamQuizHeader } from "@/features/exams/components/exam-quiz-header"
import { ExamResultsChart } from "@/features/exams/components/exam-results-chart"
import { Button } from "@/shared/components/ui/button"
import type { ExamData } from "@/features/exams/data/frontend-exams"
import type {
  ExamAnswers,
  ExamQuestion,
} from "@/features/exams/types/exam-session.types"
import {
  clearExamSessionResult,
  readExamSessionResult,
} from "@/features/exams/utils/exam-session-storage"
import { scoreExam } from "@/features/exams/utils/score-exam"

// Props
type ExamResultsProps = {
  exam: ExamData
  diplomaId: string
  diplomaTitle: string
  questions: ExamQuestion[]
}

// Helpers
function readAnswersForExam(examId: string): ExamAnswers | null {
  if (typeof window === "undefined") {
    return null
  }

  const session = readExamSessionResult()

  if (!session || session.examId !== examId) {
    return null
  }

  return session.answers
}

// Component
export function ExamResults({
  exam,
  diplomaId,
  diplomaTitle,
  questions,
}: ExamResultsProps) {
  // State
  const router = useRouter()
  const [answers] = useState<ExamAnswers | null>(() =>
    readAnswersForExam(exam.id)
  )

  // Effects
  useEffect(() => {
    if (!answers) {
      router.replace(`/exams/${exam.id}/take?diplomaId=${diplomaId}`)
    }
  }, [answers, diplomaId, exam.id, router])

  const score = useMemo(() => {
    if (!answers) {
      return { correct: 0, incorrect: 0, total: questions.length }
    }

    return scoreExam(questions, answers)
  }, [answers, questions])

  // Handlers
  function handleRestart() {
    clearExamSessionResult()
    router.push(`/exams/${exam.id}/take?diplomaId=${diplomaId}`)
  }

  function handleExplore() {
    router.push(`/diplomas/${diplomaId}/exams`)
  }

  // Render
  if (!answers) {
    return (
      <div className="rounded-2xl bg-background p-6 text-sm text-muted-foreground">
        Loading results...
      </div>
    )
  }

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
          currentQuestion={questions.length}
          totalQuestions={questions.length}
        />

        <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
          <ExamResultsChart
            correct={score.correct}
            incorrect={score.incorrect}
          />

          <section aria-label="Question results" className="space-y-4">
            <h2 className="font-heading text-base font-semibold text-foreground">
              Results:
            </h2>

            <div className="max-h-[420px] space-y-5 overflow-y-auto pe-1">
              {questions.map((question) => {
                const selectedId = answers[question.id]

                return (
                  <div key={question.id} className="space-y-2">
                    <h3 className="font-heading text-sm font-bold text-primary">
                      {question.prompt}
                    </h3>
                    <div className="space-y-2">
                      {question.options.map((option) => {
                        const isSelected = selectedId === option.id
                        const isCorrect =
                          option.id === question.correctOptionId

                        let reviewState:
                          | "correct"
                          | "incorrect"
                          | "correct-unselected"
                          | "neutral" = "neutral"

                        if (isSelected && isCorrect) {
                          reviewState = "correct"
                        } else if (isSelected && !isCorrect) {
                          reviewState = "incorrect"
                        } else if (!isSelected && isCorrect) {
                          reviewState = "correct-unselected"
                        }

                        return (
                          <ExamOption
                            key={option.id}
                            id={option.id}
                            name={`${question.id}-review`}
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
