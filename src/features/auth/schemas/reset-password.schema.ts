import { z } from "zod"

// Constants
const PASSWORD_PATTERN =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/

// Schema
export const resetPasswordSchema = z
  .object({
    newPassword: z
      .string()
      .min(1, { message: "New password is required" })
      .regex(PASSWORD_PATTERN, {
        message:
          "Password must contain at least 8 characters, uppercase, lowercase, number and special character",
      }),
    confirmPassword: z
      .string()
      .min(1, { message: "Confirm password is required" }),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  })

// Types
export type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>
