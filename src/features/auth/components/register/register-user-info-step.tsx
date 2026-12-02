"use client"

import { ChevronDown, ChevronRight } from "lucide-react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

import { Button } from "@/shared/components/ui/button"
import { Input } from "@/shared/components/ui/input"
import {
  userInfoSchema,
  type UserInfoFormValues,
} from "@/features/auth/schemas/register.schema"

// Props
type RegisterUserInfoStepProps = {
  onNext: (values: UserInfoFormValues) => void
}

// Component
export function RegisterUserInfoStep({ onNext }: RegisterUserInfoStepProps) {
  // Form setup
  const form = useForm<UserInfoFormValues>({
    resolver: zodResolver(userInfoSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      username: "",
      phone: "",
    },
  })

  // Handlers
  function onSubmit(values: UserInfoFormValues) {
    onNext(values)
  }

  // Render
  return (
    <div className="w-full space-y-8">
      <div className="space-y-2">
        <h1 className="font-heading text-3xl font-bold tracking-tight text-foreground">
          Create Account
        </h1>
        <p className="text-lg font-semibold text-primary">
          Tell us more about you
        </p>
      </div>

      <form
        className="space-y-5"
        noValidate
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label
              htmlFor="register-first-name"
              className="text-sm font-medium text-foreground"
            >
              First name <span className="text-destructive">*</span>
            </label>
            <Input
              id="register-first-name"
              type="text"
              autoComplete="given-name"
              placeholder="Ahmed"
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
              htmlFor="register-last-name"
              className="text-sm font-medium text-foreground"
            >
              Last name <span className="text-destructive">*</span>
            </label>
            <Input
              id="register-last-name"
              type="text"
              autoComplete="family-name"
              placeholder="Abdullah"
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
            htmlFor="register-username"
            className="text-sm font-medium text-foreground"
          >
            Username <span className="text-destructive">*</span>
          </label>
          <Input
            id="register-username"
            type="text"
            autoComplete="username"
            placeholder="user123"
            className="h-10"
            aria-invalid={!!form.formState.errors.username}
            {...form.register("username")}
          />
          {form.formState.errors.username ? (
            <p className="text-sm text-destructive">
              {form.formState.errors.username.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="register-phone"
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
              id="register-phone"
              type="tel"
              autoComplete="tel-national"
              placeholder="01551234567"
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

        <Button
          type="submit"
          size="lg"
          className="h-10 w-full bg-primary/15 text-sm font-medium text-primary hover:bg-primary/25"
        >
          Next
          <ChevronRight data-icon="inline-end" className="size-4" />
        </Button>
      </form>
    </div>
  )
}
