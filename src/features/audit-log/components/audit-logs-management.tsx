"use client"

import { useState, useTransition } from "react"
import dynamic from "next/dynamic"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ArrowDownWideNarrow,
  ChevronLeft,
  ChevronRight,
  Copy,
  Eye,
  MoreVertical,
  Search,
  Trash2,
} from "lucide-react"

import { AdminPageHeader } from "@/shared/components/common/admin-page-header"
import { AuditLogActionBadge } from "@/features/audit-log/components/audit-log-action-badge"
import { Button } from "@/shared/components/ui/button"
import { Input } from "@/shared/components/ui/input"
import type { PaginationMetadata } from "@/features/diplomas/types/diploma.types"
import type {
  AuditAction,
  AuditCategory,
  AuditLogEntry,
} from "@/features/audit-log/types/audit-log.types"
import {
  AUDIT_ACTION_LABELS,
  AUDIT_CATEGORY_LABELS,
  formatAuditDateTime,
} from "@/features/audit-log/utils/audit-log-format"
import {
  AUDIT_LOG_SORT_LABELS,
  toAuditLogsSearch,
  type AuditLogSort,
  type AuditLogsQuery,
} from "@/features/audit-log/utils/audit-log-query"
import { cn } from "@/lib/utils"

// Modals
const ClearAuditLogsModal = dynamic(() =>
  import("@/features/audit-log/components/clear-audit-logs-modal").then(
    (mod) => mod.ClearAuditLogsModal
  )
)
const DeleteAuditLogModal = dynamic(() =>
  import("@/features/audit-log/components/delete-audit-log-modal").then(
    (mod) => mod.DeleteAuditLogModal
  )
)

// Types
type CategoryFilter = AuditLogsQuery["category"]
type ActionFilter = AuditLogsQuery["action"]

// Props
type AuditLogsManagementProps = {
  logs: AuditLogEntry[]
  query: AuditLogsQuery
  pagination: PaginationMetadata
}

// Constants
const CATEGORIES = Object.keys(AUDIT_CATEGORY_LABELS) as AuditCategory[]
const ACTIONS = Object.keys(AUDIT_ACTION_LABELS) as AuditAction[]

// Component
// The server already searched, filtered, sorted and paged the logs; this
// component only changes the URL, which makes the page fetch again.
export function AuditLogsManagement({
  logs,
  query,
  pagination,
}: AuditLogsManagementProps) {
  // State
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [searchInput, setSearchInput] = useState(query.search)
  const [categoryInput, setCategoryInput] = useState<CategoryFilter>(
    query.category
  )
  const [actionInput, setActionInput] = useState<ActionFilter>(query.action)
  const [filtersOpen, setFiltersOpen] = useState(true)
  const [sortOpen, setSortOpen] = useState(false)
  const [openRowId, setOpenRowId] = useState<string | null>(null)
  const [clearOpen, setClearOpen] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<AuditLogEntry | null>(null)
  const [copiedId, setCopiedId] = useState<string | null>(null)

  // Helpers
  const currentPage = pagination.page
  const totalPages = Math.max(1, pagination.totalPages)
  const startIndex = (currentPage - 1) * pagination.limit
  const endIndex = startIndex + logs.length

  // Handlers
  function navigate(next: Partial<AuditLogsQuery>) {
    const search = toAuditLogsSearch({ ...query, ...next })

    startTransition(() => {
      router.push(`/audit-log${search}`)
    })
  }

  function applyFilters() {
    navigate({
      search: searchInput.trim(),
      category: categoryInput,
      action: actionInput,
      page: 1,
    })
  }

  function clearFilters() {
    navigate({ search: "", category: "all", action: "all", page: 1 })
  }

  async function copyEntityId(entityId: string) {
    try {
      await navigator.clipboard.writeText(entityId)
      setCopiedId(entityId)
      window.setTimeout(() => setCopiedId(null), 1500)
    } catch {
      setCopiedId(null)
    }
  }

  // Render
  return (
    <div className="space-y-5">
      <AdminPageHeader title="AUDIT LOG - LIST" />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <button
              type="button"
              className="rounded-md p-1 hover:bg-muted disabled:opacity-40"
              aria-label="Previous page"
              disabled={currentPage <= 1}
              onClick={() => navigate({ page: currentPage - 1 })}
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>
            <span>
              {logs.length === 0
                ? `0 - 0 of ${pagination.total}`
                : `${startIndex + 1} - ${endIndex} of ${pagination.total}`}
            </span>
            <button
              type="button"
              className="rounded-md p-1 hover:bg-muted disabled:opacity-40"
              aria-label="Next page"
              disabled={currentPage >= totalPages}
              onClick={() => navigate({ page: currentPage + 1 })}
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
            <span className="ms-2">
              Page {currentPage} of {totalPages}
            </span>
          </div>
        </div>

        <Button
          type="button"
          variant="destructive"
          className="h-9 w-full px-4 sm:w-auto"
          onClick={() => setClearOpen(true)}
          disabled={pagination.total === 0}
        >
          Clear All Logs
        </Button>
      </div>

      <section className="overflow-hidden rounded-2xl border border-border/70 bg-background shadow-sm">
        <div className="flex items-center justify-between bg-primary px-5 py-3 text-primary-foreground">
          <h2 className="text-sm font-semibold">Search & Filters</h2>
          <button
            type="button"
            className="text-xs font-medium underline-offset-2 hover:underline"
            onClick={() => setFiltersOpen((value) => !value)}
          >
            {filtersOpen ? "Hide" : "Show"}
          </button>
        </div>

        {filtersOpen ? (
          <div className="space-y-4 border-b border-border/70 p-4 sm:p-5">
            <div className="relative">
              <Search
                className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                value={searchInput}
                onChange={(event) => setSearchInput(event.target.value)}
                placeholder="Search by user or entity."
                className="h-10 ps-9"
                aria-label="Search by user or entity"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="audit-category" className="sr-only">
                  Category
                </label>
                <select
                  id="audit-category"
                  value={categoryInput}
                  onChange={(event) =>
                    setCategoryInput(event.target.value as CategoryFilter)
                  }
                  className="h-10 w-full rounded-lg border border-input bg-transparent px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <option value="all">Category</option>
                  {CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                      {AUDIT_CATEGORY_LABELS[category]}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="audit-action" className="sr-only">
                  Action
                </label>
                <select
                  id="audit-action"
                  value={actionInput}
                  onChange={(event) =>
                    setActionInput(event.target.value as ActionFilter)
                  }
                  className="h-10 w-full rounded-lg border border-input bg-transparent px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <option value="all">Action</option>
                  {ACTIONS.map((action) => (
                    <option key={action} value={action}>
                      {AUDIT_ACTION_LABELS[action]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                className="h-9 px-4"
                onClick={clearFilters}
              >
                Clear
              </Button>
              <Button type="button" className="h-9 px-4" onClick={applyFilters}>
                Apply
              </Button>
            </div>
          </div>
        ) : null}

        <div className="overflow-x-auto">
          <table
            aria-busy={isPending}
            className={cn(
              "w-full min-w-[920px] border-collapse text-start transition-opacity",
              isPending && "opacity-60"
            )}
          >
            <thead>
              <tr className="border-b border-border/70 text-xs uppercase tracking-wide text-muted-foreground">
                <th className="px-5 py-3 font-medium">Action</th>
                <th className="px-5 py-3 font-medium">User</th>
                <th className="px-5 py-3 font-medium">Entity</th>
                <th className="px-5 py-3 font-medium">Time</th>
                <th className="relative px-5 py-3 font-medium">
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 hover:text-foreground"
                    onClick={() => {
                      setSortOpen((value) => !value)
                      setOpenRowId(null)
                    }}
                    aria-expanded={sortOpen}
                  >
                    Sort
                    <ArrowDownWideNarrow
                      className="size-3.5"
                      aria-hidden="true"
                    />
                  </button>
                  {sortOpen ? (
                    <div className="absolute end-5 top-full z-20 mt-1 w-56 rounded-lg border border-border bg-background p-1 shadow-lg">
                      {(Object.keys(AUDIT_LOG_SORT_LABELS) as AuditLogSort[]).map(
                        (option) => (
                          <button
                            key={option}
                            type="button"
                            className={cn(
                              "flex w-full rounded-md px-3 py-2 text-start text-xs font-medium normal-case tracking-normal transition-colors hover:bg-muted",
                              query.sort === option &&
                                "bg-primary/10 text-primary"
                            )}
                            onClick={() => {
                              setSortOpen(false)
                              navigate({ sort: option, page: 1 })
                            }}
                          >
                            {AUDIT_LOG_SORT_LABELS[option]}
                          </button>
                        )
                      )}
                    </div>
                  ) : null}
                </th>
              </tr>
            </thead>
            <tbody>
              {logs.map((entry) => (
                <tr
                  key={entry.id}
                  className="border-b border-border/60 last:border-b-0"
                >
                  <td className="px-5 py-4 align-top">
                    <div className="space-y-1">
                      <AuditLogActionBadge action={entry.action} />
                      <p className="text-xs text-muted-foreground">
                        Method: {entry.method}
                      </p>
                    </div>
                  </td>
                  <td className="px-5 py-4 align-top">
                    <div className="space-y-0.5">
                      <p className="text-sm font-semibold text-foreground">
                        {entry.user.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {entry.user.email}
                      </p>
                      <p className="text-xs font-medium text-destructive">
                        {entry.user.role}
                      </p>
                    </div>
                  </td>
                  <td className="px-5 py-4 align-top">
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-foreground">
                        {entry.entityType}
                      </p>
                      <div className="flex items-center gap-1.5">
                        <p className="max-w-[180px] truncate font-mono text-xs text-muted-foreground">
                          {entry.entityId}
                        </p>
                        <button
                          type="button"
                          className="rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
                          aria-label="Copy entity id"
                          onClick={() => copyEntityId(entry.entityId)}
                        >
                          <Copy className="size-3.5" aria-hidden="true" />
                        </button>
                        {copiedId === entry.entityId ? (
                          <span className="text-[10px] text-emerald-600">
                            Copied
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 align-top">
                    <p className="text-sm text-muted-foreground">
                      {formatAuditDateTime(entry.occurredAt)}
                    </p>
                  </td>
                  <td className="relative px-5 py-4 align-top">
                    <button
                      type="button"
                      className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
                      aria-label={`Actions for ${entry.title}`}
                      aria-expanded={openRowId === entry.id}
                      onClick={() => {
                        setOpenRowId((value) =>
                          value === entry.id ? null : entry.id
                        )
                        setSortOpen(false)
                      }}
                    >
                      <MoreVertical className="size-4" aria-hidden="true" />
                    </button>
                    {openRowId === entry.id ? (
                      <div className="absolute end-5 top-12 z-20 w-36 rounded-lg border border-border bg-background p-1 shadow-lg">
                        <Link
                          href={`/audit-log/${entry.id}`}
                          className="flex items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-muted"
                          onClick={() => setOpenRowId(null)}
                        >
                          <Eye className="size-4" aria-hidden="true" />
                          View
                        </Link>
                        <button
                          type="button"
                          className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-destructive hover:bg-destructive/10"
                          onClick={() => {
                            setDeleteTarget(entry)
                            setOpenRowId(null)
                          }}
                        >
                          <Trash2 className="size-4" aria-hidden="true" />
                          Delete
                        </button>
                      </div>
                    ) : null}
                  </td>
                </tr>
              ))}

              {logs.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-5 py-10 text-center text-sm text-muted-foreground"
                  >
                    No audit logs match your filters.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </section>

      {clearOpen ? (
        <ClearAuditLogsModal
          onClose={() => setClearOpen(false)}
          onConfirm={() => {
            setClearOpen(false)
            // Nothing is left to filter or page through.
            startTransition(() => {
              router.push("/audit-log")
            })
          }}
        />
      ) : null}

      {deleteTarget ? (
        <DeleteAuditLogModal
          id={deleteTarget.id}
          title={deleteTarget.title}
          onClose={() => setDeleteTarget(null)}
          onConfirm={() => setDeleteTarget(null)}
        />
      ) : null}
    </div>
  )
}
