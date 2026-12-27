"use client"

import { useState } from "react"
import dynamic from "next/dynamic"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ExternalLink,
  Eye,
  MoreVertical,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react"

import { AdminPageHeader } from "@/shared/components/common/admin-page-header"
import { ExamBreadcrumb } from "@/features/exams/components/exam-breadcrumb"
import { Button } from "@/shared/components/ui/button"
import type {
  ManagedExam,
  ManagedExamQuestion,
} from "@/features/exams/types/managed-exam.types"

// Modals
const DeleteExamModal = dynamic(() =>
  import("@/features/exams/components/delete-exam-modal").then(
    (mod) => mod.DeleteExamModal
  )
)
const DeleteQuestionModal = dynamic(() =>
  import("@/features/exams/components/delete-question-modal").then(
    (mod) => mod.DeleteQuestionModal
  )
)

// Props
type ExamDetailViewProps = {
  exam: ManagedExam
}

// Component
export function ExamDetailView({ exam }: ExamDetailViewProps) {
  // State
  const router = useRouter()
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [openQuestionId, setOpenQuestionId] = useState<string | null>(null)
  const [questionToDelete, setQuestionToDelete] =
    useState<ManagedExamQuestion | null>(null)

  // Render
  return (
    <div className="space-y-6">
      <AdminPageHeader title="EXAM - VIEW" />
      <div className="flex flex-wrap items-start justify-between gap-3">
        <ExamBreadcrumb current={exam.title} />
        <div className="flex flex-wrap items-center gap-2">
          <Button
            nativeButton={false}
            render={<Link href={`/exams/${exam.id}/edit`} />}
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

      <section className="space-y-6 rounded-2xl border border-border/70 bg-background p-5 shadow-sm sm:p-6">
        <div className="space-y-1">
          <h1 className="min-w-0 break-words font-heading text-xl font-bold text-foreground sm:text-2xl">
            {exam.title}
          </h1>
          <p className="text-sm text-muted-foreground">
            Diploma: {exam.diplomaTitle}
          </p>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Image
          </p>
          <Image
            src={exam.imageSrc}
            alt={exam.title}
            width={280}
            height={180}
            className="max-h-44 w-auto rounded-lg object-contain"
          />
        </div>

        <DetailRow label="Title" value={exam.title} />
        <DetailRow label="Description" value={exam.description} />
        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Diploma
          </p>
          <Link
            href={`/diplomas/${exam.diplomaId}`}
            className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
          >
            {exam.diplomaTitle}
            <ExternalLink className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
        <DetailRow label="Duration" value={`${exam.durationMinutes} Minutes`} />
        <DetailRow
          label="No. of Questions"
          value={String(exam.questions.length)}
        />
      </section>

      <section className="overflow-hidden rounded-2xl border border-border/70 bg-background shadow-sm">
        <div className="flex items-center justify-between bg-primary px-5 py-3 text-primary-foreground">
          <h2 className="text-sm font-semibold">Exam Questions</h2>
          <Link
            href={`/exams/${exam.id}/questions/new`}
            className="inline-flex items-center gap-1 text-xs font-medium hover:underline"
          >
            <Plus className="size-3.5" aria-hidden="true" />
            Add Questions
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-start">
            <thead>
              <tr className="border-b border-border/70 text-xs uppercase tracking-wide text-muted-foreground">
                <th className="px-5 py-3 font-medium">Title</th>
                <th className="px-5 py-3 text-end font-medium">Sort</th>
              </tr>
            </thead>
            <tbody>
              {exam.questions.map((question) => (
                <tr
                  key={question.id}
                  className="border-b border-border/60 last:border-b-0"
                >
                  <td className="px-5 py-4 text-sm text-foreground">
                    <Link
                      href={`/exams/${exam.id}/questions/${question.id}`}
                      className="hover:text-primary hover:underline"
                    >
                      {question.title}
                    </Link>
                  </td>
                  <td className="relative px-5 py-4 text-end">
                    <button
                      type="button"
                      className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
                      aria-label="Actions for question"
                      aria-expanded={openQuestionId === question.id}
                      onClick={() =>
                        setOpenQuestionId((value) =>
                          value === question.id ? null : question.id
                        )
                      }
                    >
                      <MoreVertical className="size-4" aria-hidden="true" />
                    </button>
                    {openQuestionId === question.id ? (
                      <div className="absolute end-5 top-12 z-20 w-36 rounded-lg border border-border bg-background p-1 text-start shadow-lg">
                        <Link
                          href={`/exams/${exam.id}/questions/${question.id}`}
                          className="flex items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-muted"
                          onClick={() => setOpenQuestionId(null)}
                        >
                          <Eye className="size-4" aria-hidden="true" />
                          View
                        </Link>
                        <Link
                          href={`/exams/${exam.id}/questions/${question.id}/edit`}
                          className="flex items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-muted"
                          onClick={() => setOpenQuestionId(null)}
                        >
                          <Pencil className="size-4" aria-hidden="true" />
                          Edit
                        </Link>
                        <button
                          type="button"
                          className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-destructive hover:bg-destructive/10"
                          onClick={() => {
                            setOpenQuestionId(null)
                            setQuestionToDelete(question)
                          }}
                        >
                          <Trash2 className="size-4" aria-hidden="true" />
                          Delete
                        </button>
                      </div>
                    ) : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {deleteOpen ? (
        <DeleteExamModal
          id={exam.id}
          title={exam.title}
          onClose={() => setDeleteOpen(false)}
          onConfirm={() => {
            setDeleteOpen(false)
            router.push("/exams")
          }}
        />
      ) : null}

      {questionToDelete ? (
        <DeleteQuestionModal
          id={questionToDelete.id}
          title={questionToDelete.title}
          onClose={() => setQuestionToDelete(null)}
          onConfirm={() => setQuestionToDelete(null)}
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
