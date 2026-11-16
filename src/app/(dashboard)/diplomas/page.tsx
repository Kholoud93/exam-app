import { DiplomasManagement } from "@/components/dashboard/diplomas-management"
import { diplomas } from "@/features/diplomas/data/diplomas"

export default function DiplomasPage() {
  return <DiplomasManagement diplomas={diplomas} />
}
