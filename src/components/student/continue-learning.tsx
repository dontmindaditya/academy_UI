import Image from "next/image"
import Link from "next/link"

import {
  ArrowRight,
  BookOpen,
  Play,
  CheckCircle2,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"

import type { LastLesson } from "@/types/lesson"
import type { EnrolledCourse } from "@/types/course"

interface ContinueLearningProps {
  lastLesson?: LastLesson | null
  courses: EnrolledCourse[]
}

export default function ContinueLearning({
  lastLesson,
  courses,
}: ContinueLearningProps) {
  const lastCourse = courses.find(
    (course) => course.slug === lastLesson?.courseSlug
  )

  const incompleteCourse = courses.find(
    (course) =>
      course.progress.total > 0 &&
      course.progress.done < course.progress.total
  )

  const course =
    lastCourse &&
      lastCourse.progress.done < lastCourse.progress.total
      ? lastCourse
      : incompleteCourse

  if (!courses.length) {
    return (
      <section className="rounded-xl border border-border bg-card p-6 sm:p-8">
        <div className="max-w-lg">
          <div className="inline-flex rounded-lg bg-muted p-3">
            <BookOpen className="size-6 text-foreground" />
          </div>

          <h2 className="mt-5 text-xl font-semibold tracking-tight text-foreground">
            Start your first course
          </h2>

          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Explore the course catalogue and find something
            you would like to learn.
          </p>

          <Button
            asChild
            className="mt-6 bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <Link href="/courses">
              Browse courses

              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </section>
    )
  }

  if (!course) {
    const allCompleted = courses.every(
      (item) =>
        item.progress.total > 0 &&
        item.progress.done >= item.progress.total
    )

    return (
      <section className="rounded-xl border border-border bg-card p-6 sm:p-8">
        <CheckCircle2 className="size-8 text-foreground" />

        <h2 className="mt-4 text-xl font-semibold text-foreground">
          {allCompleted
            ? "You're all caught up"
            : "Your courses are ready"}
        </h2>

        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          {allCompleted
            ? "You've completed your current courses. Explore more subjects whenever you're ready."
            : "Check your enrolled courses for available learning materials."}
        </p>

        <Button asChild variant="outline" className="mt-5">
          <Link href="/courses">
            Explore courses
            <ArrowRight className="size-4" />
          </Link>
        </Button>
      </section>
    )
  }

  const { done, total } = course.progress

  const percentage =
    total > 0
      ? Math.min(100, Math.max(0, Math.round((done / total) * 100)))
      : 0

  const hasLastLesson =
    lastLesson && course.slug === lastLesson.courseSlug

  const href = hasLastLesson
    ? `/learn/${encodeURIComponent(course.slug)}/${encodeURIComponent(lastLesson.id)}`
    : `/learn/${encodeURIComponent(course.slug)}`

  return (
    <section className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="grid items-stretch md:grid-cols-[minmax(0,1fr)_42%]">
        <div className="order-2 flex flex-col justify-center p-6 sm:p-8 md:order-1">
          <div className="flex items-center gap-2 text-sm font-medium text-foreground">
            <BookOpen className="size-4" />

            {done > 0 || hasLastLesson
              ? "Continue learning"
              : "Start learning"}
          </div>

          <h2 className="mt-4 break-words text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-3xl">
            {course.title}
          </h2>

          {hasLastLesson && (
            <div className="mt-5">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Last lesson
              </p>

              <p className="mt-1.5 break-words text-sm font-medium leading-6 text-foreground/90">
                {lastLesson.title}
              </p>
            </div>
          )}

          <div className="mt-7 space-y-2.5">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs text-muted-foreground">
                {done} of {total} lessons completed
              </p>

              <span className="text-sm font-semibold text-foreground">
                {percentage}%
              </span>
            </div>

            <Progress
              aria-label="Course completion"
              value={percentage}
              className="h-2 bg-muted [&>div]:bg-primary"
            />
          </div>

          <div className="mt-7">
            <Button
              asChild
              className="h-11 bg-primary px-5 text-primary-foreground hover:bg-primary"
            >
              <Link href={href}>
                <Play className="size-4 fill-current" />

                {done > 0 || hasLastLesson
                  ? "Resume lesson"
                  : "Start course"}

                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="relative order-1 min-h-48 overflow-hidden bg-muted md:order-2 md:min-h-80">
          {course.cover ? (
            <Image
              src={course.cover}
              alt={course.title}
              fill
              unoptimized
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <BookOpen
                className="size-16 text-foreground/50"
                strokeWidth={1.3}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}