"use client";

import { useState } from "react";

import {
  BadgeCheck,
  Link2,
  Check,
  CircleAlert,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import CertificateDownload, {
  normalizeCertificateCode,
} from "./certificate-download";

import CertificatePreview, {
  type CertificateData,
  formatCertificateDate,
} from "./certificate-preview";

interface CertificateVerificationProps {
  certificate: CertificateData | null;
  academyName: string;
  logoId?: string | null;
}

export default function CertificateVerification({
  certificate,
  academyName,
  logoId,
}: CertificateVerificationProps) {
  const [copiedCode, setCopiedCode] = useState("");
  const [copyError, setCopyError] = useState("");

  const code = certificate
    ? normalizeCertificateCode(certificate.code)
    : "";

  async function copyVerificationLink() {
    if (!code) return;

    const verificationUrl = new URL(
      `/certificate/${encodeURIComponent(code)}`,
      window.location.origin
    );

    try {
      await navigator.clipboard.writeText(
        verificationUrl.toString()
      );

      setCopiedCode(code);
      setCopyError("");
    } catch {
      setCopyError(
        "Unable to copy the link. Copy the address from your browser."
      );
    }
  }

  if (!certificate) {
    return (
      <section
        className="mx-auto flex min-h-[65vh]
        max-w-xl flex-col items-center
        justify-center px-6 text-center"
      >
        <CircleAlert
          className="mb-5 size-10 text-muted-foreground"
        />

        <h1
          className="text-3xl font-bold tracking-tight
          text-foreground"
        >
          Certificate unavailable
        </h1>

        <p
          className="mt-4 max-w-md text-sm
          leading-7 text-muted-foreground"
        >
          This certificate could not be verified.
          Check the certificate ID or contact the academy.
        </p>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-background">
      <div
        className="mx-auto max-w-[1120px]
        px-4 py-10 sm:px-6 md:py-16"
      >
        <div
          className="mb-8 flex flex-col
          justify-between gap-6 md:flex-row
          md:items-center"
        >
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <BadgeCheck
                className="size-6 text-foreground"
              />

              <h2
                className="text-xl font-semibold
                tracking-tight text-foreground"
              >
                Verified certificate
              </h2>
            </div>

            <p className="text-sm leading-6 text-muted-foreground">
              Issued by {academyName} on{" "}
              {formatCertificateDate(certificate.issuedAt)}.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={copyVerificationLink}
              className="h-10 border-input
              bg-card shadow-none"
            >
              {copiedCode === code ? (
                <Check className="size-4" />
              ) : (
                <Link2 className="size-4" />
              )}

              {copiedCode === code
                ? "Link copied"
                : "Copy link"}
            </Button>

            <CertificateDownload code={code} />
          </div>
        </div>

        {copyError && (
          <p
            role="alert"
            className="mb-5 text-sm text-red-700"
          >
            {copyError}
          </p>
        )}

        <CertificatePreview
          certificate={certificate}
          academyName={academyName}
          logoId={logoId}
        />
      </div>
    </section>
  );
}