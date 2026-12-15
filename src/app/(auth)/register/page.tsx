import type { Metadata } from "next"

import { RegisterForm } from "@/features/auth/components/register/register-form"

// Metadata
export const metadata: Metadata = {
  title: "Register",
}

// Page
export default function RegisterPage() {
  return <RegisterForm />
}
