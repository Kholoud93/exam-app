import Link from "next/link"

import { PageMessage } from "@/shared/components/common/page-message"
import { Button } from "@/shared/components/ui/button"

// Not Found
export default function AuditLogNotFound() {
  return (
    <PageMessage
      title="Log entry not found"
      description="This audit log entry doesn't exist, or it was deleted."
    >
      <Button render={<Link href="/audit-log" />} className="h-9 px-4">
        Back to audit log
      </Button>
    </PageMessage>
  )
}
