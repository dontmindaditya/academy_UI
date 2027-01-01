import Link from "next/link"

import {
  Users,
  BookOpen,
  GraduationCap,
  MessageSquare,
  ArrowUpRight,
  Wallet,
} from "lucide-react"

import { formatCurrency } from "@/lib/utils"

interface OverviewCardsProps {
  slug: string
  students?: number
  courses?: number
  enrollments?: number
  unansweredQuestions?: number
  revenueCents?: number
  currency?: string

  links?: {
    students?: string
    courses?: string
    enrollments?: string
    questions?: string
    sales?: string
  }
}

export default function OverviewCards({
  students,
  courses,
  enrollments,
  unansweredQuestions,
  revenueCents,
  currency,
  links = {},
}: OverviewCardsProps) {
  const cards = [
    {
      label: "Total students",
      value: students?.toLocaleString("en-US"),
      icon: Users,
      href: links.students,
      background: "bg-muted",
      color: "text-foreground",
    },
    {
      label: "Total courses",
      value: courses?.toLocaleString("en-US"),
      icon: BookOpen,
      href: links.courses,
      background: "bg-muted",
      color: "text-foreground",
    },
    {
      label: "Enrollments",
      value: enrollments?.toLocaleString("en-US"),
      icon: GraduationCap,
      href: links.enrollments,
      background: "bg-muted",
      color: "text-muted-foreground",
    },
    {
      label: "Unanswered questions",
      value: unansweredQuestions?.toLocaleString("en-US"),
      icon: MessageSquare,
      href: links.questions,
      background: "bg-muted",
      color: "text-foreground",
    },
    {
      label: "Revenue",
      value:
        revenueCents !== undefined && currency
          ? formatCurrency(revenueCents, currency)
          : undefined,
      icon: Wallet,
      href: links.sales,
      background: "bg-muted",
      color: "text-foreground",
    },
  ].filter((card) => card.value !== undefined)

  if (!cards.length) return null

  return (
    <section
      aria-label="Academy overview"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-[repeat(auto-fit,minmax(190px,1fr))]"
    >
      {cards.map((card) => {
        const Icon = card.icon

        const content = (
          <>
            <div className="flex items-center justify-between">
              <div
                className={`rounded-lg p-2.5 ${card.background}`}
              >
                <Icon
                  className={`size-5 ${card.color}`}
                  strokeWidth={1.8}
                />
              </div>

              {card.href && (
                <ArrowUpRight className="size-4 text-muted-foreground" />
              )}
            </div>

            <div className="mt-5">
              <p className="text-sm text-muted-foreground">
                {card.label}
              </p>

              <p className="mt-1.5 break-words text-2xl font-semibold tracking-tight text-foreground">
                {card.value}
              </p>
            </div>
          </>
        )

        const className =
          "rounded-xl border border-border bg-card p-5"

        return card.href ? (
          <Link
            key={card.label}
            href={card.href}
            className={`${className} hover:border-border`}
          >
            {content}
          </Link>
        ) : (
          <div key={card.label} className={className}>
            {content}
          </div>
        )
      })}
    </section>
  )
}