"use client"

import { useEffect } from "react"
import { X } from "lucide-react"

// Props
type AccountModalProps = {
  title: string
  subtitle?: string
  children: React.ReactNode
  onClose: () => void
}

// Component
export function AccountModal({
  title,
  subtitle,
  children,
  onClose,
}: AccountModalProps) {
  // Effects
  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose()
      }
    }

    document.addEventListener("keydown", handleEscape)
    return () => document.removeEventListener("keydown", handleEscape)
  }, [onClose])

  // Render
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        type="button"
        className="absolute inset-0 bg-foreground/40"
        aria-label="Close dialog backdrop"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="account-modal-title"
        className="relative z-10 w-full max-w-md rounded-2xl bg-background p-6 shadow-xl"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute end-4 top-4 rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          aria-label="Close"
        >
          <X className="size-4" aria-hidden="true" />
        </button>

        <div className="mb-5 space-y-1 pe-6">
          <h2
            id="account-modal-title"
            className="font-heading text-xl font-bold text-foreground"
          >
            {title}
          </h2>
          {subtitle ? (
            <p className="text-sm font-semibold text-primary">{subtitle}</p>
          ) : null}
        </div>

        {children}
      </div>
    </div>
  )
}
