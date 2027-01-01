"use server"

import { revalidatePath } from "next/cache"
import { redirect, unstable_rethrow } from "next/navigation"

import { requireUser } from "@/lib/auth"

import {
    createAcademyWorkspace,
    acceptStaffInvitation,
} from "@/lib/server/academy-service"

import type { ActionResult } from "@/types/action-result"

export async function createAcademy(
    _previous: ActionResult | null,
    formData: FormData
): Promise<ActionResult> {
    const user = await requireUser()

    if (process.env.SITE_HOST) {
        return {
            error: "Academy creation is unavailable.",
        }
    }

    const nameInput = formData.get("name")
    const slugInput = formData.get("slug")

    if (
        typeof nameInput !== "string" ||
        typeof slugInput !== "string"
    ) {
        return {
            error: "Enter an academy name and identifier.",
        }
    }

    const name = nameInput.trim()
    const slug = slugInput.trim().toLowerCase()

    if (name.length < 2 || name.length > 80) {
        return {
            error: "Academy name must contain 2 to 80 characters.",
        }
    }

    if (
        slug.length < 3 ||
        slug.length > 63 ||
        !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)
    ) {
        return {
            error: "Enter a valid academy identifier.",
        }
    }

    try {
        // The service must enforce reserved hostnames,
        // creation permissions, account limits and uniqueness.
        // Academy creation and owner membership must be atomic.

        const academy = await createAcademyWorkspace({
            userId: user.id,
            name,
            slug,
        })

        revalidatePath("/academies")

        redirect(`/a/${encodeURIComponent(academy.slug)}`)
    } catch (error) {
        unstable_rethrow(error)

        return {
            error: "Unable to create the academy. Check your details and try again.",
        }
    }
}

export async function acceptInvite(
    token: string,
    _previous: ActionResult | null,
    _formData: FormData
): Promise<ActionResult> {
    const user = await requireUser()

    if (
        typeof token !== "string" ||
        !token ||
        token.length > 512
    ) {
        return {
            error: "Invalid invitation.",
        }
    }

    try {
        // Validate token ownership, invited email, expiration,
        // revocation and single-use acceptance inside the service.

        const membership = await acceptStaffInvitation({
            userId: user.id,
            token,
        })

        if (!membership) {
            return {
                error: "This invitation is invalid or has expired.",
            }
        }

        revalidatePath("/academies")

        redirect(
            `/a/${encodeURIComponent(membership.academySlug)}`
        )
    } catch (error) {
        unstable_rethrow(error)

        return {
            error: "Unable to accept this invitation.",
        }
    }
}