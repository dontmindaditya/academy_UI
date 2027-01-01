import type { Metadata } from "next"

import Link from "next/link"
import { notFound } from "next/navigation"

import {
  ArrowLeft,
  ArrowRight,
  Upload,
  UserPlus,
} from "lucide-react"

import { Button } from "@/components/ui/button"

import PageHeader from "@/components/shared/page-header"

import StudentTable from "@/components/staff/people/student-table"
import StudentSearch from "@/components/staff/people/student-search"
import StaffTable from "@/components/staff/people/staff-table"
import AccessRequests from "@/components/staff/people/access-requests"
import ImportStudents from "@/components/staff/people/import-students"
import InviteStaffForm from "@/components/staff/people/invite-staff-form"

import { requireAcademy } from "@/lib/auth"
import { can } from "@/lib/permissions"
import { cn } from "@/lib/utils"

import {
  getAcademyStudents,
  getAcademyStaff,
  getStaffInvitations,
  getAccessRequests,
} from "@/lib/people"

import { getAcademyCourses } from "@/lib/courses"

import {
  inviteStaff,
  cancelInvite,
  importAction,
  answerRequestAction,
} from "../actions"

export const metadata: Metadata = {
  title: "People",
  description: "Manage students, staff and enrollment requests.",
}

interface PeoplePageProps {
  params: Promise<{
    slug: string
  }>

  searchParams: Promise<{
    view?: string
    q?: string
    page?: string
    import?: string
    invite?: string
  }>
}

const PAGE_SIZE = 25

export default async function PeoplePage({
  params,
  searchParams,
}: PeoplePageProps) {
  const { slug } = await params

  const query = await searchParams

  const view =
    query.view === "staff" || query.view === "requests"
      ? query.view
      : "students"

  const context = await requireAcademy(
    slug,
    view === "staff" ? "staff" : "students"
  )

  const { academy, role } = context

  const canManageStaff = can(role, "staff")
  const canManageStudents = can(role, "students")

  if (view === "staff" && !canManageStaff) {
    notFound()
  }

  const search =
    typeof query.q === "string"
      ? query.q.trim().slice(0, 254)
      : ""

  const requestedPage = Number(query.page)

  const page =
    Number.isSafeInteger(requestedPage) &&
      requestedPage > 0 &&
      requestedPage <= 100000
      ? requestedPage
      : 1

  const basePath = `/a/${encodeURIComponent(slug)}/people`

  const showImport =
    view === "students" &&
    query.import === "1" &&
    canManageStudents

  const showInvite =
    view === "staff" &&
    query.invite === "1" &&
    canManageStaff

  const tabs = [
    {
      label: "Students",
      value: "students",
      href: basePath,
      visible: canManageStudents,
    },
    {
      label: "Staff",
      value: "staff",
      href: `${basePath}?view=staff`,
      visible: canManageStaff,
    },
    {
      label: "Access requests",
      value: "requests",
      href: `${basePath}?view=requests`,
      visible: canManageStudents,
    },
  ]

  const [students, staff, invitations, requests, courses] =
    await Promise.all([
      view === "students"
        ? getAcademyStudents(academy.id, {
          q: search,
          page,
          limit: PAGE_SIZE,
        })
        : Promise.resolve(null),

      view === "staff"
        ? getAcademyStaff(academy.id)
        : Promise.resolve([]),

      view === "staff"
        ? getStaffInvitations(academy.id)
        : Promise.resolve([]),

      view === "requests"
        ? getAccessRequests(academy.id)
        : Promise.resolve([]),

      showImport
        ? getAcademyCourses(academy.id)
        : Promise.resolve([]),
    ])

  function pageHref(nextPage: number) {
    const params = new URLSearchParams()

    params.set("page", String(nextPage))

    if (search) {
      params.set("q", search)
    }

    return `${basePath}?${params.toString()}`
  }

  const totalPages = students
    ? Math.ceil(students.total / PAGE_SIZE)
    : 0

  return (
    <div className="mx-auto w-full max-w-7xl space-y-7">
      <PageHeader
        title="People"
        description="Manage students, staff members and course access."
        actions={
          <div className="flex flex-wrap gap-3">
            {view === "students" && canManageStudents && (
              <Button asChild variant="outline">
                <Link
                  href={
                    showImport
                      ? basePath
                      : `${basePath}?import=1`
                  }
                >
                  <Upload className="size-4" />

                  {showImport ? "Cancel" : "Import students"}
                </Link>
              </Button>
            )}

            {view === "staff" && canManageStaff && (
              <Button
                asChild
                className="bg-primary text-primary-foreground hover:bg-primary"
              >
                <Link
                  href={
                    showInvite
                      ? `${basePath}?view=staff`
                      : `${basePath}?view=staff&invite=1`
                  }
                >
                  <UserPlus className="size-4" />

                  {showInvite ? "Cancel" : "Invite staff"}
                </Link>
              </Button>
            )}
          </div>
        }
      />

      <nav
        aria-label="People navigation"
        className="flex flex-wrap gap-2"
      >
        {tabs
          .filter((tab) => tab.visible)
          .map((tab) => (
            <Link
              key={tab.value}
              href={tab.href}
              aria-current={
                tab.value === view ? "page" : undefined
              }
              className={cn(
                "rounded-lg px-4 py-2.5 text-sm font-medium",
                view === tab.value
                  ? "bg-muted text-foreground"
                  : "text-muted-foreground hover:bg-muted"
              )}
            >
              {tab.label}
            </Link>
          ))}
      </nav>

      {showImport && (
        <ImportStudents
          courses={courses.map((course) => ({
            id: course.id,
            title: course.title,
          }))}
          action={importAction.bind(null, slug)}
        />
      )}

      {showInvite && (
        <InviteStaffForm
          action={inviteStaff.bind(null, slug)}
        />
      )}

      {view === "students" && students && (
        <div className="space-y-5">
          <StudentSearch />

          <StudentTable
            slug={slug}
            students={students.items}
            searchQuery={search}
            total={students.total}
          />

          {(totalPages > 1 || page > 1) && (
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-muted-foreground">
                Page {page} of {Math.max(totalPages, 1)}
              </p>

              <div className="flex gap-2">
                {page > 1 && (
                  <Button asChild variant="outline">
                    <Link href={pageHref(page - 1)}>
                      <ArrowLeft className="size-4" />

                      Previous
                    </Link>
                  </Button>
                )}

                {page < totalPages && (
                  <Button asChild variant="outline">
                    <Link href={pageHref(page + 1)}>
                      Next

                      <ArrowRight className="size-4" />
                    </Link>
                  </Button>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {view === "staff" && (
        <StaffTable
          slug={slug}
          members={staff}
          invitations={invitations}
          canManage={canManageStaff}
          cancelInviteAction={cancelInvite.bind(null, slug)}
        />
      )}

      {view === "requests" && (
        <AccessRequests
          requests={requests}
          canManage={canManageStudents}
          answerAction={answerRequestAction.bind(null, slug)}
        />
      )}
    </div>
  )
}