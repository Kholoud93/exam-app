import { EyeOff } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function RegisterPasswordStep() {
  return (
    <div className="w-full space-y-8">
      <div className="space-y-2">
        <h1 className="font-heading text-3xl font-bold tracking-tight text-foreground">
          Create Account
        </h1>
        <p className="text-lg font-semibold text-primary">
          Create a strong password
        </p>
      </div>

      <form className="space-y-5" noValidate>
        <div className="space-y-2">
          <label
            htmlFor="register-password"
            className="text-sm font-medium text-foreground"
          >
            Password <span className="text-destructive">*</span>
          </label>
          <div className="relative">
            <Input
              id="register-password"
              name="password"
              type="password"
              autoComplete="new-password"
              placeholder="••••••••"
              className="h-10 pe-10"
            />
            <span
              className="pointer-events-none absolute inset-y-0 end-0 flex items-center px-3 text-muted-foreground"
              aria-hidden="true"
            >
              <EyeOff className="size-4" />
            </span>
          </div>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="register-confirm-password"
            className="text-sm font-medium text-foreground"
          >
            Confirm Password <span className="text-destructive">*</span>
          </label>
          <div className="relative">
            <Input
              id="register-confirm-password"
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              placeholder="••••••••"
              className="h-10 pe-10"
            />
            <span
              className="pointer-events-none absolute inset-y-0 end-0 flex items-center px-3 text-muted-foreground"
              aria-hidden="true"
            >
              <EyeOff className="size-4" />
            </span>
          </div>
        </div>

        <Button type="button" size="lg" className="h-10 w-full text-sm font-medium">
          Create Account
        </Button>
      </form>
    </div>
  )
}
