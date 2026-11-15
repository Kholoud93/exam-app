"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

import { RegisterEmailStep } from "@/components/auth/register/register-email-step"
import { RegisterOtpStep } from "@/components/auth/register/register-otp-step"
import { RegisterPasswordStep } from "@/components/auth/register/register-password-step"
import { RegisterProgress } from "@/components/auth/register/register-progress"
import { RegisterUserInfoStep } from "@/components/auth/register/register-user-info-step"

type RegisterStep = 1 | 2 | 3 | 4

export function RegisterForm() {
  const router = useRouter()
  const [step, setStep] = useState<RegisterStep>(1)
  const [email, setEmail] = useState("")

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
          onNext={() => {
            setStep(4)
          }}
        />
      ) : null}

      {step === 4 ? (
        <RegisterPasswordStep
          onNext={() => {
            router.push("/login")
          }}
        />
      ) : null}
    </div>
  )
}
