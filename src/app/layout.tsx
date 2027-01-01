import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { ThemeProvider } from "@/components/shared/theme-provider";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "ScholarOak Academy",
    template: "%s | ScholarOak Academy",
  },
  description:
    "Discover courses, develop practical skills and continue learning with ScholarOak Academy.",
  applicationName: "ScholarOak Academy",
  authors: [{ name: "ScholarOak Academy" }],
  creator: "ScholarOak Academy",
  publisher: "ScholarOak Academy",
  keywords: [
    "ScholarOak Academy",
    "online education",
    "online courses",
    "learning platform",
    "professional courses",
    "online learning",
    "course certificates",
  ],
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
  referrer: "strict-origin-when-cross-origin",
  openGraph: {
    title: "ScholarOak Academy",
    description:
      "Discover courses and develop practical skills with ScholarOak Academy.",
    type: "website",
    siteName: "ScholarOak Academy",
  },
  twitter: {
    card: "summary",
    title: "ScholarOak Academy",
    description: "Discover courses and develop practical skills.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-dvh bg-background font-sans text-foreground antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
