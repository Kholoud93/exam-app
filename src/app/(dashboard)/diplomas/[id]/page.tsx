import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { DiplomaDetailView } from "@/features/diplomas/components/diploma-detail-view"
import { getDiplomaById } from "@/features/diplomas/api/diplomas.queries"

// Types
type DiplomaDetailsPageProps = {
  params: Promise<{ id: string }>
}

// Metadata
export async function generateMetadata({
  params,
}: DiplomaDetailsPageProps): Promise<Metadata> {
  const { id } = await params
  const diploma = await getDiplomaById(id).catch(() => null)

  return { title: diploma?.title ?? "Diploma" }
}

// Page
export default async function DiplomaDetailsPage({
  params,
}: DiplomaDetailsPageProps) {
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

    return <DiplomaDetailView diploma={diploma} />
  } catch (error) {
    if (error instanceof Error && error.message === "Diploma not found") {
      notFound()
    }

    throw error
  }
}
