"use server"

import { cookies } from "next/headers"
import { isAxiosError } from "axios"

import { AUTH_COOKIE_NAME } from "@/features/auth/utils/auth-cookie"
import { axiosInstance } from "@/shared/services/axios"

import type {
  GetSubmissionByIdPayload,
  GetSubmissionByIdResponse,
  GetSubmissionsPayload,
  GetSubmissionsResponse,
  SubmitExamPayload,
  SubmitExamRequest,
  SubmitExamResponse,
} from "../types/submission.types"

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
type GetSubmissionsParams = {
  examId?: string
  page?: number
  limit?: number
  search?: string
}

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

// API
export async function getSubmissions(
  params: GetSubmissionsParams = {}
): Promise<GetSubmissionsPayload> {
  try {
    const token = await getAccessToken()
    const response = await axiosInstance.get<GetSubmissionsResponse>(
      "/api/submissions",
      {
        params,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    const payload = response.data.payload

    if (!payload?.data || !payload.metadata) {
      throw new Error("Failed to get submissions")
    }

    return payload
  } catch (error) {
    if (isAxiosError(error)) {
      if (error.response?.status === 401) {
        throw new Error("Unauthorized")
      }

      throw new Error("Failed to get submissions")
    }

    if (error instanceof Error) {
      throw error
    }

    throw new Error("Failed to get submissions")
  }
}

// API
export async function getSubmissionById(
  id: string
): Promise<GetSubmissionByIdPayload> {
  try {
    const token = await getAccessToken()
    const response = await axiosInstance.get<GetSubmissionByIdResponse>(
      `/api/submissions/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    const payload = response.data.payload

    if (!payload?.submission || !payload.analytics) {
      throw new Error("Submission not found")
    }

    return payload
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status

      if (status === 401) {
        throw new Error("Unauthorized")
      }

      if (status === 404) {
        throw new Error("Submission not found")
      }

      throw new Error("Failed to get submission")
    }

    if (error instanceof Error) {
      throw error
    }

    throw new Error("Failed to get submission")
  }
}
