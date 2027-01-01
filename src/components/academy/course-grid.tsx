import { BookOpen } from "lucide-react";

import CourseCard, {
  type CourseCardData,
} from "./course-card";

interface CourseGridProps {
  courses: CourseCardData[];
  filtered?: boolean;
}

export default function CourseGrid({
  courses,
  filtered = false,
}: CourseGridProps) {
  if (courses.length === 0) {
    return (
      <div
        role="status"
        className="flex min-h-64 flex-col items-center
        justify-center rounded-xl border border-dashed
        border-input bg-muted/50 px-5 text-center"
      >
        <BookOpen className="mb-4 size-9 text-foreground" />

        <h3 className="text-lg font-semibold text-foreground">
          {filtered
            ? "No matching courses"
            : "No courses available yet"}
        </h3>

        <p className="mt-2 text-sm text-muted-foreground">
          {filtered
            ? "Try changing your search or filters."
            : "New courses will appear here once published."}
        </p>
      </div>
    );
  }

  return (
    <div
      className="grid grid-cols-1 gap-x-6 gap-y-10
      sm:grid-cols-2 lg:grid-cols-3"
    >
      {courses.map((course, index) => (
        <CourseCard
          key={course.id}
          course={course}
          index={index}
        />
      ))}
    </div>
  );
}