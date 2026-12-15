import "server-only"

import { cache } from "react"
import { isAxiosError } from "axios"

import { axiosInstance } from "@/shared/services/axios"
import { getAccessToken } from "@/shared/lib/auth/get-access-token"

import type {
  ExamApi,
  GetExamByIdResponse,
  GetExamsPayload,
  GetExamsResponse,
} from "../types/exam.types"

// Types
// Query params of GET /api/exams (see the backend's Swagger docs).
type GetExamsParams = {
  page?: number
  limit?: number
  search?: string
  diplomaId?: string
  immutable?: boolean
  sortBy?: "title" | "createdAt" | "questions"
  sortOrder?: "asc" | "desc"
}

// API
export async function getExams(
  params: GetExamsParams = {}
): Promise<GetExamsPayload> {
  try {
    const token = await getAccessToken()
    const response = await axiosInstance.get<GetExamsResponse>("/api/exams", {
      params,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })

    const payload = response.data.payload

    if (!payload?.data || !payload.metadata) {
      throw new Error("Failed to get exams")
    }

    return payload
  } catch (error) {
    if (isAxiosError(error)) {
      if (error.response?.status === 401) {
        throw new Error("Unauthorized")
      }

      throw new Error("Failed to get exams")
    }

    if (error instanceof Error) {
      throw error
    }

    throw new Error("Failed to get exams")
  }
}

// Returns null when the exam does not exist, so pages can call notFound()
// without comparing error messages.
export const getExamById = cache(async (id: string): Promise<ExamApi | null> => {
  try {
    const token = await getAccessToken()
    const response = await axiosInstance.get<GetExamByIdResponse>(
      `/api/exams/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    const exam = response.data.exam ?? response.data.payload?.exam

    return exam ?? null
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status

      if (status === 401) {
        throw new Error("Unauthorized")
      }

      if (status === 404) {
        return null
      }

      throw new Error("Failed to get exam")
    }

    if (error instanceof Error) {
      throw error
    }

    throw new Error("Failed to get exam")
  }
})
