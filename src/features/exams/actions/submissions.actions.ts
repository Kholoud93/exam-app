"use server"

import { isAxiosError } from "axios"

import { axiosInstance } from "@/shared/services/axios"
import { ActionError } from "@/shared/lib/action-result"
import { runAction } from "@/shared/lib/run-action"
import { getAccessToken } from "@/shared/lib/auth/get-access-token"

import type {
  SubmitExamPayload,
  SubmitExamRequest,
  SubmitExamResponse,
} from "../types/submission.types"

// API
async function submitExamOrThrow(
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
      throw new ActionError("Failed to submit exam")
    }

    return payload
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status

      if (status === 401) {
        throw new ActionError("Unauthorized")
      }

      if (status === 404) {
        throw new ActionError("Exam not found")
      }

      if (status === 400) {
        throw new ActionError("Invalid submission data")
      }

      throw new ActionError("Failed to submit exam")
    }

    if (error instanceof Error) {
      throw error
    }

    throw new ActionError("Failed to submit exam")
  }
}

// Actions
// Exported actions return an ActionResult instead of throwing (see
// shared/lib/action-result.ts).
export async function submitExam(data: SubmitExamRequest) {
  return runAction(() => submitExamOrThrow(data))
}
