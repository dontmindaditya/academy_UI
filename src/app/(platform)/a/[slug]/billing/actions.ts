"use server"

// Keep the original connectAction implementation if supplied
// with the backend. This version assumes the server-side Stripe
// service exposes the helpers imported below.

import { redirect, unstable_rethrow } from "next/navigation"

import { requireAcademy } from "@/lib/auth"

import {
    createStripeOnboardingLink,
    getSupportedCountries,
    isStripeEnabled,
} from "@/lib/stripe"

import type { ActionResult } from "@/types/action-result"

export async function connectAction(
    slug: string,
    _previous: ActionResult | null,
    formData: FormData
): Promise<{ error: string } | void> {
    const { academy } = await requireAcademy(slug, "billing")

    if (!isStripeEnabled()) {
        return {
            error: "Payment onboarding is currently unavailable.",
        }
    }

    const country = formData.get("country")

    if (
        typeof country !== "string" ||
        !/^[A-Z]{2}$/.test(country)
    ) {
        return {
            error: "Select a valid business country.",
        }
    }

    try {
        const supportedCountries = await getSupportedCountries()

        const supported = supportedCountries.some(
            (item) => item.code === country
        )

        if (!supported) {
            return {
                error: "This country is currently unsupported.",
            }
        }

        const onboarding = await createStripeOnboardingLink({
            academyId: academy.id,
            slug: academy.slug,
            country,
        })

        if (!onboarding?.url) {
            return {
                error: "Unable to create an onboarding link.",
            }
        }

        const url = new URL(onboarding.url)

        if (
            url.protocol !== "https:" ||
            url.hostname !== "connect.stripe.com" ||
            url.username ||
            url.password ||
            url.port
        ) {
            return {
                error: "Invalid payment onboarding destination.",
            }
        }

        redirect(url.toString())
    } catch (error) {
        unstable_rethrow(error)

        return {
            error: "Unable to connect your payment account. Try again.",
        }
    }
}