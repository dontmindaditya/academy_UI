import type { Metadata } from "next"

import Link from "next/link"

import {
  ArrowLeft,
  Bell,
  Settings2,
} from "lucide-react"

import { Button } from "@/components/ui/button"

import AnnouncementList from "@/components/student/announcement-list"

import { requireStudent } from "@/lib/auth"
import { getStudentAnnouncements } from "@/lib/announcements"

export const metadata: Metadata = {
  title: "Announcements",
  description: "Read academy announcements and course updates.",

  robots: {
    index: false,
    follow: false,
  },
}

export const dynamic = "force-dynamic"

export default async function NewsPage() {
  const context = await requireStudent()

  // The query must only return academy-wide announcements
  // and announcements for courses accessible to this student.

  const announcements = await getStudentAnnouncements(
    context,
    {
      limit: 50,
    }
  )

  const items = announcements.map((announcement) => ({
    id: announcement.id,
    title: announcement.title,
    body: announcement.body,
    publishedAt: announcement.at,
  }))

  return (
    <div className="mx-auto w-full max-w-4xl space-y-8">
      <div className="space-y-5">
        <Link
          href="/learn"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" />

          Back to my learning
        </Link>

        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex min-w-0 items-start gap-4">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-muted">
              <Bell
                className="size-6 text-foreground"
                strokeWidth={1.7}
              />
            </div>

            <div className="min-w-0">
              <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Announcements
              </h1>

              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Updates and important notices from{" "}
                {context.academy.name}.
              </p>
            </div>
          </div>

          <Button
            asChild
            variant="outline"
            className="w-fit bg-card"
          >
            <Link href="/account">
              <Settings2 className="size-4" />

              Notification settings
            </Link>
          </Button>
        </div>
      </div>

      {items.length > 0 && (
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-medium text-foreground/90">
            Latest updates
          </p>

          <span className="rounded-md bg-muted px-2.5 py-1 text-xs font-medium text-foreground">
            {items.length}{" "}
            {items.length === 1 ? "announcement" : "announcements"}
          </span>
        </div>
      )}

      <AnnouncementList
        announcements={items}
        showHeader={false}
      />
    </div>
  )
}