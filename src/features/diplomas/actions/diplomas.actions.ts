"use server"

import { updateTag } from "next/cache"
import { isAxiosError } from "axios"

import { axiosInstance } from "@/shared/services/axios"
import { ActionError } from "@/shared/lib/action-result"
import { runAction } from "@/shared/lib/run-action"
import { getAccessToken } from "@/shared/lib/auth/get-access-token"

import type {
  CreateDiplomaRequest,
  CreateDiplomaResponse,
  DeleteDiplomaResponse,
  DiplomaApi,
  UpdateDiplomaRequest,
  UpdateDiplomaResponse,
} from "../types/diploma.types"
import {
  DIPLOMAS_CACHE_TAG,
  getDiplomaById,
} from "../api/diplomas.queries"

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
async function createDiplomaOrThrow(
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

    updateTag(DIPLOMAS_CACHE_TAG)

    const diploma = getDiplomaFromMutationResponse(response.data)

    if (!diploma) {
      throw new ActionError("Failed to create diploma")
    }

    return diploma
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status

      if (status === 401) {
        throw new ActionError("Unauthorized")
      }

      if (status === 403) {
        throw new ActionError("Admin access required")
      }

      if (status === 400) {
        throw new ActionError("Invalid diploma data")
      }

      throw new ActionError("Failed to create diploma")
    }

    if (error instanceof Error) {
      throw error
    }

    throw new ActionError("Failed to create diploma")
  }
}

async function updateDiplomaOrThrow(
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

    updateTag(DIPLOMAS_CACHE_TAG)

    const diploma = getDiplomaFromMutationResponse(response.data)

    if (diploma) {
      return diploma
    }

    const freshDiploma = await getDiplomaById(id)

    if (!freshDiploma) {
      throw new ActionError("Diploma not found")
    }

    return freshDiploma
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status

      if (status === 401) {
        throw new ActionError("Unauthorized")
      }

      if (status === 403) {
        throw new ActionError("Admin access required")
      }

      if (status === 404) {
        throw new ActionError("Diploma not found")
      }

      throw new ActionError("Failed to update diploma")
    }

    if (error instanceof Error) {
      throw error
    }

    throw new ActionError("Failed to update diploma")
  }
}

async function deleteDiplomaOrThrow(id: string): Promise<string> {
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

    updateTag(DIPLOMAS_CACHE_TAG)

    return response.data.message ?? "Diploma deleted"
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status

      if (status === 401) {
        throw new ActionError("Unauthorized")
      }

      if (status === 403) {
        throw new ActionError("Admin access required")
      }

      if (status === 404) {
        throw new ActionError("Diploma not found")
      }

      throw new ActionError("Failed to delete diploma")
    }

    if (error instanceof Error) {
      throw error
    }

    throw new ActionError("Failed to delete diploma")
  }
}

// Actions
// Exported actions return an ActionResult instead of throwing (see
// shared/lib/action-result.ts).
export async function createDiploma(data: CreateDiplomaRequest) {
  return runAction(() => createDiplomaOrThrow(data))
}

export async function updateDiploma(id: string, data: UpdateDiplomaRequest) {
  return runAction(() => updateDiplomaOrThrow(id, data))
}

export async function deleteDiploma(id: string) {
  return runAction(() => deleteDiplomaOrThrow(id))
}
