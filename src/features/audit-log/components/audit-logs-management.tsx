"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ArrowDownWideNarrow,
  ChevronLeft,
  ChevronRight,
  Copy,
  Eye,
  MoreVertical,
  Trash2,
} from "lucide-react"

import { AdminPageHeader } from "@/shared/components/common/admin-page-header"
import { AuditLogActionBadge } from "@/features/audit-log/components/audit-log-action-badge"
import { ClearAuditLogsModal } from "@/features/audit-log/components/clear-audit-logs-modal"
import { DeleteAuditLogModal } from "@/features/audit-log/components/delete-audit-log-modal"
import { Button } from "@/shared/components/ui/button"
import { formatAuditDateTime } from "@/features/audit-log/data/audit-logs"
import type {
  AuditAction,
  AuditCategory,
  AuditLogEntry,
} from "@/features/audit-log/types/audit-log.types"
import { cn } from "@/lib/utils"

// Types
type SortOption =
  | "action-asc"
  | "action-desc"
  | "user-asc"
  | "user-desc"
  | "entity-asc"
  | "entity-desc"
  | "newest"
  | "oldest"

type CategoryFilter = "all" | AuditCategory
type ActionFilter = "all" | AuditAction

// Props
type AuditLogsManagementProps = {
  logs: AuditLogEntry[]
}

// Constants
const PAGE_SIZE = 10

const SORT_LABELS: Record<SortOption, string> = {
  "action-asc": "Action (ascending)",
  "action-desc": "Action (descending)",
  "user-asc": "User (ascending)",
  "user-desc": "User (descending)",
  "entity-asc": "Entity (ascending)",
  "entity-desc": "Entity (descending)",
  newest: "Newest",
  oldest: "Oldest",
}

const CATEGORIES: AuditCategory[] = [
  "Diplomas",
  "Exams",
  "Questions",
  "Users",
]

const ACTIONS: AuditAction[] = ["CREATE", "UPDATE", "DELETE"]

// Component
export function AuditLogsManagement({ logs }: AuditLogsManagementProps) {
  const router = useRouter()

  // State
  const [entries, setEntries] = useState(logs)
  const [categoryInput, setCategoryInput] = useState<CategoryFilter>("all")
  const [appliedCategory, setAppliedCategory] =
    useState<CategoryFilter>("all")
  const [actionInput, setActionInput] = useState<ActionFilter>("all")
  const [appliedAction, setAppliedAction] = useState<ActionFilter>("all")
  const [userInput, setUserInput] = useState("all")
  const [appliedUser, setAppliedUser] = useState("all")
  const [filtersOpen, setFiltersOpen] = useState(true)
  const [sortOption, setSortOption] = useState<SortOption>("newest")
  const [sortOpen, setSortOpen] = useState(false)
  const [openRowId, setOpenRowId] = useState<string | null>(null)
  const [page, setPage] = useState(1)
  const [clearOpen, setClearOpen] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<AuditLogEntry | null>(null)
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const users = useMemo(() => {
    const names = new Set(logs.map((entry) => entry.user.name))
    return Array.from(names).sort((a, b) => a.localeCompare(b))
  }, [logs])

  const filteredLogs = useMemo(() => {
    const next = entries.filter((entry) => {
      const matchesCategory =
        appliedCategory === "all" || entry.category === appliedCategory
      const matchesAction =
        appliedAction === "all" || entry.action === appliedAction
      const matchesUser =
        appliedUser === "all" || entry.user.name === appliedUser
      return matchesCategory && matchesAction && matchesUser
    })

    next.sort((a, b) => {
      if (sortOption === "action-asc") {
        return a.action.localeCompare(b.action)
      }
      if (sortOption === "action-desc") {
        return b.action.localeCompare(a.action)
      }
      if (sortOption === "user-asc") {
        return a.user.name.localeCompare(b.user.name)
      }
      if (sortOption === "user-desc") {
        return b.user.name.localeCompare(a.user.name)
      }
      if (sortOption === "entity-asc") {
        return a.entityType.localeCompare(b.entityType)
      }
      if (sortOption === "entity-desc") {
        return b.entityType.localeCompare(a.entityType)
      }
      if (sortOption === "oldest") {
        return (
          new Date(a.occurredAt).getTime() - new Date(b.occurredAt).getTime()
        )
      }
      return (
        new Date(b.occurredAt).getTime() - new Date(a.occurredAt).getTime()
      )
    })

    return next
  }, [appliedAction, appliedCategory, appliedUser, entries, sortOption])

  const totalPages = Math.max(1, Math.ceil(filteredLogs.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const startIndex = (currentPage - 1) * PAGE_SIZE
  const endIndex = Math.min(startIndex + PAGE_SIZE, filteredLogs.length)
  const pageItems = filteredLogs.slice(startIndex, endIndex)

  // Handlers
  function applyFilters() {
    setAppliedCategory(categoryInput)
    setAppliedAction(actionInput)
    setAppliedUser(userInput)
    setPage(1)
  }

  function clearFilters() {
    setCategoryInput("all")
    setAppliedCategory("all")
    setActionInput("all")
    setAppliedAction("all")
    setUserInput("all")
    setAppliedUser("all")
    setPage(1)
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
              onClick={() => setPage((value) => Math.max(1, value - 1))}
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>
            <span>
              {filteredLogs.length === 0
                ? "0 - 0 of 0"
                : `${startIndex + 1} - ${endIndex} of ${filteredLogs.length}`}
            </span>
            <button
              type="button"
              className="rounded-md p-1 hover:bg-muted disabled:opacity-40"
              aria-label="Next page"
              disabled={currentPage >= totalPages}
              onClick={() =>
                setPage((value) => Math.min(totalPages, value + 1))
              }
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <Button
          type="button"
          variant="destructive"
          className="h-9 w-full px-4 sm:w-auto"
          onClick={() => setClearOpen(true)}
          disabled={entries.length === 0}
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
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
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
                      {category}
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
                      {action}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="audit-user" className="sr-only">
                  User
                </label>
                <select
                  id="audit-user"
                  value={userInput}
                  onChange={(event) => setUserInput(event.target.value)}
                  className="h-10 w-full rounded-lg border border-input bg-transparent px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <option value="all">User</option>
                  {users.map((user) => (
                    <option key={user} value={user}>
                      {user}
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
          <table className="w-full min-w-[920px] border-collapse text-start">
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
                      {(Object.keys(SORT_LABELS) as SortOption[]).map(
                        (option) => (
                          <button
                            key={option}
                            type="button"
                            className={cn(
                              "flex w-full rounded-md px-3 py-2 text-start text-xs font-medium normal-case tracking-normal transition-colors hover:bg-muted",
                              sortOption === option &&
                                "bg-primary/10 text-primary"
                            )}
                            onClick={() => {
                              setSortOption(option)
                              setSortOpen(false)
                              setPage(1)
                            }}
                          >
                            {SORT_LABELS[option]}
                          </button>
                        )
                      )}
                    </div>
                  ) : null}
                </th>
              </tr>
            </thead>
            <tbody>
              {pageItems.map((entry) => (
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

              {pageItems.length === 0 ? (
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
            setEntries([])
            setClearOpen(false)
            setPage(1)
          }}
        />
      ) : null}

      {deleteTarget ? (
        <DeleteAuditLogModal
          title={deleteTarget.title}
          onClose={() => setDeleteTarget(null)}
          onConfirm={() => {
            setEntries((current) =>
              current.filter((entry) => entry.id !== deleteTarget.id)
            )
            setDeleteTarget(null)
            router.refresh()
          }}
        />
      ) : null}
    </div>
  )
}
