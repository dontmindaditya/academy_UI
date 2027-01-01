import type { Metadata } from "next"

import { notFound } from "next/navigation"
import Link from "next/link"

import { ArrowLeft } from "lucide-react"

import CourseEditor from "@/components/staff/courses/course-editor"
import CourseStatus from "@/components/staff/courses/course-status"
import CoursePriceForm from "@/components/staff/courses/course-price-form"
import CourseCoverUpload from "@/components/staff/courses/course-cover-upload"
import CourseAccessSettings from "@/components/staff/courses/course-access-settings"
import CertificateSettings from "@/components/staff/courses/certificate-settings"
import CurriculumBuilder from "@/components/staff/courses/curriculum-builder"
import DeleteCourseDialog from "@/components/staff/courses/delete-course-dialog"

import StatusBadge from "@/components/shared/status-badge"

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
  addSection,
  renameSection,
  deleteSection,
  addLesson,
  moveItem,
} from "../actions"

export const metadata: Metadata = {
  title: "Manage course",
}

interface CoursePageProps {
  params: Promise<{
    slug: string
    id: string
  }>
}

export default async function CoursePage({
  params,
}: CoursePageProps) {
  const { slug, id } = await params

  const { academy, role } = await requireAcademy(slug, "content")

  const course = await getManagedCourse(academy.id, id)

  if (!course) {
    notFound()
  }

  const sections = await getCourseSections(
    academy.id,
    course.id
  )

  const canManageSales = can(role, "sales")

  const cover = course.cover
    ? `/a/${encodeURIComponent(slug)}/covers/${encodeURIComponent(course.id)}`
    : null

  const courseData = {
    id: course.id,
    slug: course.slug,
    title: course.title,
    summary: course.summary ?? "",
    description: course.description ?? "",
    category: course.category ?? "",
    kind: course.kind,
    level: course.level,
    status: course.status,
    lessons: course.lessons,
    seconds: course.seconds,
    cover,
    open: course.open,
    certificate: course.certificate,
  }

  const curriculum = sections.map((section) => ({
    id: section.id,
    title: section.title,

    lessons: section.lessons.map((lesson) => ({
      id: lesson.id,
      title: lesson.title,
      seconds: lesson.seconds ?? null,
    })),
  }))

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8">
      <div className="space-y-4">
        <Link
          href={`/a/${encodeURIComponent(slug)}/courses`}
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back to courses
        </Link>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="break-words text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {course.title}
              </h1>

              <StatusBadge status={course.status} />
            </div>

            <p className="mt-2 text-sm text-muted-foreground">
              Manage course information, curriculum and access.
            </p>
          </div>
        </div>
      </div>

      <div className="grid items-start gap-7 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="min-w-0 space-y-7">
          <CourseEditor
            key={course.id}
            course={courseData}
            action={saveCourse.bind(null, slug, course.id)}
          />

          <CurriculumBuilder
            slug={slug}
            courseId={course.id}
            sections={curriculum}
            addSectionAction={addSection.bind(
              null,
              slug,
              course.id
            )}
            renameSectionAction={renameSection.bind(
              null,
              slug
            )}
            deleteSectionAction={deleteSection.bind(
              null,
              slug
            )}
            addLessonAction={addLesson.bind(
              null,
              slug,
              course.id
            )}
            moveItemAction={moveItem.bind(null, slug)}
          />

          <DeleteCourseDialog
            title={course.title}
            action={deleteCourse.bind(
              null,
              slug,
              course.id
            )}
          />
        </div>

        <aside className="min-w-0 space-y-6">
          <CourseStatus
            status={course.status}
            canManage
            publishAction={setCourseStatus.bind(
              null,
              slug,
              course.id,
              "published"
            )}
            unpublishAction={setCourseStatus.bind(
              null,
              slug,
              course.id,
              "draft"
            )}
          />

          <CourseCoverUpload
            cover={cover}
            title={course.title}
            action={saveCover.bind(null, slug, course.id)}
          />

          <CertificateSettings
            enabled={course.certificate}
            action={saveCertificate.bind(
              null,
              slug,
              course.id
            )}
          />

          {canManageSales && (
            <>
              <CourseAccessSettings
                open={course.open}
                canManage={canManageSales}
                action={saveJoining.bind(
                  null,
                  slug,
                  course.id
                )}
              />

              <CoursePriceForm
                price={course.priceInput ?? null}
                currency={academy.currency}
                canManage={canManageSales}
                action={savePrice.bind(
                  null,
                  slug,
                  course.id
                )}
              />
            </>
          )}
        </aside>
      </div>
    </div>
  )
}