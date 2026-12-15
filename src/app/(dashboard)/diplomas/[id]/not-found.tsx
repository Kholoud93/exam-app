import Link from "next/link"

import { PageMessage } from "@/shared/components/common/page-message"
import { Button } from "@/shared/components/ui/button"

// Not Found
export default function DiplomaNotFound() {
  return (
    <PageMessage
      title="Diploma not found"
      description="This diploma doesn't exist, or it was deleted."
    >
      <Button render={<Link href="/dashboard" />} className="h-9 px-4">
        Back to dashboard
      </Button>
    </PageMessage>
  )
}
