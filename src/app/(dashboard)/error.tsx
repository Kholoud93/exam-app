"use client"

import Link from "next/link"

import { PageMessage } from "@/shared/components/common/page-message"
import { Button } from "@/shared/components/ui/button"

// Types
type DashboardErrorProps = {
  error: unknown
  retry: () => void
}

// Error
// In production a Server Component error reaches here with a generic message,
// so show the digest (it matches the server log) instead of error.message.
export default function DashboardError({ error, retry }: DashboardErrorProps) {
  const digest =
    error instanceof Error
      ? (error as Error & { digest?: string }).digest
      : undefined

  return (
    <PageMessage
      title="Something went wrong"
      description="We couldn't load this page. Try again, or come back in a moment."
    >
      <Button type="button" className="h-9 px-4" onClick={() => retry()}>
        Try again
      </Button>
      <Button
        render={<Link href="/dashboard" />}
        variant="outline"
        className="h-9 px-4"
      >
        Go to dashboard
      </Button>
      {digest ? (
        <p className="w-full pt-2 font-mono text-xs text-muted-foreground">
          Error ID: {digest}
        </p>
      ) : null}
    </PageMessage>
  )
}
