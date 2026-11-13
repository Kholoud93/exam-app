import { ChevronDown, ChevronRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

type RegisterUserInfoStepProps = {
  onNext: () => void
}

export function RegisterUserInfoStep({ onNext }: RegisterUserInfoStepProps) {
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

      <form className="space-y-5" noValidate>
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
              name="firstName"
              type="text"
              autoComplete="given-name"
              placeholder="Ahmed"
              className="h-10"
            />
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
              name="lastName"
              type="text"
              autoComplete="family-name"
              placeholder="Abdullah"
              className="h-10"
            />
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
            name="username"
            type="text"
            autoComplete="username"
            placeholder="user123"
            className="h-10"
          />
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
              <ChevronDown className="size-3.5 text-muted-foreground" aria-hidden="true" />
            </div>
            <Input
              id="register-phone"
              name="phone"
              type="tel"
              autoComplete="tel-national"
              placeholder="1012345678"
              className="h-full rounded-none border-0 focus-visible:ring-0"
            />
          </div>
        </div>

        <Button
          type="button"
          size="lg"
          onClick={onNext}
          className="h-10 w-full bg-primary/15 text-sm font-medium text-primary hover:bg-primary/25"
        >
          Next
          <ChevronRight data-icon="inline-end" className="size-4" />
        </Button>
      </form>
    </div>
  )
}
