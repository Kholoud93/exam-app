// The audit log list keeps its search, filters, sort and page in the URL, so
// the server fetches exactly one page and the state survives refresh, Back and
// shared links. Used by the page (server) and the management table (client).
import type { GetAuditLogsParams } from "@/features/audit-log/api/audit-logs.queries"
import type {
  AuditAction,
  AuditCategory,
} from "@/features/audit-log/types/audit-log.types"
import {
  AUDIT_ACTION_LABELS,
  AUDIT_CATEGORY_LABELS,
} from "@/features/audit-log/utils/audit-log-format"
import {
  parseOption,
  parsePage,
  parseSearch,
  type SearchParams,
} from "@/shared/lib/list-search-params"

// Types
export type AuditLogSort =
  | "action-asc"
  | "action-desc"
  | "user-asc"
  | "user-desc"
  | "entity-asc"
  | "entity-desc"
  | "newest"
  | "oldest"

export type AuditLogsQuery = {
  search: string
  category: AuditCategory | "all"
  action: AuditAction | "all"
  sort: AuditLogSort
  page: number
}

// Constants
export const AUDIT_LOGS_PAGE_SIZE = 10

export const AUDIT_LOG_SORT_LABELS: Record<AuditLogSort, string> = {
  "action-asc": "Action (ascending)",
  "action-desc": "Action (descending)",
  "user-asc": "User (ascending)",
  "user-desc": "User (descending)",
  "entity-asc": "Entity (ascending)",
  "entity-desc": "Entity (descending)",
  newest: "Newest",
  oldest: "Oldest",
}

const DEFAULT_SORT: AuditLogSort = "newest"

// URL -> query. Unknown or invalid values fall back to the defaults.
export function parseAuditLogsQuery(searchParams: SearchParams): AuditLogsQuery {
  return {
    search: parseSearch(searchParams.search),
    category: parseOption<AuditCategory | "all">(
      searchParams.category,
      { all: "", ...AUDIT_CATEGORY_LABELS },
      "all"
    ),
    action: parseOption<AuditAction | "all">(
      searchParams.action,
      { all: "", ...AUDIT_ACTION_LABELS },
      "all"
    ),
    sort: parseOption(searchParams.sort, AUDIT_LOG_SORT_LABELS, DEFAULT_SORT),
    page: parsePage(searchParams.page),
  }
}

// Query -> params the backend's GET /api/admin/audit-logs understands.
export function toAuditLogsApiParams(query: AuditLogsQuery): GetAuditLogsParams {
  const [field, order] =
    query.sort === "newest"
      ? (["createdAt", "desc"] as const)
      : query.sort === "oldest"
        ? (["createdAt", "asc"] as const)
        : (query.sort.split("-") as ["action" | "user" | "entity", "asc" | "desc"])

  return {
    page: query.page,
    limit: AUDIT_LOGS_PAGE_SIZE,
    search: query.search || undefined,
    category: query.category === "all" ? undefined : query.category,
    action: query.action === "all" ? undefined : query.action,
    sortBy: field,
    sortOrder: order,
  }
}

// Query -> "?search=...&page=2". Default values are left out to keep URLs short.
export function toAuditLogsSearch(query: AuditLogsQuery): string {
  const params = new URLSearchParams()

  if (query.search) params.set("search", query.search)
  if (query.category !== "all") params.set("category", query.category)
  if (query.action !== "all") params.set("action", query.action)
  if (query.sort !== DEFAULT_SORT) params.set("sort", query.sort)
  if (query.page !== 1) params.set("page", String(query.page))

  const value = params.toString()

  return value ? `?${value}` : ""
}
