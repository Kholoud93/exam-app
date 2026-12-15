"use client"

import { useState } from "react"
import { TriangleAlert, X } from "lucide-react"

import { Button } from "@/shared/components/ui/button"
import { deleteQuestion } from "@/features/exams/actions/questions.actions"
import { unwrap } from "@/shared/lib/action-result"

// Props
type DeleteQuestionModalProps = {
  id: string
  title: string
  onClose: () => void
  onConfirm: () => void
}

// Component
export function DeleteQuestionModal({
  id,
  title,
  onClose,
  onConfirm,
}: DeleteQuestionModalProps) {
  // State
  const [isDeleting, setIsDeleting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Handlers
  async function handleDelete() {
    setError(null)
    setIsDeleting(true)

    try {
      unwrap(await deleteQuestion(id))
      onConfirm()
    } catch (deleteError: unknown) {
      setError(
        deleteError instanceof Error
          ? deleteError.message
          : "Something went wrong"
      )
    } finally {
      setIsDeleting(false)
    }
  }

  // Render
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        type="button"
        className="absolute inset-0 bg-foreground/40"
        aria-label="Close dialog backdrop"
        onClick={onClose}
        disabled={isDeleting}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-question-title"
        className="relative z-10 w-full max-w-md rounded-2xl bg-background p-6 shadow-xl"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute end-4 top-4 rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          aria-label="Close"
          disabled={isDeleting}
        >
          <X className="size-4" aria-hidden="true" />
        </button>

        <div className="flex flex-col items-center gap-4 text-center">
          <div className="flex size-14 items-center justify-center rounded-full bg-destructive/10 text-destructive">
            <TriangleAlert className="size-7" aria-hidden="true" />
          </div>

          <div className="space-y-2">
            <h2
              id="delete-question-title"
              className="font-heading text-lg font-bold text-destructive"
            >
              Are you sure you want to delete this question?
            </h2>
            <p className="text-sm text-muted-foreground">{title}</p>
            <p className="text-sm text-muted-foreground">
              This action is permanent and cannot be undone.
            </p>
          </div>

          {error ? (
            <p className="w-full rounded-md border border-destructive bg-destructive/10 p-2 text-sm text-destructive">
              {error}
            </p>
          ) : null}

          <div className="grid w-full grid-cols-2 gap-3 pt-2">
            <Button
              type="button"
              variant="secondary"
              onClick={onClose}
              disabled={isDeleting}
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={() => {
                void handleDelete()
              }}
              disabled={isDeleting}
            >
              {isDeleting ? "Deleting..." : "Yes, delete"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
