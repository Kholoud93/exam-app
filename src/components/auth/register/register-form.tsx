"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

import { RegisterEmailStep } from "@/components/auth/register/register-email-step"
import { RegisterOtpStep } from "@/components/auth/register/register-otp-step"
import { RegisterPasswordStep } from "@/components/auth/register/register-password-step"
import { RegisterProgress } from "@/components/auth/register/register-progress"
import { RegisterUserInfoStep } from "@/components/auth/register/register-user-info-step"
import type {
  PasswordFormValues,
  UserInfoFormValues,
} from "@/features/auth/schemas/register.schema"
import { register } from "@/features/auth/services/auth.service"

type RegisterStep = 1 | 2 | 3 | 4

export function RegisterForm() {
  const router = useRouter()
  const [step, setStep] = useState<RegisterStep>(1)
  const [email, setEmail] = useState("")
  const [userInfo, setUserInfo] = useState<UserInfoFormValues | null>(null)
  const [password, setPassword] = useState<PasswordFormValues | null>(null)
  const [isRegistering, setIsRegistering] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  async function handlePasswordSubmit(values: PasswordFormValues) {
    if (!userInfo || isRegistering) {
      return
    }

    setPassword(values)
    setSubmitError(null)
    setIsRegistering(true)

    try {
      await register({
        email,
        username: userInfo.username,
        firstName: userInfo.firstName,
        lastName: userInfo.lastName,
        phone: userInfo.phone,
        password: values.password,
        confirmPassword: values.confirmPassword,
      })
      router.push("/login")
    } catch (error: unknown) {
      setSubmitError(
        error instanceof Error ? error.message : "Something went wrong"
      )
    } finally {
      setIsRegistering(false)
    }
  }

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
        <div className="space-y-4">
          <RegisterPasswordStep onNext={handlePasswordSubmit} />
          {isRegistering ? (
            <p className="text-center text-sm text-muted-foreground">
              Creating account...
            </p>
          ) : null}
          {submitError ? (
            <p className="rounded-md border border-destructive bg-destructive/10 p-2 text-center text-sm text-destructive">
              {submitError}
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
