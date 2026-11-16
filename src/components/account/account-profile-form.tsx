"use client"

import { ChevronDown, BadgeCheck } from "lucide-react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  accountProfileSchema,
  type AccountProfileFormValues,
} from "@/features/account/schemas/account.schema"

type AccountProfileFormProps = {
  onChangeEmail: () => void
  onDeleteAccount: () => void
}

export function AccountProfileForm({
  onChangeEmail,
  onDeleteAccount,
}: AccountProfileFormProps) {
  const form = useForm<AccountProfileFormValues>({
    resolver: zodResolver(accountProfileSchema),
    defaultValues: {
      firstName: "Ahmed",
      lastName: "Abdullah",
      username: "user123",
      email: "user@example.com",
      phone: "1012345678",
    },
  })

  function onSubmit() {
    return
  }

  return (
    <form className="space-y-5" onSubmit={form.handleSubmit(onSubmit)} noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <label
            htmlFor="account-first-name"
            className="text-sm font-medium text-foreground"
          >
            First name
          </label>
          <Input
            id="account-first-name"
            className="h-10"
            aria-invalid={!!form.formState.errors.firstName}
            {...form.register("firstName")}
          />
          {form.formState.errors.firstName ? (
            <p className="text-sm text-destructive">
              {form.formState.errors.firstName.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="account-last-name"
            className="text-sm font-medium text-foreground"
          >
            Last name
          </label>
          <Input
            id="account-last-name"
            className="h-10"
            aria-invalid={!!form.formState.errors.lastName}
            {...form.register("lastName")}
          />
          {form.formState.errors.lastName ? (
            <p className="text-sm text-destructive">
              {form.formState.errors.lastName.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="account-username"
          className="text-sm font-medium text-foreground"
        >
          Username
        </label>
        <div className="relative">
          <Input
            id="account-username"
            className="h-10 pe-10"
            aria-invalid={!!form.formState.errors.username}
            {...form.register("username")}
          />
          <BadgeCheck
            className="pointer-events-none absolute inset-y-0 end-3 my-auto size-4 text-amber-500"
            aria-hidden="true"
          />
        </div>
        {form.formState.errors.username ? (
          <p className="text-sm text-destructive">
            {form.formState.errors.username.message}
          </p>
        ) : null}
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="account-email"
            className="text-sm font-medium text-foreground"
          >
            Email
          </label>
          <button
            type="button"
            onClick={onChangeEmail}
            className="text-sm font-semibold text-primary hover:underline"
          >
            Change
          </button>
        </div>
        <div className="relative">
          <Input
            id="account-email"
            type="email"
            className="h-10 pe-10"
            aria-invalid={!!form.formState.errors.email}
            {...form.register("email")}
          />
          <BadgeCheck
            className="pointer-events-none absolute inset-y-0 end-3 my-auto size-4 text-amber-500"
            aria-hidden="true"
          />
        </div>
        {form.formState.errors.email ? (
          <p className="text-sm text-destructive">
            {form.formState.errors.email.message}
          </p>
        ) : null}
      </div>

      <div className="space-y-2">
        <label
          htmlFor="account-phone"
          className="text-sm font-medium text-foreground"
        >
          Phone
        </label>
        <div className="flex h-10 overflow-hidden rounded-lg border border-input">
          <div className="flex shrink-0 items-center gap-1.5 border-e border-input bg-muted/40 px-3 text-sm text-foreground">
            <span aria-hidden="true">🇪🇬</span>
            <span>+20</span>
            <ChevronDown
              className="size-3.5 text-muted-foreground"
              aria-hidden="true"
            />
          </div>
          <Input
            id="account-phone"
            type="tel"
            className="h-full rounded-none border-0 focus-visible:ring-0"
            aria-invalid={!!form.formState.errors.phone}
            {...form.register("phone")}
          />
        </div>
        {form.formState.errors.phone ? (
          <p className="text-sm text-destructive">
            {form.formState.errors.phone.message}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <Button
          type="button"
          variant="destructive"
          className="w-full bg-destructive/10 text-destructive hover:bg-destructive/15 sm:w-auto"
          onClick={onDeleteAccount}
        >
          Delete My Account
        </Button>
        <Button type="submit" className="w-full min-w-36 sm:w-auto">
          Save Changes
        </Button>
      </div>
    </form>
  )
}
