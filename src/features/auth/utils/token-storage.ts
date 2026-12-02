import type { AuthUser } from "@/features/auth/types/auth.types"

// Storage keys
const AUTH_TOKEN_KEY = "exam_app_auth_token"
const AUTH_USER_KEY = "exam_app_auth_user"

// Helpers
function asString(value: unknown) {
  return typeof value === "string" ? value : ""
}

function asBoolean(value: unknown) {
  return value === true
}

// Normalize user
export function normalizeAuthUser(value: unknown): AuthUser | null {
  if (typeof value !== "object" || value === null) {
    return null
  }

  const record = value as Record<string, unknown>

  if (typeof record.id !== "string" || typeof record.username !== "string") {
    return null
  }

  const createdAt = asString(record.createdAt) || new Date(0).toISOString()

  return {
    id: record.id,
    username: record.username,
    email: asString(record.email),
    phone: asString(record.phone),
    firstName: asString(record.firstName),
    lastName: asString(record.lastName),
    profilePhoto: asString(record.profilePhoto),
    emailVerified: asBoolean(record.emailVerified),
    phoneVerified: asBoolean(record.phoneVerified),
    role: asString(record.role) || "USER",
    createdAt,
    updatedAt: asString(record.updatedAt) || createdAt,
  }
}

// Get user
export function getAuthUser(): AuthUser | null {
  if (typeof window === "undefined") {
    return null
  }

  const raw = window.localStorage.getItem(AUTH_USER_KEY)

  if (!raw) {
    return null
  }

  try {
    const parsed: unknown = JSON.parse(raw)
    return normalizeAuthUser(parsed)
  } catch {
    return null
  }
}

// Set user
export function setAuthUser(user: AuthUser | Record<string, unknown>): void {
  if (typeof window === "undefined") {
    return
  }

  const normalized = normalizeAuthUser(user)

  if (!normalized) {
    return
  }

  window.localStorage.setItem(AUTH_USER_KEY, JSON.stringify(normalized))
}

// Clear auth
export function clearAuthToken(): void {
  if (typeof window === "undefined") {
    return
  }

  window.localStorage.removeItem(AUTH_TOKEN_KEY)
  window.localStorage.removeItem(AUTH_USER_KEY)
}
