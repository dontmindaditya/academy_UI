import { NextResponse } from "next/server"

import { requireStudent } from "@/lib/auth"
import { getStudentDataExport } from "@/lib/account"

// The backend export helper must only return data belonging
// to the authenticated student in the current academy.

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

const PRIVATE_HEADERS = {
  "Cache-Control": "private, no-store, max-age=0",
  "X-Content-Type-Options": "nosniff",
  "X-Robots-Tag": "noindex, nofollow",
  "Cross-Origin-Resource-Policy": "same-origin",
  "Content-Security-Policy": "default-src 'none'; sandbox",
  "Referrer-Policy": "no-referrer",
}

export async function GET() {
  const context = await requireStudent()

  try {
    const data = await getStudentDataExport(context)

    if (!data) {
      return NextResponse.json(
        {
          error: "Account data unavailable.",
        },
        {
          status: 404,
          headers: PRIVATE_HEADERS,
        }
      )
    }

    const exportedData = {
      exportedAt: new Date().toISOString(),

      academy: {
        name: context.academy.name,
      },

      profile: {
        name: data.profile.name,
        email: data.profile.email,
        createdAt: data.profile.createdAt,
      },

      preferences: {
        announcementEmails: data.preferences.news,
      },

      enrollments: data.enrollments.map((item) => ({
        courseTitle: item.courseTitle,
        enrolledAt: item.enrolledAt,
        expiresAt: item.expiresAt,
      })),

      progress: data.progress.map((item) => ({
        courseTitle: item.courseTitle,
        lessonTitle: item.lessonTitle,
        completedAt: item.completedAt,
      })),

      certificates: data.certificates.map((item) => ({
        courseTitle: item.courseTitle,
        issuedAt: item.issuedAt,
        code: item.code,
      })),

      purchases: data.purchases.map((item) => ({
        courseTitle: item.courseTitle,
        amountCents: item.amountCents,
        currency: item.currency,
        status: item.status,
        purchasedAt: item.purchasedAt,
      })),

      questions: data.questions.map((item) => ({
        body: item.body,
        createdAt: item.createdAt,
      })),

      replies: data.replies.map((item) => ({
        body: item.body,
        createdAt: item.createdAt,
      })),
    }

    const date = new Date().toISOString().slice(0, 10)

    const filename = `academy-data-${date}.json`

    return new NextResponse(
      JSON.stringify(exportedData, null, 2),
      {
        status: 200,

        headers: {
          ...PRIVATE_HEADERS,

          "Content-Type": "application/json; charset=utf-8",

          "Content-Disposition":
            `attachment; filename="${filename}"`,
        },
      }
    )
  } catch {
    return NextResponse.json(
      {
        error: "Unable to export account data.",
      },
      {
        status: 500,
        headers: PRIVATE_HEADERS,
      }
    )
  }
}