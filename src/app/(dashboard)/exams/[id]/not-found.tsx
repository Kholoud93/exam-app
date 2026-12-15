import Link from "next/link"

import { PageMessage } from "@/shared/components/common/page-message"
import { Button } from "@/shared/components/ui/button"

// Not Found
// Also shown for a missing question or result, since those pages live under
// exams/[id].
export default function ExamNotFound() {
  return (
    <PageMessage
      title="Exam not found"
      description="This exam, question or result doesn't exist, or it was deleted."
    >
      <Button render={<Link href="/dashboard" />} className="h-9 px-4">
        Back to dashboard
      </Button>
    </PageMessage>
  )
}
