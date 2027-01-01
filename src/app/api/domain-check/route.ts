import { NextResponse } from "next/server"

import { timingSafeEqual } from "node:crypto"
import { isIP } from "node:net"

import { getVerifiedDomain } from "@/lib/domains"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

const RESPONSE_HEADERS = {
  "Cache-Control": "private, no-store, max-age=0",
  "X-Content-Type-Options": "nosniff",
  "X-Robots-Tag": "noindex, nofollow",
}

function response(status: number) {
  return new NextResponse(null, {
    status,
    headers: RESPONSE_HEADERS,
  })
}

function isValidHostname(hostname: string) {
  if (
    !hostname ||
    hostname.length > 253 ||
    hostname === "localhost" ||
    hostname.endsWith(".localhost") ||
    hostname.endsWith(".local") ||
    hostname.endsWith(".internal") ||
    isIP(hostname) !== 0
  ) {
    return false
  }

  const labels = hostname.split(".")

  if (labels.length < 2) {
    return false
  }

  return labels.every((label) => {
    return (
      label.length >= 1 &&
      label.length <= 63 &&
      /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/.test(label)
    )
  })
}

function validSecret(
  provided: string | null,
  expected: string
) {
  if (!provided || !expected) {
    return false
  }

  const providedBuffer = Buffer.from(provided, "utf8")
  const expectedBuffer = Buffer.from(expected, "utf8")

  if (providedBuffer.length !== expectedBuffer.length) {
    return false
  }

  return timingSafeEqual(providedBuffer, expectedBuffer)
}

export async function GET(request: Request) {
  // Configure the reverse proxy to send this shared secret.
  // Match the authentication mechanism to the original API contract.

  const secret = process.env.DOMAIN_CHECK_SECRET

  if (!secret) {
    return response(503)
  }

  const providedSecret = request.headers.get(
    "x-domain-check-secret"
  )

  if (!validSecret(providedSecret, secret)) {
    return response(403)
  }

  const { searchParams } = new URL(request.url)

  const domains = searchParams.getAll("domain")

  if (domains.length !== 1) {
    return response(400)
  }

  const hostname = domains[0].trim().toLowerCase()

  if (!isValidHostname(hostname)) {
    return response(400)
  }

  const siteHost = process.env.SITE_HOST
    ?.trim()
    .toLowerCase()

  if (siteHost) {
    return response(
      hostname === siteHost ? 200 : 403
    )
  }

  try {
    // Exact database lookup only. Never fetch a user-supplied URL.
    // The domain must be verified and belong to an active academy.

    const domain = await getVerifiedDomain(hostname)

    if (
      !domain ||
      !domain.verified ||
      domain.hostname.toLowerCase() !== hostname ||
      domain.academyStatus !== "active"
    ) {
      return response(403)
    }

    return response(200)
  } catch {
    return response(503)
  }
}