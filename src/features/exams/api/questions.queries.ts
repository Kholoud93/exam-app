import "server-only"

import { cache } from "react"
import { isAxiosError } from "axios"

import { axiosInstance } from "@/shared/services/axios"
import { getAccessToken } from "@/shared/lib/auth/get-access-token"

import type {
  GetQuestionByIdResponse,
  GetQuestionsByExamResponse,
  QuestionApi,
} from "../types/question.types"

// Types
type GetQuestionsByExamParams = {
  search?: string
  sortBy?: "title" | "createdAt"
  sortOrder?: "asc" | "desc"
}

// API
export async function getQuestionsByExam(
  examId: string,
  params: GetQuestionsByExamParams = {}
): Promise<QuestionApi[]> {
  try {
    const token = await getAccessToken()
    const response = await axiosInstance.get<GetQuestionsByExamResponse>(
      `/api/questions/exam/${examId}`,
      {
        params,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    const data = response.data as GetQuestionsByExamResponse & {
      questions?: QuestionApi[]
    }
    const questions = data.payload?.questions ?? data.questions

    if (!questions) {
      throw new Error("Failed to get questions")
    }

    return questions
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status

      if (status === 401) {
        throw new Error("Unauthorized")
      }

      if (status === 404) {
        throw new Error("Exam not found")
      }

      throw new Error("Failed to get questions")
    }

    if (error instanceof Error) {
      throw error
    }

    throw new Error("Failed to get questions")
  }
}

export const getQuestionById = cache(async (id: string): Promise<QuestionApi> => {
  try {
    const token = await getAccessToken()
    const response = await axiosInstance.get<GetQuestionByIdResponse>(
      `/api/questions/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    const question = response.data.question ?? response.data.payload?.question

    if (!question) {
      throw new Error("Question not found")
    }

    return question
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status

      if (status === 401) {
        throw new Error("Unauthorized")
      }

      if (status === 404) {
        throw new Error("Question not found")
      }

      throw new Error("Failed to get question")
    }

    if (error instanceof Error) {
      throw error
    }

    throw new Error("Failed to get question")
  }
})
