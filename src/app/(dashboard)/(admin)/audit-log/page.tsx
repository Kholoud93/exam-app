import type { Metadata } from "next"

import { AuditLogsManagement } from "@/features/audit-log/components/audit-logs-management"
import { auditLogs } from "@/features/audit-log/data/audit-logs"

// Metadata
export const metadata: Metadata = {
  title: "Audit Log",
}

// Page
export default function AuditLogPage() {
  return <AuditLogsManagement logs={auditLogs} />
}
