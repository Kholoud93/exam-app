"use client"

import { ChevronRight } from "lucide-react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

import { AccountModal } from "@/features/account/components/account-modal"
import { Button } from "@/shared/components/ui/button"
import { Input } from "@/shared/components/ui/input"
import { requestEmailChange } from "@/features/account/actions/account.actions"
import {
  changeEmailSchema,
  type ChangeEmailFormValues,
} from "@/features/account/schemas/account.schema"
import { unwrap } from "@/shared/lib/action-result"

// Props
type ChangeEmailModalProps = {
  onClose: () => void
  onNext: (email: string) => void
}

// Component
export function ChangeEmailModal({ onClose, onNext }: ChangeEmailModalProps) {
  const form = useForm<ChangeEmailFormValues>({
    resolver: zodResolver(changeEmailSchema),
    defaultValues: {
      email: "",
    },
  })

  // Handlers
  async function onSubmit(values: ChangeEmailFormValues) {
    form.clearErrors("root.serverError")

    try {
      unwrap(
        await requestEmailChange({
          newEmail: values.email,
        })
      )
      onNext(values.email)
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
    <AccountModal
      title="Change Email"
      subtitle="Enter your new email"
      onClose={onClose}
    >
      <form className="space-y-5" onSubmit={form.handleSubmit(onSubmit)} noValidate>
        <div className="space-y-2">
          <label
            htmlFor="change-email"
            className="text-sm font-medium text-foreground"
          >
            Email
          </label>
          <Input
            id="change-email"
            type="email"
            placeholder="user@example.com"
            className="h-10"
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

        <Button type="submit" size="lg" className="h-11 w-full" disabled={isSubmitting}>
          {isSubmitting ? "Sending..." : "Next"}
          {!isSubmitting ? (
            <ChevronRight data-icon="inline-end" className="size-4" />
          ) : null}
        </Button>
      </form>
    </AccountModal>
  )
}
