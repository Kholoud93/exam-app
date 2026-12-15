import type { ExamApi } from "@/features/exams/types/exam.types"
import type { ExamData } from "@/features/exams/types/exam-session.types"

// API exam -> what the student pages render.
export function toExamData(exam: ExamApi): ExamData {
  return {
    id: exam.id,
    title: exam.title,
    description: exam.description ?? "",
    questionCount: exam.questionsCount,
    durationMinutes: exam.duration,
    imageSrc: exam.image,
    truncateDescription: true,
  }
}
