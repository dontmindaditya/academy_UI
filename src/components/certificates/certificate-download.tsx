import { Download } from "lucide-react";

import { Button } from "@/components/ui/button";

interface CertificateDownloadProps {
  code: string;
  className?: string;
}

export function normalizeCertificateCode(code: string) {
  return code
    .replace(/-/g, "")
    .trim()
    .toUpperCase();
}

export default function CertificateDownload({
  code,
  className = "",
}: CertificateDownloadProps) {
  const normalizedCode = normalizeCertificateCode(code);

  const valid = /^[A-Z2-9]{12}$/.test(normalizedCode);

  if (!valid) {
    return (
      <Button
        type="button"
        variant="outline"
        disabled
      >
        PDF unavailable
      </Button>
    );
  }

  return (
    <Button
      asChild
      className={`h-10 rounded-md bg-primary text-primary-foreground shadow-none hover:bg-primary
      ${className}`}
    >
      <a
        href={`/certificate/${normalizedCode}/pdf`}
        download={`certificate-${normalizedCode}.pdf`}
      >
        <Download className="size-4" />
        Download PDF
      </a>
    </Button>
  );
}