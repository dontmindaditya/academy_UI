import { NextResponse } from "next/server"

import { requireAcademy } from "@/lib/auth"

import {
  getVideoUploadSession,
  handleVideoUploadRequest,
} from "@/lib/video"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

interface VideoUploadRouteContext {
  params: Promise<{
    slug: string
    lesson: string
  }>
}

function errorResponse(message: string, status: number) {
  return NextResponse.json(
    {
      error: message,
    },
    {
      status,
      headers: {
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    }
  )
}

export async function POST(
  request: Request,
  { params }: VideoUploadRouteContext
) {
  const { slug, lesson } = await params

  const context = await requireAcademy(slug, "content")

  const origin = request.headers.get("origin")
  const staffOrigin = process.env.STAFF_ORIGIN

  if (
    !staffOrigin ||
    !origin ||
    origin !== new URL(staffOrigin).origin
  ) {
    return errorResponse("Invalid request origin.", 403)
  }

  if (!/^[a-zA-Z0-9_-]{1,128}$/.test(lesson)) {
    return errorResponse("Invalid lesson.", 400)
  }

  const session = await getVideoUploadSession(
    context,
    lesson
  )

  if (!session) {
    return errorResponse("Upload session not found.", 404)
  }

  if (session.expiresAt.getTime() <= Date.now()) {
    return errorResponse("Upload session expired.", 410)
  }

  if (session.status !== "uploading") {
    return errorResponse("Upload session is unavailable.", 409)
  }

  const length = request.headers.get("content-length")

  if (length !== null) {
    const bytes = Number(length)

    if (
      !Number.isSafeInteger(bytes) ||
      bytes < 0 ||
      bytes > session.maxRequestBytes
    ) {
      return errorResponse("Invalid upload size.", 413)
    }
  }

  try {
    // Delegate the original multipart protocol to the backend.
    // It must enforce part ordering, ownership, byte limits,
    // completion, cancellation and storage-provider verification.
    // Never return video service IDs or storage credentials.

    return await handleVideoUploadRequest({
      request,
      context,
      lessonId: lesson,
      session,
    })
  } catch {
    return errorResponse("Unable to process video upload.", 500)
  }
}