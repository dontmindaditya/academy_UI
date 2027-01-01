import type { Metadata } from "next"

import Link from "next/link"

import {
  ArrowLeft,
  ShieldCheck,
} from "lucide-react"

import AuthLayout from "@/components/auth/auth-layout"
import TwoFactorForm from "@/components/auth/two-factor-form"

export const metadata: Metadata = {
  title: "Two-factor authentication",
  description: "Verify your identity to continue signing in.",

  robots: {
    index: false,
    follow: false,
    nocache: true,
  },

  referrer: "no-referrer",
}

export const dynamic = "force-dynamic"

interface TwoFactorPageProps {
  searchParams: Promise<{
    next?: string
  }>
}

function getSafeDestination(value?: string) {
  const fallback = process.env.SITE_HOST
    ? "/a/academy"
    : "/academies"

  if (
    typeof value !== "string" ||
    value.length > 2048 ||
    !value.startsWith("/") ||
    value.startsWith("//") ||
    value.includes("\\") ||
    /[\u0000-\u001F\u007F]/.test(value)
  ) {
    return fallback
  }

  try {
    const origin = "https://staff.invalid"

    const url = new URL(value, origin)

    if (url.origin !== origin) {
      return fallback
    }

    const allowedRoutes = [
      "/a",
      "/academies",
      "/security",
      "/invite",
      "/setup",
      "/platform",
    ]

    const allowed = allowedRoutes.some(
      (route) =>
        url.pathname === route ||
        url.pathname.startsWith(`${route}/`)
    )

    if (!allowed) {
      return fallback
    }

    return `${url.pathname}${url.search}`
  } catch {
    return fallback
  }
}

export default async function TwoFactorPage({
  searchParams,
}: TwoFactorPageProps) {
  const query = await searchParams

  const next = getSafeDestination(query.next)

  return (
    <AuthLayout
      title="Verify your identity"
      description="Enter the verification code from your authenticator app to continue."
    >
      <div className="space-y-6">
        <div className="flex items-start gap-3 rounded-lg bg-muted p-4">
          <ShieldCheck
            className="mt-0.5 size-5 shrink-0 text-foreground"
            strokeWidth={1.8}
          />

          <div>
            <p className="text-sm font-medium text-foreground">
              Two-factor authentication
            </p>

            <p className="mt-1 text-xs leading-5 text-muted-foreground">
              Open your authenticator app and enter the current
              verification code for your account.
            </p>
          </div>
        </div>

        <TwoFactorForm next={next} />

        <div className="border-t border-border pt-5 text-center">
          <Link
            href={`/login?next=${encodeURIComponent(next)}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-4" />

            Back to sign in
          </Link>
        </div>
      </div>
    </AuthLayout>
  )
}