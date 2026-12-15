import type { Metadata } from "next"
import { redirect } from "next/navigation"

import { DiplomasManagement } from "@/features/diplomas/components/diplomas-management"
import { getDiplomas } from "@/features/diplomas/api/diplomas.queries"
import {
  parseDiplomasQuery,
  toDiplomasApiParams,
  toDiplomasSearch,
} from "@/features/diplomas/utils/diplomas-query"

// Types
type DiplomasPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

// Metadata
export const metadata: Metadata = {
  title: "Diplomas",
}

// Page
// Search, filter, sort and page come from the URL; the backend returns only
// the requested page.
export default async function DiplomasPage({ searchParams }: DiplomasPageProps) {
  const query = parseDiplomasQuery(await searchParams)
  const result = await getDiplomas(toDiplomasApiParams(query))
  const lastPage = result.metadata.totalPages

  // A page past the end (old link, or the last item was deleted): go to the
  // last page that exists instead of showing an empty table.
  if (query.page > 1 && lastPage > 0 && query.page > lastPage) {
    redirect(`/diplomas${toDiplomasSearch({ ...query, page: lastPage })}`)
  }

  const diplomas = result.data.map((diploma) => ({
    id: diploma.id,
    title: diploma.title,
    description: diploma.description ?? "",
    imageSrc: diploma.image ?? "",
    immutable: diploma.immutable,
    createdAt: diploma.createdAt,
  }))

  return (
    <DiplomasManagement
      // Remount on URL change so the inputs follow Back/Forward.
      key={toDiplomasSearch(query)}
      diplomas={diplomas}
      query={query}
      pagination={result.metadata}
    />
  )
}
