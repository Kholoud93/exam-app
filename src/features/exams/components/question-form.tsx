"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Check, Layers, X } from "lucide-react"

import { AdminPageHeader } from "@/shared/components/common/admin-page-header"
import { QuestionAnswersEditor } from "@/features/exams/components/question-answers-editor"
import { Button } from "@/shared/components/ui/button"
import { Label } from "@/shared/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select"
import { Textarea } from "@/shared/components/ui/textarea"
import {
  createQuestion,
  createQuestionsBulk,
  updateQuestion,
} from "@/features/exams/actions/questions.actions"
import type {
  ManagedExam,
  ManagedExamQuestion,
  ManagedQuestionAnswer,
} from "@/features/exams/types/managed-exam.types"
import { cn } from "@/lib/utils"
import { unwrap } from "@/shared/lib/action-result"

// Types
type DraftQuestion = {
  id: string
  title: string
  answers: ManagedQuestionAnswer[]
}

// Props
type QuestionFormProps = {
  mode: "create" | "edit"
  exam: ManagedExam
  exams: ManagedExam[]
  question?: ManagedExamQuestion
}

// Helpers
function createEmptyQuestion(id: string): DraftQuestion {
  return {
    id,
    title: "",
    answers: [],
  }
}

// Component
export function QuestionForm({
  mode,
  exam,
  exams,
  question,
}: QuestionFormProps) {
  // State
  const router = useRouter()
  const [selectedExamId, setSelectedExamId] = useState(exam.id)
  const [bulkMode, setBulkMode] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const [draftAnswer, setDraftAnswer] = useState("")
  const [answersError, setAnswersError] = useState<string | undefined>()
  const [titleError, setTitleError] = useState<string | undefined>()
  const [serverError, setServerError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [questions, setQuestions] = useState<DraftQuestion[]>([
    {
      id: question?.id ?? "draft-1",
      title: question?.title ?? "",
      answers: question?.answers ?? [],
    },
  ])

  const current = questions[activeIndex] ?? questions[0]

  // Handlers
  function updateCurrent(updater: (item: DraftQuestion) => DraftQuestion) {
    setQuestions((items) =>
      items.map((item, index) => (index === activeIndex ? updater(item) : item))
    )
  }

  function addAnswer() {
    const body = draftAnswer.trim()
    if (!body) {
      return
    }

    updateCurrent((item) => ({
      ...item,
      answers: [
        ...item.answers,
        {
          id: `local-${item.answers.length + 1}-${Date.now()}`,
          body,
          isCorrect: item.answers.length === 0,
        },
      ],
    }))
    setDraftAnswer("")
    setAnswersError(undefined)
  }

  function removeAnswer(id: string) {
    updateCurrent((item) => ({
      ...item,
      answers: item.answers.filter((answer) => answer.id !== id),
    }))
  }

  function markCorrect(id: string) {
    updateCurrent((item) => ({
      ...item,
      answers: item.answers.map((answer) => ({
        ...answer,
        isCorrect: answer.id === id,
      })),
    }))
    setAnswersError(undefined)
  }

  function enableBulkMode() {
    setBulkMode(true)
    setQuestions((items) => {
      if (items.length >= 8) {
        return items
      }
      const next = [...items]
      while (next.length < 8) {
        next.push(createEmptyQuestion(`draft-${next.length + 1}`))
      }
      return next
    })
  }

  function removeBulkTab(index: number) {
    if (questions.length <= 1) {
      return
    }

    setQuestions((items) => items.filter((_, itemIndex) => itemIndex !== index))
    setActiveIndex((currentIndex) => {
      if (currentIndex === index) {
        return Math.max(0, index - 1)
      }
      if (currentIndex > index) {
        return currentIndex - 1
      }
      return currentIndex
    })
  }

  function validateCurrent() {
    if (!current.title.trim()) {
      setTitleError("Question is required")
      return false
    }
    if (current.answers.length < 2) {
      setAnswersError("Add at least 2 answers")
      return false
    }
    if (!current.answers.some((answer) => answer.isCorrect)) {
      setAnswersError("Mark one correct answer")
      return false
    }
    setTitleError(undefined)
    setAnswersError(undefined)
    return true
  }

  function toApiAnswers(answers: ManagedQuestionAnswer[]) {
    return answers.map((answer) => ({
      text: answer.body,
      isCorrect: answer.isCorrect,
    }))
  }

  function isDraftReady(item: DraftQuestion) {
    return (
      item.title.trim().length > 0 &&
      item.answers.length >= 2 &&
      item.answers.some((answer) => answer.isCorrect)
    )
  }

  async function handleSave() {
    if (!validateCurrent()) {
      return
    }

    setServerError(null)
    setIsSubmitting(true)

    try {
      if (mode === "edit") {
        if (!question?.id) {
          throw new Error("Question not found")
        }

        unwrap(
          await updateQuestion(question.id, {
            text: current.title.trim(),
            answers: toApiAnswers(current.answers),
          })
        )
      } else if (bulkMode) {
        const draftsToCreate = questions.filter(isDraftReady)

        if (draftsToCreate.length === 0) {
          throw new Error("Add at least one valid question")
        }

        unwrap(
          await createQuestionsBulk(selectedExamId, {
            questions: draftsToCreate.map((draft) => ({
              text: draft.title.trim(),
              answers: toApiAnswers(draft.answers),
            })),
          })
        )
      } else {
        unwrap(
          await createQuestion({
            text: current.title.trim(),
            examId: selectedExamId,
            answers: toApiAnswers(current.answers),
          })
        )
      }

      router.push(`/exams/${selectedExamId}`)
    } catch (error: unknown) {
      setServerError(
        error instanceof Error ? error.message : "Something went wrong"
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const backHref = `/exams/${selectedExamId}`

  // Render
  return (
    <div className="space-y-5">
      <AdminPageHeader
        title={mode === "edit" ? "QUESTION - EDIT" : "QUESTION - ADD"}
      />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/exams" className="text-primary hover:underline">
                Exams
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-foreground">
              {mode === "edit" ? "Edit Question" : "Create New Question"}
            </li>
          </ol>
        </nav>

        <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
          {mode === "create" ? (
            <Button
              type="button"
              variant={bulkMode ? "default" : "outline"}
              className="h-9 w-full gap-1.5 px-3 sm:w-auto"
              onClick={enableBulkMode}
            >
              <Layers className="size-4" aria-hidden="true" />
              Bulk Add Mode
            </Button>
          ) : null}
          <Button
            type="button"
            variant="outline"
            className="h-9 flex-1 gap-1.5 px-4 sm:flex-none"
            onClick={() => router.push(backHref)}
            disabled={isSubmitting}
          >
            <X className="size-4" aria-hidden="true" />
            Cancel
          </Button>
          <Button
            type="button"
            className="h-9 flex-1 gap-1.5 bg-emerald-600 px-4 text-white hover:bg-emerald-700 sm:flex-none"
            onClick={() => {
              void handleSave()
            }}
            disabled={isSubmitting}
          >
            <Check className="size-4" aria-hidden="true" />
            {isSubmitting ? "Saving..." : "Save"}
          </Button>
        </div>
      </div>

      <section className="overflow-hidden rounded-2xl border border-border/70 bg-background shadow-sm">
        <div className="bg-primary px-5 py-3">
          <h1 className="text-sm font-semibold text-primary-foreground">
            Question Information
          </h1>
        </div>

        <div className="space-y-5 p-5 sm:p-6">
          {serverError ? (
            <p className="text-sm text-destructive" role="alert">
              {serverError}
            </p>
          ) : null}

          <div className="space-y-2">
            <Label
              htmlFor="question-exam"
              className="text-xs font-medium uppercase tracking-wide text-muted-foreground"
            >
              Exam
            </Label>
            <Select
              value={selectedExamId}
              onValueChange={(value) => {
                if (value) {
                  setSelectedExamId(value)
                }
              }}
            >
              <SelectTrigger
                id="question-exam"
                className="h-10 w-full"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {exams.map((item) => (
                  <SelectItem key={item.id} value={item.id}>
                    {item.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {bulkMode ? (
            <div className="flex flex-wrap gap-2 rounded-lg bg-primary p-2">
              {questions.map((item, index) => (
                <Button
                  key={item.id}
                  type="button"
                  variant="ghost"
                  size="sm"
                  className={cn(
                    "relative h-auto rounded-md px-3 py-1.5 text-xs font-semibold",
                    activeIndex === index
                      ? "bg-background text-primary hover:bg-background hover:text-primary"
                      : "bg-primary-foreground/15 text-primary-foreground hover:bg-primary-foreground/25 hover:text-primary-foreground"
                  )}
                  onClick={() => {
                    setActiveIndex(index)
                    setDraftAnswer("")
                    setTitleError(undefined)
                    setAnswersError(undefined)
                  }}
                >
                  {String(index + 1).padStart(2, "0")}
                  {activeIndex === index && questions.length > 1 ? (
                    <span
                      role="button"
                      tabIndex={0}
                      aria-label={`Remove question ${index + 1}`}
                      className="absolute -end-1 -top-1 flex size-4 items-center justify-center rounded-full bg-orange-500 text-[10px] text-white"
                      onClick={(event) => {
                        event.stopPropagation()
                        removeBulkTab(index)
                      }}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault()
                          event.stopPropagation()
                          removeBulkTab(index)
                        }
                      }}
                    >
                      ×
                    </span>
                  ) : null}
                </Button>
              ))}
            </div>
          ) : null}

          <div className="space-y-2">
            <Label
              htmlFor="question-title"
              className="text-xs font-medium uppercase tracking-wide text-muted-foreground"
            >
              Question
            </Label>
            <Textarea
              id="question-title"
              rows={3}
              value={current.title}
              onChange={(event) => {
                const value = event.target.value
                updateCurrent((item) => ({ ...item, title: value }))
                setTitleError(undefined)
              }}
              aria-invalid={titleError ? true : undefined}
              placeholder="Enter question headline"
            />
            {titleError ? (
              <p className="text-xs text-destructive">{titleError}</p>
            ) : null}
          </div>
        </div>
      </section>

      <QuestionAnswersEditor
        answers={current.answers}
        draftAnswer={draftAnswer}
        onDraftChange={setDraftAnswer}
        onAddAnswer={addAnswer}
        onRemoveAnswer={removeAnswer}
        onMarkCorrect={markCorrect}
        errorMessage={answersError}
      />
    </div>
  )
}
