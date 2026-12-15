import type { Metadata } from "next"

import { LoginForm } from "@/features/auth/components/login-form"

// Metadata
export const metadata: Metadata = {
  title: "Login",
}

// Page
export default function LoginPage() {
  return <LoginForm />
}
