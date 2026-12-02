import { z } from "zod"

// Schema
export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .min(1, { message: "Email is required" })
    .pipe(z.email({ message: "Invalid email address" })),
})

// Types
export type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>
