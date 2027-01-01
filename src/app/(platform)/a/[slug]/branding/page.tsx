import type { Metadata } from "next"

import PageHeader from "@/components/shared/page-header"

import BrandingForm from "@/components/staff/branding/branding-form"
import ImageUpload from "@/components/staff/branding/image-upload"
import BrandPreview from "@/components/staff/branding/brand-preview"

import { requireAcademy, requirePlatformAdmin } from "@/lib/auth"
import { getAcademyBranding } from "@/lib/branding"

import {
  saveBranding,
  uploadImage,
  removeImage,
} from "../actions"

export const metadata: Metadata = {
  title: "Branding",
  description: "Customize your academy appearance and identity.",
}

interface BrandingPageProps {
  params: Promise<{
    slug: string
  }>
}

const imageTypes = [
  {
    kind: "logo",
    title: "Academy logo",
    description: "Displayed in your website navigation.",
  },
  {
    kind: "icon",
    title: "Website icon",
    description: "Displayed in browser tabs.",
  },
  {
    kind: "cover",
    title: "Homepage cover",
    description: "Main image displayed on your homepage.",
  },
  {
    kind: "about",
    title: "About section image",
    description: "Displayed alongside your academy introduction.",
  },
] as const

export default async function BrandingPage({
  params,
}: BrandingPageProps) {
  const { slug } = await params

  await requirePlatformAdmin()
  const { academy } = await requireAcademy(slug, "branding")

  const data = await getAcademyBranding(academy.id)

  const branding = {
    primaryColor: data.primaryColor ?? "#09090B",
    shellColor: data.shellColor ?? "#F4F4F5",
    font: data.font ?? "geist",
    corners: data.corners ?? "soft",

    tagline: data.tagline ?? "",
    heroTitle: data.heroTitle ?? "",
    heroBody: data.heroBody ?? "",

    aboutTitle: data.aboutTitle ?? "",
    aboutBody: data.aboutBody ?? "",

    loginMessage: data.loginMessage ?? "",
    footerText: data.footerText ?? "",

    supportEmail: data.supportEmail ?? "",
    emailSenderName: data.emailSenderName ?? "",

    showPlatformCredit: data.showPlatformCredit ?? true,

    faq: data.faq.slice(0, 8).map((item) => ({
      question: item.question,
      answer: item.answer,
    })),
  }

  function assetUrl(id?: string | null) {
    if (!id) return null

    return `/a/${encodeURIComponent(slug)}/assets/${encodeURIComponent(id)}`
  }

  const images = {
    logo: assetUrl(data.images.logo),
    icon: assetUrl(data.images.icon),
    cover: assetUrl(data.images.cover),
    about: assetUrl(data.images.about),
  }

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8">
      <PageHeader
        title="Branding"
        description="Customize the appearance, content and visual identity of your academy."
      />

      <div className="grid items-start gap-7 xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="min-w-0 space-y-7">
          <BrandingForm
            branding={branding}
            action={saveBranding.bind(null, slug)}
          />

          <section className="space-y-5">
            <div>
              <h2 className="text-lg font-semibold tracking-tight text-foreground">
                Academy images
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                Manage the images used throughout your website.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {imageTypes.map((image) => (
                <ImageUpload
                  key={image.kind}
                  kind={image.kind}
                  title={image.title}
                  description={image.description}
                  image={images[image.kind]}
                  action={uploadImage.bind(null, slug)}
                  removeAction={removeImage.bind(
                    null,
                    slug,
                    image.kind
                  )}
                />
              ))}
            </div>
          </section>
        </div>

        <aside className="min-w-0 xl:sticky xl:top-24">
          <BrandPreview
            academyName={academy.name}
            branding={branding}
            logo={images.logo}
            cover={images.cover}
          />
        </aside>
      </div>
    </div>
  )
}