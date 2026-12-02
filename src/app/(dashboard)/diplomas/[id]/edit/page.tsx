import { notFound } from "next/navigation"

import { DiplomaForm } from "@/features/diplomas/components/diploma-form"
import { getDiplomaById } from "@/features/diplomas/api/diplomas.services"

// Types
type EditDiplomaPageProps = {
  params: Promise<{ id: string }>
}

// Page
export default async function EditDiplomaPage({
  params,
}: EditDiplomaPageProps) {
  const { id } = await params
  try {
    const diplomaApi = await getDiplomaById(id)
    const diploma = {
      id: diplomaApi.id,
      title: diplomaApi.title,
      description: diplomaApi.description ?? "",
      imageSrc: diplomaApi.image ?? "",
      immutable: diplomaApi.immutable,
      createdAt: diplomaApi.createdAt,
    }

    return <DiplomaForm mode="edit" diploma={diploma} />
  } catch (error) {
    if (error instanceof Error && error.message === "Diploma not found") {
      notFound()
    }
    throw error
  }
}
