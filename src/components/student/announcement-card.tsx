import { Megaphone, CalendarDays, Pin } from "lucide-react"

import { formatDateTime } from "@/lib/utils"

export interface StudentAnnouncement {
  id: string
  title: string
  body: string
  publishedAt: string
  authorName?: string | null
  pinned?: boolean
}

interface AnnouncementCardProps {
  announcement: StudentAnnouncement
  compact?: boolean
}

export default function AnnouncementCard({
  announcement,
  compact = false,
}: AnnouncementCardProps) {
  return (
    <article className="rounded-xl border border-border bg-card p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-start gap-3">
          <div className="shrink-0 rounded-lg bg-muted p-2.5">
            <Megaphone
              className="size-5 text-foreground"
              strokeWidth={1.8}
            />
          </div>

          <div className="min-w-0">
            <h3 className="break-words text-base font-semibold leading-6 text-foreground">
              {announcement.title}
            </h3>

            <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1">
              <time
                dateTime={announcement.publishedAt}
                className="inline-flex items-center gap-1.5 text-xs text-muted-foreground"
              >
                <CalendarDays className="size-3.5" />

                {formatDateTime(announcement.publishedAt)}
              </time>

              {announcement.authorName && (
                <span className="text-xs text-muted-foreground">
                  {announcement.authorName}
                </span>
              )}
            </div>
          </div>
        </div>

        {announcement.pinned && (
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-muted px-2.5 py-1 text-xs font-medium text-[#97522B]">
            <Pin className="size-3.5" />
            Pinned
          </span>
        )}
      </div>

      <div className="mt-5">
        <p
          className={
            compact
              ? "line-clamp-3 whitespace-pre-wrap break-words text-sm leading-6 text-muted-foreground"
              : "whitespace-pre-wrap break-words text-sm leading-7 text-foreground/90"
          }
        >
          {announcement.body}
        </p>
      </div>
    </article>
  )
}