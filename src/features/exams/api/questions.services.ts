"use server"

import { cookies } from "next/headers"
import { isAxiosError } from "axios"

import { AUTH_COOKIE_NAME } from "@/features/auth/utils/auth-cookie"
import { axiosInstance } from "@/shared/services/axios"

import type {
    CreateQuestionRequest,
    CreateQuestionResponse,
    DeleteQuestionResponse,
    GetQuestionByIdResponse,
    GetQuestionsByExamResponse,
    QuestionApi,
    UpdateQuestionRequest,
    UpdateQuestionResponse,
} from "../types/question.types"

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

// API
export async function getQuestionById(id: string): Promise<QuestionApi> {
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

        const question =
            response.data.question ?? response.data.payload?.question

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
}

// Types
type QuestionMutationApiResponse = CreateQuestionResponse &
    UpdateQuestionResponse & {
        status?: boolean
        code?: number
        payload?: {
            question?: QuestionApi
        }
    }

// Helpers
function getQuestionFromMutationResponse(data: QuestionMutationApiResponse) {
    return data.question ?? data.payload?.question
}

// API
export async function createQuestion(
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

        const question = getQuestionFromMutationResponse(response.data)

        if (question) {
            return question
        }

        throw new Error("Failed to create question")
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
                throw new Error(
                    "Invalid question data (need at least 2 answers and exactly one correct)"
                )
            }

            if (status === 404) {
                throw new Error("Exam not found")
            }

            throw new Error("Failed to create question")
        }

        if (error instanceof Error) {
            throw error
        }

        throw new Error("Failed to create question")
    }
}

// Types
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

// API
export async function createQuestionsBulk(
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

        const questions =
            response.data.questions ?? response.data.payload?.questions

        if (questions) {
            return questions
        }

        throw new Error("Failed to create questions")
    } catch (error) {
        if (isAxiosError(error)) {
            const status = error.response?.status

            if (status === 401) {
                throw new Error("Unauthorized")
            }

            if (status === 403) {
                throw new Error("Admin access required or exam is locked")
            }

            if (status === 400) {
                throw new Error(
                    "Invalid question data (each needs 2+ answers and exactly one correct)"
                )
            }

            if (status === 404) {
                throw new Error("Exam not found")
            }

            throw new Error("Failed to create questions")
        }

        if (error instanceof Error) {
            throw error
        }

        throw new Error("Failed to create questions")
    }
}

// API
export async function updateQuestion(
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

        const question = getQuestionFromMutationResponse(response.data)

        if (question) {
            return question
        }

        return getQuestionById(id)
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
                throw new Error("Invalid question data")
            }

            if (status === 404) {
                throw new Error("Question not found")
            }

            throw new Error("Failed to update question")
        }

        if (error instanceof Error) {
            throw error
        }

        throw new Error("Failed to update question")
    }
}

// API
export async function deleteQuestion(id: string): Promise<string> {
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

        return response.data.message ?? "Question deleted"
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
                throw new Error("Question not found")
            }

            throw new Error("Failed to delete question")
        }

        if (error instanceof Error) {
            throw error
        }

        throw new Error("Failed to delete question")
    }
}
