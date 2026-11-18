import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

import { AUTH_COOKIE_NAME } from "@/features/auth/utils/auth-cookie"

export function proxy(request: NextRequest) {
  const token = request.cookies.get(AUTH_COOKIE_NAME)?.value
  const { pathname } = request.nextUrl
  
  const isAuthRoute = pathname === "/login" || pathname === "/register" || pathname === "/forgot-password" || pathname === "/reset-password"

  if (!token && !isAuthRoute) {
    return NextResponse.redirect(new URL("/login", request.url))
  }
  if (token && isAuthRoute) {
    return NextResponse.redirect(new URL("/dashboard", request.url))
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
