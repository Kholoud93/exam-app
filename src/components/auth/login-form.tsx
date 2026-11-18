"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Eye, EyeOff } from "lucide-react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  loginSchema,
  type LoginFormValues,
} from "@/features/auth/schemas/login.schema"
import { setAuthCookie } from "@/features/auth/actions/auth-session"
import { login } from "@/features/auth/services/auth.service"
import { setAuthUser } from "@/features/auth/utils/token-storage"

export function LoginForm() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  })

  async function onSubmit(values: LoginFormValues) {
    form.clearErrors("root.serverError")

    try {
      const response = await login(values)
      await setAuthCookie(response.token)
      setAuthUser(response.user)

      const isAdmin =
        response.user.role === "ADMIN" ||
        response.user.role === "SUPER_ADMIN"

      router.push(isAdmin ? "/diplomas" : "/dashboard")
    } catch (error: unknown) {
      form.setError("root.serverError", {
        type: "server",
        message: error instanceof Error ? error.message : "Something went wrong",
      })
    }
  }

  const isSubmitting = form.formState.isSubmitting

  return (
    <div className="w-full space-y-8">
      <h1 className="font-heading text-3xl font-bold tracking-tight text-foreground">
        Login
      </h1>

      <form className="space-y-5" onSubmit={form.handleSubmit(onSubmit)}>
        <div className="space-y-2">
          <label
            htmlFor="username"
            className="text-sm font-medium text-foreground"
          >
            Username
          </label>
          <Input
            id="username"
            type="text"
            autoComplete="username"
            placeholder="user123"
            className={`h-10 ${form.formState.errors.username ? "border-destructive" : ""}`}
            aria-invalid={!!form.formState.errors.username}
            disabled={isSubmitting}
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
            htmlFor="password"
            className="text-sm font-medium text-foreground"
          >
            Password
          </label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="••••••••"
              className={`h-10 pe-10 ${form.formState.errors.password ? "border-destructive" : ""}`}
              aria-invalid={!!form.formState.errors.password}
              disabled={isSubmitting}
              {...form.register("password")}
            />
            <button
              type="button"
              onClick={() => setShowPassword((current) => !current)}
              className="absolute inset-y-0 end-0 flex items-center px-3 text-muted-foreground transition-colors hover:text-foreground"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <Eye className="size-4" aria-hidden="true" />
              ) : (
                <EyeOff className="size-4" aria-hidden="true" />
              )}
            </button>
          </div>
          {form.formState.errors.password ? (
            <p className="text-sm text-destructive">
              {form.formState.errors.password.message}
            </p>
          ) : null}
          <div className="flex justify-end">
            <Link
              href="/forgot-password"
              className="text-sm text-primary hover:underline"
            >
              Forgot your password?
            </Link>
          </div>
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
          {isSubmitting ? "Logging in..." : "Login"}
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
