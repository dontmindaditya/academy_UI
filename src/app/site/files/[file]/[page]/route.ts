import { NextResponse } from "next/server"

import { requireStudent } from "@/lib/auth"
import { getProtectedDocumentPage } from "@/lib/files"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

interface DocumentPageRouteContext {
  params: Promise<{
    file: string
    page: string
  }>
}

const ALLOWED_PAGE_TYPES = new Set([
  "image/webp",
  "image/png",
  "image/jpeg",
])

const PRIVATE_HEADERS = {
  "Cache-Control": "private, no-store, max-age=0",
  "X-Content-Type-Options": "nosniff",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
  "Cross-Origin-Resource-Policy": "same-origin",
  "Content-Security-Policy": "default-src 'none'; sandbox",
  "Referrer-Policy": "no-referrer",
}

function missingPage() {
  return new NextResponse(null, {
    status: 404,
    headers: PRIVATE_HEADERS,
  })
}

export async function GET(
  _request: Request,
  { params }: DocumentPageRouteContext
) {
  const context = await requireStudent()

  const { file, page } = await params

  if (!/^[a-zA-Z0-9_-]{1,128}$/.test(file)) {
    return missingPage()
  }

  if (!/^[1-9]\d{0,8}$/.test(page)) {
    return missingPage()
  }

  const pageNumber = Number(page)

  if (!Number.isSafeInteger(pageNumber)) {
    return missingPage()
  }

  // The backend must verify the student's current access,
  // lesson visibility, academy ownership, file scan status
  // and requested page bounds before returning rendered bytes.

  const documentPage = await getProtectedDocumentPage(
    context,
    {
      fileId: file,
      page: pageNumber,
    }
  )

  if (!documentPage) {
    return missingPage()
  }

  if (
    !ALLOWED_PAGE_TYPES.has(documentPage.contentType)
  ) {
    return missingPage()
  }

  // Only rendered document pages are served here.
  // Original documents are handled by the download route.

  return new NextResponse(documentPage.body, {
    status: 200,

    headers: {
      ...PRIVATE_HEADERS,

      "Content-Type": documentPage.contentType,

      "Content-Disposition": "inline",
    },
  })
}