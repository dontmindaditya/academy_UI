"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTheme } from "next-themes";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Clock3,
  GraduationCap,
  TrendingDown,
  TrendingUp,
  Users,
} from "lucide-react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import type {
  EngagementRange,
  StudentEngagementData,
} from "@/lib/overview";

interface StudentEngagementProps {
  data: StudentEngagementData;
}

const RANGE_LABELS: Record<EngagementRange, string> = {
  "7d": "Last 7 days",
  "30d": "Last 30 days",
  "90d": "Last 90 days",
};

const COMPARISON_LABELS: Record<EngagementRange, string> = {
  "7d": "previous 7 days",
  "30d": "previous 30 days",
  "90d": "previous 90 days",
};

function formatLearningTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) {
    return "0 min";
  }

  const totalMinutes = Math.round(seconds / 60);
  if (totalMinutes < 60) {
    return `${totalMinutes} min`;
  }

  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return minutes > 0 ? `${hours}h ${minutes}m` : `${hours}h`;
}

function formatCompletionRate(rate: number | null): string {
  if (rate === null || !Number.isFinite(rate)) {
    return "—";
  }
  return `${rate.toFixed(1)}%`;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    value?: number;
    payload?: {
      label: string;
      date: string;
      activeStudents: number;
    };
  }>;
}

function EngagementTooltip({ active, payload }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) {
    return null;
  }

  const point = payload[0]?.payload;
  if (!point) {
    return null;
  }

  return (
    <div className="rounded-lg border border-border bg-popover px-3 py-2 text-xs text-popover-foreground shadow-sm">
      <p className="font-medium text-foreground">{point.date || point.label}</p>
      <p className="mt-1 flex items-center gap-1.5 text-muted-foreground">
        <span
          className="inline-block size-2 rounded-full bg-primary"
          aria-hidden="true"
        />
        <span className="font-mono font-semibold text-foreground">
          {point.activeStudents.toLocaleString("en-US")}
        </span>
        <span>
          active {point.activeStudents === 1 ? "student" : "students"}
        </span>
      </p>
    </div>
  );
}

export default function StudentEngagement({ data }: StudentEngagementProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { resolvedTheme } = useTheme();

  const [mounted, setMounted] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";
  const barColor = isDark ? "#fafafa" : "#09090b";
  const barHoverColor = isDark ? "#a1a1aa" : "#52525b";
  const gridColor = isDark ? "#27272a" : "#e4e4e7";
  const axisColor = isDark ? "#94a3b8" : "#64748b";
  const cursorColor = isDark
    ? "rgba(255, 255, 255, 0.04)"
    : "rgba(9, 9, 11, 0.04)";

  function handleRangeChange(value: string | null) {
    if (value !== "7d" && value !== "30d" && value !== "90d") {
      return;
    }

    const params = new URLSearchParams(searchParams.toString());
    if (value === "7d") {
      params.delete("range");
    } else {
      params.set("range", value);
    }

    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
  }

  const hasActivity =
    data.activeStudents > 0 ||
    data.series.some((point) => point.activeStudents > 0);

  const isPositiveGrowth =
    data.growthPercent !== null && data.growthPercent >= 0;

  return (
    <section
      aria-labelledby="student-engagement-heading"
      className="flex h-full flex-col rounded-xl border border-border bg-card p-5 text-card-foreground sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h2
            id="student-engagement-heading"
            className="text-lg font-semibold leading-snug tracking-tight text-foreground"
          >
            Student engagement
          </h2>
          <p className="mt-0.5 text-sm font-normal text-muted-foreground">
            Learning activity across your academy.
          </p>
        </div>

        <Select value={data.range} onValueChange={handleRangeChange}>
          <SelectTrigger
            aria-label="Select engagement time range"
            className="h-9 w-[140px] shrink-0 rounded-md border-border bg-background text-xs font-medium text-foreground"
          >
            <SelectValue>{RANGE_LABELS[data.range]}</SelectValue>
          </SelectTrigger>

          <SelectContent align="end">
            <SelectItem value="7d">Last 7 days</SelectItem>
            <SelectItem value="30d">Last 30 days</SelectItem>
            <SelectItem value="90d">Last 90 days</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="mt-5">
        <div className="flex flex-wrap items-baseline gap-2.5">
          <p className="text-[28px] font-semibold leading-none tracking-tight text-foreground tabular-nums sm:text-[32px]">
            {data.activeStudents.toLocaleString("en-US")}
          </p>
          <span className="text-sm font-medium text-muted-foreground">
            active {data.activeStudents === 1 ? "student" : "students"}
          </span>
        </div>

        <div className="mt-2 flex items-center gap-1.5 text-xs">
          {data.growthPercent === null ? (
            <span className="text-muted-foreground">No previous data</span>
          ) : (
            <>
              {isPositiveGrowth ? (
                <TrendingUp
                  className="size-3.5 text-foreground"
                  aria-hidden="true"
                />
              ) : (
                <TrendingDown
                  className="size-3.5 text-destructive"
                  aria-hidden="true"
                />
              )}
              <span
                className={
                  isPositiveGrowth
                    ? "font-medium text-foreground"
                    : "font-medium text-destructive"
                }
              >
                {isPositiveGrowth ? "+" : ""}
                {data.growthPercent.toFixed(1)}%
              </span>
              <span className="text-muted-foreground">
                compared with {COMPARISON_LABELS[data.range]}
              </span>
            </>
          )}
        </div>
      </div>

      <div className="mt-5 min-h-[196px] flex-1">
        {!hasActivity ? (
          <div className="flex h-[196px] flex-col items-center justify-center rounded-lg border border-dashed border-border bg-muted/40 px-4 text-center">
            <Users
              className="size-5 text-muted-foreground"
              strokeWidth={1.7}
              aria-hidden="true"
            />
            <p className="mt-2.5 text-sm font-medium text-foreground">
              No learning activity yet
            </p>
            <p className="mt-1 max-w-[240px] text-xs leading-5 text-muted-foreground">
              Daily active student trends will appear once learners start
              studying.
            </p>
          </div>
        ) : !mounted ? (
          <div className="h-[196px] w-full rounded-lg bg-muted/50" />
        ) : (
          <div
            className="h-[196px] w-full"
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={data.series}
                margin={{ top: 8, right: 4, left: -24, bottom: 0 }}
                barCategoryGap="24%"
              >
                <CartesianGrid
                  vertical={false}
                  stroke={gridColor}
                  strokeDasharray="3 3"
                />
                <XAxis
                  dataKey="label"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: axisColor, fontSize: 11 }}
                  dy={6}
                />
                <YAxis
                  allowDecimals={false}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: axisColor, fontSize: 11 }}
                />
                <Tooltip
                  cursor={{ fill: cursorColor }}
                  content={<EngagementTooltip />}
                />
                <Bar
                  dataKey="activeStudents"
                  radius={[4, 4, 0, 0]}
                  isAnimationActive={false}
                  onMouseEnter={(_entry, index) => setHoveredIndex(index)}
                >
                  {data.series.map((entry, index) => (
                    <Cell
                      key={entry.date}
                      fill={hoveredIndex === index ? barHoverColor : barColor}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      <div className="mt-5 grid grid-cols-2 gap-4 border-t border-border pt-4">
        <div className="min-w-0">
          <p className="text-lg font-semibold leading-tight text-foreground tabular-nums">
            {formatLearningTime(data.averageLearningSeconds)}
          </p>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
            <Clock3 className="size-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">Avg. learning time</span>
          </p>
        </div>

        <div className="min-w-0">
          <p className="text-lg font-semibold leading-tight text-foreground tabular-nums">
            {formatCompletionRate(data.completionRate)}
          </p>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
            <GraduationCap className="size-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">Completion rate</span>
          </p>
        </div>
      </div>
    </section>
  );
}
