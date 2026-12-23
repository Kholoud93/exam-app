"use server"

import { revalidatePath } from "next/cache"
import { isAxiosError } from "axios"

import { clearAuthCookie } from "@/features/auth/utils/auth-session"
import { axiosInstance } from "@/shared/services/axios"
import { ActionError } from "@/shared/lib/action-result"
import { runAction } from "@/shared/lib/run-action"
import { getAccessToken } from "@/shared/lib/auth/get-access-token"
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

type RequestEmailChangeApiResponse = RequestEmailChangeResponse & {
  payload?: RequestEmailChangeResponse
}

type ConfirmEmailChangeApiResponse = {
  message?: string
  user?: AuthUser
  payload?: ConfirmEmailChangeResponse | AuthUser
}

type DeleteAccountApiResponse = DeleteAccountResponse & {
  payload?: DeleteAccountResponse
}

// Helpers
function getUserFromProfileResponse(data: ProfileApiResponse) {
  return data.user ?? data.payload?.user
}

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
async function updateProfileOrThrow(data: UpdateProfileRequest) {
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

    revalidatePath("/", "layout")

    const user = getUserFromProfileResponse(response.data)

    if (!user) {
      throw new ActionError("Something went wrong")
    }

    return user
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status

      if (status === 400) {
        throw new ActionError("Validation error")
      }

      if (status === 401) {
        throw new ActionError("Unauthorized")
      }
    }

    if (error instanceof Error) {
      throw error
    }

    throw new ActionError("Something went wrong")
  }
}

async function changePasswordOrThrow(data: ChangePasswordRequest) {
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
      throw new ActionError("Something went wrong")
    }

    return response.data
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status

      // The Swagger docs list no error body for this endpoint, so show the
      // backend's message when it sends one and a clear fallback otherwise
      if (status === 400) {
        throw new ActionError(
          getAxiosErrorMessage(
            error,
            "Could not change the password. Check your current password."
          )
        )
      }

      if (status === 401) {
        throw new ActionError("Unauthorized")
      }
    }

    if (error instanceof Error) {
      throw error
    }

    throw new ActionError("Something went wrong")
  }
}

async function requestEmailChangeOrThrow(data: RequestEmailChangeRequest) {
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
      throw new ActionError("Something went wrong")
    }

    return payload
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status

      if (status === 400) {
        throw new ActionError("Invalid email address")
      }

      if (status === 401) {
        throw new ActionError("Unauthorized")
      }

      if (status === 409) {
        throw new ActionError("Email already registered")
      }
    }

    if (error instanceof Error) {
      throw error
    }

    throw new ActionError("Something went wrong")
  }
}

async function confirmEmailChangeOrThrow(data: ConfirmEmailChangeRequest) {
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

    revalidatePath("/", "layout")

    const { user, message } = getConfirmEmailResult(response.data)

    if (!user) {
      throw new ActionError("Something went wrong")
    }

    return {
      message: message ?? "Email updated",
      user,
    }
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status

      if (status === 400) {
        throw new ActionError(
          getAxiosErrorMessage(error, "Invalid verification code")
        )
      }

      if (status === 401) {
        throw new ActionError("Unauthorized")
      }
    }

    if (error instanceof Error) {
      throw error
    }

    throw new ActionError("Something went wrong")
  }
}

async function deleteAccountOrThrow() {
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
      throw new ActionError("Something went wrong")
    }

    await clearAuthCookie()

    return payload
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status

      if (status === 401) {
        throw new ActionError("Unauthorized")
      }

      if (status === 403) {
        throw new ActionError("This account cannot be deleted")
      }
    }

    if (error instanceof Error) {
      throw error
    }

    throw new ActionError("Something went wrong")
  }
}

// Actions
// Exported actions return an ActionResult instead of throwing (see
// shared/lib/action-result.ts).
export async function updateProfile(data: UpdateProfileRequest) {
  return runAction(() => updateProfileOrThrow(data))
}

export async function changePassword(data: ChangePasswordRequest) {
  return runAction(() => changePasswordOrThrow(data))
}

export async function requestEmailChange(data: RequestEmailChangeRequest) {
  return runAction(() => requestEmailChangeOrThrow(data))
}

export async function confirmEmailChange(data: ConfirmEmailChangeRequest) {
  return runAction(() => confirmEmailChangeOrThrow(data))
}

export async function deleteAccount() {
  return runAction(() => deleteAccountOrThrow())
}
