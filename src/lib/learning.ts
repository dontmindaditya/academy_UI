/**
 * TEMPORARY ADAPTER STUB
 * Replace this file with the real backend implementation from your backend repository.
 */
import { isDevMockAuthEnabled } from "./auth";
import {
  DEMO_COURSES,
  countCourseLessons,
  countCourseSeconds,
  generateDemoActivityDays,
} from "../../scripts/demo-data";

const DEV_ENROLLED_MAP: Record<string, { done: number; total: number }> = {
  "full-stack-web-development": { done: 9, total: 15 },
  "python-programming": { done: 6, total: 12 },
  "artificial-intelligence-fundamentals": { done: 12, total: 12 },
  "data-science-and-analytics": { done: 0, total: 15 },
};

export function getDevEnrolledSlugs(): Set<string> {
  return new Set(Object.keys(DEV_ENROLLED_MAP));
}

export async function getStudentDashboard(..._args: any[]): Promise<any> {
  if (!isDevMockAuthEnabled()) {
    return {
      name: "Test User",
      courses: [],
      otherCourses: [],
      activityDays: [],
      lastLesson: null,
    };
  }

  const published = DEMO_COURSES.filter((c) => c.status === "published");
  const enrolledMap = DEV_ENROLLED_MAP;

  const courses = published
    .filter((c) => c.slug in enrolledMap)
    .map((c) => ({
      id: c.id,
      slug: c.slug,
      title: c.title,
      summary: c.summary,
      category: c.category,
      level: c.level,
      kind: c.kind,
      lessons: countCourseLessons(c),
      seconds: countCourseSeconds(c),
      price: c.priceLabel,
      cover: c.cover,
      progress: enrolledMap[c.slug],
    }));

  const otherCourses = published
    .filter((c) => !(c.slug in enrolledMap))
    .map((c) => ({
      id: c.id,
      slug: c.slug,
      title: c.title,
      summary: c.summary,
      category: c.category,
      level: c.level,
      kind: c.kind,
      lessons: countCourseLessons(c),
      seconds: countCourseSeconds(c),
      price: c.priceLabel,
      cover: c.cover,
    }));

  const activityDays = generateDemoActivityDays().slice(-31).map((d) => ({
    day: d.day,
    seconds: d.seconds > 2200 ? d.seconds : Math.round(d.seconds * 0.4),
    lessons: Math.max(0, Math.round(d.lessons / 15)),
  }));

  const lastCourse = published[0];
  const lastLessonObj = lastCourse.sections[3]?.lessons[0] ?? lastCourse.sections[0].lessons[0];

  return {
    name: "Test User",
    courses,
    otherCourses,
    activityDays,
    lastLesson: {
      id: lastLessonObj.id,
      title: lastLessonObj.title,
      courseSlug: lastCourse.slug,
      courseTitle: lastCourse.title,
    },
  };
}

export async function getEnrolledCourse(
  _context?: unknown,
  courseSlug?: string
): Promise<any> {
  if (!isDevMockAuthEnabled() || !courseSlug) return null;
  const found = DEMO_COURSES.find(
    (c) => c.status === "published" && (c.slug === courseSlug || c.id === courseSlug)
  );
  if (!found) return null;
  return {
    id: found.id,
    slug: found.slug,
    title: found.title,
    summary: found.summary,
    instructor: found.instructor,
    cover: found.cover,
    sections: found.sections,
  };
}

export async function getResumeLesson(
  _context?: unknown,
  courseId?: string
): Promise<any> {
  if (!isDevMockAuthEnabled() || !courseId) return null;
  const found = DEMO_COURSES.find((c) => c.id === courseId || c.slug === courseId);
  const firstLesson = found?.sections[0]?.lessons[0];
  if (!firstLesson) return null;
  return {
    id: firstLesson.id,
    title: firstLesson.title,
  };
}
