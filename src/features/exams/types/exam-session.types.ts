// Types
export type ExamQuestionOption = {
  id: string
  text: string
}

export type ExamQuestion = {
  id: string
  prompt: string
  options: ExamQuestionOption[]
  correctOptionId: string
}

export type ExamAnswers = Record<string, string>

export type ExamSessionResult = {
  examId: string
  diplomaId: string
  answers: ExamAnswers
  completedAt: string
}
