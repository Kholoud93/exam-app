import { AuditLogsManagement } from "@/features/audit-log/components/audit-logs-management"
import { auditLogs } from "@/features/audit-log/data/audit-logs"

// Page
export default function AuditLogPage() {
  return <AuditLogsManagement logs={auditLogs} />
}
