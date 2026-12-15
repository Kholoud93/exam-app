"use client"

import { useState } from "react"
import { CircleX, Eye, EyeOff } from "lucide-react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

import { Button } from "@/shared/components/ui/button"
import { Input } from "@/shared/components/ui/input"
import { changePassword } from "@/features/account/actions/account.actions"
import {
  changePasswordSchema,
  type ChangePasswordFormValues,
} from "@/features/account/schemas/account.schema"
import { unwrap } from "@/shared/lib/action-result"

// Component
export function AccountPasswordForm() {
  // State
  const [showCurrent, setShowCurrent] = useState(false)
  const [showNew, setShowNew] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)

  const form = useForm<ChangePasswordFormValues>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmNewPassword: "",
    },
  })

  // Handlers
  async function onSubmit(values: ChangePasswordFormValues) {
    setServerError(null)

    try {
      unwrap(
        await changePassword({
          currentPassword: values.currentPassword,
          newPassword: values.newPassword,
          confirmPassword: values.confirmNewPassword,
        })
      )

      form.reset()
    } catch (error: unknown) {
      setServerError(
        error instanceof Error ? error.message : "Something went wrong"
      )
    }
  }

  const isSubmitting = form.formState.isSubmitting

  // Render
  return (
    <form className="space-y-5" onSubmit={form.handleSubmit(onSubmit)} noValidate>
      <div className="space-y-2">
        <label
          htmlFor="current-password"
          className="text-sm font-medium text-foreground"
        >
          Current Password
        </label>
        <div className="relative">
          <Input
            id="current-password"
            type={showCurrent ? "text" : "password"}
            autoComplete="current-password"
            className="h-10 pe-10"
            aria-invalid={!!form.formState.errors.currentPassword}
            disabled={isSubmitting}
            {...form.register("currentPassword")}
          />
          <button
            type="button"
            className="absolute inset-y-0 end-0 flex items-center px-3 text-muted-foreground hover:text-foreground"
            aria-label={showCurrent ? "Hide password" : "Show password"}
            onClick={() => setShowCurrent((current) => !current)}
          >
            {showCurrent ? (
              <Eye className="size-4" aria-hidden="true" />
            ) : (
              <EyeOff className="size-4" aria-hidden="true" />
            )}
          </button>
        </div>
        {form.formState.errors.currentPassword ? (
          <p className="text-sm text-destructive">
            {form.formState.errors.currentPassword.message}
          </p>
        ) : null}
      </div>

      <div className="space-y-2">
        <label
          htmlFor="new-password"
          className="text-sm font-medium text-foreground"
        >
          New Password
        </label>
        <div className="relative">
          <Input
            id="new-password"
            type={showNew ? "text" : "password"}
            autoComplete="new-password"
            className="h-10 pe-10"
            aria-invalid={!!form.formState.errors.newPassword}
            disabled={isSubmitting}
            {...form.register("newPassword")}
          />
          <button
            type="button"
            className="absolute inset-y-0 end-0 flex items-center px-3 text-muted-foreground hover:text-foreground"
            aria-label={showNew ? "Hide password" : "Show password"}
            onClick={() => setShowNew((current) => !current)}
          >
            {showNew ? (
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
          htmlFor="confirm-new-password"
          className="text-sm font-medium text-foreground"
        >
          Confirm New Password
        </label>
        <div className="relative">
          <Input
            id="confirm-new-password"
            type={showConfirm ? "text" : "password"}
            autoComplete="new-password"
            className="h-10 pe-10"
            aria-invalid={!!form.formState.errors.confirmNewPassword}
            disabled={isSubmitting}
            {...form.register("confirmNewPassword")}
          />
          <button
            type="button"
            className="absolute inset-y-0 end-0 flex items-center px-3 text-muted-foreground hover:text-foreground"
            aria-label={showConfirm ? "Hide password" : "Show password"}
            onClick={() => setShowConfirm((current) => !current)}
          >
            {showConfirm ? (
              <Eye className="size-4" aria-hidden="true" />
            ) : (
              <EyeOff className="size-4" aria-hidden="true" />
            )}
          </button>
        </div>
        {form.formState.errors.confirmNewPassword ? (
          <p className="text-sm text-destructive">
            {form.formState.errors.confirmNewPassword.message}
          </p>
        ) : null}
      </div>

      {serverError ? (
        <div className="flex items-center gap-2 rounded-lg border border-destructive bg-destructive/10 px-3 py-2 text-sm text-destructive">
          <CircleX className="size-4 shrink-0" aria-hidden="true" />
          {serverError}
        </div>
      ) : null}

      <Button type="submit" size="lg" className="h-11 w-full" disabled={isSubmitting}>
        {isSubmitting ? "Updating..." : "Update Password"}
      </Button>
    </form>
  )
}
