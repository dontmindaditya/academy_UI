import type { Metadata } from "next"

import PageHeader from "@/components/shared/page-header"

import GeneralSettings from "@/components/staff/settings/general-settings"
import LegalSettings from "@/components/staff/settings/legal-settings"

import { requireAcademy, requirePlatformAdmin } from "@/lib/auth"

import {
  getAcademyLegalSettings,
  getAcademyUrl,
} from "@/lib/academy"

import {
  saveSettings,
  saveLegalAction,
} from "../actions"

export const metadata: Metadata = {
  title: "Settings",
  description: "Manage academy preferences and legal documents.",
}

interface SettingsPageProps {
  params: Promise<{
    slug: string
  }>
}

export default async function SettingsPage({
  params,
}: SettingsPageProps) {
  const { slug } = await params

  await requirePlatformAdmin()
  const { academy } = await requireAcademy(slug, "settings")

  const [legal, academyUrl] = await Promise.all([
    getAcademyLegalSettings(academy.id),

    getAcademyUrl(academy.id),
  ])

  return (
    <div className="mx-auto w-full max-w-5xl space-y-8">
      <PageHeader
        title="Settings"
        description="Manage academy information, registration preferences and legal documents."
      />

      <GeneralSettings
        academy={{
          name: academy.name,
          slug: academy.slug,
          signupsOpen: academy.signupsOpen,
        }}
        academyUrl={academyUrl}
        action={saveSettings.bind(null, slug)}
        canManage
      />

      <LegalSettings
        terms={legal.terms ?? ""}
        privacy={legal.privacy ?? ""}
        startName={legal.startName}
        startContact={legal.startContact}
        action={saveLegalAction.bind(null, slug)}
        canManage
      />
    </div>
  )
}