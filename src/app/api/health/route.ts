import { NextResponse } from "next/server"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

const HEALTH_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate",
  "X-Content-Type-Options": "nosniff",
  "X-Robots-Tag": "noindex, nofollow",
}

export async function GET() {
  return NextResponse.json(
    {
      status: "ok",
    },
    {
      status: 200,
      headers: HEALTH_HEADERS,
    }
  )
}

export async function HEAD() {
  return new NextResponse(null, {
    status: 200,
    headers: HEALTH_HEADERS,
  })
}