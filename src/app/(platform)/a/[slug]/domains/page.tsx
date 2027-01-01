import type { Metadata } from "next"

import { Globe2, Info } from "lucide-react"

import PageHeader from "@/components/shared/page-header"

import DomainForm from "@/components/staff/domains/domain-form"
import DomainTable from "@/components/staff/domains/domain-table"
import EmailSenderForm from "@/components/staff/domains/email-sender-form"

import { requireAcademy, requirePlatformAdmin } from "@/lib/auth"

import {
  getAcademyDomains,
  getAcademySender,
  getDomainVerificationRecords,
} from "@/lib/domains"

import {
  addDomain,
  verifyDomain,
  removeDomain,
  addSenderAction,
  checkSenderAction,
  removeSenderAction,
} from "../actions"

export const metadata: Metadata = {
  title: "Domains",
  description: "Manage academy domains and email sender settings.",
}

interface DomainsPageProps {
  params: Promise<{
    slug: string
  }>
}

export default async function DomainsPage({
  params,
}: DomainsPageProps) {
  const { slug } = await params

  await requirePlatformAdmin()
  const { academy } = await requireAcademy(slug, "domains")

  const singleAcademy = Boolean(process.env.SITE_HOST)

  const [domains, sender, records] = await Promise.all([
    singleAcademy
      ? Promise.resolve([])
      : getAcademyDomains(academy.id),

    getAcademySender(academy.id),

    singleAcademy
      ? Promise.resolve({})
      : getDomainVerificationRecords(academy.id),
  ])

  const domainItems = domains.map((domain) => ({
    id: domain.id,
    hostname: domain.hostname,
    verified: domain.verified,
    createdAt: domain.createdAt,
  }))

  const senderData = sender
    ? {
      id: sender.id,
      address: sender.address,
      verified: sender.verified,
    }
    : null

  return (
    <div className="mx-auto w-full max-w-6xl space-y-8">
      <PageHeader
        title="Domains and email"
        description="Manage your academy website address and outgoing email identity."
      />

      {singleAcademy ? (
        <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <div className="rounded-lg bg-muted p-2.5">
              <Globe2 className="size-5 text-foreground" />
            </div>

            <div>
              <h2 className="font-semibold text-foreground">
                Academy domain
              </h2>

              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                Your website domain is managed through the
                installation configuration.
              </p>
            </div>
          </div>

          <div className="mt-5 rounded-lg border border-border bg-muted/50 p-4">
            <p className="text-xs text-muted-foreground">
              Configured hostname
            </p>

            <p className="mt-1 break-all text-sm font-medium text-foreground">
              {process.env.SITE_HOST}
            </p>
          </div>
        </section>
      ) : (
        <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
          <div className="min-w-0 space-y-6">
            <DomainTable
              domains={domainItems}
              records={records}
              canManage
              verifyAction={verifyDomain.bind(null, slug)}
              removeAction={removeDomain.bind(null, slug)}
            />

            <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-5">
              <Info className="mt-0.5 size-5 shrink-0 text-foreground" />

              <div>
                <h3 className="text-sm font-medium text-foreground">
                  Domain verification
                </h3>

                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  Add the DNS records provided for your domain.
                  Verification will become available once the DNS
                  changes have propagated.
                </p>
              </div>
            </div>
          </div>

          <aside className="min-w-0">
            <DomainForm
              action={addDomain.bind(null, slug)}
            />
          </aside>
        </div>
      )}

      <EmailSenderForm
        sender={senderData}
        canManage
        addAction={addSenderAction.bind(null, slug)}
        checkAction={checkSenderAction.bind(null, slug)}
        removeAction={removeSenderAction.bind(null, slug)}
      />
    </div>
  )
}