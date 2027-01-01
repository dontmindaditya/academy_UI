import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  BookOpen,
} from "lucide-react";

export interface FeaturedCourseData {
  slug: string;
  title: string;
  lessons: number;
  cover?: string | null;
}

interface FeaturedCourseProps {
  course: FeaturedCourseData;
  heroImageId?: string | null;
}

export default function FeaturedCourse({
  course,
  heroImageId,
}: FeaturedCourseProps) {
  const imageUrl = heroImageId
    ? `/brand/${encodeURIComponent(heroImageId)}`
    : course.cover
      ? `/cover/${encodeURIComponent(course.cover)}`
      : null;

  return (
    <Link
      href={`/courses/${encodeURIComponent(course.slug)}`}
      className="group relative block aspect-[4/3] w-full
      overflow-hidden rounded-lg bg-muted
      sm:aspect-video lg:aspect-[1.8]"
    >
      {imageUrl ? (
        <Image
          src={imageUrl}
          alt={course.title}
          fill
          priority
          unoptimized
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="object-cover transition-transform duration-700
          motion-safe:group-hover:scale-[1.03]"
        />
      ) : (
        <div
          className="flex h-full w-full items-center
          justify-center bg-muted"
        >
          <BookOpen
            aria-hidden="true"
            className="size-20 text-foreground"
          />
        </div>
      )}

      <div
        className="absolute inset-x-3 bottom-3 flex items-center
        justify-between gap-3 rounded-lg border border-white/30
        bg-slate-950/60 p-3 text-white backdrop-blur-xl
        sm:inset-x-5 sm:bottom-5 sm:p-4"
      >
        <div className="flex min-w-0 items-center gap-3">
          <div
            className="flex size-9 shrink-0 items-center
            justify-center rounded-full bg-muted
            text-foreground"
          >
            <ArrowUpRight className="size-5" />
          </div>

          <h2 className="line-clamp-2 text-sm font-semibold sm:text-lg">
            {course.title}
          </h2>
        </div>

        <span className="shrink-0 text-xs font-medium sm:text-sm">
          {course.lessons}{" "}
          {course.lessons === 1 ? "lesson" : "lessons"}
        </span>
      </div>
    </Link>
  );
}