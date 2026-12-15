import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { AuditLogDetailView } from "@/features/audit-log/components/audit-log-detail-view"
import { getAuditLogById } from "@/features/audit-log/api/audit-logs.queries"
import { toAuditLogEntry } from "@/features/audit-log/utils/audit-log-format"

// Types
type AuditLogDetailsPageProps = {
  params: Promise<{ id: string }>
}

// Metadata
export async function generateMetadata({
  params,
}: AuditLogDetailsPageProps): Promise<Metadata> {
  const { id } = await params
  const log = await getAuditLogById(id).catch(() => null)

  return { title: log ? toAuditLogEntry(log).title : "Audit Log" }
}

// Page
export default async function AuditLogDetailsPage({
  params,
}: AuditLogDetailsPageProps) {
  const { id } = await params
  const log = await getAuditLogById(id)

  if (!log) {
    notFound()
  }

  return <AuditLogDetailView entry={toAuditLogEntry(log)} />
}
