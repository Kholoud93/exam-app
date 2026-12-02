import { z } from "zod"

// Email schema
export const registerSchema = z.object({
  email: z
    .string()
    .min(1, { message: "Email is required" })
    .pipe(z.email({ message: "Invalid email address" })),
})

export type RegisterEmailFormValues = z.infer<typeof registerSchema>

// OTP schema
export const otpSchema = z.object({
  code: z
    .string()
    .min(1, { message: "Code is required" })
    .length(6, { message: "Code must be 6 digits" })
    .regex(/^\d{6}$/, { message: "Code must contain only numbers" }),
})

export type OtpFormValues = z.infer<typeof otpSchema>

// User info schema
export const userInfoSchema = z.object({
  firstName: z.string().trim().min(1, { message: "First name is required" }),
  lastName: z.string().trim().min(1, { message: "Last name is required" }),
  username: z.string().trim().min(1, { message: "Username is required" }),
  phone: z
    .string()
    .trim()
    .min(1, { message: "Phone is required" })
    .regex(/^\d{11}$/, { message: "Phone must be 11 digits" }),
})

export type UserInfoFormValues = z.infer<typeof userInfoSchema>

// Password schema
const PASSWORD_PATTERN =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/

export const passwordSchema = z
  .object({
    password: z
      .string()
      .min(1, { message: "Password is required" })
      .regex(PASSWORD_PATTERN, {
        message:
          "Password must contain at least 8 characters, uppercase, lowercase, number and special character",
      }),
    confirmPassword: z
      .string()
      .min(1, { message: "Confirm password is required" }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  })

export type PasswordFormValues = z.infer<typeof passwordSchema>
