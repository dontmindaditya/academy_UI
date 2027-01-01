import Link from "next/link";

import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
} from "lucide-react";

export interface NavigationLesson {
  id: string;
  title: string;
}

interface LessonNavigationProps {
  courseSlug: string;
  previousLesson?: NavigationLesson | null;
  nextLesson?: NavigationLesson | null;
}

export default function LessonNavigation({
  courseSlug,
  previousLesson,
  nextLesson,
}: LessonNavigationProps) {
  function getLessonUrl(id: string) {
    return `/learn/${encodeURIComponent(
      courseSlug
    )}/${encodeURIComponent(id)}`;
  }

  return (
    <nav
      aria-label="Lesson navigation"
      className="grid grid-cols-1 gap-4
      border-t border-border pt-6
      sm:grid-cols-2"
    >
      {previousLesson ? (
        <Link
          href={getLessonUrl(previousLesson.id)}
          className="flex min-w-0 items-center
          gap-4 rounded-lg border border-border
          bg-card p-4 hover:bg-muted/50"
        >
          <ArrowLeft className="size-5 shrink-0 text-muted-foreground" />

          <div className="min-w-0">
            <p className="text-xs text-muted-foreground">
              Previous lesson
            </p>

            <p
              className="mt-1 line-clamp-2
              text-sm font-medium text-foreground"
            >
              {previousLesson.title}
            </p>
          </div>
        </Link>
      ) : (
        <div className="hidden sm:block" />
      )}

      {nextLesson ? (
        <Link
          href={getLessonUrl(nextLesson.id)}
          className="flex min-w-0 items-center
          justify-between gap-4 rounded-lg
          bg-primary p-4 text-primary-foreground
          hover:bg-primary/90">
              Next lesson
            </p>

            <p className="mt-1 line-clamp-2 text-sm font-medium">
              {nextLesson.title}
            </p>
          </div>

          <ArrowRight className="size-5 shrink-0" />
        </Link>
      ) : (
        <Link
          href="/learn"
          className="flex items-center justify-between
          gap-4 rounded-lg bg-primary text-primary-foreground hover:bg-primary"
        >
          <span className="text-sm font-medium">
            Back to my learning
          </span>

          <BookOpen className="size-5" />
        </Link>
      )}
    </nav>
  );
}