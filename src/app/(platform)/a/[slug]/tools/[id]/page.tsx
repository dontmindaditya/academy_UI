import type { Metadata } from "next"

import Link from "next/link"
import { notFound } from "next/navigation"

import {
  ArrowLeft,
  ArrowRight,
  FileCode2,
  FileText,
  Wrench,
} from "lucide-react"

import CourseEditor from "@/components/staff/courses/course-editor"
import CourseStatus from "@/components/staff/courses/course-status"
import CourseCoverUpload from "@/components/staff/courses/course-cover-upload"
import CoursePriceForm from "@/components/staff/courses/course-price-form"
import CourseAccessSettings from "@/components/staff/courses/course-access-settings"
import CertificateSettings from "@/components/staff/courses/certificate-settings"
import DeleteCourseDialog from "@/components/staff/courses/delete-course-dialog"

import StatusBadge from "@/components/shared/status-badge"
import EmptyState from "@/components/shared/empty-state"

import { Button } from "@/components/ui/button"

import { requireAcademy } from "@/lib/auth"
import { can } from "@/lib/permissions"

import {
  getManagedCourse,
  getCourseSections,
} from "@/lib/courses"

import {
  saveCourse,
  setCourseStatus,
  saveCover,
  saveCertificate,
  saveJoining,
  savePrice,
  deleteCourse,
} from "../../courses/actions"

export const metadata: Metadata = {
  title: "Manage resource",
  description: "Manage educational scripts and learning tools.",
}

interface ToolPageProps {
  params: Promise<{
    slug: string
    id: string
  }>
}

export default async function ToolPage({
  params,
}: ToolPageProps) {
  const { slug, id } = await params

  const { academy, role } = await requireAcademy(
    slug,
    "content"
  )

  const resource = await getManagedCourse(academy.id, id)

  if (
    !resource ||
    !["script", "tool"].includes(resource.kind)
  ) {
    notFound()
  }

  const sections = await getCourseSections(
    academy.id,
    resource.id
  )

  const canManageSales = can(role, "sales")

  const isScript = resource.kind === "script"

  const ResourceIcon = isScript ? FileCode2 : Wrench

  const resourceLabel = isScript ? "Script" : "Tool"

  const basePath =
    `/a/${encodeURIComponent(slug)}/tools`

  const resourcePath =
    `${basePath}/${encodeURIComponent(resource.id)}`

  const cover = resource.cover
    ? `/a/${encodeURIComponent(slug)}/covers/${encodeURIComponent(resource.id)}`
    : null

  const resourceData = {
    id: resource.id,
    slug: resource.slug,
    title: resource.title,
    summary: resource.summary ?? "",
    description: resource.description ?? "",
    category: resource.category ?? "",
    kind: resource.kind,
    level: resource.level,
    status: resource.status,
    lessons: resource.lessons,
    seconds: resource.seconds,
    cover,
    open: resource.open,
    certificate: resource.certificate,
  }

  const lessons = sections.flatMap((section) =>
    section.lessons.map((lesson) => ({
      id: lesson.id,
      title: lesson.title,
      sectionTitle: section.title,
    }))
  )

  const firstLesson = lessons[0]

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8">
      {/* Page header */}

      <div className="space-y-5">
        <Link
          href={basePath}
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" />

          Back to scripts and tools
        </Link>

        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="flex min-w-0 items-start gap-4">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-muted">
              <ResourceIcon
                className="size-6 text-foreground"
                strokeWidth={1.7}
              />
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="break-words text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  {resource.title}
                </h1>

                <StatusBadge status={resource.status} />
              </div>

              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Manage your {resourceLabel.toLowerCase()},
                learning materials and access settings.
              </p>
            </div>
          </div>

          {firstLesson && (
            <Button
              asChild
              className="bg-primary text-primary-foreground hover:bg-primary"
            >
              <Link
                href={`${resourcePath}/lessons/${encodeURIComponent(firstLesson.id)}`}
              >
                Edit content

                <ArrowRight className="size-4" />
              </Link>
            </Button>
          )}
        </div>
      </div>

      {/* Main content */}

      <div className="grid items-start gap-7 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="min-w-0 space-y-7">
          {/* Resource information */}

          <CourseEditor
            key={resource.id}
            course={resourceData}
            action={saveCourse.bind(
              null,
              slug,
              resource.id
            )}
          />

          {/* Resource content */}

          <section className="overflow-hidden rounded-xl border border-border bg-card">
            <div className="border-b border-border p-5 sm:p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="font-semibold text-foreground">
                    {resourceLabel} content
                  </h2>

                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    Manage instructions, files and learning materials.
                  </p>
                </div>

                <span className="shrink-0 rounded-md bg-muted px-2.5 py-1 text-xs font-medium text-foreground">
                  {lessons.length}{" "}
                  {lessons.length === 1 ? "item" : "items"}
                </span>
              </div>
            </div>

            {lessons.length === 0 ? (
              <EmptyState
                icon={FileText}
                title="No content available"
                description="This resource does not have an associated lesson."
              />
            ) : (
              <div className="divide-y divide-border">
                {lessons.map((lesson) => (
                  <Link
                    key={lesson.id}
                    href={`${resourcePath}/lessons/${encodeURIComponent(lesson.id)}`}
                    className="flex items-center justify-between gap-4 p-5 hover:bg-muted sm:p-6"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted">
                        <FileText
                          className="size-5 text-muted-foreground"
                          strokeWidth={1.7}
                        />
                      </div>

                      <div className="min-w-0">
                        <h3 className="break-words text-sm font-medium text-foreground">
                          {lesson.title}
                        </h3>

                        <p className="mt-1 text-xs text-muted-foreground">
                          {lesson.sectionTitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2 text-sm font-medium text-foreground">
                      <span className="hidden sm:inline">
                        Edit content
                      </span>

                      <ArrowRight className="size-4" />
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </section>

          {/* Delete resource */}

          <DeleteCourseDialog
            title={resource.title}
            action={deleteCourse.bind(
              null,
              slug,
              resource.id
            )}
          />
        </div>

        {/* Right sidebar */}

        <aside className="min-w-0 space-y-6">
          <CourseStatus
            status={resource.status}
            canManage
            publishAction={setCourseStatus.bind(
              null,
              slug,
              resource.id,
              "published"
            )}
            unpublishAction={setCourseStatus.bind(
              null,
              slug,
              resource.id,
              "draft"
            )}
          />

          <CourseCoverUpload
            cover={cover}
            title={resource.title}
            action={saveCover.bind(
              null,
              slug,
              resource.id
            )}
          />

          <CertificateSettings
            enabled={resource.certificate}
            action={saveCertificate.bind(
              null,
              slug,
              resource.id
            )}
          />

          {canManageSales && (
            <>
              <CourseAccessSettings
                open={resource.open}
                canManage={canManageSales}
                action={saveJoining.bind(
                  null,
                  slug,
                  resource.id
                )}
              />

              <CoursePriceForm
                price={resource.priceInput ?? null}
                currency={academy.currency}
                canManage={canManageSales}
                action={savePrice.bind(
                  null,
                  slug,
                  resource.id
                )}
              />
            </>
          )}

          {/* Resource details */}

          <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
            <h2 className="font-semibold text-foreground">
              Resource details
            </h2>

            <dl className="mt-5 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-sm text-muted-foreground">
                  Content type
                </dt>

                <dd className="text-sm font-medium capitalize text-foreground">
                  {resource.kind}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-4">
                <dt className="text-sm text-muted-foreground">
                  Difficulty
                </dt>

                <dd className="text-sm font-medium capitalize text-foreground">
                  {resource.level === "all"
                    ? "All levels"
                    : resource.level}
                </dd>
              </div>

              <div className="flex items-start justify-between gap-4">
                <dt className="text-sm text-muted-foreground">
                  Category
                </dt>

                <dd className="break-words text-right text-sm font-medium text-foreground">
                  {resource.category || "Uncategorized"}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-4">
                <dt className="text-sm text-muted-foreground">
                  Visibility
                </dt>

                <dd>
                  <StatusBadge status={resource.status} />
                </dd>
              </div>

              <div className="flex items-center justify-between gap-4">
                <dt className="text-sm text-muted-foreground">
                  Certificate
                </dt>

                <dd className="text-sm font-medium text-foreground">
                  {resource.certificate
                    ? "Enabled"
                    : "Disabled"}
                </dd>
              </div>
            </dl>
          </section>
        </aside>
      </div>
    </div>
  )
}