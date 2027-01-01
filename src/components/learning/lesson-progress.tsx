interface LessonProgressProps {
  completed: number;
  total: number;
  compact?: boolean;
}

export default function LessonProgress({
  completed,
  total,
  compact = false,
}: LessonProgressProps) {
  const safeTotal = Math.max(0, total);

  const safeCompleted = Math.min(
    Math.max(0, completed),
    safeTotal
  );

  const percentage =
    safeTotal > 0
      ? Math.floor((safeCompleted / safeTotal) * 100)
      : 0;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <p
          className={`font-medium text-foreground ${compact ? "text-xs" : "text-sm"
            }`}
        >
          Course progress
        </p>

        <span
          className={`font-semibold tabular-nums
          text-foreground ${compact ? "text-xs" : "text-sm"
            }`}
        >
          {percentage}%
        </span>
      </div>

      <progress
        aria-label="Course completion"
        value={safeCompleted}
        max={safeTotal || 1}
        className="block h-1.5 w-full overflow-hidden
        rounded-full border-0 bg-muted
        accent-[#09090B]
        [&::-webkit-progress-bar]:bg-muted
        [&::-webkit-progress-value]:rounded-full
        [&::-webkit-progress-value]:bg-primary
        [&::-moz-progress-bar]:bg-primary"
      />

      <p className="text-xs text-muted-foreground">
        {safeCompleted} of {safeTotal} lessons completed
      </p>
    </div>
  );
}