import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

import type { TopPerformingCourse } from "@/lib/overview";

interface TopPerformingCoursesProps {
  slug: string;
  courses: TopPerformingCourse[];
  canCreateCourse: boolean;
}

const DEFAULT_COVER = "/images/courses/default-cover.webp";

function getCourseCoverSrc(
  slug: string,
  coverId: string | null,
  coverUrl?: string | null
): string {
  if (coverUrl && coverUrl.startsWith("/")) {
    return coverUrl;
  }
  if (!coverId) {
    return DEFAULT_COVER;
  }
  return `/a/${encodeURIComponent(slug)}/covers/${encodeURIComponent(coverId)}`;
}

function clampPercent(value: number): number {
  if (!Number.isFinite(value)) {
    return 0;
  }
  return Math.max(0, Math.min(100, value));
}

export default function TopPerformingCourses({
  slug,
  courses,
  canCreateCourse,
}: TopPerformingCoursesProps) {
  const coursesHref = `/a/${encodeURIComponent(slug)}/courses`;

  return (
    <section
      aria-labelledby="top-courses-heading"
      className="overflow-hidden rounded-xl border border-border bg-card text-card-foreground"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4 sm:px-6">
        <div className="min-w-0">
          <h2
            id="top-courses-heading"
            className="text-lg font-semibold leading-snug tracking-tight text-foreground"
          >
            Top performing courses
          </h2>
          <p className="mt-0.5 text-sm font-normal text-muted-foreground">
            Courses ranked by student enrollments.
          </p>
        </div>

        <Link
          href={coursesHref}
          className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-foreground transition-opacity hover:opacity-70"
        >
          View all courses
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>

      {courses.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-5 py-12 text-center sm:px-6">
          <div className="flex size-11 items-center justify-center rounded-lg border border-border bg-muted/50">
            <BookOpen
              className="size-5 text-muted-foreground"
              strokeWidth={1.7}
              aria-hidden="true"
            />
          </div>
          <p className="mt-3.5 text-sm font-medium text-foreground">
            No course performance data available
          </p>
          <p className="mt-1 max-w-sm text-xs leading-5 text-muted-foreground">
            Published courses ranked by student enrollments will appear here.
          </p>
          {canCreateCourse && (
            <Button asChild className="mt-5 h-9">
              <Link href={`${coursesHref}?create=1`}>
                <Plus className="size-4" aria-hidden="true" />
                Create course
              </Link>
            </Button>
          )}
        </div>
      ) : (
        <>
          {/* Desktop table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full min-w-[680px] text-left">
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  <th className="w-16 px-6 py-3 text-xs font-medium text-muted-foreground">
                    Rank
                  </th>
                  <th className="px-4 py-3 text-xs font-medium text-muted-foreground">
                    Course
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground">
                    Enrollments
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground">
                    Completed
                  </th>
                  <th className="w-56 px-4 py-3 text-xs font-medium text-muted-foreground">
                    Completion rate
                  </th>
                  <th className="w-16 px-6 py-3 text-right text-xs font-medium text-muted-foreground">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-border">
                {courses.map((course, index) => {
                  const rate = clampPercent(course.completionRate);
                  const courseHref = `${coursesHref}/${encodeURIComponent(course.id)}`;

                  return (
                    <tr
                      key={course.id}
                      className="transition-colors hover:bg-muted/40"
                    >
                      <td className="px-6 py-3.5 font-mono text-sm font-medium text-muted-foreground tabular-nums">
                        {index + 1}
                      </td>

                      <td className="px-4 py-3.5">
                        <div className="flex min-w-0 items-center gap-3.5">
                          <img
                            src={getCourseCoverSrc(slug, course.coverId, course.coverUrl)}
                            alt={course.title}
                            width={64}
                            height={42}
                            className="h-[42px] w-16 shrink-0 rounded-md border border-border object-cover"
                          />
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-foreground">
                              {course.title}
                            </p>
                            <p className="mt-0.5 truncate text-xs text-muted-foreground">
                              {course.category || "Uncategorized"}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-4 py-3.5 text-right text-sm font-medium text-foreground tabular-nums">
                        {course.enrollments.toLocaleString("en-US")}
                      </td>

                      <td className="px-4 py-3.5 text-right text-sm text-muted-foreground tabular-nums">
                        {course.completed.toLocaleString("en-US")}
                      </td>

                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <div
                            className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted"
                            role="progressbar"
                            aria-valuenow={Math.round(rate)}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-label={`${course.title} completion rate`}
                          >
                            <div
                              className="h-full rounded-full bg-primary"
                              style={{ width: `${rate}%` }}
                            />
                          </div>
                          <span className="w-10 text-right font-mono text-xs font-medium text-foreground tabular-nums">
                            {Math.round(rate)}%
                          </span>
                        </div>
                      </td>

                      <td className="px-6 py-3.5 text-right">
                        <Link
                          href={courseHref}
                          aria-label={`Manage ${course.title}`}
                          className="inline-flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                        >
                          <ArrowUpRight className="size-4" aria-hidden="true" />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile responsive cards */}
          <div className="divide-y divide-border md:hidden">
            {courses.map((course, index) => {
              const rate = clampPercent(course.completionRate);
              const courseHref = `${coursesHref}/${encodeURIComponent(course.id)}`;

              return (
                <Link
                  key={course.id}
                  href={courseHref}
                  className="block px-4 py-4 transition-colors hover:bg-muted/40"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-2.5 w-4 shrink-0 font-mono text-xs font-medium text-muted-foreground tabular-nums">
                      {index + 1}
                    </span>
                    <img
                      src={getCourseCoverSrc(slug, course.coverId, course.coverUrl)}
                      alt={course.title}
                      width={64}
                      height={42}
                      className="h-[42px] w-16 shrink-0 rounded-md border border-border object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="truncate text-sm font-medium text-foreground">
                          {course.title}
                        </p>
                        <ArrowUpRight
                          className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-0.5 truncate text-xs text-muted-foreground">
                        {course.category || "Uncategorized"}
                      </p>
                      <div className="mt-3 flex items-center justify-between gap-3 text-xs text-muted-foreground">
                        <span className="tabular-nums">
                          {course.enrollments.toLocaleString("en-US")} enrollments
                        </span>
                        <span className="font-mono font-medium text-foreground tabular-nums">
                          {Math.round(rate)}% complete
                        </span>
                      </div>
                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-primary"
                          style={{ width: `${rate}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}
