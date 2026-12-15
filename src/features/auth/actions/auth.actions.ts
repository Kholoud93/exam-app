"use server"

import { redirect } from "next/navigation"
import { isAxiosError } from "axios"

import { ActionError } from "@/shared/lib/action-result"
import { runAction } from "@/shared/lib/run-action"
import { axiosInstance } from "@/shared/services/axios"
import {
  clearAuthCookie,
  setAuthCookie,
} from "@/features/auth/utils/auth-session"
import type {
  AuthUser,
  ConfirmEmailVerificationRequest,
  ConfirmEmailVerificationResponse,
  ForgotPasswordRequest,
  ForgotPasswordResponse,
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
  ResetPasswordRequest,
  ResetPasswordResponse,
  SendEmailVerificationRequest,
  SendEmailVerificationResponse,
} from "../types/auth.types"

// Types
type LoginApiResponse = {
  status: boolean
  code: number
  message?: string
  payload?: LoginResponse
}

// Logout
export async function logout() {
  await clearAuthCookie()
  redirect("/login")
}

// Login
async function loginOrThrow(
  data: LoginRequest
): Promise<{ user: AuthUser }> {
  try {
    const response = await axiosInstance.post<LoginApiResponse>(
      "/api/auth/login",
      data
    )
    const payload = response.data.payload

    if (!payload?.token || !payload.user) {
      throw new ActionError("Something went wrong")
    }

    await setAuthCookie(payload.token)

    return { user: payload.user }
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status

      if (status === 401) {
        throw new ActionError("Invalid username or password")
      }

      if (status === 403) {
        throw new ActionError("Email not verified")
      }
    }

    if (error instanceof Error) {
      throw error
    }

    throw new ActionError("Something went wrong")
  }
}

// Send email verification
async function sendEmailVerificationOrThrow(
  data: SendEmailVerificationRequest
) {
  try {
    const response = await axiosInstance.post<SendEmailVerificationResponse>(
      "/api/auth/send-email-verification",
      data
    )

    return response.data
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status

      if (status === 400) {
        throw new ActionError("Invalid email address")
      }
    }

    throw new ActionError("Something went wrong")
  }
}

// Confirm email verification
async function confirmEmailVerificationOrThrow(
  data: ConfirmEmailVerificationRequest
) {
  try {
    const response = await axiosInstance.post<ConfirmEmailVerificationResponse>(
      "/api/auth/confirm-email-verification",
      data
    )
    return response.data
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status

      if (status === 400) {
        throw new ActionError("Invalid verification code")
      }
    }

    throw new ActionError("Something went wrong")
  }
}

// Register
async function registerOrThrow(data: RegisterRequest) {
  try {
    const response = await axiosInstance.post<RegisterResponse>(
      "/api/auth/register",
      data
    )
    return response.data
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status

      if (status === 400) {
        throw new ActionError("Validation error or email not verified")
      }

      if (status === 409) {
        throw new ActionError("Username or email already registered")
      }
    }

    throw new ActionError("Something went wrong")
  }
}

// Forgot password
async function forgotPasswordOrThrow(data: ForgotPasswordRequest) {
  try {
    const response = await axiosInstance.post<ForgotPasswordResponse>(
      "/api/auth/forgot-password",
      data
    )
    return response.data
  } catch {
    throw new ActionError("Something went wrong")
  }
}

// Reset password
async function resetPasswordOrThrow(data: ResetPasswordRequest) {
  try {
    const response = await axiosInstance.post<ResetPasswordResponse>(
      "/api/auth/reset-password",
      data
    )
    return response.data
  } catch {
    throw new ActionError("Something went wrong")
  }
}

// Actions
// Exported actions return an ActionResult instead of throwing (see
// shared/lib/action-result.ts). logout is left as is: it never fails, and
// redirect() works by throwing.
export async function login(data: LoginRequest) {
  return runAction(() => loginOrThrow(data))
}

export async function sendEmailVerification(
  data: SendEmailVerificationRequest
) {
  return runAction(() => sendEmailVerificationOrThrow(data))
}

export async function confirmEmailVerification(
  data: ConfirmEmailVerificationRequest
) {
  return runAction(() => confirmEmailVerificationOrThrow(data))
}

export async function register(data: RegisterRequest) {
  return runAction(() => registerOrThrow(data))
}

export async function forgotPassword(data: ForgotPasswordRequest) {
  return runAction(() => forgotPasswordOrThrow(data))
}

export async function resetPassword(data: ResetPasswordRequest) {
  return runAction(() => resetPasswordOrThrow(data))
}
