import "server-only"

import { cache } from "react"
import { cacheLife, cacheTag } from "next/cache"
import { isAxiosError } from "axios"

import { axiosInstance } from "@/shared/services/axios"
import { getAccessToken } from "@/shared/lib/auth/get-access-token"

import type {
  ExamApi,
  GetExamByIdResponse,
  GetExamsPayload,
  GetExamsResponse,
} from "../types/exam.types"

// Cache tags
export const EXAMS_CACHE_TAG = "exams"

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

// Cached fetchers
// Same pattern as diplomas.queries.ts: the token is an argument, so it is
// part of the cache key and each user gets their own entry. Exam actions
// call updateTag(EXAMS_CACHE_TAG); question actions do too, because a new or
// deleted question changes the exam's questionsCount.
async function fetchExams(
  token: string,
  params: GetExamsParams
): Promise<GetExamsPayload> {
  "use cache"
  cacheTag(EXAMS_CACHE_TAG)
  cacheLife("minutes")

  try {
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

// Returns null for a missing exam instead of throwing: in production an
// error thrown out of "use cache" loses its message.
async function fetchExamById(
  token: string,
  id: string
): Promise<ExamApi | null> {
  "use cache"
  cacheTag(EXAMS_CACHE_TAG)
  cacheLife("minutes")

  try {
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
}

// API
export async function getExams(
  params: GetExamsParams = {}
): Promise<GetExamsPayload> {
  const token = await getAccessToken()

  return fetchExams(token, params)
}

// Returns null when the exam does not exist, so pages can call notFound()
// without comparing error messages.
export const getExamById = cache(
  async (id: string): Promise<ExamApi | null> => {
    const token = await getAccessToken()

    return fetchExamById(token, id)
  }
)
