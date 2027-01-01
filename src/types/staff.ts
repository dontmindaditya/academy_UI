import type {
    Role,
    StaffRole,
    Permission,
} from "@/lib/permissions";

export type {
    StaffRole,
    Permission,
} from "@/lib/permissions";

export type MemberStatus =
    | "active"
    | "blocked";

export type InviteRole =
    | "admin"
    | "instructor"
    | "support";

export type PeopleView =
    | "students"
    | "staff"
    | "requests";

export interface StaffMember {
    id: string;
    name: string;
    email: string;

    role: StaffRole;

    status: MemberStatus;

    joinedAt?: string;

    twoFactorEnabled?: boolean;
}

export interface StaffInvitation {
    id: string;
    email: string;
    role: InviteRole;
    createdAt?: string;
    expiresAt?: string;
}

export interface StaffSessionData {
    userId: string;

    name: string;
    email: string;

    academyId: string;
    academySlug: string;
    academyName: string;

    role: StaffRole;

    permissions: Permission[];
}

export interface InviteStaffInput {
    email: string;
    role: InviteRole;
}

export interface UpdateMemberInput {
    role?: Role;
    status?: MemberStatus;
}

export interface ImportStudentsInput {
    list: string;
    courseId: string;
    until: string;
}

export interface AccessRequest {
    userId: string;
    courseId: string;

    studentName: string;
    studentEmail: string;

    courseTitle: string;

    note: string;

    status: "open" | "declined";

    at: string;
}

export interface PeopleSearchParams {
    view?: PeopleView;
    q?: string;
    page?: string;
}

export interface StaffAcademy {
    id: string;
    name: string;
    slug: string;
    role: StaffRole;
    status: "active" | "suspended";
}

export interface StaffDashboardSummary {
    studentCount: number;
    courseCount: number;
    publishedCourseCount: number;
    staffCount: number;
    pendingRequestCount: number;
    unansweredQuestionCount: number;
}