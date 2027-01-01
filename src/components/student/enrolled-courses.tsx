import Image from "next/image"
import Link from "next/link"

import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock3,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"

import EmptyState from "@/components/shared/empty-state"

import { formatDuration } from "@/lib/utils"

import type { EnrolledCourse } from "@/types/course"

interface EnrolledCoursesProps {
  courses: EnrolledCourse[]
  limit?: number
  showHeader?: boolean
  viewAllHref?: string
}

export default function EnrolledCourses({
  courses,
  limit,
  showHeader = true,
  viewAllHref,
}: EnrolledCoursesProps) {
  const visibleCourses =
    limit !== undefined
      ? courses.slice(0, Math.max(0, limit))
      : courses

  return (
    <section className="space-y-5">
      {showHeader && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-lg font-semibold tracking-tight text-foreground">
                My courses
              </h2>

              <span className="rounded-md bg-muted px-2.5 py-1 text-xs font-medium text-foreground">
                {courses.length}
              </span>
            </div>

            <p className="mt-1 text-sm text-muted-foreground">
              Access your enrolled courses and track your progress.
            </p>
          </div>

          {viewAllHref && visibleCourses.length < courses.length && (
            <Link
              href={viewAllHref}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground"
            >
              View all

              <ArrowRight className="size-4" />
            </Link>
          )}
        </div>
      )}

      {visibleCourses.length === 0 ? (
        <div className="rounded-xl border border-border bg-card">
          <EmptyState
            icon={BookOpen}
            title="No enrolled courses"
            description="Your enrolled courses will appear here."
            action={
              <Button
                asChild
                className="bg-primary text-primary-foreground hover:bg-primary"
              >
                <Link href="/courses">
                  Browse courses

                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            }
          />
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {visibleCourses.map((course) => {
            const { done, total } = course.progress

            const percentage =
              total > 0
                ? Math.min(
                  100,
                  Math.max(0, Math.round((done / total) * 100))
                )
                : 0

            const completed = total > 0 && done >= total

            const href = `/learn/${encodeURIComponent(course.slug)}`

            return (
              <article
                key={course.id}
                className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-card"
              >
                <Link
                  href={href}
                  aria-label={`Open ${course.title}`}
                  className="relative block aspect-video overflow-hidden bg-muted"
                >
                  {course.cover ? (
                    <Image
                      src={course.cover}
                      alt={course.title}
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-muted">
                      <BookOpen
                        className="size-10 text-foreground/60"
                        strokeWidth={1.5}
                      />
                    </div>
                  )}

                  {completed && (
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-md border border-white/60 bg-background/95 px-2.5 py-1.5 text-xs font-medium text-foreground backdrop-blur-sm">
                      <CheckCircle2 className="size-3.5" />
                      Completed
                    </span>
                  )}
                </Link>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex flex-wrap items-center gap-2">
                    {course.category && (
                      <span className="rounded-md bg-muted px-2 py-1 text-xs font-medium text-foreground">
                        {course.category}
                      </span>
                    )}

                    <span className="text-xs capitalize text-muted-foreground">
                      {course.level === "all"
                        ? "All levels"
                        : course.level}
                    </span>
                  </div>

                  <h3 className="mt-3 break-words text-base font-semibold leading-6 text-foreground">
                    <Link
                      href={href}
                      className="hover:text-foreground"
                    >
                      {course.title}
                    </Link>
                  </h3>

                  <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <BookOpen className="size-3.5" />
                      {total} lessons
                    </span>

                    {course.seconds > 0 && (
                      <span className="inline-flex items-center gap-1.5">
                        <Clock3 className="size-3.5" />

                        {formatDuration(course.seconds)}
                      </span>
                    )}
                  </div>

                  <div className="mt-auto pt-6">
                    <div className="mb-2 flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">
                        {done} of {total} completed
                      </span>

                      <span className="font-semibold text-foreground">
                        {percentage}%
                      </span>
                    </div>

                    <Progress
                      value={percentage}
                      aria-label={`${course.title} progress`}
                      className="h-1.5 bg-muted [&>div]:bg-primary"
                    />

                    <Button
                      asChild
                      variant="outline"
                      className="mt-5 w-full justify-between border-border text-foreground/90 hover:bg-muted hover:text-foreground"
                    >
                      <Link href={href}>
                        {completed
                          ? "Review course"
                          : done > 0
                            ? "Continue learning"
                            : "Start course"}

                        <ArrowRight className="size-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </section>
  )
}