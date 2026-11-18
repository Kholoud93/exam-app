export const AUTH_COOKIE_NAME = "exam_app_auth_token"

type AuthCookieOptions = {
  httpOnly: true
  secure: boolean
  sameSite: "lax"
  path: "/"
  maxAge?: number
}

export function getAuthCookieOptions(): AuthCookieOptions {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  }
}

export function getClearedAuthCookieOptions(): AuthCookieOptions {
  return {
    ...getAuthCookieOptions(),
    maxAge: 0,
  }
}
