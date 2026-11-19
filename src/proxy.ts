import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

import { AUTH_COOKIE_NAME } from "@/features/auth/utils/auth-cookie"

function getRoleFromToken(token: string) {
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
    const payload = JSON.parse(atob(padded)) as { role?: unknown }

    return typeof payload.role === "string" ? payload.role : null
  } catch {
    return null
  }
}

function getHomePathForToken(token: string) {
  const role = getRoleFromToken(token)
  if (role === "ADMIN" || role === "SUPER_ADMIN") {
    return "/diplomas"
  }

  return "/dashboard"
}

export function proxy(request: NextRequest) {
  const token = request.cookies.get(AUTH_COOKIE_NAME)?.value
  const { pathname } = request.nextUrl

  const isAuthRoute =
    pathname === "/login" ||
    pathname === "/register" ||
    pathname === "/forgot-password" ||
    pathname === "/reset-password"

  if (!token && !isAuthRoute) {
    return NextResponse.redirect(new URL("/login", request.url))
  }

  if (token && isAuthRoute) {
    return NextResponse.redirect(
      new URL(getHomePathForToken(token), request.url)
    )
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    // private routes
    "/dashboard/:path*",
    "/diplomas/:path*",
    "/exams/:path*",
    "/account/:path*",
    "/audit-log/:path*",
    // public routes
    "/login",
    "/register",
    "/forgot-password",
    "/reset-password",
  ],
}
