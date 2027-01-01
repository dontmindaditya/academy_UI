import type { Metadata } from "next"

import Link from "next/link"

import {
  ArrowLeft,
  ShieldCheck,
} from "lucide-react"

import AuthLayout from "@/components/auth/auth-layout"
import TwoFactorForm from "@/components/auth/two-factor-form"

import { requireSiteAcademy } from "@/lib/academy"

export const metadata: Metadata = {
  title: "Two-factor authentication",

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
  if (
    typeof value !== "string" ||
    value.length > 2048 ||
    !value.startsWith("/") ||
    value.startsWith("//") ||
    value.includes("\\") ||
    /[\u0000-\u001F\u007F]/.test(value)
  ) {
    return "/learn"
  }

  try {
    const origin = "https://academy.invalid"

    const url = new URL(value, origin)

    if (url.origin !== origin) {
      return "/learn"
    }

    const routes = [
      "/learn",
      "/account",
      "/courses",
      "/news",
      "/certificate",
    ]

    const allowed = routes.some(
      (route) =>
        url.pathname === route ||
        url.pathname.startsWith(`${route}/`)
    )

    return allowed
      ? `${url.pathname}${url.search}`
      : "/learn"
  } catch {
    return "/learn"
  }
}

export default async function TwoFactorPage({
  searchParams,
}: TwoFactorPageProps) {
  const academy = await requireSiteAcademy()

  const query = await searchParams

  const next = getSafeDestination(query.next)

  return (
    <AuthLayout
      title="Verify your identity"
      description={`Complete verification to access your ${academy.name} account.`}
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
              Enter the current verification code from your
              authenticator application.
            </p>
          </div>
        </div>

        <TwoFactorForm next={next} />

        <div className="border-t border-border pt-5 text-center">
          <Link
            href={`/login?next=${encodeURIComponent(next)}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--academy-primary)]"
          >
            <ArrowLeft className="size-4" />

            Back to sign in
          </Link>
        </div>
      </div>
    </AuthLayout>
  )
}