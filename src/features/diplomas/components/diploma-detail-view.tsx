"use client"

import { useState } from "react"
import dynamic from "next/dynamic"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Ban, GraduationCap, Pencil, Trash2 } from "lucide-react"

import { ImagePlaceholder } from "@/shared/components/common/image-placeholder"
import { AdminPageHeader } from "@/shared/components/common/admin-page-header"
import { DiplomaBreadcrumb } from "@/features/diplomas/components/diploma-breadcrumb"
import { Button } from "@/shared/components/ui/button"
import type { Diploma } from "@/features/diplomas/types/diploma.types"

// Modals
const DeleteDiplomaModal = dynamic(() =>
  import("@/features/diplomas/components/delete-diploma-modal").then(
    (mod) => mod.DeleteDiplomaModal
  )
)

// Props
type DiplomaDetailViewProps = {
  diploma: Diploma
}

// Component
export function DiplomaDetailView({ diploma }: DiplomaDetailViewProps) {
  // State
  const router = useRouter()
  const [deleteOpen, setDeleteOpen] = useState(false)

  // Render
  return (
    <div className="space-y-6">
      <AdminPageHeader title="DIPLOMA - VIEW" />
      <DiplomaBreadcrumb current={diploma.title} />

      <div className="flex flex-wrap items-start justify-between gap-3">
        <h1 className="min-w-0 break-words font-heading text-xl font-bold text-foreground sm:text-2xl">
          {diploma.title}
        </h1>

        <div className="flex flex-wrap items-center gap-2">
          {diploma.immutable ? (
            <Button
              type="button"
              variant="secondary"
              className="h-9 gap-1.5 px-3"
              disabled
            >
              <Ban className="size-4" aria-hidden="true" />
              Immutable
            </Button>
          ) : null}
          {diploma.immutable ? (
            <Button type="button" className="h-9 gap-1.5 px-3" disabled>
              <Pencil className="size-4" aria-hidden="true" />
              Edit
            </Button>
          ) : (
            <Button
              nativeButton={false}
              render={<Link href={`/diplomas/${diploma.id}/edit`} />}
              className="h-9 gap-1.5 px-3"
            >
              <Pencil className="size-4" aria-hidden="true" />
              Edit
            </Button>
          )}
          <Button
            type="button"
            variant="destructive"
            className="h-9 gap-1.5 px-3"
            disabled={diploma.immutable}
            onClick={() => setDeleteOpen(true)}
          >
            <Trash2 className="size-4" aria-hidden="true" />
            Delete
          </Button>
        </div>
      </div>

      <section className="space-y-6 rounded-2xl border border-border/70 bg-background p-5 shadow-sm sm:p-6">
        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Image
          </p>
          {diploma.imageSrc ? (
            <Image
              src={diploma.imageSrc}
              alt={diploma.title}
              width={320}
              height={220}
              className="max-h-56 w-auto rounded-lg object-contain"
            />
          ) : (
            <ImagePlaceholder
              icon={GraduationCap}
              className="h-32 w-48 rounded-lg"
              iconClassName="size-8"
            >
              <span className="text-xs text-muted-foreground">No image</span>
            </ImagePlaceholder>
          )}
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Title
          </p>
          <p className="text-base text-foreground">{diploma.title}</p>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Description
          </p>
          <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
            {diploma.description}
          </p>
        </div>

        <div className="pt-2">
          <Button
            nativeButton={false}
            render={<Link href={`/diplomas/${diploma.id}/exams`} />}
            variant="outline"
            className="h-9 px-4"
          >
            View Exams
          </Button>
        </div>
      </section>

      {deleteOpen ? (
        <DeleteDiplomaModal
          id={diploma.id}
          title={diploma.title}
          onClose={() => setDeleteOpen(false)}
          onConfirm={() => {
            setDeleteOpen(false)
            router.push("/diplomas")
          }}
        />
      ) : null}
    </div>
  )
}
