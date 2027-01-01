"use server"

// Preserve the original platform server actions when present.
// These wrappers assume the platform service validates the
// exact plan fields and academy status transitions.

import { revalidatePath } from "next/cache"

import {
    notFound,
    unstable_rethrow,
} from "next/navigation"

import { requirePlatformAdmin } from "@/lib/auth"

import {
    updatePlatformAcademyStatus,
    updatePlatformAcademyPlan,
    savePlatformPlan,
    validatePlatformPlan,
} from "@/lib/server/platform-service"

import type { ActionResult } from "@/types/action-result"

function validId(value: unknown): value is string {
    return (
        typeof value === "string" &&
        /^[a-zA-Z0-9_-]{1,128}$/.test(value)
    )
}

async function requirePlatformAccess() {
    const admin = await requirePlatformAdmin()

    if (process.env.SITE_HOST) {
        notFound()
    }

    return admin
}

function refreshPlatform() {
    revalidatePath("/platform", "layout")
}

export async function setAcademyStatus(
    academyId: string,
    status: "active" | "suspended"
): Promise<ActionResult> {
    const admin = await requirePlatformAccess()

    if (!validId(academyId)) {
        return {
            error: "Invalid academy.",
        }
    }

    if (!["active", "suspended"].includes(status)) {
        return {
            error: "Invalid academy status.",
        }
    }

    try {
        // Enforce the permitted transition and record the
        // administrative action in the same transaction.

        await updatePlatformAcademyStatus(admin, {
            academyId,
            status,
        })

        refreshPlatform()

        return {
            ok:
                status === "active"
                    ? "Academy activated."
                    : "Academy suspended.",
        }
    } catch (error) {
        unstable_rethrow(error)

        return {
            error: "Unable to update academy status.",
        }
    }
}

export async function setAcademyPlan(
    academyId: string,
    _previous: ActionResult | null,
    formData: FormData
): Promise<ActionResult> {
    const admin = await requirePlatformAccess()

    const planId = formData.get("planId")

    if (!validId(academyId) || !validId(planId)) {
        return {
            error: "Select a valid academy and plan.",
        }
    }

    try {
        await updatePlatformAcademyPlan(admin, {
            academyId,
            planId,
        })

        refreshPlatform()

        return {
            ok: "Academy plan updated.",
        }
    } catch (error) {
        unstable_rethrow(error)

        return {
            error: "Unable to update the academy plan.",
        }
    }
}

export async function savePlan(
    planId: string | null,
    _previous: ActionResult | null,
    formData: FormData
): Promise<ActionResult> {
    const admin = await requirePlatformAccess()

    if (planId !== null && !validId(planId)) {
        return {
            error: "Invalid subscription plan.",
        }
    }

    try {
        // The validator must explicitly allow supported fields,
        // validate prices and quotas, and reject invalid limits.

        const validation = await validatePlatformPlan(formData)

        if (!validation.success) {
            return {
                error: validation.error,
            }
        }

        await savePlatformPlan(admin, {
            planId,
            data: validation.data,
        })

        refreshPlatform()

        return {
            ok: planId
                ? "Subscription plan updated."
                : "Subscription plan created.",
        }
    } catch (error) {
        unstable_rethrow(error)

        return {
            error: "Unable to save this subscription plan.",
        }
    }
}