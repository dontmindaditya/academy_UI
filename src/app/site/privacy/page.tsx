import type { Metadata } from "next"

import Link from "next/link"

import {
  ArrowLeft,
  ShieldCheck,
} from "lucide-react"

import {
  requireSiteAcademy,
  getAcademyLegalSettings,
} from "@/lib/academy"

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "Learn how your personal information is handled.",
}

export default async function PrivacyPage() {
  const academy = await requireSiteAcademy()

  const legal = await getAcademyLegalSettings(academy.id)

  return (
    <main className="min-h-dvh bg-[var(--academy-shell)]">
      <div className="mx-auto w-full max-w-4xl space-y-7 px-4 py-10 sm:px-6 sm:py-16">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-[var(--academy-primary)]"
        >
          <ArrowLeft className="size-4" />

          Back to academy
        </Link>

        <article className="rounded-[var(--academy-radius)] border border-border bg-card p-6 sm:p-10 lg:p-12">
          <header className="border-b border-border pb-8">
            <div className="inline-flex rounded-xl bg-muted p-3">
              <ShieldCheck
                className="size-6 text-foreground"
                strokeWidth={1.7}
              />
            </div>

            <p className="mt-6 text-sm font-medium text-[var(--academy-primary)]">
              {academy.name}
            </p>

            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Privacy policy
            </h1>
          </header>

          <div className="mt-8">
            {legal.privacy?.trim() ? (
              <div className="whitespace-pre-wrap break-words text-sm leading-7 text-foreground/90 sm:text-base sm:leading-8">
                {legal.privacy}
              </div>
            ) : (
              <p className="text-sm leading-7 text-muted-foreground">
                The privacy policy is currently unavailable.
                Please contact the academy for further information.
              </p>
            )}
          </div>

          <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
            <Link
              href="/"
              className="text-sm font-medium text-muted-foreground hover:text-[var(--academy-primary)]"
            >
              {academy.name}
            </Link>

            <Link
              href="/terms"
              className="text-sm font-medium text-[var(--academy-primary)] hover:underline"
            >
              Terms of service
            </Link>
          </footer>
        </article>
      </div>
    </main>
  )
}