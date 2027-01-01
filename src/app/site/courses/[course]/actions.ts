"use server"

import { revalidatePath } from "next/cache"

import {
    redirect,
    unstable_rethrow,
} from "next/navigation"

import { requireStudent } from "@/lib/auth"
import { learningService } from "@/lib/server/learning-service"

import { isStripeEnabled } from "@/lib/stripe"

import type { ActionResult } from "@/types/action-result"

function validId(value: unknown): value is string {
    return (
        typeof value === "string" &&
        /^[a-zA-Z0-9_-]{1,128}$/.test(value)
    )
}

function refreshCourses() {
    revalidatePath("/site/courses", "layout")
    revalidatePath("/site/learn", "layout")
    revalidatePath("/site/account")
}

/* Direct enrollment */

export async function joinAction(
    courseId: string
): Promise<{ error: string } | void> {
    const context = await requireStudent()

    if (!validId(courseId)) {
        return {
            error: "Invalid course.",
        }
    }

    try {
        // Verify academy ownership, publication, direct enrollment
        // eligibility and payment requirements inside the service.

        const result = await learningService.joinCourse(
            context,
            courseId
        )

        if ("error" in result) {
            return {
                error: result.error,
            }
        }

        refreshCourses()

        redirect(
            `/learn/${encodeURIComponent(result.courseSlug)}`
        )
    } catch (error) {
        unstable_rethrow(error)

        return {
            error: "Unable to enroll in this course.",
        }
    }
}

/* Request course access */

export async function askAction(
    courseId: string,
    _previous: ActionResult | null,
    formData: FormData
): Promise<ActionResult> {
    const context = await requireStudent()

    if (!validId(courseId)) {
        return {
            error: "Invalid course.",
        }
    }

    const input = formData.get("note")

    if (typeof input !== "string") {
        return {
            error: "Invalid request message.",
        }
    }

    const note = input.trim()

    if (note.length > 500) {
        return {
            error: "Your message cannot exceed 500 characters.",
        }
    }

    try {
        // The service must prevent duplicate pending requests
        // and reject requests for inaccessible academies.

        await learningService.requestAccess(
            context,
            {
                courseId,
                note,
            }
        )

        refreshCourses()

        return {
            ok: "Your access request has been submitted.",
        }
    } catch (error) {
        unstable_rethrow(error)

        return {
            error: "Unable to submit your access request.",
        }
    }
}

/* Purchase course */

export async function buyAction(
    courseId: string
): Promise<{ error: string } | void> {
    const context = await requireStudent()

    if (!validId(courseId)) {
        return {
            error: "Invalid course.",
        }
    }

    if (!isStripeEnabled()) {
        return {
            error: "Payments are currently unavailable.",
        }
    }

    try {
        // Resolve the actual price, currency, academy and
        // connected Stripe account entirely on the server.

        const result = await learningService.createCheckout(
            context,
            courseId
        )

        if ("error" in result) {
            return {
                error: result.error,
            }
        }

        const checkoutUrl = new URL(result.url)

        if (
            checkoutUrl.protocol !== "https:" ||
            checkoutUrl.hostname !== "checkout.stripe.com" ||
            checkoutUrl.username ||
            checkoutUrl.password ||
            checkoutUrl.port
        ) {
            return {
                error: "Invalid payment destination.",
            }
        }

        // Course access must be granted only after confirmed
        // payment through the verified Stripe webhook.

        redirect(checkoutUrl.toString())
    } catch (error) {
        unstable_rethrow(error)

        return {
            error: "Unable to start checkout.",
        }
    }
}