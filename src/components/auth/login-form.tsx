"use client"

import { useState } from "react"
import Link from "next/link"
import { Eye, EyeOff } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { loginSchema } from "@/features/auth/schemas/login.schema"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { login } from "@/features/auth/services/auth.service"

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false)

  const form = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  })
 
  async function onSubmit(values: z.infer<typeof loginSchema>) {
   form.clearErrors("root.serverError")
   try {
    const response = await login(values)
    console.log(response)
 
   } catch (error: unknown) {
    form.setError("root.serverError", {
      type: "server",
      message: error instanceof Error ? error.message : "Something went wrong",
    })
   }
  }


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
            className={ `h-10 ${form.formState.errors.username ? "border-destructive" : ""}`}
            aria-invalid={!!form.formState.errors.username}
            {...form.register("username")}
          />
          {form.formState.errors.username && (
            <p className="text-sm text-destructive">
              {form.formState.errors.username.message}
            </p>
          )}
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
              className={ `h-10 pe-10 ${form.formState.errors.password ? "border-destructive" : ""}`}
              aria-invalid={!!form.formState.errors.password}
              {...form.register("password")}
            />
            {form.formState.errors.password && (
              <p className="text-sm text-destructive">
                {form.formState.errors.password.message}
              </p>
            )}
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
          <div className="flex justify-end">
            <Link
              href="/forgot-password"
              className="text-sm text-primary hover:underline"
            >
              Forgot your password?
            </Link>
          </div>
        </div>
         {form.formState.errors.root?.serverError && (
          <p className="text-sm text-center border border-destructive bg-destructive/10 text-destructive p-2 rounded-md">
            {form.formState.errors.root.serverError.message}
          </p>
        )}
        <Button type="submit" size="lg" className="h-10 w-full text-sm font-medium">
          Login
        </Button>
      </form>

      <p className="text-center text-sm text-muted-foreground">
        Don&apos;t have an account?{" "}
        <Link href="/register" className="font-semibold text-primary hover:underline">
          Create yours
        </Link>
      </p>
    </div>
  )
}
