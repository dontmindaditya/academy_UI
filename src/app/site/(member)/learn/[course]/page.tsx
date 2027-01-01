import type { Metadata } from "next"

import Link from "next/link"

import {
  notFound,
  redirect,
} from "next/navigation"

import {
  ArrowLeft,
  BookOpen,
} from "lucide-react"

import { Button } from "@/components/ui/button"

import { requireStudent } from "@/lib/auth"

import {
  getEnrolledCourse,
  getResumeLesson,
} from "@/lib/learning"

export const metadata: Metadata = {
  title: "Continue learning",

  robots: {
    index: false,
    follow: false,
  },
}

export const dynamic = "force-dynamic"

interface LearnCoursePageProps {
  params: Promise<{
    course: string
  }>
}

export default async function LearnCoursePage({
  params,
}: LearnCoursePageProps) {
  const context = await requireStudent()

  const { course } = await params

  if (
    !course ||
    course.length > 80 ||
    !/^[a-z0-9-]+$/.test(course)
  ) {
    notFound()
  }

  // The backend must check active membership, academy ownership,
  // enrollment status and access expiry.

  const enrolledCourse = await getEnrolledCourse(
    context,
    course
  )

  if (!enrolledCourse) {
    redirect("/no-access")
  }

  // Returns the last accessible lesson or the first
  // published lesson when the student has no history.

  const lesson = await getResumeLesson(
    context,
    enrolledCourse.id
  )

  if (lesson) {
    redirect(
      `/learn/${encodeURIComponent(enrolledCourse.slug)}/${encodeURIComponent(lesson.id)}`
    )
  }

  return (
    <div className="mx-auto flex min-h-[65vh] w-full max-w-2xl items-center justify-center">
      <section className="w-full rounded-xl border border-border bg-card px-6 py-12 text-center sm:px-10">
        <div className="mx-auto flex size-14 items-center justify-center rounded-xl bg-muted">
          <BookOpen
            className="size-7 text-foreground"
            strokeWidth={1.7}
          />
        </div>

        <h1 className="mt-6 break-words text-xl font-semibold tracking-tight text-foreground">
          {enrolledCourse.title}
        </h1>

        <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-muted-foreground">
          There are no published lessons available in this
          course yet. Please check back later.
        </p>

        <Button
          asChild
          variant="outline"
          className="mt-7"
        >
          <Link href="/learn">
            <ArrowLeft className="size-4" />

            Back to my learning
          </Link>
        </Button>
      </section>
    </div>
  )
}