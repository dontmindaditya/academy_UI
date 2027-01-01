import { Avatar, AvatarFallback } from "@/components/ui/avatar";

import DeletePostDialog, {
  type DeletePostAction,
} from "./delete-post-dialog";

export interface DiscussionAuthor {
  id: string;
  name: string;
  role: string;
}

export interface DiscussionReply {
  id: string;
  body: string;
  at: string;
  author: DiscussionAuthor;
}

export interface ReplyWithActions extends DiscussionReply {
  deleteAction?: DeletePostAction;
}

interface ReplyListProps {
  replies: ReplyWithActions[];
}

export function getInitials(name: string) {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase() || "?"
  );
}

export function formatDiscussionDate(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
    timeZoneName: "short",
  }).format(date);
}

export function AuthorRole({ role }: { role: string }) {
  if (role === "student") return null;

  return (
    <span
      className="rounded-md bg-muted
      px-2 py-0.5 text-[11px] font-medium
      capitalize text-foreground"
    >
      {role}
    </span>
  );
}

export default function ReplyList({
  replies,
}: ReplyListProps) {
  if (replies.length === 0) return null;

  return (
    <ul className="mt-5 space-y-5">
      {replies.map((reply) => (
        <li
          key={reply.id}
          className="flex items-start gap-3"
        >
          <Avatar className="size-8 shrink-0">
            <AvatarFallback
              className="bg-muted text-xs
              font-medium text-foreground/90"
            >
              {getInitials(reply.author.name)}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div
                  className="flex flex-wrap items-center
                  gap-2"
                >
                  <span
                    className="break-words text-sm
                    font-semibold text-foreground"
                  >
                    {reply.author.name}
                  </span>

                  <AuthorRole role={reply.author.role} />
                </div>

                <time
                  dateTime={reply.at}
                  className="mt-1 block text-xs text-muted-foreground"
                >
                  {formatDiscussionDate(reply.at)}
                </time>
              </div>

              {reply.deleteAction && (
                <DeletePostDialog
                  kind="reply"
                  deleteAction={reply.deleteAction}
                />
              )}
            </div>

            <p
              className="mt-2 whitespace-pre-wrap
              break-words text-sm leading-6 text-foreground/90
              [overflow-wrap:anywhere]"
            >
              {reply.body}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}