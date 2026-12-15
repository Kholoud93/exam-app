// Shared helpers for admin lists that keep their state in the URL
// (see features/*/utils/*-query.ts). Safe on the server and the client.

// Types
export type SearchParams = Record<string, string | string[] | undefined>

export type ImmutabilityFilter = "all" | "immutable" | "mutable"

export type SortOrder = "asc" | "desc"

// Readers: each one accepts any URL value and falls back to a safe default.
function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value
}

export function parseSearch(value: string | string[] | undefined) {
  // The backend rejects searches longer than 200 characters.
  return first(value)?.trim().slice(0, 200) ?? ""
}

export function parsePage(value: string | string[] | undefined) {
  const page = Number(first(value))

  return Number.isInteger(page) && page > 0 ? page : 1
}

export function parseImmutability(
  value: string | string[] | undefined
): ImmutabilityFilter {
  const filter = first(value)

  return filter === "immutable" || filter === "mutable" ? filter : "all"
}

export function parseOption<T extends string>(
  value: string | string[] | undefined,
  options: Record<T, string>,
  fallback: T
): T {
  const option = first(value)

  return option && Object.hasOwn(options, option) ? (option as T) : fallback
}

// Converters
export function toImmutableParam(filter: ImmutabilityFilter) {
  return filter === "all" ? undefined : filter === "immutable"
}

// "title-asc" -> ["title", "asc"]
export function splitSort<Field extends string>(sort: `${Field}-${SortOrder}`) {
  return sort.split("-") as [Field, SortOrder]
}
