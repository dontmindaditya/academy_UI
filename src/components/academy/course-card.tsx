import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  BookOpen,
  Clock3,
  Layers3,
} from "lucide-react";

export interface CourseCardData {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: string;
  level: "all" | "beginner" | "intermediate" | "advanced";
  kind: "course" | "script" | "tool";
  lessons: number;
  seconds: number;
  price?: string | null;
  cover?: string | null;
}

interface CourseCardProps {
  course: CourseCardData;
  index?: number;
}

const badgeColors = [
  "bg-muted",
  "bg-muted",
  "bg-muted",
];

function formatDuration(seconds: number) {
  const minutes = Math.ceil(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const remaining = minutes % 60;

  if (hours === 0) return `${minutes} min`;

  return remaining
    ? `${hours}h ${remaining}m`
    : `${hours}h`;
}

export default function CourseCard({
  course,
  index = 0,
}: CourseCardProps) {
  return (
    <article className="group min-w-0">
      <Link
        href={`/courses/${encodeURIComponent(course.slug)}`}
        className="block rounded-lg focus-visible:outline-2
        focus-visible:outline-offset-4
        focus-visible:outline-[#09090B]"
      >
        <div
          className="relative aspect-[1.8] overflow-hidden
          rounded-lg bg-muted"
        >
          {course.cover ? (
            <Image
              src={
                course.cover.startsWith("/")
                  ? course.cover
                  : `/cover/${encodeURIComponent(course.cover)}`
              }
              alt={course.title}
              fill
              unoptimized
              sizes="(max-width: 640px) 100vw,
                     (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform
              duration-500 motion-safe:group-hover:scale-105"
            />
          ) : (
            <div
              className="flex h-full w-full items-center
              justify-center bg-muted"
            >
              <BookOpen
                aria-hidden="true"
                className="size-12 text-foreground"
              />
            </div>
          )}

          <span
            className={`absolute left-4 top-4 max-w-[85%]
            truncate rounded px-3 py-1.5 text-[10px]
            font-bold uppercase tracking-[0.16em]
            text-foreground ${badgeColors[index % badgeColors.length]}`}
          >
            {course.category || course.kind}
          </span>
        </div>

        <div className="space-y-3 pt-4">
          <div className="flex items-start justify-between gap-3">
            <h3
              className="text-xl font-bold tracking-tight
              text-foreground transition-colors
              group-hover:text-foreground md:text-2xl"
            >
              {course.title}
            </h3>

            <ArrowUpRight
              aria-hidden="true"
              className="mt-1 size-5 shrink-0 text-muted-foreground
              transition-colors group-hover:text-foreground"
            />
          </div>

          {course.summary && (
            <p className="line-clamp-2 text-sm leading-6 text-muted-foreground">
              {course.summary}
            </p>
          )}

          <div
            className="flex flex-wrap items-center gap-x-4
            gap-y-2 text-xs text-muted-foreground"
          >
            {course.lessons > 0 && (
              <span className="flex items-center gap-1.5">
                <BookOpen className="size-4" />

                {course.lessons}{" "}
                {course.lessons === 1 ? "lesson" : "lessons"}
              </span>
            )}

            {course.seconds > 0 && (
              <span className="flex items-center gap-1.5">
                <Clock3 className="size-4" />

                {formatDuration(course.seconds)}
              </span>
            )}

            <span className="flex items-center gap-1.5 capitalize">
              <Layers3 className="size-4" />

              {course.level === "all"
                ? "All levels"
                : course.level}
            </span>
          </div>

          {course.price && (
            <p className="text-lg font-semibold text-foreground">
              {course.price}
            </p>
          )}
        </div>
      </Link>
    </article>
  );
}