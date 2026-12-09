"use client"

import { useEffect, useState } from "react"
import { ChevronDown, BadgeCheck } from "lucide-react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

import { Button } from "@/shared/components/ui/button"
import { Input } from "@/shared/components/ui/input"
import { getProfile } from "@/features/account/api/account.queries"
import { updateProfile } from "@/features/account/actions/account.actions"
import {
  accountProfileSchema,
  type AccountProfileFormValues,
} from "@/features/account/schemas/account.schema"
import { setAuthUser } from "@/features/auth/utils/token-storage"

// Helpers
function toLocalEgyptianPhone(phone: string) {
  const digits = phone.replace(/\D/g, "")

  if (digits.startsWith("20") && digits.length === 12) {
    return `0${digits.slice(2)}`
  }

  if (digits.length === 10 && digits.startsWith("1")) {
    return `0${digits}`
  }

  return digits
}

// Props
type AccountProfileFormProps = {
  onChangeEmail: () => void
  onDeleteAccount: () => void
}

// Component
export function AccountProfileForm({
  onChangeEmail,
  onDeleteAccount,
}: AccountProfileFormProps) {
  // State
  const [isLoading, setIsLoading] = useState(true)

  const form = useForm<AccountProfileFormValues>({
    resolver: zodResolver(accountProfileSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      username: "",
      email: "",
      phone: "",
    },
  })

  // Effects
  useEffect(() => {
    let isActive = true

    async function loadProfile() {
      try {
        const user = await getProfile()

        if (!isActive) {
          return
        }

        form.reset({
          firstName: user.firstName ?? "",
          lastName: user.lastName ?? "",
          username: user.username ?? "",
          email: user.email ?? "",
          phone: toLocalEgyptianPhone(user.phone ?? ""),
        })
      } catch (error: unknown) {
        if (!isActive) {
          return
        }

        form.setError("root.serverError", {
          type: "server",
          message:
            error instanceof Error ? error.message : "Something went wrong",
        })
      } finally {
        if (isActive) {
          setIsLoading(false)
        }
      }
    }

    void loadProfile()

    return () => {
      isActive = false
    }
  }, [form])

  // Handlers
  async function onSubmit(values: AccountProfileFormValues) {
    form.clearErrors("root.serverError")

    try {
      const phone = toLocalEgyptianPhone(values.phone)
      const user = await updateProfile({
        firstName: values.firstName,
        lastName: values.lastName,
        phone,
      })

      setAuthUser({
        ...user,
        email: user.email ?? "",
        phone: user.phone ?? "",
        profilePhoto: user.profilePhoto ?? "",
      })

      form.reset({
        firstName: user.firstName ?? "",
        lastName: user.lastName ?? "",
        username: user.username ?? "",
        email: user.email ?? "",
        phone: toLocalEgyptianPhone(user.phone ?? ""),
      })
    } catch (error: unknown) {
      form.setError("root.serverError", {
        type: "server",
        message: error instanceof Error ? error.message : "Something went wrong",
      })
    }
  }

  const isSubmitting = form.formState.isSubmitting
  const isBusy = isLoading || isSubmitting

  // Render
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
            disabled={isBusy}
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
            disabled={isBusy}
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
            readOnly
            disabled={isBusy}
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
            disabled={isBusy}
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
            readOnly
            disabled={isBusy}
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
            disabled={isBusy}
            {...form.register("phone")}
          />
        </div>
        {form.formState.errors.phone ? (
          <p className="text-sm text-destructive">
            {form.formState.errors.phone.message}
          </p>
        ) : null}
      </div>

      {form.formState.errors.root?.serverError ? (
        <p className="rounded-md border border-destructive bg-destructive/10 p-2 text-center text-sm text-destructive">
          {form.formState.errors.root.serverError.message}
        </p>
      ) : null}

      <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <Button
          type="button"
          variant="destructive"
          className="w-full bg-destructive/10 text-destructive hover:bg-destructive/15 sm:w-auto"
          onClick={onDeleteAccount}
          disabled={isBusy}
        >
          Delete My Account
        </Button>
        <Button type="submit" className="w-full min-w-36 sm:w-auto" disabled={isBusy}>
          {isSubmitting ? "Saving..." : isLoading ? "Loading..." : "Save Changes"}
        </Button>
      </div>
    </form>
  )
}
