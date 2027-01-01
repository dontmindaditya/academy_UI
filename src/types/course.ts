import type {
    CourseKind,
} from "@/constants/course-kinds";

import type {
    CourseLevel,
} from "@/constants/course-levels";

export type {
    CourseKind,
} from "@/constants/course-kinds";

export type {
    CourseLevel,
} from "@/constants/course-levels";

export type CourseStatus =
    | "draft"
    | "published";

export type AccessRequestStatus =
    | "open"
    | "declined";

export interface CourseCardData {
    id: string;
    slug: string;

    title: string;
    summary: string;
    category: string;

    level: CourseLevel;
    kind: CourseKind;

    lessons: number;
    seconds: number;

    price?: string | null;
    cover?: string | null;
}

export interface CourseLesson {
    id?: string;
    title: string;
    seconds?: number | null;
}

export interface CoursePart {
    id?: string;
    title: string;
    lessons: CourseLesson[];
}

export interface FeaturedCourse {
    slug: string;
    title: string;
    lessons: number;

    cover?: string | null;

    lessonTitles?: string[];
}

export interface CourseDetails
    extends CourseCardData {
    description: string;

    parts: CoursePart[];

    openJoining: boolean;

    certificate?: boolean;
}

export interface CourseEnrollment {
    hasAccess: boolean;

    asked: AccessRequestStatus | null;

    orderStatus?: string | null;

    paymentsEnabled: boolean;
}

export interface CourseProgress {
    done: number;
    total: number;
}

export interface EnrolledCourse
    extends CourseCardData {
    progress: CourseProgress;
}

export interface ManagedCourse
    extends CourseCardData {
    description: string;

    status: CourseStatus;

    open: boolean;

    certificate: boolean;
}

export interface CreateCourseInput {
    title: string;
    kind?: CourseKind;
}

export interface SaveCourseInput {
    title: string;
    slug: string;

    summary: string;
    description: string;
    category: string;

    kind: CourseKind;
    level: CourseLevel;
}

export interface CoursePriceInput {
    price: string;
}

export interface CourseAccessRequest {
    note: string;
}

export interface CourseAccessGrant {
    courseId: string;
    until: string;
}

export interface CourseSectionInput {
    title: string;
}

export interface MoveCourseItem {
    kind: "section" | "lesson";
    itemId: string;
    by: 1 | -1;
}