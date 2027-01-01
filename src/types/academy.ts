import type {
    AcademyBranding,
    AcademyImages,
} from "./branding";

import type {
    CourseCardData,
    FeaturedCourse,
} from "./course";

export type AcademyStatus =
    | "active"
    | "suspended";

export interface Academy {
    id: string;
    name: string;
    slug: string;
    status: AcademyStatus;
    signupsOpen: boolean;
}

export interface AcademySettings {
    name: string;
    signupsOpen: boolean;
}

export interface AcademyLegal {
    terms: string;
    privacy: string;
}

export interface AcademyLegalForm
    extends AcademyLegal {
    startName: string;
    startContact: string;
}

export interface AcademyHomeData {
    name: string;

    branding: AcademyBranding;

    images: AcademyImages;

    courses: CourseCardData[];

    feature: FeaturedCourse | null;

    quizzes: boolean;

    certificate: boolean;

    signedIn: boolean;

    signupsOpen: boolean;
}

export interface AcademyDomain {
    id: string;
    hostname: string;
    verified: boolean;
    createdAt?: string;
}

export interface AcademyEmailSender {
    id: string;
    address: string;
    verified: boolean;
}

export interface AcademyOverview {
    totalStudents: number;
    totalStaff: number;
    totalCourses: number;
    publishedCourses: number;
    pendingRequests: number;
    unansweredQuestions: number;
}

export interface PlatformAcademy {
    id: string;
    name: string;
    slug: string;

    status: AcademyStatus;

    planId?: string | null;
    planName?: string | null;

    studentCount?: number;
    staffCount?: number;

    supportEmail?: string | null;

    createdAt?: string;
}

export interface CreateAcademyInput {
    name: string;
    slug: string;
    palette?: string;
}

export interface SetupAcademyInput {
    name: string;
    supportEmail: string;
    palette?: string;
}

export interface AcademyAuditEntry {
    id: string;
    action: string;
    at: string;

    actorName?: string | null;
    actorEmail?: string | null;

    target?: string | null;
}

export interface PlatformAuditEntry
    extends AcademyAuditEntry {
    academyId?: string | null;
    academyName?: string | null;
}