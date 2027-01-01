import type { Metadata } from "next"

import Link from "next/link"

import {
  ArrowLeft,
  Mail,
} from "lucide-react"

import AuthLayout from "@/components/auth/auth-layout"
import ForgotPasswordForm from "@/components/auth/forgot-password-form"

import { requireSiteAcademy } from "@/lib/academy"

export const metadata: Metadata = {
  title: "Forgot password",
  description: "Recover access to your learning account.",

  robots: {
    index: false,
    follow: false,
    nocache: true,
  },

  referrer: "no-referrer",
}

export const dynamic = "force-dynamic"

export default async function ForgotPasswordPage() {
  const academy = await requireSiteAcademy()

  return (
    <AuthLayout
      title="Forgot your password?"
      description={`Enter the email address associated with your ${academy.name} account.`}
    >
      <div className="space-y-6">
        <div className="flex items-start gap-3 rounded-lg bg-muted p-4">
          <Mail
            className="mt-0.5 size-5 shrink-0 text-foreground"
            strokeWidth={1.8}
          />

          <p className="text-sm leading-6 text-muted-foreground">
            If an account exists for your email address, you
            will receive instructions to reset your password.
          </p>
        </div>

        <ForgotPasswordForm />

        <div className="border-t border-border pt-5 text-center">
          <Link
            href="/login"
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