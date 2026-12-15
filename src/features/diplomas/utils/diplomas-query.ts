// The diplomas list keeps its search, filter, sort and page in the URL, so the
// server fetches exactly one page and the state survives refresh, Back and
// shared links. Used by the page (server) and the management table (client).

// Types
export type DiplomaSort = "newest-desc" | "newest-asc" | "title-asc" | "title-desc"

export type ImmutabilityFilter = "all" | "immutable" | "mutable"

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
  sortOrder: "asc" | "desc"
}

type SearchParams = Record<string, string | string[] | undefined>

// Constants
export const DIPLOMAS_PAGE_SIZE = 20

export const DIPLOMA_SORT_LABELS: Record<DiplomaSort, string> = {
  "title-desc": "Title (descending)",
  "title-asc": "Title (ascending)",
  "newest-desc": "Newest (descending)",
  "newest-asc": "Newest (ascending)",
}

const DEFAULT_QUERY: DiplomasQuery = {
  search: "",
  immutability: "all",
  sort: "newest-desc",
  page: 1,
}

// Helpers
function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value
}

// URL -> query. Unknown or invalid values fall back to the defaults.
export function parseDiplomasQuery(searchParams: SearchParams): DiplomasQuery {
  const search = first(searchParams.search)?.trim().slice(0, 200) ?? ""
  const immutability = first(searchParams.immutability)
  const sort = first(searchParams.sort)
  const page = Number(first(searchParams.page))

  return {
    search,
    immutability:
      immutability === "immutable" || immutability === "mutable"
        ? immutability
        : DEFAULT_QUERY.immutability,
    sort:
      sort && Object.hasOwn(DIPLOMA_SORT_LABELS, sort)
        ? (sort as DiplomaSort)
        : DEFAULT_QUERY.sort,
    page: Number.isInteger(page) && page > 0 ? page : DEFAULT_QUERY.page,
  }
}

// Query -> params the backend's GET /api/diplomas understands.
export function toDiplomasApiParams(query: DiplomasQuery): DiplomasApiParams {
  const [field, order] = query.sort.split("-") as ["newest" | "title", "asc" | "desc"]

  return {
    page: query.page,
    limit: DIPLOMAS_PAGE_SIZE,
    search: query.search || undefined,
    immutable:
      query.immutability === "all"
        ? undefined
        : query.immutability === "immutable",
    sortBy: field === "title" ? "title" : "createdAt",
    sortOrder: order,
  }
}

// Query -> "?search=...&page=2". Default values are left out to keep URLs short.
export function toDiplomasSearch(query: DiplomasQuery): string {
  const params = new URLSearchParams()

  if (query.search) params.set("search", query.search)
  if (query.immutability !== DEFAULT_QUERY.immutability) {
    params.set("immutability", query.immutability)
  }
  if (query.sort !== DEFAULT_QUERY.sort) params.set("sort", query.sort)
  if (query.page !== DEFAULT_QUERY.page) params.set("page", String(query.page))

  const value = params.toString()

  return value ? `?${value}` : ""
}
