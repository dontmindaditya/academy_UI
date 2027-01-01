import { NextResponse } from "next/server"

import { revalidatePath } from "next/cache"

import { requireAcademy } from "@/lib/auth"

import {
  uploadLessonFile,
  getLessonUploadPolicy,
} from "@/lib/files"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

interface UploadRouteContext {
  params: Promise<{
    slug: string
  }>
}

function errorResponse(message: string, status: number) {
  return NextResponse.json(
    { error: message },
    {
      status,
      headers: {
        "Cache-Control": "no-store",
      },
    }
  )
}

export async function POST(
  request: Request,
  { params }: UploadRouteContext
) {
  const { slug } = await params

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

  const contentType = request.headers.get("content-type")

  if (!contentType?.startsWith("multipart/form-data")) {
    return errorResponse("Invalid upload format.", 415)
  }

  const policy = await getLessonUploadPolicy(
    context.academy.id
  )

  const contentLength = Number(
    request.headers.get("content-length")
  )

  if (
    Number.isFinite(contentLength) &&
    contentLength > policy.maxBytes + 64 * 1024
  ) {
    return errorResponse("File exceeds the upload limit.", 413)
  }

  // Enforce the request body limit at the reverse proxy or
  // streaming multipart parser, including chunked requests.

  let formData: FormData

  try {
    formData = await request.formData()
  } catch {
    return errorResponse("Unable to read uploaded file.", 400)
  }

  const lessonId =
    formData.get("lessonId") ?? formData.get("lesson")

  const file = formData.get("file")

  if (
    typeof lessonId !== "string" ||
    !/^[a-zA-Z0-9_-]{1,128}$/.test(lessonId)
  ) {
    return errorResponse("Invalid lesson.", 400)
  }

  if (!(file instanceof File) || file.size === 0) {
    return errorResponse("Select a valid file.", 400)
  }

  if (file.size > policy.maxBytes) {
    return errorResponse("File exceeds the upload limit.", 413)
  }

  if (!policy.allowedMimeTypes.includes(file.type)) {
    return errorResponse("Unsupported file format.", 415)
  }

  try {
    // This service must validate file signatures, enforce
    // academy ownership and quotas, quarantine new resources
    // and complete security checks before marking them ready.
    const result = await uploadLessonFile(context, {
      lessonId,
      file,
    })

    revalidatePath(
      `/a/${encodeURIComponent(slug)}/courses`,
      "layout"
    )

    revalidatePath(
      `/a/${encodeURIComponent(slug)}/tools`,
      "layout"
    )

    return NextResponse.json(
      {
        ok: true,
        id: result.id,
        status: result.status,
      },
      {
        status: 201,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    )
  } catch {
    return errorResponse("Unable to upload this resource.", 500)
  }
}