import type {
    Role,
} from "@/lib/permissions";

import type {
    CourseCardData,
    EnrolledCourse,
} from "./course";

import type {
    StudentCertificate,
    CertificateExport,
} from "./certificate";

import type {
    Purchase,
} from "./billing";

import type {
    LastLesson,
    LearningDay,
} from "./lesson";

import type {
    QuizAttempt,
} from "./quiz";

export interface Student {
    id: string;
    name: string;
    email: string;

    status: "active" | "blocked";

    joinedAt?: string;
}

export interface StudentDashboard {
    name: string;

    courses: EnrolledCourse[];

    otherCourses: CourseCardData[];

    activityDays: LearningDay[];

    lastLesson: LastLesson | null;
}

export interface StudentAccount {
    name: string;
    email: string;

    certificates: StudentCertificate[];

    purchases: Purchase[];

    newsByEmail: boolean;

    isStudent: boolean;
}

export interface StudentProfileInput {
    name: string;
}

export interface StudentNotificationInput {
    news: boolean;
}

export interface StudentCourseAccess {
    courseId: string;
    courseTitle: string;
    courseSlug: string;

    since: string;

    until: string | null;
}

export interface StudentCourseProgress {
    courseId: string;
    completed: number;
    total: number;
}

export interface StudentDetails extends Student {
    courses: StudentCourseAccess[];

    certificates: StudentCertificate[];

    progress: StudentCourseProgress[];
}

export interface StudentDataExport {
    account?: {
        name?: string;
        email?: string;
        createdAt?: string;
    };

    membership?: {
        role?: Role;
        joinedAt?: string;
    };

    settings?: {
        newsByEmail?: boolean;
    } | null;

    courses?: {
        course: string;
        since: string;
        until: string | null;
    }[];

    lessons?: {
        lesson: string;
        openedAt: string;
        finishedAt: string | null;
    }[];

    requests?: {
        course: string;
        note: string;
        status: string;
        at: string;
    }[];

    learningDays?: LearningDay[];

    quizzes?: QuizAttempt[];

    certificates?: CertificateExport[];

    questions?: {
        text: string;
        at: string;
    }[];

    answers?: {
        text: string;
        at: string;
    }[];

    downloads?: {
        file: string;
        at: string | null;
        internetAddress: string | null;
    }[];

    purchases?: Purchase[];

    log?: {
        action: string;
        at: string;
        internetAddress: string | null;
    }[];
}