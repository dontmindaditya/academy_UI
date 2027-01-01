/**
 * TEMPORARY ADAPTER STUB
 * Replace this file with the real backend implementation from your backend repository.
 */
import { isDevMockAuthEnabled } from "./auth";
import {
  DEMO_COURSES,
  countCourseLessons,
  countCourseSeconds,
} from "../../scripts/demo-data";
import { getDevEnrolledSlugs } from "./learning";

export async function getAcademyHomepage(_academyId?: string): Promise<any> {
  if (!isDevMockAuthEnabled()) {
    return { courses: [], feature: null, quizzes: 0, certificate: false };
  }

  const published = DEMO_COURSES.filter((c) => c.status === "published");
  const cards = published.map((c) => ({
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

  const featureSource = published[0] ?? null;
  return {
    courses: cards,
    feature: featureSource
      ? {
          ...cards[0],
          parts: featureSource.sections.map((s) => ({
            title: s.title,
            lessons: s.lessons.map((l) => ({
              title: l.title,
              seconds: l.durationSeconds,
            })),
          })),
        }
      : null,
    quizzes: published.length,
    certificate: true,
  };
}

export async function getAcademyCourses(
  _academyId?: string,
  _opts?: any
): Promise<any[]> {
  if (!isDevMockAuthEnabled()) {
    return [];
  }

  return DEMO_COURSES.map((c) => ({
    id: c.id,
    slug: c.slug,
    title: c.title,
    summary: c.summary,
    category: c.category,
    level: c.level,
    kind: c.kind,
    status: c.status,
    instructor: c.instructor,
    lessons: countCourseLessons(c),
    seconds: countCourseSeconds(c),
    students: c.enrollmentsCount,
    price: c.priceLabel,
    priceCents: c.priceCents,
    cover: c.cover,
    updatedAt: c.updatedAt,
    createdAt: c.createdAt,
  }));
}

export async function getPublishedCatalogCourses(
  _academyId?: string
): Promise<any[]> {
  if (!isDevMockAuthEnabled()) {
    return [];
  }

  return DEMO_COURSES.filter((c) => c.status === "published").map((c) => ({
    id: c.id,
    slug: c.slug,
    title: c.title,
    summary: c.summary,
    category: c.category,
    level: c.level,
    kind: c.kind,
    instructor: c.instructor,
    lessons: countCourseLessons(c),
    seconds: countCourseSeconds(c),
    price: c.priceLabel,
    priceCents: c.priceCents,
    cover: c.cover,
    updatedAt: c.updatedAt,
    enrollments: c.enrollmentsCount,
  }));
}

// Accepts both getCourseSections(courseId) and getCourseSections(academyId, courseId)
export async function getCourseSections(...args: any[]): Promise<any[]> {
  if (!isDevMockAuthEnabled()) {
    return [];
  }
  const courseId = args.length >= 2 ? args[1] : args[0];
  if (!courseId) return [];

  const found = DEMO_COURSES.find((c) => c.id === courseId || c.slug === courseId);
  if (!found) return [];

  return found.sections.map((s) => ({
    id: s.id,
    title: s.title,
    lessons: s.lessons.map((l) => ({
      id: l.id,
      title: l.title,
      seconds: l.durationSeconds,
    })),
  }));
}

export async function getManagedCourse(
  _academyId?: string,
  courseId?: string
): Promise<any> {
  if (!isDevMockAuthEnabled() || !courseId) {
    return null;
  }
  const c = DEMO_COURSES.find((item) => item.id === courseId || item.slug === courseId);
  if (!c) return null;

  return {
    ...c,
    lessons: countCourseLessons(c),
    seconds: countCourseSeconds(c),
  };
}

export async function getPublicCourse(args?: any): Promise<any> {
  if (!isDevMockAuthEnabled()) {
    return null;
  }

  const slug = typeof args === "string" ? args : args?.slug;
  const userId = typeof args === "object" ? args?.userId : null;
  const course = DEMO_COURSES.find(
    (c) => c.status === "published" && (c.slug === slug || c.id === slug)
  );

  if (!course) {
    return null;
  }

  const enrolledSlugs = getDevEnrolledSlugs();

  return {
    course: {
      id: course.id,
      slug: course.slug,
      title: course.title,
      summary: course.summary,
      description: course.description,
      category: course.category,
      level: course.level,
      kind: course.kind,
      certificate: course.certificate,
      open: course.open,
      price: course.priceLabel,
      instructor: course.instructor,
      outcomes: course.outcomes,
      prerequisites: course.prerequisites,
    },
    parts: course.sections.map((s) => ({
      id: s.id,
      title: s.title,
      lessons: s.lessons.map((l) => ({
        id: l.id,
        title: l.title,
        seconds: l.durationSeconds,
      })),
    })),
    cover: course.cover,
    price: course.priceLabel,
    open: Boolean(userId && enrolledSlugs.has(course.slug)),
    asked: null,
    lastOrder: null,
  };
}
