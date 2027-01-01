import type { Metadata } from "next"

import Link from "next/link"

import { ArrowLeft, ArrowRight } from "lucide-react"

import PageHeader from "@/components/shared/page-header"
import QuestionInbox from "@/components/staff/questions/question-inbox"

import { Button } from "@/components/ui/button"

import { requireAcademy } from "@/lib/auth"
import { getStaffQuestions } from "@/lib/discussions"

import { cn } from "@/lib/utils"

import {
  answerQuestionAction,
  removePostAction,
} from "../actions"

export const metadata: Metadata = {
  title: "Questions",
  description: "Review and answer student questions.",
}

interface QuestionsPageProps {
  params: Promise<{
    slug: string
  }>

  searchParams: Promise<{
    view?: string
    page?: string
  }>
}

const PAGE_SIZE = 20

export default async function QuestionsPage({
  params,
  searchParams,
}: QuestionsPageProps) {
  const { slug } = await params

  const { academy } = await requireAcademy(slug, "questions")

  const query = await searchParams

  const showAll = query.view === "all"

  const requestedPage = Number(query.page)

  const page =
    Number.isSafeInteger(requestedPage) &&
      requestedPage > 0 &&
      requestedPage <= 100000
      ? requestedPage
      : 1

  const data = await getStaffQuestions(academy.id, {
    page,
    limit: PAGE_SIZE,
    includeAnswered: showAll,
  })

  const questions = data.items.map((question) => ({
    id: question.id,
    body: question.body,
    at: question.at,
    answered: question.answered,
    courseTitle: question.courseTitle,
    lessonTitle: question.lessonTitle,

    author: {
      id: question.author.id,
      name: question.author.name,
      role: question.author.role,
    },

    replies: question.replies.map((reply) => ({
      id: reply.id,
      body: reply.body,
      at: reply.at,

      author: {
        id: reply.author.id,
        name: reply.author.name,
        role: reply.author.role,
      },
    })),
  }))

  const totalPages = Math.ceil(data.total / PAGE_SIZE)

  const basePath =
    `/a/${encodeURIComponent(slug)}/questions`

  function pageHref(nextPage: number) {
    const params = new URLSearchParams()

    if (showAll) {
      params.set("view", "all")
    }

    params.set("page", String(nextPage))

    return `${basePath}?${params.toString()}`
  }

  return (
    <div className="mx-auto w-full max-w-5xl space-y-7">
      <PageHeader
        title="Student questions"
        description="Answer questions, review discussions and manage student conversations."
      />

      <div className="flex flex-wrap items-center gap-2">
        <Link
          href={basePath}
          aria-current={!showAll ? "page" : undefined}
          className={cn(
            "rounded-lg px-4 py-2.5 text-sm font-medium",
            !showAll
              ? "bg-muted text-foreground"
              : "text-muted-foreground hover:bg-muted"
          )}
        >
          Needs attention
        </Link>

        <Link
          href={`${basePath}?view=all`}
          aria-current={showAll ? "page" : undefined}
          className={cn(
            "rounded-lg px-4 py-2.5 text-sm font-medium",
            showAll
              ? "bg-muted text-foreground"
              : "text-muted-foreground hover:bg-muted"
          )}
        >
          All discussions
        </Link>
      </div>

      <QuestionInbox
        key={`${showAll}-${page}`}
        questions={questions}
        canModerate
        canReply
        answerAction={answerQuestionAction.bind(null, slug)}
        removeAction={removePostAction.bind(null, slug)}
      />

      {(totalPages > 1 || page > 1) && (
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            Page {page} of {Math.max(1, totalPages)}
          </p>

          <div className="flex gap-2">
            {page > 1 && (
              <Button asChild variant="outline">
                <Link href={pageHref(page - 1)}>
                  <ArrowLeft className="size-4" />

                  Previous
                </Link>
              </Button>
            )}

            {page < totalPages && (
              <Button asChild variant="outline">
                <Link href={pageHref(page + 1)}>
                  Next

                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}