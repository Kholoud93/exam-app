import "server-only"

import { cookies } from "next/headers"

import { AUTH_COOKIE_NAME } from "@/features/auth/utils/auth-cookie"

export async function getAccessToken() {
  const cookieStore = await cookies()
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value

  if (!token) {
    throw new Error("Unauthorized")
  }

  return token
}
