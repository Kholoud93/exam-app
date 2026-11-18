import Image from "next/image"
import Link from "next/link"

import type { Diploma } from "@/features/diplomas/types/diploma.types"

type DiplomaCardProps = {
  diploma: Diploma
}

export function DiplomaCard({ diploma }: DiplomaCardProps) {
  return (
    <Link
      href={`/diplomas/${diploma.id}/exams`}
      className="block overflow-hidden rounded-lg outline-none transition-opacity hover:opacity-95 focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <div className="relative aspect-[3/4] w-full">
        <Image
          src={diploma.imageSrc}
          alt={diploma.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 336px"
          className="object-cover"
        />
      </div>
    </Link>
  )
}
