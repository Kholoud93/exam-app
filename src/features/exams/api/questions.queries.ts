import "server-only"

import { cache } from "react"
import { cacheLife, cacheTag } from "next/cache"
import { isAxiosError } from "axios"

import { axiosInstance } from "@/shared/services/axios"
import { getAccessToken } from "@/shared/lib/auth/get-access-token"

import type {
  GetQuestionByIdResponse,
  GetQuestionsByExamResponse,
  QuestionApi,
} from "../types/question.types"

// Cache tags
export const QUESTIONS_CACHE_TAG = "questions"

// Types
type GetQuestionsByExamParams = {
  search?: string
  sortBy?: "title" | "createdAt"
  sortOrder?: "asc" | "desc"
}

// Cached fetchers
// Same pattern as diplomas.queries.ts: the token is an argument, so it is
// part of the cache key and each user gets their own entry (an admin's copy
// and a student's copy of the same questions never mix). Question actions
// and deleteExam call updateTag(QUESTIONS_CACHE_TAG).
async function fetchQuestionsByExam(
  token: string,
  examId: string,
  params: GetQuestionsByExamParams
): Promise<QuestionApi[]> {
  "use cache"
  cacheTag(QUESTIONS_CACHE_TAG)
  cacheLife("minutes")

  try {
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

      // A missing exam has no questions; the page decides on notFound() from
      // getExamById, so Promise.all does not fail first with an error.
      if (status === 404) {
        return []
      }

      throw new Error("Failed to get questions")
    }

    if (error instanceof Error) {
      throw error
    }

    throw new Error("Failed to get questions")
  }
}

// Returns null for a missing question instead of throwing: in production an
// error thrown out of "use cache" loses its message.
async function fetchQuestionById(
  token: string,
  id: string
): Promise<QuestionApi | null> {
  "use cache"
  cacheTag(QUESTIONS_CACHE_TAG)
  cacheLife("minutes")

  try {
    const response = await axiosInstance.get<GetQuestionByIdResponse>(
      `/api/questions/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    const question = response.data.question ?? response.data.payload?.question

    return question ?? null
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status

      if (status === 401) {
        throw new Error("Unauthorized")
      }

      if (status === 404) {
        return null
      }

      throw new Error("Failed to get question")
    }

    if (error instanceof Error) {
      throw error
    }

    throw new Error("Failed to get question")
  }
}

// API
export async function getQuestionsByExam(
  examId: string,
  params: GetQuestionsByExamParams = {}
): Promise<QuestionApi[]> {
  const token = await getAccessToken()

  return fetchQuestionsByExam(token, examId, params)
}

// Returns null when the question does not exist, so pages can call notFound()
// without comparing error messages.
export const getQuestionById = cache(
  async (id: string): Promise<QuestionApi | null> => {
    const token = await getAccessToken()

    return fetchQuestionById(token, id)
  }
)
