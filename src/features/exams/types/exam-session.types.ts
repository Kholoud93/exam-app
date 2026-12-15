// Types
// What the student pages (exam list, quiz, results) show about an exam.
// Built from the API's ExamApi by toExamData.
export type ExamData = {
  id: string
  title: string
  description: string
  questionCount: number
  durationMinutes: number
  imageSrc: string | null
  truncateDescription: boolean
}

export type ExamQuestionOption = {
  id: string
  text: string
}

export type ExamQuestion = {
  id: string
  prompt: string
  options: ExamQuestionOption[]
}

export type ExamAnswers = Record<string, string>

export type ExamSessionResult = {
  examId: string
  diplomaId: string
  answers: ExamAnswers
  completedAt: string
}
