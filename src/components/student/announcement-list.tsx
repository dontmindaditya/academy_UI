import Link from "next/link"
import { ArrowRight, Megaphone } from "lucide-react"

import AnnouncementCard from "./announcement-card"

import EmptyState from "@/components/shared/empty-state"

import type { StudentAnnouncement } from "./announcement-card"

interface AnnouncementListProps {
  announcements: StudentAnnouncement[]
  compact?: boolean
  limit?: number
  showHeader?: boolean
}

export default function AnnouncementList({
  announcements,
  compact = false,
  limit,
  showHeader = true,
}: AnnouncementListProps) {
  const visibleAnnouncements =
    limit !== undefined
      ? announcements.slice(0, Math.max(0, limit))
      : announcements

  return (
    <section className="space-y-5">
      {showHeader && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-foreground">
              Announcements
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              Latest updates from your academy.
            </p>
          </div>

          {compact && announcements.length > 0 && (
            <Link
              href="/news"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-foreground"
            >
              View all

              <ArrowRight className="size-4" />
            </Link>
          )}
        </div>
      )}

      {visibleAnnouncements.length === 0 ? (
        <div className="rounded-xl border border-border bg-card">
          <EmptyState
            icon={Megaphone}
            title="No announcements yet"
            description="New academy updates and important notices will appear here."
          />
        </div>
      ) : (
        <div className="space-y-4">
          {visibleAnnouncements.map((announcement) => (
            <AnnouncementCard
              key={announcement.id}
              announcement={announcement}
              compact={compact}
            />
          ))}
        </div>
      )}
    </section>
  )
}