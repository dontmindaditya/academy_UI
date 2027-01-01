import Image from "next/image"
import Link from "next/link"

import {
  ArrowRight,
  BookOpen,
  Clock3,
  Layers3,
} from "lucide-react"

import { formatDuration } from "@/lib/utils"

import type { CourseCardData } from "@/types/course"

interface RecommendedCoursesProps {
  courses: CourseCardData[]
  limit?: number
  title?: string
}

export default function RecommendedCourses({
  courses,
  limit = 3,
  title = "Explore more courses",
}: RecommendedCoursesProps) {
  const visibleCourses = courses.slice(0, Math.max(0, limit))

  if (!visibleCourses.length) return null

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            {title}
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Discover more subjects available at your academy.
          </p>
        </div>

        <Link
          href="/courses"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-foreground"
        >
          Browse catalogue

          <ArrowRight className="size-4" />
        </Link>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {visibleCourses.map((course) => {
          const href = `/courses/${encodeURIComponent(course.slug)}`

          return (
            <article
              key={course.id}
              className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-card"
            >
              <Link
                href={href}
                aria-label={`View ${course.title}`}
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
                    <Layers3
                      className="size-11 text-foreground/60"
                      strokeWidth={1.5}
                    />
                  </div>
                )}
              </Link>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex flex-wrap items-center gap-2">
                  {course.category && (
                    <span className="rounded-md bg-muted px-2.5 py-1 text-xs font-medium text-foreground">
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

                {course.summary && (
                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground">
                    {course.summary}
                  </p>
                )}

                <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                  {course.lessons > 0 && (
                    <span className="inline-flex items-center gap-1.5">
                      <BookOpen className="size-3.5" />

                      {course.lessons} lessons
                    </span>
                  )}

                  {course.seconds > 0 && (
                    <span className="inline-flex items-center gap-1.5">
                      <Clock3 className="size-3.5" />

                      {formatDuration(course.seconds)}
                    </span>
                  )}
                </div>

                <div className="mt-auto pt-5">
                  <div className="flex items-center justify-between gap-3 border-t border-border pt-4">
                    <span className="text-xs font-medium capitalize text-muted-foreground">
                      {course.kind}
                    </span>

                    <Link
                      href={href}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-foreground"
                    >
                      View details

                      <ArrowRight className="size-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}