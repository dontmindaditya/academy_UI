import Link from "next/link";

import {
  Award,
  ArrowUpRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import CertificateCard from "./certificate-card";

import type {
  CertificateData,
} from "./certificate-preview";

interface CertificateListProps {
  certificates: CertificateData[];
  academyName: string;
}

export default function CertificateList({
  certificates,
  academyName,
}: CertificateListProps) {
  return (
    <section>
      {certificates.length === 0 ? (
        <div
          className="flex flex-col items-center
          justify-center rounded-xl border
          border-border bg-card px-6
          py-16 text-center"
        >
          <Award
            aria-hidden="true"
            className="mb-5 size-10 text-foreground"
          />

          <h3
            className="text-lg font-semibold
            text-foreground"
          >
            No certificates yet
          </h3>

          <p
            className="mt-2 max-w-sm text-sm
            leading-6 text-muted-foreground"
          >
            Complete an eligible course to earn your
            first certificate.
          </p>

          <Button
            asChild
            variant="outline"
            className="mt-6 border-input"
          >
            <Link href="/learn">
              My learning

              <ArrowUpRight className="size-4" />
            </Link>
          </Button>
        </div>
      ) : (
        <div
          className="grid grid-cols-1 gap-5
          lg:grid-cols-2"
        >
          {certificates.map((certificate) => (
            <CertificateCard
              key={certificate.code}
              certificate={certificate}
              academyName={academyName}
            />
          ))}
        </div>
      )}
    </section>
  );
}