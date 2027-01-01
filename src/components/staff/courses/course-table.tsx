import Image from "next/image"
import Link from "next/link"
import { BookOpen, ChevronRight } from "lucide-react"

import EmptyState from "@/components/shared/empty-state"
import StatusBadge from "@/components/shared/status-badge"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

interface CourseTableItem {
  id: string
  title: string
  kind: string
  status: string
  lessons: number
  cover?: string | null
  students?: number
}

interface CourseTableProps {
  slug: string
  courses: CourseTableItem[]
}

export default function CourseTable({
  slug,
  courses,
}: CourseTableProps) {
  if (!courses.length) {
    return (
      <EmptyState
        icon={BookOpen}
        title="No courses yet"
        description="Create your first course to start building your curriculum."
      />
    )
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50 hover:bg-muted/50">
            <TableHead className="pl-5">Course</TableHead>
            <TableHead className="hidden sm:table-cell">
              Type
            </TableHead>
            <TableHead className="hidden md:table-cell">
              Lessons
            </TableHead>
            <TableHead className="hidden lg:table-cell">
              Students
            </TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="w-12">
              <span className="sr-only">Open course</span>
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {courses.map((course) => {
            const href = `/a/${encodeURIComponent(slug)}/courses/${encodeURIComponent(course.id)}`

            return (
              <TableRow
                key={course.id}
                className="hover:bg-muted"
              >
                <TableCell className="py-4 pl-5">
                  <Link
                    href={href}
                    className="flex items-center gap-3"
                  >
                    <div className="relative hidden h-11 w-16 shrink-0 overflow-hidden rounded-md bg-muted sm:block">
                      {course.cover ? (
                        <Image
                          src={course.cover}
                          alt=""
                          fill
                          unoptimized
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center">
                          <BookOpen className="size-5 text-muted-foreground" />
                        </div>
                      )}
                    </div>

                    <div className="min-w-0">
                      <p className="max-w-44 whitespace-normal break-words text-sm font-medium text-foreground sm:max-w-72">
                        {course.title}
                      </p>

                      <p className="mt-1 text-xs capitalize text-muted-foreground sm:hidden">
                        {course.kind}
                      </p>
                    </div>
                  </Link>
                </TableCell>

                <TableCell className="hidden capitalize text-muted-foreground sm:table-cell">
                  {course.kind}
                </TableCell>

                <TableCell className="hidden text-muted-foreground md:table-cell">
                  {course.lessons}
                </TableCell>

                <TableCell className="hidden text-muted-foreground lg:table-cell">
                  {course.students ?? "—"}
                </TableCell>

                <TableCell>
                  <StatusBadge status={course.status} />
                </TableCell>

                <TableCell>
                  <Link
                    href={href}
                    aria-label={`Manage ${course.title}`}
                    className="inline-flex rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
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
  )
}