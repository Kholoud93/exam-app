import type { Metadata } from "next"
import { redirect } from "next/navigation"

import { ExamsManagement } from "@/features/exams/components/exams-management"
import { getExams } from "@/features/exams/api/exams.queries"
import {
  parseExamsQuery,
  toExamsApiParams,
  toExamsSearch,
} from "@/features/exams/utils/exams-query"
import { toManagedExam } from "@/features/exams/utils/managed-exam"

// Types
type ExamsPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

// Metadata
export const metadata: Metadata = {
  title: "Exams",
}

// Page
// Search, filter, sort and page come from the URL; the backend returns only
// the requested page.
export default async function ExamsPage({ searchParams }: ExamsPageProps) {
  const query = parseExamsQuery(await searchParams)
  const result = await getExams(toExamsApiParams(query))
  const lastPage = result.metadata.totalPages

  // A page past the end (old link, or the last item was deleted): go to the
  // last page that exists instead of showing an empty table.
  if (query.page > 1 && lastPage > 0 && query.page > lastPage) {
    redirect(`/exams${toExamsSearch({ ...query, page: lastPage })}`)
  }

  const exams = result.data.map((exam) => toManagedExam(exam))

  return (
    <ExamsManagement
      // Remount on URL change so the inputs follow Back/Forward.
      key={toExamsSearch(query)}
      exams={exams}
      query={query}
      pagination={result.metadata}
    />
  )
}
