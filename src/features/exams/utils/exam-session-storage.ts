import type { ExamSessionResult } from "@/features/exams/types/exam-session.types"

// Constants
const STORAGE_KEY = "exam-app:last-session-result"

// Helpers
export function saveExamSessionResult(result: ExamSessionResult) {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(result))
}

export function readExamSessionResult(): ExamSessionResult | null {
  const raw = sessionStorage.getItem(STORAGE_KEY)

  if (!raw) {
    return null
  }

  try {
    return JSON.parse(raw) as ExamSessionResult
  } catch {
    return null
  }
}

export function clearExamSessionResult() {
  sessionStorage.removeItem(STORAGE_KEY)
}
