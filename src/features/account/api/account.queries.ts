import "server-only"

import { cache } from "react"
import { isAxiosError } from "axios"
import { redirect } from "next/navigation"

import { axiosInstance } from "@/shared/services/axios"
import { getAccessToken } from "@/shared/lib/auth/get-access-token"
import type { AuthUser } from "@/features/auth/types/auth.types"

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

// API
export const getProfile = cache(async () => {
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

      // The backend rejected the token: clear the cookie and go to login
      if (status === 401) {
        redirect("/session-expired")
      }
    }

    if (error instanceof Error) {
      throw error
    }

    throw new Error("Something went wrong")
  }
})
