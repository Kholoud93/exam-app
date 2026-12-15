"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { CloudUpload } from "lucide-react"
import { useForm } from "react-hook-form"

import { AdminPageHeader } from "@/shared/components/common/admin-page-header"
import { DiplomaBreadcrumb } from "@/features/diplomas/components/diploma-breadcrumb"
import { Button } from "@/shared/components/ui/button"
import { Input } from "@/shared/components/ui/input"
import {
  diplomaFormSchema,
  type DiplomaFormValues,
} from "@/features/diplomas/schemas/diploma.schema"
import {
  createDiploma,
  updateDiploma,
} from "@/features/diplomas/actions/diplomas.actions"
import type { Diploma } from "@/features/diplomas/types/diploma.types"
import { uploadImage } from "@/features/diplomas/actions/upload.actions"
import { unwrap } from "@/shared/lib/action-result"

// Props
type DiplomaFormProps = {
  mode: "create" | "edit"
  diploma?: Diploma
}

// Helpers
function toApiImage(imageSrc: string | undefined) {
  if (!imageSrc || imageSrc.startsWith("blob:")) {
    return undefined
  }

  return imageSrc
}

// Component
export function DiplomaForm({ mode, diploma }: DiplomaFormProps) {
  // State
  const router = useRouter()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [previewSrc, setPreviewSrc] = useState(diploma?.imageSrc ?? "")
  const [selectedFile, setSelectedFile] = useState<File | null>(null)

  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<DiplomaFormValues>({
    resolver: zodResolver(diplomaFormSchema),
    defaultValues: {
      title: diploma?.title ?? "",
      description: diploma?.description ?? "",
      imageSrc: diploma?.imageSrc ?? "",
    },
  })

  // Handlers
  async function onSubmit(values: DiplomaFormValues) {
    clearErrors("root.serverError")

    try {
    let image = toApiImage(values.imageSrc ?? diploma?.imageSrc)

    if (selectedFile) {
      const uploadFormData = new FormData()
      uploadFormData.append("image", selectedFile)
      image = unwrap(await uploadImage(uploadFormData))
    }

    const payload = {
      title: values.title,
      description: values.description,
      image,
    }

    if (mode === "edit") {
      if (!diploma?.id) {
        throw new Error("Diploma not found")
      }

      unwrap(await updateDiploma(diploma.id, payload))
    } else {
      unwrap(await createDiploma(payload))
    }

    router.push("/diplomas")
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
    const objectUrl = URL.createObjectURL(file)
    setPreviewSrc(objectUrl)
  }

  // Render
  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={mode === "create" ? "DIPLOMA - ADD" : "DIPLOMA - EDIT"}
      />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <DiplomaBreadcrumb
          current={mode === "create" ? "Add New Diploma" : "Edit Diploma"}
        />
        <div className="flex w-full items-center gap-2 sm:w-auto">
          <Button
            type="button"
            variant="outline"
            className="h-9 flex-1 px-4 sm:flex-none"
            onClick={() => router.push("/diplomas")}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            form="diploma-form"
            className="h-9 flex-1 bg-emerald-600 px-5 text-white hover:bg-emerald-700 sm:flex-none"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Saving..." : "Save"}
          </Button>
        </div>
      </div>

      <form
        id="diploma-form"
        onSubmit={handleSubmit(onSubmit)}
        className="overflow-hidden rounded-2xl border border-border/70 bg-background shadow-sm"
        noValidate
      >
        <div className="bg-primary px-5 py-3">
          <h1 className="text-sm font-semibold text-primary-foreground">
            Diploma Information
          </h1>
        </div>

        <div className="space-y-5 p-5 sm:p-6">
          {errors.root?.serverError ? (
            <p className="text-sm text-destructive" role="alert">
              {errors.root.serverError.message}
            </p>
          ) : null}

          <div className="space-y-2">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Image
            </p>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex min-h-48 w-full flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border bg-muted/30 px-4 py-8 text-center transition-colors hover:bg-muted/50"
            >
              {previewSrc ? (
                <Image
                  src={previewSrc}
                  alt={diploma?.title || "Diploma preview"}
                  width={220}
                  height={160}
                  className="max-h-40 w-auto rounded-lg object-contain"
                  unoptimized={previewSrc.startsWith("blob:")}
                />
              ) : (
                <>
                  <CloudUpload
                    className="size-10 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <span className="text-sm text-muted-foreground">
                    Drop an image here or select from your computer
                  </span>
                </>
              )}
            </button>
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
              htmlFor="diploma-title"
              className="text-xs font-medium uppercase tracking-wide text-muted-foreground"
            >
              Title
            </label>
            <Input
              id="diploma-title"
              className="h-10"
              aria-invalid={Boolean(errors.title)}
              disabled={isSubmitting}
              {...register("title")}
            />
            {errors.title ? (
              <p className="text-xs text-destructive">{errors.title.message}</p>
            ) : null}
          </div>

          <div className="space-y-2">
            <label
              htmlFor="diploma-description"
              className="text-xs font-medium uppercase tracking-wide text-muted-foreground"
            >
              Description
            </label>
            <textarea
              id="diploma-description"
              rows={5}
              aria-invalid={Boolean(errors.description)}
              disabled={isSubmitting}
              className="w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-2 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 disabled:opacity-50"
              {...register("description")}
            />
            {errors.description ? (
              <p className="text-xs text-destructive">
                {errors.description.message}
              </p>
            ) : null}
          </div>
        </div>
      </form>
    </div>
  )
}
