import "server-only"

import { cache } from "react"
import { isAxiosError } from "axios"

import { axiosInstance } from "@/shared/services/axios"
import { getAccessToken } from "@/shared/lib/auth/get-access-token"

import type {
  GetSubmissionByIdPayload,
  GetSubmissionByIdResponse,
  GetSubmissionsPayload,
  GetSubmissionsResponse,
} from "../types/submission.types"

// Types
type GetSubmissionsParams = {
  examId?: string
  page?: number
  limit?: number
  search?: string
}

// API
export async function getSubmissions(
  params: GetSubmissionsParams = {}
): Promise<GetSubmissionsPayload> {
  try {
    const token = await getAccessToken()
    const response = await axiosInstance.get<GetSubmissionsResponse>(
      "/api/submissions",
      {
        params,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    const payload = response.data.payload

    if (!payload?.data || !payload.metadata) {
      throw new Error("Failed to get submissions")
    }

    return payload
  } catch (error) {
    if (isAxiosError(error)) {
      if (error.response?.status === 401) {
        throw new Error("Unauthorized")
      }

      throw new Error("Failed to get submissions")
    }

    if (error instanceof Error) {
      throw error
    }

    throw new Error("Failed to get submissions")
  }
}

// Returns null when the submission does not exist, so pages can call
// notFound() without comparing error messages.
export const getSubmissionById = cache(async (
  id: string
): Promise<GetSubmissionByIdPayload | null> => {
  try {
    const token = await getAccessToken()
    const response = await axiosInstance.get<GetSubmissionByIdResponse>(
      `/api/submissions/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    const payload = response.data.payload

    if (!payload?.submission || !payload.analytics) {
      return null
    }

    return payload
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status

      if (status === 401) {
        throw new Error("Unauthorized")
      }

      if (status === 404) {
        return null
      }

      throw new Error("Failed to get submission")
    }

    if (error instanceof Error) {
      throw error
    }

    throw new Error("Failed to get submission")
  }
})
