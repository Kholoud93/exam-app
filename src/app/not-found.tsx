import type { Metadata } from "next"
import Link from "next/link"

import { PageMessage } from "@/shared/components/common/page-message"
import { Button } from "@/shared/components/ui/button"

// Metadata
export const metadata: Metadata = {
  title: "Page not found",
}

// Not Found
// Shown for any URL that matches no route. The proxy does not run on unknown
// URLs, so this page does not know whether the user is signed in: "/" sends
// them to /login, and the proxy forwards a signed-in user to their own home.
export default function NotFound() {
  return (
    <main className="flex flex-1 items-center justify-center bg-muted/40 p-4">
      <div className="w-full max-w-lg">
        <PageMessage
          title="Page not found"
          description="The page you're looking for doesn't exist or was moved."
        >
          <Button render={<Link href="/" />} className="h-9 px-4">
            Go to home page
          </Button>
        </PageMessage>
      </div>
    </main>
  )
}
