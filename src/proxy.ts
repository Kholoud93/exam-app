import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

import { AUTH_COOKIE_NAME } from "@/features/auth/utils/auth-cookie"
import { isAdminRole } from "@/shared/lib/auth/is-admin-role"

// Helpers
type TokenPayload = {
  role?: unknown
  exp?: unknown
}

// Read the JWT payload (decode only, no signature check)
function decodeTokenPayload(token: string): TokenPayload | null {
  try {
    const payloadPart = token.split(".")[1]
    if (!payloadPart) {
      return null
    }

    const normalized = payloadPart.replace(/-/g, "+").replace(/_/g, "/")
    const padded = normalized.padEnd(
      normalized.length + ((4 - (normalized.length % 4)) % 4),
      "="
    )

    return JSON.parse(atob(padded)) as TokenPayload
  } catch {
    return null
  }
}

function getRoleFromToken(token: string) {
  const payload = decodeTokenPayload(token)

  return typeof payload?.role === "string" ? payload.role : null
}

// exp is in seconds; a token without exp is left to the backend to judge
function isTokenExpired(token: string) {
  const payload = decodeTokenPayload(token)

  if (typeof payload?.exp !== "number") {
    return false
  }

  return payload.exp * 1000 <= Date.now()
}

function getHomePathForToken(token: string) {
  const role = getRoleFromToken(token)
  if (isAdminRole(role)) {
    return "/diplomas"
  }

  return "/dashboard"
}

function isAdminOnlyPath(pathname: string) {
  if (pathname.endsWith("/take") || pathname.endsWith("/results")) {
    return false
  }

  if (/^\/diplomas\/[^/]+\/exams$/.test(pathname)) {
    return false
  }

  if (
    pathname.startsWith("/diplomas") ||
    pathname.startsWith("/exams") ||
    pathname.startsWith("/audit-log")
  ) {
    return true
  }

  return false
}

// Proxy
export function proxy(request: NextRequest) {
  const token = request.cookies.get(AUTH_COOKIE_NAME)?.value
  const { pathname } = request.nextUrl

  const isAuthRoute =
    pathname === "/login" ||
    pathname === "/register" ||
    pathname === "/forgot-password" ||
    pathname === "/reset-password"

  // Expired token: drop the cookie and treat the user as logged out
  if (token && isTokenExpired(token)) {
    const response = isAuthRoute
      ? NextResponse.next()
      : NextResponse.redirect(new URL("/login", request.url))

    response.cookies.delete(AUTH_COOKIE_NAME)

    return response
  }

  if (!token && !isAuthRoute) {
    return NextResponse.redirect(new URL("/login", request.url))
  }

  if (token && isAuthRoute) {
    return NextResponse.redirect(
      new URL(getHomePathForToken(token), request.url)
    )
  }

  if (token && isAdminOnlyPath(pathname) && !isAdminRole(getRoleFromToken(token))) {
    return NextResponse.redirect(new URL("/dashboard", request.url))
  }

  return NextResponse.next()
}

// Config
export const config = {
  matcher: [
    "/dashboard/:path*",
    "/diplomas/:path*",
    "/exams/:path*",
    "/account/:path*",
    "/audit-log/:path*",
    "/login",
    "/register",
    "/forgot-password",
    "/reset-password",
  ],
}
