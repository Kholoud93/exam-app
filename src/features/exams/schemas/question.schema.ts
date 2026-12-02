import { z } from "zod"

// Schema
export const questionAnswerSchema = z.object({
  id: z.string(),
  body: z.string().trim().min(1, { message: "Answer is required" }),
  isCorrect: z.boolean(),
})

export const questionFormSchema = z
  .object({
    examId: z.string().min(1, { message: "Exam is required" }),
    title: z.string().trim().min(1, { message: "Question is required" }),
    answers: z
      .array(questionAnswerSchema)
      .min(2, { message: "Add at least 2 answers" }),
  })
  .refine((data) => data.answers.some((answer) => answer.isCorrect), {
    message: "Mark one correct answer",
    path: ["answers"],
  })

// Types
export type QuestionFormValues = z.infer<typeof questionFormSchema>
