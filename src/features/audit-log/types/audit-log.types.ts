import type { PaginationMetadata } from "@/features/diplomas/types/diploma.types"

// API types (GET /api/admin/audit-logs, see the backend's Swagger docs)
export type AuditAction =
  | "CREATE"
  | "UPDATE"
  | "DELETE"
  | "SET_IMMUTABLE"
  | "SEED_DATA"

export type AuditCategory = "DIPLOMA" | "EXAM" | "QUESTION" | "USER" | "SYSTEM"

export type AuditActorRole = "USER" | "ADMIN" | "SUPER_ADMIN"

export type AuditLogApi = {
  id: string
  createdAt: string
  actorUserId: string | null
  actorUsername: string
  actorEmail: string
  actorRole: AuditActorRole
  category: AuditCategory
  action: AuditAction
  entityType: string
  entityId: string | null
  metadata: Record<string, unknown> | null
  ipAddress: string | null
  userAgent: string | null
  httpMethod: string | null
  path: string | null
}

export type GetAuditLogsPayload = {
  data: AuditLogApi[]
  metadata: PaginationMetadata
}

export type GetAuditLogsResponse = {
  payload?: GetAuditLogsPayload
}

export type GetAuditLogByIdResponse = {
  payload?: {
    auditLog?: AuditLogApi
  }
}

export type DeleteAuditLogResponse = {
  message?: string
}

export type ClearAuditLogsResponse = {
  payload?: {
    deletedCount?: number
  }
}

// UI types (what the components render; built by toAuditLogEntry)
export type AuditLogUser = {
  name: string
  email: string
  role: string
}

export type AuditLogEntry = {
  id: string
  action: AuditAction
  method: string
  category: string
  entityType: string
  entityId: string
  user: AuditLogUser
  occurredAt: string
  sourceIp: string
  title: string
  payload: Record<string, unknown>
}
