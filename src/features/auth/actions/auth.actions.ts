"use server"

import { redirect } from "next/navigation"
import { isAxiosError } from "axios"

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
export async function login(data: LoginRequest): Promise<{ user: AuthUser }> {
  try {
    const response = await axiosInstance.post<LoginApiResponse>(
      "/api/auth/login",
      data
    )
    const payload = response.data.payload

    if (!payload?.token || !payload.user) {
      throw new Error("Something went wrong")
    }

    await setAuthCookie(payload.token)

    return { user: payload.user }
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status

      if (status === 401) {
        throw new Error("Invalid username or password")
      }

      if (status === 403) {
        throw new Error("Email not verified")
      }
    }

    if (error instanceof Error) {
      throw error
    }

    throw new Error("Something went wrong")
  }
}

// Send email verification
export async function sendEmailVerification(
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
        throw new Error("Invalid email address")
      }
    }

    throw new Error("Something went wrong")
  }
}

// Confirm email verification
export async function confirmEmailVerification(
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
        throw new Error("Invalid verification code")
      }
    }

    throw new Error("Something went wrong")
  }
}

// Register
export async function register(data: RegisterRequest) {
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
        throw new Error("Validation error or email not verified")
      }

      if (status === 409) {
        throw new Error("Username or email already registered")
      }
    }

    throw new Error("Something went wrong")
  }
}

// Forgot password
export async function forgotPassword(data: ForgotPasswordRequest) {
  try {
    const response = await axiosInstance.post<ForgotPasswordResponse>(
      "/api/auth/forgot-password",
      data
    )
    return response.data
  } catch {
    throw new Error("Something went wrong")
  }
}

// Reset password
export async function resetPassword(data: ResetPasswordRequest) {
  try {
    const response = await axiosInstance.post<ResetPasswordResponse>(
      "/api/auth/reset-password",
      data
    )
    return response.data
  } catch {
    throw new Error("Something went wrong")
  }
}
