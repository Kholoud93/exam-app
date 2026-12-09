"use server"

import { isAxiosError } from "axios"

import { axiosInstance } from "@/shared/services/axios"
import { getAccessToken } from "@/shared/lib/auth/get-access-token"

import type {
  SubmitExamPayload,
  SubmitExamRequest,
  SubmitExamResponse,
} from "../types/submission.types"

// API
export async function submitExam(
  data: SubmitExamRequest
): Promise<SubmitExamPayload> {
  try {
    const token = await getAccessToken()
    const response = await axiosInstance.post<SubmitExamResponse>(
      "/api/submissions",
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    const payload = response.data.payload

    if (!payload?.submission || !payload.analytics) {
      throw new Error("Failed to submit exam")
    }

    return payload
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status

      if (status === 401) {
        throw new Error("Unauthorized")
      }

      if (status === 404) {
        throw new Error("Exam not found")
      }

      if (status === 400) {
        throw new Error("Invalid submission data")
      }

      throw new Error("Failed to submit exam")
    }

    if (error instanceof Error) {
      throw error
    }

    throw new Error("Failed to submit exam")
  }
}
