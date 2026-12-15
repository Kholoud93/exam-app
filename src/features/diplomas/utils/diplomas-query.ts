// The diplomas list keeps its search, filter, sort and page in the URL, so the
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
export type DiplomaSort = "newest-desc" | "newest-asc" | "title-asc" | "title-desc"

export type DiplomasQuery = {
  search: string
  immutability: ImmutabilityFilter
  sort: DiplomaSort
  page: number
}

export type DiplomasApiParams = {
  page: number
  limit: number
  search?: string
  immutable?: boolean
  sortBy: "title" | "createdAt"
  sortOrder: SortOrder
}

// Constants
export const DIPLOMAS_PAGE_SIZE = 20

export const DIPLOMA_SORT_LABELS: Record<DiplomaSort, string> = {
  "title-desc": "Title (descending)",
  "title-asc": "Title (ascending)",
  "newest-desc": "Newest (descending)",
  "newest-asc": "Newest (ascending)",
}

const DEFAULT_SORT: DiplomaSort = "newest-desc"

// URL -> query. Unknown or invalid values fall back to the defaults.
export function parseDiplomasQuery(searchParams: SearchParams): DiplomasQuery {
  return {
    search: parseSearch(searchParams.search),
    immutability: parseImmutability(searchParams.immutability),
    sort: parseOption(searchParams.sort, DIPLOMA_SORT_LABELS, DEFAULT_SORT),
    page: parsePage(searchParams.page),
  }
}

// Query -> params the backend's GET /api/diplomas understands.
export function toDiplomasApiParams(query: DiplomasQuery): DiplomasApiParams {
  const [field, order] = splitSort<"newest" | "title">(query.sort)

  return {
    page: query.page,
    limit: DIPLOMAS_PAGE_SIZE,
    search: query.search || undefined,
    immutable: toImmutableParam(query.immutability),
    sortBy: field === "title" ? "title" : "createdAt",
    sortOrder: order,
  }
}

// Query -> "?search=...&page=2". Default values are left out to keep URLs short.
export function toDiplomasSearch(query: DiplomasQuery): string {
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
