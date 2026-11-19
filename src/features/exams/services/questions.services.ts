"use server"

import { cookies } from "next/headers"
import { isAxiosError } from "axios"

import { AUTH_COOKIE_NAME } from "@/features/auth/utils/auth-cookie"
import { axiosInstance } from "@/lib/axios"

import type {
    GetQuestionsByExamPayload,
    GetQuestionsByExamResponse,
    QuestionApi,
} from "../types/question.types"

async function getAccessToken() {
    const cookieStore = await cookies()
    const token = cookieStore.get(AUTH_COOKIE_NAME)?.value

    if (!token) {
        throw new Error("Unauthorized")
    }

    return token
}

type GetQuestionsByExamParams = {
    search?: string
    sortBy?: "title" | "createdAt"
    sortOrder?: "asc" | "desc"
}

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