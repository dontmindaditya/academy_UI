import type { Metadata } from "next"

import Link from "next/link"

import {
  ArrowLeft,
  AlertCircle,
} from "lucide-react"

import AuthLayout from "@/components/auth/auth-layout"
import ResetPasswordForm from "@/components/auth/reset-password-form"

import { Button } from "@/components/ui/button"

import { requireSiteAcademy } from "@/lib/academy"

export const metadata: Metadata = {
  title: "Reset password",
  description: "Create a new password for your learning account.",

  robots: {
    index: false,
    follow: false,
    nocache: true,
  },

  referrer: "no-referrer",
}

export const dynamic = "force-dynamic"

interface ResetPasswordPageProps {
  searchParams: Promise<{
    token?: string
    error?: string
  }>
}

export default async function ResetPasswordPage({
  searchParams,
}: ResetPasswordPageProps) {
  const academy = await requireSiteAcademy()

  const query = await searchParams

  const token =
    typeof query.token === "string" &&
      query.token.length > 0 &&
      query.token.length <= 2048
      ? query.token
      : null

  if (!token || query.error) {
    return (
      <AuthLayout
        title="Reset link unavailable"
        description="Request a new password reset link to continue."
      >
        <div className="space-y-6">
          <div
            role="alert"
            className="flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4"
          >
            <AlertCircle className="mt-0.5 size-5 shrink-0 text-amber-700" />

            <p className="text-sm leading-6 text-amber-800">
              This password reset link is invalid or has expired.
              Request another link using your registered email.
            </p>
          </div>

          <Button
            asChild
            className="h-11 w-full bg-[var(--academy-primary)] text-white hover:opacity-90"
          >
            <Link href="/forgot-password">
              Request new reset link
            </Link>
          </Button>

          <div className="text-center">
            <Link
              href="/login"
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

  return (
    <AuthLayout
      title="Create a new password"
      description={`Choose a new password for your ${academy.name} account.`}
    >
      <div className="space-y-6">
        <ResetPasswordForm token={token} />

        <div className="border-t border-border pt-5 text-center">
          <Link
            href="/login"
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