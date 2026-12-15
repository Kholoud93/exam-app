"use server"

import { updateTag } from "next/cache"
import { isAxiosError } from "axios"

import { axiosInstance } from "@/shared/services/axios"
import { ActionError } from "@/shared/lib/action-result"
import { runAction } from "@/shared/lib/run-action"
import { getAccessToken } from "@/shared/lib/auth/get-access-token"

import type {
  CreateQuestionRequest,
  CreateQuestionResponse,
  DeleteQuestionResponse,
  QuestionApi,
  UpdateQuestionRequest,
  UpdateQuestionResponse,
} from "../types/question.types"
import { EXAMS_CACHE_TAG } from "../api/exams.queries"
import {
  QUESTIONS_CACHE_TAG,
  getQuestionById,
} from "../api/questions.queries"

// Types
type QuestionMutationApiResponse = CreateQuestionResponse &
  UpdateQuestionResponse & {
    status?: boolean
    code?: number
    payload?: {
      question?: QuestionApi
    }
  }

type BulkCreateQuestionsRequest = {
  questions: Array<{
    text: string
    answers: CreateQuestionRequest["answers"]
  }>
}

type BulkCreateQuestionsResponse = {
  message?: string
  questions?: QuestionApi[]
  count?: number
  payload?: {
    questions?: QuestionApi[]
    count?: number
  }
}

// Helpers
function getQuestionFromMutationResponse(data: QuestionMutationApiResponse) {
  return data.question ?? data.payload?.question
}

// API
async function createQuestionOrThrow(
  data: CreateQuestionRequest
): Promise<QuestionApi> {
  try {
    const token = await getAccessToken()
    const { examId, ...body } = data
    const response = await axiosInstance.post<QuestionMutationApiResponse>(
      `/api/questions/exam/${examId}`,
      body,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    updateTag(QUESTIONS_CACHE_TAG)
    // The exam's questionsCount changes too.
    updateTag(EXAMS_CACHE_TAG)

    const question = getQuestionFromMutationResponse(response.data)

    if (question) {
      return question
    }

    throw new ActionError("Failed to create question")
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
        throw new ActionError(
          "Invalid question data (need at least 2 answers and exactly one correct)"
        )
      }

      if (status === 404) {
        throw new ActionError("Exam not found")
      }

      throw new ActionError("Failed to create question")
    }

    if (error instanceof Error) {
      throw error
    }

    throw new ActionError("Failed to create question")
  }
}

async function createQuestionsBulkOrThrow(
  examId: string,
  data: BulkCreateQuestionsRequest
): Promise<QuestionApi[]> {
  try {
    const token = await getAccessToken()
    const response = await axiosInstance.post<BulkCreateQuestionsResponse>(
      `/api/questions/exam/${examId}/bulk`,
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    updateTag(QUESTIONS_CACHE_TAG)
    // The exam's questionsCount changes too.
    updateTag(EXAMS_CACHE_TAG)

    const questions =
      response.data.questions ?? response.data.payload?.questions

    if (questions) {
      return questions
    }

    throw new ActionError("Failed to create questions")
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status

      if (status === 401) {
        throw new ActionError("Unauthorized")
      }

      if (status === 403) {
        throw new ActionError("Admin access required or exam is locked")
      }

      if (status === 400) {
        throw new ActionError(
          "Invalid question data (each needs 2+ answers and exactly one correct)"
        )
      }

      if (status === 404) {
        throw new ActionError("Exam not found")
      }

      throw new ActionError("Failed to create questions")
    }

    if (error instanceof Error) {
      throw error
    }

    throw new ActionError("Failed to create questions")
  }
}

async function updateQuestionOrThrow(
  id: string,
  data: UpdateQuestionRequest
): Promise<QuestionApi> {
  try {
    const token = await getAccessToken()
    const response = await axiosInstance.put<QuestionMutationApiResponse>(
      `/api/questions/${id}`,
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    updateTag(QUESTIONS_CACHE_TAG)

    const question = getQuestionFromMutationResponse(response.data)

    if (question) {
      return question
    }

    const freshQuestion = await getQuestionById(id)

    if (!freshQuestion) {
      throw new ActionError("Question not found")
    }

    return freshQuestion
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
        throw new ActionError("Invalid question data")
      }

      if (status === 404) {
        throw new ActionError("Question not found")
      }

      throw new ActionError("Failed to update question")
    }

    if (error instanceof Error) {
      throw error
    }

    throw new ActionError("Failed to update question")
  }
}

async function deleteQuestionOrThrow(id: string): Promise<string> {
  try {
    const token = await getAccessToken()
    const response = await axiosInstance.delete<DeleteQuestionResponse>(
      `/api/questions/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    updateTag(QUESTIONS_CACHE_TAG)
    // The exam's questionsCount changes too.
    updateTag(EXAMS_CACHE_TAG)

    return response.data.message ?? "Question deleted"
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
        throw new ActionError("Question not found")
      }

      throw new ActionError("Failed to delete question")
    }

    if (error instanceof Error) {
      throw error
    }

    throw new ActionError("Failed to delete question")
  }
}

// Actions
// Exported actions return an ActionResult instead of throwing (see
// shared/lib/action-result.ts).
export async function createQuestion(data: CreateQuestionRequest) {
  return runAction(() => createQuestionOrThrow(data))
}

export async function createQuestionsBulk(
  examId: string,
  data: BulkCreateQuestionsRequest
) {
  return runAction(() => createQuestionsBulkOrThrow(examId, data))
}

export async function updateQuestion(id: string, data: UpdateQuestionRequest) {
  return runAction(() => updateQuestionOrThrow(id, data))
}

export async function deleteQuestion(id: string) {
  return runAction(() => deleteQuestionOrThrow(id))
}
