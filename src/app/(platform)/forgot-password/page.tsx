import type { Metadata } from "next"

import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import AuthLayout from "@/components/auth/auth-layout"
import ForgotPasswordForm from "@/components/auth/forgot-password-form"

export const metadata: Metadata = {
  title: "Forgot password",
  description: "Reset your ScholarOak Academy account password.",

  robots: {
    index: false,
    follow: false,
  },

  referrer: "no-referrer",
}

export default function ForgotPasswordPage() {
  return (
    <AuthLayout
      title="Forgot your password?"
      description="Enter your email address to receive password reset instructions."
    >
      <div className="space-y-6">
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