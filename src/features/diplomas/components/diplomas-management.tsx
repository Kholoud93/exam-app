"use client"

import { useMemo, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ArrowDownWideNarrow,
  ChevronLeft,
  ChevronRight,
  Eye,
  MoreVertical,
  Pencil,
  Plus,
  Search,
  Trash2,
} from "lucide-react"

import { AdminPageHeader } from "@/shared/components/common/admin-page-header"
import { DeleteDiplomaModal } from "@/features/diplomas/components/delete-diploma-modal"
import { Button } from "@/shared/components/ui/button"
import { Input } from "@/shared/components/ui/input"
import type { Diploma } from "@/features/diplomas/types/diploma.types"
import { cn } from "@/lib/utils"

// Types
type SortOption =
  | "title-desc"
  | "title-asc"
  | "newest-desc"
  | "newest-asc"

type ImmutabilityFilter = "all" | "immutable" | "mutable"

// Props
type DiplomasManagementProps = {
  diplomas: Diploma[]
}

// Constants
const PAGE_SIZE = 20

const SORT_LABELS: Record<SortOption, string> = {
  "title-desc": "Title (descending)",
  "title-asc": "Title (ascending)",
  "newest-desc": "Newest (descending)",
  "newest-asc": "Newest (ascending)",
}

// Component
export function DiplomasManagement({ diplomas }: DiplomasManagementProps) {
  // State
  const router = useRouter()
  const [searchInput, setSearchInput] = useState("")
  const [appliedSearch, setAppliedSearch] = useState("")
  const [immutabilityInput, setImmutabilityInput] =
    useState<ImmutabilityFilter>("all")
  const [appliedImmutability, setAppliedImmutability] =
    useState<ImmutabilityFilter>("all")
  const [filtersOpen, setFiltersOpen] = useState(true)
  const [sortOption, setSortOption] = useState<SortOption>("newest-desc")
  const [sortOpen, setSortOpen] = useState(false)
  const [openRowId, setOpenRowId] = useState<string | null>(null)
  const [page, setPage] = useState(1)
  const [deleteTarget, setDeleteTarget] = useState<Diploma | null>(null)

  // Helpers
  const filteredDiplomas = useMemo(() => {
    const query = appliedSearch.trim().toLowerCase()

    const next = diplomas.filter((diploma) => {
      const matchesSearch =
        query.length === 0 || diploma.title.toLowerCase().includes(query)

      const matchesImmutability =
        appliedImmutability === "all" ||
        (appliedImmutability === "immutable" && diploma.immutable) ||
        (appliedImmutability === "mutable" && !diploma.immutable)

      return matchesSearch && matchesImmutability
    })

    next.sort((a, b) => {
      if (sortOption === "title-asc") {
        return a.title.localeCompare(b.title)
      }
      if (sortOption === "title-desc") {
        return b.title.localeCompare(a.title)
      }
      if (sortOption === "newest-asc") {
        return (
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        )
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    })

    return next
  }, [appliedImmutability, appliedSearch, diplomas, sortOption])

  const totalPages = Math.max(1, Math.ceil(filteredDiplomas.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const startIndex = (currentPage - 1) * PAGE_SIZE
  const endIndex = Math.min(
    startIndex + PAGE_SIZE,
    filteredDiplomas.length
  )
  const pageItems = filteredDiplomas.slice(startIndex, endIndex)

  // Handlers
  function applyFilters() {
    setAppliedSearch(searchInput)
    setAppliedImmutability(immutabilityInput)
    setPage(1)
  }

  function clearFilters() {
    setSearchInput("")
    setAppliedSearch("")
    setImmutabilityInput("all")
    setAppliedImmutability("all")
    setPage(1)
  }

  // Render
  return (
    <div className="space-y-5">
      <AdminPageHeader title="DIPLOMA - LIST" />

      <div className="flex flex-wrap items-center justify-between gap-3">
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
            {filteredDiplomas.length === 0
              ? "0 - 0 of 0"
              : `${startIndex + 1} - ${endIndex} of ${filteredDiplomas.length}`}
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
          <span className="ms-2">
            Page {currentPage} of {totalPages}
          </span>
        </div>

        <Button
          nativeButton={false}
          render={<Link href="/diplomas/new" />}
          className="h-9 w-full gap-1.5 bg-teal-600 px-4 text-white hover:bg-teal-700 sm:w-auto"
        >
          <Plus className="size-4" aria-hidden="true" />
          Add New Diploma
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
                placeholder="Search by title."
                className="h-10 ps-9"
                aria-label="Search by title"
              />
            </div>

            <div className="max-w-xs">
              <label htmlFor="immutability-filter" className="sr-only">
                Immutability
              </label>
              <select
                id="immutability-filter"
                value={immutabilityInput}
                onChange={(event) =>
                  setImmutabilityInput(
                    event.target.value as ImmutabilityFilter
                  )
                }
                className="h-10 w-full rounded-lg border border-input bg-transparent px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <option value="all">Immutability</option>
                <option value="immutable">Immutable</option>
                <option value="mutable">Mutable</option>
              </select>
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
              <Button
                type="button"
                className="h-9 px-4"
                onClick={applyFilters}
              >
                Apply
              </Button>
            </div>
          </div>
        ) : null}

        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-start">
            <thead>
              <tr className="border-b border-border/70 text-xs uppercase tracking-wide text-muted-foreground">
                <th className="px-5 py-3 font-medium">Image</th>
                <th className="px-5 py-3 font-medium">Title</th>
                <th className="px-5 py-3 font-medium">Description</th>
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
              {pageItems.map((diploma) => (
                <tr
                  key={diploma.id}
                  className="border-b border-border/60 last:border-b-0"
                >
                  <td className="px-5 py-4 align-middle">
                    <Image
                      src={diploma.imageSrc}
                      alt={diploma.title}
                      width={56}
                      height={56}
                      className="size-14 rounded-md object-cover"
                    />
                  </td>
                  <td className="px-5 py-4 align-middle">
                    <p className="font-heading text-sm font-semibold text-foreground">
                      {diploma.title}
                    </p>
                  </td>
                  <td className="max-w-md px-5 py-4 align-middle">
                    <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                      {diploma.description}
                    </p>
                  </td>
                  <td className="relative px-5 py-4 align-middle">
                    <button
                      type="button"
                      className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
                      aria-label={`Actions for ${diploma.title}`}
                      aria-expanded={openRowId === diploma.id}
                      onClick={() => {
                        setOpenRowId((value) =>
                          value === diploma.id ? null : diploma.id
                        )
                        setSortOpen(false)
                      }}
                    >
                      <MoreVertical className="size-4" aria-hidden="true" />
                    </button>

                    {openRowId === diploma.id ? (
                      <div className="absolute end-5 top-12 z-20 w-40 rounded-lg border border-border bg-background p-1 shadow-lg">
                        <Link
                          href={`/diplomas/${diploma.id}`}
                          className="flex items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-muted"
                          onClick={() => setOpenRowId(null)}
                        >
                          <Eye className="size-4" aria-hidden="true" />
                          View
                        </Link>
                        <Link
                          href={`/diplomas/${diploma.id}/edit`}
                          className={cn(
                            "flex items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-muted",
                            diploma.immutable &&
                              "pointer-events-none opacity-40"
                          )}
                          onClick={() => setOpenRowId(null)}
                          aria-disabled={diploma.immutable}
                        >
                          <Pencil className="size-4" aria-hidden="true" />
                          Edit
                        </Link>
                        <button
                          type="button"
                          className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-destructive hover:bg-destructive/10 disabled:opacity-40"
                          disabled={diploma.immutable}
                          onClick={() => {
                            setDeleteTarget(diploma)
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
                    colSpan={4}
                    className="px-5 py-10 text-center text-sm text-muted-foreground"
                  >
                    No diplomas match your filters.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </section>

      {deleteTarget ? (

        <DeleteDiplomaModal
          id={deleteTarget.id}
          title={deleteTarget.title}
          onClose={() => setDeleteTarget(null)}
          onConfirm={() => {
            setDeleteTarget(null)
            router.refresh()
          }}
        />
      ) : null}
    </div>
  )
}
