import Link from "next/link";
import Image from "next/image";

import {
  ChevronRight,
  BookOpen,
  Clock3,
  Layers3,
} from "lucide-react";

import type {
  CourseCardData,
} from "@/components/academy/course-card";

interface CourseHeaderProps {
  course: CourseCardData;
}

export function formatCourseDuration(seconds: number) {
  const totalMinutes = Math.ceil(seconds / 60);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (hours === 0) {
    return `${minutes} min`;
  }

  return minutes > 0
    ? `${hours}h ${minutes}m`
    : `${hours}h`;
}

export default function CourseHeader({
  course,
}: CourseHeaderProps) {
  return (
    <header className="bg-card">
      <div
        className="mx-auto max-w-[1440px] px-5
        py-8 md:px-8 lg:px-12"
      >
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex min-w-0 items-center
          gap-2 text-sm text-muted-foreground"
        >
          <Link
            href="/"
            className="hover:text-foreground"
          >
            Home
          </Link>

          <ChevronRight className="size-4 shrink-0" />

          <Link
            href="/#courses"
            className="hover:text-foreground"
          >
            Courses
          </Link>

          <ChevronRight className="size-4 shrink-0" />

          <span
            aria-current="page"
            className="truncate text-foreground"
          >
            {course.title}
          </span>
        </nav>

        <div
          className={`grid items-center gap-10 ${course.cover
              ? "lg:grid-cols-[1.1fr_0.9fr]"
              : "grid-cols-1"
            }`}
        >
          <div className="max-w-3xl space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              {course.category && (
                <span
                  className="rounded-md bg-muted
                  px-3 py-1.5 text-xs font-medium
                  text-foreground"
                >
                  {course.category}
                </span>
              )}

              <span
                className="text-xs font-medium uppercase
                tracking-[0.15em] text-muted-foreground"
              >
                {course.kind}
              </span>
            </div>

            <h1
              className="break-words text-4xl font-bold
              leading-[1.08] tracking-[-0.04em]
              text-foreground md:text-5xl lg:text-6xl"
            >
              {course.title}
            </h1>

            {course.summary && (
              <p
                className="max-w-2xl text-base leading-7
                text-muted-foreground md:text-lg md:leading-8"
              >
                {course.summary}
              </p>
            )}

            <div
              className="flex flex-wrap items-center
              gap-x-6 gap-y-3 text-sm text-muted-foreground"
            >
              {course.lessons > 0 && (
                <span className="inline-flex items-center gap-2">
                  <BookOpen className="size-4" />

                  {course.lessons}{" "}
                  {course.lessons === 1 ? "lesson" : "lessons"}
                </span>
              )}

              {course.seconds > 0 && (
                <span className="inline-flex items-center gap-2">
                  <Clock3 className="size-4" />

                  {formatCourseDuration(course.seconds)}
                </span>
              )}

              <span className="inline-flex items-center gap-2 capitalize">
                <Layers3 className="size-4" />

                {course.level === "all"
                  ? "All levels"
                  : course.level}
              </span>
            </div>
          </div>

          {course.cover && (
            <div
              className="relative aspect-video overflow-hidden
              rounded-xl bg-muted"
            >
              <Image
                src={`/cover/${encodeURIComponent(course.cover)}`}
                alt={course.title}
                fill
                priority
                unoptimized
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
          )}
        </div>
      </div>
    </header>
  );
}