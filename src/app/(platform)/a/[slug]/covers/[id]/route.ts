import { NextResponse } from "next/server"

import { requireAcademy } from "@/lib/auth"
import { getCourseCover } from "@/lib/assets"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

interface CoverRouteContext {
  params: Promise<{
    slug: string
    id: string
  }>
}

const IMAGE_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
])

const RESPONSE_HEADERS = {
  "Cache-Control": "private, no-store",
  "X-Content-Type-Options": "nosniff",
  "Cross-Origin-Resource-Policy": "same-origin",
}

function missingCover() {
  return new NextResponse(null, {
    status: 404,
    headers: RESPONSE_HEADERS,
  })
}

export async function GET(
  _request: Request,
  { params }: CoverRouteContext
) {
  const { slug, id } = await params

  const { academy } = await requireAcademy(slug, "content")

  if (
    !id ||
    id.length > 128 ||
    !/^[a-zA-Z0-9_-]+$/.test(id)
  ) {
    return missingCover()
  }

  // The lookup must match both academy ID and course ID.
  // Never accept a storage key or external URL from the request.
  const cover = await getCourseCover(academy.id, id)

  if (!cover) {
    return missingCover()
  }

  if (!IMAGE_TYPES.has(cover.contentType)) {
    return missingCover()
  }

  return new NextResponse(cover.body, {
    status: 200,
    headers: {
      ...RESPONSE_HEADERS,
      "Content-Type": cover.contentType,
      "Content-Disposition": "inline",
      "Content-Security-Policy": "default-src 'none'; sandbox",
    },
  })
}