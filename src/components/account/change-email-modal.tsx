"use client"

import { ChevronRight } from "lucide-react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

import { AccountModal } from "@/components/account/account-modal"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  changeEmailSchema,
  type ChangeEmailFormValues,
} from "@/features/account/schemas/account.schema"

type ChangeEmailModalProps = {
  onClose: () => void
  onNext: (email: string) => void
}

export function ChangeEmailModal({ onClose, onNext }: ChangeEmailModalProps) {
  const form = useForm<ChangeEmailFormValues>({
    resolver: zodResolver(changeEmailSchema),
    defaultValues: {
      email: "",
    },
  })

  function onSubmit(values: ChangeEmailFormValues) {
    onNext(values.email)
  }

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
            {...form.register("email")}
          />
          {form.formState.errors.email ? (
            <p className="text-sm text-destructive">
              {form.formState.errors.email.message}
            </p>
          ) : null}
        </div>

        <Button type="submit" size="lg" className="h-11 w-full">
          Next
          <ChevronRight data-icon="inline-end" className="size-4" />
        </Button>
      </form>
    </AccountModal>
  )
}
