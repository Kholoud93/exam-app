import { z } from "zod"

// Schema
export const diplomaFormSchema = z.object({
  title: z.string().trim().min(1, { message: "Title is required" }),
  description: z
    .string()
    .trim()
    .min(1, { message: "Description is required" }),
  imageSrc: z.string().optional(),
})

// Types
export type DiplomaFormValues = z.infer<typeof diplomaFormSchema>
