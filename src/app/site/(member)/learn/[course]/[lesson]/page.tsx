import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Clock3 } from "lucide-react";

import { Button } from "@/components/ui/button";
import DemoVideoPlayer from "@/components/player/demo-video-player";
import { isDevMockAuthEnabled, requireStudent } from "@/lib/auth";
import { getEnrolledCourse } from "@/lib/learning";
import { cn, formatDuration } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Lesson",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

interface LessonPageProps {
  params: Promise<{
    course: string;
    lesson: string;
  }>;
}

interface LessonEntry {
  id: string;
  title: string;
  durationSeconds: number;
  summary: string;
  body: string;
  sectionTitle: string;
}

export default async function LessonPage({ params }: LessonPageProps) {
  const context = await requireStudent();
  const { course: courseSlug, lesson: lessonId } = await params;

  const enrolledCourse = await getEnrolledCourse(context, courseSlug);
  if (!enrolledCourse) {
    redirect("/no-access");
  }

  const sections: Array<{
    id: string;
    title: string;
    lessons: Array<{
      id: string;
      title: string;
      durationSeconds: number;
      summary: string;
      body: string;
    }>;
  }> = enrolledCourse.sections ?? [];

  const flatLessons: LessonEntry[] = sections.flatMap((section) =>
    section.lessons.map((item) => ({
      ...item,
      sectionTitle: section.title,
    }))
  );

  const currentIndex = flatLessons.findIndex((item) => item.id === lessonId);
  if (currentIndex === -1) {
    notFound();
  }

  const currentLesson = flatLessons[currentIndex];
  const prevLesson = currentIndex > 0 ? flatLessons[currentIndex - 1] : null;
  const nextLesson =
    currentIndex < flatLessons.length - 1 ? flatLessons[currentIndex + 1] : null;

  const courseBase = `/learn/${encodeURIComponent(enrolledCourse.slug)}`;

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/learn"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back to my learning
        </Link>

        <span className="font-mono text-xs text-muted-foreground tabular-nums">
          Lesson {currentIndex + 1} of {flatLessons.length}
        </span>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        {/* Main Lesson Reader */}
        <article className="rounded-xl border border-border bg-card p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <span className="rounded-md border border-border bg-muted px-2 py-0.5 font-medium text-foreground">
              {currentLesson.sectionTitle}
            </span>
            <span className="inline-flex items-center gap-1 tabular-nums">
              <Clock3 className="size-3.5" />
              {formatDuration(currentLesson.durationSeconds)}
            </span>
          </div>

          <h1 className="mt-4 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {currentLesson.title}
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            {enrolledCourse.title} · {enrolledCourse.instructor}
          </p>

          {isDevMockAuthEnabled() &&
            enrolledCourse.slug === "full-stack-web-development" && (
              <div className="mt-6">
                <DemoVideoPlayer
                  src="/demo.mp4"
                  poster={enrolledCourse.cover}
                  watermark={context.user.email}
                  title={currentLesson.title}
                />
              </div>
            )}

          <div className="mt-6 rounded-lg border border-border bg-muted/40 p-5">
            <div className="flex items-start gap-3">
              <BookOpen className="mt-0.5 size-5 shrink-0 text-muted-foreground" />
              <p className="text-sm leading-6 text-foreground">
                {currentLesson.summary}
              </p>
            </div>
          </div>

          <div className="lesson-content mt-6">
            <p>{currentLesson.body}</p>
            <p>
              Take notes on the core concepts above and compare them against the
              exercises in your workspace before advancing to the next lesson.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6">
            {prevLesson ? (
              <Button asChild variant="outline">
                <Link href={`${courseBase}/${encodeURIComponent(prevLesson.id)}`}>
                  <ArrowLeft className="size-4" />
                  Previous
                </Link>
              </Button>
            ) : (
              <div />
            )}

            {nextLesson ? (
              <Button asChild>
                <Link href={`${courseBase}/${encodeURIComponent(nextLesson.id)}`}>
                  Next lesson
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            ) : (
              <Button asChild variant="outline">
                <Link href="/learn">
                  <CheckCircle2 className="size-4" />
                  Finish & return
                </Link>
              </Button>
            )}
          </div>
        </article>

        {/* Course Curriculum Sidebar */}
        <aside className="rounded-xl border border-border bg-card p-5">
          <h2 className="text-sm font-semibold text-foreground">
            Course curriculum
          </h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {flatLessons.length} lessons
          </p>

          <div className="mt-4 max-h-[60vh] space-y-4 overflow-y-auto pr-1">
            {sections.map((section) => (
              <div key={section.id}>
                <p className="mb-1.5 text-xs font-medium text-muted-foreground">
                  {section.title}
                </p>
                <ul className="space-y-1">
                  {section.lessons.map((item) => {
                    const active = item.id === currentLesson.id;
                    return (
                      <li key={item.id}>
                        <Link
                          href={`${courseBase}/${encodeURIComponent(item.id)}`}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "flex items-start justify-between gap-2 rounded-md px-2.5 py-2 text-xs transition-colors",
                            active
                              ? "bg-accent font-medium text-foreground"
                              : "text-muted-foreground hover:bg-accent/60 hover:text-foreground"
                          )}
                        >
                          <span className="min-w-0 flex-1">{item.title}</span>
                          <span className="shrink-0 font-mono text-[11px] tabular-nums opacity-75">
                            {Math.ceil(item.durationSeconds / 60)}m
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
