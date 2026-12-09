"use client"

import {
  useRef,
  type ClipboardEvent,
  type KeyboardEvent,
} from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm, useWatch } from "react-hook-form"

import { AccountModal } from "@/features/account/components/account-modal"
import { Button } from "@/shared/components/ui/button"
import { Input } from "@/shared/components/ui/input"
import { confirmEmailChange } from "@/features/account/actions/account.actions"
import {
  changeEmailOtpSchema,
  type ChangeEmailOtpFormValues,
} from "@/features/account/schemas/account.schema"
import { setAuthUser } from "@/features/auth/utils/token-storage"

// Constants
const OTP_LENGTH = 6

// Props
type ChangeEmailOtpModalProps = {
  email: string
  onClose: () => void
  onEdit: () => void
  onVerified: () => void
}

// Component
export function ChangeEmailOtpModal({
  email,
  onClose,
  onEdit,
  onVerified,
}: ChangeEmailOtpModalProps) {
  // State
  const inputRefs = useRef<Array<HTMLInputElement | null>>([])

  const form = useForm<ChangeEmailOtpFormValues>({
    resolver: zodResolver(changeEmailOtpSchema),
    defaultValues: {
      code: "",
    },
  })

  const code = useWatch({ control: form.control, name: "code" }) ?? ""

  // Handlers
  function focusInput(index: number) {
    inputRefs.current[index]?.focus()
  }

  function setCodeValue(nextCode: string) {
    form.setValue("code", nextCode.slice(0, OTP_LENGTH), {
      shouldValidate: true,
      shouldDirty: true,
    })
  }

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

  async function onSubmit(values: ChangeEmailOtpFormValues) {
    form.clearErrors("root.serverError")

    try {
      const response = await confirmEmailChange({
        code: values.code,
      })

      setAuthUser({
        ...response.user,
        email: response.user.email ?? "",
        phone: response.user.phone ?? "",
        profilePhoto: response.user.profilePhoto ?? "",
      })

      onVerified()
    } catch (error: unknown) {
      form.setError("root.serverError", {
        type: "server",
        message: error instanceof Error ? error.message : "Something went wrong",
      })
    }
  }

  const isSubmitting = form.formState.isSubmitting

  // Render
  return (
    <AccountModal title="Change Email" subtitle="Verify OTP" onClose={onClose}>
      <form className="space-y-5" onSubmit={form.handleSubmit(onSubmit)} noValidate>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Please enter the 6-digits code we have sent to:{" "}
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

        <div className="flex justify-between gap-2">
          {Array.from({ length: OTP_LENGTH }, (_, index) => (
            <Input
              key={index}
              ref={(element) => {
                inputRefs.current[index] = element
              }}
              value={code[index] ?? ""}
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={1}
              aria-label={`Digit ${index + 1}`}
              className="h-12 w-11 rounded-md px-0 text-center text-base"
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
          <p className="rounded-md border border-destructive bg-destructive/10 p-2 text-center text-sm text-destructive">
            {form.formState.errors.root.serverError.message}
          </p>
        ) : null}

        <p className="text-center text-sm text-muted-foreground">
          You can request another code in: 60s
        </p>

        <Button type="submit" size="lg" className="h-11 w-full" disabled={isSubmitting}>
          {isSubmitting ? "Verifying..." : "Verify Code"}
        </Button>
      </form>
    </AccountModal>
  )
}
