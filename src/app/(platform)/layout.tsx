import type { Metadata } from "next"
import type { ReactNode } from "react"

export const metadata: Metadata = {
  title: {
    default: "ScholarOak Academy",
    template: "%s | ScholarOak Academy",
  },

  description:
    "Manage your academy, courses, students and learning resources.",

  applicationName: "ScholarOak Academy",

  robots: {
    index: false,
    follow: false,
    nocache: true,

    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },

  referrer: "no-referrer",

  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
}

interface PlatformLayoutProps {
  children: ReactNode
}

export default function PlatformLayout({
  children,
}: PlatformLayoutProps) {
  return (
    <div className="min-h-dvh bg-background text-foreground antialiased">
      {children}
    </div>
  )
}