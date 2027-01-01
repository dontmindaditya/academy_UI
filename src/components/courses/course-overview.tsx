import type {
  CourseCardData,
} from "@/components/academy/course-card";

import CourseHeader from "./course-header";
import CourseDescription from "./course-description";
import CourseCurriculum from "./course-curriculum";

import CourseEnrollment, {
  type CourseEnrollmentProps,
} from "./course-enrollment";

import type {
  CoursePart,
} from "./course-section-list";

interface CourseOverviewProps {
  course: CourseCardData & {
    description?: string | null;
  };

  parts: CoursePart[];

  completedLessonIds?: string[];

  enrollment: Omit<
    CourseEnrollmentProps,
    "courseSlug" | "price"
  >;
}

export default function CourseOverview({
  course,
  parts,
  completedLessonIds = [],
  enrollment,
}: CourseOverviewProps) {
  return (
    <main className="min-h-screen bg-card">
      <CourseHeader course={course} />

      <div
        className="mx-auto max-w-[1440px]
        px-5 pb-20 md:px-8 lg:px-12"
      >
        <div
          className="grid items-start gap-10
          border-t border-border pt-10
          lg:grid-cols-[minmax(0,1fr)_360px]
          xl:gap-16"
        >
          <div className="min-w-0 space-y-12">
            <CourseDescription
              description={course.description}
            />

            <CourseCurriculum
              parts={parts}
              courseSlug={course.slug}
              hasAccess={enrollment.hasAccess}
              completedLessonIds={completedLessonIds}
            />
          </div>

          <div className="order-first lg:sticky lg:top-28 lg:order-last">
            <CourseEnrollment
              {...enrollment}
              courseSlug={course.slug}
              price={course.price}
            />
          </div>
        </div>
      </div>
    </main>
  );
}