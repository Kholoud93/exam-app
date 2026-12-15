import type { AuditAction } from "@/features/audit-log/types/audit-log.types"
import { cn } from "@/lib/utils"

// Constants
const ACTION_CLASS: Record<AuditAction, string> = {
  CREATE: "text-emerald-600",
  UPDATE: "text-amber-500",
  DELETE: "text-destructive",
  SET_IMMUTABLE: "text-sky-600",
  SEED_DATA: "text-muted-foreground",
}

// Props
type AuditLogActionBadgeProps = {
  action: AuditAction
  className?: string
}

// Component
export function AuditLogActionBadge({
  action,
  className,
}: AuditLogActionBadgeProps) {
  // Render
  return (
    <span
      className={cn(
        "text-sm font-bold uppercase tracking-wide",
        ACTION_CLASS[action],
        className
      )}
    >
      {action.replace("_", " ")}
    </span>
  )
}
