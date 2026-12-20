"use client"

import { useState } from "react"
import dynamic from "next/dynamic"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Check, ExternalLink, Pencil, Trash2 } from "lucide-react"

import { AdminPageHeader } from "@/shared/components/common/admin-page-header"
import { QuestionBreadcrumb } from "@/features/exams/components/question-breadcrumb"
import { Badge } from "@/shared/components/ui/badge"
import { Button } from "@/shared/components/ui/button"
import { cn } from "@/lib/utils"
import type {
  ManagedExam,
  ManagedExamQuestion,
} from "@/features/exams/types/managed-exam.types"

// Modals
const DeleteQuestionModal = dynamic(() =>
  import("@/features/exams/components/delete-question-modal").then(
    (mod) => mod.DeleteQuestionModal
  )
)

// Props
type QuestionDetailViewProps = {
  exam: ManagedExam
  question: ManagedExamQuestion
}

// Component
export function QuestionDetailView({
  exam,
  question,
}: QuestionDetailViewProps) {
  // State
  const router = useRouter()
  const [deleteOpen, setDeleteOpen] = useState(false)

  // Render
  return (
    <div className="space-y-5">
      <AdminPageHeader title="QUESTION - VIEW" />

      <QuestionBreadcrumb
        examId={exam.id}
        examTitle={exam.title}
        current={question.title}
      />

      <section className="space-y-6 rounded-2xl border border-border/70 bg-background p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h2 className="font-heading max-w-3xl text-xl font-bold text-foreground sm:text-2xl">
            {question.title}
          </h2>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              nativeButton={false}
              render={
                <Link
                  href={`/exams/${exam.id}/questions/${question.id}/edit`}
                />
              }
              className="h-9 gap-1.5 px-3"
            >
              <Pencil className="size-4" aria-hidden="true" />
              Edit
            </Button>
            <Button
              type="button"
              variant="destructive"
              className="h-9 gap-1.5 px-3"
              onClick={() => setDeleteOpen(true)}
            >
              <Trash2 className="size-4" aria-hidden="true" />
              Delete
            </Button>
          </div>
        </div>

        <DetailRow label="Question" value={question.title} />

        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Exam
          </p>
          <Link
            href={`/exams/${exam.id}`}
            className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
          >
            {exam.title}
            <ExternalLink className="size-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Answers ({question.answers.length})
          </p>
          {question.answers.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              This question has no answers.
            </p>
          ) : (
            <ol className="divide-y divide-border/60 overflow-hidden rounded-xl border border-border/70">
              {question.answers.map((answer, index) => (
                <li
                  key={answer.id}
                  className={cn(
                    "flex items-center justify-between gap-3 px-4 py-3",
                    answer.isCorrect && "bg-emerald-50"
                  )}
                >
                  <p className="flex min-w-0 gap-3 text-sm text-foreground">
                    <span className="font-mono text-muted-foreground">
                      {String.fromCharCode(65 + index)}.
                    </span>
                    <span className="break-words">{answer.body}</span>
                  </p>
                  {answer.isCorrect ? (
                    <Badge className="h-auto shrink-0 gap-1 rounded-md bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700 hover:bg-emerald-100">
                      <Check className="size-3.5" aria-hidden="true" />
                      Correct
                    </Badge>
                  ) : null}
                </li>
              ))}
            </ol>
          )}
        </div>
      </section>

      {deleteOpen ? (
        <DeleteQuestionModal
          id={question.id}
          title={question.title}
          onClose={() => setDeleteOpen(false)}
          onConfirm={() => {
            setDeleteOpen(false)
            router.push(`/exams/${exam.id}`)
          }}
        />
      ) : null}
    </div>
  )
}

// Helpers
function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-2">
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <p className="text-sm text-foreground">{value}</p>
    </div>
  )
}
