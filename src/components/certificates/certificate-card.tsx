"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Award, ArrowUpRight, Maximize2 } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import CertificateDownload, {
  normalizeCertificateCode,
} from "./certificate-download";

import {
  formatCertificateCode,
  formatCertificateDate,
  type CertificateData,
} from "./certificate-preview";

interface CertificateCardProps {
  certificate: CertificateData;
  academyName: string;
}

export default function CertificateCard({
  certificate,
  academyName,
}: CertificateCardProps) {
  const [previewOpen, setPreviewOpen] = useState(false);
  const code = normalizeCertificateCode(certificate.code);

  return (
    <>
      <article className="flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-card">
        {/* Clickable certificate preview thumbnail */}
        <button
          type="button"
          onClick={() => setPreviewOpen(true)}
          aria-label={`Open ${certificate.courseTitle} certificate preview`}
          className="group relative block aspect-[16/11] w-full overflow-hidden border-b border-border bg-muted text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Image
            src="/images/certificates/certificate-preview.webp"
            alt={`${certificate.courseTitle} certificate`}
            fill
            unoptimized
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
          <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md border border-border bg-background/90 px-2.5 py-1 text-xs font-medium text-foreground opacity-90 transition-opacity group-hover:opacity-100">
            <Maximize2 className="size-3.5" aria-hidden="true" />
            Preview
          </span>
        </button>

        <div className="flex flex-1 flex-col p-5 md:p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted">
              <Award className="size-5 text-foreground" />
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-foreground">
                {academyName}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Certificate of completion
              </p>
            </div>
          </div>

          <div className="flex-1">
            <h3 className="break-words text-lg font-semibold leading-snug tracking-tight text-foreground">
              {certificate.courseTitle}
            </h3>

            <p className="mt-1.5 text-sm text-muted-foreground">
              {certificate.studentName}
            </p>

            <dl className="mt-5 space-y-2.5">
              <div className="flex flex-wrap justify-between gap-2 text-sm">
                <dt className="text-muted-foreground">Issued</dt>
                <dd className="font-medium text-foreground">
                  <time dateTime={certificate.issuedAt}>
                    {formatCertificateDate(certificate.issuedAt)}
                  </time>
                </dd>
              </div>

              <div className="flex flex-wrap justify-between gap-2 text-sm">
                <dt className="text-muted-foreground">Certificate ID</dt>
                <dd className="break-all font-mono text-xs text-foreground/90">
                  {formatCertificateCode(code)}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
            <button
              type="button"
              onClick={() => setPreviewOpen(true)}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:underline underline-offset-4"
            >
              Open certificate
              <ArrowUpRight className="size-4" />
            </button>

            <div className="flex items-center gap-3">
              <Link
                href={`/certificate/${encodeURIComponent(code)}`}
                className="text-xs text-muted-foreground hover:text-foreground hover:underline"
              >
                Verify
              </Link>
              <CertificateDownload code={code} />
            </div>
          </div>
        </div>
      </article>

      <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
        <DialogContent className="max-w-4xl border-border bg-card p-4 sm:p-6">
          <DialogHeader>
            <DialogTitle className="text-base font-semibold text-foreground">
              {certificate.courseTitle}
            </DialogTitle>
          </DialogHeader>
          <div className="overflow-hidden rounded-lg border border-border bg-muted">
            <Image
              src="/images/certificates/certificate-preview.webp"
              alt={`${certificate.courseTitle} certificate`}
              width={1600}
              height={1131}
              unoptimized
              className="h-auto w-full object-contain"
            />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
