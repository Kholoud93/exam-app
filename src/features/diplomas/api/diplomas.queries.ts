import "server-only"

import { cache } from "react"
import { isAxiosError } from "axios"

import { axiosInstance } from "@/shared/services/axios"
import { getAccessToken } from "@/shared/lib/auth/get-access-token"

import type {
  DiplomaApi,
  GetDiplomaByIdResponse,
  GetDiplomasPayload,
  GetDiplomasResponse,
} from "../types/diploma.types"

// Types
type GetDiplomasParams = {
  page?: number
  limit?: number
  search?: string
}

// API
export async function getDiplomas(
  params: GetDiplomasParams = {}
): Promise<GetDiplomasPayload> {
  try {
    const token = await getAccessToken()
    const response = await axiosInstance.get<GetDiplomasResponse>(
      "/api/diplomas",
      {
        params,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    const payload = response.data.payload

    if (!payload?.data || !payload.metadata) {
      throw new Error("Failed to get diplomas")
    }

    return payload
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status

      if (status === 401) {
        throw new Error("Unauthorized")
      }

      throw new Error("Failed to get diplomas")
    }

    if (error instanceof Error) {
      throw error
    }

    throw new Error("Failed to get diplomas")
  }
}

export const getDiplomaById = cache(async (id: string): Promise<DiplomaApi> => {
  try {
    const token = await getAccessToken()
    const response = await axiosInstance.get<GetDiplomaByIdResponse>(
      `/api/diplomas/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    const diploma = response.data.diploma ?? response.data.payload?.diploma

    if (!diploma) {
      throw new Error("Diploma not found")
    }

    return diploma
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status

      if (status === 401) {
        throw new Error("Unauthorized")
      }

      if (status === 404) {
        throw new Error("Diploma not found")
      }

      throw new Error("Failed to get diploma")
    }

    if (error instanceof Error) {
      throw error
    }

    throw new Error("Failed to get diploma")
  }
})
