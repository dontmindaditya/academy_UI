"use server"

import { revalidatePath } from "next/cache"
import { unstable_rethrow } from "next/navigation"

import { requireAcademy } from "@/lib/auth"

import {
    getSupportedCurrencies,
    updateAcademyCurrency,
    refundAcademyOrder,
} from "@/lib/sales"

import { isStripeEnabled } from "@/lib/stripe"

import type { ActionResult } from "@/types/action-result"

export async function saveCurrency(
    slug: string,
    _previous: ActionResult | null,
    formData: FormData
): Promise<ActionResult> {
    const context = await requireAcademy(slug, "sales")

    const input = formData.get("currency")

    if (typeof input !== "string") {
        return {
            error: "Select a currency.",
        }
    }

    const currency = input.trim().toUpperCase()

    if (!/^[A-Z]{3}$/.test(currency)) {
        return {
            error: "Invalid currency code.",
        }
    }

    try {
        const currencies = await getSupportedCurrencies()

        const supported = currencies.some(
            (item) => item.code.toUpperCase() === currency
        )

        if (!supported) {
            return {
                error: "This currency is currently unsupported.",
            }
        }

        await updateAcademyCurrency(context, currency)

        const root = `/a/${encodeURIComponent(slug)}`

        revalidatePath(`${root}/sales`)
        revalidatePath(`${root}/courses`, "layout")
        revalidatePath(`${root}/tools`, "layout")

        return {
            ok: "Sales currency updated successfully.",
        }
    } catch (error) {
        unstable_rethrow(error)

        return {
            error: "Unable to update the sales currency.",
        }
    }
}

export async function refundAction(
    slug: string,
    orderId: string
): Promise<ActionResult> {
    const context = await requireAcademy(slug, "sales")

    if (!isStripeEnabled()) {
        return {
            error: "Payments are currently disabled.",
        }
    }

    if (
        typeof orderId !== "string" ||
        !/^[a-zA-Z0-9_-]{1,128}$/.test(orderId)
    ) {
        return {
            error: "Invalid order.",
        }
    }

    try {
        // The service must load the payment from the database,
        // verify academy ownership and refund eligibility,
        // use an idempotency key and record the refund outcome.
        // Never accept a payment amount from the browser.
        const result = await refundAcademyOrder(
            context,
            orderId
        )

        if (!result.success) {
            return {
                error: "This order could not be refunded.",
            }
        }

        revalidatePath(
            `/a/${encodeURIComponent(slug)}/sales`
        )

        return {
            ok: "Refund request submitted successfully.",
        }
    } catch (error) {
        unstable_rethrow(error)

        return {
            error: "Unable to process the refund. Check the order status before retrying.",
        }
    }
}