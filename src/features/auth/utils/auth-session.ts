import "server-only"

import { cookies } from "next/headers"

import {
  AUTH_COOKIE_NAME,
  getAuthCookieOptions,
  getClearedAuthCookieOptions,
} from "@/features/auth/utils/auth-cookie"

// Set auth cookie
export async function setAuthCookie(token: string) {
  if (!token) {
    throw new Error("Something went wrong")
  }

  const cookieStore = await cookies()
  cookieStore.set(AUTH_COOKIE_NAME, token, getAuthCookieOptions())
}

// Clear auth cookie
export async function clearAuthCookie() {
  const cookieStore = await cookies()
  cookieStore.set(AUTH_COOKIE_NAME, "", getClearedAuthCookieOptions())
}
