import Link from "next/link";

import {
  LockKeyhole,
  CirclePlay,
  CheckCircle2,
} from "lucide-react";

export interface CourseLesson {
  id?: string;
  title: string;
  seconds?: number | null;
}

interface CourseLessonListProps {
  lessons: CourseLesson[];
  courseSlug: string;
  hasAccess: boolean;
  completedLessonIds?: string[];
}

function formatLessonDuration(seconds: number) {
  const total = Math.floor(seconds);

  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const remainingSeconds = total % 60;

  const paddedMinutes = String(minutes).padStart(2, "0");

  const paddedSeconds = String(
    remainingSeconds
  ).padStart(2, "0");

  if (hours > 0) {
    return `${hours}:${paddedMinutes}:${paddedSeconds}`;
  }

  return `${paddedMinutes}:${paddedSeconds}`;
}

export default function CourseLessonList({
  lessons,
  courseSlug,
  hasAccess,
  completedLessonIds = [],
}: CourseLessonListProps) {
  const completed = new Set(completedLessonIds);

  if (lessons.length === 0) {
    return (
      <p className="px-5 py-5 text-sm text-muted-foreground">
        Lessons will appear here when published.
      </p>
    );
  }

  return (
    <ul className="divide-y divide-border">
      {lessons.map((lesson, index) => {
        const isCompleted =
          lesson.id !== undefined &&
          completed.has(lesson.id);

        const content = (
          <>
            <div className="flex min-w-0 items-center gap-3">
              {isCompleted ? (
                <CheckCircle2
                  aria-label="Completed"
                  className="size-[18px] shrink-0
                  text-foreground"
                />
              ) : hasAccess ? (
                <CirclePlay
                  aria-hidden="true"
                  className="size-[18px] shrink-0
                  text-muted-foreground"
                />
              ) : (
                <LockKeyhole
                  aria-label="Locked"
                  className="size-4 shrink-0 text-muted-foreground"
                />
              )}

              <span
                className="break-words text-sm
                leading-6 text-foreground/90"
              >
                {lesson.title}
              </span>
            </div>

            {lesson.seconds != null && lesson.seconds > 0 && (
              <span
                className="shrink-0 text-xs tabular-nums
                text-muted-foreground"
              >
                {formatLessonDuration(lesson.seconds)}
              </span>
            )}
          </>
        );

        return (
          <li key={lesson.id ?? `${lesson.title}-${index}`}>
            {hasAccess && lesson.id ? (
              <Link
                href={`/learn/${encodeURIComponent(courseSlug)}/${encodeURIComponent(lesson.id)}`}
                className="flex items-center justify-between
                gap-4 px-5 py-4 hover:bg-muted/50
                focus-visible:outline-2
                focus-visible:outline-[#09090B]"
              >
                {content}
              </Link>
            ) : (
              <div
                className="flex items-center justify-between
                gap-4 px-5 py-4"
              >
                {content}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}