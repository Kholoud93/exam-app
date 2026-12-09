"use server"

import { cookies } from "next/headers"
import { isAxiosError } from "axios"

import { clearAuthCookie } from "@/features/auth/actions/auth.actions"
import { AUTH_COOKIE_NAME } from "@/features/auth/utils/auth-cookie"
import { axiosInstance } from "@/shared/services/axios"
import type { AuthUser } from "@/features/auth/types/auth.types"
import type {
  ChangePasswordRequest,
  ChangePasswordResponse,
  ConfirmEmailChangeRequest,
  ConfirmEmailChangeResponse,
  DeleteAccountResponse,
  RequestEmailChangeRequest,
  RequestEmailChangeResponse,
  UpdateProfileRequest,
} from "../types/account.types"

// Types
type ProfileApiResponse = {
  status?: boolean
  code?: number
  message?: string
  user?: AuthUser
  payload?: {
    user?: AuthUser
  }
}

// Helpers
function getUserFromProfileResponse(data: ProfileApiResponse) {
  return data.user ?? data.payload?.user
}

async function getAccessToken() {
  const cookieStore = await cookies()
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value

  if (!token) {
    throw new Error("Unauthorized")
  }

  return token
}

// API
export async function getProfile() {
  try {
    const token = await getAccessToken()
    const response = await axiosInstance.get<ProfileApiResponse>(
      "/api/users/profile",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    const user = getUserFromProfileResponse(response.data)

    if (!user) {
      throw new Error("Something went wrong")
    }

    return user
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status

      if (status === 401) {
        throw new Error("Unauthorized")
      }
    }

    if (error instanceof Error) {
      throw error
    }

    throw new Error("Something went wrong")
  }
}

export async function updateProfile(data: UpdateProfileRequest) {
  try {
    const token = await getAccessToken()
    const response = await axiosInstance.patch<ProfileApiResponse>(
      "/api/users/profile",
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    const user = getUserFromProfileResponse(response.data)

    if (!user) {
      throw new Error("Something went wrong")
    }

    return user
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status

      if (status === 400) {
        throw new Error("Validation error")
      }

      if (status === 401) {
        throw new Error("Unauthorized")
      }
    }

    if (error instanceof Error) {
      throw error
    }

    throw new Error("Something went wrong")
  }
}

export async function changePassword(data: ChangePasswordRequest) {
  try {
    const token = await getAccessToken()
    const response = await axiosInstance.post<ChangePasswordResponse>(
      "/api/users/change-password",
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    if (!response.data.message) {
      throw new Error("Something went wrong")
    }

    return response.data
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status

      if (status === 400) {
        throw new Error("Validation error")
      }

      if (status === 401) {
        throw new Error("Unauthorized")
      }
    }

    if (error instanceof Error) {
      throw error
    }

    throw new Error("Something went wrong")
  }
}

// Types
type RequestEmailChangeApiResponse = RequestEmailChangeResponse & {
  payload?: RequestEmailChangeResponse
}

type ConfirmEmailChangeApiResponse = {
  message?: string
  user?: AuthUser
  payload?: ConfirmEmailChangeResponse | AuthUser
}

// Helpers
function isAuthUserPayload(value: unknown): value is AuthUser {
  if (typeof value !== "object" || value === null) {
    return false
  }

  const record = value as Record<string, unknown>

  return typeof record.id === "string" && typeof record.username === "string"
}

function getConfirmEmailResult(data: ConfirmEmailChangeApiResponse) {
  const payload = data.payload
  const userFromPayload = payload
    ? "user" in payload && payload.user
      ? payload.user
      : isAuthUserPayload(payload)
        ? payload
        : undefined
    : undefined

  const messageFromPayload =
    payload && "message" in payload && typeof payload.message === "string"
      ? payload.message
      : undefined

  return {
    user: data.user ?? userFromPayload,
    message: data.message ?? messageFromPayload,
  }
}

function getAxiosErrorMessage(error: unknown, fallback: string) {
  if (!isAxiosError(error)) {
    return fallback
  }

  const data: unknown = error.response?.data

  if (
    typeof data === "object" &&
    data !== null &&
    "message" in data &&
    typeof data.message === "string" &&
    data.message.length > 0
  ) {
    return data.message
  }

  return fallback
}

// API
export async function requestEmailChange(data: RequestEmailChangeRequest) {
  try {
    const token = await getAccessToken()
    const response = await axiosInstance.post<RequestEmailChangeApiResponse>(
      "/api/users/email/request",
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    const payload = response.data.payload ?? response.data

    if (!payload.message) {
      throw new Error("Something went wrong")
    }

    return payload
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status

      if (status === 400) {
        throw new Error("Invalid email address")
      }

      if (status === 401) {
        throw new Error("Unauthorized")
      }

      if (status === 409) {
        throw new Error("Email already registered")
      }
    }

    if (error instanceof Error) {
      throw error
    }

    throw new Error("Something went wrong")
  }
}

export async function confirmEmailChange(data: ConfirmEmailChangeRequest) {
  try {
    const token = await getAccessToken()
    const response = await axiosInstance.post<ConfirmEmailChangeApiResponse>(
      "/api/users/email/confirm",
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    const { user, message } = getConfirmEmailResult(response.data)

    if (!user) {
      throw new Error("Something went wrong")
    }

    return {
      message: message ?? "Email updated",
      user,
    }
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status

      if (status === 400) {
        throw new Error(
          getAxiosErrorMessage(error, "Invalid verification code")
        )
      }

      if (status === 401) {
        throw new Error("Unauthorized")
      }
    }

    if (error instanceof Error) {
      throw error
    }

    throw new Error("Something went wrong")
  }
}

// Types
type DeleteAccountApiResponse = DeleteAccountResponse & {
  payload?: DeleteAccountResponse
}

// API
export async function deleteAccount() {
  try {
    const token = await getAccessToken()
    const response = await axiosInstance.delete<DeleteAccountApiResponse>(
      "/api/users/account",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    const payload = response.data.payload ?? response.data

    if (!payload.message) {
      throw new Error("Something went wrong")
    }

    await clearAuthCookie()

    return payload
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status

      if (status === 401) {
        throw new Error("Unauthorized")
      }

      if (status === 403) {
        throw new Error("This account cannot be deleted")
      }
    }

    if (error instanceof Error) {
      throw error
    }

    throw new Error("Something went wrong")
  }
}
