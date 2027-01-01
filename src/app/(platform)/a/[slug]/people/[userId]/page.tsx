import type { Metadata } from "next"

import Link from "next/link"
import { notFound } from "next/navigation"

import {
  ArrowLeft,
  Award,
  Trash2,
} from "lucide-react"

import StudentProfile from "@/components/staff/people/student-profile"
import MembershipForm from "@/components/staff/people/membership-form"

import ConfirmDialog from "@/components/shared/confirm-dialog"
import StatusBadge from "@/components/shared/status-badge"

import { Button } from "@/components/ui/button"

import { requireAcademy } from "@/lib/auth"
import { can } from "@/lib/permissions"

import {
  getAcademyMember,
  getStudentDetails,
  getAvailableStudentCourses,
  getMemberManagement,
} from "@/lib/people"

import {
  formatDate,
  getInitials,
} from "@/lib/utils"

import {
  updateMember,
  deleteStudent,
  removeCertificateAction,
} from "../../actions"

import {
  grantAccess,
  removeAccess,
} from "../../courses/actions"

export const metadata: Metadata = {
  title: "Member details",
  description: "Manage academy membership and course access.",
}

interface MemberPageProps {
  params: Promise<{
    slug: string
    userId: string
  }>
}

export default async function MemberPage({
  params,
}: MemberPageProps) {
  const { slug, userId } = await params

  const context = await requireAcademy(slug, "students")

  const { academy, role } = context

  const member = await getAcademyMember(
    academy.id,
    userId
  )

  if (!member) {
    notFound()
  }

  const management = await getMemberManagement(
    context,
    member.id
  )

  const peopleHref = `/a/${encodeURIComponent(slug)}/people`

  if (member.role !== "student") {
    if (!can(role, "staff")) {
      notFound()
    }

    return (
      <div className="mx-auto w-full max-w-4xl space-y-7">
        <Link
          href={`${peopleHref}?view=staff`}
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" />

          Back to staff
        </Link>

        <section className="rounded-xl border border-border bg-card p-6">
          <div className="flex flex-wrap items-center gap-5">
            <div className="flex size-16 items-center justify-center rounded-full bg-muted text-xl font-semibold text-foreground">
              {getInitials(member.name || member.email)}
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="break-words text-xl font-semibold text-foreground">
                  {member.name}
                </h1>

                <StatusBadge status={member.status} />
              </div>

              <p className="mt-1 break-all text-sm text-muted-foreground">
                {member.email}
              </p>

              <p className="mt-2 text-sm capitalize text-foreground">
                {member.role}
              </p>
            </div>
          </div>
        </section>

        <MembershipForm
          role={member.role}
          status={member.status}
          allowedRoles={management.allowedRoles}
          canManage={management.canManage}
          action={updateMember.bind(
            null,
            slug,
            member.id
          )}
        />
      </div>
    )
  }

  const [student, availableCourses] = await Promise.all([
    getStudentDetails(academy.id, member.id),

    getAvailableStudentCourses(
      academy.id,
      member.id
    ),
  ])

  if (!student) {
    notFound()
  }

  const canDelete =
    can(role, "staff") && management.canDelete

  const courseOptions = availableCourses.map((course) => ({
    id: course.id,
    title: course.title,
  }))

  return (
    <div className="mx-auto w-full max-w-7xl space-y-7">
      <Link
        href={peopleHref}
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />

        Back to students
      </Link>

      <StudentProfile
        student={student}
        availableCourses={courseOptions}
        canManage={management.canManage}
        canDelete={canDelete}
        allowedRoles={management.allowedRoles}
        membershipAction={updateMember.bind(
          null,
          slug,
          member.id
        )}
        grantAction={grantAccess.bind(
          null,
          slug,
          member.id
        )}
        revokeAction={removeAccess.bind(
          null,
          slug,
          member.id
        )}
        deleteAction={deleteStudent.bind(
          null,
          slug,
          member.id
        )}
        certificates={
          <section className="rounded-xl border border-border bg-card">
            <div className="border-b border-border px-5 py-4">
              <h2 className="font-semibold text-foreground">
                Certificates
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                Certificates issued to this student.
              </p>
            </div>

            {student.certificates.length === 0 ? (
              <div className="px-5 py-10 text-center">
                <Award className="mx-auto size-7 text-slate-300" />

                <p className="mt-3 text-sm text-muted-foreground">
                  No certificates issued.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-border">
                {student.certificates.map((certificate) => (
                  <div
                    key={certificate.id}
                    className="flex items-center justify-between gap-4 p-5"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="rounded-lg bg-muted p-2.5">
                        <Award className="size-5 text-foreground" />
                      </div>

                      <div className="min-w-0">
                        <p className="break-words text-sm font-medium text-foreground">
                          {certificate.courseTitle}
                        </p>

                        <p className="mt-1 text-xs text-muted-foreground">
                          Issued {formatDate(certificate.issuedAt)}
                        </p>
                      </div>
                    </div>

                    {management.canManage && (
                      <ConfirmDialog
                        title="Revoke certificate?"
                        description="This certificate will no longer be valid for verification."
                        confirmText="Revoke certificate"
                        pendingText="Revoking..."
                        destructive
                        confirmAction={removeCertificateAction.bind(
                          null,
                          slug,
                          certificate.id
                        )}
                        trigger={
                          <Button
                            variant="ghost"
                            size="icon"
                            aria-label="Revoke certificate"
                            className="text-muted-foreground hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 className="size-4" />
                          </Button>
                        }
                      />
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        }
      />
    </div>
  )
}