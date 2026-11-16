import { notFound } from "next/navigation"

import { DiplomaForm } from "@/components/dashboard/diploma-form"
import { getDiplomaById } from "@/features/diplomas/data/diplomas"

type EditDiplomaPageProps = {
  params: Promise<{ id: string }>
}

export default async function EditDiplomaPage({
  params,
}: EditDiplomaPageProps) {
  const { id } = await params
  const diploma = getDiplomaById(id)

  if (!diploma) {
    notFound()
  }

  return <DiplomaForm mode="edit" diploma={diploma} />
}
