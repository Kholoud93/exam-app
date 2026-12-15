// Types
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
  questions: ManagedExamQuestion[]
}
