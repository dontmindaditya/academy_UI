"use client"

import { useState } from "react"

import {
  CheckCircle2,
  CircleHelp,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react"

import { Button } from "@/components/ui/button"

import ConfirmDialog from "@/components/shared/confirm-dialog"

import QuestionEditor from "./question-editor"
import PassMarkForm from "./pass-mark-form"

import { cn } from "@/lib/utils"

import type { StaffQuiz } from "@/types/quiz"

import type {
  ActionResult,
  FormAction,
} from "@/types/action-result"

interface QuizBuilderProps {
  quiz: StaffQuiz
  canManage: boolean
  savePassMarkAction: FormAction

  saveQuestionAction: (
    questionId: string | null,
    previous: ActionResult | null,
    data: FormData
  ) => Promise<ActionResult>

  removeQuestionAction: (
    questionId: string
  ) => Promise<ActionResult | void>
}

export default function QuizBuilder({
  quiz,
  canManage,
  savePassMarkAction,
  saveQuestionAction,
  removeQuestionAction,
}: QuizBuilderProps) {
  const [adding, setAdding] = useState(false)

  const [editingId, setEditingId] = useState<string | null>(
    null
  )

  const editing = adding || editingId !== null

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-foreground">
            Lesson quiz
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            {quiz.questions.length}{" "}
            {quiz.questions.length === 1 ? "question" : "questions"}
            {" · "}
            {quiz.passPercent}% passing score
          </p>
        </div>

        {canManage && (
          <Button
            type="button"
            onClick={() => setAdding(true)}
            disabled={editing}
            className="bg-primary text-primary-foreground hover:bg-primary"
          >
            <Plus className="size-4" />
            Add question
          </Button>
        )}
      </div>

      <PassMarkForm
        passPercent={quiz.passPercent}
        action={savePassMarkAction}
        disabled={!canManage}
      />

      {quiz.questions.length === 0 && !adding && (
        <div className="rounded-xl border border-dashed border-input bg-card px-5 py-12 text-center">
          <CircleHelp
            className="mx-auto size-8 text-slate-300"
            strokeWidth={1.5}
          />

          <h3 className="mt-4 font-medium text-foreground">
            No quiz questions yet
          </h3>

          <p className="mt-1 text-sm text-muted-foreground">
            Add questions to assess student understanding.
          </p>
        </div>
      )}

      <div className="space-y-4">
        {quiz.questions.map((question, index) => {
          if (editingId === question.id && canManage) {
            return (
              <QuestionEditor
                key={question.id}
                question={question}
                action={saveQuestionAction.bind(null, question.id)}
                onCancel={() => setEditingId(null)}
                onSaved={() => setEditingId(null)}
              />
            )
          }

          return (
            <article
              key={question.id}
              className="rounded-xl border border-border bg-card p-5 sm:p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-muted-foreground">
                    Question {index + 1}
                  </p>

                  <h3 className="mt-2 whitespace-pre-wrap break-words text-sm font-semibold leading-6 text-foreground">
                    {question.prompt}
                  </h3>
                </div>

                {canManage && (
                  <div className="flex shrink-0 gap-1">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      aria-label="Edit question"
                      disabled={editing}
                      onClick={() => setEditingId(question.id)}
                      className="size-8 text-muted-foreground"
                    >
                      <Pencil className="size-4" />
                    </Button>

                    <ConfirmDialog
                      title="Delete question?"
                      description="This question and its answer options will be permanently removed from the quiz."
                      confirmText="Delete question"
                      pendingText="Deleting..."
                      destructive
                      confirmAction={removeQuestionAction.bind(
                        null,
                        question.id
                      )}
                      trigger={
                        <Button
                          variant="ghost"
                          size="icon"
                          disabled={editing}
                          aria-label="Delete question"
                          className="size-8 text-muted-foreground hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 className="size-4" />
                        </Button>
                      }
                    />
                  </div>
                )}
              </div>

              <ol className="mt-5 space-y-2">
                {question.options.map((option, optionIndex) => {
                  const correct =
                    question.correct.includes(optionIndex)

                  return (
                    <li
                      key={optionIndex}
                      className={cn(
                        "flex items-start gap-3 rounded-lg px-4 py-3 text-sm",
                        correct
                          ? "bg-muted text-foreground"
                          : "bg-muted/50 text-muted-foreground"
                      )}
                    >
                      <span className="font-medium">
                        {String.fromCharCode(65 + optionIndex)}.
                      </span>

                      <span className="min-w-0 flex-1 break-words">
                        {option}
                      </span>

                      {correct && (
                        <CheckCircle2
                          className="size-4 shrink-0 text-foreground"
                          aria-label="Correct answer"
                        />
                      )}
                    </li>
                  )
                })}
              </ol>

              {question.explanation && (
                <div className="mt-5 border-t border-border pt-4">
                  <p className="text-xs font-medium text-muted-foreground">
                    Explanation
                  </p>

                  <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-6 text-muted-foreground">
                    {question.explanation}
                  </p>
                </div>
              )}
            </article>
          )
        })}
      </div>

      {adding && canManage && (
        <QuestionEditor
          action={saveQuestionAction.bind(null, null)}
          onCancel={() => setAdding(false)}
          onSaved={() => setAdding(false)}
        />
      )}
    </section>
  )
}