import type { LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"

// Props
type ImagePlaceholderProps = {
  icon: LucideIcon
  className?: string
  iconClassName?: string
  children?: React.ReactNode
}

// Component
// Shown where an image goes when the item has none (the API's image is
// nullable), instead of an <Image> with an empty src.
export function ImagePlaceholder({
  icon: Icon,
  className,
  iconClassName,
  children,
}: ImagePlaceholderProps) {
  // Render
  return (
    <div
      className={cn(
        "flex shrink-0 flex-col items-center justify-center gap-3 bg-primary/10 text-primary",
        className
      )}
    >
      <Icon className={cn("size-6", iconClassName)} aria-hidden="true" />
      {children}
    </div>
  )
}
