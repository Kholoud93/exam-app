import "server-only"

import { cache } from "react"
import { cacheLife, cacheTag } from "next/cache"
import { isAxiosError } from "axios"

import { axiosInstance } from "@/shared/services/axios"
import { getAccessToken } from "@/shared/lib/auth/get-access-token"

import type {
  DiplomaApi,
  GetDiplomaByIdResponse,
  GetDiplomasPayload,
  GetDiplomasResponse,
} from "../types/diploma.types"

// Cache tags
export const DIPLOMAS_CACHE_TAG = "diplomas"

// Types
type GetDiplomasParams = {
  page?: number
  limit?: number
  search?: string
}

// Cached fetchers
// The token is an argument, so it is part of the cache key: each user
// gets their own cache entry. cookies() cannot be read inside "use cache".
async function fetchDiplomas(
  token: string,
  params: GetDiplomasParams
): Promise<GetDiplomasPayload> {
  "use cache"
  cacheTag(DIPLOMAS_CACHE_TAG)
  cacheLife("minutes")

  try {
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

async function fetchDiplomaById(
  token: string,
  id: string
): Promise<DiplomaApi> {
  "use cache"
  cacheTag(DIPLOMAS_CACHE_TAG)
  cacheLife("minutes")

  try {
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
}

// API
export async function getDiplomas(
  params: GetDiplomasParams = {}
): Promise<GetDiplomasPayload> {
  const token = await getAccessToken()

  return fetchDiplomas(token, params)
}

export const getDiplomaById = cache(async (id: string): Promise<DiplomaApi> => {
  const token = await getAccessToken()

  return fetchDiplomaById(token, id)
})
