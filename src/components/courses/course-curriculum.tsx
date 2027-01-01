import CourseSectionList, {
  type CoursePart,
} from "./course-section-list";

import { formatCourseDuration } from "./course-header";

interface CourseCurriculumProps {
  parts: CoursePart[];
  courseSlug: string;
  hasAccess: boolean;
  completedLessonIds?: string[];
}

export default function CourseCurriculum({
  parts,
  courseSlug,
  hasAccess,
  completedLessonIds = [],
}: CourseCurriculumProps) {
  const totalLessons = parts.reduce(
    (total, part) => total + part.lessons.length,
    0
  );

  const totalSeconds = parts.reduce(
    (total, part) =>
      total +
      part.lessons.reduce(
        (sum, lesson) => sum + (lesson.seconds ?? 0),
        0
      ),
    0
  );

  return (
    <section
      id="curriculum"
      className="scroll-mt-28 space-y-6"
    >
      <div>
        <h2
          className="text-2xl font-semibold
          tracking-tight text-foreground md:text-3xl"
        >
          Course curriculum
        </h2>

        <div
          className="mt-3 flex flex-wrap items-center
          gap-x-3 gap-y-2 text-sm text-muted-foreground"
        >
          <span>
            {parts.length}{" "}
            {parts.length === 1 ? "section" : "sections"}
          </span>

          <span aria-hidden="true">·</span>

          <span>
            {totalLessons}{" "}
            {totalLessons === 1 ? "lesson" : "lessons"}
          </span>

          {totalSeconds > 0 && (
            <>
              <span aria-hidden="true">·</span>

              <span>
                {formatCourseDuration(totalSeconds)}
              </span>
            </>
          )}
        </div>
      </div>

      <CourseSectionList
        parts={parts}
        courseSlug={courseSlug}
        hasAccess={hasAccess}
        completedLessonIds={completedLessonIds}
      />
    </section>
  );
}