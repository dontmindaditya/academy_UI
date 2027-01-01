import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";

import { requireSiteAcademy } from "@/lib/academy";
import { getAcademyBranding } from "@/lib/branding";

interface SiteLayoutProps {
  children: ReactNode;
}

type AcademyStyles = CSSProperties & {
  "--academy-primary"?: string;
  "--academy-shell"?: string;
  "--academy-radius": string;
};

const CORNER_RADIUS = {
  square: "0px",
  soft: "8px",
  round: "16px",
} as const;

const SUPPORTED_FONTS = [
  "geist",
  "figtree",
  "grotesk",
  "nunito",
  "serif",
] as const;

const DEFAULT_PRIMARY_COLORS = new Set(["#09090b", "#000000", "#18181b"]);
const DEFAULT_SHELL_COLORS = new Set(["#fafafa", "#ffffff", "#f8fafc", "#f4f4f5"]);

function isCustomColor(
  value: string | null | undefined,
  defaults: Set<string>
): value is string {
  if (!value || !/^#[0-9a-fA-F]{6}$/.test(value)) {
    return false;
  }
  return !defaults.has(value.toLowerCase());
}

function brandAsset(id?: string | null) {
  if (!id) return undefined;
  return `/brand/${encodeURIComponent(id)}`;
}

export async function generateMetadata(): Promise<Metadata> {
  const academy = await requireSiteAcademy();
  const branding = await getAcademyBranding(academy.id);
  const icon = brandAsset(branding.images.icon);

  return {
    title: {
      default: academy.name,
      template: `%s | ${academy.name}`,
    },
    description:
      branding.tagline ||
      `Explore courses and learning resources from ${academy.name}.`,
    applicationName: academy.name,
    icons: icon
      ? {
          icon,
          shortcut: icon,
          apple: icon,
        }
      : undefined,
    openGraph: {
      title: academy.name,
      description: branding.tagline || `Explore courses from ${academy.name}.`,
      type: "website",
      siteName: academy.name,
    },
    referrer: "same-origin",
  };
}

export default async function SiteLayout({ children }: SiteLayoutProps) {
  const academy = await requireSiteAcademy();
  const branding = await getAcademyBranding(academy.id);

  const corners =
    branding.corners === "square" || branding.corners === "round"
      ? branding.corners
      : "soft";

  const font = SUPPORTED_FONTS.some((item) => item === branding.font)
    ? branding.font
    : "geist";

  // Only inject custom inline colors when the academy has explicitly overridden
  // the default monochrome palette, so Light & Dark mode CSS tokens work cleanly.
  const styles: AcademyStyles = {
    "--academy-radius": CORNER_RADIUS[corners],
  };

  if (isCustomColor(branding.primaryColor, DEFAULT_PRIMARY_COLORS)) {
    styles["--academy-primary"] = branding.primaryColor;
  }

  if (isCustomColor(branding.shellColor, DEFAULT_SHELL_COLORS)) {
    styles["--academy-shell"] = branding.shellColor;
  }

  return (
    <div
      data-academy={academy.slug}
      data-font={font}
      data-corners={corners}
      style={styles}
      className="min-h-dvh bg-background text-foreground antialiased"
    >
      {children}
    </div>
  );
}
