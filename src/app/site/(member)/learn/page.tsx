import type { Metadata } from "next"

import WelcomeSection from "@/components/student/welcome-section"
import ContinueLearning from "@/components/student/continue-learning"
import ActivityCalendar from "@/components/student/activity-calendar"
import LearningProgress from "@/components/student/learning-progress"
import EnrolledCourses from "@/components/student/enrolled-courses"
import RecommendedCourses from "@/components/student/recommended-courses"
import AnnouncementList from "@/components/student/announcement-list"

import { requireStudent } from "@/lib/auth"

import { getStudentDashboard } from "@/lib/learning"
import { getStudentAnnouncements } from "@/lib/announcements"

export const metadata: Metadata = {
  title: "My learning",
  description: "Continue your courses and track your learning progress.",

  robots: {
    index: false,
    follow: false,
  },
}

export const dynamic = "force-dynamic"

export default async function LearningPage() {
  const context = await requireStudent()

  const [dashboard, announcements] = await Promise.all([
    getStudentDashboard(context),

    getStudentAnnouncements(context, {
      limit: 3,
    }),
  ])

  const courses = dashboard.courses.map((course) => ({
    id: course.id,
    slug: course.slug,
    title: course.title,
    summary: course.summary ?? "",
    category: course.category ?? "",
    level: course.level,
    kind: course.kind,
    lessons: course.lessons,
    seconds: course.seconds,
    price: course.price ?? null,
    cover: course.cover ?? null,

    progress: {
      done: course.progress.done,
      total: course.progress.total,
    },
  }))

  const enrolledIds = new Set(
    courses.map((course) => course.id)
  )

  const recommendedCourses = dashboard.otherCourses
    .filter((course) => !enrolledIds.has(course.id))
    .map((course) => ({
      id: course.id,
      slug: course.slug,
      title: course.title,
      summary: course.summary ?? "",
      category: course.category ?? "",
      level: course.level,
      kind: course.kind,
      lessons: course.lessons,
      seconds: course.seconds,
      price: course.price ?? null,
      cover: course.cover ?? null,
    }))

  const activityDays = dashboard.activityDays.map((day) => ({
    day: day.day,
    seconds: day.seconds,
    lessons: day.lessons,
  }))

  const lastLesson = dashboard.lastLesson
    ? {
      id: dashboard.lastLesson.id,
      title: dashboard.lastLesson.title,
      courseSlug: dashboard.lastLesson.courseSlug,
      courseTitle: dashboard.lastLesson.courseTitle,
    }
    : null

  const latestAnnouncements = announcements.map(
    (announcement) => ({
      id: announcement.id,
      title: announcement.title,
      body: announcement.body,
      publishedAt: announcement.at,
    })
  )

  const completedCourses = courses.filter(
    (course) =>
      course.progress.total > 0 &&
      course.progress.done >= course.progress.total
  ).length

  // Activity dates and today's date must use the same timezone.
  const today = new Date().toISOString().slice(0, 10)

  return (
    <div className="mx-auto w-full max-w-7xl space-y-9">
      {/* Welcome */}

      <WelcomeSection
        name={dashboard.name}
        academyName={context.academy.name}
        enrolledCourses={courses.length}
        completedCourses={completedCourses}
        currentDate={today}
      />

      {/* Continue learning and activity */}

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_350px]">
        <div className="min-w-0 space-y-6">
          <ContinueLearning
            courses={courses}
            lastLesson={lastLesson}
          />

          {latestAnnouncements.length > 0 && (
            <AnnouncementList
              announcements={latestAnnouncements}
              compact
              limit={1}
            />
          )}
        </div>

        <aside className="min-w-0">
          <ActivityCalendar
            activityDays={activityDays}
            today={today}
          />
        </aside>
      </div>

      {/* Learning statistics */}

      {courses.length > 0 && (
        <LearningProgress
          courses={courses}
          activityDays={activityDays}
          activityLabel="Recorded learning time"
        />
      )}

      {/* Enrolled courses */}

      {courses.length > 0 && (
        <div id="courses" className="scroll-mt-24">
          <EnrolledCourses
            courses={courses}
            showHeader
          />
        </div>
      )}

      {/* Course discovery */}

      {recommendedCourses.length > 0 && (
        <RecommendedCourses
          courses={recommendedCourses}
          limit={3}
          title={
            courses.length > 0
              ? "Explore more courses"
              : "Available courses"
          }
        />
      )}
    </div>
  )
}