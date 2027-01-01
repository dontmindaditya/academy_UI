import Link from "next/link";

import {
  Circle,
  CirclePlay,
  CheckCircle2,
} from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import LessonProgress from "./lesson-progress";

export interface SidebarLesson {
  id: string;
  title: string;
  seconds?: number | null;
}

export interface SidebarSection {
  id: string;
  title: string;
  lessons: SidebarLesson[];
}

interface LessonSidebarProps {
  courseSlug: string;
  courseTitle: string;
  currentLessonId: string;
  sections: SidebarSection[];
  completedLessonIds: string[];
}

function formatDuration(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remaining = Math.floor(seconds % 60);

  return `${minutes}:${String(remaining).padStart(2, "0")}`;
}

export default function LessonSidebar({
  courseSlug,
  courseTitle,
  currentLessonId,
  sections,
  completedLessonIds,
}: LessonSidebarProps) {
  const completed = new Set(completedLessonIds);

  const allLessons = sections.flatMap(
    (section) => section.lessons
  );

  const completedCount = allLessons.filter(
    (lesson) => completed.has(lesson.id)
  ).length;

  const currentSection = sections.find((section) =>
    section.lessons.some(
      (lesson) => lesson.id === currentLessonId
    )
  );

  const expandedSection =
    currentSection?.id ?? sections[0]?.id;

  return (
    <aside
      aria-label="Course content"
      className="overflow-hidden rounded-xl
      border border-border bg-card"
    >
      <div className="space-y-5 p-5">
        <div>
          <h2
            className="pr-6 text-lg font-semibold
            tracking-tight text-foreground"
          >
            Course content
          </h2>

          <p
            className="mt-2 line-clamp-2
            text-sm leading-6 text-muted-foreground"
          >
            {courseTitle}
          </p>
        </div>

        <LessonProgress
          completed={completedCount}
          total={allLessons.length}
          compact
        />
      </div>

      <div className="border-t border-border">
        <Accordion
          key={currentLessonId}
          type="multiple"
          defaultValue={
            expandedSection ? [expandedSection] : []
          }
        >
          {sections.map((section, sectionIndex) => {
            const sectionCompleted = section.lessons.filter(
              (lesson) => completed.has(lesson.id)
            ).length;

            return (
              <AccordionItem
                key={section.id}
                value={section.id}
                className="border-border last:border-b-0"
              >
                <AccordionTrigger
                  className="px-5 py-4 text-left
                  hover:no-underline"
                >
                  <div className="min-w-0 space-y-1">
                    <p
                      className="text-xs font-normal
                      text-muted-foreground"
                    >
                      Section {sectionIndex + 1}
                    </p>

                    <h3
                      className="break-words text-sm
                      font-semibold leading-6 text-foreground"
                    >
                      {section.title}
                    </h3>

                    <p
                      className="text-xs font-normal
                      text-muted-foreground"
                    >
                      {sectionCompleted} /{" "}
                      {section.lessons.length} completed
                    </p>
                  </div>
                </AccordionTrigger>

                <AccordionContent className="pb-3">
                  <ul className="space-y-1 px-2">
                    {section.lessons.map((lesson) => {
                      const active =
                        lesson.id === currentLessonId;

                      const finished = completed.has(
                        lesson.id
                      );

                      return (
                        <li key={lesson.id}>
                          <Link
                            href={`/learn/${encodeURIComponent(
                              courseSlug
                            )}/${encodeURIComponent(lesson.id)}`}
                            aria-current={
                              active ? "page" : undefined
                            }
                            className={`flex items-start
                            gap-3 rounded-md px-3 py-3 ${active
                                ? "bg-muted text-foreground"
                                : "text-foreground/90 hover:bg-muted/50"
                              }`}
                          >
                            {finished ? (
                              <CheckCircle2
                                aria-label="Completed"
                                className="mt-0.5 size-4
                                shrink-0 text-foreground"
                              />
                            ) : active ? (
                              <CirclePlay
                                aria-hidden="true"
                                className="mt-0.5 size-4
                                shrink-0 text-foreground"
                              />
                            ) : (
                              <Circle
                                aria-hidden="true"
                                className="mt-0.5 size-4
                                shrink-0 text-muted-foreground"
                              />
                            )}

                            <div className="min-w-0 flex-1">
                              <p
                                className={`break-words
                                text-sm leading-5 ${active
                                    ? "font-semibold"
                                    : "font-normal"
                                  }`}
                              >
                                {lesson.title}
                              </p>

                              {lesson.seconds != null &&
                                lesson.seconds > 0 && (
                                  <p
                                    className="mt-1
                                    text-xs tabular-nums
                                    text-muted-foreground"
                                  >
                                    {formatDuration(
                                      lesson.seconds
                                    )}
                                  </p>
                                )}
                            </div>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </div>
    </aside>
  );
}