import type { Metadata } from "next"

import Link from "next/link"
import { notFound } from "next/navigation"

import {
  ArrowLeft,
  Award,
  CalendarDays,
  CheckCircle2,
  Download,
  GraduationCap,
  ShieldCheck,
} from "lucide-react"

import { Button } from "@/components/ui/button"

import { requireSiteAcademy } from "@/lib/academy"
import { getPublicCertificate } from "@/lib/certificates"

import { formatDate } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Certificate verification",
  description: "Verify the authenticity of a course certificate.",

  robots: {
    index: false,
    follow: false,
    nocache: true,
  },

  referrer: "no-referrer",
}

export const dynamic = "force-dynamic"

interface CertificatePageProps {
  params: Promise<{
    code: string
  }>
}

export default async function CertificatePage({
  params,
}: CertificatePageProps) {
  const academy = await requireSiteAcademy()

  const { code } = await params

  if (!/^[a-zA-Z0-9_-]{1,256}$/.test(code)) {
    notFound()
  }

  const certificate = await getPublicCertificate(
    academy.id,
    code
  )

  if (!certificate) {
    notFound()
  }

  const downloadHref =
    `/certificate/${encodeURIComponent(certificate.code)}/pdf`

  return (
    <main className="min-h-dvh bg-[var(--academy-shell,#F4F4F5)] px-4 py-10 sm:py-16">
      <div className="mx-auto w-full max-w-4xl space-y-7">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" />

          Back to academy
        </Link>

        {/* Verification status */}

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Certificate verification
            </h1>

            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Confirm the authenticity of this certificate.
            </p>
          </div>

          <span className="inline-flex w-fit items-center gap-2 rounded-lg bg-muted px-4 py-2.5 text-sm font-medium text-foreground">
            <CheckCircle2 className="size-4" />

            Verified certificate
          </span>
        </div>

        {/* Certificate preview */}

        <article className="overflow-hidden rounded-xl border border-border bg-card p-3 sm:p-5">
          <div className="rounded-lg border border-[#B9E5DB] px-5 py-10 text-center sm:px-12 sm:py-16">
            <div className="flex items-center justify-center gap-3">
              <GraduationCap
                className="size-8 text-foreground"
                strokeWidth={1.6}
              />

              <p className="break-words text-lg font-semibold tracking-tight text-foreground">
                {academy.name}
              </p>
            </div>

            <div className="mx-auto mt-8 h-px w-20 bg-muted" />

            <h2 className="mt-8 font-serif text-3xl font-medium tracking-tight text-foreground sm:text-5xl">
              Certificate of Completion
            </h2>

            <p className="mt-7 text-sm text-muted-foreground">
              This certificate is awarded to
            </p>

            <h3 className="mt-4 break-words font-serif text-3xl font-semibold text-foreground sm:text-4xl">
              {certificate.studentName}
            </h3>

            <p className="mt-7 text-sm text-muted-foreground">
              For successfully completing the course
            </p>

            <p className="mx-auto mt-3 max-w-2xl break-words text-xl font-semibold leading-8 text-foreground sm:text-2xl">
              {certificate.courseTitle}
            </p>

            <div className="mt-10 flex justify-center">
              <div className="flex size-16 items-center justify-center rounded-full border border-[#B9E5DB] bg-muted">
                <Award
                  className="size-8 text-foreground"
                  strokeWidth={1.6}
                />
              </div>
            </div>

            <div className="mt-10 grid gap-6 border-t border-border pt-6 sm:grid-cols-2">
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  Date issued
                </p>

                <p className="mt-2 text-sm font-medium text-foreground">
                  {formatDate(certificate.issuedAt)}
                </p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  Certificate ID
                </p>

                <p className="mt-2 break-all font-mono text-xs text-foreground/90">
                  {certificate.code}
                </p>
              </div>
            </div>
          </div>
        </article>

        {/* Certificate details */}

        <section className="rounded-xl border border-border bg-card p-5 sm:p-7">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 size-6 shrink-0 text-foreground" />

              <div>
                <h2 className="font-semibold text-foreground">
                  Certificate authenticated
                </h2>

                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  This certificate matches the records maintained
                  by {academy.name}.
                </p>

                <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                  <CalendarDays className="size-4" />

                  Issued {formatDate(certificate.issuedAt)}
                </div>
              </div>
            </div>

            <Button
              asChild
              className="w-fit shrink-0 bg-primary text-primary-foreground hover:bg-primary"
            >
              <a href={downloadHref} download>
                <Download className="size-4" />

                Download PDF
              </a>
            </Button>
          </div>
        </section>
      </div>
    </main>
  )
}