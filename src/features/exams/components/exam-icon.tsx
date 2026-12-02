import Image from "next/image"

import type { ExamIcon as ExamIconName } from "@/features/exams/data/frontend-exams"

// Constants
const ICON_SRC: Record<ExamIconName, string> = {
  html: "/exams/icons/html.svg",
  css: "/exams/icons/css.svg",
  javascript: "/exams/icons/javascript.svg",
  react: "/exams/icons/react.svg",
  angular: "/exams/icons/angular.svg",
  vue: "/exams/icons/vue.svg",
}

// Props
type ExamIconProps = {
  name: ExamIconName
  title: string
}

// Component
export function ExamIcon({ name, title }: ExamIconProps) {
  // Render
  return (
    <div className="flex size-[72px] shrink-0 items-center justify-center rounded-md border border-primary/15 bg-[rgba(235,240,255,0.9)] p-3">
      <Image
        src={ICON_SRC[name]}
        alt={`${title} logo`}
        width={40}
        height={40}
        unoptimized
        className="size-10 object-contain"
      />
    </div>
  )
}
