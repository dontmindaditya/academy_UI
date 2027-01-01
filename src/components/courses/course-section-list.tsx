import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import CourseLessonList, {
  type CourseLesson,
} from "./course-lesson-list";

import { formatCourseDuration } from "./course-header";

export interface CoursePart {
  id?: string;
  title: string;
  lessons: CourseLesson[];
}

interface CourseSectionListProps {
  parts: CoursePart[];
  courseSlug: string;
  hasAccess: boolean;
  completedLessonIds?: string[];
}

export default function CourseSectionList({
  parts,
  courseSlug,
  hasAccess,
  completedLessonIds = [],
}: CourseSectionListProps) {
  if (!parts.length) {
    return (
      <div
        className="rounded-lg border border-border
        bg-muted/50 px-5 py-10 text-center"
      >
        <p className="text-sm text-muted-foreground">
          The curriculum will be available soon.
        </p>
      </div>
    );
  }

  return (
    <Accordion
      type="multiple"
      defaultValue={["section-0"]}
      className="overflow-hidden rounded-lg
      border border-border"
    >
      {parts.map((part, index) => {
        const totalSeconds = part.lessons.reduce(
          (total, lesson) => total + (lesson.seconds ?? 0),
          0
        );

        return (
          <AccordionItem
            key={part.id ?? `${part.title}-${index}`}
            value={`section-${index}`}
            className="border-border last:border-b-0"
          >
            <AccordionTrigger
              className="bg-muted/50 px-5 py-5
              text-left hover:no-underline"
            >
              <div className="min-w-0 space-y-1.5">
                <h3
                  className="break-words text-base
                  font-semibold text-foreground"
                >
                  {part.title}
                </h3>

                <p className="text-xs font-normal text-muted-foreground">
                  {part.lessons.length}{" "}
                  {part.lessons.length === 1
                    ? "lesson"
                    : "lessons"}

                  {totalSeconds > 0 && (
                    <>
                      {" · "}
                      {formatCourseDuration(totalSeconds)}
                    </>
                  )}
                </p>
              </div>
            </AccordionTrigger>

            <AccordionContent className="pb-0">
              <CourseLessonList
                lessons={part.lessons}
                courseSlug={courseSlug}
                hasAccess={hasAccess}
                completedLessonIds={completedLessonIds}
              />
            </AccordionContent>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
}