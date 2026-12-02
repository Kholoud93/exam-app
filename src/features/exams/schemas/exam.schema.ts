import { z } from "zod"

// Schema
export const examFormSchema = z.object({
  title: z.string().trim().min(1, { message: "Title is required" }),
  diplomaId: z.string().min(1, { message: "Diploma is required" }),
  description: z
    .string()
    .trim()
    .min(1, { message: "Description is required" }),
  durationMinutes: z
    .number({ message: "Duration is required" })
    .int({ message: "Duration must be a whole number" })
    .min(1, { message: "Duration must be at least 1 minute" }),
  imageSrc: z.string().optional(),
})

// Types
export type ExamFormValues = z.infer<typeof examFormSchema>
