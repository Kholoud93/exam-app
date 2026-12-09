"use server"

import { isAxiosError } from "axios"

import { axiosInstance } from "@/shared/services/axios"
import { getAccessToken } from "@/shared/lib/auth/get-access-token"

import type {
  CreateExamRequest,
  CreateExamResponse,
  DeleteExamResponse,
  ExamApi,
  UpdateExamRequest,
  UpdateExamResponse,
} from "../types/exam.types"
import { getExamById } from "../api/exams.queries"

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
