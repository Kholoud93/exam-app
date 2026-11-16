import type {
  ExamAnswers,
  ExamQuestion,
} from "@/features/exams/types/exam-session.types"

export type ExamScore = {
  correct: number
  incorrect: number
  total: number
}

export function scoreExam(
  questions: ExamQuestion[],
  answers: ExamAnswers
): ExamScore {
  let correct = 0

  for (const question of questions) {
    if (answers[question.id] === question.correctOptionId) {
      correct += 1
    }
  }

  const total = questions.length
  const incorrect = total - correct

  return { correct, incorrect, total }
}
