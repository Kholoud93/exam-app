"use client"

import Link from "next/link"
import { ChevronRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { registerSchema } from "@/features/auth/schemas/register.schema"
import { z } from "zod"
import { sendEmailVerification } from "@/features/auth/services/auth.service"

type RegisterEmailStepProps = {
  onNext: (email: string) => void
}

export function RegisterEmailStep({ onNext }: RegisterEmailStepProps) {
  const form = useForm<z.infer<typeof registerSchema>>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      email: "",
    },
  })

  async function onSubmit(values: z.infer<typeof registerSchema>) {
    form.clearErrors("root.serverError")
    try {
      await sendEmailVerification(values)
      onNext(values.email)
    } catch (error) {
      form.setError("root.serverError", {
        type: "server",
        message: error instanceof Error
          ? error.message
          : "Something went wrong",
      })
    }
  }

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
            className="h-10"
            {...form.register("email")}
          />
          {form.formState.errors.email && (
            <p className="text-sm text-destructive">
              {form.formState.errors.email.message}
            </p>
          )}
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

      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-primary hover:underline">
          Login
        </Link>
      </p>
    </div>
  )
}