import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

import OverviewCards from "@/components/staff/overview/overview-cards";
import RecentActivity from "@/components/staff/overview/recent-activity";
import StudentEngagement from "@/components/staff/overview/student-engagement";
import TopPerformingCourses from "@/components/staff/overview/top-performing-courses";

import { requireAcademy } from "@/lib/auth";
import { can } from "@/lib/permissions";
import {
  getAcademyEngagement,
  getAcademyOverview,
  getRecentAcademyActivity,
  getTopPerformingCourses,
  normalizeEngagementRange,
} from "@/lib/overview";

export const metadata: Metadata = {
  title: "Overview",
  description: "Your academy management dashboard.",
};

interface AcademyOverviewProps {
  params: Promise<{
    slug: string;
  }>;
  searchParams: Promise<{
    range?: string;
  }>;
}

export default async function AcademyOverviewPage({
  params,
  searchParams,
}: AcademyOverviewProps) {
  const { slug } = await params;
  const query = await searchParams;
  const range = normalizeEngagementRange(query.range);

  const context = await requireAcademy(slug, "overview");

  const { academy, user, role } = context;

  const canManageContent = can(role, "content");
  const canManageStudents = can(role, "students");
  const canManageQuestions = can(role, "questions");
  const canManageSales = can(role, "sales");
  const canViewAudit = can(role, "audit");

  const root = `/a/${encodeURIComponent(slug)}`;

  const [overview, activity, engagement, topCourses] =
    await Promise.all([
      getAcademyOverview(context),
      // Must return only activity permitted for the current staff member.
      getRecentAcademyActivity(context, {
        limit: 8,
      }),
      getAcademyEngagement(context, range),
      getTopPerformingCourses(context, 5),
    ]);

  const firstName = user.name?.trim().split(/\s+/)[0] ?? "";

  const recentActivity = activity.map((item) => ({
    id: item.id,
    title: item.title,
    description: item.description,
    at: item.at,
    type: item.type,
    href: item.href,
  }));

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6">
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div className="min-w-0">
          <p className="text-sm font-medium text-foreground">
            {academy.name}
          </p>

          <h1 className="mt-1.5 break-words text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Welcome back{firstName ? `, ${firstName}` : ""}
          </h1>

          <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
            Here&apos;s what&apos;s happening across your academy.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {canManageContent && (
            <Button
              asChild
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <Link href={`${root}/courses?create=1`}>
                <Plus className="size-4" />
                Create course
              </Link>
            </Button>
          )}
        </div>
      </section>

      <OverviewCards
        slug={slug}
        students={canManageStudents ? overview.students : undefined}
        courses={canManageContent ? overview.courses : undefined}
        enrollments={canManageStudents ? overview.enrollments : undefined}
        unansweredQuestions={
          canManageQuestions ? overview.unansweredQuestions : undefined
        }
        revenueCents={canManageSales ? overview.revenueCents : undefined}
        currency={canManageSales ? overview.currency : undefined}
        links={{
          students: canManageStudents ? `${root}/people` : undefined,
          courses: canManageContent ? `${root}/courses` : undefined,
          enrollments: canManageStudents ? `${root}/people` : undefined,
          questions: canManageQuestions ? `${root}/questions` : undefined,
          sales: canManageSales ? `${root}/sales` : undefined,
        }}
      />

      {canManageContent && overview.courses === 0 && (
        <section className="rounded-xl border border-border bg-muted p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <div className="rounded-lg border border-border bg-card p-2.5">
                <BookOpen
                  className="size-5 text-foreground"
                  strokeWidth={1.7}
                />
              </div>

              <div>
                <h2 className="text-lg font-semibold leading-snug tracking-tight text-foreground">
                  Create your first course
                </h2>

                <p className="mt-1 max-w-lg text-sm leading-6 text-muted-foreground">
                  Organize lessons, upload learning materials and prepare your
                  academy for its first students.
                </p>
              </div>
            </div>

            <Button
              asChild
              className="w-fit shrink-0 bg-primary text-primary-foreground hover:bg-primary"
            >
              <Link href={`${root}/courses?create=1`}>
                Get started
                <ArrowUpRight className="size-4" />
              </Link>
            </Button>
          </div>
        </section>
      )}

      {/* Row 2: Recent Activity (60%) + Student Engagement (40%) */}
      <div className="grid items-stretch gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="min-w-0">
          <RecentActivity
            activities={recentActivity}
            viewAllHref={canViewAudit ? `${root}/audit` : undefined}
          />
        </div>

        <div className="min-w-0">
          <StudentEngagement data={engagement} />
        </div>
      </div>

      {/* Row 3: Top Performing Courses (full width) */}
      <TopPerformingCourses
        slug={slug}
        courses={topCourses}
        canCreateCourse={canManageContent}
      />
    </div>
  );
}
