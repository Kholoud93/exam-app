"use client"

import { useState } from "react"

import { RegisterEmailStep } from "@/components/auth/register/register-email-step"
import { RegisterOtpStep } from "@/components/auth/register/register-otp-step"
import { RegisterPasswordStep } from "@/components/auth/register/register-password-step"
import { RegisterProgress } from "@/components/auth/register/register-progress"
import { RegisterUserInfoStep } from "@/components/auth/register/register-user-info-step"

type RegisterStep = 1 | 2 | 3 | 4

export function RegisterForm() {
  const [step, setStep] = useState<RegisterStep>(1)
  console.log("Current step:", step)
  return (
    <div className="w-full space-y-8">
      <RegisterProgress currentStep={step} />

      {step === 1 ? <RegisterEmailStep onNext={() => setStep(2)} /> : null}

      {step === 2 ? (
        <RegisterOtpStep
          onEdit={() => setStep(1)}
          onVerify={() => { }}
        />
) : null}
      {step === 3 ? (
        <RegisterUserInfoStep onNext={() => setStep(4)} />
      ) : null}

      {step === 4 ? <RegisterPasswordStep /> : null}
    </div>
  )
}
