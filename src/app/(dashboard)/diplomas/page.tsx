import { DiplomasManagement } from "@/features/diplomas/components/diplomas-management"
import { getDiplomas } from "@/features/diplomas/api/diplomas.services"

// Page
export default async function DiplomasPage() {
  const result = await getDiplomas({ page: 1, limit: 100 })

  const diplomas = result.data.map((diploma) => ({
    id: diploma.id,
    title: diploma.title,
    description: diploma.description ?? "",
    imageSrc: diploma.image ?? "",
    immutable: diploma.immutable,
    createdAt: diploma.createdAt,
  }))

  return <DiplomasManagement diplomas={diplomas} />
}
