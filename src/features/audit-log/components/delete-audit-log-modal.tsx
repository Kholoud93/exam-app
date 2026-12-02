"use client"

import { TriangleAlert, X } from "lucide-react"

import { Button } from "@/shared/components/ui/button"

// Props
type DeleteAuditLogModalProps = {
  title: string
  onClose: () => void
  onConfirm: () => void
}

// Component
export function DeleteAuditLogModal({
  title,
  onClose,
  onConfirm,
}: DeleteAuditLogModalProps) {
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
        aria-labelledby="delete-audit-log-title"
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

        <div className="flex flex-col items-center gap-4 text-center">
          <div className="flex size-14 items-center justify-center rounded-full bg-destructive/10 text-destructive">
            <TriangleAlert className="size-7" aria-hidden="true" />
          </div>

          <div className="space-y-2">
            <h2
              id="delete-audit-log-title"
              className="font-heading text-lg font-bold text-destructive"
            >
              Are you sure you want to delete this log?
            </h2>
            <p className="text-sm text-muted-foreground">{title}</p>
            <p className="text-sm text-muted-foreground">
              This action is permanent and cannot be undone.
            </p>
          </div>

          <div className="grid w-full grid-cols-2 gap-3 pt-2">
            <Button type="button" variant="secondary" onClick={onClose}>
              Cancel
            </Button>
            <Button type="button" variant="destructive" onClick={onConfirm}>
              Yes, delete
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
