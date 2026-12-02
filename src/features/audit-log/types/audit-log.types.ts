// Types
export type AuditAction = "CREATE" | "UPDATE" | "DELETE"
export type AuditMethod = "POST" | "PUT" | "PATCH" | "DELETE"
export type AuditCategory = "Diplomas" | "Exams" | "Questions" | "Users"

export type AuditLogUser = {
  name: string
  email: string
  role: string
}

export type AuditLogEntry = {
  id: string
  action: AuditAction
  method: AuditMethod
  category: AuditCategory
  entityType: string
  entityId: string
  user: AuditLogUser
  occurredAt: string
  sourceIp: string
  title: string
  payload: Record<string, string>
}
