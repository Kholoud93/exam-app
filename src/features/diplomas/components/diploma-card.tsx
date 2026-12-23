import Image from "next/image"
import { GraduationCap } from "lucide-react"
import Link from "next/link"

import { ImagePlaceholder } from "@/shared/components/common/image-placeholder"
import type { Diploma } from "@/features/diplomas/types/diploma.types"

// Props
type DiplomaCardProps = {
  diploma: Diploma
  eager?: boolean
  highPriority?: boolean
}

// Component
export function DiplomaCard({
  diploma,
  eager = false,
  highPriority = false,
}: DiplomaCardProps) {
  // Render
  return (
    <Link
      href={`/diplomas/${diploma.id}/exams`}
      className="block overflow-hidden rounded-lg outline-none transition-opacity hover:opacity-95 focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <div className="relative aspect-[3/4] w-full">
        {diploma.imageSrc ? (
          <Image
            src={diploma.imageSrc}
            alt={diploma.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 336px"
            loading={eager ? "eager" : "lazy"}
            fetchPriority={highPriority ? "high" : "auto"}
            className="object-cover"
          />
        ) : (
          // No image: the card would be empty, so show the title instead
          <ImagePlaceholder
            icon={GraduationCap}
            className="size-full p-6 text-center"
            iconClassName="size-12"
          >
            <span className="font-heading text-lg font-semibold text-foreground">
              {diploma.title}
            </span>
          </ImagePlaceholder>
        )}
      </div>
    </Link>
  )
}
