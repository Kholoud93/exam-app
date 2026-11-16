import { z } from "zod"

export const diplomaFormSchema = z.object({
  title: z.string().trim().min(1, { message: "Title is required" }),
  description: z
    .string()
    .trim()
    .min(1, { message: "Description is required" }),
  imageSrc: z.string().optional(),
})

export type DiplomaFormValues = z.infer<typeof diplomaFormSchema>
