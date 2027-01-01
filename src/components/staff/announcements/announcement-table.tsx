import {
  Megaphone,
  Trash2,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import EmptyState from "@/components/shared/empty-state";
import ConfirmDialog from "@/components/shared/confirm-dialog";

import { formatDateTime } from "@/utils/format-date";

import type { Announcement } from "@/types/announcement";

import type { ActionResult } from "@/types/action-result";

interface AnnouncementTableProps {
  announcements: Announcement[];

  removeAction: (
    id: string
  ) => Promise<ActionResult | void>;
}

export default function AnnouncementTable({
  announcements,
  removeAction,
}: AnnouncementTableProps) {
  if (announcements.length === 0) {
    return (
      <EmptyState
        icon={Megaphone}
        title="No announcements yet"
        description="Published announcements will appear here."
      />
    );
  }

  return (
    <section
      className="overflow-hidden rounded-xl
      border border-border bg-card"
    >
      <header
        className="flex items-center justify-between
        gap-4 border-b border-border px-6 py-5"
      >
        <h2 className="text-lg font-semibold tracking-tight text-foreground">
          Published announcements
        </h2>

        <span
          className="rounded-md bg-muted
          px-2.5 py-1 text-xs font-medium
          text-muted-foreground"
        >
          {announcements.length}
        </span>
      </header>

      <div className="divide-y divide-border">
        {announcements.map((announcement) => (
          <article
            key={announcement.id}
            className="p-5 md:p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <div className="mb-3 flex flex-wrap items-center gap-3">
                  <span
                    className="rounded-md bg-muted
                    px-2.5 py-1 text-xs font-medium
                    text-foreground"
                  >
                    {announcement.course || "All students"}
                  </span>

                  <time
                    dateTime={announcement.at}
                    className="text-xs text-muted-foreground"
                  >
                    {formatDateTime(announcement.at)}
                  </time>
                </div>

                <h3
                  className="break-words text-base
                  font-semibold text-foreground"
                >
                  {announcement.title}
                </h3>

                <p
                  className="mt-3 whitespace-pre-line
                  break-words text-sm leading-7
                  text-muted-foreground [overflow-wrap:anywhere]"
                >
                  {announcement.body}
                </p>
              </div>

              <ConfirmDialog
                title="Delete announcement?"
                description={`"${announcement.title}" will be removed from the announcement feed.`}
                confirmText="Delete announcement"
                pendingText="Deleting..."
                destructive
                confirmAction={removeAction.bind(
                  null,
                  announcement.id
                )}
                trigger={
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label={`Delete ${announcement.title}`}
                    className="shrink-0 text-muted-foreground
                    hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="size-4" />
                  </Button>
                }
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}