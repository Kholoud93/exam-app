import type { Metadata } from "next"
import { redirect } from "next/navigation"

import { AuditLogsManagement } from "@/features/audit-log/components/audit-logs-management"
import { getAuditLogs } from "@/features/audit-log/api/audit-logs.queries"
import { toAuditLogEntry } from "@/features/audit-log/utils/audit-log-format"
import {
  parseAuditLogsQuery,
  toAuditLogsApiParams,
  toAuditLogsSearch,
} from "@/features/audit-log/utils/audit-log-query"

// Types
type AuditLogPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

// Metadata
export const metadata: Metadata = {
  title: "Audit Log",
}

// Page
// Search, filters, sort and page come from the URL; the backend returns only
// the requested page.
export default async function AuditLogPage({ searchParams }: AuditLogPageProps) {
  const query = parseAuditLogsQuery(await searchParams)
  const result = await getAuditLogs(toAuditLogsApiParams(query))
  const lastPage = result.metadata.totalPages

  // A page past the end (old link, or the last entry was deleted): go to the
  // last page that exists instead of showing an empty table.
  if (query.page > 1 && lastPage > 0 && query.page > lastPage) {
    redirect(`/audit-log${toAuditLogsSearch({ ...query, page: lastPage })}`)
  }

  return (
    <AuditLogsManagement
      // Remount on URL change so the inputs follow Back/Forward.
      key={toAuditLogsSearch(query)}
      logs={result.data.map(toAuditLogEntry)}
      query={query}
      pagination={result.metadata}
    />
  )
}
