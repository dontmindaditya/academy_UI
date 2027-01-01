import type { Metadata } from "next"

import Link from "next/link"
import { redirect } from "next/navigation"

import {
  ArrowLeft,
  LockKeyhole,
} from "lucide-react"

import AuthLayout from "@/components/auth/auth-layout"
import SignupForm from "@/components/auth/signup-form"

import { Button } from "@/components/ui/button"

import { requireSiteAcademy } from "@/lib/academy"
import { getCurrentUser } from "@/lib/auth"

export const metadata: Metadata = {
  title: "Create account",
  description: "Create your student account and start learning.",

  robots: {
    index: false,
    follow: false,
  },

  referrer: "no-referrer",
}

export const dynamic = "force-dynamic"

interface SignupPageProps {
  searchParams: Promise<{
    next?: string
    email?: string
    invited?: string
  }>
}

function safeDestination(value?: string) {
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

    const allowedRoutes = [
      "/learn",
      "/courses",
      "/account",
      "/news",
    ]

    const allowed = allowedRoutes.some(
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

export default async function SignupPage({
  searchParams,
}: SignupPageProps) {
  const academy = await requireSiteAcademy()

  const query = await searchParams

  const user = await getCurrentUser()

  const next = safeDestination(query.next)

  const email =
    typeof query.email === "string" &&
      query.email.length <= 254
      ? query.email
      : ""

  const invited = query.invited === "1"

  if (user) {
    redirect(next)
  }

  // The invited query parameter only changes the UI.
  // The authentication backend must independently verify
  // invitations and enforce registration restrictions.

  if (!academy.signupsOpen && !invited) {
    return (
      <AuthLayout
        title="Registration closed"
        description={`${academy.name} is currently accepting students through invitations only.`}
      >
        <div className="space-y-6">
          <div className="flex items-start gap-3 rounded-lg bg-muted/50 p-4">
            <LockKeyhole className="mt-0.5 size-5 shrink-0 text-muted-foreground" />

            <p className="text-sm leading-6 text-muted-foreground">
              Contact your academy administrator if you need
              an invitation or assistance accessing your account.
            </p>
          </div>

          <Button
            asChild
            className="h-11 w-full bg-[var(--academy-primary)] text-white hover:opacity-90"
          >
            <Link href="/login">
              Sign in
            </Link>
          </Button>

          <div className="text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-[var(--academy-primary)]"
            >
              <ArrowLeft className="size-4" />

              Back to academy
            </Link>
          </div>
        </div>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout
      title={invited ? "Join your academy" : "Create your account"}
      description={
        invited
          ? "Register using the email address associated with your invitation."
          : `Start learning with ${academy.name}.`
      }
    >
      <SignupForm
        email={email}
        next={next}
      />
    </AuthLayout>
  )
}