import type { Metadata } from "next"

import Link from "next/link"
import { redirect } from "next/navigation"

import { ArrowLeft } from "lucide-react"

import AuthLayout from "@/components/auth/auth-layout"
import LoginForm from "@/components/auth/login-form"

import { requireSiteAcademy } from "@/lib/academy"
import { getCurrentUser } from "@/lib/auth"
import { getAcademyBranding } from "@/lib/branding"

export const metadata: Metadata = {
  title: "Student sign in",
  description: "Sign in to continue your learning.",

  robots: {
    index: false,
    follow: false,
    nocache: true,
  },

  referrer: "no-referrer",
}

export const dynamic = "force-dynamic"

interface StudentLoginPageProps {
  searchParams: Promise<{
    next?: string
    email?: string
    invited?: string
  }>
}

function getSafeDestination(value?: string) {
  const fallback = "/learn"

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
    const origin = "https://academy.invalid"

    const url = new URL(value, origin)

    if (url.origin !== origin) {
      return fallback
    }

    const allowedRoutes = [
      "/learn",
      "/courses",
      "/account",
      "/news",
      "/certificate",
    ]

    const allowed = allowedRoutes.some(
      (route) =>
        url.pathname === route ||
        url.pathname.startsWith(`${route}/`)
    )

    if (!allowed) {
      return fallback
    }

    return `${url.pathname}${url.search}${url.hash}`
  } catch {
    return fallback
  }
}

export default async function StudentLoginPage({
  searchParams,
}: StudentLoginPageProps) {
  const academy = await requireSiteAcademy()

  const query = await searchParams

  const next = getSafeDestination(query.next)

  const email =
    typeof query.email === "string" &&
      query.email.length <= 254
      ? query.email
      : ""

  const invited = query.invited === "1"

  const [user, branding] = await Promise.all([
    getCurrentUser(),

    getAcademyBranding(academy.id),
  ])

  if (user) {
    redirect(next)
  }

  const signupParams = new URLSearchParams({
    next,
  })

  if (email) {
    signupParams.set("email", email)
  }

  if (invited) {
    signupParams.set("invited", "1")
  }

  const signupHref = `/signup?${signupParams.toString()}`

  return (
    <AuthLayout
      title="Welcome back"
      description={
        branding.loginMessage ||
        `Sign in to continue learning with ${academy.name}.`
      }
    >
      <div className="space-y-6">
        <LoginForm
          next={next}
          email={email}
        />

        {!academy.signupsOpen && !invited && (
          <div className="rounded-lg bg-muted/50 p-4">
            <p className="text-sm leading-6 text-muted-foreground">
              Public registration is currently closed.
              Contact your academy if you need an account.
            </p>
          </div>
        )}

        <div className="text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-4" />

            Back to academy
          </Link>
        </div>
      </div>
    </AuthLayout>
  )
}