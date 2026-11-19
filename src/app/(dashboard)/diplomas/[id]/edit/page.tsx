import { notFound } from "next/navigation"

import { DiplomaForm } from "@/components/dashboard/diploma-form"
import { getDiplomaById } from "@/features/diplomas/services/diplomas.services"

type EditDiplomaPageProps = {
  params: Promise<{ id: string }>
}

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
