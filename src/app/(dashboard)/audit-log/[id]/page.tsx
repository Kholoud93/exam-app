import { notFound } from "next/navigation"

import { AuditLogDetailView } from "@/features/audit-log/components/audit-log-detail-view"
import { getAuditLogById } from "@/features/audit-log/data/audit-logs"

// Types
type AuditLogDetailsPageProps = {
  params: Promise<{ id: string }>
}

// Page
export default async function AuditLogDetailsPage({
  params,
}: AuditLogDetailsPageProps) {
  const { id } = await params
  const entry = getAuditLogById(id)

  if (!entry) {
    notFound()
  }

  return <AuditLogDetailView entry={entry} />
}
