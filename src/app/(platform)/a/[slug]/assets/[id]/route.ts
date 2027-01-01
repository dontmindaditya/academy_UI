import { NextResponse } from "next/server"

import { requireAcademy } from "@/lib/auth"
import { getAcademyAsset } from "@/lib/assets"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

interface AssetRouteContext {
  params: Promise<{
    slug: string
    id: string
  }>
}

const ALLOWED_MIME_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
])

const PRIVATE_HEADERS = {
  "Cache-Control": "private, no-store",
  "X-Content-Type-Options": "nosniff",
  "Cross-Origin-Resource-Policy": "same-origin",
}

function notFound() {
  return new NextResponse(null, {
    status: 404,
    headers: PRIVATE_HEADERS,
  })
}

export async function GET(
  _request: Request,
  { params }: AssetRouteContext
) {
  const { slug, id } = await params

  const { academy } = await requireAcademy(slug, "branding")

  if (!id || id.length > 128) {
    return notFound()
  }

  // The storage helper must scope its lookup to this academy
  // and return approved branding images only.
  const asset = await getAcademyAsset(academy.id, id)

  if (!asset) {
    return notFound()
  }

  if (!ALLOWED_MIME_TYPES.has(asset.contentType)) {
    return notFound()
  }

  return new NextResponse(asset.body, {
    status: 200,
    headers: {
      ...PRIVATE_HEADERS,
      "Content-Type": asset.contentType,
      "Content-Disposition": "inline",
      "Content-Security-Policy": "default-src 'none'; sandbox",
    },
  })
}