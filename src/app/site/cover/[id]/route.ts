import { NextResponse } from "next/server"

import { requireSiteAcademy } from "@/lib/academy"
import { getPublicCourseCover } from "@/lib/assets"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

interface CoverRouteContext {
  params: Promise<{
    id: string
  }>
}

const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
])

const RESPONSE_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "Cross-Origin-Resource-Policy": "same-origin",
  "Content-Security-Policy": "default-src 'none'; sandbox",
}

function missingCover() {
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
  { params }: CoverRouteContext
) {
  const academy = await requireSiteAcademy()

  const { id } = await params

  if (!/^[a-zA-Z0-9_-]{1,128}$/.test(id)) {
    return missingCover()
  }

  // Return covers belonging to published courses only.
  // Never resolve a storage path directly from the URL.

  const cover = await getPublicCourseCover(
    academy.id,
    id
  )

  if (!cover) {
    return missingCover()
  }

  if (!ALLOWED_IMAGE_TYPES.has(cover.contentType)) {
    return missingCover()
  }

  return new NextResponse(cover.body, {
    status: 200,

    headers: {
      ...RESPONSE_HEADERS,

      "Content-Type": cover.contentType,

      "Content-Disposition": "inline",

      "Cache-Control":
        "public, max-age=300, must-revalidate",
    },
  })
}