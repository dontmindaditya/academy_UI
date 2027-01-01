import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import AcademyHeader from "@/components/academy/academy-header";
import AcademyFooter from "@/components/academy/academy-footer";
import CatalogExplorer, {
  type CatalogCourse,
} from "@/components/academy/catalog-explorer";

import { requireSiteAcademy } from "@/lib/academy";
import { getCurrentUser } from "@/lib/auth";
import { getAcademyBranding } from "@/lib/branding";
import { getPublishedCatalogCourses } from "@/lib/courses";
import { getStudentDashboard } from "@/lib/learning";

export const metadata: Metadata = {
  title: "Explore courses",
  description: "Discover courses and build new skills at your own pace.",
};

export const dynamic = "force-dynamic";

export default async function CoursesCatalogPage() {
  const academy = await requireSiteAcademy();

  const [branding, user, rawCourses] = await Promise.all([
    getAcademyBranding(academy.id),
    getCurrentUser(),
    getPublishedCatalogCourses(academy.id),
  ]);

  const dashboard = user
    ? await getStudentDashboard(academy.id, user.id)
    : null;

  const enrolledSlugs = new Set<string>(
    (dashboard?.courses ?? []).map((c: { slug: string }) => c.slug)
  );

  const courses: CatalogCourse[] = rawCourses.map((c) => ({
    id: c.id,
    slug: c.slug,
    title: c.title,
    summary: c.summary,
    category: c.category,
    level: c.level,
    instructor: c.instructor,
    lessons: c.lessons,
    seconds: c.seconds,
    price: c.price ?? null,
    priceCents: c.priceCents ?? null,
    cover: c.cover ?? null,
    updatedAt: c.updatedAt,
    enrollments: c.enrollments ?? 0,
    enrolled: enrolledSlugs.has(c.slug),
  }));

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <AcademyHeader
        academyName={academy.name}
        logoId={branding.images?.logo ?? null}
        signedIn={Boolean(user)}
        signupsOpen={academy.signupsOpen}
      />

      <main className="mx-auto w-full max-w-[1280px] flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 space-y-3">
          {user && (
            <Link
              href="/learn"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-4" />
              Back to My learning
            </Link>
          )}

          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground">
              Explore courses
            </h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Discover courses and build new skills at your own pace.
            </p>
          </div>
        </div>

        <CatalogExplorer courses={courses} />
      </main>

      <AcademyFooter
        academyName={academy.name}
        logoId={branding.images?.logo ?? null}
        footerText={branding.footerText}
        supportEmail={branding.supportEmail}
        showPlatformCredit={branding.showPlatformCredit}
      />
    </div>
  );
}
