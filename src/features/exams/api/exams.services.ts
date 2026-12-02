"use server"

import { cookies } from "next/headers"
import { isAxiosError } from "axios"

import { AUTH_COOKIE_NAME } from "@/features/auth/utils/auth-cookie"
import { axiosInstance } from "@/shared/services/axios"

import type {
  CreateExamRequest,
  CreateExamResponse,
  DeleteExamResponse,
  ExamApi,
  GetExamByIdResponse,
  GetExamsPayload,
  GetExamsResponse,
  UpdateExamRequest,
  UpdateExamResponse,
} from "../types/exam.types"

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
type GetExamsParams = {
  page?: number
  limit?: number
  search?: string
  diplomaId?: string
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

// API
export async function getExamById(id: string): Promise<ExamApi> {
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

    if (!exam) {
      throw new Error("Exam not found")
    }

    return exam
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status

      if (status === 401) {
        throw new Error("Unauthorized")
      }

      if (status === 404) {
        throw new Error("Exam not found")
      }

      throw new Error("Failed to get exam")
    }

    if (error instanceof Error) {
      throw error
    }

    throw new Error("Failed to get exam")
  }
}

// Types
type ExamMutationApiResponse = CreateExamResponse &
  UpdateExamResponse & {
    status?: boolean
    code?: number
    payload?: {
      exam?: ExamApi
    }
  }

// Helpers
function getExamFromMutationResponse(data: ExamMutationApiResponse) {
  return data.exam ?? data.payload?.exam
}

// API
export async function createExam(data: CreateExamRequest): Promise<ExamApi> {
  try {
    const token = await getAccessToken()
    const response = await axiosInstance.post<ExamMutationApiResponse>(
      "/api/exams",
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    const exam = getExamFromMutationResponse(response.data)

    if (!exam) {
      throw new Error("Failed to create exam")
    }

    return exam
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
        throw new Error("Invalid exam data")
      }

      throw new Error("Failed to create exam")
    }

    if (error instanceof Error) {
      throw error
    }

    throw new Error("Failed to create exam")
  }
}

// API
export async function updateExam(
  id: string,
  data: UpdateExamRequest
): Promise<ExamApi> {
  try {
    const token = await getAccessToken()
    const response = await axiosInstance.put<ExamMutationApiResponse>(
      `/api/exams/${id}`,
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    const exam = getExamFromMutationResponse(response.data)

    if (exam) {
      return exam
    }

    return getExamById(id)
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
        throw new Error("Exam not found")
      }

      throw new Error("Failed to update exam")
    }

    if (error instanceof Error) {
      throw error
    }

    throw new Error("Failed to update exam")
  }
}

// API
export async function deleteExam(id: string): Promise<string> {
  try {
    const token = await getAccessToken()
    const response = await axiosInstance.delete<DeleteExamResponse>(
      `/api/exams/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    return response.data.message ?? "Exam deleted"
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
        throw new Error("Exam not found")
      }

      throw new Error("Failed to delete exam")
    }

    if (error instanceof Error) {
      throw error
    }

    throw new Error("Failed to delete exam")
  }
}
