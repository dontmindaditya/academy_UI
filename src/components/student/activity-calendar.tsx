"use client"

import { useMemo, useState } from "react"
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"

import { Button } from "@/components/ui/button"

import { cn, formatDuration } from "@/lib/utils"

import type { LearningDay } from "@/types/lesson"

interface ActivityCalendarProps {
  activityDays: LearningDay[]
  today: string
}

const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

function getActivityColor(seconds: number, lessons: number) {
  if (seconds <= 0 && lessons <= 0) {
    return "bg-[#F1F5F9] text-slate-500 dark:bg-[#18181B] dark:text-slate-400"
  }

  if (seconds < 900) {
    return "bg-[#CBD5E1] text-slate-900 dark:bg-[#27272A] dark:text-slate-200"
  }

  if (seconds < 1800) {
    return "bg-[#94A3B8] text-slate-950 dark:bg-[#475569] dark:text-slate-100"
  }

  if (seconds < 3600) {
    return "bg-[#475569] text-white dark:bg-[#94A3B8] dark:text-slate-950"
  }

  return "bg-[#09090B] text-white dark:bg-[#FAFAFA] dark:text-[#09090B]"
}

function getDateKey(date: Date) {
  return date.toISOString().slice(0, 10)
}

export default function ActivityCalendar({
  activityDays,
  today,
}: ActivityCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(() => {
    const date = new Date(`${today}T00:00:00Z`)

    return new Date(
      Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), 1)
    )
  })

  const [selectedDay, setSelectedDay] = useState(today)

  const activityMap = useMemo(() => {
    return new Map(
      activityDays.map((item) => [
        item.day.slice(0, 10),
        item,
      ])
    )
  }, [activityDays])

  const calendarDays = useMemo(() => {
    const year = currentMonth.getUTCFullYear()
    const month = currentMonth.getUTCMonth()

    const firstDay = new Date(Date.UTC(year, month, 1))

    const totalDays = new Date(
      Date.UTC(year, month + 1, 0)
    ).getUTCDate()

    const offset = (firstDay.getUTCDay() + 6) % 7

    const days: (Date | null)[] = Array.from(
      { length: offset },
      () => null
    )

    for (let day = 1; day <= totalDays; day++) {
      days.push(new Date(Date.UTC(year, month, day)))
    }

    return days
  }, [currentMonth])

  const monthKey = getDateKey(currentMonth).slice(0, 7)

  const monthActivity = activityDays.filter(
    (item) => item.day.slice(0, 7) === monthKey
  )

  const activeDays = monthActivity.filter(
    (item) => item.seconds > 0 || item.lessons > 0
  ).length

  const totalSeconds = monthActivity.reduce(
    (total, item) => total + item.seconds,
    0
  )

  const selectedActivity = activityMap.get(selectedDay)

  const isCurrentMonth = monthKey === today.slice(0, 7)

  function changeMonth(direction: number) {
    const nextMonth = new Date(
      Date.UTC(
        currentMonth.getUTCFullYear(),
        currentMonth.getUTCMonth() + direction,
        1
      )
    )

    if (getDateKey(nextMonth).slice(0, 7) > today.slice(0, 7)) {
      return
    }

    setCurrentMonth(nextMonth)

    setSelectedDay(
      getDateKey(nextMonth).slice(0, 7) === today.slice(0, 7)
        ? today
        : getDateKey(nextMonth)
    )
  }

  return (
    <section className="rounded-xl border border-border bg-card p-5 text-card-foreground sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-foreground">
            Learning activity
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Your study activity this month.
          </p>
        </div>

        <CalendarDays
          className="size-5 text-muted-foreground"
          strokeWidth={1.75}
        />
      </div>

      <div className="mt-6 flex items-center justify-between">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Previous month"
          onClick={() => changeMonth(-1)}
          className="size-8"
        >
          <ChevronLeft className="size-4" />
        </Button>

        <p className="text-sm font-medium text-foreground">
          {currentMonth.toLocaleDateString("en-US", {
            month: "long",
            year: "numeric",
            timeZone: "UTC",
          })}
        </p>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Next month"
          disabled={isCurrentMonth}
          onClick={() => changeMonth(1)}
          className="size-8"
        >
          <ChevronRight className="size-4" />
        </Button>
      </div>

      <div className="mt-5 grid grid-cols-7 gap-1.5">
        {weekdays.map((day) => (
          <div
            key={day}
            className="pb-2 text-center text-[11px] font-medium text-slate-400"
          >
            {day}
          </div>
        ))}

        {calendarDays.map((date, index) => {
          if (!date) {
            return <div key={`empty-${index}`} />
          }

          const key = getDateKey(date)
          const activity = activityMap.get(key)

          const future = key > today
          const selected = selectedDay === key

          return (
            <button
              key={key}
              type="button"
              disabled={future}
              aria-pressed={selected}
              aria-label={`${key}, ${activity?.lessons ?? 0} lessons, ${activity?.seconds ?? 0} seconds studied`}
              onClick={() => setSelectedDay(key)}
              className={cn(
                "flex aspect-square min-w-0 items-center justify-center rounded-md text-xs font-medium tabular-nums",
                getActivityColor(
                  activity?.seconds ?? 0,
                  activity?.lessons ?? 0
                ),
                selected &&
                "ring-2 ring-ring ring-offset-2 ring-offset-background",
                future && "cursor-default opacity-30",
                !future &&
                "hover:outline hover:outline-1 hover:outline-ring"
              )}
            >
              {date.getUTCDate()}
            </button>
          )
        })}
      </div>

      <div className="mt-5 flex items-center justify-end gap-1.5">
        <span className="mr-1 text-xs text-muted-foreground">Less</span>

        {[
          "bg-[#F1F5F9] dark:bg-[#18181B]",
          "bg-[#CBD5E1] dark:bg-[#27272A]",
          "bg-[#94A3B8] dark:bg-[#475569]",
          "bg-[#475569] dark:bg-[#94A3B8]",
          "bg-[#09090B] dark:bg-[#FAFAFA]",
        ].map((color) => (
          <span
            key={color}
            className={cn("size-3 rounded-sm", color)}
          />
        ))}

        <span className="ml-1 text-xs text-muted-foreground">More</span>
      </div>

      <div className="mt-5 rounded-lg border border-border bg-muted/50 p-4">
        <p className="text-xs font-medium text-foreground">
          {new Date(`${selectedDay}T00:00:00Z`).toLocaleDateString(
            "en-US",
            {
              weekday: "long",
              month: "short",
              day: "numeric",
              timeZone: "UTC",
            }
          )}
        </p>

        <div className="mt-2 flex flex-wrap items-center gap-4">
          <span className="text-sm font-medium text-foreground">
            {selectedActivity?.seconds
              ? formatDuration(selectedActivity.seconds)
              : "0 min"}
          </span>

          <span className="text-sm text-muted-foreground">
            {selectedActivity?.lessons ?? 0} lessons
          </span>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-4 border-t border-border pt-5">
        <div>
          <p className="text-xs text-slate-500">
            Active days
          </p>

          <p className="mt-1 text-lg font-semibold text-slate-900">
            {activeDays}
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-500">
            Learning time
          </p>

          <p className="mt-1 text-lg font-semibold text-slate-900">
            {totalSeconds > 0
              ? formatDuration(totalSeconds)
              : "0 min"}
          </p>
        </div>
      </div>
    </section>
  )
}