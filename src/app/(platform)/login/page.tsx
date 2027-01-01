import type { Metadata } from "next"

import Link from "next/link"
import { redirect } from "next/navigation"

import AuthLayout from "@/components/auth/auth-layout"
import LoginForm from "@/components/auth/login-form"

import { getCurrentUser } from "@/lib/auth"

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to your ScholarOak Academy workspace.",

  robots: {
    index: false,
    follow: false,
  },

  referrer: "no-referrer",
}

interface LoginPageProps {
  searchParams: Promise<{
    next?: string
    email?: string
  }>
}

function getSafeNextPath(value?: string) {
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
    const base = "https://staff.invalid"

    const url = new URL(value, base)

    if (url.origin !== base) {
      return fallback
    }

    const allowedRoots = [
      "/a",
      "/academies",
      "/security",
      "/invite",
      "/setup",
      "/platform",
    ]

    const allowed = allowedRoots.some(
      (root) =>
        url.pathname === root ||
        url.pathname.startsWith(`${root}/`)
    )

    if (!allowed) {
      return fallback
    }

    return `${url.pathname}${url.search}${url.hash}`
  } catch {
    return fallback
  }
}

export default async function LoginPage({
  searchParams,
}: LoginPageProps) {
  const query = await searchParams

  const next = getSafeNextPath(query.next)

  const email =
    typeof query.email === "string" &&
      query.email.length <= 254
      ? query.email
      : ""

  const user = await getCurrentUser()

  if (user) {
    redirect(next)
  }

  const signupParams = new URLSearchParams({
    next,
  })

  if (email) {
    signupParams.set("email", email)
  }

  return (
    <AuthLayout
      title="Welcome back"
      description="Sign in to manage your academy and learning content."
    >
      <div className="space-y-6">
        <LoginForm
          next={next}
          email={email}
        />
      </div>
    </AuthLayout>
  )
}