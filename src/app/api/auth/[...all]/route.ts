import { toNextJsHandler } from "better-auth/next-js"

import { auth } from "@/lib/auth"

// The server-side auth configuration must enforce trusted
// origins, host-specific sessions, secure cookies, rate limits
// and two-factor authentication requirements.

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

const handlers = toNextJsHandler(auth)

export async function GET(request: Request) {
  return handlers.GET(request)
}

export async function POST(request: Request) {
  return handlers.POST(request)
}