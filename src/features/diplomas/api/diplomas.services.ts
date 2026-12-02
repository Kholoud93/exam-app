"use server"

import { cookies } from "next/headers"
import { isAxiosError } from "axios"

import { axiosInstance } from "@/shared/services/axios"

import type {
  CreateDiplomaRequest,
  CreateDiplomaResponse,
  DeleteDiplomaResponse,
  DiplomaApi,
  GetDiplomaByIdResponse,
  GetDiplomasPayload,
  GetDiplomasResponse,
  UpdateDiplomaRequest,
  UpdateDiplomaResponse,
} from "../types/diploma.types"

import { AUTH_COOKIE_NAME } from "@/features/auth/utils/auth-cookie"


// Helpers
async function getAccessToken() {
    const cookieStore = await cookies()
    const token = cookieStore.get(AUTH_COOKIE_NAME)?.value

    if (!token) {
        throw new Error("Unauthorized")
    }

    return token
}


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

export async function getDiplomaById(id: string): Promise<DiplomaApi> {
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

    const diploma =
      response.data.diploma ?? response.data.payload?.diploma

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

// Types
type DiplomaMutationApiResponse = CreateDiplomaResponse &
  UpdateDiplomaResponse & {
    status?: boolean
    code?: number
    payload?: {
      diploma?: DiplomaApi
    }
  }

// Helpers
function getDiplomaFromMutationResponse(data: DiplomaMutationApiResponse) {
  return data.diploma ?? data.payload?.diploma
}

// API
export async function createDiploma(
  data: CreateDiplomaRequest
): Promise<DiplomaApi> {
  try {
    const token = await getAccessToken()
    const response = await axiosInstance.post<DiplomaMutationApiResponse>(
      "/api/diplomas",
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    const diploma = getDiplomaFromMutationResponse(response.data)

    if (!diploma) {
      throw new Error("Failed to create diploma")
    }

    return diploma
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status

      if (status === 401) {
        throw new Error("Unauthorized")
      }

      if (status === 403) {
        throw new Error("Admin access required")
      }

      if (status === 400) {
        throw new Error("Invalid diploma data")
      }

      throw new Error("Failed to create diploma")
    }

    if (error instanceof Error) {
      throw error
    }

    throw new Error("Failed to create diploma")
  }
}

export async function updateDiploma(
  id: string,
  data: UpdateDiplomaRequest
): Promise<DiplomaApi> {
  try {
    const token = await getAccessToken()
    const response = await axiosInstance.put<DiplomaMutationApiResponse>(
      `/api/diplomas/${id}`,
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    const diploma = getDiplomaFromMutationResponse(response.data)

    if (diploma) {
      return diploma
    }

    return getDiplomaById(id)
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status

      if (status === 401) {
        throw new Error("Unauthorized")
      }

      if (status === 403) {
        throw new Error("Admin access required")
      }

      if (status === 404) {
        throw new Error("Diploma not found")
      }

      throw new Error("Failed to update diploma")
    }

    if (error instanceof Error) {
      throw error
    }

    throw new Error("Failed to update diploma")
  }
}

export async function deleteDiploma(id: string): Promise<string> {
  try {
    const token = await getAccessToken()
    const response = await axiosInstance.delete<DeleteDiplomaResponse>(
      `/api/diplomas/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    return response.data.message ?? "Diploma deleted"
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status

      if (status === 401) {
        throw new Error("Unauthorized")
      }

      if (status === 403) {
        throw new Error("Admin access required")
      }

      if (status === 404) {
        throw new Error("Diploma not found")
      }

      throw new Error("Failed to delete diploma")
    }

    if (error instanceof Error) {
      throw error
    }

    throw new Error("Failed to delete diploma")
  }
}
