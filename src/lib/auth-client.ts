"use client";

import { createAuthClient } from "better-auth/react";

import { twoFactorClient } from "better-auth/client/plugins";

export const authClient = createAuthClient({
    basePath: "/api/auth",

    plugins: [
        twoFactorClient(),
    ],

    fetchOptions: {
        credentials: "same-origin",
    },
});

export const {
    signIn,
    signUp,
    signOut,
    useSession,
    getSession,
    changePassword,
    resetPassword,
    requestPasswordReset,
    twoFactor,
} = authClient;

export type AuthSession =
    typeof authClient.$Infer.Session;

export type AuthUser =
    AuthSession["user"];