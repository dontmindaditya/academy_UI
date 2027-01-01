import {
  BookOpen,
  CalendarDays,
  GraduationCap,
  Mail,
  Award,
} from "lucide-react"

import { Progress } from "@/components/ui/progress"

import StatusBadge from "@/components/shared/status-badge"

import RevokeAccessDialog from "./revoke-access-dialog"
import DeleteStudentDialog from "./delete-student-dialog"
import GrantAccessForm from "./grant-access-form"
import MembershipForm from "./membership-form"

import { formatDate, getInitials } from "@/lib/utils"

import type { ReactNode } from "react"
import type { StudentDetails } from "@/types/student"

import type {
  FormAction,
  ActionResult,
} from "@/types/action-result"

interface StudentProfileProps {
  student: StudentDetails

  availableCourses: {
    id: string
    title: string
  }[]

  canManage: boolean
  canDelete: boolean

  grantAction: FormAction
  membershipAction: FormAction

  revokeAction: (
    courseId: string
  ) => Promise<ActionResult | void>

  deleteAction: () => Promise<ActionResult | void>

  certificates?: ReactNode
  allowedRoles?: string[]
  minimumDate?: string
}

export default function StudentProfile({
  student,
  availableCourses,
  canManage,
  canDelete,
  grantAction,
  membershipAction,
  revokeAction,
  deleteAction,
  certificates,
  allowedRoles = [],
  minimumDate,
}: StudentProfileProps) {
  const progressMap = new Map(
    student.progress.map((item) => [item.courseId, item])
  )

  const completedCourses = student.progress.filter(
    (item) =>
      item.total > 0 && item.completed >= item.total
  ).length

  const statistics = [
    {
      label: "Enrolled courses",
      value: student.courses.length,
      icon: BookOpen,
    },
    {
      label: "Completed courses",
      value: completedCourses,
      icon: GraduationCap,
    },
    {
      label: "Certificates",
      value: student.certificates.length,
      icon: Award,
    },
  ]

  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-border bg-card p-5 sm:p-7">
        <div className="flex flex-wrap items-center gap-5">
          <div className="flex size-16 shrink-0 items-center justify-center rounded-full bg-muted text-xl font-semibold text-foreground">
            {getInitials(student.name || student.email)}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="break-words text-xl font-semibold tracking-tight text-foreground">
                {student.name}
              </h1>

              <StatusBadge status={student.status} />
            </div>

            <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
              <span className="flex min-w-0 items-center gap-2 text-sm text-muted-foreground">
                <Mail className="size-4 shrink-0" />

                <span className="break-all">
                  {student.email}
                </span>
              </span>

              {student.joinedAt && (
                <span className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CalendarDays className="size-4" />
                  Joined {formatDate(student.joinedAt)}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="mt-7 grid gap-4 border-t border-border pt-6 sm:grid-cols-3">
          {statistics.map((item) => {
            const Icon = item.icon

            return (
              <div
                key={item.label}
                className="flex items-center gap-3"
              >
                <div className="rounded-lg bg-muted/50 p-3">
                  <Icon className="size-5 text-foreground" />
                </div>

                <div>
                  <p className="text-xs text-muted-foreground">
                    {item.label}
                  </p>

                  <p className="mt-1 text-xl font-semibold text-foreground">
                    {item.value}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="min-w-0 space-y-6">
          <section className="rounded-xl border border-border bg-card">
            <div className="border-b border-border px-5 py-4">
              <h2 className="font-semibold text-foreground">
                Course access
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                Current enrollments and learning progress.
              </p>
            </div>

            {student.courses.length === 0 ? (
              <div className="px-5 py-10 text-center">
                <BookOpen className="mx-auto size-7 text-slate-300" />

                <p className="mt-3 text-sm text-muted-foreground">
                  This student has no course enrollments.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-border">
                {student.courses.map((course) => {
                  const progress = progressMap.get(course.courseId)

                  const percentage =
                    progress && progress.total > 0
                      ? Math.min(
                        100,
                        Math.max(
                          0,
                          Math.round(
                            (progress.completed / progress.total) *
                            100
                          )
                        )
                      )
                      : 0

                  return (
                    <article
                      key={course.courseId}
                      className="space-y-4 p-5"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <h3 className="break-words text-sm font-semibold text-foreground">
                            {course.courseTitle}
                          </h3>

                          <p className="mt-1 text-xs text-muted-foreground">
                            Enrolled {formatDate(course.since)}
                          </p>

                          <p className="mt-1 text-xs text-muted-foreground">
                            {course.until
                              ? `Access until ${formatDate(course.until)}`
                              : "No expiry date"}
                          </p>
                        </div>

                        {canManage && (
                          <RevokeAccessDialog
                            studentName={student.name}
                            courseTitle={course.courseTitle}
                            action={revokeAction.bind(
                              null,
                              course.courseId
                            )}
                          />
                        )}
                      </div>

                      {progress && (
                        <div className="space-y-2">
                          <div className="flex justify-between gap-3 text-xs text-muted-foreground">
                            <span>
                              {progress.completed} of {progress.total}{" "}
                              lessons completed
                            </span>

                            <span className="font-medium text-foreground">
                              {percentage}%
                            </span>
                          </div>

                          <Progress
                            value={percentage}
                            aria-label={`${course.courseTitle} progress`}
                            className="h-1.5 bg-muted [&>div]:bg-primary"
                          />
                        </div>
                      )}
                    </article>
                  )
                })}
              </div>
            )}
          </section>

          {certificates}

          {canDelete && (
            <DeleteStudentDialog
              studentName={student.name}
              studentEmail={student.email}
              action={deleteAction}
            />
          )}
        </div>

        <aside className="min-w-0 space-y-6">
          {canManage && (
            <GrantAccessForm
              courses={availableCourses}
              action={grantAction}
              minimumDate={minimumDate}
            />
          )}

          <MembershipForm
            role="student"
            status={student.status}
            allowedRoles={allowedRoles}
            canManage={canManage}
            action={membershipAction}
          />
        </aside>
      </div>
    </div>
  )
}