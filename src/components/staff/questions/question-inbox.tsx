"use client"

import { useMemo, useState } from "react"

import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  MessageSquare,
  Search,
  X,
} from "lucide-react"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

import ModerationActions from "./moderation-actions"
import StaffReplyForm from "./staff-reply-form"

import {
  cn,
  formatDateTime,
  getInitials,
} from "@/lib/utils"

import type { StaffQuestion } from "@/types/discussion"

import type { ActionResult } from "@/types/action-result"

type QuestionFilter = "all" | "unanswered" | "answered"

interface QuestionInboxProps {
  questions: StaffQuestion[]
  canModerate: boolean
  canReply: boolean

  answerAction: (
    questionId: string,
    previous: ActionResult | null,
    data: FormData
  ) => Promise<ActionResult>

  removeAction: (
    kind: "question" | "reply",
    id: string
  ) => Promise<ActionResult | void>
}

const filters = [
  {
    label: "All questions",
    value: "all",
  },
  {
    label: "Unanswered",
    value: "unanswered",
  },
  {
    label: "Answered",
    value: "answered",
  },
] as const

function isAnswered(question: StaffQuestion) {
  return (
    question.answered ??
    question.replies.some((reply) =>
      ["owner", "admin", "instructor", "support"].includes(
        reply.author.role
      )
    )
  )
}

export default function QuestionInbox({
  questions,
  canModerate,
  canReply,
  answerAction,
  removeAction,
}: QuestionInboxProps) {
  const [filter, setFilter] = useState<QuestionFilter>("all")
  const [search, setSearch] = useState("")
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const unansweredCount = useMemo(
    () => questions.filter((question) => !isAnswered(question)).length,
    [questions]
  )

  const filteredQuestions = useMemo(() => {
    const query = search.trim().toLowerCase()

    return questions.filter((question) => {
      const answered = isAnswered(question)

      if (filter === "answered" && !answered) return false
      if (filter === "unanswered" && answered) return false

      if (!query) return true

      return [
        question.body,
        question.author.name,
        question.courseTitle,
        question.lessonTitle,
      ].some((value) => value?.toLowerCase().includes(query))
    })
  }, [questions, filter, search])

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-foreground">
            Question inbox
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            {unansweredCount} unanswered questions
          </p>
        </div>

        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

          <Input
            type="text"
            aria-label="Search questions"
            placeholder="Search questions or students"
            value={search}
            maxLength={200}
            onChange={(event) => setSearch(event.target.value)}
            className="bg-card pl-10 pr-10"
          />

          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground/90"
            >
              <X className="size-4" />
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {filters.map((item) => (
          <button
            key={item.value}
            type="button"
            aria-pressed={filter === item.value}
            onClick={() => setFilter(item.value)}
            className={cn(
              "rounded-lg px-4 py-2 text-sm font-medium",
              filter === item.value
                ? "bg-muted text-foreground"
                : "text-muted-foreground hover:bg-muted"
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      {filteredQuestions.length === 0 ? (
        <div className="rounded-xl border border-border bg-card px-5 py-16 text-center">
          <MessageSquare
            className="mx-auto size-8 text-slate-300"
            strokeWidth={1.5}
          />

          <h3 className="mt-4 font-medium text-foreground">
            No questions found
          </h3>

          <p className="mt-1 text-sm text-muted-foreground">
            {search || filter !== "all"
              ? "Try changing your search or selected filter."
              : "Student questions will appear here."}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredQuestions.map((question) => {
            const expanded = expandedId === question.id
            const answered = isAnswered(question)

            return (
              <article
                key={question.id}
                className="overflow-hidden rounded-xl border border-border bg-card"
              >
                <div className="space-y-4 p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-semibold text-foreground">
                        {getInitials(question.author.name)}
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-foreground">
                          {question.author.name}
                        </p>

                        <time
                          dateTime={question.at}
                          className="mt-1 block text-xs text-muted-foreground"
                        >
                          {formatDateTime(question.at)}
                        </time>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium",
                          answered
                            ? "bg-muted text-foreground"
                            : "bg-amber-50 text-amber-700"
                        )}
                      >
                        {answered && (
                          <CheckCircle2 className="size-3.5" />
                        )}

                        {answered ? "Answered" : "Pending"}
                      </span>

                      <ModerationActions
                        kind="question"
                        canModerate={canModerate}
                        action={removeAction.bind(
                          null,
                          "question",
                          question.id
                        )}
                      />
                    </div>
                  </div>

                  {(question.courseTitle || question.lessonTitle) && (
                    <div className="flex items-start gap-2 text-xs text-muted-foreground">
                      <BookOpen className="mt-0.5 size-4 shrink-0" />

                      <span className="break-words">
                        {[
                          question.courseTitle,
                          question.lessonTitle,
                        ]
                          .filter(Boolean)
                          .join(" / ")}
                      </span>
                    </div>
                  )}

                  <p className="whitespace-pre-wrap break-words text-sm leading-7 text-foreground">
                    {question.body}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={`discussion-${question.id}`}
                      onClick={() =>
                        setExpandedId(expanded ? null : question.id)
                      }
                      className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
                    >
                      <MessageSquare className="size-4" />

                      {question.replies.length}{" "}
                      {question.replies.length === 1
                        ? "reply"
                        : "replies"}

                      <ChevronDown
                        className={cn(
                          "size-4",
                          expanded && "rotate-180"
                        )}
                      />
                    </button>

                    {canReply && !expanded && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setExpandedId(question.id)}
                      >
                        Reply
                      </Button>
                    )}
                  </div>
                </div>

                <div
                  id={`discussion-${question.id}`}
                  hidden={!expanded}
                  className="space-y-5 border-t border-border bg-muted/50 p-5 sm:p-6"
                >
                  {question.replies.map((reply) => (
                    <div
                      key={reply.id}
                      className="rounded-lg border border-border bg-card p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold text-muted-foreground">
                            {getInitials(reply.author.name)}
                          </div>

                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="text-sm font-medium text-foreground">
                                {reply.author.name}
                              </p>

                              <span className="rounded bg-muted px-2 py-0.5 text-[11px] capitalize text-foreground">
                                {reply.author.role}
                              </span>
                            </div>

                            <time
                              dateTime={reply.at}
                              className="mt-1 block text-xs text-muted-foreground"
                            >
                              {formatDateTime(reply.at)}
                            </time>
                          </div>
                        </div>

                        <ModerationActions
                          kind="reply"
                          canModerate={canModerate}
                          action={removeAction.bind(
                            null,
                            "reply",
                            reply.id
                          )}
                        />
                      </div>

                      <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-7 text-foreground/90">
                        {reply.body}
                      </p>
                    </div>
                  ))}

                  {canReply && (
                    <StaffReplyForm
                      questionId={question.id}
                      action={answerAction.bind(null, question.id)}
                    />
                  )}
                </div>
              </article>
            )
          })}
        </div>
      )}
    </section>
  )
}