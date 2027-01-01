import type { Metadata } from "next"

import Image from "next/image"
import Link from "next/link"

import {
  notFound,
  redirect,
} from "next/navigation"

import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock3,
  FileText,
  GraduationCap,
  Layers3,
  LockKeyhole,
  PlayCircle,
} from "lucide-react"

import { Button } from "@/components/ui/button"

import ActionForm from "@/components/shared/action-form"

import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

import { requireSiteAcademy } from "@/lib/academy"
import { getCurrentUser } from "@/lib/auth"

import { getPublicCourse } from "@/lib/courses"
import { isStripeEnabled } from "@/lib/stripe"

import { formatDuration } from "@/lib/utils"

import {
  joinAction,
  askAction,
  buyAction,
} from "./actions"

export const metadata: Metadata = {
  title: "Course details",
  description: "Explore course content, curriculum and enrollment options.",
}

export const dynamic = "force-dynamic"

interface CoursePageProps {
  params: Promise<{
    course: string
  }>

  searchParams: Promise<{
    error?: string
  }>
}

export default async function CoursePage({
  params,
  searchParams,
}: CoursePageProps) {
  const academy = await requireSiteAcademy()

  const { course: courseSlug } = await params
  const query = await searchParams

  if (!/^[a-z0-9-]{3,80}$/.test(courseSlug)) {
    notFound()
  }

  const user = await getCurrentUser()

  // The helper must exclude drafts and private lesson content.
  // Access and payment state must belong to the current user.

  const data = await getPublicCourse({
    academyId: academy.id,
    slug: courseSlug,
    userId: user?.id ?? null,
  })

  if (!data) {
    notFound()
  }

  const {
    course,
    parts,
    cover,
    price,
    open,
    asked,
  } = data

  const coursePath =
    `/courses/${encodeURIComponent(course.slug)}`

  const learningPath =
    `/learn/${encodeURIComponent(course.slug)}`

  const loginPath =
    `/login?next=${encodeURIComponent(coursePath)}`

  const totalLessons = parts.reduce(
    (total, section) => total + section.lessons.length,
    0
  )

  const totalSeconds = parts.reduce(
    (total, section) =>
      total +
      section.lessons.reduce(
        (sum, lesson) => sum + (lesson.seconds ?? 0),
        0
      ),
    0
  )

  const paymentsEnabled = isStripeEnabled()

  const courseId = course.id

  async function enroll() {
    "use server"

    const result = await joinAction(courseId)

    if (result && "error" in result) {
      redirect(`${coursePath}?error=enrollment`)
    }
  }

  async function purchase() {
    "use server"

    const result = await buyAction(courseId)

    if (result && "error" in result) {
      redirect(`${coursePath}?error=payment`)
    }
  }

  return (
    <main className="min-h-dvh bg-[var(--academy-shell,#F4F4F5)]">
      <div className="mx-auto w-full max-w-7xl space-y-8 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <Link
          href="/courses"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" />

          All courses
        </Link>

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
          <div className="min-w-0 space-y-8">
            {/* Course header */}

            <section className="space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                {course.category && (
                  <span className="rounded-md bg-muted px-3 py-1.5 text-xs font-medium text-foreground">
                    {course.category}
                  </span>
                )}

                <span className="rounded-md border border-border bg-card px-3 py-1.5 text-xs font-medium capitalize text-muted-foreground">
                  {course.kind}
                </span>
              </div>

              <h1 className="max-w-3xl break-words text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                {course.title}
              </h1>

              {course.summary && (
                <p className="max-w-2xl break-words text-base leading-7 text-muted-foreground sm:text-lg">
                  {course.summary}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-2">
                  <BookOpen className="size-4 text-foreground" />

                  {totalLessons} lessons
                </span>

                {totalSeconds > 0 && (
                  <span className="inline-flex items-center gap-2">
                    <Clock3 className="size-4 text-foreground" />

                    {formatDuration(totalSeconds)}
                  </span>
                )}

                <span className="inline-flex items-center gap-2 capitalize">
                  <Layers3 className="size-4 text-foreground" />

                  {course.level === "all"
                    ? "All levels"
                    : course.level}
                </span>
              </div>
            </section>

            {/* Course description */}

            {course.description && (
              <section className="rounded-xl border border-border bg-card p-5 sm:p-7">
                <h2 className="text-lg font-semibold tracking-tight text-foreground">
                  About this course
                </h2>

                <div className="mt-5 whitespace-pre-wrap break-words text-sm leading-7 text-muted-foreground sm:text-base">
                  {course.description}
                </div>
              </section>
            )}

            {/* Curriculum */}

            <section className="overflow-hidden rounded-xl border border-border bg-card">
              <div className="border-b border-border p-5 sm:p-7">
                <h2 className="text-lg font-semibold tracking-tight text-foreground">
                  Course curriculum
                </h2>

                <p className="mt-1 text-sm text-muted-foreground">
                  {parts.length} sections · {totalLessons} lessons
                </p>
              </div>

              {parts.length === 0 ? (
                <div className="px-6 py-12 text-center">
                  <BookOpen className="mx-auto size-8 text-slate-300" />

                  <p className="mt-3 text-sm text-muted-foreground">
                    Curriculum information is currently unavailable.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-border">
                  {parts.map((section, sectionIndex) => (
                    <details
                      key={section.id ?? sectionIndex}
                      open={sectionIndex === 0}
                      className="group"
                    >
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 bg-muted/50 px-5 py-5 sm:px-7 [&::-webkit-details-marker]:hidden">
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-muted-foreground">
                            Section {sectionIndex + 1}
                          </p>

                          <h3 className="mt-1 break-words text-sm font-semibold text-foreground">
                            {section.title}
                          </h3>
                        </div>

                        <div className="flex shrink-0 items-center gap-3">
                          <span className="hidden text-xs text-muted-foreground sm:inline">
                            {section.lessons.length} lessons
                          </span>

                          <ChevronDown className="size-4 text-muted-foreground group-open:rotate-180" />
                        </div>
                      </summary>

                      <div className="divide-y divide-border">
                        {section.lessons.map(
                          (lesson, lessonIndex) => (
                            <div
                              key={lesson.id ?? lessonIndex}
                              className="flex items-center justify-between gap-4 px-5 py-4 sm:px-7"
                            >
                              <div className="flex min-w-0 items-center gap-3">
                                {lesson.seconds ? (
                                  <PlayCircle className="size-4 shrink-0 text-muted-foreground" />
                                ) : (
                                  <FileText className="size-4 shrink-0 text-muted-foreground" />
                                )}

                                <span className="break-words text-sm leading-6 text-foreground/90">
                                  {lesson.title}
                                </span>
                              </div>

                              <div className="flex shrink-0 items-center gap-3">
                                {typeof lesson.seconds ===
                                  "number" &&
                                  lesson.seconds > 0 && (
                                    <span className="text-xs tabular-nums text-muted-foreground">
                                      {formatDuration(
                                        lesson.seconds
                                      )}
                                    </span>
                                  )}

                                {!open && (
                                  <LockKeyhole className="size-3.5 text-muted-foreground" />
                                )}
                              </div>
                            </div>
                          )
                        )}
                      </div>
                    </details>
                  ))}
                </div>
              )}
            </section>
          </div>

          {/* Enrollment sidebar */}

          <aside className="min-w-0 space-y-6 lg:sticky lg:top-24">
            <section className="overflow-hidden rounded-xl border border-border bg-card">
              <div className="relative aspect-video overflow-hidden bg-muted">
                {cover ? (
                  <Image
                    src={cover}
                    alt={course.title}
                    fill
                    priority
                    unoptimized
                    sizes="(max-width: 1024px) 100vw, 380px"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <GraduationCap
                      className="size-16 text-foreground/60"
                      strokeWidth={1.4}
                    />
                  </div>
                )}
              </div>

              <div className="space-y-6 p-5 sm:p-6">
                {open ? (
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="size-5 text-foreground" />

                    <span className="font-semibold text-foreground">
                      You're enrolled
                    </span>
                  </div>
                ) : (
                  <div>
                    <p className="text-xs text-muted-foreground">
                      Course access
                    </p>

                    <p className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
                      {price ||
                        (course.open
                          ? "Free"
                          : "Request access")}
                    </p>
                  </div>
                )}

                {query.error === "enrollment" && (
                  <p
                    role="alert"
                    className="rounded-lg bg-red-50 p-3 text-sm text-red-700"
                  >
                    Unable to enroll in this course.
                  </p>
                )}

                {query.error === "payment" && (
                  <p
                    role="alert"
                    className="rounded-lg bg-red-50 p-3 text-sm text-red-700"
                  >
                    Unable to start checkout.
                  </p>
                )}

                {open ? (
                  <Button
                    asChild
                    className="h-11 w-full bg-primary text-primary-foreground hover:bg-primary"
                  >
                    <Link href={learningPath}>
                      Continue learning

                      <ArrowRight className="size-4" />
                    </Link>
                  </Button>
                ) : !user ? (
                  <Button
                    asChild
                    className="h-11 w-full bg-primary text-primary-foreground hover:bg-primary"
                  >
                    <Link href={loginPath}>
                      Sign in to continue

                      <ArrowRight className="size-4" />
                    </Link>
                  </Button>
                ) : price ? (
                  <div className="space-y-3">
                    <form action={purchase}>
                      <Button
                        type="submit"
                        disabled={
                          !paymentsEnabled ||
                          data.lastOrderStatus === "pending"
                        }
                        className="h-11 w-full bg-primary text-primary-foreground hover:bg-primary"
                      >
                        {data.lastOrderStatus === "pending"
                          ? "Payment pending"
                          : "Purchase course"}

                        <ArrowRight className="size-4" />
                      </Button>
                    </form>

                    {!paymentsEnabled && (
                      <p className="text-xs leading-5 text-muted-foreground">
                        Online payments are currently unavailable.
                      </p>
                    )}
                  </div>
                ) : course.open ? (
                  <form action={enroll}>
                    <Button
                      type="submit"
                      className="h-11 w-full bg-primary text-primary-foreground hover:bg-primary"
                    >
                      Enroll now

                      <ArrowRight className="size-4" />
                    </Button>
                  </form>
                ) : asked === "open" ? (
                  <div className="rounded-lg bg-amber-50 p-4">
                    <p className="text-sm font-medium text-amber-800">
                      Access request pending
                    </p>

                    <p className="mt-1 text-xs leading-5 text-amber-700">
                      Your request is awaiting approval from the academy.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {asked === "declined" && (
                      <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
                        Your previous access request was declined.
                      </p>
                    )}

                    <ActionForm
                      action={askAction.bind(null, course.id)}
                      submit="Request access"
                      pendingText="Submitting..."
                      className="space-y-4"
                      buttonClassName="h-11 w-full bg-primary text-primary-foreground hover:bg-primary"
                    >
                      <div className="space-y-2">
                        <Label htmlFor="access-note">
                          Message to the academy
                        </Label>

                        <Textarea
                          id="access-note"
                          name="note"
                          placeholder="Add an optional message..."
                          maxLength={500}
                          rows={4}
                          className="resize-y"
                        />
                      </div>
                    </ActionForm>
                  </div>
                )}

                <div className="space-y-4 border-t border-border pt-5">
                  <h3 className="text-sm font-semibold text-foreground">
                    Course information
                  </h3>

                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <BookOpen className="size-4 text-foreground" />

                    {totalLessons} lessons
                  </div>

                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Layers3 className="size-4 text-foreground" />

                    {parts.length} sections
                  </div>

                  {totalSeconds > 0 && (
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <Clock3 className="size-4 text-foreground" />

                      {formatDuration(totalSeconds)} of content
                    </div>
                  )}

                  {course.certificate && (
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <Award className="size-4 text-foreground" />

                      Completion certificate
                    </div>
                  )}
                </div>
              </div>
            </section>
          </aside>
        </div>
      </div>
    </main>
  )
}