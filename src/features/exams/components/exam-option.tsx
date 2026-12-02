import { cn } from "@/lib/utils"

// Props
type ExamOptionProps = {
  id: string
  name: string
  label: string
  checked: boolean
  onChange: (id: string) => void
  reviewState?: "correct" | "incorrect" | "correct-unselected" | "neutral"
  disabled?: boolean
}

// Component
export function ExamOption({
  id,
  name,
  label,
  checked,
  onChange,
  reviewState = "neutral",
  disabled = false,
}: ExamOptionProps) {
  // Render
  return (
    <label
      className={cn(
        "flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 text-sm transition-colors",
        reviewState === "neutral" &&
          (checked
            ? "border-primary bg-primary/10 text-foreground"
            : "border-transparent bg-muted/70 text-foreground hover:bg-muted"),
        reviewState === "incorrect" &&
          "border-destructive/40 bg-destructive/10 text-foreground",
        reviewState === "correct" &&
          "border-success/50 bg-success/10 text-foreground",
        reviewState === "correct-unselected" &&
          "border-success/40 bg-success/10 text-foreground",
        disabled && "cursor-default"
      )}
    >
      <input
        type="radio"
        name={name}
        value={id}
        checked={checked}
        disabled={disabled}
        onChange={() => onChange(id)}
        className={cn(
          "size-4 accent-primary",
          reviewState === "incorrect" && "accent-destructive",
          (reviewState === "correct" || reviewState === "correct-unselected") &&
            "accent-[var(--success)]"
        )}
      />
      <span>{label}</span>
    </label>
  )
}
