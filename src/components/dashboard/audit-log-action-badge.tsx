import type { AuditAction } from "@/features/audit-log/types/audit-log.types"
import { cn } from "@/lib/utils"

const ACTION_CLASS: Record<AuditAction, string> = {
  CREATE: "text-emerald-600",
  UPDATE: "text-amber-500",
  DELETE: "text-destructive",
}

type AuditLogActionBadgeProps = {
  action: AuditAction
  className?: string
}

export function AuditLogActionBadge({
  action,
  className,
}: AuditLogActionBadgeProps) {
  return (
    <span
      className={cn(
        "text-sm font-bold uppercase tracking-wide",
        ACTION_CLASS[action],
        className
      )}
    >
      {action}
    </span>
  )
}
