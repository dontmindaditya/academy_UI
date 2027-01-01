import { NextResponse } from "next/server"

import { requireSiteAcademy } from "@/lib/academy"
import { getPublicBrandAsset } from "@/lib/assets"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

interface BrandRouteContext {
  params: Promise<{
    id: string
  }>
}

const ALLOWED_IMAGE_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
])

const RESPONSE_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "Cross-Origin-Resource-Policy": "same-origin",
  "Content-Security-Policy": "default-src 'none'; sandbox",
}

function missingAsset() {
  return new NextResponse(null, {
    status: 404,
    headers: {
      ...RESPONSE_HEADERS,
      "Cache-Control": "no-store",
    },
  })
}

export async function GET(
  _request: Request,
  { params }: BrandRouteContext
) {
  const academy = await requireSiteAcademy()

  const { id } = await params

  if (!/^[a-zA-Z0-9_-]{1,128}$/.test(id)) {
    return missingAsset()
  }

  // Only retrieve published branding assets belonging
  // to the academy resolved from the current hostname.

  const asset = await getPublicBrandAsset(
    academy.id,
    id
  )

  if (!asset) {
    return missingAsset()
  }

  if (!ALLOWED_IMAGE_TYPES.has(asset.contentType)) {
    return missingAsset()
  }

  return new NextResponse(asset.body, {
    status: 200,

    headers: {
      ...RESPONSE_HEADERS,

      "Content-Type": asset.contentType,

      "Content-Disposition": "inline",

      "Cache-Control":
        "public, max-age=300, must-revalidate",
    },
  })
}