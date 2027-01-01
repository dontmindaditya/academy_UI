import Image from "next/image";

import { normalizeCertificateCode } from "./certificate-download";

export interface CertificateData {
  studentName: string;
  courseTitle: string;
  issuedAt: string;
  code: string;
}

interface CertificatePreviewProps {
  certificate: CertificateData;
  academyName: string;
  logoId?: string | null;
}

export function formatCertificateDate(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Unavailable";
  }

  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function formatCertificateCode(code: string) {
  const normalizedCode = normalizeCertificateCode(code);

  return normalizedCode.match(/.{1,4}/g)?.join("-") ?? "";
}

export default function CertificatePreview({
  certificate,
  academyName,
  logoId,
}: CertificatePreviewProps) {
  return (
    <article
      aria-label="Certificate of completion"
      className="mx-auto w-full max-w-[960px]
      bg-white p-3 shadow-sm ring-1 ring-slate-200
      sm:p-5 md:p-8"
    >
      <div className="border border-border p-1.5">
        <div
          className="flex min-h-[460px] flex-col
          justify-between border border-border
          px-5 py-9 text-center
          sm:min-h-[560px] sm:px-12 sm:py-12
          md:min-h-[620px] md:px-16"
        >
          <header className="flex justify-center">
            {logoId ? (
              <Image
                src={`/brand/${encodeURIComponent(logoId)}`}
                alt={academyName}
                width={220}
                height={70}
                unoptimized
                className="h-12 w-auto max-w-full object-contain
                sm:h-16"
              />
            ) : (
              <p
                className="font-serif text-2xl
                font-semibold text-foreground
                sm:text-3xl"
              >
                {academyName}
              </p>
            )}
          </header>

          <div className="my-10">
            <h1
              className="font-serif text-3xl
              tracking-tight text-foreground
              sm:text-5xl md:text-6xl"
            >
              Certificate
            </h1>

            <p
              className="mt-3 text-[10px] font-medium
              uppercase tracking-[0.3em]
              text-slate-600 sm:text-xs"
            >
              Of completion
            </p>

            <p className="mt-9 text-sm text-slate-600">
              This certificate is presented to
            </p>

            <p
              className="mx-auto mt-4 max-w-3xl
              break-words font-serif text-3xl
              font-medium leading-tight text-slate-900
              sm:text-5xl"
            >
              {certificate.studentName}
            </p>

            <div
              aria-hidden="true"
              className="mx-auto my-6 h-px w-32
              bg-primary"
            />

            <p className="text-sm leading-6 text-slate-600">
              For successfully completing the course
            </p>

            <h2
              className="mx-auto mt-4 max-w-2xl
              break-words text-xl font-semibold
              tracking-tight text-foreground
              sm:text-3xl"
            >
              {certificate.courseTitle}
            </h2>
          </div>

          <footer
            className="flex flex-col justify-between
            gap-5 border-t border-slate-200 pt-6
            sm:flex-row sm:text-left"
          >
            <div>
              <p
                className="text-[10px] font-medium uppercase
                tracking-[0.16em] text-slate-500"
              >
                Date issued
              </p>

              <time
                dateTime={certificate.issuedAt}
                className="mt-1 block text-sm
                font-medium text-slate-800"
              >
                {formatCertificateDate(
                  certificate.issuedAt
                )}
              </time>
            </div>

            <div className="sm:text-right">
              <p
                className="text-[10px] font-medium uppercase
                tracking-[0.16em] text-slate-500"
              >
                Certificate ID
              </p>

              <p
                className="mt-1 break-all font-mono
                text-sm text-slate-800"
              >
                {formatCertificateCode(certificate.code)}
              </p>
            </div>
          </footer>
        </div>
      </div>
    </article>
  );
}