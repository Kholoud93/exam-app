"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, CircleHelp, Clock } from "lucide-react"

import { ExamImage } from "@/features/exams/components/exam-image"
import { Button } from "@/shared/components/ui/button"
import type { ExamData } from "@/features/exams/types/exam-session.types"
import { cn } from "@/lib/utils"

// Props
type ExamCardProps = {
  exam: ExamData
  diplomaId: string
}

// Component
export function ExamCard({ exam, diplomaId }: ExamCardProps) {
  // State
  const [isActive, setIsActive] = useState(false)

  // Render
  return (
    <article
      className={cn(
        "relative rounded-lg border bg-[rgba(235,240,255,0.55)] p-4 transition-colors",
        isActive ? "border-primary" : "border-primary/15"
      )}
      onMouseEnter={() => setIsActive(true)}
      onMouseLeave={() => setIsActive(false)}
      onFocus={() => setIsActive(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsActive(false)
        }
      }}
    >
      <div className="flex gap-4">
        <ExamImage src={exam.imageSrc} title={exam.title} />

        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <h2 className="font-heading text-base font-bold text-primary">
              {exam.title}
            </h2>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <CircleHelp className="size-3.5" aria-hidden="true" />
                {exam.questionCount} Questions
              </span>
              <span className="hidden text-border sm:inline" aria-hidden="true">
                |
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="size-3.5" aria-hidden="true" />
                {exam.durationMinutes} minutes
              </span>
            </div>
          </div>

          <p className="font-mono text-xs leading-relaxed text-muted-foreground">
            {exam.description}
            {exam.truncateDescription ? (
              <>
                {" "}
                <button
                  type="button"
                  className="font-bold text-foreground hover:underline"
                >
                  See More
                </button>
              </>
            ) : null}
          </p>

          {isActive ? (
            <div className="flex justify-end pt-1">
              <Button
                nativeButton={false}
                render={
                  <Link
                    href={`/exams/${exam.id}/take?diplomaId=${diplomaId}`}
                  />
                }
                size="sm"
                className="h-8 gap-1.5 px-4 text-xs font-semibold uppercase"
              >
                Start
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Button>
            </div>
          ) : null}
        </div>
      </div>
    </article>
  )
}
