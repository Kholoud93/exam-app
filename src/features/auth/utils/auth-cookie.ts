// Cookie name
export const AUTH_COOKIE_NAME = "exam_app_auth_token"

// Cookie lifetime
const AUTH_COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 7

// Cookie options type
type AuthCookieOptions = {
  httpOnly: true
  secure: boolean
  sameSite: "lax"
  path: "/"
  maxAge?: number
}

// Set cookie options
export function getAuthCookieOptions(): AuthCookieOptions {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: AUTH_COOKIE_MAX_AGE_SECONDS,
  }
}

// Clear cookie options
export function getClearedAuthCookieOptions(): AuthCookieOptions {
  return {
    ...getAuthCookieOptions(),
    maxAge: 0,
  }
}
