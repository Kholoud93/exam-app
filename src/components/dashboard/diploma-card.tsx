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
      <Image
        src={diploma.imageSrc}
        alt={diploma.title}
        width={336}
        height={448}
        className="h-auto w-full"
      />
    </Link>
  )
}
