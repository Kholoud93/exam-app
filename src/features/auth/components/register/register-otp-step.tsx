"use client"

import {
  useRef,
  type ClipboardEvent,
  type KeyboardEvent,
} from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm, useWatch } from "react-hook-form"

import { Button } from "@/shared/components/ui/button"
import { Input } from "@/shared/components/ui/input"
import {
  otpSchema,
  type OtpFormValues,
} from "@/features/auth/schemas/register.schema"
import { confirmEmailVerification } from "@/features/auth/actions/auth.actions"
import { unwrap } from "@/shared/lib/action-result"

// Constants
const OTP_LENGTH = 6

// Props
type RegisterOtpStepProps = {
  email: string
  onEdit: () => void
  onVerify: () => void
}

// Component
export function RegisterOtpStep({
  email,
  onEdit,
  onVerify,
}: RegisterOtpStepProps) {
  // State
  const inputRefs = useRef<Array<HTMLInputElement | null>>([])

  // Form setup
  const form = useForm<OtpFormValues>({
    resolver: zodResolver(otpSchema),
    defaultValues: {
      code: "",
    },
  })

  const code = useWatch({ control: form.control, name: "code" }) ?? ""
  const isSubmitting = form.formState.isSubmitting

  // Helpers
  function focusInput(index: number) {
    inputRefs.current[index]?.focus()
  }

  function setCodeValue(nextCode: string) {
    form.setValue("code", nextCode.slice(0, OTP_LENGTH), {
      shouldValidate: true,
      shouldDirty: true,
    })
  }

  // Handlers
  function handleChange(index: number, value: string) {
    const digit = value.replace(/\D/g, "").slice(-1)
    const digits = Array.from({ length: OTP_LENGTH }, (_, i) => code[i] ?? "")

    digits[index] = digit
    setCodeValue(digits.join(""))

    if (digit && index < OTP_LENGTH - 1) {
      focusInput(index + 1)
    }
  }

  function handleKeyDown(index: number, event: KeyboardEvent<HTMLInputElement>) {
    if (event.key !== "Backspace") {
      return
    }

    event.preventDefault()

    const digits = Array.from({ length: OTP_LENGTH }, (_, i) => code[i] ?? "")

    if (digits[index]) {
      digits[index] = ""
      setCodeValue(digits.join(""))
      return
    }

    if (index > 0) {
      digits[index - 1] = ""
      setCodeValue(digits.join(""))
      focusInput(index - 1)
    }
  }

  function handlePaste(event: ClipboardEvent<HTMLInputElement>) {
    event.preventDefault()

    const pasted = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, OTP_LENGTH)

    if (!pasted) {
      return
    }

    setCodeValue(pasted)
    focusInput(Math.min(pasted.length, OTP_LENGTH - 1))
  }

  async function onSubmit(values: OtpFormValues) {
    form.clearErrors("root.serverError")

    try {
      unwrap(await confirmEmailVerification({ email, code: values.code }))
      onVerify()
    } catch (error: unknown) {
      form.setError("root.serverError", {
        type: "server",
        message:
          error instanceof Error ? error.message : "Something went wrong",
      })
    }
  }

  // Render
  return (
    <div className="w-full space-y-8">
      <div className="space-y-2">
        <h1 className="font-heading text-3xl font-bold tracking-tight text-foreground">
          Create Account
        </h1>
        <p className="text-lg font-semibold text-primary">Verify OTP</p>
      </div>

      <form className="space-y-6" onSubmit={form.handleSubmit(onSubmit)}>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Please enter the 6-digit code we have sent to:{" "}
          <span className="text-foreground">{email}</span>{" "}
          <button
            type="button"
            onClick={onEdit}
            className="font-semibold text-primary hover:underline"
            disabled={isSubmitting}
          >
            Edit
          </button>
        </p>

        <div className="flex justify-between gap-2 sm:gap-3">
          {Array.from({ length: OTP_LENGTH }, (_, index) => (
            <Input
              key={index}
              id={`register-otp-${index + 1}`}
              ref={(element) => {
                inputRefs.current[index] = element
              }}
              value={code[index] ?? ""}
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={1}
              aria-label={`Digit ${index + 1}`}
              aria-invalid={!!form.formState.errors.code}
              className="h-12 w-11 rounded-md px-0 text-center text-base sm:h-14 sm:w-12"
              disabled={isSubmitting}
              onChange={(event) => handleChange(index, event.target.value)}
              onKeyDown={(event) => handleKeyDown(index, event)}
              onPaste={handlePaste}
            />
          ))}
        </div>

        {form.formState.errors.code ? (
          <p className="text-center text-sm text-destructive">
            {form.formState.errors.code.message}
          </p>
        ) : null}

        {form.formState.errors.root?.serverError ? (
          <p className="text-center text-sm text-destructive">
            {form.formState.errors.root.serverError.message}
          </p>
        ) : null}

        <p className="text-center text-sm text-muted-foreground">
          You can request another code in: 60s
        </p>

        <Button
          type="submit"
          size="lg"
          className="h-10 w-full bg-primary/15 text-sm font-medium text-primary hover:bg-primary/25"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Verifying..." : "Verify Code"}
        </Button>
      </form>
    </div>
  )
}
