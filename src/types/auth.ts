import type {
    Role,
} from "@/lib/permissions";

export type {
    Role,
    StaffRole,
    Permission,
} from "@/lib/permissions";

export interface AuthUser {
    id: string;
    name: string;
    email: string;
    emailVerified: boolean;

    image?: string | null;

    twoFactorEnabled?: boolean | null;

    createdAt: string;
    updatedAt: string;
}

export interface AuthSession {
    id: string;
    userId: string;

    audience?: string;

    expiresAt: string;

    createdAt?: string;
    updatedAt?: string;
}

export interface SessionResponse {
    session: AuthSession;
    user: AuthUser;
}

export interface AuthError {
    message: string;
    code?: string;
}

export interface SignInInput {
    email: string;
    password: string;
    callbackURL?: string;
}

export interface SignUpInput {
    name: string;
    email: string;
    password: string;
    callbackURL?: string;
}

export interface SignedInResponse {
    redirect: boolean;
    url?: string;
    user: AuthUser;
}

export interface TwoFactorRequired {
    twoFactorRedirect: true;
    twoFactorMethods?: string[];
}

export type SignInResponse =
    | SignedInResponse
    | TwoFactorRequired;

export interface TwoFactorSetup {
    totpURI: string;
    backupCodes: string[];
    method?: "totp";
}

export interface TwoFactorCode {
    code: string;
}

export interface ChangePasswordInput {
    currentPassword: string;
    newPassword: string;
    revokeOtherSessions: boolean;
}

export interface ResetPasswordInput {
    token: string;
    newPassword: string;
}

export interface ForgotPasswordInput {
    email: string;
}

export interface AuthenticatedMember {
    id: string;
    name: string;
    email: string;
    role: Role;
}

export interface LoginSearchParams {
    next?: string;
    email?: string;
}

export interface SignupSearchParams {
    next?: string;
    email?: string;
    invited?: string;
}

export interface ResetPasswordSearchParams {
    token?: string;
}

export interface TwoFactorSearchParams {
    next?: string;
    required?: string;
}