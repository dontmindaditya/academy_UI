import Link from "next/link"
import { ArrowRight, BookOpen } from "lucide-react"

import { Button } from "@/components/ui/button"

interface WelcomeSectionProps {
  name: string
  enrolledCourses: number
  completedCourses?: number
  academyName?: string
  currentDate?: string
}

function getWelcomeMessage(
  enrolledCourses: number,
  completedCourses: number
) {
  if (enrolledCourses === 0) {
    return "Explore the course catalogue and choose what you'd like to learn first."
  }

  if (
    enrolledCourses > 0 &&
    completedCourses === enrolledCourses
  ) {
    return "You've completed all your current courses. Take a look at what else is available."
  }

  const remaining = enrolledCourses - completedCourses

  if (remaining === 1) {
    return "You have one course left to complete. Pick up where you left off."
  }

  return `You have ${remaining} courses in progress. Continue learning at your own pace.`
}

export default function WelcomeSection({
  name,
  enrolledCourses,
  completedCourses = 0,
  academyName = "ScholarOak Academy",
  currentDate,
}: WelcomeSectionProps) {
  const firstName = name.trim().split(/\s+/)[0]

  const completed = Math.min(
    enrolledCourses,
    Math.max(0, completedCourses)
  )

  const message = getWelcomeMessage(
    enrolledCourses,
    completed
  )

  const greeting =
    enrolledCourses === 0
      ? "Welcome"
      : "Welcome back"

  return (
    <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-sm font-medium text-foreground">
            {academyName}
          </p>

          {currentDate && (
            <>
              <span
                aria-hidden="true"
                className="text-slate-300"
              >
                ·
              </span>

              <time
                dateTime={currentDate}
                className="text-sm text-muted-foreground"
              >
                {new Date(
                  `${currentDate}T00:00:00Z`
                ).toLocaleDateString("en-US", {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                  timeZone: "UTC",
                })}
              </time>
            </>
          )}
        </div>

        <h2 className="mt-2 break-words text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          {greeting}
          {firstName ? `, ${firstName}` : ""}
        </h2>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
          {message}
        </p>
      </div>

      <Button
        asChild
        variant="outline"
        className="h-11 w-fit shrink-0 border-border bg-card px-4 text-foreground/90 hover:border-border hover:bg-muted hover:text-foreground"
      >
        <Link href="/courses">
          <BookOpen className="size-4" />

          Explore courses

          <ArrowRight className="size-4" />
        </Link>
      </Button>
    </section>
  )
}