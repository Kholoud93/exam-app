import type { Metadata } from "next"

import { DiplomaForm } from "@/features/diplomas/components/diploma-form"

// Metadata
export const metadata: Metadata = {
  title: "New Diploma",
}

// Page
export default function NewDiplomaPage() {
  return <DiplomaForm mode="create" />
}
