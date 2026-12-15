import Image from "next/image"
import { FileText } from "lucide-react"

// Props
type ExamImageProps = {
  src: string | null
  title: string
}

// Component
// The image the admin uploaded for the exam, or a generic icon when the exam
// has none.
export function ExamImage({ src, title }: ExamImageProps) {
  // Render
  return (
    <div className="flex size-[72px] shrink-0 items-center justify-center rounded-md border border-primary/15 bg-[rgba(235,240,255,0.9)] p-3">
      {src ? (
        <Image
          src={src}
          alt={`${title} image`}
          width={40}
          height={40}
          className="size-10 object-contain"
        />
      ) : (
        <FileText className="size-8 text-primary" aria-hidden="true" />
      )}
    </div>
  )
}
