export const ROLES = [
    "owner",
    "admin",
    "instructor",
    "support",
    "student",
] as const;

export type Role = (typeof ROLES)[number];

export type StaffRole = Exclude<Role, "student">;

export const PERMISSIONS = [
    "overview",
    "content",
    "students",
    "staff",
    "questions",
    "news",
    "branding",
    "domains",
    "settings",
    "audit",
    "sales",
    "billing",
] as const;

export type Permission =
    (typeof PERMISSIONS)[number];

export const ROLE_PERMISSIONS: Record<
    Role,
    readonly Permission[]
> = {
    owner: PERMISSIONS,

    admin: [
        "overview",
        "content",
        "students",
        "staff",
        "questions",
        "news",
        "branding",
        "domains",
        "settings",
        "audit",
        "sales",
    ],

    instructor: [
        "overview",
        "content",
        "questions",
    ],

    support: [
        "overview",
        "students",
        "questions",
    ],

    student: [],
};

export const ROLE_LABELS: Record<Role, string> = {
    owner: "Owner",
    admin: "Administrator",
    instructor: "Instructor",
    support: "Support",
    student: "Student",
};

export function isRole(
    value: unknown
): value is Role {
    return (
        typeof value === "string" &&
        ROLES.some((role) => role === value)
    );
}

export function isStaffRole(
    value: unknown
): value is StaffRole {
    return isRole(value) && value !== "student";
}

export function isPermission(
    value: unknown
): value is Permission {
    return (
        typeof value === "string" &&
        PERMISSIONS.some(
            (permission) => permission === value
        )
    );
}

export function can(
    role: Role | null | undefined,
    permission: Permission
): boolean {
    if (!isRole(role)) {
        return false;
    }

    return ROLE_PERMISSIONS[role].includes(permission);
}

export function canAny(
    role: Role | null | undefined,
    permissions: readonly Permission[]
): boolean {
    return permissions.some((permission) =>
        can(role, permission)
    );
}

export function canAll(
    role: Role | null | undefined,
    permissions: readonly Permission[]
): boolean {
    if (!isRole(role)) return false;

    return permissions.every((permission) =>
        can(role, permission)
    );
}

export function getPermissions(
    role: Role | null | undefined
): readonly Permission[] {
    if (!isRole(role)) {
        return [];
    }

    return ROLE_PERMISSIONS[role];
}

export function getRoleLabel(
    role: Role
): string {
    return ROLE_LABELS[role];
}

export function isOwner(
    role: Role | null | undefined
): boolean {
    return role === "owner";
}

export function isStudent(
    role: Role | null | undefined
): boolean {
    return role === "student";
}

export function isStaff(
    role: Role | null | undefined
): boolean {
    return isStaffRole(role);
}