import { z } from "zod"

export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .min(1, { message: "Email is required" })
    .pipe(z.email({ message: "Invalid email address" })),
})

export type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>
