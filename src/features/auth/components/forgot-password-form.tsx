"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, ChevronRight } from "lucide-react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

import { Button } from "@/shared/components/ui/button"
import { Input } from "@/shared/components/ui/input"
import {
  forgotPasswordSchema,
  type ForgotPasswordFormValues,
} from "@/features/auth/schemas/forgot-password.schema"
import { forgotPassword } from "@/features/auth/actions/auth.actions"
import { unwrap } from "@/shared/lib/action-result"

// Types
type ForgotPasswordStep = "email" | "sent"

// Component
export function ForgotPasswordForm() {
  // State
  const [step, setStep] = useState<ForgotPasswordStep>("email")
  const [submittedEmail, setSubmittedEmail] = useState("")

  // Form setup
  const form = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  })

  // Handlers
  async function onSubmit(values: ForgotPasswordFormValues) {
    form.clearErrors("root.serverError")

    const appUrl = process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "")

    if (!appUrl) {
      form.setError("root.serverError", {
        type: "server",
        message: "App URL is not configured",
      })
      return
    }

    try {
      unwrap(
        await forgotPassword({
          email: values.email,
          redirectUrl: `${appUrl}/reset-password`,
        })
      )
      setSubmittedEmail(values.email)
      setStep("sent")
    } catch (error: unknown) {
      form.setError("root.serverError", {
        type: "server",
        message:
          error instanceof Error ? error.message : "Something went wrong",
      })
    }
  }

  const isSubmitting = form.formState.isSubmitting

  // Render
  if (step === "sent") {
    return (
      <div className="w-full space-y-8">
        <button
          type="button"
          onClick={() => setStep("email")}
          className="flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          aria-label="Go back"
        >
          <ArrowLeft className="size-5" aria-hidden="true" />
        </button>

        <div className="space-y-4">
          <h1 className="font-heading text-3xl font-bold tracking-tight text-foreground">
            Password Reset Sent
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground">
            We have sent a password reset link to:{" "}
            <span className="font-semibold text-primary">{submittedEmail}</span>
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Please check your inbox and follow the instructions to reset your
            password. If you don&apos;t see the email within a few minutes,
            check your spam or junk folder.
          </p>
        </div>

        <p className="text-center text-sm text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="font-semibold text-primary hover:underline"
          >
            Create yours
          </Link>
        </p>
      </div>
    )
  }

  return (
    <div className="w-full space-y-8">
      <div className="space-y-2">
        <h1 className="font-heading text-3xl font-bold tracking-tight text-foreground">
          Forgot Password
        </h1>
        <p className="text-sm text-muted-foreground">
          Don&apos;t worry, we will help you recover your account.
        </p>
      </div>

      <form className="space-y-5" onSubmit={form.handleSubmit(onSubmit)}>
        <div className="space-y-2">
          <label
            htmlFor="forgot-password-email"
            className="text-sm font-medium text-foreground"
          >
            Email
          </label>
          <Input
            id="forgot-password-email"
            type="email"
            autoComplete="email"
            placeholder="user@example.com"
            className={`h-10 ${form.formState.errors.email ? "border-destructive" : ""}`}
            aria-invalid={!!form.formState.errors.email}
            disabled={isSubmitting}
            {...form.register("email")}
          />
          {form.formState.errors.email ? (
            <p className="text-sm text-destructive">
              {form.formState.errors.email.message}
            </p>
          ) : null}
        </div>

        {form.formState.errors.root?.serverError ? (
          <p className="rounded-md border border-destructive bg-destructive/10 p-2 text-center text-sm text-destructive">
            {form.formState.errors.root.serverError.message}
          </p>
        ) : null}

        <Button
          type="submit"
          size="lg"
          className="h-10 w-full text-sm font-medium"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Sending..." : "Next"}
          {!isSubmitting ? (
            <ChevronRight data-icon="inline-end" className="size-4" />
          ) : null}
        </Button>
      </form>

      <p className="text-center text-sm text-muted-foreground">
        Don&apos;t have an account?{" "}
        <Link
          href="/register"
          className="font-semibold text-primary hover:underline"
        >
          Create yours
        </Link>
      </p>
    </div>
  )
}
