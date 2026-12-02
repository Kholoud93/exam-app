// Types
export type AnswerApi = {
  id: string
  text: string
  isCorrect?: boolean
}

export type QuestionExamSummary = {
  id: string
  title: string
}

export type QuestionApi = {
  id: string
  text: string
  examId: string
  immutable: boolean
  createdAt: string
  updatedAt: string
  answers: AnswerApi[]
  exam?: QuestionExamSummary | null
}

export type GetQuestionsByExamPayload = {
  questions: QuestionApi[]
}

export type GetQuestionsByExamResponse = {
  status: boolean
  code: number
  payload: GetQuestionsByExamPayload
}

export type GetQuestionByIdResponse = {
  status?: boolean
  code?: number
  question?: QuestionApi
  payload?: {
    question?: QuestionApi
  }
}

export type QuestionAnswerInput = {
  text: string
  isCorrect: boolean
}

export type CreateQuestionRequest = {
  text: string
  examId: string
  answers: QuestionAnswerInput[]
}

export type UpdateQuestionRequest = {
  text?: string
  answers?: QuestionAnswerInput[]
}

export type CreateQuestionResponse = {
  question?: QuestionApi
}

export type UpdateQuestionResponse = {
  question?: QuestionApi
}

export type DeleteQuestionResponse = {
  message?: string
}
