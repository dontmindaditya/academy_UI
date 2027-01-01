import type { Metadata } from "next"

import Link from "next/link"

import {
  BookOpen,
  CheckCircle2,
  FilePenLine,
  Plus,
  Search,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

import PageHeader from "@/components/shared/page-header"

import CourseTable from "@/components/staff/courses/course-table"
import CreateCourseForm from "@/components/staff/courses/create-course-form"

import { requireAcademy } from "@/lib/auth"
import { getAcademyCourses } from "@/lib/courses"

import { createCourse } from "./actions"

import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Courses",
  description: "Create and manage your academy courses.",
}

interface CoursesPageProps {
  params: Promise<{
    slug: string
  }>

  searchParams: Promise<{
    q?: string
    status?: string
    create?: string
  }>
}

const filters = [
  {
    value: "all",
    label: "All courses",
  },
  {
    value: "published",
    label: "Published",
  },
  {
    value: "draft",
    label: "Drafts",
  },
] as const

export default async function CoursesPage({
  params,
  searchParams,
}: CoursesPageProps) {
  const { slug } = await params

  const { academy } = await requireAcademy(slug, "content")

  const query = await searchParams

  const search =
    typeof query.q === "string"
      ? query.q.trim().slice(0, 120)
      : ""

  const status =
    query.status === "published" || query.status === "draft"
      ? query.status
      : "all"

  const showCreateForm = query.create === "1"

  const data = await getAcademyCourses(academy.id)

  const courses = data.filter(
    (course) => course.kind === "course"
  )

  const publishedCount = courses.filter(
    (course) => course.status === "published"
  ).length

  const draftCount = courses.filter(
    (course) => course.status === "draft"
  ).length

  const basePath = `/a/${encodeURIComponent(slug)}/courses`

  const visibleCourses = courses
    .filter((course) => {
      if (status !== "all" && course.status !== status) {
        return false
      }

      if (!search) return true

      return [
        course.title,
        course.category,
        course.summary,
      ].some((value) =>
        value?.toLowerCase().includes(search.toLowerCase())
      )
    })
    .map((course) => ({
      id: course.id,
      title: course.title,
      kind: course.kind,
      status: course.status,
      lessons: course.lessons,
      students: course.students,
      cover: course.cover
        ? course.cover.startsWith("/")
          ? course.cover
          : `/a/${encodeURIComponent(slug)}/covers/${encodeURIComponent(course.id)}`
        : null,
    }))

  const statistics = [
    {
      label: "Total courses",
      value: courses.length,
      icon: BookOpen,
      background: "bg-muted",
      color: "text-foreground",
    },
    {
      label: "Published",
      value: publishedCount,
      icon: CheckCircle2,
      background: "bg-muted",
      color: "text-foreground",
    },
    {
      label: "Drafts",
      value: draftCount,
      icon: FilePenLine,
      background: "bg-muted",
      color: "text-foreground",
    },
  ]

  function filterHref(value: string) {
    const params = new URLSearchParams()

    if (search) {
      params.set("q", search)
    }

    if (value !== "all") {
      params.set("status", value)
    }

    const queryString = params.toString()

    return queryString
      ? `${basePath}?${queryString}`
      : basePath
  }

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8">
      <PageHeader
        title="Courses"
        description="Create courses, organize lessons and manage published content."
        actions={
          <Button
            asChild
            className="bg-primary text-primary-foreground hover:bg-primary"
          >
            <Link
              href={
                showCreateForm
                  ? basePath
                  : `${basePath}?create=1`
              }
            >
              {!showCreateForm && <Plus className="size-4" />}

              {showCreateForm ? "Cancel" : "Create course"}
            </Link>
          </Button>
        }
      />

      {showCreateForm && (
        <CreateCourseForm
          action={createCourse.bind(null, slug)}
        />
      )}

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {statistics.map((item) => {
          const Icon = item.icon

          return (
            <div
              key={item.label}
              className="flex items-center gap-4 rounded-xl border border-border bg-card p-5"
            >
              <div
                className={cn(
                  "flex size-11 shrink-0 items-center justify-center rounded-lg",
                  item.background
                )}
              >
                <Icon
                  className={cn("size-5", item.color)}
                  strokeWidth={1.8}
                />
              </div>

              <div>
                <p className="text-sm text-muted-foreground">
                  {item.label}
                </p>

                <p className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
                  {item.value.toLocaleString("en-US")}
                </p>
              </div>
            </div>
          )
        })}
      </section>

      <section className="space-y-5">
        <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <Link
                key={filter.value}
                href={filterHref(filter.value)}
                aria-current={
                  status === filter.value ? "page" : undefined
                }
                className={cn(
                  "rounded-lg px-4 py-2.5 text-sm font-medium",
                  status === filter.value
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground hover:bg-muted"
                )}
              >
                {filter.label}
              </Link>
            ))}
          </div>

          <form
            action={basePath}
            method="get"
            role="search"
            className="flex w-full max-w-md items-center gap-2"
          >
            {status !== "all" && (
              <input
                type="hidden"
                name="status"
                value={status}
              />
            )}

            <div className="relative min-w-0 flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

              <Input
                name="q"
                type="search"
                aria-label="Search courses"
                defaultValue={search}
                placeholder="Search courses"
                maxLength={120}
                className="h-10 bg-card pl-10"
              />
            </div>

            <Button
              type="submit"
              variant="outline"
              className="h-10 bg-card"
            >
              Search
            </Button>
          </form>
        </div>

        {(search || status !== "all") &&
          visibleCourses.length === 0 ? (
          <div className="rounded-xl border border-border bg-card px-5 py-16 text-center">
            <Search
              className="mx-auto size-8 text-slate-300"
              strokeWidth={1.5}
            />

            <h2 className="mt-4 font-medium text-foreground">
              No matching courses
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              Try another search or clear the current filters.
            </p>

            <Button
              asChild
              variant="outline"
              className="mt-5"
            >
              <Link href={basePath}>
                Clear filters
              </Link>
            </Button>
          </div>
        ) : (
          <CourseTable
            slug={slug}
            courses={visibleCourses}
          />
        )}
      </section>
    </div>
  )
}