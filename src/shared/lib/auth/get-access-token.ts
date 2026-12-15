import "server-only"

import { cookies } from "next/headers"

import { AUTH_COOKIE_NAME } from "@/features/auth/utils/auth-cookie"
import { ActionError } from "@/shared/lib/action-result"

export async function getAccessToken() {
  const cookieStore = await cookies()
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value

  if (!token) {
    throw new ActionError("Unauthorized")
  }

  return token
}
