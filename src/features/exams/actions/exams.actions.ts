"use server"

import { revalidatePath } from "next/cache"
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

// Cache
// Exams are not stored in a "use cache" entry, so there is no tag to
// update; revalidatePath re-renders the pages that show exams and clears
// the client router cache for them.
function revalidateExamPages() {
  revalidatePath("/exams", "layout")
  revalidatePath("/diplomas/[id]/exams", "page")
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

    revalidateExamPages()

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

    revalidateExamPages()

    const exam = getExamFromMutationResponse(response.data)

    if (exam) {
      return exam
    }

    const freshExam = await getExamById(id)

    if (!freshExam) {
      throw new Error("Exam not found")
    }

    return freshExam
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

    revalidateExamPages()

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
