"use client"

import { Check, Plus, Trash2 } from "lucide-react"

import { Badge } from "@/shared/components/ui/badge"
import { Button } from "@/shared/components/ui/button"
import { Input } from "@/shared/components/ui/input"
import type { ManagedQuestionAnswer } from "@/features/exams/types/managed-exam.types"

// Props
type QuestionAnswersEditorProps = {
  answers: ManagedQuestionAnswer[]
  draftAnswer: string
  onDraftChange: (value: string) => void
  onAddAnswer: () => void
  onRemoveAnswer: (id: string) => void
  onMarkCorrect: (id: string) => void
  errorMessage?: string
}

// Component
export function QuestionAnswersEditor({
  answers,
  draftAnswer,
  onDraftChange,
  onAddAnswer,
  onRemoveAnswer,
  onMarkCorrect,
  errorMessage,
}: QuestionAnswersEditorProps) {
  // Render
  return (
    <section className="overflow-hidden rounded-2xl border border-border/70 bg-background shadow-sm">
      <div className="flex items-center justify-between bg-primary px-5 py-3 text-primary-foreground">
        <h2 className="text-sm font-semibold">Question Answers</h2>
        <Button
          type="button"
          size="sm"
          className="h-7 gap-1 bg-emerald-500 px-2.5 text-xs font-semibold text-white hover:bg-emerald-600"
          onClick={onAddAnswer}
        >
          <Plus className="size-3.5" aria-hidden="true" />
          Add Answer
        </Button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-start">
          <thead>
            <tr className="border-b border-border/70 text-xs uppercase tracking-wide text-muted-foreground">
              <th className="w-12 px-4 py-3 font-medium" />
              <th className="px-4 py-3 font-medium">Body</th>
              <th className="px-4 py-3 text-end font-medium">Action</th>
            </tr>
          </thead>
          <tbody>
            {answers.map((answer) => (
              <tr
                key={answer.id}
                className="border-b border-border/60 last:border-b-0"
              >
                <td className="px-4 py-3">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                    aria-label="Remove answer"
                    onClick={() => onRemoveAnswer(answer.id)}
                  >
                    <Trash2 className="size-4" aria-hidden="true" />
                  </Button>
                </td>
                <td className="px-4 py-3 text-sm text-foreground">
                  {answer.body}
                </td>
                <td className="px-4 py-3 text-end">
                  {answer.isCorrect ? (
                    <Badge className="h-auto gap-1 rounded-md bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700 hover:bg-emerald-100">
                      <Check className="size-3.5" aria-hidden="true" />
                      Correct
                    </Badge>
                  ) : (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="h-8"
                      onClick={() => onMarkCorrect(answer.id)}
                    >
                      Mark Correct
                    </Button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-t border-border/70 p-4">
        <Input
          value={draftAnswer}
          onChange={(event) => onDraftChange(event.target.value)}
          placeholder="New answer"
          className="h-10 min-w-[220px] flex-1"
          aria-label="New answer"
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault()
              onAddAnswer()
            }
          }}
        />
        <Button
          type="button"
          className="h-10 gap-1.5 bg-emerald-600 px-4 text-white hover:bg-emerald-700"
          onClick={onAddAnswer}
        >
          <Plus className="size-4" aria-hidden="true" />
          Add
        </Button>
      </div>

      {errorMessage ? (
        <p className="px-4 pb-4 text-xs text-destructive">{errorMessage}</p>
      ) : null}
    </section>
  )
}
