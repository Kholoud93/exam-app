"use client"

import { useState } from "react"

import { RegisterEmailStep } from "@/components/auth/register/register-email-step"
import { RegisterOtpStep } from "@/components/auth/register/register-otp-step"
import { RegisterPasswordStep } from "@/components/auth/register/register-password-step"
import { RegisterProgress } from "@/components/auth/register/register-progress"
import { RegisterUserInfoStep } from "@/components/auth/register/register-user-info-step"
import { UserInfoFormValues } from "@/features/auth/schemas/register.schema"
type RegisterStep = 1 | 2 | 3 | 4

export function RegisterForm() {
  const [step, setStep] = useState<RegisterStep>(1)
  const [email, setEmail] = useState<string>("")

  const [userInfo, setUserInfo] = useState<UserInfoFormValues | null>(null)
  console.log("User Info:", userInfo)
  return (
    <div className="w-full space-y-8">
      <RegisterProgress currentStep={step} />

      {step === 1 ? <RegisterEmailStep onNext={(email) => { setEmail(email); setStep(2) }} /> : null}

      {step === 2 ? (
        <RegisterOtpStep
          email={email}
          onEdit={() => setStep(1)}
          onVerify={() => { setStep(3) }}
        />
) : null}
      {step === 3 ? (
        <RegisterUserInfoStep onNext={(userInfo) => { setUserInfo(userInfo); setStep(4) }} />
      ) : null}

      {step === 4 ? <RegisterPasswordStep /> : null}
    </div>
  )
}
