/**
 * TEMPORARY ADAPTER STUB
 * Replace this file with the real backend implementation from your backend repository.
 * See docs/ui-handoff.md and docs/openapi.json for the production contract.
 *
 * Dev-only analytics are calculated dynamically from scripts/demo-data when
 * isDevMockAuthEnabled() is true. Financial statistics stay at 0.
 */
import { isDevMockAuthEnabled } from "./auth";
import {
  DEMO_COURSES,
  DEMO_QUESTIONS,
  DEMO_RECENT_ACTIVITY,
  DEMO_STUDENTS,
  countCourseLessons,
  generateDemoActivityDays,
} from "../../scripts/demo-data";

export type EngagementRange = "7d" | "30d" | "90d";

export interface EngagementDataPoint {
  date: string;
  label: string;
  activeStudents: number;
}

export interface StudentEngagementData {
  range: EngagementRange;
  activeStudents: number;
  previousActiveStudents: number;
  growthPercent: number | null;
  averageLearningSeconds: number;
  completionRate: number | null;
  series: EngagementDataPoint[];
}

export interface TopPerformingCourse {
  id: string;
  title: string;
  category: string;
  coverId: string | null;
  coverUrl?: string | null;
  enrollments: number;
  completed: number;
  completionRate: number;
}

export interface AcademyOverviewStats {
  students: number;
  totalStudents: number;
  courses: number;
  totalCourses: number;
  publishedCourses: number;
  enrollments: number;
  unansweredQuestions: number;
  lessons: number;
  completionRate: number;
  pendingRequests: number;
  openQuestions: number;
  revenueCents: number;
  orders: number;
  currency: string;
}

export function normalizeEngagementRange(value: unknown): EngagementRange {
  if (value === "30d" || value === "90d") {
    return value;
  }
  return "7d";
}

export function calculateGrowthPercent(
  current: number,
  previous: number
): number | null {
  if (previous <= 0) {
    return null;
  }
  return ((current - previous) / previous) * 100;
}

export async function getAcademyOverview(
  ..._args: unknown[]
): Promise<AcademyOverviewStats> {
  if (!isDevMockAuthEnabled()) {
    return {
      students: 0,
      totalStudents: 0,
      courses: 0,
      totalCourses: 0,
      publishedCourses: 0,
      enrollments: 0,
      unansweredQuestions: 0,
      lessons: 0,
      completionRate: 0,
      pendingRequests: 0,
      openQuestions: 0,
      revenueCents: 0,
      orders: 0,
      currency: "USD",
    };
  }

  const published = DEMO_COURSES.filter((c) => c.status === "published");
  const totalEnrollments = published.reduce((sum, c) => sum + c.enrollmentsCount, 0);
  const totalCompleted = published.reduce((sum, c) => sum + c.completedCount, 0);
  const totalLessons = DEMO_COURSES.reduce((sum, c) => sum + countCourseLessons(c), 0);
  const unanswered = DEMO_QUESTIONS.filter((q) => !q.answered).length;

  return {
    students: DEMO_STUDENTS.length,
    totalStudents: DEMO_STUDENTS.length,
    courses: DEMO_COURSES.length,
    totalCourses: DEMO_COURSES.length,
    publishedCourses: published.length,
    enrollments: totalEnrollments,
    unansweredQuestions: unanswered,
    lessons: totalLessons,
    completionRate:
      totalEnrollments > 0
        ? Math.round((totalCompleted / totalEnrollments) * 1000) / 10
        : 0,
    pendingRequests: 0,
    openQuestions: unanswered,
    revenueCents: 0,
    orders: 0,
    currency: "USD",
  };
}

export async function getRecentAcademyActivity(
  ..._args: unknown[]
): Promise<
  Array<{
    id: string;
    title: string;
    description?: string;
    at: string;
    type:
      | "enrollment"
      | "course"
      | "certificate"
      | "question"
      | "announcement"
      | "payment"
      | "settings"
      | "other";
    href?: string;
  }>
> {
  if (!isDevMockAuthEnabled()) {
    return [];
  }
  return DEMO_RECENT_ACTIVITY;
}

export async function getAcademyEngagement(
  _context: unknown,
  rangeInput: EngagementRange = "7d"
): Promise<StudentEngagementData> {
  const range = normalizeEngagementRange(rangeInput);
  if (!isDevMockAuthEnabled()) {
    return {
      range,
      activeStudents: 0,
      previousActiveStudents: 0,
      growthPercent: calculateGrowthPercent(0, 0),
      averageLearningSeconds: 0,
      completionRate: null,
      series: [],
    };
  }

  const allDays = generateDemoActivityDays();
  const count = range === "7d" ? 7 : range === "30d" ? 30 : 90;
  const currentSlice = allDays.slice(-count);
  const prevSlice = allDays.slice(-(count * 2), -count);

  const avgCurrent = Math.round(
    currentSlice.reduce((s, d) => s + d.activeStudents, 0) / currentSlice.length
  );
  const avgPrev =
    prevSlice.length > 0
      ? Math.round(prevSlice.reduce((s, d) => s + d.activeStudents, 0) / prevSlice.length)
      : 0;

  const totalSeconds = currentSlice.reduce((s, d) => s + d.seconds, 0);
  const totalActiveSum = currentSlice.reduce((s, d) => s + d.activeStudents, 0);
  const published = DEMO_COURSES.filter((c) => c.status === "published");
  const totalEnrollments = published.reduce((s, c) => s + c.enrollmentsCount, 0);
  const totalCompleted = published.reduce((s, c) => s + c.completedCount, 0);

  const series: EngagementDataPoint[] =
    range === "90d"
      ? Array.from({ length: 12 }, (_, idx) => {
          const chunk = currentSlice.slice(idx * 7, idx * 7 + 7);
          const avg = Math.round(
            chunk.reduce((s, d) => s + d.activeStudents, 0) / Math.max(1, chunk.length)
          );
          const start = chunk[0]?.day ?? "";
          return { date: start, label: `W${idx + 1}`, activeStudents: avg };
        })
      : currentSlice.map((d) => ({
          date: d.day,
          label: range === "7d" ? d.day.slice(5) : d.day.slice(8),
          activeStudents: d.activeStudents,
        }));

  return {
    range,
    activeStudents: avgCurrent,
    previousActiveStudents: avgPrev,
    growthPercent: calculateGrowthPercent(avgCurrent, avgPrev),
    averageLearningSeconds:
      totalActiveSum > 0 ? Math.round(totalSeconds / totalActiveSum) : 0,
    completionRate:
      totalEnrollments > 0 ? (totalCompleted / totalEnrollments) * 100 : null,
    series,
  };
}

export async function getTopPerformingCourses(
  _context: unknown,
  limit = 5
): Promise<TopPerformingCourse[]> {
  if (!isDevMockAuthEnabled()) {
    return [];
  }

  return DEMO_COURSES.filter((c) => c.status === "published")
    .sort((a, b) => b.enrollmentsCount - a.enrollmentsCount)
    .slice(0, limit)
    .map((c) => ({
      id: c.id,
      title: c.title,
      category: c.category,
      coverId: null,
      coverUrl: c.cover,
      enrollments: c.enrollmentsCount,
      completed: c.completedCount,
      completionRate: c.completionRate,
    }));
}
