"use server"

import { revalidatePath } from "next/cache"

import {
    redirect,
    unstable_rethrow,
} from "next/navigation"

import { requireStudent } from "@/lib/auth"

import {
    updateStudentName,
    updateAnnouncementPreferences,
    deleteStudentAccount,
} from "@/lib/account"

import type { ActionResult } from "@/types/action-result"

export async function saveName(
    _previous: ActionResult | null,
    formData: FormData
): Promise<ActionResult> {
    const context = await requireStudent()

    const input = formData.get("name")

    if (typeof input !== "string") {
        return {
            error: "Enter your full name.",
        }
    }

    const name = input.trim()

    if (name.length < 1 || name.length > 80) {
        return {
            error: "Your name must contain 1 to 80 characters.",
        }
    }

    if (/[\u0000-\u001F\u007F]/.test(name)) {
        return {
            error: "Your name contains invalid characters.",
        }
    }

    try {
        await updateStudentName(context, name)

        revalidatePath("/site/account")
        revalidatePath("/site/learn", "layout")

        return {
            ok: "Your profile has been updated.",
        }
    } catch (error) {
        unstable_rethrow(error)

        return {
            error: "Unable to update your profile.",
        }
    }
}

export async function saveNews(
    _previous: ActionResult | null,
    formData: FormData
): Promise<ActionResult> {
    const context = await requireStudent()

    const news = formData.get("news") === "on"

    try {
        await updateAnnouncementPreferences(
            context,
            news
        )

        revalidatePath("/site/account")

        return {
            ok: "Notification preferences updated.",
        }
    } catch (error) {
        unstable_rethrow(error)

        return {
            error: "Unable to update notification preferences.",
        }
    }
}

export async function deleteAccount(
    _previous: ActionResult | null,
    formData: FormData
): Promise<{ error: string } | void> {
    const context = await requireStudent()

    if (context.role !== "student") {
        return {
            error: "Staff accounts cannot be deleted from this page.",
        }
    }

    const password = formData.get("password")

    if (
        typeof password !== "string" ||
        password.length === 0
    ) {
        return {
            error: "Enter your current password.",
        }
    }

    try {
        // The backend must verify the current password,
        // enforce rate limits, recheck membership and revoke
        // the affected sessions before reporting success.

        const result = await deleteStudentAccount(
            context,
            password
        )

        if (!result.success) {
            return {
                error: "Unable to verify your account or complete deletion.",
            }
        }

        revalidatePath("/site", "layout")

        redirect("/")
    } catch (error) {
        unstable_rethrow(error)

        return {
            error: "Unable to delete your account. Please try again.",
        }
    }
}