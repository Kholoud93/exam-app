import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { DiplomaForm } from "@/features/diplomas/components/diploma-form"
import { getDiplomaById } from "@/features/diplomas/api/diplomas.queries"

// Types
type EditDiplomaPageProps = {
  params: Promise<{ id: string }>
}

// Metadata
export async function generateMetadata({
  params,
}: EditDiplomaPageProps): Promise<Metadata> {
  const { id } = await params
  const diploma = await getDiplomaById(id).catch(() => null)

  return { title: diploma ? `Edit ${diploma.title}` : "Edit Diploma" }
}

// Page
export default async function EditDiplomaPage({
  params,
}: EditDiplomaPageProps) {
  const { id } = await params
  const diplomaApi = await getDiplomaById(id)

  if (!diplomaApi) {
    notFound()
  }

  const diploma = {
    id: diplomaApi.id,
    title: diplomaApi.title,
    description: diplomaApi.description ?? "",
    imageSrc: diplomaApi.image ?? "",
    immutable: diplomaApi.immutable,
    createdAt: diplomaApi.createdAt,
  }

  return <DiplomaForm mode="edit" diploma={diploma} />
}
