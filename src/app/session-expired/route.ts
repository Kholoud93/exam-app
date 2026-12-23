import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

import {
  AUTH_COOKIE_NAME,
  getClearedAuthCookieOptions,
} from "@/features/auth/utils/auth-cookie"

// Pages can't change cookies while rendering, so they redirect here when
// the backend rejects the token (401): clear the cookie, then go to login.
export function GET(request: NextRequest) {
  const response = NextResponse.redirect(new URL("/login", request.url))

  response.cookies.set(AUTH_COOKIE_NAME, "", getClearedAuthCookieOptions())

  return response
}
