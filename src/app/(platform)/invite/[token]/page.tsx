import type { Metadata } from "next"

import Link from "next/link"

import {
  ArrowRight,
  GraduationCap,
  MailCheck,
  ShieldCheck,
  AlertCircle,
} from "lucide-react"

import { Button } from "@/components/ui/button"

import ActionForm from "@/components/shared/action-form"

import { getCurrentUser } from "@/lib/auth"
import { getStaffInvitation } from "@/lib/invitations"

import { acceptInvite } from "../../academies/actions"

export const metadata: Metadata = {
  title: "Academy invitation",

  robots: {
    index: false,
    follow: false,
    nocache: true,
  },

  referrer: "no-referrer",
}

export const dynamic = "force-dynamic"

interface InvitationPageProps {
  params: Promise<{
    token: string
  }>
}

export default async function InvitationPage({
  params,
}: InvitationPageProps) {
  const { token } = await params

  const user = await getCurrentUser()

  const invitation =
    token && token.length <= 512
      ? await getStaffInvitation(token)
      : null

  const validInvitation =
    invitation &&
    !invitation.revoked &&
    !invitation.accepted &&
    new Date(invitation.expiresAt).getTime() > Date.now()

  const invitationPath =
    `/invite/${encodeURIComponent(token)}`

  const loginParams = new URLSearchParams({
    next: invitationPath,
  })

  const signupParams = new URLSearchParams({
    next: invitationPath,
    invited: "1",
  })

  const correctAccount =
    user &&
    invitation &&
    user.email.toLowerCase() ===
    invitation.email.toLowerCase()

  return (
    <main className="flex min-h-dvh items-center justify-center bg-background px-4 py-10">
      <div className="w-full max-w-md space-y-7">
        <div className="flex items-center justify-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <GraduationCap className="size-5" strokeWidth={1.8} />
          </div>

          <span className="text-lg font-semibold tracking-tight text-foreground">
            ScholarOak Academy
          </span>
        </div>

        <section className="rounded-xl border border-border bg-card p-6 sm:p-8">
          {!validInvitation ? (
            <div className="text-center">
              <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-muted">
                <AlertCircle className="size-7 text-foreground" />
              </div>

              <h1 className="mt-6 text-xl font-semibold text-foreground">
                Invitation unavailable
              </h1>

              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                This invitation is invalid, expired or has
                already been accepted.
              </p>

              <Button
                asChild
                variant="outline"
                className="mt-6 w-full"
              >
                <Link href={user ? "/academies" : "/login"}>
                  Continue

                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="text-center">
                <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-muted">
                  <MailCheck
                    className="size-7 text-foreground"
                    strokeWidth={1.7}
                  />
                </div>

                <h1 className="mt-5 text-2xl font-semibold tracking-tight text-foreground">
                  You're invited
                </h1>

                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  You've been invited to join an academy workspace.
                </p>
              </div>

              <div className="rounded-lg border border-border bg-muted/50 p-5">
                <p className="text-xs text-muted-foreground">
                  Academy
                </p>

                <p className="mt-1 break-words font-semibold text-foreground">
                  {invitation.academyName}
                </p>

                <div className="mt-4 border-t border-border pt-4">
                  <p className="text-xs text-muted-foreground">
                    Assigned role
                  </p>

                  <span className="mt-2 inline-flex rounded-md bg-muted px-3 py-1.5 text-sm font-medium capitalize text-foreground">
                    {invitation.role}
                  </span>
                </div>
              </div>

              {!user ? (
                <div className="space-y-3">
                  <Button
                    asChild
                    className="h-11 w-full bg-primary text-primary-foreground hover:bg-primary"
                  >
                    <Link href={`/login?${loginParams.toString()}`}>
                      Sign in to continue

                      <ArrowRight className="size-4" />
                    </Link>
                  </Button>

                  <Button
                    asChild
                    variant="outline"
                    className="h-11 w-full"
                  >
                    <Link href={`/signup?${signupParams.toString()}`}>
                      Create an account
                    </Link>
                  </Button>
                </div>
              ) : correctAccount ? (
                <ActionForm
                  action={acceptInvite.bind(null, token)}
                  submit="Accept invitation"
                  pendingText="Accepting invitation..."
                  buttonClassName="h-11 w-full bg-primary text-primary-foreground hover:bg-primary"
                >
                  <div className="mb-4 text-center">
                    <p className="text-xs text-muted-foreground">
                      Signed in as
                    </p>

                    <p className="mt-1 break-all text-sm font-medium text-foreground">
                      {user.email}
                    </p>
                  </div>
                </ActionForm>
              ) : (
                <div className="rounded-lg bg-amber-50 p-4">
                  <p className="text-sm font-medium text-amber-900">
                    Different account required
                  </p>

                  <p className="mt-1 text-sm leading-6 text-amber-800">
                    Sign out and use the email address that
                    received this invitation.
                  </p>
                </div>
              )}

              <div className="flex items-start gap-2 border-t border-border pt-5">
                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-foreground" />

                <p className="text-xs leading-5 text-muted-foreground">
                  Two-factor authentication is required to access
                  the staff workspace.
                </p>
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  )
}