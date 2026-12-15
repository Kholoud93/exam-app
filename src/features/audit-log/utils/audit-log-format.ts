import type {
  AuditAction,
  AuditActorRole,
  AuditCategory,
  AuditLogApi,
  AuditLogEntry,
} from "@/features/audit-log/types/audit-log.types"

// Labels
export const AUDIT_CATEGORY_LABELS: Record<AuditCategory, string> = {
  DIPLOMA: "Diplomas",
  EXAM: "Exams",
  QUESTION: "Questions",
  USER: "Users",
  SYSTEM: "System",
}

export const AUDIT_ACTION_LABELS: Record<AuditAction, string> = {
  CREATE: "Create",
  UPDATE: "Update",
  DELETE: "Delete",
  SET_IMMUTABLE: "Set immutable",
  SEED_DATA: "Seed data",
}

const ROLE_LABELS: Record<AuditActorRole, string> = {
  USER: "User",
  ADMIN: "Admin",
  SUPER_ADMIN: "Super Admin",
}

// Mapper: API shape -> what the components render
export function toAuditLogEntry(log: AuditLogApi): AuditLogEntry {
  const entity = log.entityType
    ? log.entityType.charAt(0).toUpperCase() + log.entityType.slice(1)
    : AUDIT_CATEGORY_LABELS[log.category]

  return {
    id: log.id,
    action: log.action,
    method: log.httpMethod ?? "—",
    category: AUDIT_CATEGORY_LABELS[log.category] ?? log.category,
    entityType: entity,
    entityId: log.entityId ?? "—",
    user: {
      name: log.actorUsername,
      email: log.actorEmail,
      role: ROLE_LABELS[log.actorRole] ?? log.actorRole,
    },
    occurredAt: log.createdAt,
    sourceIp: log.ipAddress ?? "—",
    title: `${entity} ${AUDIT_ACTION_LABELS[log.action] ?? log.action} By ${log.actorUsername}`,
    payload: log.metadata ?? {},
  }
}

// Formatting (UTC, so the server and the browser print the same text)
export function formatAuditTime(iso: string): string {
  return new Date(iso).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
    timeZone: "UTC",
  })
}

export function formatAuditDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    weekday: "short",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  })
}

export function formatAuditDateTime(iso: string): string {
  return `${formatAuditTime(iso)} ${formatAuditDate(iso)}`
}
