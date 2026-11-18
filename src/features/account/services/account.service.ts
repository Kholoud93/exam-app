"use server"

import { cookies } from "next/headers"
import { isAxiosError } from "axios"

import { AUTH_COOKIE_NAME } from "@/features/auth/utils/auth-cookie"
import { axiosInstance } from "@/lib/axios"
import type { AuthUser } from "@/features/auth/types/auth.types"
import type {
  ChangePasswordRequest,
  ChangePasswordResponse,
  UpdateProfileRequest,
} from "../types/account.types"

type ProfileApiResponse = {
  status?: boolean
  code?: number
  message?: string
  user?: AuthUser
  payload?: {
    user?: AuthUser
  }
}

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
