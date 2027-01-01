import {
  BookOpen,
  CheckCircle2,
  Clock3,
  GraduationCap,
} from "lucide-react"

import { Progress } from "@/components/ui/progress"

import { formatDuration } from "@/lib/utils"

import type { EnrolledCourse } from "@/types/course"
import type { LearningDay } from "@/types/lesson"

interface LearningProgressProps {
  courses: EnrolledCourse[]
  activityDays: LearningDay[]
  activityLabel?: string
}

export default function LearningProgress({
  courses,
  activityDays,
  activityLabel = "Recorded learning time",
}: LearningProgressProps) {
  const totalLessons = courses.reduce(
    (total, course) =>
      total + Math.max(0, course.progress.total),
    0
  )

  const completedLessons = courses.reduce(
    (total, course) =>
      total +
      Math.max(
        0,
        Math.min(
          course.progress.done,
          course.progress.total
        )
      ),
    0
  )

  const completedCourses = courses.filter(
    (course) =>
      course.progress.total > 0 &&
      course.progress.done >= course.progress.total
  ).length

  const totalSeconds = activityDays.reduce(
    (total, item) => total + Math.max(0, item.seconds),
    0
  )

  const percentage =
    totalLessons > 0
      ? Math.round((completedLessons / totalLessons) * 100)
      : 0

  const statistics = [
    {
      label: "Enrolled courses",
      value: courses.length.toLocaleString("en-US"),
      icon: BookOpen,
      background: "bg-muted",
      color: "text-foreground",
    },
    {
      label: "Completed courses",
      value: completedCourses.toLocaleString("en-US"),
      icon: GraduationCap,
      background: "bg-muted",
      color: "text-foreground",
    },
    {
      label: "Lessons completed",
      value: completedLessons.toLocaleString("en-US"),
      icon: CheckCircle2,
      background: "bg-muted",
      color: "text-foreground",
    },
    {
      label: activityLabel,
      value:
        totalSeconds > 0
          ? formatDuration(totalSeconds)
          : "0 min",
      icon: Clock3,
      background: "bg-muted",
      color: "text-muted-foreground",
    },
  ]

  return (
    <section className="space-y-5">
      <div>
        <h2 className="text-lg font-semibold tracking-tight text-foreground">
          Learning progress
        </h2>

        <p className="mt-1 text-sm text-muted-foreground">
          An overview of your learning journey.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {statistics.map((stat) => {
          const Icon = stat.icon

          return (
            <div
              key={stat.label}
              className="min-w-0 rounded-xl border border-border bg-card p-4 sm:p-5"
            >
              <div
                className={`inline-flex rounded-lg p-2.5 ${stat.background}`}
              >
                <Icon
                  className={`size-5 ${stat.color}`}
                  strokeWidth={1.8}
                />
              </div>

              <p className="mt-4 break-words text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                {stat.value}
              </p>

              <p className="mt-1 text-xs leading-5 text-muted-foreground sm:text-sm">
                {stat.label}
              </p>
            </div>
          )
        })}
      </div>

      <div className="rounded-xl border border-border bg-card p-5 sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h3 className="text-sm font-semibold text-foreground">
              Overall completion
            </h3>

            <p className="mt-1 text-xs text-muted-foreground">
              {completedLessons} of {totalLessons} lessons completed
            </p>
          </div>

          <span className="text-2xl font-semibold tracking-tight text-foreground">
            {percentage}%
          </span>
        </div>

        <Progress
          value={percentage}
          aria-label="Overall learning progress"
          className="mt-5 h-2.5 bg-muted [&>div]:bg-primary"
        />

        {totalLessons > 0 && (
          <p className="mt-3 text-xs text-muted-foreground">
            {percentage === 100
              ? "All enrolled lessons completed."
              : `${totalLessons - completedLessons} lessons remaining.`}
          </p>
        )}
      </div>
    </section>
  )
}