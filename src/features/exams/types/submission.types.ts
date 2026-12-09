// Types
export type SubmissionExamSummary = {
  id: string
  title: string
  duration: number
}

export type ExamSubmissionApi = {
  id: string
  userId: string
  examId: string
  examTitle?: string | null
  exam?: SubmissionExamSummary | null
  score: number | null
  totalQuestions: number
  correctAnswers: number
  wrongAnswers: number
  startedAt: string
  submittedAt: string
  createdAt: string
  updatedAt: string
}

export type SubmissionAnswerRef = {
  id?: string
  text?: string
}

export type SubmissionAnalyticsItem = {
  questionId: string
  questionText: string
  selectedAnswer: SubmissionAnswerRef | null
  isCorrect: boolean
  correctAnswer: SubmissionAnswerRef | null
}

export type SubmitExamAnswerInput = {
  questionId: string
  answerId: string
}

export type SubmitExamRequest = {
  examId: string
  answers?: SubmitExamAnswerInput[]
  startedAt?: string
}

export type SubmitExamPayload = {
  submission: ExamSubmissionApi
  analytics: SubmissionAnalyticsItem[]
}

export type SubmitExamResponse = {
  status: boolean
  code: number
  payload: SubmitExamPayload
}

export type GetSubmissionsPayload = {
  data: ExamSubmissionApi[]
  metadata: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export type GetSubmissionsResponse = {
  status: boolean
  code: number
  payload: GetSubmissionsPayload
}

export type GetSubmissionByIdPayload = {
  submission: ExamSubmissionApi
  analytics: SubmissionAnalyticsItem[]
}

export type GetSubmissionByIdResponse = {
  status: boolean
  code: number
  payload: GetSubmissionByIdPayload
}
