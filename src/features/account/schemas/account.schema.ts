import { z } from "zod"

// Schema
export const accountProfileSchema = z.object({
  firstName: z.string().trim().min(1, { message: "First name is required" }),
  lastName: z.string().trim().min(1, { message: "Last name is required" }),
  username: z.string().trim().min(1, { message: "Username is required" }),
  email: z
    .string()
    .min(1, { message: "Email is required" })
    .pipe(z.email({ message: "Invalid email address" })),
  phone: z
    .string()
    .trim()
    .min(1, { message: "Phone is required" })
    .regex(/^\d{11}$/, { message: "Phone must be 11 digits" }),
})

// Types
export type AccountProfileFormValues = z.infer<typeof accountProfileSchema>

// Schema
export const changeEmailSchema = z.object({
  email: z
    .string()
    .min(1, { message: "Email is required" })
    .pipe(z.email({ message: "Invalid email address" })),
})

// Types
export type ChangeEmailFormValues = z.infer<typeof changeEmailSchema>

// Schema
export const changeEmailOtpSchema = z.object({
  code: z
    .string()
    .min(1, { message: "Code is required" })
    .length(6, { message: "Code must be 6 digits" })
    .regex(/^\d{6}$/, { message: "Code must contain only numbers" }),
})

// Types
export type ChangeEmailOtpFormValues = z.infer<typeof changeEmailOtpSchema>

// Constants
const PASSWORD_PATTERN =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/

// Schema
export const changePasswordSchema = z
  .object({
    currentPassword: z
      .string()
      .min(1, { message: "Current password is required" }),
    newPassword: z
      .string()
      .min(1, { message: "New password is required" })
      .regex(PASSWORD_PATTERN, {
        message:
          "Password must contain at least 8 characters, uppercase, lowercase, number and special character",
      }),
    confirmNewPassword: z
      .string()
      .min(1, { message: "Confirm password is required" }),
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    message: "Passwords do not match",
    path: ["confirmNewPassword"],
  })

// Types
export type ChangePasswordFormValues = z.infer<typeof changePasswordSchema>
