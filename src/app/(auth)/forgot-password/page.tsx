import type { Metadata } from "next"

import { ForgotPasswordForm } from "@/features/auth/components/forgot-password-form"

// Metadata
export const metadata: Metadata = {
  title: "Forgot Password",
}

// Page
export default function ForgotPasswordPage() {
  return <ForgotPasswordForm />
}
