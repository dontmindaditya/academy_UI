import { NextResponse } from "next/server"

import { requireAcademy } from "@/lib/auth"
import { getStaffLessonFile } from "@/lib/files"

// Server imports throughout these files assume matching backend
// helpers. Preserve existing authorization, storage and database
// implementations from the original repository.

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

interface FileRouteContext {
  params: Promise<{
    slug: string
    file: string
  }>
}

const PRIVATE_HEADERS = {
  "Cache-Control": "private, no-store",
  "X-Content-Type-Options": "nosniff",
  "Cross-Origin-Resource-Policy": "same-origin",
  "Content-Security-Policy": "default-src 'none'; sandbox",
}

function missingFile() {
  return new NextResponse(null, {
    status: 404,
    headers: PRIVATE_HEADERS,
  })
}

function safeFilename(name: string) {
  return name
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .replace(/[/\\"]/g, "_")
    .slice(0, 180)
}

export async function GET(
  _request: Request,
  { params }: FileRouteContext
) {
  const { slug, file } = await params

  const { academy } = await requireAcademy(slug, "content")

  if (!/^[a-zA-Z0-9_-]{1,128}$/.test(file)) {
    return missingFile()
  }

  // The database lookup must verify academy ownership,
  // lesson ownership and resource type before opening storage.
  const resource = await getStaffLessonFile(
    academy.id,
    file
  )

  if (!resource || resource.status !== "ready") {
    return missingFile()
  }

  if (resource.contentType.startsWith("video/")) {
    return missingFile()
  }

  const filename = safeFilename(resource.name) || "resource"

  const encodedFilename = encodeURIComponent(filename).replace(
    /['()*]/g,
    (character) =>
      `%${character.charCodeAt(0).toString(16).toUpperCase()}`
  )

  return new NextResponse(resource.body, {
    status: 200,
    headers: {
      ...PRIVATE_HEADERS,
      "Content-Type": "application/octet-stream",
      "Content-Disposition":
        `attachment; filename="resource"; filename*=UTF-8''${encodedFilename}`,
    },
  })
}