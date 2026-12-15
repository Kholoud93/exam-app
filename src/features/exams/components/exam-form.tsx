"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { Check, MoreVertical, Pencil, Plus, Trash2, X } from "lucide-react"
import { useForm } from "react-hook-form"

import { AdminPageHeader } from "@/shared/components/common/admin-page-header"
import { ExamBreadcrumb } from "@/features/exams/components/exam-breadcrumb"
import { Button } from "@/shared/components/ui/button"
import { Input } from "@/shared/components/ui/input"
import { uploadImage } from "@/features/diplomas/actions/upload.actions"
import type { Diploma } from "@/features/diplomas/types/diploma.types"
import {
  examFormSchema,
  type ExamFormValues,
} from "@/features/exams/schemas/exam.schema"
import {
  createExam,
  updateExam,
} from "@/features/exams/actions/exams.actions"
import type { ManagedExam } from "@/features/exams/types/managed-exam.types"
import { unwrap } from "@/shared/lib/action-result"

// Props
type ExamFormProps = {
  mode: "create" | "edit"
  exam?: ManagedExam
  diplomas: Diploma[]
}

// Helpers
function toApiImage(imageSrc: string | undefined) {
  if (!imageSrc || imageSrc.startsWith("blob:")) {
    return undefined
  }

  return imageSrc
}

// Component
export function ExamForm({ mode, exam, diplomas }: ExamFormProps) {
  // State
  const router = useRouter()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [previewSrc, setPreviewSrc] = useState(exam?.imageSrc ?? "")
  const [imageName, setImageName] = useState(
    exam?.imageSrc ? exam.imageSrc.split("/").pop() ?? "" : ""
  )
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [questions, setQuestions] = useState(exam?.questions ?? [])
  const [openQuestionId, setOpenQuestionId] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<ExamFormValues>({
    resolver: zodResolver(examFormSchema),
    defaultValues: {
      title: exam?.title ?? "",
      diplomaId: exam?.diplomaId ?? diplomas[0]?.id ?? "",
      description: exam?.description ?? "",
      durationMinutes: exam?.durationMinutes ?? 20,
      imageSrc: exam?.imageSrc ?? "",
    },
  })

  // Effects
  useEffect(() => {
    reset({
      title: exam?.title ?? "",
      diplomaId: exam?.diplomaId ?? diplomas[0]?.id ?? "",
      description: exam?.description ?? "",
      durationMinutes: exam?.durationMinutes ?? 20,
      imageSrc: exam?.imageSrc ?? "",
    })
  }, [diplomas, exam, reset])

  // Handlers
  async function onSubmit(values: ExamFormValues) {
    clearErrors("root.serverError")

    try {
      let image = toApiImage(values.imageSrc ?? exam?.imageSrc)

      if (selectedFile) {
        const uploadFormData = new FormData()
        uploadFormData.append("image", selectedFile)
        image = unwrap(await uploadImage(uploadFormData))
      }

      const payload = {
        title: values.title,
        description: values.description,
        duration: values.durationMinutes,
        diplomaId: values.diplomaId,
        image,
      }

      if (mode === "edit") {
        if (!exam?.id) {
          throw new Error("Exam not found")
        }

        unwrap(await updateExam(exam.id, payload))
        router.push(`/exams/${exam.id}`)
      } else {
        const created = unwrap(await createExam(payload))
        router.push(`/exams/${created.id}`)
      }

    } catch (error: unknown) {
      setError("root.serverError", {
        type: "server",
        message:
          error instanceof Error ? error.message : "Something went wrong",
      })
    }
  }

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (!file) {
      return
    }

    setSelectedFile(file)
    setPreviewSrc(URL.createObjectURL(file))
    setImageName(file.name)
  }

  function clearImage() {
    setSelectedFile(null)
    setPreviewSrc("")
    setImageName("")
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  function addQuestion() {
    if (exam) {
      router.push(`/exams/${exam.id}/questions/new`)
      return
    }

    const nextId = `local-${questions.length + 1}`
    setQuestions((current) => [
      ...current,
      {
        id: nextId,
        title: "New question title",
        active: true,
        answers: [],
      },
    ])
  }

  // Render
  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={mode === "create" ? "EXAM - ADD" : "EXAM - EDIT"}
      />
      <div className="flex flex-wrap items-start justify-between gap-3">
        {mode === "edit" && exam ? (
          <ExamBreadcrumb
            current="Edit"
            examHref={`/exams/${exam.id}`}
            examTitle={exam.title}
          />
        ) : (
          <ExamBreadcrumb current="Create New Exam" />
        )}

        <div className="flex w-full items-center gap-2 sm:w-auto">
          <Button
            type="button"
            variant="outline"
            className="h-9 flex-1 gap-1.5 px-4 sm:flex-none"
            onClick={() =>
              router.push(mode === "edit" && exam ? `/exams/${exam.id}` : "/exams")
            }
            disabled={isSubmitting}
          >
            <X className="size-4" aria-hidden="true" />
            Cancel
          </Button>
          <Button
            type="submit"
            form="exam-form"
            className="h-9 flex-1 gap-1.5 bg-emerald-600 px-4 text-white hover:bg-emerald-700 sm:flex-none"
            disabled={isSubmitting}
          >
            <Check className="size-4" aria-hidden="true" />
            {isSubmitting ? "Saving..." : "Save"}
          </Button>
        </div>
      </div>

      {mode === "edit" && exam ? (
        <h1 className="min-w-0 break-words font-heading text-xl font-bold text-foreground sm:text-2xl">
          {exam.title}
        </h1>
      ) : null}

      <form
        id="exam-form"
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-6"
        noValidate
      >
        <section className="overflow-hidden rounded-2xl border border-border/70 bg-background shadow-sm">
          <div className="bg-primary px-5 py-3">
            <h2 className="text-sm font-semibold text-primary-foreground">
              Exam Information
            </h2>
          </div>

          <div className="space-y-5 p-5 sm:p-6">
            {errors.root?.serverError ? (
              <p className="text-sm text-destructive" role="alert">
                {errors.root.serverError.message}
              </p>
            ) : null}

            <div className="space-y-2">
              <label
                htmlFor="exam-title"
                className="text-xs font-medium uppercase tracking-wide text-muted-foreground"
              >
                Title
              </label>
              <Input
                id="exam-title"
                className="h-10"
                aria-invalid={Boolean(errors.title)}
                {...register("title")}
              />
              {errors.title ? (
                <p className="text-xs text-destructive">{errors.title.message}</p>
              ) : null}
            </div>

            <div className="space-y-2">
              <label
                htmlFor="exam-diploma"
                className="text-xs font-medium uppercase tracking-wide text-muted-foreground"
              >
                Diploma
              </label>
              <select
                id="exam-diploma"
                className="h-10 w-full rounded-lg border border-input bg-transparent px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                aria-invalid={Boolean(errors.diplomaId)}
                {...register("diplomaId")}
              >
                {diplomas.map((diploma) => (
                  <option key={diploma.id} value={diploma.id}>
                    {diploma.title}
                  </option>
                ))}
              </select>
              {errors.diplomaId ? (
                <p className="text-xs text-destructive">
                  {errors.diplomaId.message}
                </p>
              ) : null}
            </div>

            <div className="space-y-2">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Image
              </p>
              {previewSrc ? (
                <div className="flex items-center gap-3 rounded-xl border border-border/70 p-3">
                  <Image
                    src={previewSrc}
                    alt={imageName || "Exam image"}
                    width={72}
                    height={72}
                    className="size-16 rounded-md object-cover"
                    unoptimized={previewSrc.startsWith("blob:")}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-foreground">
                      {imageName || "Selected image"}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="rounded-md p-2 text-destructive hover:bg-destructive/10"
                    aria-label="Remove image"
                    onClick={clearImage}
                  >
                    <Trash2 className="size-4" aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex min-h-28 w-full items-center justify-center rounded-xl border border-dashed border-border bg-muted/30 px-4 py-6 text-sm text-muted-foreground transition-colors hover:bg-muted/50"
                >
                  Drop an image here or select from your computer
                </button>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={handleFileChange}
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="exam-description"
                className="text-xs font-medium uppercase tracking-wide text-muted-foreground"
              >
                Description
              </label>
              <textarea
                id="exam-description"
                rows={4}
                aria-invalid={Boolean(errors.description)}
                className="w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-2 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20"
                {...register("description")}
              />
              {errors.description ? (
                <p className="text-xs text-destructive">
                  {errors.description.message}
                </p>
              ) : null}
            </div>

            <div className="space-y-2">
              <label
                htmlFor="exam-duration"
                className="text-xs font-medium uppercase tracking-wide text-muted-foreground"
              >
                Duration (min)
              </label>
              <Input
                id="exam-duration"
                type="number"
                min={1}
                className="h-10 max-w-[160px]"
                aria-invalid={Boolean(errors.durationMinutes)}
                {...register("durationMinutes", { valueAsNumber: true })}
              />
              {errors.durationMinutes ? (
                <p className="text-xs text-destructive">
                  {errors.durationMinutes.message}
                </p>
              ) : null}
            </div>
          </div>
        </section>

        <section className="overflow-hidden rounded-2xl border border-border/70 bg-background shadow-sm">
          <div className="flex items-center justify-between bg-primary px-5 py-3 text-primary-foreground">
            <h2 className="text-sm font-semibold">Exam Questions</h2>
            <button
              type="button"
              className="inline-flex items-center gap-1 text-xs font-medium hover:underline"
              onClick={addQuestion}
            >
              <Plus className="size-3.5" aria-hidden="true" />
              Add Questions
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-start">
              <thead>
                <tr className="border-b border-border/70 text-xs uppercase tracking-wide text-muted-foreground">
                  <th className="px-5 py-3 font-medium">Title</th>
                  <th className="px-5 py-3 text-end font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {questions.map((question) => (
                  <tr
                    key={question.id}
                    className="border-b border-border/60 last:border-b-0"
                  >
                    <td className="px-5 py-4 text-sm text-foreground">
                      {question.title}
                    </td>
                    <td className="relative px-5 py-4 text-end">
                      <button
                        type="button"
                        className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
                        aria-label="Question actions"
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
                          {exam ? (
                            <Link
                              href={`/exams/${exam.id}/questions/${question.id}/edit`}
                              className="flex items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-muted"
                              onClick={() => setOpenQuestionId(null)}
                            >
                              <Pencil className="size-4" aria-hidden="true" />
                              Edit
                            </Link>
                          ) : (
                            <button
                              type="button"
                              className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-muted"
                              onClick={() => setOpenQuestionId(null)}
                            >
                              <Pencil className="size-4" aria-hidden="true" />
                              Edit
                            </button>
                          )}
                          <button
                            type="button"
                            className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-destructive hover:bg-destructive/10"
                            onClick={() => {
                              setQuestions((current) =>
                                current.filter((item) => item.id !== question.id)
                              )
                              setOpenQuestionId(null)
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

                {questions.length === 0 ? (
                  <tr>
                    <td
                      colSpan={2}
                      className="px-5 py-8 text-center text-sm text-muted-foreground"
                    >
                      No questions yet. Add questions to this exam.
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </section>
      </form>
    </div>
  )
}
