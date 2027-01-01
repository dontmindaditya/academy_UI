import { NextResponse } from "next/server"

import { requireStudent } from "@/lib/auth"

import {
  getAuthorizedVideoPiece,
} from "@/lib/video"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

interface VideoRouteContext {
  params: Promise<{
    lesson: string
    piece: string
  }>
}

const PRIVATE_HEADERS = {
  "Cache-Control":
    "private, no-store, no-cache, must-revalidate",

  "X-Content-Type-Options": "nosniff",

  "X-Robots-Tag": "noindex, nofollow, noarchive",

  "Cross-Origin-Resource-Policy": "same-origin",

  "Referrer-Policy": "no-referrer",
}

const ALLOWED_CONTENT_TYPES = new Set([
  "application/vnd.apple.mpegurl",
  "application/x-mpegurl",
  "video/mp2t",
  "video/mp4",
  "video/iso.segment",
  "audio/mp4",
  "audio/aac",
  "application/octet-stream",
])

function errorResponse(status: number) {
  return new NextResponse(null, {
    status,
    headers: PRIVATE_HEADERS,
  })
}

export async function GET(
  request: Request,
  { params }: VideoRouteContext
) {
  const context = await requireStudent()

  const { lesson, piece } = await params

  if (!/^[a-zA-Z0-9_-]{1,128}$/.test(lesson)) {
    return errorResponse(404)
  }

  if (
    !piece ||
    piece.length > 256 ||
    piece.includes("..") ||
    piece.includes("/") ||
    piece.includes("\\") ||
    !/^[a-zA-Z0-9_.-]+$/.test(piece)
  ) {
    return errorResponse(404)
  }

  const range = request.headers.get("range")

  if (
    range &&
    !/^bytes=(?:\d+-\d*|-\d+)$/.test(range)
  ) {
    return errorResponse(416)
  }

  try {
    // The backend must independently enforce:
    //
    // - Active academy membership
    // - Current course enrollment
    // - Published lesson visibility
    // - Playback session ownership
    // - Device restrictions and takeover rules
    // - Playback session expiration
    // - Authorized manifest and media-piece mapping
    //
    // Never resolve arbitrary storage paths or remote URLs
    // using the incoming piece parameter.
    //
    // HLS manifests must reference protected same-origin routes.
    // Original source video files must never be returned.

    const media = await getAuthorizedVideoPiece(
      context,
      {
        lessonId: lesson,
        piece,
        range,
      }
    )

    if (!media) {
      return errorResponse(404)
    }

    if (media.status === 403) {
      return errorResponse(403)
    }

    if (media.status === 416) {
      return errorResponse(416)
    }

    if (
      media.status !== 200 &&
      media.status !== 206
    ) {
      return errorResponse(502)
    }

    const contentType = media.contentType
      .split(";")[0]
      .trim()
      .toLowerCase()

    if (!ALLOWED_CONTENT_TYPES.has(contentType)) {
      return errorResponse(415)
    }

    const headers = new Headers(PRIVATE_HEADERS)

    headers.set("Content-Type", contentType)

    headers.set("Content-Disposition", "inline")

    if (
      typeof media.contentLength === "number" &&
      Number.isSafeInteger(media.contentLength) &&
      media.contentLength >= 0
    ) {
      headers.set(
        "Content-Length",
        String(media.contentLength)
      )
    }

    if (media.status === 206) {
      if (
        !media.contentRange ||
        !/^bytes \d+-\d+\/\d+$/.test(
          media.contentRange
        )
      ) {
        return errorResponse(502)
      }

      headers.set("Accept-Ranges", "bytes")

      headers.set(
        "Content-Range",
        media.contentRange
      )
    }

    return new NextResponse(media.body, {
      status: media.status,
      headers,
    })
  } catch {
    return errorResponse(503)
  }
}