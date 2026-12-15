"use client"

import { useEffect, useEffectEvent, useRef, useState } from "react"
import { useRouter } from "next/navigation"

import { submitExam } from "@/features/exams/actions/submissions.actions"
import { ExamOption } from "@/features/exams/components/exam-option"
import { ExamProgress } from "@/features/exams/components/exam-progress"
import { ExamQuizBreadcrumb } from "@/features/exams/components/exam-quiz-breadcrumb"
import { ExamQuizHeader } from "@/features/exams/components/exam-quiz-header"
import { ExamTimer } from "@/features/exams/components/exam-timer"
import { Button } from "@/shared/components/ui/button"
import type { ExamData } from "@/features/exams/data/frontend-exams"
import type {
  ExamAnswers,
  ExamQuestion,
} from "@/features/exams/types/exam-session.types"
import { unwrap } from "@/shared/lib/action-result"

// Props
type ExamQuizProps = {
  exam: ExamData
  diplomaId: string
  diplomaTitle: string
  questions: ExamQuestion[]
  durationMinutes: number
}

// Component
export function ExamQuiz({
  exam,
  diplomaId,
  diplomaTitle,
  questions,
  durationMinutes,
}: ExamQuizProps) {
  // State
  const router = useRouter()
  const answersRef = useRef<ExamAnswers>({})
  const hasFinishedRef = useRef(false)
  const startedAtRef = useRef(new Date().toISOString())
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<ExamAnswers>({})
  const [remainingSeconds, setRemainingSeconds] = useState(
    durationMinutes * 60
  )
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const currentQuestion = questions[currentIndex]
  const isFirst = currentIndex === 0
  const isLast = currentIndex === questions.length - 1
  const backHref = `/diplomas/${diplomaId}/exams`

  // Handlers
  async function finishExam(nextAnswers: ExamAnswers) {
    if (hasFinishedRef.current) {
      return
    }

    hasFinishedRef.current = true
    setIsSubmitting(true)
    setSubmitError(null)

    try {
      const answersPayload = Object.entries(nextAnswers).map(
        ([questionId, answerId]) => ({
          questionId,
          answerId,
        })
      )

      const result = unwrap(
        await submitExam({
          examId: exam.id,
          answers: answersPayload,
          startedAt: startedAtRef.current,
        })
      )

      router.push(
        `/exams/${exam.id}/results?diplomaId=${diplomaId}&submissionId=${result.submission.id}`
      )
    } catch (error) {
      hasFinishedRef.current = false
      setIsSubmitting(false)
      setSubmitError(
        error instanceof Error ? error.message : "Failed to submit exam"
      )
    }
  }

  // Effects
  useEffect(() => {
    const timerId = window.setInterval(() => {
      setRemainingSeconds((current) => {
        if (current <= 1) {
          return 0
        }

        return current - 1
      })
    }, 1000)

    return () => window.clearInterval(timerId)
  }, [])

  // An Effect Event always sees the latest finishExam, but it is not a
  // dependency: the effect below re-runs only when remainingSeconds changes.
  const onTimeUp = useEffectEvent(() => {
    void finishExam(answersRef.current)
  })

  useEffect(() => {
    if (remainingSeconds === 0) {
      onTimeUp()
    }
  }, [remainingSeconds])

  // Handlers
  function handleSelect(optionId: string) {
    setAnswers((current) => {
      const nextAnswers = {
        ...current,
        [currentQuestion.id]: optionId,
      }
      answersRef.current = nextAnswers
      return nextAnswers
    })
  }

  function handlePrevious() {
    if (!isFirst && !isSubmitting) {
      setCurrentIndex((current) => current - 1)
    }
  }

  function handleNext() {
    if (isSubmitting) {
      return
    }

    if (isLast) {
      void finishExam(answersRef.current)
      return
    }

    setCurrentIndex((current) => current + 1)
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
          backHref={backHref}
        />

        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
          <div className="min-w-0 flex-1">
            <ExamProgress
              quizLabel={`${diplomaTitle} - ${exam.title.replace(" Exam", "")} Quiz`}
              currentQuestion={currentIndex + 1}
              totalQuestions={questions.length}
            />
          </div>
          <div className="shrink-0 self-end sm:self-start">
            <ExamTimer remainingSeconds={remainingSeconds} />
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="font-heading text-lg font-bold text-primary">
            {currentQuestion.prompt}
          </h2>

          <div className="space-y-3" role="radiogroup" aria-label="Answers">
            {currentQuestion.options.map((option) => (
              <ExamOption
                key={option.id}
                id={option.id}
                name={currentQuestion.id}
                label={option.text}
                checked={answers[currentQuestion.id] === option.id}
                onChange={handleSelect}
              />
            ))}
          </div>
        </div>

        {submitError ? (
          <p className="text-sm text-destructive" role="alert">
            {submitError}
          </p>
        ) : null}

        <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
          <Button
            type="button"
            variant="secondary"
            size="lg"
            className="h-11 w-full"
            disabled={isFirst || isSubmitting}
            onClick={handlePrevious}
          >
            Previous
          </Button>
          <Button
            type="button"
            size="lg"
            className="h-11 w-full"
            disabled={isSubmitting}
            onClick={handleNext}
          >
            {isLast ? (isSubmitting ? "Submitting..." : "Finish") : "Next >"}
          </Button>
        </div>
      </div>
    </div>
  )
}
