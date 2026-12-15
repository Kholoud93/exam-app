// The exams list keeps its search, filter, sort and page in the URL, so the
// server fetches exactly one page and the state survives refresh, Back and
// shared links. Used by the page (server) and the management table (client).
import {
  parseImmutability,
  parseOption,
  parsePage,
  parseSearch,
  splitSort,
  toImmutableParam,
  type ImmutabilityFilter,
  type SearchParams,
  type SortOrder,
} from "@/shared/lib/list-search-params"

export type { ImmutabilityFilter }

// Types
export type ExamSort =
  | "title-asc"
  | "title-desc"
  | "questions-asc"
  | "questions-desc"
  | "newest-asc"
  | "newest-desc"

export type ExamsQuery = {
  search: string
  immutability: ImmutabilityFilter
  sort: ExamSort
  page: number
}

export type ExamsApiParams = {
  page: number
  limit: number
  search?: string
  immutable?: boolean
  sortBy: "title" | "createdAt" | "questions"
  sortOrder: SortOrder
}

// Constants
export const EXAMS_PAGE_SIZE = 20

export const EXAM_SORT_LABELS: Record<ExamSort, string> = {
  "title-asc": "Title (ascending)",
  "title-desc": "Title (descending)",
  "questions-asc": "Questions No. (ascending)",
  "questions-desc": "Questions No. (descending)",
  "newest-asc": "Newest (ascending)",
  "newest-desc": "Newest (descending)",
}

const DEFAULT_SORT: ExamSort = "newest-desc"

// URL -> query. Unknown or invalid values fall back to the defaults.
export function parseExamsQuery(searchParams: SearchParams): ExamsQuery {
  return {
    search: parseSearch(searchParams.search),
    immutability: parseImmutability(searchParams.immutability),
    sort: parseOption(searchParams.sort, EXAM_SORT_LABELS, DEFAULT_SORT),
    page: parsePage(searchParams.page),
  }
}

// Query -> params the backend's GET /api/exams understands.
export function toExamsApiParams(query: ExamsQuery): ExamsApiParams {
  const [field, order] = splitSort<"newest" | "title" | "questions">(query.sort)

  return {
    page: query.page,
    limit: EXAMS_PAGE_SIZE,
    search: query.search || undefined,
    immutable: toImmutableParam(query.immutability),
    sortBy: field === "newest" ? "createdAt" : field,
    sortOrder: order,
  }
}

// Query -> "?search=...&page=2". Default values are left out to keep URLs short.
export function toExamsSearch(query: ExamsQuery): string {
  const params = new URLSearchParams()

  if (query.search) params.set("search", query.search)
  if (query.immutability !== "all") {
    params.set("immutability", query.immutability)
  }
  if (query.sort !== DEFAULT_SORT) params.set("sort", query.sort)
  if (query.page !== 1) params.set("page", String(query.page))

  const value = params.toString()

  return value ? `?${value}` : ""
}
