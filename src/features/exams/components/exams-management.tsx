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
import { DeleteExamModal } from "@/features/exams/components/delete-exam-modal"
import { Button } from "@/shared/components/ui/button"
import { Input } from "@/shared/components/ui/input"
import type {
  ExamAvailability,
  ExamStatus,
  ManagedExam,
} from "@/features/exams/types/managed-exam.types"
import { cn } from "@/lib/utils"

// Types
type SortOption =
  | "title-asc"
  | "title-desc"
  | "questions-asc"
  | "questions-desc"
  | "newest-asc"
  | "newest-desc"

type StatusFilter = "all" | ExamStatus
type AvailabilityFilter = "all" | ExamAvailability

// Props
type ExamsManagementProps = {
  exams: ManagedExam[]
}

// Constants
const PAGE_SIZE = 20

const SORT_LABELS: Record<SortOption, string> = {
  "title-asc": "Title (ascending)",
  "title-desc": "Title (descending)",
  "questions-asc": "Questions No. (ascending)",
  "questions-desc": "Questions No. (descending)",
  "newest-asc": "Newest (ascending)",
  "newest-desc": "Newest (descending)",
}

// Component
export function ExamsManagement({ exams }: ExamsManagementProps) {
  // State
  const router = useRouter()
  const [searchInput, setSearchInput] = useState("")
  const [appliedSearch, setAppliedSearch] = useState("")
  const [statusInput, setStatusInput] = useState<StatusFilter>("all")
  const [appliedStatus, setAppliedStatus] = useState<StatusFilter>("all")
  const [availabilityInput, setAvailabilityInput] =
    useState<AvailabilityFilter>("all")
  const [appliedAvailability, setAppliedAvailability] =
    useState<AvailabilityFilter>("all")
  const [filtersOpen, setFiltersOpen] = useState(true)
  const [sortOption, setSortOption] = useState<SortOption>("newest-desc")
  const [sortOpen, setSortOpen] = useState(false)
  const [openRowId, setOpenRowId] = useState<string | null>(null)
  const [page, setPage] = useState(1)
  const [deleteTarget, setDeleteTarget] = useState<ManagedExam | null>(null)

  const filteredExams = useMemo(() => {
    const query = appliedSearch.trim().toLowerCase()

    const next = exams.filter((exam) => {
      const matchesSearch =
        query.length === 0 || exam.title.toLowerCase().includes(query)
      const matchesStatus =
        appliedStatus === "all" || exam.status === appliedStatus
      const matchesAvailability =
        appliedAvailability === "all" ||
        exam.availability === appliedAvailability

      return matchesSearch && matchesStatus && matchesAvailability
    })

    next.sort((a, b) => {
      if (sortOption === "title-asc") {
        return a.title.localeCompare(b.title)
      }
      if (sortOption === "title-desc") {
        return b.title.localeCompare(a.title)
      }
      if (sortOption === "questions-asc") {
        return a.questionCount - b.questionCount
      }
      if (sortOption === "questions-desc") {
        return b.questionCount - a.questionCount
      }
      if (sortOption === "newest-asc") {
        return (
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        )
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    })

    return next
  }, [appliedAvailability, appliedSearch, appliedStatus, exams, sortOption])

  const totalPages = Math.max(1, Math.ceil(filteredExams.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const startIndex = (currentPage - 1) * PAGE_SIZE
  const endIndex = Math.min(startIndex + PAGE_SIZE, filteredExams.length)
  const pageItems = filteredExams.slice(startIndex, endIndex)

  // Handlers
  function applyFilters() {
    setAppliedSearch(searchInput)
    setAppliedStatus(statusInput)
    setAppliedAvailability(availabilityInput)
    setPage(1)
  }

  function clearFilters() {
    setSearchInput("")
    setAppliedSearch("")
    setStatusInput("all")
    setAppliedStatus("all")
    setAvailabilityInput("all")
    setAppliedAvailability("all")
    setPage(1)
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
            onClick={() => setPage((value) => Math.max(1, value - 1))}
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
          </button>
          <span>
            {filteredExams.length === 0
              ? "0 - 0 of 0"
              : `${startIndex + 1} - ${endIndex} of ${filteredExams.length}`}
          </span>
          <button
            type="button"
            className="rounded-md p-1 hover:bg-muted disabled:opacity-40"
            aria-label="Next page"
            disabled={currentPage >= totalPages}
            onClick={() => setPage((value) => Math.min(totalPages, value + 1))}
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

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="status-filter" className="sr-only">
                  Status
                </label>
                <select
                  id="status-filter"
                  value={statusInput}
                  onChange={(event) =>
                    setStatusInput(event.target.value as StatusFilter)
                  }
                  className="h-10 w-full rounded-lg border border-input bg-transparent px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <option value="all">Status</option>
                  <option value="published">Published</option>
                  <option value="unpublished">Unpublished</option>
                </select>
              </div>
              <div>
                <label htmlFor="availability-filter" className="sr-only">
                  Availability
                </label>
                <select
                  id="availability-filter"
                  value={availabilityInput}
                  onChange={(event) =>
                    setAvailabilityInput(
                      event.target.value as AvailabilityFilter
                    )
                  }
                  className="h-10 w-full rounded-lg border border-input bg-transparent px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <option value="all">Availability</option>
                  <option value="available">Available</option>
                  <option value="unavailable">Unavailable</option>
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
          <table className="w-full min-w-[820px] border-collapse text-start">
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
              {pageItems.map((exam) => (
                <tr
                  key={exam.id}
                  className="border-b border-border/60 last:border-b-0"
                >
                  <td className="px-5 py-4 align-middle">
                    <Image
                      src={exam.imageSrc}
                      alt={exam.title}
                      width={48}
                      height={48}
                      className="size-12 rounded-full object-cover"
                    />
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

              {pageItems.length === 0 ? (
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
            router.refresh()
          }}
        />
      ) : null}
    </div>
  )
}
