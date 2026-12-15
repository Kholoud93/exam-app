"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

import { RegisterEmailStep } from "@/features/auth/components/register/register-email-step"
import { RegisterOtpStep } from "@/features/auth/components/register/register-otp-step"
import { RegisterPasswordStep } from "@/features/auth/components/register/register-password-step"
import { RegisterProgress } from "@/features/auth/components/register/register-progress"
import { RegisterUserInfoStep } from "@/features/auth/components/register/register-user-info-step"
import type {
  PasswordFormValues,
  UserInfoFormValues,
} from "@/features/auth/schemas/register.schema"
import { register } from "@/features/auth/actions/auth.actions"
import { unwrap } from "@/shared/lib/action-result"

// Types
type RegisterStep = 1 | 2 | 3 | 4

// Component
export function RegisterForm() {
  const router = useRouter()

  // State
  const [step, setStep] = useState<RegisterStep>(1)
  const [email, setEmail] = useState("")
  const [userInfo, setUserInfo] = useState<UserInfoFormValues | null>(null)
  const [password, setPassword] = useState<PasswordFormValues | null>(null)

  // Handlers
  async function handlePasswordSubmit(values: PasswordFormValues) {
    if (!userInfo) {
      throw new Error("User info is required")
    }

    setPassword(values)

    unwrap(
      await register({
        email,
        username: userInfo.username,
        firstName: userInfo.firstName,
        lastName: userInfo.lastName,
        phone: userInfo.phone,
        password: values.password,
        confirmPassword: values.confirmPassword,
      })
    )

    router.push("/login")
  }

  // Render
  return (
    <div className="w-full space-y-8">
      <RegisterProgress currentStep={step} />

      {step === 1 ? (
        <RegisterEmailStep
          onNext={(nextEmail) => {
            setEmail(nextEmail)
            setStep(2)
          }}
        />
      ) : null}

      {step === 2 ? (
        <RegisterOtpStep
          email={email}
          onEdit={() => setStep(1)}
          onVerify={() => {
            setStep(3)
          }}
        />
      ) : null}

      {step === 3 ? (
        <RegisterUserInfoStep
          onNext={(values) => {
            setUserInfo(values)
            setStep(4)
          }}
        />
      ) : null}

      {step === 4 ? (
        <RegisterPasswordStep onNext={handlePasswordSubmit} />
      ) : null}
    </div>
  )
}
