import type { Metadata } from "next"
import { Suspense } from "react"

import { DiplomaCard } from "@/features/diplomas/components/diploma-card"
import { DiplomasHeader } from "@/features/diplomas/components/diplomas-header"
import { getDiplomas } from "@/features/diplomas/api/diplomas.queries"

// Metadata
export const metadata: Metadata = {
  title: "Dashboard",
}

// Fallback
function DiplomasGridFallback() {
  return (
    <section
      aria-label="Loading diplomas"
      className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
    >
      {Array.from({ length: 6 }, (_, index) => (
        <div
          key={index}
          className="aspect-[3/4] animate-pulse rounded-lg bg-muted"
        />
      ))}
    </section>
  )
}

// Grid
async function DiplomasGrid() {
  const result = await getDiplomas()

  if (result.data.length === 0) {
    return (
      <p className="py-10 text-center text-muted-foreground">
        No diplomas available yet.
      </p>
    )
  }

  return (
    <section
      aria-label="Diplomas"
      className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
    >
      {result.data.map((diploma, index) => (
        <DiplomaCard
          key={diploma.id}
          diploma={{ ...diploma, imageSrc: diploma.image ?? "" }}
          eager={index < 3}
          highPriority={index === 0}
        />
      ))}
    </section>
  )
}

// Page
export default function DashboardPage() {
  return (
    <div className="rounded-2xl bg-background p-5 shadow-sm sm:p-6">
      <div className="space-y-5">
        <DiplomasHeader />

        <Suspense fallback={<DiplomasGridFallback />}>
          <DiplomasGrid />
        </Suspense>
      </div>
    </div>
  )
}
