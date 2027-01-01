import { NextResponse } from "next/server"

import Stripe from "stripe"

import { processStripeWebhook } from "@/lib/server/stripe-webhooks"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

interface StripeWebhookContext {
  params: Promise<{
    source: string
  }>
}

type StripeSource = "platform" | "connect"

const MAX_WEBHOOK_SIZE = 1024 * 1024

const RESPONSE_HEADERS = {
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
  "X-Robots-Tag": "noindex, nofollow",
}

function errorResponse(
  message: string,
  status: number
) {
  return NextResponse.json(
    {
      error: message,
    },
    {
      status,
      headers: RESPONSE_HEADERS,
    }
  )
}

function getWebhookConfiguration(source: string) {
  switch (source) {
    case "platform":
      return {
        source: "platform" as const,
        secret: process.env.STRIPE_WEBHOOK_SECRET,
      }

    case "connect":
      return {
        source: "connect" as const,
        secret: process.env.STRIPE_CONNECT_WEBHOOK_SECRET,
      }

    default:
      return null
  }
}

async function readWebhookBody(
  request: Request
): Promise<Buffer> {
  if (!request.body) {
    throw new Error("Missing request body.")
  }

  const reader = request.body.getReader()

  const chunks: Uint8Array[] = []

  let totalBytes = 0

  try {
    while (true) {
      const { done, value } = await reader.read()

      if (done) break

      totalBytes += value.byteLength

      if (totalBytes > MAX_WEBHOOK_SIZE) {
        await reader.cancel()

        throw new RangeError("Webhook payload too large.")
      }

      chunks.push(value)
    }

    return Buffer.concat(chunks, totalBytes)
  } finally {
    reader.releaseLock()
  }
}

function isSupportedEvent(
  source: StripeSource,
  event: Stripe.Event
) {
  const platformEvents = new Set<string>([
    "checkout.session.completed",
    "checkout.session.async_payment_succeeded",
    "checkout.session.async_payment_failed",
    "checkout.session.expired",

    "customer.subscription.created",
    "customer.subscription.updated",
    "customer.subscription.deleted",

    "invoice.paid",
    "invoice.payment_failed",

    "payment_intent.succeeded",
    "payment_intent.payment_failed",

    "charge.refunded",

    "refund.created",
    "refund.updated",
    "refund.failed",
  ])

  const connectEvents = new Set<string>([
    "account.updated",
    "account.application.deauthorized",

    "checkout.session.completed",
    "checkout.session.async_payment_succeeded",
    "checkout.session.async_payment_failed",
    "checkout.session.expired",

    "payment_intent.succeeded",
    "payment_intent.payment_failed",

    "charge.succeeded",
    "charge.refunded",
    "charge.dispute.created",
    "charge.dispute.closed",

    "refund.created",
    "refund.updated",
    "refund.failed",
  ])

  return source === "platform"
    ? platformEvents.has(event.type)
    : connectEvents.has(event.type)
}

export async function POST(
  request: Request,
  { params }: StripeWebhookContext
) {
  const { source } = await params

  const configuration = getWebhookConfiguration(source)

  if (!configuration) {
    return errorResponse(
      "Unknown webhook source.",
      404
    )
  }

  const stripeSecretKey = process.env.STRIPE_SECRET_KEY

  if (!stripeSecretKey || !configuration.secret) {
    return errorResponse(
      "Payment processing is unavailable.",
      503
    )
  }

  const signature = request.headers.get(
    "stripe-signature"
  )

  if (!signature) {
    return errorResponse(
      "Missing webhook signature.",
      400
    )
  }

  const contentLength = request.headers.get(
    "content-length"
  )

  if (contentLength !== null) {
    const size = Number(contentLength)

    if (
      !Number.isSafeInteger(size) ||
      size < 0 ||
      size > MAX_WEBHOOK_SIZE
    ) {
      return errorResponse(
        "Invalid webhook payload size.",
        413
      )
    }
  }

  let rawBody: Buffer

  try {
    rawBody = await readWebhookBody(request)
  } catch (error) {
    if (error instanceof RangeError) {
      return errorResponse(
        "Webhook payload too large.",
        413
      )
    }

    return errorResponse(
      "Invalid webhook payload.",
      400
    )
  }

  const stripe = new Stripe(stripeSecretKey)

  let event: Stripe.Event

  try {
    // Stripe signature verification requires the unmodified
    // request body. Never call request.json() before this step.

    event = stripe.webhooks.constructEvent(
      rawBody,
      signature,
      configuration.secret
    )
  } catch {
    return errorResponse(
      "Invalid webhook signature.",
      400
    )
  }

  const liveMode = stripeSecretKey.startsWith("sk_live_")

  if (event.livemode !== liveMode) {
    return errorResponse(
      "Invalid payment environment.",
      400
    )
  }

  if (
    configuration.source === "connect" &&
    !event.account
  ) {
    return errorResponse(
      "Missing connected account.",
      400
    )
  }

  if (!isSupportedEvent(configuration.source, event)) {
    return NextResponse.json(
      {
        received: true,
        ignored: true,
      },
      {
        status: 200,
        headers: RESPONSE_HEADERS,
      }
    )
  }

  try {
    // processStripeWebhook must:
    //
    // 1. Enforce idempotency using Stripe event IDs.
    // 2. Verify connected-account and academy ownership.
    // 3. Resolve orders from trusted database records.
    // 4. Validate payment amount, currency and payment status.
    // 5. Grant access only after confirmed payment.
    // 6. Process subscription and refund changes atomically.
    // 7. Handle duplicate and out-of-order events.
    // 8. Persist successful processing before acknowledging.

    await processStripeWebhook({
      source: configuration.source,
      event,
    })

    return NextResponse.json(
      {
        received: true,
      },
      {
        status: 200,
        headers: RESPONSE_HEADERS,
      }
    )
  } catch {
    // Return a non-success response so Stripe can retry.
    // Never expose webhook payloads or internal errors.

    return errorResponse(
      "Webhook processing failed.",
      500
    )
  }
}