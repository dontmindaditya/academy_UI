import { NextResponse } from "next/server"

import { requireSiteAcademy } from "@/lib/academy"

import {
  getPublicCertificate,
  generateCertificatePdf,
} from "@/lib/certificates"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

interface CertificatePdfRouteContext {
  params: Promise<{
    code: string
  }>
}

const RESPONSE_HEADERS = {
  "Cache-Control": "private, no-store, max-age=0",
  "X-Content-Type-Options": "nosniff",
  "X-Robots-Tag": "noindex, nofollow",
  "Cross-Origin-Resource-Policy": "same-origin",
  "Referrer-Policy": "no-referrer",
}

function missingCertificate() {
  return new NextResponse(null, {
    status: 404,
    headers: RESPONSE_HEADERS,
  })
}

export async function GET(
  _request: Request,
  { params }: CertificatePdfRouteContext
) {
  const academy = await requireSiteAcademy()

  const { code } = await params

  if (!/^[a-zA-Z0-9_-]{1,256}$/.test(code)) {
    return missingCertificate()
  }

  // The query must exclude revoked certificates and
  // certificates belonging to another academy.

  const certificate = await getPublicCertificate(
    academy.id,
    code
  )

  if (!certificate) {
    return missingCertificate()
  }

  try {
    const pdf = await generateCertificatePdf({
      academyId: academy.id,
      academyName: academy.name,
      studentName: certificate.studentName,
      courseTitle: certificate.courseTitle,
      issuedAt: certificate.issuedAt,
      code: certificate.code,
    })

    const bytes = Uint8Array.from(pdf)

    return new NextResponse(bytes.buffer, {
      status: 200,

      headers: {
        ...RESPONSE_HEADERS,

        "Content-Type": "application/pdf",

        "Content-Disposition":
          `attachment; filename="certificate-${code}.pdf"`,

        "Content-Length": String(bytes.byteLength),
      },
    })
  } catch {
    return NextResponse.json(
      {
        error: "Unable to generate the certificate.",
      },
      {
        status: 500,
        headers: RESPONSE_HEADERS,
      }
    )
  }
}