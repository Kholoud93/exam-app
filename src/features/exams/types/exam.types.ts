// Types
export type ExamDiplomaSummary = {
  id: string
  title: string
}

export type ExamApi = {
  id: string
  title: string
  description: string | null
  image: string | null
  duration: number
  questionsCount: number
  diplomaId: string
  diploma?: ExamDiplomaSummary | null
  immutable: boolean
  createdAt: string
  updatedAt: string
}

export type PaginationMetadata = {
  page: number
  limit: number
  total: number
  totalPages: number
}

export type GetExamsPayload = {
  data: ExamApi[]
  metadata: PaginationMetadata
}

export type GetExamsResponse = {
  status: boolean
  code: number
  payload: GetExamsPayload
}

export type GetExamByIdResponse = {
  status?: boolean
  code?: number
  exam?: ExamApi
  payload?: {
    exam?: ExamApi
  }
}

export type CreateExamRequest = {
  title: string
  duration: number
  diplomaId: string
  description?: string
  image?: string
}

export type UpdateExamRequest = {
  title?: string
  description?: string
  image?: string
  duration?: number
  diplomaId?: string
}

export type CreateExamResponse = {
  exam?: ExamApi
}

export type UpdateExamResponse = {
  exam?: ExamApi
}

export type DeleteExamResponse = {
  message?: string
}
