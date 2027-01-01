import type { Metadata } from "next"

import Link from "next/link"

import {
  ArrowLeft,
  CheckCircle2,
  CircleAlert,
  KeyRound,
  LockKeyhole,
  Mail,
  ShieldCheck,
} from "lucide-react"

import ChangePasswordForm from "@/components/auth/change-password-form"
import TwoFactorSetup from "@/components/auth/two-factor-setup"

import { requireUser } from "@/lib/auth"

import { getInitials } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Account security",
  description: "Manage your password and two-factor authentication.",

  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
}

export const dynamic = "force-dynamic"

interface SecurityPageProps {
  searchParams: Promise<{
    required?: string
  }>
}

export default async function SecurityPage({
  searchParams,
}: SecurityPageProps) {
  const user = await requireUser()

  const query = await searchParams

  const securityRequired = query.required === "1"

  const twoFactorEnabled = Boolean(user.twoFactorEnabled)

  const singleAcademy = Boolean(process.env.SITE_HOST)

  const backHref = singleAcademy
    ? "/a/academy"
    : "/academies"

  return (
    <main className="min-h-dvh bg-background">
      <div className="mx-auto w-full max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
        {/* Header */}

        <div className="space-y-5">
          {(!securityRequired || twoFactorEnabled) && (
            <Link
              href={backHref}
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="size-4" />

              {singleAcademy
                ? "Back to workspace"
                : "Back to academies"}
            </Link>
          )}

          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Account security
            </h1>

            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Manage your sign-in credentials and protect your account.
            </p>
          </div>
        </div>

        {/* Required security notice */}

        {securityRequired && !twoFactorEnabled && (
          <div
            role="alert"
            className="flex items-start gap-4 rounded-xl border border-amber-200 bg-amber-50 p-5"
          >
            <CircleAlert className="mt-0.5 size-5 shrink-0 text-amber-700" />

            <div>
              <h2 className="text-sm font-semibold text-amber-900">
                Two-factor authentication required
              </h2>

              <p className="mt-1 text-sm leading-6 text-amber-800">
                Enable two-factor authentication before accessing
                your academy management workspace.
              </p>
            </div>
          </div>
        )}

        {/* Account information */}

        <section className="rounded-xl border border-border bg-card p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <div className="flex min-w-0 items-center gap-4">
              <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-muted text-lg font-semibold text-foreground">
                {getInitials(user.name || user.email)}
              </div>

              <div className="min-w-0">
                <h2 className="break-words text-lg font-semibold text-foreground">
                  {user.name}
                </h2>

                <div className="mt-1 flex items-center gap-2">
                  <Mail className="size-4 shrink-0 text-muted-foreground" />

                  <p className="break-all text-sm text-muted-foreground">
                    {user.email}
                  </p>
                </div>
              </div>
            </div>

            {twoFactorEnabled ? (
              <span className="inline-flex items-center gap-2 rounded-md bg-muted px-3 py-2 text-xs font-medium text-foreground">
                <ShieldCheck className="size-4" />

                2FA enabled
              </span>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-md bg-amber-50 px-3 py-2 text-xs font-medium text-amber-700">
                <CircleAlert className="size-4" />

                2FA disabled
              </span>
            )}
          </div>
        </section>

        <div className="grid items-start gap-7 xl:grid-cols-[minmax(0,1fr)_320px]">
          <div className="min-w-0 space-y-7">
            {/* Two-factor authentication */}

            <section className="rounded-xl border border-border bg-card p-5 sm:p-7">
              <div className="mb-6 flex items-start gap-3">
                <div className="rounded-lg bg-muted p-2.5">
                  <ShieldCheck
                    className="size-5 text-foreground"
                    strokeWidth={1.8}
                  />
                </div>

                <div>
                  <h2 className="font-semibold text-foreground">
                    Two-factor authentication
                  </h2>

                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    Add an additional verification step when signing in.
                  </p>
                </div>
              </div>

              <TwoFactorSetup
                enabled={twoFactorEnabled}
              />
            </section>

            {/* Password management */}

            <section className="rounded-xl border border-border bg-card p-5 sm:p-7">
              <div className="mb-6 flex items-start gap-3">
                <div className="rounded-lg bg-muted p-2.5">
                  <KeyRound
                    className="size-5 text-foreground"
                    strokeWidth={1.8}
                  />
                </div>

                <div>
                  <h2 className="font-semibold text-foreground">
                    Change password
                  </h2>

                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    Update the password used to access your account.
                  </p>
                </div>
              </div>

              <ChangePasswordForm />
            </section>
          </div>

          {/* Security summary */}

          <aside className="min-w-0 space-y-6">
            <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <LockKeyhole className="size-5 text-foreground" />

                <h2 className="font-semibold text-foreground">
                  Security status
                </h2>
              </div>

              <div className="mt-6 space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm text-muted-foreground">
                    Email verification
                  </span>

                  {user.emailVerified ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground">
                      <CheckCircle2 className="size-4" />

                      Verified
                    </span>
                  ) : (
                    <span className="text-xs font-medium text-amber-700">
                      Pending
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm text-muted-foreground">
                    Two-factor login
                  </span>

                  <span
                    className={
                      twoFactorEnabled
                        ? "text-xs font-medium text-foreground"
                        : "text-xs font-medium text-amber-700"
                    }
                  >
                    {twoFactorEnabled ? "Enabled" : "Disabled"}
                  </span>
                </div>
              </div>
            </section>

            <section className="rounded-xl border border-border bg-muted p-5">
              <h3 className="text-sm font-semibold text-foreground">
                Keep your account secure
              </h3>

              <ul className="mt-4 list-disc space-y-3 pl-4 text-sm leading-6 text-muted-foreground">
                <li>Use a unique password for your account.</li>

                <li>Keep your recovery codes somewhere private.</li>

                <li>Never share authentication codes.</li>

                <li>Sign out when using a shared device.</li>
              </ul>
            </section>
          </aside>
        </div>
      </div>
    </main>
  )
}