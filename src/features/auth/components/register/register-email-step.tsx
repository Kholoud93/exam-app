"use client"

import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

import { Button } from "@/shared/components/ui/button"
import { Input } from "@/shared/components/ui/input"
import {
  registerSchema,
  type RegisterEmailFormValues,
} from "@/features/auth/schemas/register.schema"
import { sendEmailVerification } from "@/features/auth/actions/auth.actions"
import { unwrap } from "@/shared/lib/action-result"

// Props
type RegisterEmailStepProps = {
  onNext: (email: string) => void
}

// Component
export function RegisterEmailStep({ onNext }: RegisterEmailStepProps) {
  // Form setup
  const form = useForm<RegisterEmailFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      email: "",
    },
  })

  // Handlers
  async function onSubmit(values: RegisterEmailFormValues) {
    form.clearErrors("root.serverError")

    try {
      unwrap(await sendEmailVerification(values))
      onNext(values.email)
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
  return (
    <div className="w-full space-y-8">
      <h1 className="font-heading text-3xl font-bold tracking-tight text-foreground">
        Create Account
      </h1>

      <form className="space-y-5" onSubmit={form.handleSubmit(onSubmit)}>
        <div className="space-y-2">
          <label
            htmlFor="register-email"
            className="text-sm font-medium text-foreground"
          >
            Email
          </label>
          <Input
            id="register-email"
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
          className="h-10 w-full bg-primary/15 text-sm font-medium text-primary hover:bg-primary/25"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Sending..." : "Next"}
          {!isSubmitting ? (
            <ChevronRight data-icon="inline-end" className="size-4" />
          ) : null}
        </Button>
      </form>

      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-primary hover:underline">
          Login
        </Link>
      </p>
    </div>
  )
}
