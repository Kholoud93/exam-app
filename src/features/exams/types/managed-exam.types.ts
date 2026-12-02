// Types
export type ExamStatus = "published" | "unpublished"
export type ExamAvailability = "available" | "unavailable"

export type ManagedQuestionAnswer = {
  id: string
  body: string
  isCorrect: boolean
}

export type ManagedExamQuestion = {
  id: string
  title: string
  active: boolean
  answers: ManagedQuestionAnswer[]
}

export type ManagedExam = {
  id: string
  title: string
  description: string
  diplomaId: string
  diplomaTitle: string
  questionCount: number
  durationMinutes: number
  imageSrc: string
  status: ExamStatus
  availability: ExamAvailability
  createdAt: string
  questions: ManagedExamQuestion[]
}
