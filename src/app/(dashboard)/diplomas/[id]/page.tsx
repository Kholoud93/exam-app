import { notFound } from "next/navigation"

import { DiplomaDetailView } from "@/components/dashboard/diploma-detail-view"
import { getDiplomaById } from "@/features/diplomas/data/diplomas"

type DiplomaDetailsPageProps = {
  params: Promise<{ id: string }>
}

export default async function DiplomaDetailsPage({
  params,
}: DiplomaDetailsPageProps) {
  const { id } = await params
  const diploma = getDiplomaById(id)

  if (!diploma) {
    notFound()
  }

  return <DiplomaDetailView diploma={diploma} />
}
