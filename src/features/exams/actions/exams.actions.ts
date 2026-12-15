"use server"

import { revalidatePath } from "next/cache"
import { isAxiosError } from "axios"

import { axiosInstance } from "@/shared/services/axios"
import { ActionError } from "@/shared/lib/action-result"
import { runAction } from "@/shared/lib/run-action"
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
async function createExamOrThrow(data: CreateExamRequest): Promise<ExamApi> {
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
      throw new ActionError("Failed to create exam")
    }

    return exam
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
        throw new ActionError("Invalid exam data")
      }

      throw new ActionError("Failed to create exam")
    }

    if (error instanceof Error) {
      throw error
    }

    throw new ActionError("Failed to create exam")
  }
}

async function updateExamOrThrow(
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
      throw new ActionError("Exam not found")
    }

    return freshExam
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
        throw new ActionError("Exam not found")
      }

      throw new ActionError("Failed to update exam")
    }

    if (error instanceof Error) {
      throw error
    }

    throw new ActionError("Failed to update exam")
  }
}

async function deleteExamOrThrow(id: string): Promise<string> {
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
        throw new ActionError("Unauthorized")
      }

      if (status === 403) {
        throw new ActionError("Admin access required")
      }

      if (status === 404) {
        throw new ActionError("Exam not found")
      }

      throw new ActionError("Failed to delete exam")
    }

    if (error instanceof Error) {
      throw error
    }

    throw new ActionError("Failed to delete exam")
  }
}

// Actions
// Exported actions return an ActionResult instead of throwing (see
// shared/lib/action-result.ts).
export async function createExam(data: CreateExamRequest) {
  return runAction(() => createExamOrThrow(data))
}

export async function updateExam(id: string, data: UpdateExamRequest) {
  return runAction(() => updateExamOrThrow(id, data))
}

export async function deleteExam(id: string) {
  return runAction(() => deleteExamOrThrow(id))
}
