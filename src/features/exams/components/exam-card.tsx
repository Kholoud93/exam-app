"use client"

import { useEffect, useId, useRef, useState } from "react"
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
  const [isExpanded, setIsExpanded] = useState(false)
  const [isClamped, setIsClamped] = useState(false)
  const descriptionRef = useRef<HTMLParagraphElement>(null)
  const descriptionId = useId()

  // Effects
  // Show "See More" only when the description really is cut off. It is
  // measured in the browser (not guessed from its length) and measured again
  // when the card is resized, because a wider card fits more text.
  useEffect(() => {
    const element = descriptionRef.current

    if (!element || isExpanded) {
      return
    }

    function measure() {
      if (element) {
        setIsClamped(element.scrollHeight > element.clientHeight + 1)
      }
    }

    measure()

    const observer = new ResizeObserver(measure)
    observer.observe(element)

    return () => observer.disconnect()
  }, [exam.description, isExpanded])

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

          <div className="space-y-1">
            <p
              ref={descriptionRef}
              id={descriptionId}
              className={cn(
                "font-mono text-xs leading-relaxed text-muted-foreground",
                !isExpanded && "line-clamp-2"
              )}
            >
              {exam.description}
            </p>
            {isClamped ? (
              <button
                type="button"
                className="font-mono text-xs font-bold text-foreground hover:underline"
                aria-expanded={isExpanded}
                aria-controls={descriptionId}
                onClick={() => setIsExpanded((value) => !value)}
              >
                {isExpanded ? "See Less" : "See More"}
              </button>
            ) : null}
          </div>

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
