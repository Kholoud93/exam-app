"use client"

import { useState } from "react"
import dynamic from "next/dynamic"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Copy, Trash2 } from "lucide-react"

import { AdminPageHeader } from "@/shared/components/common/admin-page-header"
import { AuditLogActionBadge } from "@/features/audit-log/components/audit-log-action-badge"
import { Button } from "@/shared/components/ui/button"
import {
  formatAuditDate,
  formatAuditTime,
} from "@/features/audit-log/utils/audit-log-format"
import type { AuditLogEntry } from "@/features/audit-log/types/audit-log.types"

// Modals
const DeleteAuditLogModal = dynamic(() =>
  import("@/features/audit-log/components/delete-audit-log-modal").then(
    (mod) => mod.DeleteAuditLogModal
  )
)

// Props
type AuditLogDetailViewProps = {
  entry: AuditLogEntry
}

// Component
export function AuditLogDetailView({ entry }: AuditLogDetailViewProps) {
  const router = useRouter()

  // State
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  // Handlers
  async function copyEntityId() {
    try {
      await navigator.clipboard.writeText(entry.entityId)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1500)
    } catch {
      setCopied(false)
    }
  }

  const payloadJson = JSON.stringify(entry.payload, null, 2)

  // Render
  return (
    <div className="space-y-5">
      <AdminPageHeader title="AUDIT LOG - VIEW" />

      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href="/audit-log" className="text-primary hover:underline">
              Audit Log
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-foreground">{entry.title}</li>
        </ol>
      </nav>

      <section className="space-y-6 rounded-2xl border border-border/70 bg-background p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <h2 className="font-heading text-xl font-bold text-foreground sm:text-2xl">
              {entry.title}
            </h2>
            <p className="font-mono text-xs text-muted-foreground">{entry.id}</p>
          </div>
          <Button
            type="button"
            variant="destructive"
            className="h-9 gap-1.5 px-3"
            onClick={() => setDeleteOpen(true)}
          >
            <Trash2 className="size-4" aria-hidden="true" />
            Delete
          </Button>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Action
          </p>
          <AuditLogActionBadge action={entry.action} />
        </div>

        <DetailRow label="Method" value={entry.method} />

        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            User
          </p>
          <div className="space-y-0.5">
            <p className="text-sm font-semibold text-foreground">
              {entry.user.name}
            </p>
            <p className="text-xs text-muted-foreground">{entry.user.email}</p>
            <p className="text-xs font-medium text-destructive">
              {entry.user.role}
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Entity
          </p>
          <p className="text-sm text-foreground">{entry.category}</p>
          <div className="flex flex-wrap items-center gap-1.5">
            <p className="font-mono text-xs text-muted-foreground">
              {entry.entityId}
            </p>
            <button
              type="button"
              className="rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
              aria-label="Copy entity id"
              onClick={copyEntityId}
            >
              <Copy className="size-3.5" aria-hidden="true" />
            </button>
            {copied ? (
              <span className="text-[10px] text-emerald-600">Copied</span>
            ) : null}
          </div>
        </div>

        <DetailRow
          label="Date & Time"
          value={`${formatAuditTime(entry.occurredAt)} | ${formatAuditDate(entry.occurredAt)}`}
        />
        <DetailRow label="Source IP" value={entry.sourceIp} />

        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Payload
          </p>
          <pre className="overflow-x-auto rounded-xl bg-muted/60 p-4 font-mono text-xs leading-relaxed text-foreground">
            {payloadJson}
          </pre>
        </div>
      </section>

      {deleteOpen ? (
        <DeleteAuditLogModal
          id={entry.id}
          title={entry.title}
          onClose={() => setDeleteOpen(false)}
          onConfirm={() => {
            setDeleteOpen(false)
            router.push("/audit-log")
          }}
        />
      ) : null}
    </div>
  )
}

// Helpers
function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-2">
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <p className="text-sm text-foreground">{value}</p>
    </div>
  )
}
