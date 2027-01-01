import Link from "next/link"
import { ChevronRight, Users } from "lucide-react"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import StatusBadge from "@/components/shared/status-badge"
import EmptyState from "@/components/shared/empty-state"

import { formatDate, getInitials } from "@/lib/utils"

import type { Student } from "@/types/student"

interface StudentTableItem extends Student {
  courseCount?: number
  completedCourses?: number
  lastActiveAt?: string | null
}

interface StudentTableProps {
  slug: string
  students: StudentTableItem[]
  searchQuery?: string
  total?: number
}

export default function StudentTable({
  slug,
  students,
  searchQuery,
  total,
}: StudentTableProps) {
  if (!students.length) {
    return (
      <EmptyState
        icon={Users}
        title={
          searchQuery
            ? "No matching students"
            : "No students yet"
        }
        description={
          searchQuery
            ? "Try searching with another name or email address."
            : "Students will appear here after joining your academy."
        }
      />
    )
  }

  return (
    <section className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
        <div>
          <h2 className="font-semibold text-foreground">
            Students
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            {searchQuery
              ? `Search results for “${searchQuery}”`
              : "Manage student accounts and enrollments."}
          </p>
        </div>

        <span className="rounded-md bg-muted px-3 py-1.5 text-xs font-medium text-foreground">
          {(total ?? students.length).toLocaleString("en-US")} students
        </span>
      </div>

      {/* Desktop and tablet */}

      <div className="hidden md:block">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50 hover:bg-muted/50">
              <TableHead className="pl-5">Student</TableHead>

              <TableHead>Courses</TableHead>

              <TableHead className="hidden xl:table-cell">
                Completed
              </TableHead>

              <TableHead className="hidden lg:table-cell">
                Joined
              </TableHead>

              <TableHead className="hidden xl:table-cell">
                Last active
              </TableHead>

              <TableHead>Status</TableHead>

              <TableHead className="w-12">
                <span className="sr-only">
                  View student
                </span>
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {students.map((student) => {
              const href =
                `/a/${encodeURIComponent(slug)}/people/${encodeURIComponent(student.id)}`

              return (
                <TableRow
                  key={student.id}
                  className="hover:bg-muted"
                >
                  <TableCell className="py-4 pl-5">
                    <Link
                      href={href}
                      className="flex items-center gap-3"
                    >
                      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-semibold text-foreground">
                        {getInitials(
                          student.name || student.email
                        )}
                      </div>

                      <div className="min-w-0">
                        <p className="max-w-52 truncate text-sm font-medium text-foreground">
                          {student.name}
                        </p>

                        <p className="mt-1 max-w-60 truncate text-xs text-muted-foreground">
                          {student.email}
                        </p>
                      </div>
                    </Link>
                  </TableCell>

                  <TableCell className="text-sm tabular-nums text-muted-foreground">
                    {student.courseCount ?? "—"}
                  </TableCell>

                  <TableCell className="hidden text-sm tabular-nums text-muted-foreground xl:table-cell">
                    {student.completedCourses ?? "—"}
                  </TableCell>

                  <TableCell className="hidden text-sm text-muted-foreground lg:table-cell">
                    {student.joinedAt
                      ? formatDate(student.joinedAt)
                      : "—"}
                  </TableCell>

                  <TableCell className="hidden text-sm text-muted-foreground xl:table-cell">
                    {student.lastActiveAt
                      ? formatDate(student.lastActiveAt)
                      : "—"}
                  </TableCell>

                  <TableCell>
                    <StatusBadge status={student.status} />
                  </TableCell>

                  <TableCell>
                    <Link
                      href={href}
                      aria-label={`View ${student.name}`}
                      className="inline-flex items-center justify-center rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
                    >
                      <ChevronRight className="size-4" />
                    </Link>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </div>

      {/* Mobile */}

      <div className="divide-y divide-border md:hidden">
        {students.map((student) => (
          <Link
            key={student.id}
            href={`/a/${encodeURIComponent(slug)}/people/${encodeURIComponent(student.id)}`}
            className="block space-y-4 p-4 hover:bg-muted/50"
          >
            <div className="flex items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-semibold text-foreground">
                {getInitials(student.name || student.email)}
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">
                  {student.name}
                </p>

                <p className="mt-1 truncate text-xs text-muted-foreground">
                  {student.email}
                </p>
              </div>

              <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                {student.courseCount !== undefined && (
                  <span>
                    {student.courseCount} courses
                  </span>
                )}

                {student.joinedAt && (
                  <span>
                    Joined {formatDate(student.joinedAt)}
                  </span>
                )}
              </div>

              <StatusBadge status={student.status} />
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}