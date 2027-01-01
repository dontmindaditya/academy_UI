import Image from "next/image";

import {
  ArrowUpRight,
  ImageIcon,
} from "lucide-react";

import {
  BRAND_COLORS,
  getCornerRadius,
  isValidBrandColor,
} from "@/constants/branding";

import type {
  AcademyBranding,
  AcademyImages,
} from "@/types/branding";

interface BrandPreviewProps {
  slug: string;
  academyName: string;
  branding: AcademyBranding;
  images: AcademyImages;
}

function getContrastColor(hex: string) {
  const channels = [
    hex.slice(1, 3),
    hex.slice(3, 5),
    hex.slice(5, 7),
  ].map((channel) => {
    const value = parseInt(channel, 16) / 255;

    return value <= 0.04045
      ? value / 12.92
      : Math.pow((value + 0.055) / 1.055, 2.4);
  });

  const luminance =
    channels[0] * 0.2126 +
    channels[1] * 0.7152 +
    channels[2] * 0.0722;

  return luminance > 0.179
    ? "#000000"
    : "#FFFFFF";
}

export default function BrandPreview({
  slug,
  academyName,
  branding,
  images,
}: BrandPreviewProps) {
  const primary = isValidBrandColor(
    branding.primaryColor
  )
    ? branding.primaryColor
    : BRAND_COLORS.primaryButton;

  const shell = isValidBrandColor(
    branding.shellColor
  )
    ? branding.shellColor
    : BRAND_COLORS.background;

  const radius = getCornerRadius(
    branding.corners
  );

  const foreground = getContrastColor(shell);

  const buttonForeground =
    getContrastColor(primary);

  function getAssetUrl(id: string) {
    return `/a/${encodeURIComponent(
      slug
    )}/assets/${encodeURIComponent(id)}`;
  }

  return (
    <aside
      className="overflow-hidden rounded-xl
      border border-border bg-card"
    >
      <div
        className="flex items-center justify-between
        border-b border-border px-5 py-4"
      >
        <h2 className="text-sm font-semibold text-foreground">
          Live preview
        </h2>

        <span className="text-xs text-muted-foreground">
          Homepage
        </span>
      </div>

      <div
        data-font={branding.font}
        data-corners={branding.corners}
        className="overflow-hidden font-sans"
        style={{
          backgroundColor: shell,
          color: foreground,
        }}
      >
        <div
          className="flex items-center justify-between
          gap-3 border-b border-current/10
          px-5 py-4"
        >
          {images.logo ? (
            <Image
              src={getAssetUrl(images.logo)}
              alt={academyName}
              width={130}
              height={40}
              unoptimized
              className="h-8 w-auto max-w-[55%]
              object-contain"
            />
          ) : (
            <span className="truncate text-sm font-bold">
              {academyName}
            </span>
          )}

          <span
            className="shrink-0 px-3 py-2
            text-xs font-medium"
            style={{
              backgroundColor: primary,
              color: buttonForeground,
              borderRadius: radius,
            }}
          >
            Sign up
          </span>
        </div>

        <div className="space-y-5 p-5">
          {branding.tagline && (
            <p
              className="break-words text-[10px]
              font-medium uppercase tracking-[0.16em]"
            >
              {branding.tagline}
            </p>
          )}

          <h3
            className="break-words font-display
            text-3xl font-bold leading-tight
            tracking-tight"
          >
            {branding.heroTitle || academyName}
          </h3>

          {branding.heroBody && (
            <p
              className="whitespace-pre-line
              break-words text-sm leading-6 opacity-80"
            >
              {branding.heroBody}
            </p>
          )}

          <div
            className="inline-flex items-center
            gap-2 px-4 py-2.5 text-xs font-semibold"
            style={{
              backgroundColor: primary,
              color: buttonForeground,
              borderRadius: radius,
            }}
          >
            Explore courses

            <ArrowUpRight className="size-3.5" />
          </div>

          <div
            className="relative flex aspect-video
            items-center justify-center
            overflow-hidden bg-muted"
            style={{ borderRadius: radius }}
          >
            {images.cover ? (
              <Image
                src={getAssetUrl(images.cover)}
                alt="Homepage cover preview"
                fill
                unoptimized
                sizes="420px"
                className="object-cover"
              />
            ) : (
              <ImageIcon className="size-9 text-muted-foreground" />
            )}
          </div>
        </div>

        {branding.aboutBody && (
          <div className="space-y-3 border-t border-current/10 p-5">
            <h3 className="font-display text-lg font-semibold">
              {branding.aboutTitle || "About us"}
            </h3>

            <p
              className="line-clamp-4 whitespace-pre-line
              break-words text-sm leading-6 opacity-80"
            >
              {branding.aboutBody}
            </p>
          </div>
        )}

        {branding.faq.length > 0 && (
          <div className="space-y-4 border-t border-current/10 p-5">
            <h3 className="font-display text-lg font-semibold">
              Frequently asked questions
            </h3>

            {branding.faq.map((item, index) => (
              <details
                key={index}
                className="border-b border-current/10 pb-3"
              >
                <summary className="cursor-pointer break-words text-sm font-medium">
                  {item.question || "Question"}
                </summary>

                <p
                  className="mt-2 whitespace-pre-line
                  break-words text-xs leading-5 opacity-80"
                >
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        )}

        <div className="border-t border-current/10 p-5">
          <p className="break-words text-xs opacity-75">
            {branding.footerText || academyName}
          </p>
        </div>
      </div>
    </aside>
  );
}