import { NextResponse } from "next/server"

import { requireStudent } from "@/lib/auth"

import {
  getDownloadableLessonFile,
} from "@/lib/files"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

interface DownloadRouteContext {
  params: Promise<{
    file: string
  }>
}

const PRIVATE_HEADERS = {
  "Cache-Control": "private, no-store, max-age=0",
  "X-Content-Type-Options": "nosniff",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
  "Cross-Origin-Resource-Policy": "same-origin",
  "Content-Security-Policy": "default-src 'none'; sandbox",
  "Referrer-Policy": "no-referrer",
}

function missingFile() {
  return new NextResponse(null, {
    status: 404,
    headers: PRIVATE_HEADERS,
  })
}

function sanitizeFilename(filename: string) {
  return filename
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .replace(/[/\\"]/g, "_")
    .replace(/[\u202A-\u202E\u2066-\u2069]/g, "")
    .trim()
    .slice(0, 180)
}

function encodeFilename(filename: string) {
  return encodeURIComponent(filename).replace(
    /['()*]/g,
    (character) =>
      `%${character.charCodeAt(0).toString(16).toUpperCase()}`
  )
}

export async function GET(
  _request: Request,
  { params }: DownloadRouteContext
) {
  const context = await requireStudent()

  const { file } = await params

  if (!/^[a-zA-Z0-9_-]{1,128}$/.test(file)) {
    return missingFile()
  }

  // Resolve the original file using the student's enrollment
  // and current academy. The service must reject expired access,
  // blocked files, unpublished lessons and video resources.

  const resource = await getDownloadableLessonFile(
    context,
    file
  )

  if (!resource) {
    return missingFile()
  }

  if (
    resource.status !== "ready" ||
    !resource.downloadAllowed ||
    resource.contentType.startsWith("video/")
  ) {
    return missingFile()
  }

  const filename =
    sanitizeFilename(resource.name) || "learning-resource"

  const encodedFilename = encodeFilename(filename)

  return new NextResponse(resource.body, {
    status: 200,

    headers: {
      ...PRIVATE_HEADERS,

      "Content-Type": "application/octet-stream",

      "Content-Disposition":
        `attachment; filename="learning-resource"; filename*=UTF-8''${encodedFilename}`,
    },
  })
}