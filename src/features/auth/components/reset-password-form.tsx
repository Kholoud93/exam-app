"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Eye, EyeOff } from "lucide-react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

import { Button, buttonVariants } from "@/shared/components/ui/button"
import { Input } from "@/shared/components/ui/input"
import { cn } from "@/lib/utils"
import {
  resetPasswordSchema,
  type ResetPasswordFormValues,
} from "@/features/auth/schemas/reset-password.schema"
import { resetPassword } from "@/features/auth/actions/auth.actions"
import { unwrap } from "@/shared/lib/action-result"

// Props
type ResetPasswordFormProps = {
  token: string
}

// Component
export function ResetPasswordForm({ token }: ResetPasswordFormProps) {
  const router = useRouter()

  // State
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  // Form setup
  const form = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      newPassword: "",
      confirmPassword: "",
    },
  })

  // Handlers
  async function onSubmit(values: ResetPasswordFormValues) {
    form.clearErrors("root.serverError")

    try {
      unwrap(
        await resetPassword({
          token,
          newPassword: values.newPassword,
          confirmPassword: values.confirmPassword,
        })
      )
      router.push("/login")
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
  if (!token) {
    return (
      <div className="w-full space-y-8">
        <div className="space-y-2">
          <h1 className="font-heading text-3xl font-bold tracking-tight text-foreground">
            Create a New Password
          </h1>
          <p className="text-sm text-muted-foreground">
            This reset link is invalid or missing. Request a new password reset
            link to continue.
          </p>
        </div>

        <Link
          href="/forgot-password"
          className={cn(
            buttonVariants({ size: "lg" }),
            "h-10 w-full text-sm font-medium"
          )}
        >
          Forgot Password
        </Link>
      </div>
    )
  }

  return (
    <div className="w-full space-y-8">
      <div className="space-y-2">
        <h1 className="font-heading text-3xl font-bold tracking-tight text-foreground">
          Create a New Password
        </h1>
        <p className="text-sm text-muted-foreground">
          Create a new strong password for your account.
        </p>
      </div>

      <form
        className="space-y-5"
        noValidate
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <div className="space-y-2">
          <label
            htmlFor="reset-new-password"
            className="text-sm font-medium text-foreground"
          >
            New Password
          </label>
          <div className="relative">
            <Input
              id="reset-new-password"
              type={showNewPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="••••••••"
              className={`h-10 pe-10 ${form.formState.errors.newPassword ? "border-destructive" : ""}`}
              aria-invalid={!!form.formState.errors.newPassword}
              disabled={isSubmitting}
              {...form.register("newPassword")}
            />
            <button
              type="button"
              onClick={() => setShowNewPassword((current) => !current)}
              className="absolute inset-y-0 end-0 flex items-center px-3 text-muted-foreground transition-colors hover:text-foreground disabled:pointer-events-none disabled:opacity-50"
              aria-label={showNewPassword ? "Hide password" : "Show password"}
              disabled={isSubmitting}
            >
              {showNewPassword ? (
                <Eye className="size-4" aria-hidden="true" />
              ) : (
                <EyeOff className="size-4" aria-hidden="true" />
              )}
            </button>
          </div>
          {form.formState.errors.newPassword ? (
            <p className="text-sm text-destructive">
              {form.formState.errors.newPassword.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="reset-confirm-password"
            className="text-sm font-medium text-foreground"
          >
            Confirm New Password
          </label>
          <div className="relative">
            <Input
              id="reset-confirm-password"
              type={showConfirmPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="••••••••"
              className={`h-10 pe-10 ${form.formState.errors.confirmPassword ? "border-destructive" : ""}`}
              aria-invalid={!!form.formState.errors.confirmPassword}
              disabled={isSubmitting}
              {...form.register("confirmPassword")}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword((current) => !current)}
              className="absolute inset-y-0 end-0 flex items-center px-3 text-muted-foreground transition-colors hover:text-foreground disabled:pointer-events-none disabled:opacity-50"
              aria-label={
                showConfirmPassword ? "Hide password" : "Show password"
              }
              disabled={isSubmitting}
            >
              {showConfirmPassword ? (
                <Eye className="size-4" aria-hidden="true" />
              ) : (
                <EyeOff className="size-4" aria-hidden="true" />
              )}
            </button>
          </div>
          {form.formState.errors.confirmPassword ? (
            <p className="text-sm text-destructive">
              {form.formState.errors.confirmPassword.message}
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
          {isSubmitting ? "Resetting..." : "Reset Password"}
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
