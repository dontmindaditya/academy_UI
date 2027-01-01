import type { Metadata } from "next";

import CertificateList from "@/components/certificates/certificate-list";
import PageHeader from "@/components/shared/page-header";

import { requireStudent } from "@/lib/auth";
import { getStudentAccount } from "@/lib/account";

export const metadata: Metadata = {
  title: "My certificates",
  description: "View and download certificates earned through completed courses.",
  robots: {
    index: false,
    follow: false,
  },
};

export const dynamic = "force-dynamic";

export default async function CertificatesPage() {
  const context = await requireStudent();
  const account = await getStudentAccount(context.academy.id, context.user.id);

  const certificates = (account.certificates ?? []).map(
    (certificate: {
      code: string;
      courseTitle: string;
      studentName?: string;
      issuedAt: string;
    }) => ({
      code: certificate.code,
      courseTitle: certificate.courseTitle,
      studentName: certificate.studentName ?? context.user.name,
      issuedAt: certificate.issuedAt,
    })
  );

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      <PageHeader
        title="My certificates"
        description="Certificates earned through completed courses."
      />

      <CertificateList
        certificates={certificates}
        academyName={context.academy.name}
      />
    </div>
  );
}
