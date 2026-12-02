import { z } from "zod"

// Schema
export const loginSchema = z.object({
  username: z.string().min(1, { message: "Username is required" }),
  password: z.string().min(1, { message: "Password is required" }),
})

// Types
export type LoginFormValues = z.infer<typeof loginSchema>
