import type { Metadata } from "next"

import Link from "next/link"

import {
  AlertCircle,
  ArrowRight,
  GraduationCap,
  ShieldCheck,
} from "lucide-react"

import ActionForm from "@/components/shared/action-form"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import {
  getSetupInvitation,
  completeSetup,
} from "@/lib/server/setup"

export const metadata: Metadata = {
  title: "Complete account setup",

  robots: {
    index: false,
    follow: false,
    nocache: true,
  },

  referrer: "no-referrer",
}

export const dynamic = "force-dynamic"

interface SetupPageProps {
  params: Promise<{
    token: string
  }>
}

export default async function SetupPage({
  params,
}: SetupPageProps) {
  const { token } = await params

  // The setup service must validate the token server-side,
  // including its purpose, expiry, revocation and single-use state.
  // completeSetup must be an exported Next.js server action.

  const setup =
    typeof token === "string" &&
      token.length > 0 &&
      token.length <= 2048
      ? await getSetupInvitation(token)
      : null

  const validSetup =
    setup &&
    !setup.used &&
    !setup.revoked &&
    new Date(setup.expiresAt).getTime() > Date.now()

  return (
    <main className="flex min-h-dvh items-center justify-center bg-background px-4 py-10">
      <div className="w-full max-w-md space-y-7">
        {/* Branding */}

        <div className="flex items-center justify-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <GraduationCap className="size-5" strokeWidth={1.8} />
          </div>

          <span className="text-lg font-semibold tracking-tight text-foreground">
            ScholarOak Academy
          </span>
        </div>

        <section className="rounded-xl border border-border bg-card p-6 sm:p-8">
          {!validSetup ? (
            <div className="text-center">
              <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-muted">
                <AlertCircle
                  className="size-7 text-foreground"
                  strokeWidth={1.7}
                />
              </div>

              <h1 className="mt-6 text-xl font-semibold tracking-tight text-foreground">
                Setup link unavailable
              </h1>

              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                This setup link is invalid, has expired or has
                already been used.
              </p>

              <Button
                asChild
                variant="outline"
                className="mt-6 w-full"
              >
                <Link href="/login">
                  Go to sign in

                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                  Complete your setup
                </h1>

                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Complete your account details to access your
                  academy workspace.
                </p>
              </div>

              {setup.academyName && (
                <div className="rounded-lg bg-muted p-4">
                  <p className="text-xs font-medium text-foreground">
                    Academy
                  </p>

                  <p className="mt-1 break-words text-sm font-semibold text-foreground">
                    {setup.academyName}
                  </p>
                </div>
              )}

              <ActionForm
                action={completeSetup.bind(null, token)}
                submit="Complete setup"
                pendingText="Setting up account..."
                className="space-y-5"
                buttonClassName="h-11 w-full bg-primary text-primary-foreground hover:bg-primary"
              >
                <div className="space-y-2">
                  <Label htmlFor="setup-name">
                    Full name
                  </Label>

                  <Input
                    id="setup-name"
                    name="name"
                    placeholder="Enter your full name"
                    autoComplete="name"
                    minLength={1}
                    maxLength={80}
                    className="h-11"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="setup-password">
                    Password
                  </Label>

                  <Input
                    id="setup-password"
                    name="password"
                    type="password"
                    autoComplete="new-password"
                    placeholder="Create a password"
                    className="h-11"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="setup-confirm-password">
                    Confirm password
                  </Label>

                  <Input
                    id="setup-confirm-password"
                    name="confirmPassword"
                    type="password"
                    autoComplete="new-password"
                    placeholder="Re-enter your password"
                    className="h-11"
                    required
                  />
                </div>
              </ActionForm>

              <div className="flex items-start gap-2 border-t border-border pt-5">
                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-foreground" />

                <p className="text-xs leading-5 text-muted-foreground">
                  You will need to complete two-factor authentication
                  before accessing staff management features.
                </p>
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  )
}