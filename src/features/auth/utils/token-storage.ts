import type { AuthUser } from "@/features/auth/types/auth.types"

const AUTH_TOKEN_KEY = "exam_app_auth_token"
const AUTH_USER_KEY = "exam_app_auth_user"

function isAuthUser(value: unknown): value is AuthUser {
  if (typeof value !== "object" || value === null) {
    return false
  }

  const record = value as Record<string, unknown>

  return (
    typeof record.id === "string" &&
    typeof record.username === "string" &&
    typeof record.email === "string" &&
    typeof record.phone === "string" &&
    typeof record.firstName === "string" &&
    typeof record.lastName === "string" &&
    typeof record.profilePhoto === "string" &&
    typeof record.emailVerified === "boolean" &&
    typeof record.phoneVerified === "boolean" &&
    typeof record.role === "string" &&
    typeof record.createdAt === "string" &&
    typeof record.updatedAt === "string"
  )
}

export function getAuthToken(): string | null {
  if (typeof window === "undefined") {
    return null
  }

  return window.localStorage.getItem(AUTH_TOKEN_KEY)
}

export function setAuthToken(token: string): void {
  if (typeof window === "undefined") {
    return
  }

  window.localStorage.setItem(AUTH_TOKEN_KEY, token)
}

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
    return isAuthUser(parsed) ? parsed : null
  } catch {
    return null
  }
}

export function setAuthUser(user: AuthUser): void {
  if (typeof window === "undefined") {
    return
  }

  window.localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user))
}

export function clearAuthToken(): void {
  if (typeof window === "undefined") {
    return
  }

  window.localStorage.removeItem(AUTH_TOKEN_KEY)
  window.localStorage.removeItem(AUTH_USER_KEY)
}
