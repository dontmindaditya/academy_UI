import Link from "next/link"

import {
  Activity,
  BookOpen,
  UserPlus,
  Award,
  MessageSquare,
  Megaphone,
  CreditCard,
  Settings,
  ArrowRight,
} from "lucide-react"

import { formatDateTime } from "@/lib/utils"

const activityIcons = {
  enrollment: UserPlus,
  course: BookOpen,
  certificate: Award,
  question: MessageSquare,
  announcement: Megaphone,
  payment: CreditCard,
  settings: Settings,
  other: Activity,
}

export interface ActivityItem {
  id: string
  title: string
  description?: string
  at: string
  type: keyof typeof activityIcons
  href?: string
}

interface RecentActivityProps {
  activities: ActivityItem[]
  viewAllHref?: string
}

export default function RecentActivity({
  activities,
  viewAllHref,
}: RecentActivityProps) {
  return (
    <section className="flex h-full flex-col rounded-xl border border-border bg-card">
      <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-4 sm:px-6">
        <div>
          <h2 className="text-lg font-semibold leading-snug tracking-tight text-foreground">
            Recent activity
          </h2>

          <p className="mt-0.5 text-sm font-normal text-muted-foreground">
            Latest updates across your academy.
          </p>
        </div>

        {viewAllHref && (
          <Link
            href={viewAllHref}
            className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-foreground"
          >
            View all

            <ArrowRight className="size-4" />
          </Link>
        )}
      </div>

      {activities.length === 0 ? (
        <div className="px-5 py-12 text-center">
          <Activity className="mx-auto size-7 text-slate-300" />

          <p className="mt-3 text-sm font-medium text-foreground/90">
            No recent activity
          </p>

          <p className="mt-1 text-xs text-muted-foreground">
            New academy activity will appear here.
          </p>
        </div>
      ) : (
        <ul className="divide-y divide-border">
          {activities.map((activity) => {
            const Icon =
              activityIcons[activity.type] ?? Activity

            return (
              <li
                key={activity.id}
                className="flex items-start gap-3 px-5 py-4"
              >
                <div className="mt-0.5 rounded-lg bg-muted/50 p-2.5">
                  <Icon
                    className="size-4 text-foreground"
                    strokeWidth={1.8}
                  />
                </div>

                <div className="min-w-0 flex-1">
                  {activity.href ? (
                    <Link
                      href={activity.href}
                      className="break-words text-sm font-medium text-foreground hover:text-foreground"
                    >
                      {activity.title}
                    </Link>
                  ) : (
                    <p className="break-words text-sm font-medium text-foreground">
                      {activity.title}
                    </p>
                  )}

                  {activity.description && (
                    <p className="mt-1 break-words text-sm leading-6 text-muted-foreground">
                      {activity.description}
                    </p>
                  )}

                  <time
                    dateTime={activity.at}
                    className="mt-1.5 block text-xs text-muted-foreground"
                  >
                    {formatDateTime(activity.at)}
                  </time>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}