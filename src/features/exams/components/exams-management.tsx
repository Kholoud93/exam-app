"use client"

import { useState, useTransition } from "react"
import dynamic from "next/dynamic"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ArrowDownWideNarrow,
  ChevronLeft,
  ChevronRight,
  Eye,
  FileText,
  MoreVertical,
  Pencil,
  Plus,
  Search,
  Trash2,
} from "lucide-react"

import { ImagePlaceholder } from "@/shared/components/common/image-placeholder"
import { AdminPageHeader } from "@/shared/components/common/admin-page-header"
import { Button } from "@/shared/components/ui/button"
import { Input } from "@/shared/components/ui/input"
import type { ManagedExam } from "@/features/exams/types/managed-exam.types"
import type { PaginationMetadata } from "@/features/diplomas/types/diploma.types"
import {
  EXAM_SORT_LABELS,
  toExamsSearch,
  type ExamSort,
  type ExamsQuery,
  type ImmutabilityFilter,
} from "@/features/exams/utils/exams-query"
import { cn } from "@/lib/utils"

// Modals
const DeleteExamModal = dynamic(() =>
  import("@/features/exams/components/delete-exam-modal").then(
    (mod) => mod.DeleteExamModal
  )
)

// Props
type ExamsManagementProps = {
  exams: ManagedExam[]
  query: ExamsQuery
  pagination: PaginationMetadata
}

// Component
// The server already searched, filtered, sorted and paged the list; this
// component only changes the URL, which makes the page fetch again.
export function ExamsManagement({
  exams,
  query,
  pagination,
}: ExamsManagementProps) {
  // State
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [searchInput, setSearchInput] = useState(query.search)
  const [immutabilityInput, setImmutabilityInput] =
    useState<ImmutabilityFilter>(query.immutability)
  const [filtersOpen, setFiltersOpen] = useState(true)
  const [sortOpen, setSortOpen] = useState(false)
  const [openRowId, setOpenRowId] = useState<string | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<ManagedExam | null>(null)

  // Helpers
  const currentPage = pagination.page
  const totalPages = Math.max(1, pagination.totalPages)
  const startIndex = (currentPage - 1) * pagination.limit
  const endIndex = startIndex + exams.length

  // Handlers
  function navigate(next: Partial<ExamsQuery>) {
    const search = toExamsSearch({ ...query, ...next })

    startTransition(() => {
      router.push(`/exams${search}`)
    })
  }

  function applyFilters() {
    navigate({ search: searchInput.trim(), immutability: immutabilityInput, page: 1 })
  }

  function clearFilters() {
    navigate({ search: "", immutability: "all", page: 1 })
  }

  // Render
  return (
    <div className="space-y-5">
      <AdminPageHeader title="EXAM - LIST" />

      <div className="flex flex-wrap items-center justify-between gap-3">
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
            {exams.length === 0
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
        </div>

        <Button
          nativeButton={false}
          render={<Link href="/exams/new" />}
          className="h-9 w-full gap-1.5 bg-emerald-600 px-4 text-white hover:bg-emerald-700 sm:w-auto"
        >
          <Plus className="size-4" aria-hidden="true" />
          Create New Exam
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
                placeholder="Search by title..."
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
              "w-full min-w-[820px] border-collapse text-start transition-opacity",
              isPending && "opacity-60"
            )}
          >
            <thead>
              <tr className="border-b border-border/70 text-xs uppercase tracking-wide text-muted-foreground">
                <th className="px-5 py-3 font-medium">Image</th>
                <th className="px-5 py-3 font-medium">Title</th>
                <th className="px-5 py-3 font-medium">Diploma</th>
                <th className="px-5 py-3 font-medium">No. of Questions</th>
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
                    <div className="absolute end-5 top-full z-20 mt-1 w-60 rounded-lg border border-border bg-background p-1 shadow-lg">
                      {(Object.keys(EXAM_SORT_LABELS) as ExamSort[]).map(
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
                            {EXAM_SORT_LABELS[option]}
                          </button>
                        )
                      )}
                    </div>
                  ) : null}
                </th>
              </tr>
            </thead>
            <tbody>
              {exams.map((exam) => (
                <tr
                  key={exam.id}
                  className="border-b border-border/60 last:border-b-0"
                >
                  <td className="px-5 py-4 align-middle">
                    {exam.imageSrc ? (
                      <Image
                        src={exam.imageSrc}
                        alt={exam.title}
                        width={48}
                        height={48}
                        className="size-12 rounded-full object-cover"
                      />
                    ) : (
                      <ImagePlaceholder
                        icon={FileText}
                        className="size-12 rounded-full"
                        iconClassName="size-5"
                      />
                    )}
                  </td>
                  <td className="px-5 py-4 align-middle">
                    <p className="font-heading text-sm font-semibold text-foreground">
                      {exam.title}
                    </p>
                  </td>
                  <td className="px-5 py-4 align-middle">
                    <p className="max-w-[160px] truncate text-sm text-muted-foreground">
                      {exam.diplomaTitle}
                    </p>
                  </td>
                  <td className="px-5 py-4 align-middle">
                    <p className="text-sm text-foreground">
                      {exam.questionCount}
                    </p>
                  </td>
                  <td className="relative px-5 py-4 align-middle">
                    <button
                      type="button"
                      className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
                      aria-label={`Actions for ${exam.title}`}
                      aria-expanded={openRowId === exam.id}
                      onClick={() => {
                        setOpenRowId((value) =>
                          value === exam.id ? null : exam.id
                        )
                        setSortOpen(false)
                      }}
                    >
                      <MoreVertical className="size-4" aria-hidden="true" />
                    </button>

                    {openRowId === exam.id ? (
                      <div className="absolute end-5 top-12 z-20 w-40 rounded-lg border border-border bg-background p-1 shadow-lg">
                        <Link
                          href={`/exams/${exam.id}`}
                          className="flex items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-muted"
                          onClick={() => setOpenRowId(null)}
                        >
                          <Eye className="size-4" aria-hidden="true" />
                          View
                        </Link>
                        <Link
                          href={`/exams/${exam.id}/edit`}
                          className="flex items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-muted"
                          onClick={() => setOpenRowId(null)}
                        >
                          <Pencil className="size-4" aria-hidden="true" />
                          Edit
                        </Link>
                        <button
                          type="button"
                          className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-destructive hover:bg-destructive/10"
                          onClick={() => {
                            setDeleteTarget(exam)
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

              {exams.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-5 py-10 text-center text-sm text-muted-foreground"
                  >
                    No exams match your filters.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </section>

      {deleteTarget ? (
        <DeleteExamModal
          id={deleteTarget.id}
          title={deleteTarget.title}
          onClose={() => setDeleteTarget(null)}
          onConfirm={() => {
            setDeleteTarget(null)
          }}
        />
      ) : null}
    </div>
  )
}
