import type { ExamApi } from "@/features/exams/types/exam.types"
import type {
  ManagedExam,
  ManagedExamQuestion,
} from "@/features/exams/types/managed-exam.types"
import type { QuestionApi } from "@/features/exams/types/question.types"

// API question -> what the admin question pages render.
export function toManagedExamQuestion(
  question: QuestionApi
): ManagedExamQuestion {
  return {
    id: question.id,
    title: question.text,
    active: true,
    answers: (question.answers ?? []).map((answer) => ({
      id: answer.id,
      body: answer.text,
      isCorrect: answer.isCorrect ?? false,
    })),
  }
}

// API exam -> what the admin exam pages render. Only the detail page shows the
// exam's questions; the other pages pass none.
export function toManagedExam(
  exam: ExamApi,
  questions: QuestionApi[] = []
): ManagedExam {
  return {
    id: exam.id,
    title: exam.title,
    description: exam.description ?? "",
    diplomaId: exam.diplomaId,
    diplomaTitle: exam.diploma?.title ?? "",
    questionCount: exam.questionsCount,
    durationMinutes: exam.duration,
    imageSrc: exam.image ?? "",
    questions: questions.map(toManagedExamQuestion),
  }
}
